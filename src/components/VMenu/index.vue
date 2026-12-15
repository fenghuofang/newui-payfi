<template>
  <div class="pc-menu-spacer"></div>
  <div class="pc-menu">
    <div class="pc-menu__inner">
      <div class="pc-menu__brand" @click="router.push('/')">
        <img src="@/assets/home-v2/logo-p.png" alt="Pay Fi" class="pc-menu__logo" />
        <span class="pc-menu__title">Pay Fi</span>
      </div>

      <nav class="pc-menu__nav">
        <button
          v-for="v in navList"
          :key="v.key"
          type="button"
          class="pc-menu__item"
          :class="{ 'is-active': route.path === v.path }"
          @click="onClick(v)"
        >
          <img :src="route.path === v.path ? v.imgAtv : v.img" alt="" class="pc-menu__icon" />
          <span>{{ _t18(v.name) }}</span>
        </button>
      </nav>

      <div class="pc-menu__actions">
        <el-dropdown trigger="click">
          <button type="button" class="pc-menu__lang" aria-label="language">
            <img :src="langIcon" alt="" />
          </button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                v-for="v in settingStore.languageList"
                :key="v.key"
                @click="changeLanguage(v.key)"
              >
                <div class="pc-menu__lang-option">
                  <img :src="v.icon" alt="" />
                  <span>{{ v.name }}</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <button type="button" class="pc-menu__wallet" @click="onWalletClick">
          <span v-if="!useAddressCounter.userPrincipal">{{ _t18('header_9') }}</span>
          <span v-else>{{ formatStringWithPlaceholder(walletAddres) }}</span>
        </button>
      </div>
    </div>
  </div>
  <VWalletDialog ref="walletDialogRef" />
</template>

<script setup>
defineOptions({
  name: 'VMenu',
})
import { computed, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import VWalletDialog from '@/components/VWalletDialog/index.vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { useSettingStore } from '@/stores/setting.js'
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessageBox, ElMessage } from 'element-plus'

const { formatStringWithPlaceholder } = useWeb3()
const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
const settingStore = useSettingStore()
const walletDialogRef = ref()

const walletAddres = computed(() => useAddressCounter.userPrincipal)

const langIcon = computed(() => {
  return settingStore.languageList.find((v) => v.key === settingStore.language).icon
})

const navList = computed(() => [
  {
    key: '1',
    name: 'home_144',
    path: '/trade',
    img: new URL('@/assets/imgs/payfi/tab/tab-market.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-market-active.png', import.meta.url).href,
  },
  {
    key: '2',
    name: 'header_4',
    path: '/coinIssuance',
    img: new URL('@/assets/imgs/payfi/tab/tab-launch.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-launch-active.png', import.meta.url).href,
  },
  {
    key: '3',
    name: 'header_3',
    path: '/fluidity',
    img: new URL('@/assets/imgs/payfi/tab/tab-liquidity.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-liquidity-active.png', import.meta.url).href,
  },
  {
    key: '4',
    name: 'my_19',
    path: '/my',
    img: new URL('@/assets/imgs/payfi/tab/tab-my.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-my-active.png', import.meta.url).href,
  },
])

const changeLanguage = (lang) => {
  settingStore.setLanguage(lang)
  window.location.reload()
}

const LOGO = async () => {
  walletDialogRef.value?.open()
}

const LOGOOUT = async () => {
  const $t = _t18('header_6', { t })
  ElMessageBox.confirm($t, '', {
    confirmButtonText: _t18('header_7', { t }),
    cancelButtonText: _t18('header_8', { t }),
    type: 'warning',
  })
    .then(() => {
      useAddressCounter.setLogoout()
    })
    .catch(() => {})
}

const onWalletClick = () => {
  if (useAddressCounter.userPrincipal) {
    LOGOOUT()
    return
  }
  LOGO()
}

const onClick = (item) => {
  if (!useAddressCounter.userPrincipal) {
    return ElMessage({
      message: _t18('header_10', { t }),
      type: 'warning',
    })
  }
  if (!item.path) return
  router.push(item.path)
}
</script>

<style scoped lang="scss">
.pc-menu-spacer {
  width: 100%;
  height: 72px;
}

.pc-menu {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99;
  height: 72px;
  background: #ffffff;
  border-bottom: 1px solid rgba(16, 24, 40, 0.06);
  display: flex;
  justify-content: center;
}

.pc-menu__inner {
  width: 100%;
  max-width: 1280px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  box-sizing: border-box;
}

.pc-menu__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  flex-shrink: 0;
}

.pc-menu__logo {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  object-fit: cover;
}

.pc-menu__title {
  font-size: 20px;
  font-weight: 700;
  color: #101828;
  letter-spacing: -0.02em;
}

.pc-menu__nav {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pc-menu__item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: #475467;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover,
  &.is-active {
    background: #eef2f8;
    color: #0f172a;
  }
}

.pc-menu__icon {
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.pc-menu__actions {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.pc-menu__lang {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(29, 78, 99, 0.12);
  background: #fff;
  padding: 0;
  overflow: hidden;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.pc-menu__lang-option {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;

  img {
    width: 24px;
    height: 24px;
  }
}

.pc-menu__wallet {
  min-width: 156px;
  height: 42px;
  padding: 0 26px;
  border: none;
  border-radius: 999px;
  background: #3659df;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(54, 89, 223, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 14px 28px rgba(54, 89, 223, 0.34);
  }
}
</style>
