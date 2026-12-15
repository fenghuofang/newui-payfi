<template>
  <van-nav-bar :border="false" fixed placeholder>
    <template #title>
      <div class="nav-bar">
        <div class="nav-brand" @click="router.push('/')">
          <img src="@/assets/home-v2/logo-p.png" alt="" class="nav-brand__logo" />
          <span class="nav-brand__text">Pay Fi</span>
        </div>

        <div class="nav-actions">
          <el-dropdown trigger="click">
            <button type="button" class="lang-btn" aria-label="language">
              <img :src="langIcon" alt="" />
            </button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  v-for="v in settingStore.languageList"
                  :key="v.key"
                  @click="changeLanguage(v.key)"
                >
                  <div class="flex items-center">
                    <img :src="v.icon" alt="" class="w-[25px] h-[25px]" />
                    <span class="ml-2">{{ v.name }}</span>
                  </div>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <button class="wallet-chip" type="button" @click="onWalletClick">
            <img class="wallet-chip__icon" src="@/assets/imgs/payfi/icon-wallet.png" alt="" />
            <span v-if="!useAddressCounter.userPrincipal">{{ _t18('header_9') || '连接钱包' }}</span>
            <span v-else>{{ formatStringWithPlaceholder(walletAddres) }}</span>
            <img
              v-if="!useAddressCounter.userPrincipal"
              class="wallet-chip__arrow"
              src="@/assets/imgs/payfi/icon-chevron-down.png"
              alt=""
            />
          </button>
        </div>
      </div>
    </template>
  </van-nav-bar>

  <VWalletDialog ref="walletDialogRef" />
</template>

<script setup>
import { _t18 } from '@/utils/public.js'

defineOptions({
  name: 'VNavBar',
})
import { useRouter } from 'vue-router'
import { ref, onMounted, watch, computed, defineEmits } from 'vue'
import VWalletDialog from '@/components/VWalletDialog/index.vue'
import { ElMessageBox, ElLoading } from 'element-plus'
import { useLoadingOverlay } from '@/hooks/useLoadingOverlay.js'
import useWeb3 from '@/hooks/useWeb3.js'
const { formatStringWithPlaceholder, contractLogin } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import { useSettingStore } from '@/stores/setting.js'
const useAddressCounter = useAddressCounterStore()

import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const router = useRouter()
const walletDialogRef = ref()
const searchValue = ref('')
const { createLoadingOptions } = useLoadingOverlay()

const settingStore = useSettingStore()
const langIcon = computed(() => {
  return settingStore.languageList.find((v) => v.key === settingStore.language).icon
})

const changeLanguage = (lang) => {
  settingStore.setLanguage(lang)
  window.location.reload()
}

const emit = defineEmits(['searchTokens'])
const onSearch = () => {
  emit('searchTokens', searchValue.value)
}
const walletAddres = computed(() => {
  return useAddressCounter.userPrincipal
})

watch(walletAddres, (newValue, oldValue) => {
  if (!newValue || newValue === oldValue) return
  location.reload()
})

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

const LOGO = async () => {
  walletDialogRef.value?.open()
}

const onWalletClick = () => {
  if (useAddressCounter.userPrincipal) {
    LOGOOUT()
    return
  }
  LOGO()
}

onMounted(async () => {
  if (!useAddressCounter.userPrincipal) {
    const loadingInstance = ElLoading.service(createLoadingOptions({ fullscreen: true }))
    try {
      await contractLogin()
    } finally {
      loadingInstance.close()
    }
  }
})
</script>

<style scoped lang="scss">
:deep(.van-nav-bar) {
  background-color: #fff;
  z-index: 99;

  .van-nav-bar__content {
    height: 56px;
  }

  .van-nav-bar__title {
    max-width: none;
    width: 100%;
    margin: 0;
    padding: 0 16px;
    box-sizing: border-box;
  }
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  min-width: 0;
}

.nav-brand__logo {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  object-fit: cover;
  flex-shrink: 0;
}

.nav-brand__text {
  font-size: 18px;
  font-weight: 800;
  color: #111;
  letter-spacing: -0.2px;
}

.nav-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lang-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #eef1f6;
  background: #fff;
  padding: 0;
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

.wallet-chip {
  height: 34px;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  border: none;
  background: #f3f4f8;
  color: #111;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 160px;
}

.wallet-chip__icon {
  width: 16px;
  height: 16px;
  object-fit: contain;
  flex-shrink: 0;
}

.wallet-chip__arrow {
  width: 10px;
  height: 10px;
  object-fit: contain;
  opacity: 0.55;
  flex-shrink: 0;
}

.wallet-chip span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
