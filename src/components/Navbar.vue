<template>
  <!-- 后台导航栏：展示标题、头像和账户操作。 -->
  <div class="flex-box">
    <div class="flex-box">
      <el-avatar :size="36" :src="avatarUrl" />
      <span class="page-title">AI心理健康助手后台</span>
    </div>
    <div class="flex-box">
      <span>欢迎你，</span>
      <span class="user-name">管理员</span>
      <el-dropdown @command="handleCommand">
        <span class="el-dropdown-link">账户操作</span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
// 该脚本负责处理账户下拉菜单及退出登录行为。
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import avatarImage from '../assets/images/user.jpg'
import { adminLogoutRequest } from '../api/admin'
import { useAuthStore } from '../stores/auth'

const avatarUrl = avatarImage
const router = useRouter()
const authStore = useAuthStore()

const handleCommand = async (command) => {
  if (command === 'profile') {
    ElMessage.info('个人中心功能待完善')
    return
  }

  if (command === 'logout') {
    try {
      await adminLogoutRequest()
    } catch {
      // 退出接口失败时也允许本地登出，避免阻塞用户退出。
    }

    authStore.logout()
    ElMessage.success('已退出登录')
    router.push('/auth/login')
  }
}
</script>

<style scoped lang="scss">
/* 顶部导航样式：控制标题、用户名和布局对齐。 */
.flex-box {
  display: flex;
  align-items: center;

  .page-title {
    margin-left: 20px;
    font-size: 26px;
    font-weight: bold;
    color: #1f2937;
  }

  .user-name {
    margin: 0 5px;
    font-weight: bold;
  }
}
</style>
