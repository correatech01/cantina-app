import CardapioView from '@/views/CardapioView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import LancheDetalheView from '@/views/LancheDetalheView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import PedidosView from '@/views/PedidosView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'cardapio', component: CardapioView },

    {path: '/lanche/:id', name: 'lanche-detalhe',
      component: LancheDetalheView},

    {path: '/carrinho', name: 'carrinho',
      component: CarrinhoView},

      {path: '/pedidos', name: 'pedidos',
        component: PedidosView},  

    {path: '/:pathMatch(.*)*', name: 'nao-encontrada', 
      component: NotFoundView},
  ],
})

export default router
  