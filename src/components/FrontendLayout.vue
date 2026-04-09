<template>
<<<<<<< HEAD
  <!-- 前台整体布局：头部导航、主体内容和页脚。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="frontend-layout">
    <el-container>
      <el-header>
        <div class="navbar-container">
          <div class="brand-section">
            <el-avatar :size="36" :src="avatarUrl" />
            <span class="brand-name">AI心理健康助手</span>
          </div>
          <div class="nav-section">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              custom
              v-slot="{ navigate, isActive }"
            >
              <el-button
                class="nav-btn"
                :type="isActive ? 'primary' : 'default'"
                plain
                round
                @click="navigate"
              >
                {{ item.label }}
              </el-button>
            </router-link>

            <el-button v-if="isLoggedIn" class="nav-btn" round @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </el-header>

      <el-main>
        <router-view />
      </el-main>

      <el-footer class="footer-container">
        <div class="footer-bottom">© 2026 AI心理健康助手. All Rights Reserved.</div>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 该脚本负责导航数据、登录态判断和退出登录逻辑。
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
=======
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { clearToken, getStoredToken } from '../utils/request'
>>>>>>> f6542e7 (first-version)
import avatarImage from '../assets/images/user.jpg'

const route = useRoute()
const router = useRouter()
<<<<<<< HEAD
const authStore = useAuthStore()

const avatarUrl = avatarImage

const isLoggedIn = computed(() => authStore.isLoggedIn)
=======

const avatarUrl = avatarImage

const isLoggedIn = computed(() => Boolean(getStoredToken()))
>>>>>>> f6542e7 (first-version)

const loggedInNavItems = [
  { label: '首页', path: '/' },
  { label: 'AI咨询', path: '/consultation' },
  { label: '情绪日记', path: '/emotion-diary' },
  { label: '知识库', path: '/knowledge' }
]

const guestNavItems = [
  { label: '首页', path: '/' },
  { label: '知识库', path: '/knowledge' },
  { label: '登录', path: '/auth/login' },
  { label: '注册', path: '/auth/register' }
]

const navItems = computed(() => {
  // 通过依赖 route.path 触发登录、退出登录后的导航刷新。
  void route.path
  return isLoggedIn.value ? loggedInNavItems : guestNavItems
})

const handleLogout = () => {
<<<<<<< HEAD
  authStore.logout()
=======
  clearToken()
>>>>>>> f6542e7 (first-version)
  router.push('/auth/login')
}
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 前台布局样式：控制导航、内容和页脚的视觉与排版。 */
=======
>>>>>>> f6542e7 (first-version)
.frontend-layout {
  background-color: #fff;
  min-height: 100vh;

  .el-container {
    min-height: 100vh;
  }

  .el-header {
    height: 70px !important;
    background: #fff;
  }

  .el-main {
    padding: 0;
  }

  .el-footer {
    height: auto;
    padding: 0;
  }

  .navbar-container {
    max-width: 1200px;
    height: 100%;
    margin: 0 auto;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .brand-section {
      display: flex;
      align-items: center;

      .brand-name {
        margin-left: 10px;
        font-size: 24px;
        font-weight: 600;
        color: #333;
      }
    }

    .nav-section {
      display: flex;
      align-items: center;
      gap: 14px;

      .nav-btn {
        min-width: 88px;
        font-weight: 500;
      }
    }
  }

  .footer-container {
    background: #1f2937;
    color: white;
    padding: 15px 0;
    margin-top: auto;

    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 10px;
      text-align: center;
    }
  }
}
</style>
