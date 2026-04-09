<<<<<<< HEAD
import { request } from '../utils/request' // 引入统一请求方法。

export const getCategoryTreeRequest = () => {
  // 获取知识分类树。
=======
import { request } from '../utils/request'

export const getCategoryTreeRequest = () => {
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/knowledge/category/tree',
    method: 'GET'
  })
}

export const getKnowledgeArticleListAdminRequest = (params = {}) => {
<<<<<<< HEAD
  // 后台分页查询知识文章。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/knowledge/article/page',
    method: 'GET',
    params
  })
}

export const addKnowledgeArticleRequest = (payload) => {
<<<<<<< HEAD
  // 新增知识文章。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/knowledge/article',
    method: 'POST',
    data: payload
  })
}

export const updateKnowledgeArticleStatusRequest = (id, status) => {
<<<<<<< HEAD
  // 修改文章状态（如上架/下架）。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/knowledge/article/${id}/status`,
    method: 'PUT',
    data: { status }
  })
}

export const getKnowledgeArticleDetailAdminRequest = (id) => {
<<<<<<< HEAD
  // 获取单篇文章详情。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/knowledge/article/${id}`,
    method: 'GET'
  })
}

export const updateKnowledgeArticleRequest = (id, payload) => {
<<<<<<< HEAD
  // 更新文章内容。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/knowledge/article/${id}`,
    method: 'PUT',
    data: payload
  })
}

export const deleteKnowledgeArticleRequest = (id) => {
<<<<<<< HEAD
  // 删除文章。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/knowledge/article/${id}`,
    method: 'DELETE'
  })
}

export const getAdminConsultationSessionsRequest = (params = {}) => {
<<<<<<< HEAD
  // 获取后台咨询会话列表。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/psychological-chat/sessions',
    method: 'GET',
    params
  })
}

export const getAdminSessionMessagesRequest = (sessionId) => {
<<<<<<< HEAD
  // 获取某个会话下的全部消息。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/psychological-chat/sessions/${sessionId}/messages`,
    method: 'GET'
  })
}

export const getAdminEmotionDiaryPageRequest = (params = {}) => {
<<<<<<< HEAD
  // 后台分页获取情绪日记。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/emotion-diary/admin/page',
    method: 'GET',
    params
  })
}

export const deleteAdminEmotionDiaryRequest = (id) => {
<<<<<<< HEAD
  // 删除指定情绪日记。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: `/emotion-diary/admin/${id}`,
    method: 'DELETE'
  })
}

export const getAdminOverviewRequest = () => {
<<<<<<< HEAD
  // 获取后台首页统计总览。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/data-analytics/overview',
    method: 'GET'
  })
}

export const uploadFileRequest = ({ file, businessType = 'ARTICLE', businessId = '', businessField = 'cover' }) => {
<<<<<<< HEAD
  // 构造表单数据，用于上传文件。
=======
>>>>>>> f6542e7 (first-version)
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
<<<<<<< HEAD
  // 调用后端退出接口。
=======
>>>>>>> f6542e7 (first-version)
  return request({
    url: '/user/logout',
    method: 'POST'
  })
}
