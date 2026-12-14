
import './assets/styles/global.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Vant from 'vant'
import 'vant/lib/index.css'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import 'virtual:svg-icons-register'
import 'virtual:uno.css'
import {formatNumber} from '@/utils/index'

import VSvg from '@/components/VSvg/index.vue'
import { setupI18n } from '@/i18n/index.js'
import { useSettingStore } from '@/stores/setting.js'
import { useUserStore } from '@/stores/user.js'
import { hasSession, initSessionVault, onSessionExpired } from '@/utils/sessionVault.js'

const app = createApp(App)
const pinia = createPinia()
app.config.globalProperties.FROMATNUMBER = formatNumber;

// 正确顺序：先注册插件到 pinia
pinia.use(piniaPluginPersistedstate)
app.use(pinia)

onSessionExpired(() => {
  useUserStore().dropExpiredLogin()
  return import('@/hooks/useWeb3.js').then(({ default: useWeb3 }) => useWeb3().contractLogin())
})
initSessionVault()
const userStore = useUserStore()
if (!hasSession()) {
  userStore.dropExpiredLogin()
}

app.component('VSvg', VSvg)

app.use(router)
app.use(ElementPlus)
app.use(Vant)
app.use(Vant.Lazyload)

const settingStore = useSettingStore()
;(async function () {
  const defaultLanguage = settingStore.language
  const i18n = await setupI18n(defaultLanguage)
  const { default: PayPasswordDialog } = await import('@/components/PayPasswordDialog/index.vue')
  const { default: PayPasswordPrompt } = await import('@/components/PayPasswordPrompt/index.vue')
  app.component('PayPasswordDialog', PayPasswordDialog)
  app.component('PayPasswordPrompt', PayPasswordPrompt)
  app.use(i18n)
  app.mount('#app')
})()
