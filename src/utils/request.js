<<<<<<< HEAD
import axios from 'axios' // 引入 axios，用于普通 HTTP 请求。
import { fetchEventSource } from '@microsoft/fetch-event-source' // 引入 SSE 工具，用于流式消息。

const DEFAULT_BASE_URL = 'http://159.75.169.224:1235/api' // 线上默认接口地址。
const BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? '/api' : DEFAULT_BASE_URL) // 开发环境走代理，生产走完整地址。
const DEFAULT_TIMEOUT = 15000 // 普通请求超时时间（毫秒）。
const TOKEN_KEY = 'user_token' // token 在本地存储的 key。
const USER_ROLE_KEY = 'user_role' // 角色在本地存储的 key。

export const API = { // 统一管理接口路径，避免到处写魔法字符串。
=======
const DEFAULT_BASE_URL = 'http://159.75.169.224:1235/api'
const BASE_URL = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? '/api' : DEFAULT_BASE_URL)
const DEFAULT_TIMEOUT = 15000
const TOKEN_KEY = 'user_token'
const USER_ROLE_KEY = 'user_role'

export const API = {
>>>>>>> f6542e7 (first-version)
  login: '/user/login',
  register: '/user/add',
  sessionsPage: '/psychological-chat/sessions',
  sessionMessages: (sessionId) => `/psychological-chat/sessions/${sessionId}/messages`,
  sessionStart: '/psychological-chat/session/start',
  sessionStream: '/psychological-chat/stream',
  sessionEmotion: (sessionId) => `/psychological-chat/session/${sessionId}/emotion`,
  sessionDelete: (sessionId) => `/psychological-chat/sessions/${sessionId}`,
  emotionDiary: '/emotion-diary',
  knowledgePage: '/knowledge/article/page',
  knowledgeDetail: (id) => `/knowledge/article/${id}`
}

<<<<<<< HEAD
const getToken = () => localStorage.getItem(TOKEN_KEY) || '' // 从本地读取 token。

const httpClient = axios.create({
  baseURL: BASE_URL,
  timeout: DEFAULT_TIMEOUT
}) // 创建 axios 实例，统一基础配置。

httpClient.interceptors.request.use((config) => {
  // 请求拦截器：自动把 token 带上。
  const token = getToken()
  const nextConfig = { ...config }
  nextConfig.headers = nextConfig.headers || {}

  if (token && nextConfig.withToken !== false) {
    nextConfig.headers.token = token
  }

  return nextConfig
})

httpClient.interceptors.response.use(
  (response) => {
    // 响应拦截器：统一校验后端 code 字段。
    const result = response.data
    if (result && typeof result === 'object' && 'code' in result) {
      const successCodes = [0, 200, '0', '200']
      if (!successCodes.includes(result.code)) {
        throw new Error(result.message || '请求失败')
      }
    }
    return result
  },
  (error) => {
    // 统一转换错误提示，页面层可直接展示。
    if (error?.name === 'CanceledError' || error?.code === 'ERR_CANCELED') {
      return Promise.reject(new Error('请求已取消'))
    }

    if (error?.code === 'ECONNABORTED') {
      return Promise.reject(new Error('请求超时，请稍后重试'))
    }

    const message = error?.response?.data?.message || error?.message || '网络请求失败'
    return Promise.reject(new Error(message))
  }
)

export const setToken = (token) => {
  // 把 token 写入本地存储。
=======
const getToken = () => localStorage.getItem(TOKEN_KEY) || ''

export const setToken = (token) => {
>>>>>>> f6542e7 (first-version)
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }
}

export const clearToken = () => {
<<<<<<< HEAD
  // 清理本地登录信息。
=======
>>>>>>> f6542e7 (first-version)
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_ROLE_KEY)
}

const normalizeUserRole = (raw) => {
<<<<<<< HEAD
  // 统一角色值，避免后端返回格式不一致。
=======
>>>>>>> f6542e7 (first-version)
  if (raw === undefined || raw === null || raw === '') {
    return 'user'
  }

  const value = String(raw).toLowerCase()
  const adminValues = ['2', 'admin', 'administrator', 'role_admin', 'system_admin']
  return adminValues.includes(value) ? 'admin' : 'user'
}

export const setStoredUserRole = (role) => {
<<<<<<< HEAD
  // 保存角色到本地。
  localStorage.setItem(USER_ROLE_KEY, normalizeUserRole(role))
}

export const getStoredUserRole = () => normalizeUserRole(localStorage.getItem(USER_ROLE_KEY) || 'user') // 读取并规范化本地角色。

const normalizeUrl = (base, path) => {
  // 拼接完整 URL，并处理重复 /api 的情况。
=======
  localStorage.setItem(USER_ROLE_KEY, normalizeUserRole(role))
}

export const getStoredUserRole = () => normalizeUserRole(localStorage.getItem(USER_ROLE_KEY) || 'user')

const normalizeUrl = (base, path) => {
>>>>>>> f6542e7 (first-version)
  const normalizedBase = base.replace(/\/+$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  let fullPath = `${normalizedBase}${normalizedPath}`

  // 防止 base=/api 且 path=/api/... 时出现 /api/api/... 的重复。
  fullPath = fullPath.replace(/\/api\/api\//, '/api/')
  return fullPath
}

const buildQueryString = (params = {}) => {
<<<<<<< HEAD
  // 把对象参数转成 URL 查询字符串。
=======
>>>>>>> f6542e7 (first-version)
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return query ? `?${query}` : ''
}

const withTimeout = async (promise, timeout = DEFAULT_TIMEOUT, controller) => {
<<<<<<< HEAD
  // 通用超时包装器（目前主要给非 axios 请求做兜底）。
=======
>>>>>>> f6542e7 (first-version)
  let timer = null
  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      if (controller) {
        controller.abort()
      }
      reject(new Error('请求超时，请稍后重试'))
    }, timeout)
  })

  try {
    return await Promise.race([promise, timeoutPromise])
  } finally {
    clearTimeout(timer)
  }
}

<<<<<<< HEAD
=======
const normalizeResponse = (result) => {
  if (result && typeof result === 'object' && 'code' in result) {
    const successCodes = [0, 200, '0', '200']
    if (!successCodes.includes(result.code)) {
      throw new Error(result.message || '请求失败')
    }
  }
  return result
}

>>>>>>> f6542e7 (first-version)
export const request = async ({
  url,
  method = 'GET',
  data,
  params,
  headers = {},
  timeout = DEFAULT_TIMEOUT,
  withToken = true
}) => {
<<<<<<< HEAD
  // 统一普通请求入口（GET/POST/PUT/DELETE）。
  const normalizedMethod = method.toUpperCase()
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData

  const requestHeaders = { ...headers }
=======
  const normalizedMethod = method.toUpperCase()
  const controller = new AbortController()
  const fullUrl = `${normalizeUrl(BASE_URL, url)}${buildQueryString(params)}`
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData

  const token = getToken()
  const requestHeaders = {
    ...(withToken && token ? { token } : {}),
    ...headers
  }
>>>>>>> f6542e7 (first-version)

  if (!isFormData && normalizedMethod !== 'GET' && !requestHeaders['Content-Type']) {
    requestHeaders['Content-Type'] = 'application/json'
  }

<<<<<<< HEAD
  const result = await httpClient.request({
    url,
    method: normalizedMethod,
    data,
    params,
    headers: requestHeaders,
    timeout,
    withToken
  })

  return result
=======
  const fetchPromise = fetch(fullUrl, {
    method: normalizedMethod,
    headers: requestHeaders,
    body:
      normalizedMethod === 'GET'
        ? undefined
        : isFormData
          ? data
          : JSON.stringify(data || {}),
    signal: controller.signal
  })

  const response = await withTimeout(fetchPromise, timeout, controller)
  const result = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(result.message || `请求失败(${response.status})`)
  }

  return normalizeResponse(result)
>>>>>>> f6542e7 (first-version)
}

export const streamRequest = async ({
  url,
  data,
<<<<<<< HEAD
  onOpen,
  onMessage,
  onDone,
  onError,
  timeout = 30000,
  headers = {},
  signal
}) => {
  // 统一流式请求入口（用于 AI 实时回复）。
  const token = getToken()
  const fullUrl = normalizeUrl(BASE_URL, url)
  const controller = new AbortController()
  let timer = null

  if (signal) {
    if (signal.aborted) {
      controller.abort()
    } else {
      signal.addEventListener('abort', () => controller.abort(), { once: true })
    }
  }

  timer = setTimeout(() => controller.abort(), timeout)

  try {
    await fetchEventSource(fullUrl, {
      method: 'POST',
      headers: {
        Accept: 'text/event-stream',
        'Content-Type': 'application/json',
=======
  onChunk,
  onDone,
  timeout = 30000,
  headers = {}
}) => {
  const controller = new AbortController()
  const fullUrl = normalizeUrl(BASE_URL, url)
  const token = getToken()

  const response = await withTimeout(
    console.log('Making stream request to', fullUrl, 'with data', data) ||
    fetch(fullUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
>>>>>>> f6542e7 (first-version)
        ...(token ? { token } : {}),
        ...headers
      },
      body: JSON.stringify(data || {}),
<<<<<<< HEAD
      openWhenHidden: true,
      async onopen(response) {
        // 建立连接时先检查状态码。
        if (!response.ok) {
          throw new Error(`流式请求失败(${response.status})`)
        }
        await onOpen?.(response)
      },
      onmessage(event) {
        // 每收到一条流式消息，就回调给外部处理。
        onMessage?.(event)
      },
      onclose() {
        onDone?.()
      },
      onerror(error) {
        onError?.(error)
        throw error
      },
      signal: controller.signal
    })
  } finally {
    clearTimeout(timer)
  }

  return controller
}

const pickData = (res) => {
  // 兼容不同后端结构：优先取 res.data。
=======
      signal: controller.signal
    }),
    timeout,
    controller
  )

  if (!response.ok || !response.body) {
    throw new Error(`流式请求失败(${response.status})`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder('utf-8')
  let done = false

  while (!done) {
    const readResult = await reader.read()
    done = readResult.done
    if (done) {
      break
    }

    const chunk = decoder.decode(readResult.value, { stream: true })
    const lines = chunk.split('\n')
    lines.forEach((line) => {
      const trimmed = line.trim()
      if (!trimmed) {
        return
      }

      if (trimmed.startsWith('data:')) {
        const dataPart = trimmed.slice(5).trim()
        if (dataPart && dataPart !== '[DONE]') {
          onChunk?.(dataPart)
        }
        return
      }

      onChunk?.(trimmed)
    })
  }

  onDone?.()
}

const pickData = (res) => {
>>>>>>> f6542e7 (first-version)
  if (res && typeof res === 'object' && 'data' in res) {
    return res.data
  }
  return res
}

const pickTokenFromLogin = (res) => {
<<<<<<< HEAD
  // 登录返回中提取 token，兼容多种字段名。
=======
>>>>>>> f6542e7 (first-version)
  const data = pickData(res)
  return data?.token || data?.accessToken || res?.token || ''
}

export const pickUserRoleFromLoginResponse = (res) => {
<<<<<<< HEAD
  // 登录返回中提取角色，兼容多种字段名。
=======
>>>>>>> f6542e7 (first-version)
  const data = pickData(res)

  if (typeof data?.isAdmin === 'boolean') {
    return data.isAdmin ? 'admin' : 'user'
  }

  return normalizeUserRole(data?.userType || data?.roleType || data?.role || res?.userType || res?.role)
}

export const loginRequest = async (payload) => {
<<<<<<< HEAD
  // 登录：请求接口 + 保存 token + 保存角色。
=======
>>>>>>> f6542e7 (first-version)
  const res = await request({
    url: API.login,
    method: 'POST',
    data: payload,
    withToken: false
  })
  const token = pickTokenFromLogin(res)
  if (token) {
    setToken(token)
  }

  setStoredUserRole(pickUserRoleFromLoginResponse(res))
  return res
}

export const registerRequest = (payload) => {
<<<<<<< HEAD
  // 注册。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.register,
    method: 'POST',
    data: payload,
    withToken: false
  })
}

export const getConsultationSessionsRequest = ({ pageNum = 1, pageSize = 20 } = {}) => {
<<<<<<< HEAD
  // 获取咨询会话分页列表。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.sessionsPage,
    method: 'GET',
    params: { pageNum, pageSize }
  })
}

export const getSessionMessagesRequest = (sessionId) => {
<<<<<<< HEAD
  // 获取会话消息。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.sessionMessages(sessionId),
    method: 'GET'
  })
}

export const createSessionRequest = (payload) => {
<<<<<<< HEAD
  // 新建咨询会话。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.sessionStart,
    method: 'POST',
    data: payload
  })
}

<<<<<<< HEAD
export const streamChatRequest = ({ sessionId, userMessage, onOpen, onMessage, onDone, onError, signal }) => {
  // 发送流式聊天请求。
  return streamRequest({
    url: API.sessionStream,
    data: { sessionId, userMessage },
    onOpen,
    onMessage,
    onDone,
    onError,
    signal
=======
export const streamChatRequest = ({ sessionId, userMessage, onChunk, onDone }) => {
  return streamRequest({
    url: API.sessionStream,
    data: { sessionId, userMessage },
    onChunk,
    onDone
>>>>>>> f6542e7 (first-version)
  })
}

export const getSessionEmotionRequest = (sessionId) => {
<<<<<<< HEAD
  // 获取会话对应的情绪分析。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.sessionEmotion(sessionId),
    method: 'GET'
  })
}

export const deleteSessionRequest = (sessionId) => {
<<<<<<< HEAD
  // 删除会话。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.sessionDelete(sessionId),
    method: 'DELETE'
  })
}

export const upsertEmotionDiaryRequest = (payload) => {
<<<<<<< HEAD
  // 新增或更新情绪日记。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.emotionDiary,
    method: 'POST',
    data: payload
  })
}

export const getKnowledgeArticlesRequest = ({
  sortField = 'readCount',
  sortDirection = 'desc',
  currentPage = 1,
  size = 10
} = {}) => {
<<<<<<< HEAD
  // 获取知识文章分页列表。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.knowledgePage,
    method: 'GET',
    params: { sortField, sortDirection, currentPage, size }
  })
}

export const getKnowledgeArticleDetailRequest = (id) => {
<<<<<<< HEAD
  // 获取知识文章详情。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: API.knowledgeDetail(id),
    method: 'GET'
  })
}

<<<<<<< HEAD
export const getStoredToken = getToken // 导出读取 token 方法。
export const pickResponseData = pickData // 导出统一的数据提取方法。
=======
export const getStoredToken = getToken
export const pickResponseData = pickData
>>>>>>> f6542e7 (first-version)
