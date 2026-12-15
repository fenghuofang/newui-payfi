<template>
  <div class="home-page">
    <VHeader />
    <TopIntro />
    <Choose />
    <Join />
    <Footer />
  </div>
</template>

<script setup>
import TopIntro from './components/TopIntro.vue'
import Choose from './components/Choose.vue'
import Join from './components/Join.vue'
import Footer from './components/Footer.vue'
import VHeader from '@/components/VHeader/index.vue'
import { onMounted } from 'vue'

onMounted(() => {
  const searchParams = new URLSearchParams(window.location.search)
  const hashParams = new URLSearchParams(window.location.hash.split('?')[1] || '')
  const inviteCode = searchParams.get('InviteCode') || hashParams.get('InviteCode')
  if (inviteCode) {
    localStorage.setItem('InviteCode', inviteCode)
  }
})
</script>

<style scoped lang="scss">
.home-page {
  width: 100%;
  min-height: 100%;
  overflow-x: clip;
  background: #ffffff;
}
</style>
