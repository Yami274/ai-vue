<<<<<<< HEAD
import { createApp } from 'vue' // 创建 Vue 应用实例。
import { createPinia } from 'pinia' // 创建 Pinia 状态管理实例。
import './style.css' // 引入全局样式。
import ElementPlus from 'element-plus' // 引入 Element Plus 组件库。
import 'element-plus/dist/index.css' // 引入 Element Plus 默认样式。
import App from './App.vue' // 引入根组件。
import router from './router' // 引入路由实例。
import { useAuthStore } from './stores/auth' // 引入认证仓库。

const app = createApp(App) // 基于根组件创建应用。
const pinia = createPinia() // 创建 Pinia 实例。

app.use(pinia) // 注册 Pinia。

app.use(ElementPlus) // 注册 UI 组件库。
app.use(router) // 注册路由。

const authStore = useAuthStore(pinia) // 在应用启动时获取 auth store。
authStore.hydrate() // 把本地登录态同步到 store。

const isPageReload = () => { // 判断当前进入页面是否为“浏览器刷新”。
=======
import { createApp } from 'vue'
import './style.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
import { getStoredToken } from './utils/request'

const app = createApp(App)

app.use(ElementPlus)
app.use(router)

const isPageReload = () => {
>>>>>>> f6542e7 (first-version)
	const entries = performance.getEntriesByType('navigation')
	if (entries.length > 0 && entries[0].type) {
		return entries[0].type === 'reload'
	}

	// 兼容旧浏览器的导航类型判断
	return performance.navigation && performance.navigation.type === 1
}

<<<<<<< HEAD
router.isReady().then(async () => { // 等路由初始化完成后再挂载应用。
	if (isPageReload() && !authStore.isLoggedIn && router.currentRoute.value.path !== '/') {
		await router.replace('/') // 未登录且刷新到受限页面时，回到首页。
	}

	app.mount('#app') // 最终把应用挂到页面节点。
=======
router.isReady().then(async () => {
	if (isPageReload() && !getStoredToken() && router.currentRoute.value.path !== '/') {
		await router.replace('/')
	}

	app.mount('#app')
>>>>>>> f6542e7 (first-version)
})
