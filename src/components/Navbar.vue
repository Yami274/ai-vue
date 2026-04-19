<template>
  <div class="flex-box">
    <div class="flex-box">
      <el-avatar :size="36" :src="avatarUrl" />
      <span class="page-title">AI心理健康助手后台</span>
    </div>
    <div class="flex-box">
      <span>欢迎你，</span>
      <span class="user-name">管理员</span>
      <el-button type="danger" plain size="small" @click="handleLogout">退出登录</el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import avatarImage from '../assets/images/user.jpg'
import { adminLogoutRequest } from '../api/admin'
import { clearToken } from '../utils/request'

const avatarUrl = avatarImage
const router = useRouter()

const handleLogout = async () => {
  try {
    await adminLogoutRequest()
  } catch {
    // 退出接口失败时也允许本地登出，避免阻塞用户退出。
  }

  clearToken()
  ElMessage.success('已退出登录')
  router.push('/auth/login')
}

</script>

<style scoped lang="scss">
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
