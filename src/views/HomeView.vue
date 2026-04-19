<template>
  <section class="home-container">
    <div class="content">
      <div class="text">
        <h1 class="title">
          AI 心理健康助手
          <span class="highlight-text">与你同行</span>
        </h1>
        <p class="desc">
          通过温和对话、情绪记录与个性化建议，帮助你更好地理解自己、照顾自己。
        </p>
        <div class="hero-actions">
          <el-button type="primary" size="large" round @click="handleStartExperience">开始体验</el-button>
          <el-button size="large" round plain @click="handleGoKnowledge">知识库</el-button>
        </div>
      </div>

      <div class="robot" aria-label="ai-robot">
        <img :src="robotIcon" alt="AI助手" class="robot-icon" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { getStoredToken } from '../utils/request'
import robotIcon from '../assets/images/机器人.png'

const router = useRouter()

const toLoginWithRedirect = (targetPath) => {
  router.push({
    path: '/auth/login',
    query: { redirect: targetPath }
  })
}

const handleStartExperience = () => {
  if (getStoredToken()) {
    router.push('/consultation')
    return
  }
  toLoginWithRedirect('/consultation')
}

const handleGoKnowledge = () => {
  if (getStoredToken()) {
    router.push('/knowledge')
    return
  }
  toLoginWithRedirect('/knowledge')
}
</script>

<style scoped>
.home-container {
  background:
    linear-gradient(90deg, rgb(74, 156, 140) 0%, rgb(61, 138, 122) 100%),
    rgba(74, 156, 140, 0.95);
  color: white;
  padding: 5rem 0;
  height: calc(100vh - 285px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  padding: 0 20px;
}

.text {
  width: 500px;
}

.title {
  font-size: 45px;
  font-weight: bold;
  margin-bottom: 15px;
  line-height: 1.25;
}

.highlight-text {
  color: #ffd700;
  margin-left: 10px;
}

.desc {
  font-size: 16px;
  line-height: 1.8;
  opacity: 0.95;
}

.hero-actions {
  margin-top: 30px;
  display: flex;
  gap: 14px;
}

.robot {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.2);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.robot-icon {
  width: 120px;
  height: 120px;
  object-fit: contain;
  filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.16));
}

@media (max-width: 900px) {
  .home-container {
    height: auto;
    min-height: calc(100vh - 285px);
    padding: 3rem 0;
  }

  .content {
    flex-direction: column;
    text-align: center;
    gap: 24px;
  }

  .text {
    width: 100%;
    max-width: 560px;
  }

  .title {
    font-size: 34px;
  }

  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
  }

  .robot {
    width: 210px;
    height: 210px;
  }
}
</style>
