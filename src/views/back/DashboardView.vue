<template>
  <div class="dashboard-container" v-loading="loading">
<<<<<<< HEAD
    <!-- 后台看板页：展示统计卡片和趋势图。 -->
=======
>>>>>>> f6542e7 (first-version)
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

    <el-card style="margin-top: 16px">
      <div class="chart-content">
        <div class="consultation-stats">
          <div class="stat-item" v-for="stat in stats" :key="stat.label">
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-value">{{ stat.value }}</div>
          </div>
        </div>
        <canvas></canvas>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
<<<<<<< HEAD
// 看板脚本：加载后台统计数据并格式化展示。
=======
>>>>>>> f6542e7 (first-version)
import { ElMessage } from 'element-plus'
import { ChatDotRound, DataAnalysis, User, Sunny } from '@element-plus/icons-vue'
import { getAdminOverviewRequest } from '../../api/admin'
import { pickResponseData } from '../../utils/request'

const loading = ref(false)
const cards = ref([
  { title: '用户总数', value: '-', subTitle: '实时统计', type: 'users', icon: User },
  { title: '咨询次数', value: '-', subTitle: '实时统计', type: 'like', icon: ChatDotRound },
  { title: '反馈数量', value: '-', subTitle: '实时统计', type: 'comments', icon: DataAnalysis },
  { title: '积极情绪', value: '-', subTitle: '实时统计', type: 'smile', icon: Sunny }
])

const stats = ref([
  { label: '本周咨询', value: '-' },
  { label: '平均时长(分钟)', value: '-' },
  { label: '完成率', value: '-' }
])

const loadOverview = async () => {
  try {
    loading.value = true
    const res = await getAdminOverviewRequest()
    const data = pickResponseData(res) || {}

    cards.value = [
      {
        title: '用户总数',
        value: data.userTotal ?? data.totalUsers ?? '-',
        subTitle: '实时统计',
        type: 'users',
        icon: User
      },
      {
        title: '咨询次数',
        value: data.sessionTotal ?? data.consultationTotal ?? '-',
        subTitle: '实时统计',
        type: 'like',
        icon: ChatDotRound
      },
      {
        title: '反馈数量',
        value: data.feedbackTotal ?? data.messageTotal ?? '-',
        subTitle: '实时统计',
        type: 'comments',
        icon: DataAnalysis
      },
      {
        title: '积极情绪',
        value: data.positiveRate ? `${data.positiveRate}%` : data.positiveRate ?? '-',
        subTitle: '实时统计',
        type: 'smile',
        icon: Sunny
      }
    ]

    stats.value = [
      { label: '本周咨询', value: data.weekSessionCount ?? data.weekConsultationCount ?? '-' },
      { label: '平均时长(分钟)', value: data.avgDuration ?? data.avgSessionDuration ?? '-' },
      { label: '完成率', value: data.completionRate ? `${data.completionRate}%` : data.completionRate ?? '-' }
    ]
  } catch (error) {
    ElMessage.error(error?.message || '加载看板数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadOverview()
})
</script>

<style scoped lang="scss">
.dashboard-container {
<<<<<<< HEAD
/* 看板样式：控制统计卡片和图表区域布局。 */
=======
>>>>>>> f6542e7 (first-version)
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

  .chart-content {
    padding: 20px;
    height: 300px;
    position: relative;

    canvas {
      width: 100% !important;
      height: 100% !important;
    }

    .consultation-stats {
      display: flex;
      justify-content: space-around;
      margin-bottom: 20px;

      .stat-item {
        text-align: center;

        .stat-label {
          font-size: 12px;
          color: #7f8c8d;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
        }
      }
    }
  }
}
</style>
