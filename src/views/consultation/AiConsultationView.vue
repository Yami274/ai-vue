<template>
<<<<<<< HEAD
  <!-- AI 咨询页：左侧会话与情绪，右侧聊天窗口。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="consultation-container">
    <aside class="sidebar">
      <section class="ai-assistant-info">
        <div class="breathing-circle">
          <img class="assistant-icon" :src="robotFillIcon" alt="assistant" />
        </div>
        <h3 class="assistant-name">心语 AI 助手</h3>
        <div class="online-status">
          <span class="status-dot"></span>
          在线陪伴中
        </div>
      </section>

      <section class="session-history">
        <h4 class="section-title">
          历史会话
          <el-button size="small" type="primary" text :loading="creatingSession" @click="handleCreateSession">
            新建
          </el-button>
        </h4>

        <div class="session-list" v-loading="sessionsLoading">
          <div
            v-for="s in sessions"
            :key="s.id"
            class="session-item"
            :class="{ active: activeSessionId === s.id }"
            @click="handleSelectSession(s)"
          >
            <div class="session-info">
              <div class="session-title">{{ s.title || '未命名会话' }}</div>
              <div class="session-meta">
                <span class="session-time">{{ formatTime(s.createTime || s.updateTime) }}</span>
              </div>
              <div class="session-preview">{{ s.preview || '点击查看会话内容' }}</div>
            </div>
            <div class="session-actions" @click.stop>
              <el-button size="small" text type="danger" @click="handleDeleteSession(s)">删除</el-button>
            </div>
          </div>

          <div class="no-sessions-text" v-if="!sessionsLoading && !sessions.length">暂无会话，点击“新建”开始咨询</div>
        </div>
      </section>

      <section class="emotion-garden">
        <div class="garden-header">
          <div class="garden-title">情绪花园</div>
        </div>
        <div class="emotion-info">
          <div class="emotion-name">{{ emotionInfo.name }}</div>
          <div class="emotion-score">{{ emotionInfo.score }}</div>
        </div>
      </section>
    </aside>

    <main class="chat-main">
      <header class="chat-header">
        <div class="header-left">
          <div class="chat-avatar">
            <img class="chat-avatar-icon" :src="robotIcon" alt="ai" />
          </div>
          <div class="chat-info">
            <h2>AI 心理咨询</h2>
            <p>你可以放心表达，我会认真倾听。</p>
          </div>
        </div>
      </header>

      <section class="chat-messages" ref="messageContainerRef" v-loading="messagesLoading">
        <div v-if="!messages.length" class="empty-message">你好，今天过得怎么样？如果你愿意，我们可以从你此刻的感受开始聊。</div>

        <div
          class="message-item"
          v-for="m in messages"
          :key="m.id"
          :class="m.role === 'user' ? 'user-message' : 'ai-message'"
        >
          <div class="message-avatar">
            <img
              class="message-avatar-icon"
              :src="m.role === 'user' ? userIcon : robotIcon"
              :alt="m.role === 'user' ? 'user' : 'ai'"
            />
          </div>
          <div class="message-content">
            <div class="message-bubble">{{ m.content }}</div>
            <div class="message-time">{{ formatTime(m.time) }}</div>
            <div v-if="m.sendFailed" class="message-failed">
              发送失败
              <el-button text type="primary" size="small" :loading="sending" @click="handleRetryMessage(m)">
                重试
              </el-button>
            </div>
          </div>
        </div>
      </section>

      <footer class="chat-input">
        <div class="input-container">
          <el-input
            v-model="chatInput"
            type="textarea"
            :rows="2"
            maxlength="1000"
            show-word-limit
            placeholder="输入你想说的话..."
            @keydown="handleInputKeydown"
          />
          <div class="input-footer">
            <span>Enter 发送，Shift+Enter 换行</span>
            <span>{{ chatInput.length }}/1000</span>
          </div>
        </div>
        <el-button class="send-btn" type="primary" :loading="sending" @click="handleSendMessage">
          <el-icon :size="22"><Promotion /></el-icon>
        </el-button>
      </footer>
    </main>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 咨询页脚本：加载会话、发送消息、流式接收回复、删除和重试。
import { nextTick, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'
import { useConsultationStore } from '../../stores/consultation'
=======
import { nextTick, onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Promotion } from '@element-plus/icons-vue'
import {
  createSessionRequest,
  deleteSessionRequest,
  getConsultationSessionsRequest,
  getSessionEmotionRequest,
  getSessionMessagesRequest,
  pickResponseData,
  streamChatRequest
} from '../../utils/request'
>>>>>>> f6542e7 (first-version)
import robotFillIcon from '../../assets/images/robot-fill.png'
import robotIcon from '../../assets/images/机器人.png'
import userIcon from '../../assets/images/users.png'

<<<<<<< HEAD
const consultationStore = useConsultationStore()
const { sessionsLoading, messagesLoading, creatingSession, sending, sessions, messages, activeSessionId, emotionInfo } =
  storeToRefs(consultationStore)

const chatInput = ref('')
const messageContainerRef = ref(null)
=======
const sessionsLoading = ref(false)
const messagesLoading = ref(false)
const creatingSession = ref(false)
const sending = ref(false)
const sessions = ref([])
const messages = ref([])
const chatInput = ref('')
const activeSessionId = ref('')
const messageContainerRef = ref(null)
const lastFailedMessage = ref('')
const emotionInfo = ref({
  name: '平静',
  score: 80
})
>>>>>>> f6542e7 (first-version)

const formatTime = (time) => {
  if (!time) {
    return '--:--'
  }
  const date = new Date(time)
  if (Number.isNaN(date.getTime())) {
    return String(time)
  }
  const hh = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

const scrollToBottom = async () => {
  await nextTick()
  if (messageContainerRef.value) {
    messageContainerRef.value.scrollTop = messageContainerRef.value.scrollHeight
  }
}

<<<<<<< HEAD
const loadSessions = async () => {
  try {
    await consultationStore.loadSessions()
    await scrollToBottom()
  } catch (error) {
    ElMessage.error(error?.message || '加载会话列表失败')
=======
const parseSessions = (res) => {
  const data = pickResponseData(res) || {}
  const records = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  sessions.value = records.map((item, index) => ({
    ...item,
    id: item.id || item.sessionId || `session-${index}`,
    title: item.sessionTitle || item.title || '未命名会话',
    preview: item.lastMessage || item.summary || item.preview || ''
  }))
}

const parseMessages = (res) => {
  const data = pickResponseData(res) || {}
  const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  messages.value = list.map((item, index) => {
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

const loadSessions = async () => {
  try {
    sessionsLoading.value = true
    const res = await getConsultationSessionsRequest({ pageNum: 1, pageSize: 20 })
    parseSessions(res)
    if (!activeSessionId.value && sessions.value.length) {
      await handleSelectSession(sessions.value[0])
    }
  } catch (error) {
    ElMessage.error(error?.message || '加载会话列表失败')
  } finally {
    sessionsLoading.value = false
  }
}

const loadEmotion = async (sessionId) => {
  try {
    const res = await getSessionEmotionRequest(sessionId)
    const data = pickResponseData(res) || {}
    emotionInfo.value = {
      name: data.dominantEmotion || data.emotionName || '平静',
      score: data.moodScore || data.score || 80
    }
  } catch {
    emotionInfo.value = { name: '平静', score: 80 }
>>>>>>> f6542e7 (first-version)
  }
}

const handleSelectSession = async (session) => {
<<<<<<< HEAD
  try {
    await consultationStore.selectSession(session)
    await scrollToBottom()
  } catch (error) {
    ElMessage.error(error?.message || '加载会话消息失败')
=======
  if (!session?.id) {
    return
  }
  activeSessionId.value = session.id

  try {
    messagesLoading.value = true
    const res = await getSessionMessagesRequest(session.id)
    parseMessages(res)
    await loadEmotion(session.id)
    await scrollToBottom()
  } catch (error) {
    ElMessage.error(error?.message || '加载会话消息失败')
  } finally {
    messagesLoading.value = false
>>>>>>> f6542e7 (first-version)
  }
}

const handleCreateSession = async () => {
  try {
<<<<<<< HEAD
    await consultationStore.createSession()
    ElMessage.success('会话已创建')
    await scrollToBottom()
  } catch (error) {
    ElMessage.error(error?.message || '创建会话失败')
  }
}

=======
    creatingSession.value = true
    const now = new Date()
    const payload = {
      initialMessage: '你好，我想聊聊最近的状态。',
      sessionTitle: `${now.getMonth() + 1}月${now.getDate()}日咨询`
    }
    await createSessionRequest(payload)
    ElMessage.success('会话已创建')
    await loadSessions()
  } catch (error) {
    ElMessage.error(error?.message || '创建会话失败')
  } finally {
    creatingSession.value = false
  }
}

const appendLocalUserMessage = (content) => {
  const message = {
    id: `user-${Date.now()}`,
    role: 'user',
    content,
    time: Date.now(),
    sendFailed: false
  }
  messages.value.push(message)
  return message
}

const appendOrUpdateAiMessage = (delta) => {
  const last = messages.value[messages.value.length - 1]
  if (last && last.role === 'ai' && last.id === 'stream-ai') {
    last.content += delta
    return
  }

  messages.value.push({
    id: 'stream-ai',
    role: 'ai',
    content: delta,
    time: Date.now()
  })
}

>>>>>>> f6542e7 (first-version)
const handleInputKeydown = (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    if (!sending.value) {
      handleSendMessage()
    }
  }
}

const handleSendMessage = async (retryMessage = null) => {
<<<<<<< HEAD
  try {
    const sourceText = retryMessage?.content ?? chatInput.value
    await consultationStore.sendMessage(sourceText, retryMessage)

    if (!retryMessage) {
      chatInput.value = ''
    }
    await scrollToBottom()
  } catch (error) {
    ElMessage.error(error?.message || '发送失败，请稍后重试')
=======
  if (sending.value) {
    return
  }

  const sourceText = retryMessage?.content ?? chatInput.value
  const text = sourceText.trim()
  if (!text) {
    ElMessage.warning('请输入内容后再发送')
    return
  }
  if (!activeSessionId.value) {
    ElMessage.warning('请先创建会话')
    return
  }

  let userMessageRef = retryMessage

  try {
    sending.value = true
    if (!retryMessage) {
      userMessageRef = appendLocalUserMessage(text)
      chatInput.value = ''
    } else {
      retryMessage.sendFailed = false
    }

    lastFailedMessage.value = ''
    await scrollToBottom()

    await streamChatRequest({
      sessionId: activeSessionId.value,
      userMessage: text,
      onChunk: async (chunk) => {
        appendOrUpdateAiMessage(chunk)
        await scrollToBottom()
      },
      onDone: async () => {
        const last = messages.value[messages.value.length - 1]
        if (last && last.id === 'stream-ai') {
          last.id = `ai-${Date.now()}`
        }
      }
    })

    await loadSessions()
    await loadEmotion(activeSessionId.value)
  } catch (error) {
    if (userMessageRef) {
      userMessageRef.sendFailed = true
      lastFailedMessage.value = text
    }
    ElMessage.error(error?.message || '发送失败，请稍后重试')
  } finally {
    sending.value = false
>>>>>>> f6542e7 (first-version)
  }
}

const handleRetryMessage = async (message) => {
<<<<<<< HEAD
=======
  if (!message?.content) {
    if (lastFailedMessage.value) {
      await handleSendMessage({ content: lastFailedMessage.value, sendFailed: true })
    }
    return
  }
>>>>>>> f6542e7 (first-version)
  await handleSendMessage(message)
}

const handleDeleteSession = async (session) => {
<<<<<<< HEAD
=======
  if (!session?.id) {
    return
  }

>>>>>>> f6542e7 (first-version)
  try {
    await ElMessageBox.confirm('确认删除该会话吗？删除后不可恢复。', '提示', {
      type: 'warning'
    })
<<<<<<< HEAD
    await consultationStore.deleteSession(session)
    ElMessage.success('会话已删除')
    await scrollToBottom()
=======
    await deleteSessionRequest(session.id)
    ElMessage.success('会话已删除')
    if (activeSessionId.value === session.id) {
      activeSessionId.value = ''
      messages.value = []
    }
    await loadSessions()
>>>>>>> f6542e7 (first-version)
  } catch {
    // 取消删除或删除失败都不再额外提示
  }
}

onMounted(() => {
  loadSessions()
})
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 咨询页样式：控制侧栏、聊天区、消息气泡和输入区视觉。 */
=======
>>>>>>> f6542e7 (first-version)
.consultation-container {
  margin: 0 auto;
  width: 1200px;
  display: flex;
  gap: 20px;
  padding: 20px;

  .sidebar {
    width: 320px;

    .ai-assistant-info {
      margin-bottom: 20px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 8px 32px rgba(251, 146, 60, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04);
      border: 1px solid rgba(251, 146, 60, 0.08);
      backdrop-filter: blur(10px);
      transition: all 0.3s ease;

      .breathing-circle {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 12px;

        .assistant-icon {
          width: 28px;
          height: 28px;
          object-fit: contain;
        }
      }

      .assistant-name {
        font-size: 16px;
        font-weight: 700;
        background: linear-gradient(135deg, #fb923c, #f59e0b);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-align: center;
        background-clip: text;
        margin: 0 0 12px;
      }

      .online-status {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #059669;
        font-size: 12px;
        font-weight: 600;

        .status-dot {
          width: 8px;
          height: 8px;
          background: #059669;
          border-radius: 50%;
          margin-right: 8px;
        }
      }
    }

    .session-history {
      background: white;
      border-radius: 16px;
      padding: 16px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
      min-height: 250px;
      display: flex;
      flex-direction: column;

      .section-title {
        font-size: 16px;
        font-weight: 600;
        color: #333;
        margin: 0 0 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .session-list {
        overflow-y: auto;
        max-height: 200px;

        .session-item {
          position: relative;
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          margin-bottom: 8px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;

          &:hover {
            background: #f8f9ff;
            border-color: #e6f0ff;
          }

          &.active {
            background: #e6f0ff;
            border-color: #4096ff;
          }

          .session-info {
            flex: 1;

            .session-title {
              font-weight: 500;
              font-size: 14px;
              color: #333;
              margin-bottom: 4px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }

            .session-meta {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 6px;

              .session-time {
                font-size: 12px;
                color: #999;
              }
            }

            .session-preview {
              width: 180px;
              font-size: 12px;
              color: #666;
              margin-bottom: 6px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }

          .session-actions {
            position: absolute;
            top: 8px;
            right: 8px;
          }
        }

        .no-sessions-text {
          text-align: center;
          font-size: 14px;
          color: #999;
        }
      }
    }

    .emotion-garden {
      background: linear-gradient(135deg, #fef9e7 0%, #fcf4e6 50%, #f6f0e8 100%);
      border-radius: 20px;
      padding: 16px;
      margin-bottom: 20px;
      box-shadow: 0 8px 32px rgba(252, 244, 230, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
      min-height: 160px;

      .garden-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
        position: relative;
        z-index: 2;

        .garden-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 600;
          color: #8b4513;
        }
      }

      .emotion-info {
        margin: 0 auto;
        width: 80px;
        height: 80px;
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 10;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
        border: 2px solid rgba(255, 255, 255, 0.8);
        background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
        color: #fff;

        .emotion-name {
          font-size: 15px;
          font-weight: 600;
          line-height: 1;
          margin-bottom: 2px;
        }

        .emotion-score {
          font-size: 14px;
          font-weight: 700;
          opacity: 0.9;
        }
      }
    }
  }

  .chat-main {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 252, 250, 0.98) 100%);
    border-radius: 20px;
    box-shadow: 0 12px 40px rgba(251, 146, 60, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04);
    border: 1px solid rgba(251, 146, 60, 0.1);
    backdrop-filter: blur(10px);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;

    .chat-header {
      background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
      color: white;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      flex-shrink: 0;

      .header-left {
        display: flex;
        align-items: center;

        .chat-avatar {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          position: relative;
          z-index: 1;

          .chat-avatar-icon {
            width: 24px;
            height: 24px;
            object-fit: contain;
          }
        }

        .chat-info {
          h2 {
            font-size: 20px;
            font-weight: 700;
            margin-bottom: 4px;
          }

          p {
            font-size: 14px;
          }
        }
      }
    }

    .chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 252, 248, 0.05) 100%);
      min-height: 0;
      max-height: calc(100vh - 220px);

      .empty-message {
        color: #78716c;
        font-size: 14px;
        background: #fff;
        border-radius: 12px;
        padding: 14px;
      }

      .message-item {
        display: flex;
        align-items: flex-start;
        gap: 12px;

        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          color: white;
          flex-shrink: 0;

          .message-avatar-icon {
            width: 20px;
            height: 20px;
            object-fit: contain;
          }
        }

        &.ai-message {
          .message-avatar {
            background: linear-gradient(135deg, #fb923c, #f59e0b);
            box-shadow: 0 4px 12px rgba(251, 146, 60, 0.3);
          }
        }

        &.user-message {
          .message-avatar {
            background: linear-gradient(135deg, #6b7280, #4b5563);
            box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
          }
        }

        .message-content {
          max-width: 70%;

          .message-bubble {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
            border-radius: 16px;
            padding: 12px 16px;
            position: relative;
            border: 1px solid rgba(251, 146, 60, 0.1);
            box-shadow: 0 4px 16px rgba(251, 146, 60, 0.05);
            white-space: pre-wrap;
          }

          .message-time {
            font-size: 12px;
            color: #999;
            margin-top: 4px;
          }

          .message-failed {
            margin-top: 6px;
            color: #ef4444;
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 6px;
          }
        }
      }
    }

    .chat-input {
      border-top: 1px solid rgba(251, 146, 60, 0.1);
      padding: 20px 24px;
      display: flex;
      gap: 12px;
      align-items: flex-end;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 252, 248, 0.7) 100%);
      backdrop-filter: blur(10px);
      flex-shrink: 0;

      .input-container {
        flex: 1;
      }

      .input-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 12px;
        color: #78716c;
        font-weight: 500;
        margin-top: 8px;
      }

      .send-btn {
        height: 60px;
        width: 60px;
        border-radius: 16px;
        background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%) !important;
        border: none !important;
        box-shadow: 0 6px 20px rgba(251, 146, 60, 0.25);
        transition: all 0.3s ease;
      }
    }
  }
}
</style>
