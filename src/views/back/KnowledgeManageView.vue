<template>
  <div class="knowledge-manage">
<<<<<<< HEAD
    <!-- 后台知识管理页：文章列表、编辑、新增、发布状态管理。 -->
=======
>>>>>>> f6542e7 (first-version)
    <el-card>
      <template #header>
        <div class="header-row">
          <span>知识文章管理</span>
          <el-button type="primary" @click="handleOpenCreate">新增文章</el-button>
        </div>
      </template>

      <el-form :inline="true" :model="query" class="filter-form">
        <el-form-item label="标题">
          <el-input v-model="query.title" placeholder="文章标题" clearable />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="query.categoryId" placeholder="全部" clearable style="width: 160px">
            <el-option v-for="item in categoryOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" placeholder="全部" clearable style="width: 120px">
            <el-option label="发布" value="1" />
            <el-option label="下线" value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadArticles">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="articleList" v-loading="loading" border>
        <el-table-column prop="title" label="标题" min-width="220" />
        <el-table-column prop="categoryName" label="分类" width="120" />
        <el-table-column prop="authorName" label="作者" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 1 || scope.row.status === '1' ? 'success' : 'info'">
              {{ scope.row.status === 1 || scope.row.status === '1' ? '发布' : '下线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="scope">
            <el-button text type="primary" @click="handleOpenEdit(scope.row)">编辑</el-button>
            <el-button
              text
              :type="scope.row.status === 1 || scope.row.status === '1' ? 'warning' : 'success'"
              @click="handleChangeStatus(scope.row)"
            >
              {{ scope.row.status === 1 || scope.row.status === '1' ? '下线' : '发布' }}
            </el-button>
            <el-button text type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pager">
        <el-pagination
          background
          layout="prev, pager, next"
          :current-page="query.currentPage"
          :page-size="query.size"
          :total="total"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑文章' : '新增文章'" width="760px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="90px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="formData.title" />
        </el-form-item>
        <el-form-item label="分类" prop="categoryId">
          <el-select v-model="formData.categoryId" style="width: 100%">
            <el-option v-for="item in categoryOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="摘要" prop="summary">
          <el-input v-model="formData.summary" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="标签" prop="tags">
          <el-input v-model="formData.tags" placeholder="多个标签用逗号分隔" />
        </el-form-item>
        <el-form-item label="封面" prop="coverImage">
          <div class="cover-upload">
            <el-image v-if="formData.coverImage" :src="formData.coverImage" fit="cover" class="cover-preview" />
            <el-upload :show-file-list="false" :http-request="handleUpload">
              <el-button>上传封面</el-button>
            </el-upload>
          </div>
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input v-model="formData.content" type="textarea" :rows="10" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          {{ isEdit ? '保存' : '新增' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
<<<<<<< HEAD
// 知识管理脚本：加载列表、编辑弹窗、上传封面和提交保存。
=======
>>>>>>> f6542e7 (first-version)
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  addKnowledgeArticleRequest,
  deleteKnowledgeArticleRequest,
  getCategoryTreeRequest,
  getKnowledgeArticleDetailAdminRequest,
  getKnowledgeArticleListAdminRequest,
  updateKnowledgeArticleRequest,
  updateKnowledgeArticleStatusRequest,
  uploadFileRequest
} from '../../api/admin'
import { pickResponseData } from '../../utils/request'

const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const isEdit = ref(false)
const formRef = ref(null)
const articleList = ref([])
const total = ref(0)
const categoryOptions = ref([])

const query = reactive({
  title: '',
  categoryId: '',
  status: '',
  authorName: '',
  currentPage: 1,
  size: 10
})

const createEmptyForm = () => ({
  id: '',
  title: '',
  content: '',
  coverImage: '',
  categoryId: '',
  summary: '',
  tags: ''
})

const formData = reactive(createEmptyForm())

const rules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }],
  coverImage: [{ required: true, message: '请上传封面', trigger: 'change' }],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }],
  summary: [{ required: true, message: '请输入摘要', trigger: 'blur' }],
  tags: [{ required: true, message: '请输入标签', trigger: 'blur' }]
}

const loadCategories = async () => {
  try {
    const res = await getCategoryTreeRequest()
    const data = pickResponseData(res) || []
    const list = Array.isArray(data) ? data : data.records || data.list || []
    categoryOptions.value = list.map((item, idx) => ({
      label: item.name || item.label || `分类${idx + 1}`,
      value: item.id || item.value || idx + 1
    }))
  } catch (error) {
    ElMessage.error(error?.message || '加载分类失败')
  }
}

const loadArticles = async () => {
  try {
    loading.value = true
    const res = await getKnowledgeArticleListAdminRequest(query)
    const data = pickResponseData(res) || {}
    const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
    articleList.value = list.map((item) => ({
      ...item,
      id: item.id || item.articleId,
      categoryName: item.categoryName || item.category || '-'
    }))
    total.value = data.total || list.length || 0
  } catch (error) {
    ElMessage.error(error?.message || '加载文章列表失败')
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  query.currentPage = page
  loadArticles()
}

const handleReset = () => {
  query.title = ''
  query.categoryId = ''
  query.status = ''
  query.authorName = ''
  query.currentPage = 1
  loadArticles()
}

const resetForm = () => {
  Object.assign(formData, createEmptyForm())
}

const handleOpenCreate = () => {
  isEdit.value = false
  resetForm()
  dialogVisible.value = true
}

const handleOpenEdit = async (row) => {
  if (!row?.id) {
    return
  }
  isEdit.value = true
  dialogVisible.value = true
  try {
    const res = await getKnowledgeArticleDetailAdminRequest(row.id)
    const detail = pickResponseData(res) || row
    Object.assign(formData, {
      id: detail.id || row.id,
      title: detail.title || '',
      content: detail.content || '',
      coverImage: detail.coverImage || detail.cover || '',
      categoryId: detail.categoryId || '',
      summary: detail.summary || '',
      tags: Array.isArray(detail.tags) ? detail.tags.join(',') : detail.tags || ''
    })
  } catch (error) {
    ElMessage.error(error?.message || '加载文章详情失败')
  }
}

const handleChangeStatus = async (row) => {
  if (!row?.id) {
    return
  }

  try {
    const nextStatus = row.status === 1 || row.status === '1' ? '2' : '1'
    await updateKnowledgeArticleStatusRequest(row.id, nextStatus)
    ElMessage.success('状态更新成功')
    loadArticles()
  } catch (error) {
    ElMessage.error(error?.message || '状态更新失败')
  }
}

const handleDelete = async (row) => {
  if (!row?.id) {
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该文章吗？', '提示', { type: 'warning' })
    await deleteKnowledgeArticleRequest(row.id)
    ElMessage.success('删除成功')
    loadArticles()
  } catch {
    // 取消删除或失败都不额外提示
  }
}

const handleUpload = async (options) => {
  try {
    const res = await uploadFileRequest({
      file: options.file,
      businessType: 'ARTICLE',
      businessId: formData.id || '',
      businessField: 'cover'
    })
    const data = pickResponseData(res) || {}
    formData.coverImage = data.url || data.fileUrl || data.path || ''
    if (!formData.coverImage) {
      throw new Error('上传成功但未返回文件地址')
    }
    ElMessage.success('上传成功')
  } catch (error) {
    ElMessage.error(error?.message || '上传失败')
  }
}

const handleSubmit = async () => {
  if (!formRef.value) {
    return
  }

  try {
    await formRef.value.validate()
    submitting.value = true
    const payload = {
      id: formData.id,
      title: formData.title,
      content: formData.content,
      coverImage: formData.coverImage,
      categoryId: Number(formData.categoryId),
      summary: formData.summary,
      tags: formData.tags
    }

    if (isEdit.value) {
      await updateKnowledgeArticleRequest(formData.id, payload)
      ElMessage.success('保存成功')
    } else {
      await addKnowledgeArticleRequest(payload)
      ElMessage.success('新增成功')
    }

    dialogVisible.value = false
    loadArticles()
  } catch (error) {
    if (error?.message) {
      ElMessage.error(error.message)
    }
  } finally {
    submitting.value = false
  }
}

onMounted(async () => {
  await loadCategories()
  await loadArticles()
})
</script>

<style scoped lang="scss">
.knowledge-manage {
<<<<<<< HEAD
/* 知识管理样式：定义筛选区、表格和编辑弹窗布局。 */
=======
>>>>>>> f6542e7 (first-version)
  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .filter-form {
    margin-bottom: 10px;
  }

  .pager {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
  }

  .cover-upload {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .cover-preview {
    width: 120px;
    height: 80px;
    border-radius: 6px;
  }
}
</style>
