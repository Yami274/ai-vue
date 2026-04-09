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
	const entries = performance.getEntriesByType('navigation')
	if (entries.length > 0 && entries[0].type) {
		return entries[0].type === 'reload'
	}

	// 兼容旧浏览器的导航类型判断
	return performance.navigation && performance.navigation.type === 1
}

router.isReady().then(async () => {
	if (isPageReload() && !getStoredToken() && router.currentRoute.value.path !== '/') {
		await router.replace('/')
	}

	app.mount('#app')
})
