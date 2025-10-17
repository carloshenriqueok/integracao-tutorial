import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../views/HomeView.vue')
    },
    {
      path: '/movies',
      name: 'Movies',
      component: () => import('../views/MoviesView.vue')
    },
    {
      path: '/movie/:movieId',
      name: 'MovieDetail',
      component: () => import('../views/MovieDetail.vue'),
      props: true,
    },
    {
      path: '/tv-shows',
      name: 'Tv',
      component: () => import('../views/TvViews.vue')
    },
    {
      path: '/tv-show/:tvShowId',
      name: 'TvShowDetail',
      component: () => import('../views/tvShowDetail.vue'),
      props: true,
    }
  ],
})

export default router
