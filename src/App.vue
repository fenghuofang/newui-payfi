<script setup lang="ts">
import { computed, ref } from 'vue'
import zhCN from 'element-plus/es/locale/lang/zh-cn.mjs'
import en from 'element-plus/es/locale/lang/en.mjs'

const locale = ref('en')
const elementLocale = computed(() => {
  return locale.value === 'en' ? en : zhCN
})
</script>

<template>
  <ElConfigProvider
    :locale="elementLocale"
    :button="{ autoInsertSpace: true }"
  >
    <RouterView />
    <PayPasswordDialog />
    <PayPasswordPrompt />
  </ElConfigProvider>
</template>
