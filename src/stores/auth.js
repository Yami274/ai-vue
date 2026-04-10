import { defineStore } from 'pinia' // 从 pinia 引入 defineStore，用它来创建状态仓库。
import { // 开始引入请求层和登录态相关工具函数。
  clearToken, // 退出登录时，清空本地存储里的 token 和角色信息。
  getStoredToken, // 从本地存储读取 token。
  getStoredUserRole, // 从本地存储读取用户角色。
  loginRequest, // 调用后端登录接口。
  pickUserRoleFromLoginResponse, // 从登录接口返回值里安全提取角色。
  setStoredUserRole // 把规范化后的角色写回本地存储。
} from '../utils/request' // 以上函数都来自请求工具文件。

export const useAuthStore = defineStore('auth', { // 定义认证仓库，仓库名是 auth。
  state: () => ({ // state 里放“会变化的数据”。
    token: getStoredToken(), // 初始化时先从本地存储拿 token。
    role: getStoredUserRole() // 初始化时先从本地存储拿角色。
  }), // state 定义结束。
  getters: { // getters 相当于“计算属性”。
    isLoggedIn: (state) => Boolean(state.token), // 只要 token 有值，就认为已登录。
    isAdmin: (state) => state.role === 'admin' // 角色是 admin 时，认为是管理员。
  }, // getters 定义结束。
  actions: { // actions 放业务逻辑，可写同步或异步代码。
    hydrate() { // 把本地存储中的登录态重新同步到仓库。
      this.token = getStoredToken() // 刷新仓库里的 token。
      this.role = getStoredUserRole() // 刷新仓库里的角色。
    }, // hydrate 方法结束。
    async login(payload) { // 登录方法：接收表单数据并请求后端。
      const res = await loginRequest(payload) // 发送登录请求，并等待接口返回。
      const nextRole = pickUserRoleFromLoginResponse(res) || getStoredUserRole() // 先从响应里取角色，取不到就用本地角色兜底。
      setStoredUserRole(nextRole) // 把最终角色保存到本地存储。
      this.token = getStoredToken() // 登录成功后，把最新 token 更新到仓库。
      this.role = nextRole // 同步更新仓库中的角色。
      return { res, role: nextRole } // 把接口结果和角色返回给调用方使用。
    }, // login 方法结束。
    logout() { // 退出登录方法。
      clearToken() // 先清理本地存储中的登录信息。
      this.token = '' // 再把仓库 token 清空。
      this.role = 'user' // 角色重置为普通用户。
    } // logout 方法结束。
  } // actions 定义结束。
}) // 整个 auth 仓库定义结束。
