<template>
  <div
    :class="[
      'header-wrap',
      isMobile ? 'header-wrap--mobile' : 'header-wrap--pc',
      { 'is-menu-open': isMobile && drawerVisible },
    ]"
  >
    <div class="header-container">
      <div class="logo-block" @click="router.push('/')">
        <img :src="logoIcon" alt="logo" class="logo-icon" />
        <span class="logo-text">Pay Fi</span>
      </div>
      <template v-if="!isMobile">
        <nav class="nav-block">
          <ul class="nav-list">
            <li v-for="v in navList" :key="v.key" class="nav-item" :class="{ 'nav-item--active': navKey === v.key }"
              @click="onClick(v)">
              <img :src="v.iconImg" alt="" class="nav-icon" />
              <span class="nav-text">{{ _t18(v.name) }}</span>
            </li>
          </ul>
        </nav>
      </template>
      <div class="action-block">
        <template v-if="!isMobile">
          <el-dropdown trigger="click" popper-class="lang-dropdown" @visible-change="handleDropdownVisible">
            <div class="lang-switch">
              <img :src="langIcon" alt="lang" />
            </div>
            <template #dropdown>
              <el-dropdown-menu :class="['lang-dropdown-menu', { 'is-open': dropdownVisible }]">
                <el-dropdown-item v-for="v in settingStore.languageList" :key="v.key" @click="changeLanguage(v.key)">
                  <div class="lang-option">
                    <img :src="v.icon" alt="" />
                    <span>{{ v.name }}</span>
                  </div>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <div class="wallet-btn" @click="onWalletClick">
            <span v-if="!useAddressCounter.userPrincipal">{{ _t18('header_9') }}</span>
            <span v-else>{{ formatStringWithPlaceholder(walletAddres) }}</span>
          </div>
        </template>
        <template v-else>
          <button class="launch-btn" type="button" @click="router.push('/trade')">
            {{ _t18('home_73') }}
          </button>
          <button
            class="menu-toggle menu-toggle--mobile"
            :class="{ 'menu-toggle--open': drawerVisible }"
            type="button"
            aria-label="menu"
            @click="drawerVisible = !drawerVisible"
          >
            <span class="menu-toggle__bar" />
            <span class="menu-toggle__bar" />
          </button>
        </template>
      </div>
    </div>
  </div>
  <!-- 遮罩层 + 菜单 -->
  <transition name="fade">
    <div v-if="drawerVisible" class="menu-overlay">
      <div class="menu-overlay__mask" @click="drawerVisible = false"></div>
      <div class="menu-list" :class="{ 'menu-list--open': drawerVisible }">
        <transition-group tag="ul" class="menu-list__ul" name="accordion" appear>
          <li
            v-for="(v, index) in mobileMenuList"
            :key="v.key"
            class="menu-list__item"
            :style="getAccordionDelay(index)"
            @click="onMobileMenuClick(v)"
          >
            <img :src="v.iconImg" alt="" class="menu-icon" />
            <span class="menu-txte">{{ _t18(v.name) }}</span>
            <span class="menu-chevron" aria-hidden="true" />
          </li>
        </transition-group>
      </div>
    </div>
  </transition>
  <!-- <el-drawer
    v-model="drawerVisible"
    direction="rtl"
    class="bg-[#0B0B15]"
    size="50%"
  >
    <ul class="flex flex-col">
      <li
        v-for="v in navList"
        :key="v.key"
        class="c-white cursor-pointer flex flex-col"
        @click="onClick(v)"
      >
        <span class="my-[7px]">{{ v.name }}</span>
      </li>
    </ul>
  </el-drawer> -->
</template>

<script setup>
defineOptions({
  name: 'VHeader',
})
import { ref, onMounted, watch, computed, nextTick } from 'vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessageBox, ElLoading } from 'element-plus'
import { _t18 } from '@/utils/public.js'
import { useSettingStore } from '@/stores/setting.js'
import { useScreen } from '@/hooks/useScreen'
import { useLoadingOverlay } from '@/hooks/useLoadingOverlay.js'
import logoIcon from '@/assets/home-v2/logo-p.png'
import tabIcon1 from '@/assets/imgs/payfi/tab/tab-market.png'
import tabIcon3 from '@/assets/imgs/payfi/tab/tab-liquidity.png'
import tabIcon4 from '@/assets/imgs/payfi/tab/tab-launch.png'
import tabIcon5 from '@/assets/imgs/payfi/tab/tab-my.png'
import menuSwapIcon from '@/assets/imgs/payfi/menu-swap.svg'
import menuRocketIcon from '@/assets/imgs/payfi/Icon_14@2x.png'
import menuLiquidityIcon from '@/assets/imgs/payfi/Icon_15@2x.png'
import menuEcoIcon from '@/assets/imgs/payfi/Icon_17@2x.png'
import menuFaqIcon from '@/assets/imgs/payfi/Icon_18@2x.png'

const useAddressCounter = useAddressCounterStore()
const router = useRouter()
const { isMobile } = useScreen()
const { createLoadingOptions } = useLoadingOverlay()

const { captionAccount, contractLogin, formatStringWithPlaceholder } = useWeb3()
const walletAddres = computed(() => {
  return useAddressCounter.userPrincipal
})
// 监听 computed 的值
watch(walletAddres, (newValue, oldValue) => {
  if (!newValue || newValue === oldValue) return
  location.reload()
})
const { t, locale } = useI18n()
const maskString = (str) => {
  // 确保字符串长度大于8，否则直接返回原字符串
  if (str.length <= 8) {
    return str
  }

  // 截取前四位和后四位，中间用“*”填充
  const masked = '...' + str.slice(-4)
  return masked
}
const navKey = ref('1')
const navList = computed(() => {
  return [
    {
      key: '1',
      name: 'home_144', //行情
      iconSvg: 'menu-1',
      iconImg: tabIcon1,
      path: '/trade',
    },
    {
      key: '2',
      name: 'header_4', //发币
      iconSvg: 'menu-4',
      iconImg: tabIcon4,
      path: '/coinIssuance',
    },
    {
      key: '3',
      name: 'header_3', //流动性
      iconSvg: 'menu-3',
      iconImg: tabIcon3,
      path: '/fluidity',
    },
    {
      key: '4',
      name: 'my_19', //我的
      iconSvg: 'menu-5',
      iconImg: tabIcon5,
      path: '/my',
    },
  ]
})

const mobileMenuList = computed(() => [
  {
    key: 'trade',
    name: 'header_menu_1', // 行情与交易
    iconImg: menuSwapIcon,
    path: '/trade',
  },
  {
    key: 'issue',
    name: 'header_menu_2', // 发行代币
    iconImg: menuRocketIcon,
    path: '/coinIssuance',
  },
  {
    key: 'liquidity',
    name: 'header_menu_3', // 流动性管理
    iconImg: menuLiquidityIcon,
    path: '/fluidity',
  },
  {
    key: 'eco',
    name: 'header_menu_4', // 生态全景
    iconImg: menuEcoIcon,
    action: 'eco',
  },
  {
    key: 'faq',
    name: 'home_68', // 常见问题
    iconImg: menuFaqIcon,
    action: 'faq',
  },
])

const onClick = (item) => {
  drawerVisible.value = false
  if (!item.path) return
  navKey.value = item.key
  router.push(item.path)
}
const scrollOnHome = (elementId) => {
  drawerVisible.value = false
  const scrollToTarget = () => {
    document.getElementById(elementId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  if (router.currentRoute.value.path === '/') {
    scrollToTarget()
    return
  }
  router.push('/').then(() => {
    requestAnimationFrame(() => {
      setTimeout(scrollToTarget, 80)
    })
  })
}
const onMobileMenuClick = (item) => {
  if (item.action === 'eco') {
    scrollOnHome('home-features')
    return
  }
  if (item.action === 'faq') {
    scrollOnHome('faq')
    return
  }
  onClick(item)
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
const drawerVisible = ref(false)
const dropdownVisible = ref(false)
const settingStore = useSettingStore()

const langIcon = computed(() => {
  return settingStore.languageList.find((v) => v.key === settingStore.language).icon
})

const changeLanguage = (lang) => {
  settingStore.setLanguage(lang)
  window.location.reload()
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
const getAccordionDelay = (index) => {
  const base = 70
  return {
    transitionDelay: `${index * base}ms`,
    '--menu-item-delay': `${index * base}ms`,
  }
}
const handleDropdownVisible = async (visible) => {
  if (visible) {
    dropdownVisible.value = false
    await nextTick()
    requestAnimationFrame(() => {
      dropdownVisible.value = true
    })
  } else {
    dropdownVisible.value = false
  }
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
.header-wrap {
  width: 100%;
  height: 76px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99;
  display: flex;
  justify-content: center;
  transition: background 0.3s ease, box-shadow 0.3s ease;
  backdrop-filter: blur(18px);
}

.header-wrap--mobile {
  background: #ffffff;
  box-shadow: none;
  border-bottom: 1px solid rgba(16, 24, 40, 0.06);
}

.header-wrap--mobile.is-menu-open {
  border-bottom-color: transparent;
}

.header-wrap--pc {
  // background: rgba(246, 250, 253, 0.95);
  box-shadow: 0 18px 48px rgba(18, 53, 72, 0.12);
}

.header-container {
  width: 100%;
  max-width: 1280px;
  padding: 0 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-wrap--mobile .header-container {
  max-width: 375px;
  padding: 0 20px;
}

.logo-block {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.header-wrap--mobile .logo-text {
  font-size: 18px;
}

.logo-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #101828;
  letter-spacing: -0.02em;
}

.launch-btn {
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: 999px;
  background: #3659df;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(54, 89, 223, 0.28);
}

.nav-block {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 999px;
  color: #475467;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nav-item:hover,
.nav-item--active {
  background: #eef2f8;
  box-shadow: none;
  color: #0f172a;
}

.nav-icon {
  width: 18px;
  height: 18px;
}

.nav-text {
  display: flex;
  align-items: center;
  line-height: 1;
}

.action-block {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header-wrap--mobile .action-block {
  gap: 8px;
}

.lang-switch {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(29, 78, 99, 0.12);
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
}

.lang-switch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lang-option {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.lang-option img {
  width: 24px;
  height: 24px;
}

.wallet-btn {
  min-width: 156px;
  height: 42px;
  padding: 0 26px;
  border-radius: 21px;
  background: linear-gradient(120deg, #3659df 0%, #4e77ff 100%);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 14px 28px rgba(54, 89, 223, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.wallet-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 40px rgba(54, 89, 223, 0.36);
}

.menu-toggle {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0;
  cursor: pointer;
  position: relative;
}

.menu-toggle--mobile {
  border-radius: 50%;
  background: transparent;
  transition: background 0.2s ease;
}

.menu-toggle__bar {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: #101828;
  transition: transform 0.22s ease, opacity 0.22s ease, width 0.22s ease;
}

.menu-toggle--open {
  background: rgba(16, 24, 40, 0.06);
}

.menu-toggle--open .menu-toggle__bar:first-child {
  transform: translateY(4px) rotate(45deg);
}

.menu-toggle--open .menu-toggle__bar:last-child {
  transform: translateY(-4px) rotate(-45deg);
}

.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
}

.menu-overlay__mask {
  position: absolute;
  inset: 0;
  background: rgba(16, 24, 40, 0.12);
}

.menu-list {
  position: absolute;
  left: 0;
  right: 0;
  top: 76px;
  width: 100%;
  margin: 0;
  border-radius: 0;
  /* 与顶部导航同色 */
  background: #ffffff;
  box-shadow: none;
  border-bottom: 1px solid rgba(16, 24, 40, 0.06);
  color: #101828;
  --menu-item-delay: 0ms;
  overflow: hidden;
}

.menu-list__ul {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 4px 0 8px;
  list-style: none;
}

.menu-list__item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 56px;
  padding: 14px 24px;
  border-bottom: 1px solid rgba(16, 24, 40, 0.06);
  color: #101828;
  cursor: pointer;
  transition: background 0.2s ease;
}

.menu-list__item:last-child {
  border-bottom: none;
}

.menu-list__item:active {
  background: rgba(54, 89, 223, 0.04);
}

.menu-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  object-fit: contain;
  opacity: 0;
  transform: translateX(-12px);
  transition: opacity 0.36s cubic-bezier(0.22, 0.61, 0.36, 1), transform 0.36s cubic-bezier(0.22, 0.61, 0.36, 1);
  transition-delay: calc(var(--menu-item-delay));
}

.menu-txte {
  flex: 1;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.2;
  color: #101828;
  opacity: 0;
  transform: translateX(12px);
  transition: opacity 0.38s cubic-bezier(0.22, 0.61, 0.36, 1), transform 0.38s cubic-bezier(0.22, 0.61, 0.36, 1);
  transition-delay: calc(var(--menu-item-delay) + 40ms);
}

.menu-chevron {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-right: 1.5px solid #98a2b3;
  border-bottom: 1.5px solid #98a2b3;
  transform: rotate(-45deg) translateX(-4px);
  opacity: 0;
  transition: opacity 0.3s ease;
  transition-delay: calc(var(--menu-item-delay) + 80ms);
}

.menu-list--open {
  .menu-icon,
  .menu-txte,
  .menu-chevron {
    opacity: 1;
    transform: none;
  }

  .menu-chevron {
    transform: rotate(-45deg);
  }

  .menu-icon {
    transition-delay: calc(var(--menu-item-delay) + 60ms);
  }

  .menu-txte {
    transition-delay: calc(var(--menu-item-delay) + 100ms);
  }

  .menu-chevron {
    transition-delay: calc(var(--menu-item-delay) + 140ms);
  }
}

:deep(.fade-enter-active),
:deep(.fade-leave-active) {
  transition: opacity 0.3s ease;
}

:deep(.fade-enter-from),
:deep(.fade-leave-to) {
  opacity: 0;
}

:deep(.fade-enter-active .menu-list),
:deep(.fade-leave-active .menu-list) {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

:deep(.fade-enter-from .menu-list),
:deep(.fade-leave-to .menu-list) {
  opacity: 0;
  transform: translateY(-12px);
}

:deep(.lang-dropdown.el-dropdown__popper.el-popper) {
  transform-origin: top;

  &.el-zoom-in-top-enter-active,
  &.el-zoom-in-top-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
  }

  &.el-zoom-in-top-enter-from,
  &.el-zoom-in-top-leave-to {
    opacity: 0;
    transform: translateY(-14px);
  }
}

:deep(.lang-dropdown-menu) {
  opacity: 0;
  transform: translateY(-12px);
  transition: opacity 0.25s ease, transform 0.25s ease;
}

:deep(.lang-dropdown-menu.is-open) {
  opacity: 1;
  transform: translateY(0);
}

:deep(.lang-dropdown-menu .el-dropdown-menu__item) {
  transition: opacity 0.25s ease, transform 0.25s ease;
  opacity: 0;
  transform: translateY(-8px);
}

:deep(.lang-dropdown-menu.is-open .el-dropdown-menu__item) {
  opacity: 1;
  transform: translateY(0);
}

:deep(.accordion-enter-active),
:deep(.accordion-leave-active),
:deep(.accordion-appear-active) {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

:deep(.accordion-enter-from),
:deep(.accordion-appear-from),
:deep(.accordion-leave-to) {
  opacity: 0;
  transform: translateY(-18px);
}
</style>
