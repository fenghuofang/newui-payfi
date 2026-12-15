<template>
  <div>
    <van-popup
      v-model:show="show"
      round
      :position="isMobile ? 'bottom' : 'center'"
      :close-on-click-overlay="false"
      :style="isMobile ? { maxWidth: '480px', margin: '0 auto' } : { width: '480px', maxWidth: '92vw' }"
    >
      <div class="swap-sheet loading-overlay-wrapper">
        <LoadingOverlay :visible="loading" :label="_t18('trade_49')" :caption="_t18('trade_53')" />

        <button type="button" class="swap-sheet__close" @click="close">
          <img src="@/assets/imgs/payfi/icon-close.png" alt="" />
        </button>
        <div class="swap-sheet__handle" />
        <h3 class="swap-sheet__title">{{ _t18('header_1') }}</h3>

        <div class="swap-card">
          <div class="swap-card__top">
            <em>{{ isZh ? '支付' : _t18('trade_39') }}</em>
            <div class="swap-card__avail">
              <span>{{ _t18('trade_44') }} {{ toBalance }}</span>
              <button type="button" @click="froValue = toBalance; changefroValue()">{{ _t18('trade_16') }}</button>
            </div>
          </div>
          <div class="swap-card__main">
            <input
              v-model="froValue"
              type="number"
              placeholder="0.00"
              @input="changefroValue"
            />
            <div class="token-pill">
              <img v-if="froCurrency == 'BTC'" src="@/assets/imgs/BTC.png" alt="" />
              <img v-else :src="gettokenInfo.tokenInfo.iconUrl[0]" alt="" />
              <span>{{ froCurrency }}</span>
              <img class="token-pill__chevron" src="@/assets/imgs/payfi/icon-chevron-down.png" alt="" />
            </div>
          </div>
        </div>

        <button type="button" class="swap-switch" @click="JHAD">
          <img src="@/assets/imgs/payfi/swap-arrows.svg" alt="" />
        </button>

        <div class="swap-card">
          <div class="swap-card__top">
            <em>{{ isZh ? '预计收到' : _t18('trade_40') }}</em>
          </div>
          <div class="swap-card__main">
            <input v-model="toValue" type="number" placeholder="0.000" readonly />
            <div class="token-pill">
              <img v-if="froCurrency !== 'BTC'" src="@/assets/imgs/BTC.png" alt="" />
              <img v-else :src="gettokenInfo.tokenInfo.iconUrl[0]" alt="" />
              <span>{{ toCurrency }}</span>
              <img class="token-pill__chevron" src="@/assets/imgs/payfi/icon-chevron-down.png" alt="" />
            </div>
          </div>
        </div>

        <div class="swap-meta">
          <div>
            <span>{{ isZh ? '滑点容忍度' : _t18('trade_41') }}</span>
            <strong>1%</strong>
          </div>
          <div>
            <span>{{ isZh ? '网络手续费' : _t18('my_15') }}</span>
            <strong>0.000002 BTC</strong>
          </div>
          <div v-if="tokenInfoName == 'BK2' || tokenInfoName == 'BK2'">
            <span>{{ _t18('trade_72') }}</span>
            <strong>5%</strong>
          </div>
          <div v-if="(tokenInfoName == 'BK2' || tokenInfoName == 'BK2') && hasProfitTaxcaller">
            <span>{{ _t18('trade_73') }}</span>
            <strong>15%</strong>
          </div>
        </div>

        <div class="swap-tip">
          <img class="swap-tip__icon" src="@/assets/imgs/payfi/icon-info.png" alt="" />
          <span>
            {{
              isZh
                ? '价格可能随市场波动，确认前请核对交易信息。'
                : 'Price may fluctuate. Please review trade details before confirming.'
            }}
          </span>
        </div>

        <button type="button" class="swap-cta" @click="tradeConfirmation">
          {{ isZh ? '预览交易' : _t18('header_1') }}
        </button>
      </div>
    </van-popup>
    <TradeStatusDialog
      ref="tradeStatusRef"
      @back="onTradeStatusBack"
      @retry="onTradeStatusRetry"
    />
  </div>
</template>

<script setup>
import { ref, inject, onMounted, defineEmits, watch, computed } from 'vue'
import TradeStatusDialog from '@/components/TradeStatusDialog/index.vue'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
import { getTemp, getTempHourMinuteSechond } from '@/utils/index'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { useScreen } from '@/hooks/useScreen'
const { t, locale } = useI18n()
const { isMobile } = useScreen()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'

import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const router = useRouter()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
// 获取并解析对象
const myObject = route.query.id || ''
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
const gettokenInfo = inject('gettokenInfo')


const show = ref(false)
const froValue = ref('0')
const toValue = ref('0')
const froCurrency = ref('BTC');

const toCurrency = ref(gettokenInfo.value.tokenInfo.name)
const tokenInfoName = ref(gettokenInfo.value.tokenInfo.name)
// 监听 count 的变化
watch(gettokenInfo, (newVal, oldVal) => {
  tokenInfoName.value = newVal.tokenInfo.name
  toCurrency.value = newVal.tokenInfo.name
});
const toBalance = ref(0)
const balanceAddres = ref(0)
const tobalanceAddres = ref(0)
const loading = ref(false)

const hasProfitTaxcaller = ref(false)
//判断当前调用者（caller）是否达到盈利状态，需缴纳盈利税。hasProfitTax
const hasProfitTaxing = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.hasProfitTax()
  if (Result) {
    hasProfitTaxcaller.value = true
  } else {
    hasProfitTaxcaller.value = false
  }
}

const changefroValue = async () => {
  let ModelContractActor = await ModelContract()

  const numericValue = Number(froValue.value)

  if (!isNaN(numericValue) && froCurrency.value != '') {
    if (froCurrency.value == 'BTC') {
      let Result = await ModelContractActor.previewSwapBtcToToken({ tokenCid: canisterId, btcAmount: btcToSatoshi(froValue.value) })
      toValue.value = satoshiToBTC(Number(Result.ok))
    } else {
      let Result = await ModelContractActor.previewSwapTokenToBtc({ tokenCid: canisterId, tokenAmount: btcToSatoshi(froValue.value) })
      toValue.value = satoshiToBTC(Number(Result.ok))
    }
  }
}
//确认交易
const tradeConfirmation = async () => {
  const numericValue = Number(froValue.value)

  if (froCurrency.value == '' || froValue.value == '') {
    return ElMessage({
      message: _t18('trade_42', { t }),
      type: 'warning',
    })
  }
  if (Number(froValue.value )> Number(toBalance.value)) {
    return ElMessage({
      message: _t18('my_23', { t }),
      type: 'warning',
    })
  }
  const password = await requestPayPassword()
  if (!password) return
  loading.value = true

  try {
    let ModelContractActor = await ModelContract()
    const isBtc = froCurrency.value == 'BTC'
    let Result = isBtc
      ? await ModelContractActor.swapBtcToToken({ tokenCid: canisterId, password, btcAmount: btcToSatoshi(froValue.value), minTokensOut: 0 })
      : await ModelContractActor.swapTokenToBtc({ tokenCid: canisterId, password, tokenAmount: btcToSatoshi(froValue.value), minBtcOut: 0 })

    close()
    if (isBtc) emit('setTrade')
    if (Result.ok) {
      return ElMessage({
        message: _t18('trade_43', { t }),
        type: 'success',
      })
    }
    tradeStatusRef.value?.open({
      description: formatPasswordResultError(Result.err, t) || t('pwd_17'),
    })
    return
  } catch (error) {
    close()
    tradeStatusRef.value?.open({
      description:
        formatPasswordResultError(error?.message, t) ||
        error?.message ||
        '交易失败，请重试',
    })
  } finally {
    loading.value = false
  }
}
const tradeStatusRef = ref()
const onTradeStatusBack = () => {
  show.value = true
}
const onTradeStatusRetry = () => {
  show.value = true
  tradeConfirmation()
}
const open = () => {
  show.value = true
}
const emit = defineEmits(["setTrade"]);
const close = () => {
  show.value = false
}
const JHAD = () => {
  toValue.value = 0
  froValue.value = 0
  if (froCurrency.value == 'BTC') {
    froCurrency.value = gettokenInfo.value.tokenInfo.name
    toCurrency.value = 'BTC'
    toBalance.value = tobalanceAddres.value
  } else {
    froCurrency.value = 'BTC'
    toCurrency.value = gettokenInfo.value.tokenInfo.name
    toBalance.value = balanceAddres.value
  }
}
const getUserTokenBalance = async () => {
  loading.value = true
  try {
    const ModelContractActor = await ModelContract()
    const Result = await ModelContractActor.getUserTokenBalance({ tokenCid: canisterId, user: [] })
    tobalanceAddres.value = satoshiToBTC(Number(Result))
    try {
      const getBTCCharge = await BTCCharge()
      const principal = Principal.fromText(useAddressCounter.userPrincipal)
      const ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
      if (ckbtcbalance?.ok !== undefined) {
        balanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok))
      }
    } catch (error) {
      balanceAddres.value = '0'
    }
    toBalance.value = balanceAddres.value
  } catch (error) {
  } finally {
    loading.value = false
  }
}
onMounted(() => {
  getUserTokenBalance()
  hasProfitTaxing()
})
defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
.swap-sheet {
  position: relative;
  background: #fff;
  padding: 8px 16px 28px;
  color: #111;
}

.swap-sheet__close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 3;

  img {
    width: 14px;
    height: 14px;
  }
}

.swap-sheet__handle {
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: #e5e7eb;
  margin: 4px auto 12px;
}

.swap-sheet__title {
  margin: 0 0 16px;
  text-align: center;
  font-size: 17px;
  font-weight: 700;
}

.swap-card {
  border-radius: 16px;
  background: #eef3ff;
  padding: 14px;
}

.swap-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;

  em {
    font-style: normal;
    font-size: 13px;
    color: #8e8e93;
  }
}

.swap-card__avail {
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

.swap-card__main {
  display: flex;
  align-items: center;
  gap: 10px;

  input {
    flex: 1;
    min-width: 0;
    border: none;
    background: transparent;
    font-size: 28px;
    font-weight: 700;
    color: #111;
    outline: none;
  }
}

.token-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px 6px 8px;
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }

  .token-pill__chevron {
    width: 10px;
    height: 10px;
    border-radius: 0;
    opacity: 0.55;
  }
}

.swap-switch {
  width: 40px;
  height: 40px;
  margin: -8px auto;
  border: 4px solid #fff;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 2px 8px rgba(17, 17, 17, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  z-index: 2;
  padding: 0;

  img {
    width: 16px;
    height: 16px;
  }
}

.swap-meta {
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

.swap-tip {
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
}

.swap-tip__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 1px;
  filter: brightness(0) saturate(100%) invert(42%) sepia(78%) saturate(1846%) hue-rotate(214deg) brightness(97%) contrast(92%);
}

.swap-cta {
  margin-top: 16px;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 34px;
  background: #3b5ded;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}

</style>
