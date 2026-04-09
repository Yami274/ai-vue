<<<<<<< HEAD
import { createRouter, createWebHistory } from 'vue-router' // 引入创建路由所需函数。
import BackendLayout from '../components/BackendLayout.vue' // 后台布局组件。
import FrontendLayout from '../components/FrontendLayout.vue' // 前台布局组件。
import AuthLayout from '../components/AuthLayout.vue' // 登录注册布局组件。
import HomeView from '../views/HomeView.vue' // 首页。
import EmotionDiaryView from '../views/EmotionDiaryView.vue' // 情绪日记页。
import KnowledgeBaseView from '../views/KnowledgeBaseView.vue' // 知识库列表页。
import KnowledgeArticleDetailView from '../views/KnowledgeArticleDetailView.vue' // 知识文章详情页。
import LoginView from '../views/auth/LoginView.vue' // 登录页。
import RegisterView from '../views/auth/RegisterView.vue' // 注册页。
import DashboardView from '../views/back/DashboardView.vue' // 后台数据看板。
import ConsultationsView from '../views/back/ConsultationsView.vue' // 后台咨询记录页。
import EmotionalView from '../views/back/EmotionalView.vue' // 后台情绪日志页。
import KnowledgeManageView from '../views/back/KnowledgeManageView.vue' // 后台知识管理页。
import AiConsultationView from '../views/consultation/AiConsultationView.vue' // AI 咨询页。
import { getStoredToken, getStoredUserRole } from '../utils/request' // 读取本地登录信息的工具函数。

const routes = [ // 路由表：定义每个路径对应哪个页面。
=======
import { createRouter, createWebHistory } from 'vue-router'
import BackendLayout from '../components/BackendLayout.vue'
import FrontendLayout from '../components/FrontendLayout.vue'
import AuthLayout from '../components/AuthLayout.vue'
import HomeView from '../views/HomeView.vue'
import EmotionDiaryView from '../views/EmotionDiaryView.vue'
import KnowledgeBaseView from '../views/KnowledgeBaseView.vue'
import KnowledgeArticleDetailView from '../views/KnowledgeArticleDetailView.vue'
import LoginView from '../views/auth/LoginView.vue'
import RegisterView from '../views/auth/RegisterView.vue'
import DashboardView from '../views/back/DashboardView.vue'
import ConsultationsView from '../views/back/ConsultationsView.vue'
import EmotionalView from '../views/back/EmotionalView.vue'
import KnowledgeManageView from '../views/back/KnowledgeManageView.vue'
import AiConsultationView from '../views/consultation/AiConsultationView.vue'

const routes = [
>>>>>>> f6542e7 (first-version)
    {
        path: '/',
        component: FrontendLayout,
        children: [
            {
                path: '',
        component: HomeView
            },
            {
                path: 'knowledge',
                component: KnowledgeBaseView
            },
            {
                path: 'knowledge/:id',
                component: KnowledgeArticleDetailView
            },
            {
                path: 'consultation',
                meta: { requiresAuth: true },
                component: AiConsultationView
            },
            {
                path: 'emotion-diary',
                meta: { requiresAuth: true },
                component: EmotionDiaryView
            }
        ]
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: LoginView
            },
            {
                path: 'register',
                component: RegisterView
            }
        ]
    },
    {
    path: '/back',
    component: BackendLayout,
    children: [
            {
                path: '',
                redirect: '/back/dashboard'
            },
            {
                path: 'dashboard',
                meta: { requiresAuth: true },
                component: DashboardView
            },
            {
                path: 'consultations',
                meta: { requiresAuth: true },
                component: ConsultationsView
            },
            {
                path: 'emotional',
                meta: { requiresAuth: true },
                component: EmotionalView
            },
            {
                path: 'knowledge',
                meta: { requiresAuth: true },
                component: KnowledgeManageView
            }
    ]
    }
]

<<<<<<< HEAD
const router = createRouter({ // 创建路由实例。
    history: createWebHistory(), // 使用 history 模式（URL 不带 #）。
    routes // 挂载上面的路由表。
})

router.beforeEach((to) => { // 全局前置守卫：每次跳转前先做权限判断。
    const token = getStoredToken() // 读取本地 token。
    const role = getStoredUserRole() // 读取本地角色。

    if (to.meta?.requiresAuth && !token) { // 目标路由需要登录，但当前没登录。
        return {
            path: '/auth/login', // 跳去登录页。
            query: { redirect: to.fullPath } // 记录原目标，登录后可回跳。
        }
    }

    if (to.path.startsWith('/back') && role !== 'admin') { // 非管理员禁止访问后台。
        return '/'
    }

    if (token && to.path === '/auth/login') { // 已登录用户再次访问登录页时自动跳转。
        return role === 'admin' ? '/back/dashboard' : '/'
    }

    return true // 其余情况正常放行。
})

export default router // 导出路由实例供应用使用。
=======
const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
>>>>>>> f6542e7 (first-version)
