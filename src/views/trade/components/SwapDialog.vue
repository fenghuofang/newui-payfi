<template>
  <div>
    <van-popup v-model:show="show" round :close-on-click-overlay="false">
      <div class="swap-dialog loading-overlay-wrapper">
        <LoadingOverlay :visible="loading" :label="_t18('trade_49')" :caption="_t18('trade_53')" />
        
        <!-- Close Button -->
        <div class="close-btn" @click="close">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>

        <!-- From Section -->
        <div class="swap-section">
          <div class="currency-box primary-box">
            <div class="currency-left">
              <div class="currency-icon">
                <img v-if="froCurrency == 'BTC'" src="@/assets/imgs/BTC.png" alt="" />
                <img v-else :src="gettokenInfo.tokenInfo.iconUrl[0]" alt="" />
              </div>
              <div class="currency-info">
                <span class="currency-name">{{ froCurrency }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
            <div class="currency-right">
              <input 
                v-model="froValue" 
                type="number" 
                :placeholder="_t18('trade_42')" 
                @input="changefroValue"
                class="amount-input"
              />
            </div>
          </div>
          <!-- <div class="balance-text">{{ _t18('trade_44') }}: {{ toBalance }} {{ froCurrency }}</div> -->
        </div>

        <!-- Swap Button -->
        <div class="swap-btn-wrapper">
          <div class="swap-btn" @click="JHAD">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
              <polyline points="19 5 12 12 5 5"></polyline>
            </svg>
          </div>
        </div>

        <!-- To Section -->
        <div class="swap-section">
          <div class="currency-box">
            <div class="currency-left">
              <div class="currency-icon">
                <img v-if="froCurrency !== 'BTC'" src="@/assets/imgs/BTC.png" alt="" />
                <img v-else :src="gettokenInfo.tokenInfo.iconUrl[0]" alt="" />
              </div>
              <div class="currency-info">
                <span class="currency-name">{{ toCurrency }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
            </div>
            <div class="currency-right">
              <input 
                v-model="toValue" 
                type="number" 
                :placeholder="_t18('trade_42')" 
                class="amount-input"
                readonly
              />
            </div>
          </div>
        </div>

        <!-- Info Section -->
        <div class="info-section">
          <div class="info-row">
            <span class="info-label">{{ _t18('trade_44') }}</span>
            <span class="info-value">{{ toBalance }} {{ froCurrency }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ _t18('trade_41') }}</span>
            <span class="info-value">0.5% </span>
          </div>
          <div class="info-row" v-if="tokenInfoName == 'BK2' || tokenInfoName == 'BK2'">
            <span class="info-label">{{ _t18('trade_72') }}</span>
            <span class="info-value">5%</span>
          </div>
          <div class="info-row" v-if="(tokenInfoName == 'BK2' || tokenInfoName == 'BK2')&&hasProfitTaxcaller">
            <span class="info-label">{{ _t18('trade_73') }}</span>
            <span class="info-value">15%</span>
          </div>
        </div>
        
        <!-- Transaction Button -->
        <div class="transaction-btn" @click="tradeConfirmation">
          <span>{{ _t18('header_1') }}</span>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, inject, onMounted, defineEmits, watch } from 'vue'
import { ArrowRightBold } from '@element-plus/icons-vue'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
import { getTemp, getTempHourMinuteSechond } from '@/utils/index'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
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
    return ElMessage({
      message: formatPasswordResultError(Result.err, t) || t('pwd_17'),
      type: 'warning',
    })
  } catch (error) {
    ElMessage({
      message: formatPasswordResultError(error?.message, t) || error?.message || '交易失败，请重试',
      type: 'warning',
    })
  } finally {
    loading.value = false
  }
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
// Dialog Container
.swap-dialog {
  width: 90vw;
  max-width: 420px;
  padding: 50px 24px 28px;
  background-color: #ffffff;
  border-radius: 40px;
  position: relative;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

// Close Button
.close-btn {
  position: absolute;
  top: 8px;
  right: 25px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.3s ease;
  color: #9ca3af;

  &:hover {
    background-color: #f3f4f6;
    color: #1f2937;
  }
}

// Swap Section
.swap-section {
  margin-bottom: 16px;
}

// Currency Box
.currency-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 17px;
  background-color: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  transition: all 0.3s ease;
  gap: 16px;

  &:hover {
    border-color: #d1d5db;
  }

  &.primary-box {
    border-color: #60a5fa;
    border-width: 2px;
  }
}

.currency-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.currency-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f3f4f6;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.currency-info {
  display: flex;
  align-items: center;
  gap: 6px;
}

.currency-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.currency-right {
  flex: 1;
  min-width: 0;
}

.amount-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  text-align: right;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;

  &::placeholder {
    color: #d1d5db;
    font-weight: 400;
  }

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[readonly] {
    color: #6b7280;
  }
}

.balance-text {
  font-size: 13px;
  color: #6b7280;
  margin-top: 8px;
  padding-left: 4px;
}

// Swap Button Wrapper
.swap-btn-wrapper {
  display: flex;
  justify-content: center;
  margin: 20px 0;
  position: relative;
  z-index: 10;
}

.swap-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
  color: #ffffff;

  &:hover {
    transform: rotate(180deg) scale(1.1);
    box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
  }

  &:active {
    transform: rotate(180deg) scale(1);
  }
}

// Info Section
.info-section {
  margin-top: 24px;
  margin-bottom: 24px;
  padding-top: 20px;
  border-top: 1px solid #f3f4f6;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  &:last-child {
    margin-bottom: 0;
  }
}

.info-label {
  font-size: 14px;
  color: #9ca3af;
  font-weight: 400;
}

.info-value {
  font-size: 14px;
  color: #1f2937;
  font-weight: 600;
}

// Transaction Button
.transaction-btn {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);

  span {
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: 0.3px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
}

// Override van-popup styles
:deep(.van-popup) {
  background-color: transparent;
  box-shadow: none;
}

:deep(.van-popup__close-icon) {
  display: none;
}
</style>
