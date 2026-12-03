import { createRouter, createWebHistory } from 'vue-router'
import { sessao } from '../sessao.js'
import InicioView from '../views/InicioView.vue'
import CursosView from '../views/CursosView.vue'
import CursoDetalheView from '../views/CursoDetalheView.vue'
import LoginView from '../views/LoginView.vue'
import NaoEncontradoView from '../views/NaoEncontradoView.vue'

const routes = [
  { path: '/', name: 'inicio', component: InicioView },
  { path: '/cursos', name: 'cursos', component: CursosView },
  { path: '/cursos/:id', name: 'curso', component: CursoDetalheView, props: true },
  { path: '/login', name: 'login', component: LoginView },
  {
    path: '/minha-area',
    name: 'minha-area',
    component: () => import('../views/MinhaAreaView.vue'),
    meta: { exigeLogin: true }
  },
  { path: '/:caminho(.*)*', name: 'nao-encontrado', component: NaoEncontradoView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((destino) => {
  if (destino.meta.exigeLogin && !sessao.usuario) {
    return { name: 'login', query: { voltar: destino.fullPath } }
  }
})

export default router
