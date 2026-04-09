<template>
<<<<<<< HEAD
  <!-- 登录页：输入账号密码并提交登录。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h2>欢迎回来</h2>
        <p>登录后继续你的情绪陪伴旅程</p>
      </div>
    </div>

    <div class="form-container">
      <el-form ref="formRef" :model="formData" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <el-button class="btn" type="primary" size="large" :loading="submitting" @click="handleLogin">
          登录
        </el-button>
      </el-form>

      <div class="footer">还没有账号？<router-link to="/auth/register">立即注册</router-link></div>
    </div>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 登录页脚本：表单校验、调用登录接口、登录后跳转。
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
=======
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getStoredUserRole, loginRequest, pickUserRoleFromLoginResponse } from '../../utils/request'

const router = useRouter()
const route = useRoute()
>>>>>>> f6542e7 (first-version)
const formRef = ref(null)
const submitting = ref(false)

const formData = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const handleLogin = async () => {
  if (!formRef.value) {
    return
  }

  try {
    await formRef.value.validate()
    submitting.value = true

<<<<<<< HEAD
    const { role } = await authStore.login(formData)
=======
    const loginRes = await loginRequest(formData)
    const role = pickUserRoleFromLoginResponse(loginRes) || getStoredUserRole()
>>>>>>> f6542e7 (first-version)

    ElMessage.success('登录成功')

    const redirectPath = typeof route.query.redirect === 'string' ? route.query.redirect : ''
    const targetPath =
      role === 'admin'
        ? redirectPath && redirectPath.startsWith('/back')
          ? redirectPath
          : '/back/dashboard'
        : redirectPath && !redirectPath.startsWith('/back')
          ? redirectPath
          : '/'

    router.push(targetPath)
  } catch (error) {
    ElMessage.error(error?.message || '登录失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 登录页样式：控制标题、表单和底部提示排版。 */
=======
>>>>>>> f6542e7 (first-version)
.container {
  width: 384px;

  .title {
    .title-text {
      text-align: center;

      h2 {
        font-size: 36px;
        margin-bottom: 10px;
      }

      p {
        font-size: 18px;
        color: #6b7280;
      }
    }
  }

  .form-container {
    margin-top: 30px;

    .btn {
      margin-top: 20px;
      width: 100%;
    }

    .footer {
      padding: 30px;
      text-align: center;
    }
  }
}
</style>
