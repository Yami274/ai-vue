import { createRouter, createWebHistory } from 'vue-router'
import { getStoredToken } from '../utils/request'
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
                meta: { requiresAuth: true },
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

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    if (!to.meta?.requiresAuth) {
        next()
        return
    }

    if (getStoredToken()) {
        next()
        return
    }

    next({
        path: '/auth/login',
        query: { redirect: to.fullPath }
    })
})

export default router