<template>
  <div class="w-full h-[80px]"></div>
  <div class="w-full h-[80px] bg-opacity-40 backdrop-blur fixed top-0 left-0 right-0 z-99 flex justify-center">
    <div class="w-[1500px] px-[30px] flex items-center justify-between">
      <div class="flex items-center">
        <!-- <img
          src="@/assets/imgs/pclogo-icon.png"
          class="h-[40px] w-[203px] cursor-pointer"
          alt=""
          @click="router.push('/')"
        /> -->
        <img
          src="@/assets/imgs/logo-icon.png"
          class="h-[40px] w-[40px]"
          alt=""
          @click="router.push('/')"
        />
        <span class="c-white text-[20px] ml-2">PayFi.Fun@</span>
      </div>
      <div class="flex items-center">
        <ul class="flex flex-1 justify-evenly mr-[20px]">
          <li
            v-for="v in navList"
            :key="v.key"
            class="mx-[30px] cursor-pointer flex flex-col items-center"
            @click="onClick(v)"
          >
            <div class="flex items-center">
              <!-- <v-svg
                :name="v.icon"
                width="16"
                height="16"
                :fill="route.path === v.path ? 'white' : '#585897'"
              /> -->
              <img
                v-if="route.path === v.path"
                :src="v.imgAtv"
                alt=""
                class="w-[20px] h-[20px]"
              />
              <img
                v-else
                :src="v.img"
                alt=""
                class="w-[20px] h-[20px]"
              />
              <span
                class="ml-1"
                :class="route.path === v.path ? 'pctabatvtex' : 'c-[#676F74] '"
                >{{ _t18(v.name) }}</span
              >
            </div>
            
          </li>
          <li
            class="mx-[30px] cursor-pointer flex flex-col items-center"
          >
            <div class="flex items-center">
         
              <img
                src="@/assets/imgs/tab/menu-1.png"
                alt=""
                class="w-[20px] h-[20px]"
              />
            
                <a class="c-white  ml-1  c-[#676F74] mt-5px" href="https://bkbtc.btcfirwa.fun/#/">{{_t18('my_32') }}</a>

            </div>
            
          </li>
        </ul>
        <!-- <img
          src="@/assets/imgs/language.png"
          class="w-[20px] h-[20px] cursor-pointer"
          alt=""
        /> -->
        <el-dropdown trigger="click">
          <div class="bg-black bg-opacity-40 w-[40px] h-[40px] flex justify-center items-center rounded-full mr-4 cursor-pointer">
            <img
              :src="langIcon"
              alt=""
              class="w-[30px] h-[30px]"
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
                    class="w-[30px] h-[30px]"
                  />
                  <span class="ml-2">{{ v.name }}</span>
                </div>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <div class="btn flex justify-center items-center bg-[#0B50EA] px-[36px] h-[40px] rounded-[100px] cursor-pointer ml-[30px]" @click="onWalletClick">
          <span
            class="c-white tracking-[2px]"
            v-if="!useAddressCounter.userPrincipal"
            >连接钱包</span
          >
          <span
            class="c-white tracking-[2px]"
            v-if="useAddressCounter.userPrincipal"
            >{{ formatStringWithPlaceholder(walletAddres) }}</span
          >
          <img
            src="@/assets/imgs/ysjt.png"
            class="w-[16px] h-[16px]"
            alt=""
          />
        </div>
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
const { captionAccount, contractLogin, formatStringWithPlaceholder } = useWeb3()

import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
import { useSettingStore } from '@/stores/setting.js'
const router = useRouter()
const route = useRoute()
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessageBox, ElMessage, ElLoading } from 'element-plus'
import { useLoadingOverlay } from '@/hooks/useLoadingOverlay.js'

const useAddressCounter = useAddressCounterStore()
const walletDialogRef = ref()
const walletAddres = computed(() => {
  return useAddressCounter.userPrincipal
})
const { createLoadingOptions } = useLoadingOverlay()
//点击登录
const LOGO = async () => {
  const loadingInstance = ElLoading.service(createLoadingOptions({ fullscreen: true }))
  try {
    await contractLogin()
    // location.reload()
  } finally {
    loadingInstance.close()
  }
}
const onWalletClick = () => {
  if (useAddressCounter.userPrincipal) {
    LOGOOUT()
    return
  }
  LOGO()
}
const navList = computed(() => {
  return [
    {
      key: '1',
      name: 'header_1', //交易
      icon: 'menu-1',
      path: '/trade',
      img: new URL('@/assets/imgs/tab/menu-1.png', import.meta.url).href,
      imgAtv: new URL('@/assets/imgs/tab/menu-1atv.png', import.meta.url).href,
    },
    {
      key: '2',
      name: 'header_2', //划转
      icon: 'menu-2',
      path: '/shineUpon',
      img: new URL('@/assets/imgs/tab/menu-2.png', import.meta.url).href,
      imgAtv: new URL('@/assets/imgs/tab/menu-2atv.png', import.meta.url).href,
    },
    {
      key: '3',
      name: 'header_3', //流动性
      icon: 'menu-3',
      path: '/fluidity',
      img: new URL('@/assets/imgs/tab/menu-3.png', import.meta.url).href,
      imgAtv: new URL('@/assets/imgs/tab/menu-3atv.png', import.meta.url).href,
    },
    {
      key: '4',
      name: 'my_20', //创建
      icon: 'menu-4',
      path: '/coinIssuance',
      img: new URL('@/assets/imgs/tab/menu-4.png', import.meta.url).href,
      imgAtv: new URL('@/assets/imgs/tab/menu-4atv.png', import.meta.url).href,
    },
    {
      key: '5',
      name: 'my_19', //我的
      icon: 'menu-5',
      path: '/my',
      img: new URL('@/assets/imgs/tab/menu-5.png', import.meta.url).href,
      imgAtv: new URL('@/assets/imgs/tab/menu-5atv.png', import.meta.url).href,
    },
  ]
})

const settingStore = useSettingStore()

const langIcon = computed(() => {
  return settingStore.languageList.find((v) => v.key === settingStore.language).icon
})

const changeLanguage = (lang) => {
  settingStore.setLanguage(lang)
  window.location.reload()
}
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
const onClick = (item) => {
  if (!useAddressCounter.userPrincipal)
    return ElMessage({
      // message: '请先登录',
      message: _t18('header_10', { t }),
      type: 'warning',
    })
  if (!item.path) return
  router.push(item.path)
}
</script>

<style scoped lang="scss">
.btn {
  font-size: 14px;
  background: linear-gradient(80deg, #1cff9b 0%, #823ff5 100%);
}
.pctabatvtex {
  background: linear-gradient(350.2572130918464deg, #1cff9b 0%, #823ff5 100%) !important;
  -webkit-background-clip: text !important; /* 关键点 */
  -webkit-text-fill-color: transparent !important; /* 关键点 */
}
</style>
