
<template>
  <van-nav-bar
    :border="false"
    fixed
    placeholder
  >
    <template #title>
      <div class="flex items-center justify-between">
        <img
          src="@/assets/imgs/logo-icon.png"
          alt=""
          class="w-[32px] h-[32px] mr-3"
          @click="router.push('/')"
        />
        <!-- <van-search
          :placeholder="_t18('header_11')"
          background="transparent"
          shape="round"
          v-model="searchValue"
          @search="onSearch"
        /> -->
        <!-- <img
          src="@/assets/imgs/language.png"
          alt=""
          class="w-[16px] h-[16px] mx-3"
        /> -->
        <div class="flex items-center justify-between">
          <el-dropdown trigger="click">
          <div class="bg-black bg-opacity-40 w-[20px] h-[20px] flex justify-center items-center rounded-full mx-4 cursor-pointer">
            <img
              :src="langIcon"
              alt=""
              class="w-[20px] h-[20px]"
            />
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                v-for="v in settingStore.languageList"
                :key="v.key"
                @click="changeLanguage(v.key)"
              >
                <div class="flex items-center">
                  <img
                    :src="v.icon"
                    alt=""
                    class="w-[25px] h-[25px]"
                  />
                  <span class="ml-2">{{ v.name }}</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <div class="btn-bg flex justify-center items-center h-[33px] cursor-pointer px-[10px] rounded-[100px]" @click="onWalletClick">
          <span
            class="c-white tracking-[2px] text-xs"
            v-if="!useAddressCounter.userPrincipal"
            >连接钱包</span
          >
          <span
            class="c-white tracking-[2px] text-xs"
            v-if="useAddressCounter.userPrincipal"
            >{{ formatStringWithPlaceholder(walletAddres) }}</span
          >
          <!-- <img
            src="@/assets/imgs/ysjt.png"
            class="w-[16px] h-[16px]"
            alt=""
          /> -->
        </div>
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
const { t, locale } = useI18n()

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
// 监听 computed 的值
watch(walletAddres, (newValue, oldValue) => {
  if (!newValue || newValue === oldValue) return
  location.reload()
})
//点击推出登录
const LOGOOUT = async () => {
  const $t = _t18('header_6', { t })
  ElMessageBox.confirm($t, '', {
    confirmButtonText: _t18('header_7', { t }), // 自定义确定按钮文字
    cancelButtonText: _t18('header_8', { t }), // 自定义取消按钮文字
    type: 'warning', // 提示框类型，可选（如 warning、success、info、error）
  })
    .then(() => {
      useAddressCounter.setLogoout()
    })
    .catch(() => {
      // catch error
    })
}

//点击登录
const LOGO = async () => {
  contractLogin()
}
const onWalletClick = () => {
  if (useAddressCounter.userPrincipal) {
    LOGOOUT()
    return
  }
  LOGO()
}
// {
//     lock: true,
//     text: 'Loading',
//     background: 'rgba(0, 0, 0, 0.7)',
//   }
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
  background-color: #FFF;
  // background-color: #00000047;
  backdrop-filter: blur(0.2px);
  z-index: 99;

  .van-nav-bar__title {
    max-width: none;
    width: 92%;
  }

  .van-icon {
    color: #8486a7;
  }
}

:deep(.van-search) {
  padding: 0;
  width: 100%;

  .van-search__content {
    background-color: #ecf1ff;
    font-size: 12px;
  }
  .van-field__control {
    -webkit-appearance: none;
    font-size: 12px;
    font-weight: 400;
    font-size: 12px;
    color: #8486a7;
  }
}
</style>
