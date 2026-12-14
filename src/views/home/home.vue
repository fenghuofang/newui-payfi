<template>
  <div class="home-page">
    <VHeader />
    <TopIntro/>
    <Choose />
    <Trade />
    <Join />
    <Footer />

  </div>
</template>

<script setup>
import TopIntro from './components/TopIntro.vue'
import Choose from './components/Choose.vue'
import Trade from './components/Trade.vue'
import Join from './components/Join.vue'
import Footer from './components/Footer.vue'
import VHeader from '@/components/VHeader/index.vue'
import { onMounted } from 'vue';

onMounted(() => {
  // hash 路由下参数在 # 后面（/#/?InviteCode=xxx），URL.search 取不到，需要同时兼容 search 和 hash
  const searchParams = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.split('?')[1] || '');
  const inviteCode = searchParams.get('InviteCode') || hashParams.get('InviteCode');

  // 如果 InviteCode 存在，则保存到本地缓存
  if (inviteCode) {
    localStorage.setItem('InviteCode', inviteCode);
  } else {
  }
});
</script>

<style scoped lang="scss">
.home-page {
  width: 100%;
  overflow-x: hidden;
}

:global(body) {
  overflow-x: hidden;
}
</style>
