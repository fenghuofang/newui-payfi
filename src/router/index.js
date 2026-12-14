import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/home/home.vue'),
    },
    {
      path: '/trade',
      name: 'trade',
      component: () => import('@/views/trade/trade.vue'),
    },
    {
      path: '/tradeDetail',
      name: 'tradeDetail',
      component: () => import('@/views/trade/tradeDetail.vue'),
    },
    {
      path: '/mintDetail',
      name: 'mintDetail',
      component: () => import('@/views/trade/mintDetail.vue'),
    },
    {
      path: '/shineUpon',
      name: 'shineUpon',
      component: () => import('@/views/shineUpon/shineUpon.vue'),
    },
    {
      path: '/fluidity',
      name: 'fluidity',
      component: () => import('@/views/fluidity/fluidity.vue'),
    },
    {
      path: '/coinIssuance',
      name: 'coinIssuance',
      component: () => import('@/views/coinIssuance/coinIssuance.vue'),
    },
    {
      path: '/launching',
      name: 'launching',
      component: () => import('@/views/coinIssuance/launching.vue'),
    },
    {
      path: '/launchComplete',
      name: 'launchComplete',
      component: () => import('@/views/coinIssuance/launchComplete.vue'),
    },
    {
      path: '/createCoin',
      name: 'createCoin',
      component: () => import('@/views/coinIssuance/createCoin.vue'),
    },
    {
      path: '/createLaunch',
      name: 'createLaunch',
      component: () => import('@/views/coinIssuance/createLaunch.vue'),
    },
    {
      path: '/deploy',
      name: 'deploy',
      component: () => import('@/views/coinIssuance/deploy.vue'),
    },
    {
      path: '/my',
      name: 'my',
      component: () => import('@/views/my/my.vue'),
    },
    {
      path: '/history',
      name: 'history',
      component: () => import('@/views/my/history.vue'),
    },
    {
      path: '/bkData',
      name: 'bkData',
      component: () => import('@/views/my/bkData.vue'),
    },
    {
      path: '/lvClaim',
      name: 'lvClaim',
      component: () => import('@/views/my/lvClaim.vue'),
    },
    {
      path: '/bk2/vote',
      name: 'vote',
      component: () => import('@/views/my/vote.vue'),
    },
  ],
})

export default router
