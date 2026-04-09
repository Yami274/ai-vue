<template>
<<<<<<< HEAD
  <!-- 后台咨询记录页：查看会话列表与消息详情。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div>
    <el-row :gutter="16">
      <el-col :span="9">
        <el-card v-loading="sessionsLoading">
          <h3>咨询会话列表</h3>
          <div
            v-for="s in sessions"
            :key="s.id"
            style="padding: 10px 0; border-bottom: 1px solid #f2f2f2; cursor: pointer"
            @click="handleSelectSession(s)"
          >
            <div class="session-title">{{ s.title }}</div>
            <div class="session-preview">{{ s.preview }}</div>
          </div>
          <el-empty v-if="!sessionsLoading && !sessions.length" description="暂无会话" />
          <div style="margin-top: 12px; display: flex; justify-content: flex-end">
            <el-pagination
              layout="prev, pager, next"
              background
              :current-page="query.currentPage"
              :page-size="query.size"
              :total="total"
              @current-change="handlePageChange"
            />
          </div>
        </el-card>
      </el-col>
      <el-col :span="15">
        <el-card v-loading="messagesLoading">
          <div class="session-detail">
            <div class="detail-header">
              <div class="detail-row">
                <span class="detail-label">用户</span>
                <span class="detail-value">{{ selectedSession.userName || selectedSession.username || '-' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">开始时间</span>
                <span class="detail-value">{{ selectedSession.createTime || '-' }}</span>
              </div>
            </div>

            <div class="messages-container">
              <div class="messages-header"><h4>消息记录</h4></div>
              <div class="messages-list">
                <div
                  class="message-item"
                  :class="m.role === 'user' ? 'user-message' : 'ai-message'"
                  v-for="m in messages"
                  :key="m.id"
                >
                  <div class="message-header">
                    <span class="sender">{{ m.role === 'user' ? '用户' : 'AI助手' }}</span>
                    <span class="time">{{ m.time || '-' }}</span>
                  </div>
                  <div class="message-content">{{ m.content }}</div>
                </div>
                <el-empty v-if="!messagesLoading && !messages.length" description="暂无消息" />
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 咨询记录脚本：查询会话、切换会话、加载消息和分页。
=======
>>>>>>> f6542e7 (first-version)
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getAdminConsultationSessionsRequest, getAdminSessionMessagesRequest } from '../../api/admin'
import { pickResponseData } from '../../utils/request'

const sessionsLoading = ref(false)
const messagesLoading = ref(false)
const sessions = ref([])
const messages = ref([])
const total = ref(0)
const selectedSession = ref({})

const query = reactive({
  currentPage: 1,
  size: 10,
  emotionTag: 'ALL'
})

const parseSessions = (res) => {
  const data = pickResponseData(res) || {}
  const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  total.value = data.total || list.length || 0
  sessions.value = list.map((item, idx) => ({
    ...item,
    id: item.id || item.sessionId || `session-${idx}`,
    title: item.sessionTitle || item.title || '未命名会话',
    preview: item.lastMessage || item.summary || '暂无摘要'
  }))
}

const parseMessages = (res) => {
  const data = pickResponseData(res) || {}
  const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
  messages.value = list.map((item, idx) => {
    const roleValue = item.role || item.sender || item.senderType || item.messageType || ''
    const role = String(roleValue).toLowerCase().includes('user') || roleValue === 1 ? 'user' : 'ai'
    return {
      id: item.id || `msg-${idx}`,
      role,
      content: item.content || item.messageContent || item.text || '-',
      time: item.createTime || item.timestamp || '-'
    }
  })
}

const loadSessions = async () => {
  try {
    sessionsLoading.value = true
    const res = await getAdminConsultationSessionsRequest(query)
    parseSessions(res)
    if (sessions.value.length > 0) {
      await handleSelectSession(sessions.value[0])
    } else {
      selectedSession.value = {}
      messages.value = []
    }
  } catch (error) {
    ElMessage.error(error?.message || '加载会话列表失败')
  } finally {
    sessionsLoading.value = false
  }
}

const handleSelectSession = async (session) => {
  if (!session?.id) {
    return
  }

  selectedSession.value = session
  try {
    messagesLoading.value = true
    const res = await getAdminSessionMessagesRequest(session.id)
    parseMessages(res)
  } catch (error) {
    ElMessage.error(error?.message || '加载会话消息失败')
  } finally {
    messagesLoading.value = false
  }
}

const handlePageChange = (page) => {
  query.currentPage = page
  loadSessions()
}

onMounted(() => {
  loadSessions()
})
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 咨询记录样式：定义会话项和消息详情展示效果。 */
=======
>>>>>>> f6542e7 (first-version)
.session-title {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.session-preview {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.session-detail {
  max-height: 70vh;
  overflow-y: auto;

  .detail-header {
    margin-bottom: 20px;
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }

  .detail-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;

    :last-child {
      margin-bottom: 0;
    }

    .detail-label {
      font-weight: 500;
      color: #495057;
      min-width: 80px;
      margin-right: 8px;
    }

    .detail-value {
      color: #333;
    }
  }
}

.messages-container {
  margin-top: 20px;

  .messages-header {
    margin-bottom: 16px;

    h4 {
      margin: 0;
      color: #333;
      font-size: 16px;
      font-weight: 500;
    }
  }

  .messages-list {
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 16px;
    background: #fff;

    .message-item {
      margin-bottom: 12px;
      padding: 12px;
      border-radius: 8px;
      background: #f8f9fa;
      border: 1px solid #e9ecef;

      :last-child {
        margin-bottom: 0;
      }

      &.user-message {
        background: #e8f4fd;
      }

      &.ai-message {
        background: #f0f9f0;
      }
    }

    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      .sender {
        font-weight: 500;
        color: #333;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .time {
        font-size: 12px;
        color: #999;
      }

      .message-content {
        color: #333;
        line-height: 1.6;
        white-space: pre-wrap;
        margin-top: 8px;
        font-size: 14px;
      }
    }
  }
}
</style>
