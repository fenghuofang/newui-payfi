<template>
  <van-popup
    v-model:show="show"
    round
    :position="isMobile ? 'bottom' : 'center'"
    closeable
    :close-on-click-overlay="true"
    class="wallet-popup"
    :style="popupStyle"
  >
    <div class="wallet-sheet" :class="{ 'wallet-sheet--pc': !isMobile }">
      <div v-if="isMobile" class="wallet-sheet__handle" />
      <h3 class="wallet-sheet__title">{{ _t18('header_9') || '连接钱包' }}</h3>

      <div class="wallet-bridge">
        <div class="wallet-bridge__logo">
          <img src="@/assets/imgs/BTC.png" alt="" />
        </div>
        <div class="wallet-bridge__arrows">
          <img src="@/assets/imgs/payfi/swap-arrows.svg" alt="" />
        </div>
        <div class="wallet-bridge__logo wallet-bridge__logo--pf">
          <img src="@/assets/home-v2/logo-p.png" alt="Pay Fi" />
        </div>
      </div>

      <p class="wallet-sheet__desc">
        {{ isZh ? '支持 UniSat / OKX / TokenPocket' : 'Supports UniSat / OKX / TokenPocket' }}
      </p>

      <div class="wallet-list">
        <div v-for="item in walletOptions" :key="item.key" class="wallet-card">
          <img :src="item.icon" alt="" class="wallet-card__icon" />
          <div class="wallet-card__main">
            <strong>{{ item.name }}</strong>
            <em>{{ item.hint }}</em>
          </div>
          <span class="wallet-card__side">Bitcoin</span>
        </div>
      </div>

      <button
        type="button"
        class="wallet-sheet__btn"
        :disabled="connecting"
        @click="connect"
      >
        <img src="@/assets/imgs/BTC.png" alt="" />
        {{
          connecting
            ? (isZh ? '连接中...' : 'Connecting...')
            : (isZh ? '连接钱包' : 'Connect Wallet')
        }}
      </button>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed } from 'vue'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import useWeb3 from '@/hooks/useWeb3.js'
import { ElLoading, ElMessage } from 'element-plus'
import { useLoadingOverlay } from '@/hooks/useLoadingOverlay.js'
import { useScreen } from '@/hooks/useScreen'
import qb1 from '@/assets/imgs/qb1.png'
import qb2 from '@/assets/imgs/qb2.png'
import qb3 from '@/assets/imgs/qb3.png'

const { contractLogin } = useWeb3()
const { locale } = useI18n()
const { createLoadingOptions } = useLoadingOverlay()
const { isMobile } = useScreen()

const isZh = computed(() => String(locale.value || '').startsWith('zh'))
const show = ref(false)
const connecting = ref(false)
const popupStyle = computed(() =>
  isMobile.value
    ? { maxWidth: '480px', margin: '0 auto' }
    : { width: '420px', maxWidth: '92vw' }
)

// 与 useWeb3.contractLogin 支持的钱包一致，仅展示，不单独选择
const walletOptions = computed(() => [
  {
    key: 'unisat',
    name: 'UniSat',
    icon: qb1,
    hint: isZh.value ? 'Bitcoin 钱包' : 'Bitcoin wallet',
  },
  {
    key: 'okx',
    name: 'OKX',
    icon: qb2,
    hint: isZh.value ? 'Bitcoin 钱包' : 'Bitcoin wallet',
  },
  {
    key: 'tp',
    name: 'TokenPocket',
    icon: qb3,
    hint: isZh.value ? 'Bitcoin 钱包' : 'Bitcoin wallet',
  },
])

const open = () => {
  show.value = true
}

const close = () => {
  show.value = false
}

const connect = async () => {
  connecting.value = true
  const loadingInstance = ElLoading.service(createLoadingOptions({ fullscreen: true }))
  try {
    await contractLogin()
    close()
  } catch (error) {
    ElMessage.warning(
      error?.message || (isZh.value ? '连接失败，请重试' : 'Connect failed, please retry')
    )
  } finally {
    loadingInstance.close()
    connecting.value = false
  }
}

defineExpose({ open, close })
</script>

<style scoped lang="scss">
.wallet-sheet {
  background: #fff;
  padding: 8px 16px 28px;
  color: #111;
}

.wallet-sheet--pc {
  padding: 24px 24px 28px;
  border-radius: 20px;
}

.wallet-sheet__handle {
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: #e5e7eb;
  margin: 4px auto 12px;
}

.wallet-sheet__title {
  margin: 0 0 18px;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
}

.wallet-bridge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 12px;
}

.wallet-bridge__logo {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #f4f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
}

.wallet-bridge__logo--pf img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wallet-bridge__arrows {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 16px;
    height: 16px;
  }
}

.wallet-sheet__desc {
  margin: 0 0 16px;
  text-align: center;
  font-size: 13px;
  color: #8e8e93;
}

.wallet-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.wallet-card {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid #eef1f6;
  background: #fff;
}

.wallet-card__icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  object-fit: contain;
  flex-shrink: 0;
}

.wallet-card__main {
  flex: 1;
  min-width: 0;
  text-align: left;

  strong {
    display: block;
    font-size: 15px;
    color: #111;
  }

  em {
    display: block;
    margin-top: 2px;
    font-style: normal;
    font-size: 12px;
    color: #8e8e93;
  }
}

.wallet-card__side {
  font-size: 12px;
  color: #8e8e93;
  flex-shrink: 0;
}

.wallet-sheet__btn {
  margin-top: 18px;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #eef3ff;
  color: #3b5ded;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}
</style>
