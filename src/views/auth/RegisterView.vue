<template>
<<<<<<< HEAD
  <!-- 注册页：填写基础信息并创建账号。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="container">
    <div class="title">
      <div class="title-text">
        <h2>创建你的账号</h2>
        <p>开始你的情绪陪伴旅程</p>
      </div>
    </div>

    <div class="form-container">
      <el-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="formData.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="昵称" prop="nickname">
          <el-input v-model="formData.nickname" placeholder="请输入昵称（可选）" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="formData.phone" placeholder="请输入手机号（可选）" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-radio-group v-model="formData.gender">
            <el-radio :value="1">男</el-radio>
            <el-radio :value="2">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="formData.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input
            v-model="formData.confirmPassword"
            type="password"
            show-password
            placeholder="请再次输入密码"
          />
        </el-form-item>
        <el-button
          class="btn"
          type="primary"
          size="large"
          :loading="submitting"
          @click="handleRegister"
        >
          注册
        </el-button>
      </el-form>

      <div class="footer">已有账号？<router-link to="/auth/login">去登录</router-link></div>
    </div>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 注册页脚本：表单校验、注册请求与注册成功后的跳转。
=======
>>>>>>> f6542e7 (first-version)
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { registerRequest } from '../../utils/request'

const router = useRouter()
const formRef = ref(null)
const submitting = ref(false)

// ApifoxModel 对应注册数据结构
const formData = reactive({
  confirmPassword: '',
  email: '',
  gender: 1,
  nickname: '',
  password: '',
  phone: '',
  username: '',
  userType: 1
})

const validateConfirmPassword = (_, value, callback) => {
  if (!value) {
    callback(new Error('请再次输入密码'))
    return
  }
  if (value !== formData.password) {
    callback(new Error('两次输入的密码不一致'))
    return
  }
  callback()
}

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度为 3-20 位', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '邮箱格式不正确', trigger: ['blur', 'change'] }
  ],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  phone: [
    {
      pattern: /^$|^1\d{10}$/,
      message: '手机号格式不正确',
      trigger: ['blur', 'change']
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为 6-20 位', trigger: 'blur' }
  ],
  confirmPassword: [{ validator: validateConfirmPassword, trigger: ['blur', 'change'] }]
}

const buildPayload = () => ({
  confirmPassword: formData.confirmPassword,
  email: formData.email,
  gender: formData.gender,
  ...(formData.nickname ? { nickname: formData.nickname.trim() } : {}),
  password: formData.password,
  ...(formData.phone ? { phone: formData.phone.trim() } : {}),
  username: formData.username.trim(),
  userType: 1
})

const handleRegister = async () => {
  if (!formRef.value) {
    return
  }

  try {
    await formRef.value.validate()
    submitting.value = true

    const payload = buildPayload()
    await registerRequest(payload)

    ElMessage.success('注册成功，请登录')
    router.push('/auth/login')
  } catch (error) {
    ElMessage.error(error?.message || '注册失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 注册页样式：定义表单容器、标题与按钮间距。 */
=======
>>>>>>> f6542e7 (first-version)
.container {
  width: 384px;

  .flex-box {
    display: flex;
    align-items: center;
  }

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
