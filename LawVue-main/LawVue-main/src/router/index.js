import BookConsultation from '@/components/views/book-consultation.vue'
import HomMain from '@/components/views/homMain.vue'
import Login from '@/components/views/login.vue'
import Portal from '@/components/views/portal.vue'
import SignUp from '@/components/views/signUp.vue'
import Complaint from '@/components/views/Complaint.vue'
import { createRouter, createWebHistory } from 'vue-router'
import DefeneBill from '@/components/views/defeneBill.vue'
import Question from '@/components/views/question.vue'
import Articles from '@/components/views/AllArticle.vue'
import SoloArticle from '@/components/views/soloArticle.vue'
import Contract from '@/components/views/contract.vue'
import ContectWithUs from '@/components/views/contectWithUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomMain },
    { path: '/login', name: 'login', component: Login },
    { path: '/signup', name: 'signup', component: SignUp },
    { path: '/portal', name: 'portalUser', component: Portal },
    { path: '/book-consultation', name: 'book-consultation', component: BookConsultation },
    { path: '/Complaint', name: 'complaint', component: Complaint },
    { path: '/defenBill', name: 'defene', component: DefeneBill },
    { path: '/question', name: 'question', component: Question },
    { path: '/ArticleList', name: 'Articles', component: Articles },
    { path: '/Article/:id', name: 'Article', component: SoloArticle },
    { path: '/contract', name: 'contract', component: Contract },
    { path: '/contectWithus', name: 'contectWithus', component: ContectWithUs },
  ],
})

export default router
