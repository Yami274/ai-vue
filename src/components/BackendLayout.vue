<template>
  <div class="backend-layout">
    <el-container>
      <el-header>
        <div class="navbar">
          <div class="left-actions" :style="{ width: isMenuCollapsed ? '64px' : '220px' }">
            <el-tooltip :content="isMenuCollapsed ? '展开菜单' : '收起菜单'" placement="bottom">
              <el-button text @click="toggleMenu">
                <el-icon>
                  <component :is="isMenuCollapsed ? Expand : Fold" />
                </el-icon>
              </el-button>
            </el-tooltip>
          </div>
          <Navbar />
        </div>
      </el-header>
      <el-container class="main-container">
        <el-aside
          class="backend-aside"
          :style="{
            width: sideWidth,
            flexBasis: sideWidth,
            minWidth: sideWidth,
            maxWidth: sideWidth
          }"
        >
          <el-menu :default-active="$route.path" router :collapse="isMenuCollapsed">
            <el-menu-item index="/back/dashboard">
              <el-icon><DataAnalysis /></el-icon>
              <transition name="menu-text-fade">
                <span v-if="showMenuText">数据分析</span>
              </transition>
            </el-menu-item>
            <el-menu-item index="/back/knowledge">
              <el-icon><Reading /></el-icon>
              <transition name="menu-text-fade">
                <span v-if="showMenuText">知识文章</span>
              </transition>
            </el-menu-item>
            <el-menu-item index="/back/consultations">
              <el-icon><ChatDotRound /></el-icon>
              <transition name="menu-text-fade">
                <span v-if="showMenuText">咨询记录</span>
              </transition>
            </el-menu-item>
            <el-menu-item index="/back/emotional">
              <el-icon><EditPen /></el-icon>
              <transition name="menu-text-fade">
                <span v-if="showMenuText">情绪日志</span>
              </transition>
            </el-menu-item>
          </el-menu>
        </el-aside>
        <el-main class="main-content">
          <div class="content-container">
            <router-view />
          </div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { ChatDotRound, DataAnalysis, EditPen, Expand, Fold, Reading } from '@element-plus/icons-vue'
import Navbar from './Navbar.vue'

const isMenuCollapsed = ref(false)
const showMenuText = ref(true)
const MENU_TRANSITION_MS = 220
const EXPAND_TEXT_DELAY_MS = 70
const sideWidth = computed(() => (isMenuCollapsed.value ? '64px' : '220px'))

const toggleMenu = () => {
  if (!isMenuCollapsed.value) {
    // 先隐藏文字，再触发宽度折叠动画。
    showMenuText.value = false
    requestAnimationFrame(() => {
      isMenuCollapsed.value = true
    })
    return
  }

  isMenuCollapsed.value = false
  window.setTimeout(() => {
    showMenuText.value = true
  }, EXPAND_TEXT_DELAY_MS)
  window.setTimeout(() => {
    // 防止快速连续点击导致状态错位。
    if (!isMenuCollapsed.value) {
      showMenuText.value = true
    }
  }, MENU_TRANSITION_MS)
}
</script>

<style scoped lang="scss">
.backend-layout {
  height: 100vh;
  overflow: hidden;

  .el-container {
    height: 100%;
  }

  .el-header {
    height: 74px !important;
  }

  .main-container {
    height: calc(100vh - 74px);
    overflow: hidden;
  }

  .navbar {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 15px;
    background: white;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
    border-bottom: 1px solid #e5e7eb;
  }

  .left-actions {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 18px;
    box-sizing: border-box;
    transition: width 0.2s ease;

    :deep(.el-button) {
      width: 28px;
      height: 28px;
      padding: 0;
    }

    :deep(.el-icon) {
      font-size: 18px;
      line-height: 1;
    }
  }

  .backend-aside {
    transition:
      width 0.22s ease,
      flex-basis 0.22s ease,
      min-width 0.22s ease,
      max-width 0.22s ease;
    will-change: width, flex-basis;
    border-right: 1px solid #f0f0f0;
    background: #fff;
    height: 100%;
    overflow-x: hidden;

    .el-menu {
      height: 100%;
      overflow-x: hidden;
      border-right: none;
      width: 100% !important;
      min-width: 100% !important;
      transition: width 0.22s ease;

      &.el-menu--collapse {
        width: 100% !important;
        min-width: 100% !important;
      }

      :deep(.el-menu-item .el-icon) {
        font-size: 18px;
      }
    }
  }

  .menu-text-fade-enter-active {
    transition:
      opacity 0.18s ease,
      transform 0.18s ease;
  }

  .menu-text-fade-enter-from {
    opacity: 0;
    transform: translateX(-6px);
  }

  .menu-text-fade-enter-to {
    opacity: 1;
    transform: translateX(0);
  }

  .main-content {
    flex: 1;
    height: 100%;
    overflow-x: hidden;

    .content-container {
      padding: 20px;
      background-color: #fff;
      height: 100%;
      overflow-x: hidden;
      overflow-y: auto;
      box-sizing: border-box;
    }
  }
}
</style>
