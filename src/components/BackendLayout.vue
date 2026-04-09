<template>
<<<<<<< HEAD
  <!-- 后台整体布局：顶部导航 + 左侧菜单 + 右侧内容区。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="backend-layout">
    <el-container>
      <el-header>
        <div class="navbar">
          <Navbar />
        </div>
      </el-header>
      <el-container class="main-container">
        <el-aside width="220px">
          <el-menu :default-active="$route.path" router>
            <el-menu-item index="/back/dashboard">数据分析</el-menu-item>
            <el-menu-item index="/back/knowledge">知识文章</el-menu-item>
            <el-menu-item index="/back/consultations">咨询记录</el-menu-item>
            <el-menu-item index="/back/emotional">情绪日志</el-menu-item>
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
<<<<<<< HEAD
// 这里仅引入后台顶部导航组件。
=======
>>>>>>> f6542e7 (first-version)
import Navbar from './Navbar.vue'
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 后台布局样式：定义高度、菜单和内容区域排版。 */
=======
>>>>>>> f6542e7 (first-version)
.backend-layout {
  height: 100vh;

  .el-header {
    height: 74px !important;
  }

  .main-container {
    height: 100%;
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

  .main-content {
    flex: 1;

    .content-container {
      padding: 20px;
      background-color: #fff;
      min-height: calc(100% - 74px);
    }
  }
}
</style>
