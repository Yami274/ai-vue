import { request } from '../utils/request'

export const getCategoryTreeRequest = () => {
  return request({
    url: '/knowledge/category/tree',
    method: 'GET'
  })
}

export const getKnowledgeArticleListAdminRequest = (params = {}) => {
  return request({
    url: '/knowledge/article/page',
    method: 'GET',
    params
  })
}

export const addKnowledgeArticleRequest = (payload) => {
  return request({
    url: '/knowledge/article',
    method: 'POST',
    data: payload
  })
}

export const updateKnowledgeArticleStatusRequest = (id, status) => {
  return request({
    url: `/knowledge/article/${id}/status`,
    method: 'PUT',
    data: { status }
  })
}

export const getKnowledgeArticleDetailAdminRequest = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'GET'
  })
}

export const updateKnowledgeArticleRequest = (id, payload) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'PUT',
    data: payload
  })
}

export const deleteKnowledgeArticleRequest = (id) => {
  return request({
    url: `/knowledge/article/${id}`,
    method: 'DELETE'
  })
}

export const getAdminConsultationSessionsRequest = (params = {}) => {
  return request({
    url: '/psychological-chat/sessions',
    method: 'GET',
    params
  })
}

export const getAdminSessionMessagesRequest = (sessionId) => {
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'GET'
  })
}

export const getAdminEmotionDiaryPageRequest = (params = {}) => {
  return request({
    url: '/emotion-diary/admin/page',
    method: 'GET',
    params
  })
}

export const deleteAdminEmotionDiaryRequest = (id) => {
  return request({
    url: `/emotion-diary/admin/${id}`,
    method: 'DELETE'
  })
}

export const getAdminOverviewRequest = () => {
  return request({
    url: '/data-analytics/overview',
    method: 'GET'
  })
}

export const uploadFileRequest = ({ file, businessType = 'ARTICLE', businessId = '', businessField = 'cover' }) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('businessType', businessType)
  formData.append('businessId', businessId)
  formData.append('businessField', businessField)

  return request({
    url: '/file/upload',
    method: 'POST',
    data: formData
  })
}

export const adminLogoutRequest = () => {
  return request({
    url: '/user/logout',
    method: 'POST'
  })
}
