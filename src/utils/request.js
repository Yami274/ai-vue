const DEFAULT_BASE_URL = 'http://localhost:1235/api'
const BASE_URL = import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL
const DEFAULT_TIMEOUT = 15000
const TOKEN_KEY = 'user_token'
const USER_ROLE_KEY = 'user_role'

export const API = {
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

const getToken = () => localStorage.getItem(TOKEN_KEY) || ''

export const setToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }
}

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_ROLE_KEY)
}

const normalizeUserRole = (raw) => {
  if (raw === undefined || raw === null || raw === '') {
    return 'user'
  }

  const value = String(raw).toLowerCase()
  const adminValues = ['2', 'admin', 'administrator', 'role_admin', 'system_admin']
  return adminValues.includes(value) ? 'admin' : 'user'
}

export const setStoredUserRole = (role) => {
  localStorage.setItem(USER_ROLE_KEY, normalizeUserRole(role))
}

export const getStoredUserRole = () => normalizeUserRole(localStorage.getItem(USER_ROLE_KEY) || 'user')

const normalizeUrl = (base, path) => {
  const normalizedBase = base.replace(/\/+$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  let fullPath = `${normalizedBase}${normalizedPath}`

  // 防止 base=/api 且 path=/api/... 时出现 /api/api/... 的重复。
  fullPath = fullPath.replace(/\/api\/api\//, '/api/')
  return fullPath
}

const buildQueryString = (params = {}) => {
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

const extractErrorMessage = (payload, fallback = '请求失败') => {
  if (!payload || typeof payload !== 'object') {
    return fallback
  }

  return payload.msg || payload.message || payload.error || fallback
}

const normalizeResponse = (result) => {
  if (result && typeof result === 'object' && 'code' in result) {
    const successCodes = [0, 200, '0', '200']
    if (!successCodes.includes(result.code)) {
      throw new Error(extractErrorMessage(result, '请求失败'))
    }
  }
  return result
}

export const request = async ({
  url,
  method = 'GET',
  data,
  params,
  headers = {},
  timeout = DEFAULT_TIMEOUT,
  withToken = true
}) => {
  const normalizedMethod = method.toUpperCase()
  const controller = new AbortController()
  const fullUrl = `${normalizeUrl(BASE_URL, url)}${buildQueryString(params)}`
  const isFormData = typeof FormData !== 'undefined' && data instanceof FormData

  const token = getToken()
  const requestHeaders = {
    ...(withToken && token ? { token } : {}),
    ...headers
  }

  if (!isFormData && normalizedMethod !== 'GET' && !requestHeaders['Content-Type']) {
    requestHeaders['Content-Type'] = 'application/json'
  }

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
    throw new Error(extractErrorMessage(result, `请求失败(${response.status})`))
  }

  return normalizeResponse(result)
}

export const streamRequest = async ({
  url,
  data,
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
        ...(token ? { token } : {}),
        ...headers
      },
      body: JSON.stringify(data || {}),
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
  if (res && typeof res === 'object' && 'data' in res) {
    return res.data
  }
  return res
}

const pickTokenFromLogin = (res) => {
  const data = pickData(res)
  return data?.token || data?.accessToken || res?.token || ''
}

export const pickUserRoleFromLoginResponse = (res) => {
  const data = pickData(res)

  if (typeof data?.isAdmin === 'boolean') {
    return data.isAdmin ? 'admin' : 'user'
  }

  return normalizeUserRole(data?.userType || data?.roleType || data?.role || res?.userType || res?.role)
}

export const loginRequest = async (payload) => {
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
  return request({
    url: API.register,
    method: 'POST',
    data: payload,
    withToken: false
  })
}

export const getConsultationSessionsRequest = ({ pageNum = 1, pageSize = 20 } = {}) => {
  return request({
    url: API.sessionsPage,
    method: 'GET',
    params: { pageNum, pageSize }
  })
}

export const getSessionMessagesRequest = (sessionId) => {
  return request({
    url: API.sessionMessages(sessionId),
    method: 'GET'
  })
}

export const createSessionRequest = (payload) => {
  return request({
    url: API.sessionStart,
    method: 'POST',
    data: payload
  })
}

export const streamChatRequest = ({ sessionId, userMessage, onChunk, onDone }) => {
  return streamRequest({
    url: API.sessionStream,
    data: { sessionId, userMessage },
    onChunk,
    onDone
  })
}

export const getSessionEmotionRequest = (sessionId) => {
  return request({
    url: API.sessionEmotion(sessionId),
    method: 'GET'
  })
}

export const deleteSessionRequest = (sessionId) => {
  return request({
    url: API.sessionDelete(sessionId),
    method: 'DELETE'
  })
}

export const upsertEmotionDiaryRequest = (payload) => {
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
  return request({
    url: API.knowledgePage,
    method: 'GET',
    params: { sortField, sortDirection, currentPage, size }
  })
}

export const getKnowledgeArticleDetailRequest = (id) => {
  return request({
    url: API.knowledgeDetail(id),
    method: 'GET'
  })
}

export const getStoredToken = getToken
export const pickResponseData = pickData
