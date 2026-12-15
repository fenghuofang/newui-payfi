<template>
  <van-popup
    v-model:show="show"
    round
    :position="isMobile ? 'bottom' : 'center'"
    closeable
    :close-on-click-overlay="true"
    class="manage-popup"
    :style="isMobile ? { maxWidth: '480px', margin: '0 auto', maxHeight: '92vh' } : { width: '480px', maxWidth: '92vw', maxHeight: '90vh' }"
  >
    <div class="sheet loading-overlay-wrapper manage-dialog-body">
      <div class="sheet__handle" />
      <div class="sheet__title">
        {{ type === '3' ? _t18('my_25') : type === '2' ? _t18('my_3') : _t18('my_2') }}
      </div>

      <div v-if="type === '1' || type === '2'" class="sheet-tabs">
        <button type="button" :class="{ active: type === '1' }" @click="type = '1'">
          {{ _t18('my_2') }}
        </button>
        <button type="button" :class="{ active: type === '2' }" @click="type = '2'">
          {{ _t18('my_3') }}
        </button>
      </div>

      <!-- 充值 -->
      <div v-if="type === '1'" class="sheet-body">
        <div class="token-select">
          <img src="@/assets/imgs/BTC.png" alt="" />
          <span>BTC</span>
          <van-icon name="arrow-down" />
        </div>

        <div class="qr-box">
          <QrCode v-if="DepositAddress" :value="DepositAddress" :size="168" />
        </div>

        <div class="info-tip">
          <van-icon name="info-o" />
          <span>{{ _t18('my_12') }}</span>
        </div>

        <div class="addr-box">
          {{ DepositAddress || '—' }}
        </div>

        <button type="button" class="sheet-btn" @click="CopyClick">
          <el-icon><CopyDocument /></el-icon>
          {{ isZh ? '复制地址' : 'Copy Address' }}
        </button>

        <button type="button" class="sheet-link" @click="goToRechargeRecord">
          {{ _t18('my_67') }}
        </button>
      </div>

      <!-- 提现 -->
      <div v-else-if="type === '2'" class="sheet-body">
        <div class="token-select">
          <img src="@/assets/imgs/BTC.png" alt="" />
          <span>BTC</span>
          <van-icon name="arrow-down" />
        </div>

        <div class="amount-card">
          <div class="amount-card__top">
            <em>{{ isZh ? '提现数量' : _t18('my_14') }}</em>
            <div class="amount-card__avail">
              <span>{{ _t18('trade_44') }} {{ formatBalanceDisplay(balanceAddres) }}</span>
              <button type="button" @click="inputValue = balanceAddres">{{ _t18('trade_16') }}</button>
            </div>
          </div>
          <div class="amount-card__main">
            <input type="text" v-model="inputValue" placeholder="0.00" />
            <div class="amount-card__token">
              <img src="@/assets/imgs/BTC.png" alt="" />
              <span>BTC</span>
            </div>
          </div>
        </div>

        <div class="field-label">{{ isZh ? '接收地址' : _t18('my_27') }}</div>
        <div class="field-input">
          <input
            type="text"
            v-model="AddressValue"
            :placeholder="isZh ? '输入 BTC 接收地址' : _t18('my_27')"
          />
          <button type="button" class="field-input__scan" @click="openScanPopup('send')">
            <van-icon name="scan" size="22" />
          </button>
        </div>

        <div class="fee-row">
          <span>{{ _t18('my_15') }}</span>
          <strong>0.000002 BTC</strong>
        </div>

        <button
          type="button"
          class="sheet-btn"
          :class="{ disabled: loading }"
          :disabled="loading"
          @click="convert_ckbtc_to_btc"
        >
          {{ loading ? _t18('trade_49') : isZh ? '下一步' : _t18('fluidity_8') }}
        </button>

        <button type="button" class="sheet-link" @click="goToWithdrawalRecord">
          {{ _t18('my_68') }}
        </button>
      </div>

      <!-- 转账 -->
      <div v-else class="sheet-body">
        <div class="token-select token-select--el">
          <el-select :placeholder="_t18('shineUpon_6')" v-model="valueSelect" @change="changeSelect" class="token-select__el">
            <el-option label="BTC" value="BTC">
              <template #default>
                <div class="flex items-center">
                  <img src="@/assets/imgs/BTC.png" class="w-[24px] h-[24px] mr-8px" alt="" />
                  <span>BTC</span>
                </div>
              </template>
            </el-option>
            <el-option
              v-for="(manaitem, index) in myPositions"
              :label="manaitem.tokenInfoExtended.tokenInfo.name"
              :value="manaitem.tokenInfoExtended.tokenInfo.name"
              :key="index"
            >
              <template #default>
                <div class="flex items-center">
                  <span class="flex items-center">
                    <img
                      v-if="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0] != ''"
                      :src="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0]"
                      alt=""
                      class="w-[24px] h-[24px] mr-[8px] rounded-[50%]"
                    />
                    <div
                      v-else
                      class="flex items-center justify-center rounded-[50%] w-[24px] h-[24px] bg-[#FFA941] mr-[8px] text-12px"
                    >
                      {{ transformFirstChar(manaitem.tokenInfoExtended.tokenInfo.name) }}
                    </div>
                  </span>
                  <span>{{ manaitem.tokenInfoExtended.tokenInfo.name }}</span>
                </div>
              </template>
            </el-option>
          </el-select>
        </div>

        <div class="amount-card">
          <div class="amount-card__top">
            <em>{{ _t18('my_14') }}</em>
            <div class="amount-card__avail">
              <span v-if="valueSelect == 'BTC'">
                {{ _t18('trade_44') }} {{ formatBalanceDisplay(balanceAddres) }}
              </span>
              <span v-else>{{ _t18('trade_44') }} {{ satoshiToBTC(tokenInfobnes) }}</span>
              <button type="button" @click="fillInternalTransferAmountMax">{{ _t18('trade_16') }}</button>
            </div>
          </div>
          <div class="amount-card__main">
            <input type="text" v-model="amount" placeholder="0.00" />
            <div class="amount-card__token">
              <span>{{ valueSelect || '—' }}</span>
            </div>
          </div>
        </div>

        <div class="fee-row" v-if="valueSelect == 'BTC'">
          <span>{{ _t18('my_15') }}</span>
          <strong>0.00000010 BTC</strong>
        </div>

        <div class="field-label">{{ _t18('my_27') }}</div>
        <div class="field-input">
          <input type="text" v-model="toAddress" :placeholder="_t18('my_27')" />
          <button type="button" class="field-input__scan" @click="openScanPopup('transfer')">
            <van-icon name="scan" size="22" />
          </button>
        </div>

        <button
          type="button"
          class="sheet-btn"
          :class="{ disabled: loading }"
          :disabled="loading"
          @click="Internaltransfer"
        >
          {{ loading ? _t18('trade_49') : _t18('fluidity_8') }}
        </button>
      </div>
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
import { ref, onMounted, nextTick, onBeforeUnmount, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import { CopyDocument } from '@element-plus/icons-vue'
import useWeb3 from '@/hooks/useWeb3.js'
import QrCode from '@/components/QrCode/index.vue'
import { useAddressCounterStore } from '@/stores/user.js'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
import { Html5Qrcode } from 'html5-qrcode'
import { useScreen } from '@/hooks/useScreen'

const { isMobile } = useScreen()
const { toClipboard } = useClipboard()
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR } = useWeb3()

const useAddressCounter = useAddressCounterStore()
const router = useRouter()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { postData } from '@/utils/request.js'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
import bk2Icon from '@/assets/imgs/bk2-1.png'

const BK2_CANISTER_ID = 'd4ytx-myaaa-aaaar-qb4zq-cai'
const bk2Canister = Principal.fromText(BK2_CANISTER_ID)

const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const show = ref(false)
const type = ref('1')
const DepositAddress = ref('')
const selectValue = ref('1')
const balanceAddres = ref('0')
const inputValue = ref('0')
const AddressValue = ref('')
const loading = ref(false)
const scanPopupVisible = ref(false)
const scanLoading = ref(false)
/** 扫码结果写入：发送 BTC 地址框 或 内转收款地址框 */
const scanDestination = ref('send')
const scannerContainerId = 'withdraw-address-scanner'
let html5QrcodeScanner = null
let isHandlingScanResult = false

const valueSelect = ref('') //选择的币种
const myPositions = ref([]) //代币列表
const canisterId = ref('') //选择的币种ID
const toAddress = ref('') //接收者地址
const amount = ref('') //数量
const tokenInfobnes = ref('0') //代币余额
const isTransferring = ref(false) //是否正在处理转账

const formatBalanceDisplay = (value) => {
  const text = String(value ?? '0')

  if (!text.includes('.')) {
    return text
  }

  return text.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '').replace(/\.$/, '')
}

/** 内转金额「最大」：与上方余额一致，BTC 用 ckBTC 余额，代币用链上 balance 转展示精度 */
const fillInternalTransferAmountMax = () => {
  if (!valueSelect.value) {
    ElMessage.warning(_t18('shineUpon_6', { t }))
    return
  }
  if (valueSelect.value === 'BTC') {
    amount.value = formatBalanceDisplay(balanceAddres.value)
    return
  }
  const sat = Number(tokenInfobnes.value)
  if (!Number.isFinite(sat) || sat <= 0) {
    amount.value = '0'
    return
  }
  amount.value = formatBalanceDisplay(satoshiToBTC(sat))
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

  if (scanDestination.value === 'transfer') {
    toAddress.value = scannedAddress
  } else {
    AddressValue.value = scannedAddress
  }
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

const openScanPopup = async (dest = 'send') => {
  scanDestination.value = dest === 'transfer' ? 'transfer' : 'send'
  scanPopupVisible.value = true
  await startQrScanner()
}

//下拉选择
const changeSelect = async (e) => {
  // 查询 ID 是否存在
  const positions = Array.isArray(myPositions.value) ? myPositions.value : []
  if (valueSelect.value != 'BTC') {
    const findElementById = positions.find((item) => item?.tokenInfoExtended?.tokenInfo?.name === valueSelect.value)
    if (!findElementById) {
      tokenInfobnes.value = '0'
      canisterId.value = ''
      return
    }
    tokenInfobnes.value = findElementById.balance
    canisterId.value = findElementById.tokenInfoExtended.tokenInfo.canisterId
  }
}
//点击开始内转
const Internaltransfer = async () => {
  // 检查是否正在处理转账，防止重复点击
  if (isTransferring.value) {
    return
  }
  if (!toAddress.value) {
    ElMessage.warning(_t18('my_27', { t }))
    return
  }
  if (!amount.value || Number(amount.value) <= 0) {
    ElMessage.warning(_t18('my_79', { t }))
    return
  }

  const password = await requestPayPassword()
  if (!password) return

  loading.value = true
  isTransferring.value = true

  try {
    let ModelContractActor = await ModelContract()
    const principal = Principal.fromText(toAddress.value)
    let obj = {
      to: principal,
      tokenCid: valueSelect.value == 'BTC' ? [] : [canisterId.value],
      password,
      isBtc: valueSelect.value == 'BTC' ? true : false,
      amount: btcToSatoshi(amount.value),
    }

    let Result = await ModelContractActor.internalTransfer(obj)
    if (Result.ok) {
      ElMessage.success(_t18('my_35', { t }))
      // 转账成功后关闭弹窗并重置表单与余额
      amount.value = ''
      toAddress.value = ''
      valueSelect.value = ''
      canisterId.value = ''
      tokenInfobnes.value = ''
      close()
      // 刷新余额显示
      getcontractActor()
    } else {
      ElMessage({
        message: formatPasswordResultError(Result.err, t) || t('pwd_17'),
        type: 'warning',
      })
    }
  } catch (error) {
    ElMessage({
      message: formatPasswordResultError(error?.message, t) || error?.message || '转账失败，请重试',
      type: 'error',
    })
  } finally {
    loading.value = false
    isTransferring.value = false
  }
}
//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(DepositAddress.value)
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}
const hasBk2Position = (positions = []) => {
  return positions.some((item) => {
    const tokenName = item?.tokenInfoExtended?.tokenInfo?.name || item?.tokenInfoExtended?.tokenInfo?.symbol || ''
    return String(tokenName).toUpperCase() === 'BK2'
  })
}

const buildFallbackBk2 = (balance = '0') => ({
  balance,
  tokenInfoExtended: {
    tokenInfo: {
      name: 'BK2',
      symbol: 'BK2',
      iconUrl: [bk2Icon],
      canisterId: bk2Canister,
    },
  },
})

const ensureBk2Position = async (positions) => {
  const list = (Array.isArray(positions) ? positions : []).filter((item) => item?.tokenInfoExtended?.tokenInfo?.name)
  if (hasBk2Position(list) || !useAddressCounter.userPrincipal) return list
  let balance = '0'
  try {
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getUserTokenBalance({ tokenCid: bk2Canister, user: [] })
    balance = result ?? '0'
  } catch (error) {
    balance = '0'
  }
  return [...list, buildFallbackBk2(balance)]
}

//获取代币余额列表。登录未完成时不覆盖已有列表，避免把 BK2 清掉
const getUserAllTokenBalances = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.getUserAllTokenBalances({ user: [] })
    myPositions.value = await ensureBk2Position(Result)
  } catch (error) {
    myPositions.value = await ensureBk2Position(myPositions.value)
  }
}
const open = (ty) => {
  ty && (type.value = ty)
  show.value = true
  if (String(type.value) === '3') getUserAllTokenBalances()
}

const close = () => {
  show.value = false
  closeScanPopup()
}

const goToRechargeRecord = () => {
  close()
  router.push({ path: '/history', query: { tab: 'recharge' } })
}

const goToWithdrawalRecord = () => {
  close()
  router.push({ path: '/history', query: { tab: 'withdrawal' } })
}
//获取存款地址
const getcontractActor = async () => {
  try {
    let getBTCCharge = await BTCCharge()
    let balance = await getBTCCharge.get_btc_deposit_address([])

    if (useAddressCounter.userPrincipal) {
      const principal = Principal.fromText(useAddressCounter.userPrincipal)
      let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])

      if (ckbtcbalance?.ok) {
        balanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok))
      }
    } else {
      balanceAddres.value = '0'
    }

    if (balance?.ok) {
      DepositAddress.value = balance.ok
    }
  } catch (error) {
    balanceAddres.value = '0'
    DepositAddress.value = ''
  }
}

// 校验 BTC 地址格式，返回 { valid, message }
const validateBtcAddress = (addr) => {
  if (!addr || typeof addr !== 'string') {
    return { valid: false, message: '请填写 BTC 提现地址' }
  }
  const s = addr.trim()
  // 只允许 ASCII 中 BTC 地址会用到的字符，避免从 PDF/网页复制带来的乱码（如 ü、ö、/）
  if (/[^\x20-\x7e]/.test(s) || /[\s{}\[\]\/\\#$%^&*()+=|<>?~`]/.test(s)) {
    return {
      valid: false,
      message: '地址中含有非法字符（如 /、\\、ü、ö 等），多为从 PDF 或网页复制导致，请从钱包中重新复制或手动输入',
    }
  }
  if (s.startsWith('bc1')) {
    // 常见 bc1q 地址约 42 位（bc1q + 32 位），过短多为未复制完整
    if (s.length < 40) {
      return { valid: false, message: `BTC 地址不完整（当前 ${s.length} 位，标准 bc1 地址约 42 位），请完整复制粘贴` }
    }
    const bech32 = /^bc1[023456789acdefghjklmnpqrstuvwxyz]{25,59}$/i
    if (!bech32.test(s)) {
      return { valid: false, message: 'BTC 地址格式不正确，请检查是否完整复制' }
    }
    return { valid: true }
  }
  if (s.startsWith('1') || s.startsWith('3')) {
    if (s.length < 26 || s.length > 35) {
      return { valid: false, message: `BTC 地址长度异常（当前 ${s.length} 位），请完整复制` }
    }
    const base58 = /^[13][a-km-zA-HJ-NP-Z1-9]{25,33}$/
    if (!base58.test(s)) {
      return { valid: false, message: 'BTC 地址格式不正确，请检查是否完整复制' }
    }
    return { valid: true }
  }
  return { valid: false, message: '请使用有效的 BTC 地址（以 bc1、1 或 3 开头）' }
}

const chainErrorText = (err, fallback) => {
  if (typeof err === 'string' && err) return err
  if (err && typeof err.message === 'string' && err.message) return err.message
  if (err && typeof err.Other === 'string' && err.Other) return err.Other
  if (err && typeof err === 'object') {
    const key = Object.keys(err)[0]
    if (key) return key
  }
  return fallback
}

//提现
const convert_ckbtc_to_btc = async () => {
  let btcAddress = ''
  let btcAmount = ''
  let password = ''

  try {
    // 检查是否正在处理，防止重复点击
    if (loading.value) {
      return
    }

    let balance =  balanceAddres.value
    //判断输入的提现余额是否小于代币余额
    if (Number(inputValue.value) > Number(balance)) {
      ElMessage({ message: _t18('my_76', { t }), type: 'warning' })
      return
    }

    btcAddress = (AddressValue.value || '').trim()
    btcAmount = String(inputValue.value || '').trim()

    if (!btcAddress) {
      ElMessage({ message: _t18('my_77', { t }), type: 'warning' })
      return
    }

    if (!btcAmount) {
      ElMessage({ message: _t18('my_78', { t }), type: 'warning' })
      return
    }

    if (!Number.isFinite(Number(btcAmount)) || Number(btcAmount) <= 0) {
      ElMessage({ message: _t18('my_79', { t }), type: 'warning' })
      return
    }

    if (Number(btcAmount) < 0.0005) {
      ElMessage({ message: _t18('my_80', { t }), type: 'warning' })
      return
    }

    const addrResult = validateBtcAddress(btcAddress)
    if (!addrResult.valid) {
      ElMessage({ message: addrResult.message, type: 'warning' })
      return
    }

    const icpAddress = useAddressCounter.userPrincipal || ''
    if (!icpAddress) {
      ElMessage({ message: '请先登录', type: 'warning' })
      return
    }

    password = await requestPayPassword()
    if (!password) return

    try {
      const ModelContractActor = await ModelContract()
      const verifyResult = await ModelContractActor.verifyUserPassword({ password })
      const passed = verifyResult && Object.prototype.hasOwnProperty.call(verifyResult, 'ok')
      if (!passed) {
        const errMsg = formatPasswordResultError(verifyResult?.err, t) || t('pwd_17')
        ElMessage.warning(errMsg)
        return
      }
    } catch (error) {
      ElMessage.warning(error?.message || '交易密码校验失败')
      return
    }

    loading.value = true

    // 先提交提现申请到后端
    await postData('/v1/withdrawals', {
      btc_address: btcAddress,
      icp_address: icpAddress,
      btc_amount: btcAmount,
    })
  } catch (err) {
    let msg = err?.response?.data?.message || err?.message || '提现申请提交失败'
    if (/地址|address|btc|invalid/i.test(String(msg))) {
      msg += '（若为 50 位 bc1 地址，部分环境仅支持 42 位标准地址，可换用 1/3 开头地址或联系客服）'
    }
    ElMessage({ message: msg, type: 'error' })
    loading.value = false
    return
  }

  try {
    let getBTCCharge = await BTCCharge()

    // 与校验、后端保持一致：使用已 trim 的 btcAddress
    let obj = {
      amount: btcToSatoshi(inputValue.value),
      btc_address: btcAddress,
      password,
    }

    let ckbtcbalance = await getBTCCharge.convert_ckbtc_to_btc(obj)

    if (ckbtcbalance.ok) {
      ElMessage({
        message: _t18('my_16', { t }),
        type: 'success',
      })
      // 提现成功后重置表单
      inputValue.value = ''
      AddressValue.value = ''
    } else {
      const errMsg = chainErrorText(ckbtcbalance?.err, _t18('bk_40', { t }))
      const hint = /地址|address|btc/i.test(errMsg)
        ? '（若为 50 位 bc1 地址，部分环境仅支持 42 位标准地址，可换用 1/3 开头地址或联系客服）'
        : ''
      ElMessage({
        message: errMsg + hint,
        type: 'warning',
      })
    }
    getcontractActor()
  } catch (error) {
    ElMessage({
      message: error?.message || _t18('bk_40', { t }),
      type: 'error',
    })
  } finally {
    loading.value = false
  }
}
onMounted(() => {
  getcontractActor()
  getUserAllTokenBalances()
})

watch(
  () => useAddressCounter.userPrincipal,
  (principal) => {
    if (principal) getUserAllTokenBalances()
  }
)

onBeforeUnmount(() => {
  stopQrScanner()
})
defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
.manage-dialog-body {
  max-height: 92vh;
  overflow-y: auto;
  box-sizing: border-box;
}

.sheet {
  background: #fff;
  padding: 8px 16px 28px;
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
  text-align: center;
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 16px;
}

.sheet-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: 14px;
  background: #f2f3f5;
  margin-bottom: 16px;

  button {
    height: 40px;
    border: none;
    border-radius: 12px;
    background: transparent;
    color: #8e8e93;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  button.active {
    background: #fff;
    color: #111;
    box-shadow: 0 2px 8px rgba(17, 17, 17, 0.08);
  }
}

.sheet-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.token-select {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 14px;
  border-radius: 14px;
  background: #f5f7fb;

  img {
    width: 28px;
    height: 28px;
    border-radius: 50%;
  }

  span {
    flex: 1;
    font-size: 15px;
    font-weight: 700;
  }

  :deep(.van-icon) {
    color: #8e8e93;
  }
}

.token-select--el {
  padding-right: 8px;
}

.token-select__el {
  flex: 1;
  width: 100%;
}

.qr-box {
  width: 196px;
  height: 196px;
  margin: 8px auto;
  padding: 14px;
  border-radius: 16px;
  background: #f7f8fa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-tip {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #eef3ff;
  color: #3b59f6;
  font-size: 12px;
  line-height: 1.5;

  :deep(.van-icon) {
    margin-top: 1px;
    flex-shrink: 0;
  }
}

.addr-box {
  padding: 14px;
  border-radius: 12px;
  background: #f5f6f8;
  font-size: 13px;
  line-height: 1.5;
  word-break: break-all;
  color: #333;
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
    color: #3b59f6;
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
  }
}

.amount-card__token {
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

.field-label {
  font-size: 14px;
  font-weight: 700;
  color: #111;
  margin-top: 4px;
}

.field-input {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 52px;
  padding: 0 14px;
  border-radius: 14px;
  background: #f5f6f8;

  input {
    flex: 1;
    min-width: 0;
    border: none;
    background: transparent;
    font-size: 14px;
    color: #111;
    outline: none;
  }
}

.field-input__scan {
  border: none;
  background: transparent;
  color: #111;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  padding: 0;
}

.fee-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #8e8e93;

  strong {
    color: #111;
    font-weight: 700;
  }
}

.sheet-btn {
  margin-top: 8px;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #3b5ded;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
}

.sheet-btn.disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.sheet-link {
  border: none;
  background: transparent;
  color: #3b5ded;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 0 0;
}

:deep(.el-input__wrapper),
:deep(.el-select__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
}

:deep(.el-select__placeholder),
:deep(.el-select__selected-item),
:deep(.el-select__icon) {
  color: #111;
  font-weight: 700;
}

:deep(.el-select__wrapper) {
  width: 100%;
  box-shadow: none !important;
}

input {
  border: none;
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

:deep(#withdraw-address-scanner) {
  width: 100%;
}

:deep(#withdraw-address-scanner video) {
  border-radius: 16px;
}
</style>
