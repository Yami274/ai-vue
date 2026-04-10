import { request } from '../utils/request' // 引入统一请求方法。

export const getCategoryTreeRequest = () => {
  // 获取知识分类树。
  return request({
    url: '/knowledge/category/tree',
    method: 'GET'
  })
}

export const getKnowledgeArticleListAdminRequest = (params = {}) => {
  // 后台分页查询知识文章。
  return request({
    url: '/knowledge/article/page',
    method: 'GET',
    params
  })
}

export const addKnowledgeArticleRequest = (payload) => {
  // 新增知识文章。
  return request({
    url: '/knowledge/article',
    method: 'POST',
    data: payload
  })
}

export const updateKnowledgeArticleStatusRequest = (id, status) => {
  // 修改文章状态（如上架/下架）。
  return request({
    url: `/knowledge/article/${id}/status`,
    method: 'PUT',
    data: { status }
  })
}

export const getKnowledgeArticleDetailAdminRequest = (id) => {
  // 获取单篇文章详情。
  return request({
    url: `/knowledge/article/${id}`,
    method: 'GET'
  })
}

export const updateKnowledgeArticleRequest = (id, payload) => {
  // 更新文章内容。
  return request({
    url: `/knowledge/article/${id}`,
    method: 'PUT',
    data: payload
  })
}

export const deleteKnowledgeArticleRequest = (id) => {
  // 删除文章。
  return request({
    url: `/knowledge/article/${id}`,
    method: 'DELETE'
  })
}

export const getAdminConsultationSessionsRequest = (params = {}) => {
  // 获取后台咨询会话列表。
  return request({
    url: '/psychological-chat/sessions',
    method: 'GET',
    params
  })
}

export const getAdminSessionMessagesRequest = (sessionId) => {
  // 获取某个会话下的全部消息。
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'GET'
  })
}

export const getAdminEmotionDiaryPageRequest = (params = {}) => {
  // 后台分页获取情绪日记。
  return request({
    url: '/emotion-diary/admin/page',
    method: 'GET',
    params
  })
}

export const deleteAdminEmotionDiaryRequest = (id) => {
  // 删除指定情绪日记。
  return request({
    url: `/emotion-diary/admin/${id}`,
    method: 'DELETE'
  })
}

export const getAdminOverviewRequest = () => {
  // 获取后台首页统计总览。
  return request({
    url: '/data-analytics/overview',
    method: 'GET'
  })
}

export const uploadFileRequest = ({ file, businessType = 'ARTICLE', businessId = '', businessField = 'cover' }) => {
  // 构造表单数据，用于上传文件。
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
  // 调用后端退出接口。
  return request({
    url: '/user/logout',
    method: 'POST'
  })
}
