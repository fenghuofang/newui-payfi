<template>
  <van-popup
    v-model:show="show"
    round
    :position="isMobile ? 'bottom' : 'center'"
    closeable
    :close-on-click-overlay="false"
    :style="isMobile ? { maxWidth: '480px', margin: '0 auto', maxHeight: '92vh' } : { width: '480px', maxWidth: '92vw', maxHeight: '90vh' }"
  >
    <div class="sheet move-dialog-body">
      <div class="sheet__handle" />
      <h3 class="sheet__title">{{ _t18('my_43') }}</h3>

      <label class="field-label">{{ _t18('my_89') }}</label>
      <div class="select-card">
        <el-select v-model="destination" class="w-full" @change="onDestinationChange">
          <el-option :label="_t18('my_90')" value="island" />
          <el-option :label="_t18('my_95')" value="gamefi" />
          <el-option :label="_t18('my_91')" value="other" />
        </el-select>
      </div>

      <div class="select-card">
        <img
          v-if="selectedToken?.icon"
          :src="selectedToken.icon"
          class="select-card__icon"
          alt=""
        />
        <el-select :placeholder="_t18('shineUpon_6')" v-model="valueSelect" class="w-full" @change="onTokenChange">
          <el-option
            v-for="token in tokenList"
            :key="token.value"
            :label="token.name"
            :value="token.value"
          >
            <div class="flex items-center">
              <img :src="token.icon" class="w-[24px] h-[24px] rounded-[50%] mr-8px" alt="" />
              <span>{{ token.name }}</span>
            </div>
          </el-option>
        </el-select>
      </div>

      <div class="swap-icon">
        <img src="@/assets/imgs/payfi/swap-arrows.svg" alt="" />
      </div>

      <div class="amount-card">
        <div class="amount-card__top">
          <em>{{ _t18('my_14') }}</em>
          <div class="amount-card__avail">
            <span>{{ _t18('trade_44') }}: {{ balanceDisplay }}</span>
            <button v-if="destination !== 'other'" type="button" @click="fillAmountMax">
              {{ _t18('trade_16') }}
            </button>
          </div>
        </div>
        <div class="amount-card__main">
          <input
            type="text"
            v-model="amount"
            :readonly="destination === 'other'"
            placeholder="0.00"
            :class="{ 'is-readonly': destination === 'other' }"
          />
          <div class="amount-card__token">{{ valueSelect || '—' }}</div>
        </div>
      </div>

      <p class="note">{{ destinationNote }}</p>

      <div v-if="false" class="hidden-scan">
        <input type="text" v-model="toAddress" :placeholder="_t18('my_27')" />
        <button type="button" @click="openScanPopup"><van-icon name="scan" size="22" /></button>
      </div>

      <button
        type="button"
        class="sheet-btn"
        :class="{ disabled: loading }"
        :disabled="loading"
        @click="onConfirm"
      >
        {{ loading ? _t18('trade_49') : _t18('fluidity_8') }}
      </button>
    </div>
  </van-popup>
  <van-popup
    v-model:show="scanPopupVisible"
    round
    closeable
    :close-on-click-overlay="true"
    :style="{ width: '90%', maxWidth: '420px', padding: '24px 20px 20px' }"
    @closed="closeScanPopup"
  >
    <div class="scan-popup-body">
      <div class="scan-popup-title">扫描收款地址二维码</div>
      <div class="scan-popup-desc">请将二维码放入取景框内，识别成功后会自动回填到输入框。</div>
      <div v-if="scanLoading" class="scan-loading">正在启动摄像头...</div>
      <div :id="scannerContainerId" class="scan-reader"></div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed, nextTick, onBeforeUnmount } from 'vue'
import { ElMessage } from 'element-plus'
import { Html5Qrcode } from 'html5-qrcode'
import { useI18n } from 'vue-i18n'
import { Principal } from '@dfinity/principal'
import { formatNumber } from '@/utils/index.js'
import useWeb3 from '@/hooks/useWeb3.js'
import { useAddressCounterStore } from '@/stores/user.js'
import { requestPayPassword } from '@/utils/payPassword.js'
import { useScreen } from '@/hooks/useScreen'
import btcIcon from '@/assets/imgs/BTC.png'
import defaultBk2Icon from '@/assets/imgs/bk2-1.png'

const { isMobile } = useScreen()

const CKBTC_LEDGER_ID = 'mxzaz-hqaaa-aaaar-qaada-cai'
const BK2_CANISTER_ID = 'd4ytx-myaaa-aaaar-qb4zq-cai'
const CKBTC_FEE_SATS = 10n
const OTHER_FIXED_AMOUNT = '0.02'

const emit = defineEmits(['success'])
const { ModelContract, btcToSatoshi, satoshiToBTC } = useWeb3()
const useAddressCounter = useAddressCounterStore()

const props = defineProps({
  btcBalance: {
    type: [String, Number],
    default: '0',
  },
  bk2Balance: {
    type: [String, Number],
    default: '0',
  },
  bk2Icon: {
    type: String,
    default: '',
  },
})

const { t } = useI18n()
const _t18 = (name) => t(name)

const show = ref(false)
const destination = ref('island')
const valueSelect = ref('')
const amount = ref('')
const otherFixedAmount = ref(OTHER_FIXED_AMOUNT)
const toAddress = ref('')
const loading = ref(false)
const scanPopupVisible = ref(false)
const scanLoading = ref(false)
const scannerContainerId = 'move-address-scanner'
let html5QrcodeScanner = null
let isHandlingScanResult = false

const tokenList = computed(() => {
  const btcToken = {
    value: 'BTC',
    name: 'BTC',
    icon: btcIcon,
    balance: props.btcBalance,
  }
  const bk2Token = {
    value: 'BK2',
    name: 'BK2',
    icon: props.bk2Icon || defaultBk2Icon,
    balance: props.bk2Balance,
  }
  // GameFi 链游暂时只支持 BK2；米多多只支持 BTC
  if (destination.value === 'gamefi') {
    return [bk2Token]
  }
  if (destination.value === 'other') {
    return [btcToken]
  }
  return [btcToken, bk2Token]
})

const destinationNote = computed(() => {
  if (destination.value === 'other') return _t18('my_92')
  if (destination.value === 'gamefi') return _t18('my_96')
  return _t18('my_86')
})

const selectedToken = computed(() => tokenList.value.find((item) => item.value === valueSelect.value) || null)

const balanceDisplay = computed(() => {
  if (!selectedToken.value) {
    return '0.00000000'
  }
  return formatNumber(selectedToken.value.balance)
})

const formatOtherFixedAmount = (sats) => {
  try {
    const text = String(satoshiToBTC(sats ?? 0) ?? '')
    return text || OTHER_FIXED_AMOUNT
  } catch (error) {
    return OTHER_FIXED_AMOUNT
  }
}

const syncOtherFixedAmount = async () => {
  try {
    const ModelContractActor = await ModelContract()
    const config = await ModelContractActor.getBk2OtherTransferConfig()
    otherFixedAmount.value = formatOtherFixedAmount(config?.fixedBtcAmount)
  } catch (error) {
    otherFixedAmount.value = OTHER_FIXED_AMOUNT
  }
  if (destination.value === 'other') {
    amount.value = otherFixedAmount.value
  }
}

const resetForm = () => {
  destination.value = 'island'
  valueSelect.value = ''
  amount.value = ''
  otherFixedAmount.value = OTHER_FIXED_AMOUNT
  toAddress.value = ''
}

const onDestinationChange = async () => {
  if (destination.value === 'other') {
    valueSelect.value = 'BTC'
    amount.value = otherFixedAmount.value
    await syncOtherFixedAmount()
    return
  }
  if (destination.value === 'gamefi') {
    valueSelect.value = 'BK2'
    amount.value = ''
    return
  }
  amount.value = ''
}

const onTokenChange = () => {
  amount.value = destination.value === 'other' ? otherFixedAmount.value : ''
}

const fillAmountMax = () => {
  if (destination.value === 'other') {
    amount.value = otherFixedAmount.value
    return
  }
  if (!selectedToken.value) {
    amount.value = '0'
    return
  }
  amount.value = String(selectedToken.value.balance ?? '0')
}

const extractScannedAddress = (decodedText) => {
  const rawText = String(decodedText || '').trim()
  if (!rawText) return ''

  const normalizedText = rawText.replace(/\s+/g, '')

  if (/^bitcoin:/i.test(normalizedText)) {
    const withoutScheme = normalizedText.replace(/^bitcoin:/i, '')
    return withoutScheme.split('?')[0] || ''
  }

  return normalizedText
}

const stopQrScanner = async () => {
  if (!html5QrcodeScanner) {
    return
  }

  try {
    const scannerState = html5QrcodeScanner.getState?.()
    if (scannerState === 2) {
      await html5QrcodeScanner.stop()
    }
  } catch (error) {
  }

  try {
    await html5QrcodeScanner.clear()
  } catch (error) {
  }

  html5QrcodeScanner = null
  isHandlingScanResult = false
}

const closeScanPopup = async () => {
  scanPopupVisible.value = false
  scanLoading.value = false
  await stopQrScanner()
}

const handleScanSuccess = async (decodedText) => {
  if (isHandlingScanResult) {
    return
  }

  isHandlingScanResult = true
  const scannedAddress = extractScannedAddress(decodedText)

  if (!scannedAddress) {
    isHandlingScanResult = false
    ElMessage.warning('未识别到有效地址，请重试')
    return
  }

  toAddress.value = scannedAddress
  ElMessage.success('扫码成功，地址已自动填入')
  await closeScanPopup()
}

const startQrScanner = async () => {
  scanLoading.value = true
  isHandlingScanResult = false

  try {
    await nextTick()
    await stopQrScanner()

    html5QrcodeScanner = new Html5Qrcode(scannerContainerId)

    const config = {
      fps: 10,
      qrbox: { width: 220, height: 220 },
      aspectRatio: 1,
    }

    try {
      await html5QrcodeScanner.start({ facingMode: 'environment' }, config, handleScanSuccess)
    } catch (startError) {
      const cameras = await Html5Qrcode.getCameras()
      if (!cameras.length) {
        throw new Error('未检测到可用摄像头')
      }

      await html5QrcodeScanner.start(cameras[0].id, config, handleScanSuccess)
    }
  } catch (error) {
    ElMessage.error(error?.message || '无法启动摄像头，请检查浏览器权限')
    await closeScanPopup()
  } finally {
    scanLoading.value = false
  }
}

const openScanPopup = async () => {
  scanPopupVisible.value = true
  await startQrScanner()
}

const onConfirm = async () => {
  if (loading.value) {
    return
  }

  if (!useAddressCounter.userPrincipal) {
    ElMessage.warning(_t18('header_10'))
    return
  }

  if (!valueSelect.value || !selectedToken.value) {
    ElMessage.warning(_t18('shineUpon_6'))
    return
  }

  const isOther = destination.value === 'other'
  const isGamefi = destination.value === 'gamefi'
  if (isOther) {
    valueSelect.value = 'BTC'
    amount.value = otherFixedAmount.value
  }
  if (isGamefi) {
    valueSelect.value = 'BK2'
  }

  const amountText = String(amount.value || '').trim()
  const amountNum = Number(amountText)
  if (!amountText || !Number.isFinite(amountNum) || amountNum <= 0) {
    ElMessage.warning(_t18('my_79'))
    return
  }

  let amountSats
  let balanceSats
  try {
    amountSats = btcToSatoshi(amountText)
    balanceSats = btcToSatoshi(selectedToken.value.balance ?? '0')
  } catch (error) {
    ElMessage.warning(_t18('my_79'))
    return
  }

  if (amountSats <= 0n) {
    ElMessage.warning(_t18('my_79'))
    return
  }

  if (amountSats > balanceSats) {
    ElMessage.warning(_t18('my_76'))
    return
  }

  const isBtc = valueSelect.value === 'BTC'
  if (isBtc && amountSats <= CKBTC_FEE_SATS) {
    ElMessage.warning(_t18('my_88'))
    return
  }

  if (isOther && !isBtc) {
    valueSelect.value = 'BTC'
    ElMessage.warning(_t18('my_94'))
    return
  }

  if (isGamefi && valueSelect.value !== 'BK2') {
    valueSelect.value = 'BK2'
    ElMessage.warning(_t18('my_98'))
    return
  }

  loading.value = true
  try {
    const ModelContractActor = await ModelContract()
    const password = await requestPayPassword()
    if (!password) return

    let Result
    if (isOther) {
      // 「米多多」：链上固定金额拆分 2%/3%/45%/50%，不再走 BtcMarket 指定地址直转
      Result = await ModelContractActor.transferBk2Other({ password })
    } else if (isGamefi) {
      // GameFi 链游：划入 BtcMarket 指定地址，暂时只支持 BK2
      const designatedMarket = await ModelContractActor.getBk2DesignatedAddressBtcMarket()
      if (!Array.isArray(designatedMarket) || designatedMarket.length === 0) {
        ElMessage.warning(_t18('my_97'))
        return
      }

      const tokenCid = Principal.fromText(BK2_CANISTER_ID)
      const userPrincipal = Principal.fromText(useAddressCounter.userPrincipal)
      Result = await ModelContractActor.transferBk2DesignatedAddressBtcMarket({
        tokenCid,
        amount: amountSats,
        address: userPrincipal,
        direction: { In: null },
        password,
      })
    } else {
      const designatedA = await ModelContractActor.getBk2DesignatedAddressA()
      if (!Array.isArray(designatedA) || designatedA.length === 0) {
        ElMessage.warning(_t18('my_87'))
        return
      }

      const tokenCid = Principal.fromText(isBtc ? CKBTC_LEDGER_ID : BK2_CANISTER_ID)
      const userPrincipal = Principal.fromText(useAddressCounter.userPrincipal)
      Result = await ModelContractActor.transferBk2DesignatedAddressA({
        tokenCid,
        amount: amountSats,
        address: userPrincipal,
        direction: { In: null },
        password,
      })
    }

    if (Result?.ok) {
      ElMessage.success(_t18('my_35'))
      amount.value = ''
      valueSelect.value = ''
      close()
      emit('success')
    } else {
      const errMsg = typeof Result?.err === 'string' ? Result.err : Object.keys(Result?.err || {})[0] || _t18('my_85')
      ElMessage.warning(errMsg)
    }
  } catch (error) {
    ElMessage.error(error?.message || _t18('my_85'))
  } finally {
    loading.value = false
  }
}

const open = async (tokenValue = '') => {
  resetForm()
  if (tokenValue === 'BTC' || tokenValue === 'BK2') {
    valueSelect.value = tokenValue
  }
  show.value = true
  await syncOtherFixedAmount()
}

const close = () => {
  show.value = false
  closeScanPopup()
}

onBeforeUnmount(() => {
  stopQrScanner()
})

defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
.sheet {
  background: #fff;
  padding: 8px 16px 24px;
  color: #111;
}

.sheet__handle {
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: #e5e7eb;
  margin: 4px auto 12px;
}

.sheet__title {
  margin: 0 0 16px;
  text-align: center;
  font-size: 17px;
  font-weight: 700;
}

.move-dialog-body {
  max-height: 90vh;
  overflow-y: auto;
  box-sizing: border-box;
}

.field-label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #8e8e93;
}

.select-card {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 52px;
  padding: 0 12px;
  margin-bottom: 10px;
  border-radius: 14px;
  background: #f4f6fb;
}

.select-card__icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
}

.swap-icon {
  width: 36px;
  height: 36px;
  margin: 4px auto 12px;
  border-radius: 50%;
  background: #fff;
  border: 3px solid #f4f6fb;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 16px;
    height: 16px;
  }
}

.amount-card {
  border-radius: 16px;
  background: #eef3ff;
  padding: 14px;
}

.amount-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;

  em {
    font-style: normal;
    font-size: 13px;
    color: #8e8e93;
  }
}

.amount-card__avail {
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

.amount-card__main {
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

    &.is-readonly {
      cursor: not-allowed;
    }
  }
}

.amount-card__token {
  padding: 6px 10px;
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  font-weight: 700;
}

.note {
  margin: 12px 0 0;
  font-size: 12px;
  color: #8e8e93;
  line-height: 1.5;
}

.hidden-scan {
  display: none;
}

.sheet-btn {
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

.sheet-btn.disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

:deep(.el-select__wrapper) {
  width: 100%;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  padding: 0;
}

:deep(.el-select__selected-item),
:deep(.el-select__placeholder),
:deep(.el-select__icon) {
  color: #111;
  font-weight: 700;
}

.scan-popup-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.scan-popup-title {
  font-size: 18px;
  font-weight: 700;
  color: #111;
  text-align: center;
}

.scan-popup-desc {
  font-size: 13px;
  line-height: 20px;
  color: #6b7280;
  text-align: center;
}

.scan-loading {
  font-size: 13px;
  color: #3b5ded;
  text-align: center;
}

.scan-reader {
  width: 100%;
  min-height: 280px;
  overflow: hidden;
  border-radius: 16px;
  background: #f8fafc;
}

:deep(#move-address-scanner) {
  width: 100%;
}

:deep(#move-address-scanner video) {
  border-radius: 16px;
}
</style>
