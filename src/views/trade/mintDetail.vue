<template>
  <div class="mint-page loading-overlay-wrapper">
    <LoadingOverlay :visible="loading" :label="_t18('trade_49')" :caption="_t18('trade_50')" />
    <VNavBack v-if="isMobile" :title="isZh ? '参与 MINT' : _t18('trade_13')" />
    <VMenu v-else />

    <div class="mint-body">
      <div v-if="!isMobile" class="page-header">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
      </div>

      <section class="hero-card">
        <div class="hero-card__top">
          <div class="hero-card__identity">
            <img
              v-if="gettokenInfo.tokenInfo?.iconUrl?.[0]"
              :src="gettokenInfo.tokenInfo.iconUrl[0]"
              alt=""
            />
            <div v-else class="hero-card__avatar">
              {{ (gettokenInfo.tokenInfo.name || '?').slice(0, 1) }}
            </div>
            <div>
              <h3>{{ gettokenInfo.tokenInfo.name || _t18('trade_7') }}</h3>
              <p>{{ _t18('trade_7') }}</p>
            </div>
          </div>
          <span class="hero-card__status">MINT {{ isZh ? '进行中' : '' }}</span>
        </div>

        <div class="hero-card__percent">{{ getSixDecimalPlaces(gettokenInfo.fundingPercent) }}%</div>
        <div class="hero-card__bar">
          <i :style="{ width: Math.min(100, Number(gettokenInfo.fundingPercent) || 0) + '%' }" />
        </div>
        <div class="hero-card__meta">
          <span>{{ isZh ? '当前铸造进度' : _t18('coinIssuance_15') }}</span>
        </div>
      </section>

      <section class="stat-pair">
        <div>
          <span>{{ _t18('trade_11') }}</span>
          <strong>{{ TokenBalance }} {{ gettokenInfo.tokenInfo.symbol || gettokenInfo.tokenInfo.name || '' }}</strong>
        </div>
        <div>
          <span>{{ _t18('trade_12') }}</span>
          <strong>{{ gettokenInfo.holderCount }}</strong>
        </div>
      </section>

      <section class="mint-card">
        <div class="mint-card__top">
          <em>{{ _t18('trade_14') }}</em>
          <div class="mint-card__avail">
            <span>{{ isZh ? '可用' : 'Available' }} {{ BTCBalance }}</span>
            <button type="button" @click="MINTValue = BTCBalance">{{ _t18('trade_16') }}</button>
          </div>
        </div>
        <div class="mint-card__main">
          <el-input v-model="MINTValue" :placeholder="'0.00'" />
          <div class="token-pill">
            <img src="@/assets/imgs/BTC.png" alt="" />
            <span>BTC</span>
          </div>
        </div>
      </section>

      <div class="meta-list">
        <div>
          <span>{{ _t18('trade_17') }}</span>
          <strong>{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</strong>
        </div>
        <div>
          <span>{{ _t18('trade_18') }}</span>
          <strong>1%</strong>
        </div>
      </div>

      <div class="tip-box">
        <img src="@/assets/imgs/payfi/icon-info.png" alt="" />
        <span>{{
          isZh
            ? '铸造前请确认数量，链上操作确认后无法撤回。'
            : 'Please confirm the amount before minting. On-chain actions cannot be reversed.'
        }}</span>
      </div>

      <button type="button" class="mint-cta" @click="BTCMint">
        {{ _t18('trade_19') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
const router = useRouter()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
const myObject = route.query.id || ''
const canisterId = Principal.fromText(myObject)

const { isMobile } = useScreen()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const loading = ref(false)
const MINTValue = ref('')
const TokenBalance = ref(0)
const BTCBalance = ref(0)

const gettokenInfo = ref({
  price: 0,
  fundingPercent: 0,
  holderCount: 0,
  tokenInfo: {
    name: '',
    collateral: '',
    marketcap: '',
    iconUrl: [],
  },
})

const BTCMint = async () => {
  const password = await requestPayPassword()
  if (!password) return
  loading.value = true
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.buyToken({
      tokenCid: canisterId,
      password,
      btcAmount: btcToSatoshi(MINTValue.value),
    })
    if (Result.ok) {
      return ElMessage({ message: _t18('trade_20', { t }), type: 'success' })
    }
    return ElMessage({
      message: formatPasswordResultError(Result.err, t) || t('pwd_17'),
      type: 'warning',
    })
  } catch (error) {
    ElMessage({
      message: formatPasswordResultError(error?.message, t) || error?.message || '买入失败，请重试',
      type: 'warning',
    })
  } finally {
    loading.value = false
  }
}

const getDetails = async () => {
  loading.value = true
  let getBTCCharge = await BTCCharge()
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  let Result2 = await ModelContractActor.getUserTokenBalance({ tokenCid: canisterId, user: [] })
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
  BTCBalance.value = satoshiToBTC(Number(ckbtcbalance.ok))
  gettokenInfo.value = Result[0]
  TokenBalance.value = getSixDecimalPlaces(satoshiToBTC(Number(Result2)))

  if (Result) {
    loading.value = false
  } else {
    ElMessage({ message: Result.err, type: 'warning' })
  }
}

onMounted(() => {
  getDetails()
})
</script>

<style scoped lang="scss">
.mint-page {
  min-height: 100vh;
  background: #fff;
  overflow: auto;
}

.mint-body {
  width: 92%;
  max-width: 1200px;
  margin: 0 auto 30px;
  padding-top: 100px;

  @media (min-width: 768px) {
    width: 75%;
  }
}

.page-header {
  margin-bottom: 20px;
}

.hero-card {
  border-radius: 18px;
  border: 1px solid #eef1f6;
  padding: 16px;
  background: #fff;
  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.06);
}

.hero-card__top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.hero-card__identity {
  display: flex;
  align-items: center;
  gap: 10px;

  img,
  .hero-card__avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }

  p {
    margin: 4px 0 0;
    font-size: 12px;
    color: #8e8e93;
  }
}

.hero-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eef3ff;
  color: #3b5ded;
  font-weight: 700;
}

.hero-card__status {
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 999px;
  background: #eef3ff;
  color: #3b5ded;
  font-size: 12px;
  font-weight: 600;
}

.hero-card__percent {
  font-size: 32px;
  font-weight: 700;
  color: #111;
}

.hero-card__bar {
  margin-top: 10px;
  height: 8px;
  border-radius: 999px;
  background: #eef1f6;
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    background: #3b5ded;
    border-radius: inherit;
  }
}

.hero-card__meta {
  margin-top: 10px;
  font-size: 12px;
  color: #8e8e93;
}

.stat-pair {
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  > div {
    border-radius: 14px;
    background: #f7f8fc;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;

    span {
      font-size: 12px;
      color: #8e8e93;
    }

    strong {
      font-size: 18px;
      color: #111;
    }
  }
}

.mint-card {
  margin-top: 14px;
  border-radius: 16px;
  background: #eef3ff;
  padding: 14px;
}

.mint-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;

  em {
    font-style: normal;
    font-size: 13px;
    color: #8e8e93;
  }
}

.mint-card__avail {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #8e8e93;

  button {
    border: none;
    background: transparent;
    color: #3b5ded;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
  }
}

.mint-card__main {
  display: flex;
  align-items: center;
  gap: 10px;
}

.token-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }
}

.meta-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  > div {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #8e8e93;
  }

  strong {
    color: #111;
    font-weight: 700;
  }
}

.tip-box {
  margin-top: 14px;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px 14px;
  border-radius: 12px;
  background: #eef3ff;
  color: #5b6cff;
  font-size: 12px;
  line-height: 1.5;

  img {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 1px;
    filter: brightness(0) saturate(100%) invert(42%) sepia(78%) saturate(1846%) hue-rotate(214deg) brightness(97%) contrast(92%);
  }
}

.mint-cta {
  margin-top: 16px;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #3b5ded;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;

  .el-input__inner {
    color: #111;
    font-size: 28px;
    font-weight: 700;
  }
}
</style>
