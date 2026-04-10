import { defineStore } from 'pinia' // 引入 Pinia 的 defineStore，用来创建仓库。
import {
  createSessionRequest,
  deleteSessionRequest,
  getConsultationSessionsRequest,
  getSessionEmotionRequest,
  getSessionMessagesRequest,
  pickResponseData,
  streamChatRequest
} from '../utils/request' // 引入咨询相关接口函数。

const defaultEmotion = { // 默认情绪信息（接口失败时兜底用）。
  name: '平静',
  score: 80
}

const normalizeSessionList = (res) => {
  // 把会话列表接口返回的数据格式统一成页面可直接使用的结构。
  const data = pickResponseData(res) || {}
  const records = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  return records.map((item, index) => ({
    ...item,
    id: item.id || item.sessionId || `session-${index}`,
    title: item.sessionTitle || item.title || '未命名会话',
    preview: item.lastMessage || item.summary || item.preview || ''
  }))
}

const normalizeMessageList = (res) => {
  // 把消息列表接口返回的数据格式统一。
  const data = pickResponseData(res) || {}
  const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  return list.map((item, index) => {
    const roleValue = item.role || item.sender || item.senderType || item.messageType || ''
    const role = String(roleValue).toLowerCase().includes('user') || roleValue === 1 ? 'user' : 'ai'
    return {
      id: item.id || `${role}-${index}`,
      role,
      content: item.content || item.messageContent || item.text || '',
      time: item.createTime || item.timestamp || Date.now()
    }
  })
}

export const useConsultationStore = defineStore('consultation', {
  // state：页面会用到的响应式状态都放这里。
  state: () => ({
    sessionsLoading: false,
    messagesLoading: false,
    creatingSession: false,
    sending: false,
    isAiTyping: false,
    sessions: [],
    messages: [],
    activeSessionId: '',
    lastFailedMessage: '',
    emotionInfo: { ...defaultEmotion }
  }),
  actions: {
    async loadSessions() {
      // 加载会话列表。
      this.sessionsLoading = true
      try {
        const res = await getConsultationSessionsRequest({ pageNum: 1, pageSize: 20 })
        this.sessions = normalizeSessionList(res)

        if (!this.activeSessionId && this.sessions.length) {
          await this.selectSession(this.sessions[0])
        }
      } finally {
        this.sessionsLoading = false
      }
    },

    async loadEmotion(sessionId) {
      // 根据会话 ID 加载情绪信息。
      try {
        const res = await getSessionEmotionRequest(sessionId)
        const data = pickResponseData(res) || {}
        this.emotionInfo = {
          name: data.dominantEmotion || data.emotionName || '平静',
          score: data.moodScore || data.score || 80
        }
      } catch {
        this.emotionInfo = { ...defaultEmotion }
      }
    },

    async selectSession(session) {
      // 选中一个会话后，加载该会话消息。
      if (!session?.id) {
        return
      }

      this.activeSessionId = session.id
      this.messagesLoading = true
      try {
        const res = await getSessionMessagesRequest(session.id)
        this.messages = normalizeMessageList(res)
        await this.loadEmotion(session.id)
      } finally {
        this.messagesLoading = false
      }
    },

    async createSession() {
      // 新建会话。
      this.creatingSession = true
      try {
        const now = new Date()
        const payload = {
          initialMessage: '你好，我想聊聊最近的状态。',
          sessionTitle: `${now.getMonth() + 1}月${now.getDate()}日咨询`
        }
        await createSessionRequest(payload)
        await this.loadSessions()
      } finally {
        this.creatingSession = false
      }
    },

    appendLocalUserMessage(content) {
      // 先把用户消息本地插入，提升交互流畅度。
      const message = {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        time: Date.now(),
        sendFailed: false
      }
      this.messages.push(message)
      return message
    },

    appendOrUpdateAiMessage(delta) {
      // 流式输出时，持续拼接 AI 消息。
      const last = this.messages[this.messages.length - 1]
      if (last && last.role === 'ai' && last.id === 'stream-ai') {
        last.content += delta
        return
      }

      this.messages.push({
        id: 'stream-ai',
        role: 'ai',
        content: delta,
        time: Date.now()
      })
    },

    getCurrentAiMessage() {
      // 取当前会话最后一条 AI 消息，用于流式更新。
      const last = this.messages[this.messages.length - 1]
      if (last && last.role === 'ai') {
        return last
      }

      const aiMessage = {
        id: 'stream-ai',
        role: 'ai',
        content: '',
        time: Date.now()
      }
      this.messages.push(aiMessage)
      return aiMessage
    },

    handleStreamError(aiMessage, message = 'AI回复失败，请重试') {
      // 流式请求失败时，把错误直接显示在 AI 消息里。
      if (aiMessage) {
        aiMessage.content = message
      }
      this.isAiTyping = false
    },

    async sendMessage(rawText, retryMessage = null) {
      // 发送消息（支持首次发送和失败重试）。
      if (this.sending) {
        return
      }

      const sourceText = retryMessage?.content ?? rawText
      const text = String(sourceText || '').trim()
      if (!text) {
        throw new Error('请输入内容后再发送')
      }

      if (!this.activeSessionId) {
        throw new Error('请先创建会话')
      }

      let userMessageRef = retryMessage
      const ctrl = new AbortController()
      let hasBusinessError = false

      this.sending = true
      this.isAiTyping = true
      try {
        if (!retryMessage) {
          userMessageRef = this.appendLocalUserMessage(text)
        } else {
          retryMessage.sendFailed = false
        }

        this.lastFailedMessage = ''
        const aiMessage = this.getCurrentAiMessage()

        await streamChatRequest({
          sessionId: this.activeSessionId,
          userMessage: text,
          signal: ctrl.signal,
          onOpen: (response) => {
            const contentType = response.headers.get('content-type') || ''
            if (!contentType.includes('text/event-stream')) {
              throw new Error('服务端返回非流式数据')
            }
          },
          onMessage: (event) => {
            const raw = String(event?.data || '').trim()
            if (!raw) {
              return
            }

            const eventName = event?.event
            if (eventName === 'done' || raw === '[DONE]') {
              this.isAiTyping = false
              ctrl.abort()
              return
            }

            try {
              const payload = JSON.parse(raw)
              const ok = String(payload?.code) === '200' || payload?.code === 200 || payload?.code === 0
              const chunk = payload?.data?.content || payload?.data?.delta || payload?.content || ''

              if (ok && chunk) {
                aiMessage.content += chunk
                return
              }

              if (!ok) {
                hasBusinessError = true
                this.handleStreamError(aiMessage, payload?.message || 'AI回复失败')
                ctrl.abort()
              }
            } catch {
              // 非 JSON 文本直接按片段拼接，兼容纯文本流。
              aiMessage.content += raw
            }
          },
          onDone: () => {
            this.isAiTyping = false
            if (aiMessage.id === 'stream-ai') {
              aiMessage.id = `ai-${Date.now()}`
            }
          },
          onError: (error) => {
            if (!ctrl.signal.aborted) {
              hasBusinessError = true
              this.handleStreamError(aiMessage, error?.message || 'AI回复失败，请重试')
            }
          }
        })

        if (!hasBusinessError) {
          await this.loadSessions()
          await this.loadEmotion(this.activeSessionId)
        }
      } catch (error) {
        const isAbortByDone = ctrl.signal.aborted && !hasBusinessError

        if (!isAbortByDone && userMessageRef) {
          userMessageRef.sendFailed = true
          this.lastFailedMessage = text
        }

        if (!isAbortByDone) {
          throw error
        }
      } finally {
        this.sending = false
        this.isAiTyping = false
      }
    },

    async retryMessage(message) {
      // 重试发送失败的消息。
      if (!message?.content) {
        if (this.lastFailedMessage) {
          await this.sendMessage(this.lastFailedMessage, { content: this.lastFailedMessage, sendFailed: true })
        }
        return
      }
      await this.sendMessage(message.content, message)
    },

    async deleteSession(session) {
      // 删除会话并刷新列表。
      if (!session?.id) {
        return
      }

      await deleteSessionRequest(session.id)
      if (this.activeSessionId === session.id) {
        this.activeSessionId = ''
        this.messages = []
      }
      await this.loadSessions()
    }
  }
})
