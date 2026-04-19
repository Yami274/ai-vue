<template>
  <div class="dashboard-container" v-loading="loading">
    <el-row :gutter="16">
      <el-col :span="6" v-for="item in cards" :key="item.title">
        <el-card>
          <div class="card-content">
            <div class="avatar" :class="item.type">
              <el-icon color="#fff" :size="26"><component :is="item.icon" /></el-icon>
            </div>
            <div class="info">
              <p class="title">{{ item.title }}</p>
              <p class="value">{{ item.value }}</p>
              <p class="subtitle-title">{{ item.subTitle }}</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" style="margin-top: 16px">
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="chart-title">情绪趋势分析</div>
          </template>
          <div ref="emotionChartRef" class="chart-box"></div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card>
          <template #header>
            <div class="chart-title">咨询会话统计</div>
          </template>
          <div class="consultation-stats">
            <div class="stat-item" v-for="stat in stats" :key="stat.label">
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-value">{{ stat.value }}</div>
            </div>
          </div>
          <div ref="consultationChartRef" class="chart-box"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { ChatDotRound, Document, User, Sunny } from '@element-plus/icons-vue'
import { getAdminOverviewRequest } from '../../api/admin'
import { pickResponseData } from '../../utils/request'

const loading = ref(false)
const emotionChartRef = ref(null)
const consultationChartRef = ref(null)

let emotionChart = null
let consultationChart = null
let resizeHandler = null

const emotionTrendData = ref([])
const consultationTrendData = ref([])

const formatMood = (value) => {
  const num = Number(value)
  if (Number.isNaN(num)) {
    return '-'
  }
  return `${num.toFixed(1)}/10`
}

const formatDateList = (days = 14) => {
  const list = []
  const now = new Date()
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(now)
    date.setDate(now.getDate() - i)
    const yyyy = date.getFullYear()
    const mm = String(date.getMonth() + 1).padStart(2, '0')
    const dd = String(date.getDate()).padStart(2, '0')
    list.push(`${yyyy}-${mm}-${dd}`)
  }
  return list
}

const normalizeTrendRows = (rows, dateField, valueFields = []) => {
  const map = new Map()
  ;(rows || []).forEach((row) => {
    const key = row?.[dateField]
    if (!key) {
      return
    }
    map.set(key, row)
  })

  const dates = formatDateList(14)
  return dates.map((date) => {
    const row = map.get(date) || {}
    const data = { date }
    valueFields.forEach((field) => {
      data[field] = Number(row[field] || 0)
    })
    return data
  })
}

const renderEmotionChart = () => {
  if (!emotionChartRef.value) {
    return
  }

  if (!emotionChart) {
    emotionChart = echarts.init(emotionChartRef.value)
  }

  const xAxis = emotionTrendData.value.map((item) => item.date)
  const moodSeries = emotionTrendData.value.map((item) => item.avgMoodScore)
  const diarySeries = emotionTrendData.value.map((item) => item.diaryCount)

  emotionChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['平均情绪评分', '记录数量'] },
    grid: { left: 40, right: 42, top: 46, bottom: 36 },
    xAxis: {
      type: 'category',
      data: xAxis,
      axisLabel: { color: '#6b7280', hideOverlap: true }
    },
    yAxis: [
      {
        type: 'value',
        min: 0,
        max: 10,
        axisLabel: { color: '#6b7280' }
      },
      {
        type: 'value',
        minInterval: 1,
        axisLabel: { color: '#6b7280' }
      }
    ],
    series: [
      {
        name: '平均情绪评分',
        type: 'line',
        smooth: true,
        yAxisIndex: 0,
        data: moodSeries,
        symbolSize: 6,
        lineStyle: { width: 2, color: '#e6a23c' },
        itemStyle: { color: '#e6a23c' }
      },
      {
        name: '记录数量',
        type: 'line',
        smooth: true,
        yAxisIndex: 1,
        data: diarySeries,
        symbolSize: 6,
        lineStyle: { width: 2, color: '#f56c6c' },
        itemStyle: { color: '#f56c6c' }
      }
    ]
  })
}

const renderConsultationChart = () => {
  if (!consultationChartRef.value) {
    return
  }

  if (!consultationChart) {
    consultationChart = echarts.init(consultationChartRef.value)
  }

  const xAxis = consultationTrendData.value.map((item) => item.date)
  const sessionSeries = consultationTrendData.value.map((item) => item.sessionCount)
  const userSeries = consultationTrendData.value.map((item) => item.userCount)

  consultationChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['会话数量', '参与用户数'] },
    grid: { left: 34, right: 20, top: 36, bottom: 28 },
    xAxis: {
      type: 'category',
      data: xAxis,
      axisLabel: { color: '#6b7280', hideOverlap: true }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLabel: { color: '#6b7280' }
    },
    series: [
      {
        name: '会话数量',
        type: 'bar',
        data: sessionSeries,
        barWidth: 14,
        itemStyle: { color: '#409eff', borderRadius: [4, 4, 0, 0] }
      },
      {
        name: '参与用户数',
        type: 'bar',
        data: userSeries,
        barWidth: 14,
        itemStyle: { color: '#f6c343', borderRadius: [4, 4, 0, 0] }
      }
    ]
  })
}

const setupResize = () => {
  resizeHandler = () => {
    emotionChart?.resize()
    consultationChart?.resize()
  }
  window.addEventListener('resize', resizeHandler)
}

const destroyCharts = () => {
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
    resizeHandler = null
  }

  emotionChart?.dispose()
  consultationChart?.dispose()
  emotionChart = null
  consultationChart = null
}

const cards = ref([
  { title: '用户总数', value: '-', subTitle: '活跃用户: -', type: 'users', icon: User },
  { title: '情绪日志', value: '-', subTitle: '今日新增: -', type: 'like', icon: Document },
  { title: '咨询会话', value: '-', subTitle: '今日新增: -', type: 'comments', icon: ChatDotRound },
  { title: '平均情绪', value: '-', subTitle: '情绪健康指数', type: 'smile', icon: Sunny }
])

const stats = ref([{ label: '总会话数', value: '-' }, { label: '近14天会话', value: '-' }, { label: '活跃用户', value: '-' }])

const loadOverview = async () => {
  try {
    loading.value = true
    const res = await getAdminOverviewRequest()
    const data = pickResponseData(res) || {}

    const totalUsers = data.totalUsers ?? data.userTotal ?? 0
    const totalDiaries = data.totalDiaries ?? data.diaryTotal ?? 0
    const totalSessions = data.totalSessions ?? data.sessionTotal ?? 0
    const avgMoodScore = data.avgMoodScore ?? 0
    const activeUsers = data.activeUsers ?? data.activeUserCount ?? 0
    const todayNewDiaries = data.todayNewDiaries ?? data.todayDiaryCount ?? 0
    const todayNewSessions = data.todayNewSessions ?? data.todaySessionCount ?? 0

    cards.value = [
      {
        title: '用户总数',
        value: totalUsers,
        subTitle: `活跃用户: ${activeUsers}`,
        type: 'users',
        icon: User
      },
      {
        title: '情绪日志',
        value: totalDiaries,
        subTitle: `今日新增: ${todayNewDiaries}`,
        type: 'like',
        icon: Document
      },
      {
        title: '咨询会话',
        value: totalSessions,
        subTitle: `今日新增: ${todayNewSessions}`,
        type: 'comments',
        icon: ChatDotRound
      },
      {
        title: '平均情绪',
        value: formatMood(avgMoodScore),
        subTitle: '情绪健康指数',
        type: 'smile',
        icon: Sunny
      }
    ]

    emotionTrendData.value = normalizeTrendRows(data.emotionTrend, 'date', ['avgMoodScore', 'diaryCount'])
    consultationTrendData.value = normalizeTrendRows(data.consultationTrend, 'date', ['sessionCount', 'userCount'])

    const recentSessionCount = consultationTrendData.value.reduce((sum, item) => sum + Number(item.sessionCount || 0), 0)

    stats.value = [
      { label: '总会话数', value: totalSessions },
      { label: '近14天会话', value: recentSessionCount },
      { label: '活跃用户', value: activeUsers }
    ]

    await nextTick()
    renderEmotionChart()
    renderConsultationChart()
  } catch (error) {
    ElMessage.error(error?.message || '加载看板数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadOverview()
  setupResize()
})

onBeforeUnmount(() => {
  destroyCharts()
})
</script>

<style scoped lang="scss">
.dashboard-container {
  .card-content {
    display: flex;
    align-items: center;

    .avatar {
      margin-right: 12px;
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;

      &.users {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }

      &.like {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      }

      &.comments {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      }

      &.smile {
        background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
      }
    }

    .info {
      .title {
        font-size: 14px;
        color: #7f8c8d;
        margin-bottom: 4px;
      }

      .value {
        font-size: 24px;
        font-weight: 700;
        color: #2c3e50;
        margin-bottom: 4px;
      }

      .subtitle-title {
        font-size: 12px;
        color: #95a5a6;
      }
    }
  }

  .chart-title {
    font-size: 26px;
    font-weight: 600;
    color: #303133;
  }

  .chart-box {
    height: 340px;
    width: 100%;
  }

  .consultation-stats {
    display: flex;
    justify-content: space-around;
    margin-bottom: 12px;

    .stat-item {
      text-align: center;

      .stat-label {
        font-size: 12px;
        color: #909399;
        margin-bottom: 4px;
      }

      .stat-value {
        font-size: 28px;
        font-weight: 600;
        color: #303133;
      }
    }
  }
}
</style>
