<template>
  <div class="emotion-page">
<<<<<<< HEAD
    <!-- 后台情绪日志页：查看、筛选和删除用户日记记录。 -->
=======
>>>>>>> f6542e7 (first-version)
    <el-card v-loading="loading" shadow="never">
      <h2 class="page-title">情绪日志</h2>

      <el-form :inline="true" :model="query" class="filter-form">
        <el-form-item label="用户ID">
          <el-input v-model="query.userId" placeholder="请输入用户ID" clearable style="width: 250px" />
        </el-form-item>
        <el-form-item label="情绪评分">
          <el-select v-model="scoreRange" placeholder="选择评分范围" clearable style="width: 250px">
            <el-option label="1-2 分" value="1-2" />
            <el-option label="3-4 分" value="3-4" />
            <el-option label="5-6 分" value="5-6" />
            <el-option label="7-8 分" value="7-8" />
            <el-option label="9-10 分" value="9-10" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">查询</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <el-table :data="diaryList" border>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column label="会话ID" width="120">
          <template #default="scope">
            <el-avatar size="small" class="session-avatar">{{ scope.row.sessionId || '-' }}</el-avatar>
          </template>
        </el-table-column>
        <el-table-column prop="diaryDate" label="记录日期" width="130" />
        <el-table-column prop="moodScore" label="情绪评分" width="230">
          <template #default="scope">
            <el-rate :model-value="normalizeRate(scope.row.moodScore)" disabled text-color="#ff9900" />
          </template>
        </el-table-column>
        <el-table-column label="生活指标" min-width="150">
          <template #default="scope">
            <div>睡眠: {{ scope.row.sleepQuality ?? '-' }}/5</div>
            <div>压力: {{ scope.row.stressLevel ?? '-' }}/5</div>
          </template>
        </el-table-column>
        <el-table-column prop="triggerFactors" label="情绪触发因素" min-width="180">
          <template #default="scope">
            {{ formatTriggerFactors(scope.row.triggerFactors) }}
          </template>
        </el-table-column>
        <el-table-column prop="content" label="日记内容" min-width="200" show-overflow-tooltip />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="scope">
            <el-button text type="primary" @click="handleOpenDetail(scope.row)">详情</el-button>
            <el-button text type="danger" @click="handleDeleteDiary(scope.row)">删除</el-button>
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

    <el-dialog v-model="detailVisible" title="情绪日志详情" width="720px">
      <div v-if="currentDiary" class="detail-content">
        <div class="detail-item"><strong>用户ID：</strong>{{ currentDiary.userId || '-' }}</div>
        <div class="detail-item"><strong>会话ID：</strong>{{ currentDiary.sessionId || '-' }}</div>
        <div class="detail-item"><strong>记录日期：</strong>{{ currentDiary.diaryDate || '-' }}</div>
        <div class="detail-item"><strong>情绪评分：</strong>{{ currentDiary.moodScore || '-' }}</div>
        <div class="detail-item"><strong>主导情绪：</strong>{{ currentDiary.dominantEmotion || '-' }}</div>
        <div class="detail-item"><strong>触发因素：</strong>{{ formatTriggerFactors(currentDiary.triggerFactors) }}</div>
        <div class="detail-item"><strong>生活指标：</strong>
          睡眠 {{ currentDiary.sleepQuality ?? '-' }}/5，压力 {{ currentDiary.stressLevel ?? '-' }}/5
        </div>
        <div class="detail-item"><strong>日记内容：</strong>{{ currentDiary.content || '-' }}</div>
      </div>
      <el-empty v-else description="暂无详情" />
    </el-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
<<<<<<< HEAD
// 情绪日志脚本：加载分页数据、查看详情和执行删除。
=======
>>>>>>> f6542e7 (first-version)
import { ElMessage, ElMessageBox } from 'element-plus'
import { deleteAdminEmotionDiaryRequest, getAdminEmotionDiaryPageRequest } from '../../api/admin'
import { pickResponseData } from '../../utils/request'

const loading = ref(false)
const diaryList = ref([])
const total = ref(0)
const currentDiary = ref(null)
const detailVisible = ref(false)
const scoreRange = ref('')

const query = reactive({
  currentPage: 1,
  size: 10,
  userId: '',
  minMoodScore: '',
  maxMoodScore: ''
})

const normalizeRate = (score) => {
  const numericScore = Number(score || 0)
  if (!Number.isFinite(numericScore) || numericScore <= 0) {
    return 0
  }
  return Math.max(1, Math.min(10, Math.round(numericScore)))
}

const formatTriggerFactors = (value) => {
  if (Array.isArray(value)) {
    return value.join('、')
  }
  if (typeof value === 'string' && value.trim()) {
    return value
  }
  return '-'
}

const parseScoreRange = () => {
  if (!scoreRange.value) {
    query.minMoodScore = ''
    query.maxMoodScore = ''
    return
  }

  const [min, max] = scoreRange.value.split('-')
  query.minMoodScore = Number(min)
  query.maxMoodScore = Number(max)
}

const loadDiaryPage = async () => {
  try {
    loading.value = true
    const res = await getAdminEmotionDiaryPageRequest(query)
    const data = pickResponseData(res) || {}
    const list = data.records || data.list || data.items || (Array.isArray(data) ? data : [])
    diaryList.value = list.map((item) => ({
      ...item,
      content: item.content || item.diaryContent || item.record || ''
    }))
    total.value = data.total || list.length || 0
  } catch (error) {
    ElMessage.error(error?.message || '加载情绪日记失败')
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  query.currentPage = page
  loadDiaryPage()
}

const handleOpenDetail = (row) => {
  currentDiary.value = row
  detailVisible.value = true
}

const handleSearch = () => {
  parseScoreRange()
  query.currentPage = 1
  loadDiaryPage()
}

const handleReset = () => {
  query.userId = ''
  query.minMoodScore = ''
  query.maxMoodScore = ''
  query.currentPage = 1
  scoreRange.value = ''
  loadDiaryPage()
}

const handleDeleteDiary = async (row) => {
  if (!row?.id) {
    ElMessage.warning('当前记录缺少ID，无法删除')
    return
  }

  try {
    await ElMessageBox.confirm('确认删除该情绪日记吗？', '提示', { type: 'warning' })
    await deleteAdminEmotionDiaryRequest(row.id)
    ElMessage.success('删除成功')
    await loadDiaryPage()
  } catch {
    // 用户取消或删除失败都不额外提示
  }
}

onMounted(() => {
  loadDiaryPage()
})
</script>

<style scoped lang="scss">
.emotion-page {
<<<<<<< HEAD
/* 情绪日志样式：定义详情弹窗和 AI 分析信息展示。 */
=======
>>>>>>> f6542e7 (first-version)
  .page-title {
    margin: 0 0 16px;
    font-size: 34px;
    font-weight: 700;
    color: #1f2937;
  }

  .filter-form {
    margin-bottom: 12px;
  }

  .session-avatar {
    background: #d6dae1;
    color: #6b7280;
  }

  .pager {
    display: flex;
    justify-content: flex-start;
    margin-top: 12px;
  }

  .detail-content {
    .detail-item {
      margin-bottom: 10px;
      line-height: 1.7;
      color: #374151;
    }
  }
}
</style>
