<template>
  <div class="lv-page">
    <VNavBack :title="`${_t18('my_33')} LV`" />

    <main class="lv-content pt-[86px] px-[16px] pb-[24px] max-w-[800px] mx-auto">
      <section class="lv-card">
        <div class="lv-card__label">{{ _t18('bk_63') }}</div>
        <div class="lv-card__value">{{ pendingDisplayAmount }}</div>
        <button
          class="lv-card__btn"
          :disabled="claimLoading || !hasClaimable"
          @click="onClaimLvReward"
        >
          {{ claimLoading ? _t18('bk_35') : _t18('bk_34') }}
        </button>
      </section>

      <h3 class="lv-section-title">{{ _t18('bk_27') }}</h3>
      <div class="lv-records" @scroll.passive="onRecordScroll">
        <div
          v-for="(item, index) in rewardRecords"
          :key="`${item.time}-${index}`"
          class="lv-records__item"
        >
          <div class="lv-records__left">
            <p class="lv-records__title">
              LV
              <span
                class="lv-records__status"
                :class="`is-${item.status}`"
              >
                {{ getRewardStatusLabel(item.status) }}
              </span>
            </p>
            <p class="lv-records__time">{{ item.time }}</p>
          </div>
          <div class="lv-records__amount">+ {{ item.amount }}</div>
        </div>
        <p
          v-if="recordLoading || !recordHasMore"
          class="lv-records__footer"
        >
          {{ recordLoading ? _t18('trade_loading') : _t18('trade_no_more') }}
        </p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useAddressCounterStore } from '@/stores/user.js'
import { _t18 } from '@/utils/public.js'
import VNavBack from '@/components/VNavBack/index.vue'
import { getData, postData } from '@/utils/request.js'
import {
  buildRewardClaimMessage,
  buildRewardClaimRequestPayload,
  normalizeRewardClaimSignature,
  parseRewardClaimNoncePayload,
} from '@/utils/rewardClaimSignature.js'
import { getTemp } from '@/utils/index'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const useAddressCounter = useAddressCounterStore()

const pendingDisplayAmount = ref('0')
const claimLoading = ref(false)
const rewardRecords = ref([])
const recordPageSize = ref(20)
const recordOffset = ref(0)
const recordHasMore = ref(true)
const recordLoading = ref(false)

const CLAIM_REQUEST_CONFIG = {
  skipAuth: true,
}

// 领取提交走链上转账，后端最长可能阻塞约 5 分钟（轮询至 ingress 过期），超时放宽到 90 秒
const CLAIM_SUBMIT_REQUEST_CONFIG = {
  skipAuth: true,
  timeout: 90000,
}

const hasClaimable = computed(() => Number(pendingDisplayAmount.value) > 0)

const formatSatoshiToDisplay = (value) => {
  const raw = Number(value ?? 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'
  const amount = raw / 100000000
  const fixed = amount.toFixed(8)
  return fixed.replace(/\.?0+$/, '') || '0'
}

const normalizeTimestampToMs = (timestamp) => {
  const value = Number(timestamp || 0)
  if (!Number.isFinite(value) || value <= 0) return 0
  if (value > 1e15) return Math.floor(value / 1000000)
  if (value > 1e12) return value
  if (value > 1e9) return value * 1000
  return value
}

const parseRewardTime = (value) => {
  if (!value) return getTemp(Date.now())
  const numeric = Number(value)
  if (Number.isFinite(numeric) && numeric > 0) {
    return getTemp(normalizeTimestampToMs(numeric))
  }
  const timestamp = new Date(value).getTime()
  if (Number.isFinite(timestamp) && timestamp > 0) {
    return getTemp(timestamp)
  }
  return getTemp(Date.now())
}

const getRewardStatusLabel = (status) => {
  if (status === 'pending') return _t18('reward_status_pending')
  if (status === 'failed') return _t18('reward_status_failed')
  if (status === 'success') return _t18('reward_status_success')
  return status || '--'
}

const getWalletForSignature = async () => {
  let wallet = null
  let accounts = []

  if (window.unisat) {
    wallet = window.unisat
    accounts = (await wallet.requestAccounts()) || []
    return { wallet, account: accounts[0] || '' }
  }

  if (window.TokenPocketProvider) {
    wallet = window.TokenPocketProvider
    if (wallet?.bitcoin?.requestAccounts) {
      accounts = (await wallet.bitcoin.requestAccounts()) || []
    }
    return { wallet, account: accounts[0] || '' }
  }

  if (window.okxwallet) {
    wallet = window.okxwallet
    accounts = (await wallet.bitcoin.requestAccounts()) || []
    return { wallet, account: accounts[0] || '' }
  }

  throw new Error(_t18('bk_54', { t }))
}

const signClaimMessageWithWallet = async (message, expectedAddress) => {
  const { wallet, account } = await getWalletForSignature()

  if (account && expectedAddress && account.toLowerCase() !== expectedAddress.toLowerCase()) {
    throw new Error(
      _t18('bk_53', {
        t,
        current: account,
        expected: expectedAddress,
      }),
    )
  }

  if (wallet?.signMessage) {
    return wallet.signMessage(message)
  }

  if (wallet?.bitcoin?.signMessage) {
    return wallet.bitcoin.signMessage(message)
  }

  throw new Error(_t18('bk_52', { t }))
}

const parseClaimResponse = (payload) => {
  const data = payload?.data || payload || {}
  const success = data.success
  return {
    success: typeof success === 'boolean' ? success : true,
    message: data.message ?? data.msg ?? '',
  }
}

const loadLvSummary = async () => {
  try {
    const address = useAddressCounter.userPrincipal
    if (!address) {
      pendingDisplayAmount.value = '0'
      return
    }

    const res = await getData(`/v1/rewards/claims/summary?address=${encodeURIComponent(address)}&rewardType=lv`)
    const data = res?.data || res || {}
    const lvSummary = data?.lv || data?.summary || {}
    pendingDisplayAmount.value = formatSatoshiToDisplay(lvSummary.pendingAmount)
  } catch (error) {
    pendingDisplayAmount.value = '0'
    ElMessage.warning(_t18('bk_42', { t }))
  }
}

const loadLvRewardRecords = async (isLoadMore = false) => {
  try {
    if (recordLoading.value) return
    recordLoading.value = true

    if (!isLoadMore) {
      recordOffset.value = 0
      recordHasMore.value = true
    }

    const address = useAddressCounter.userPrincipal
    if (!address) {
      rewardRecords.value = []
      recordHasMore.value = false
      return
    }

    const page = Math.floor(recordOffset.value / recordPageSize.value) + 1
    const params = new URLSearchParams({
      address,
      rewardType: 'lv',
      page: String(page),
      pageSize: String(recordPageSize.value),
    })

    const res = await getData(`/v1/rewards/user?${params.toString()}`)
    const data = res?.data || res || {}
    const records = data.records || []
    const total = Number(data.total ?? 0)

    const mapped = records.map((item) => ({
      status: item.status || 'success',
      time: parseRewardTime(item.createdAt || item.updatedAt || item.createTime || item.time),
      amount: formatSatoshiToDisplay(item.amount),
    }))

    if (isLoadMore) {
      rewardRecords.value = [...rewardRecords.value, ...mapped]
    } else {
      rewardRecords.value = mapped
    }

    recordOffset.value += mapped.length
    recordHasMore.value = total > 0 ? recordOffset.value < total : mapped.length >= recordPageSize.value
  } catch (error) {
    rewardRecords.value = []
    recordHasMore.value = false
  } finally {
    recordLoading.value = false
  }
}

const onClaimLvReward = async () => {
  if (!hasClaimable.value || claimLoading.value) return

  try {
    const address = useAddressCounter.userBTCAddress
    if (!address) {
      ElMessage.warning(_t18('bk_47', { t }))
      return
    }

    claimLoading.value = true

    const nonceRes = await postData('/v1/rewards/claims/nonce', { address }, CLAIM_REQUEST_CONFIG)
    const noncePayload = parseRewardClaimNoncePayload(nonceRes)
    const nonce = noncePayload.nonce
    if (!nonce) {
      throw new Error(_t18('bk_48', { t }))
    }

    const signMessage = noncePayload.message || buildRewardClaimMessage(nonce)
    const walletSignature = await signClaimMessageWithWallet(signMessage, address)
    const signature = normalizeRewardClaimSignature(walletSignature)
    if (!signature) {
      throw new Error(_t18('bk_49', { t }))
    }

    const claimReq = buildRewardClaimRequestPayload({
      address,
      signature,
      rewardType: 'lv',
      icpAddress: useAddressCounter.userPrincipal,
    })

    const claimRes = await postData('/v1/rewards/claims', claimReq, CLAIM_SUBMIT_REQUEST_CONFIG)
    const claimResult = parseClaimResponse(claimRes)
    if (!claimResult.success) {
      throw new Error(claimResult.message || _t18('bk_40', { t }))
    }

    ElMessage.success(_t18('bk_50', { t }))
    await loadLvSummary()
    await loadLvRewardRecords(false)
  } catch (error) {
    ElMessage.warning(error?.message || _t18('bk_40', { t }))
  } finally {
    claimLoading.value = false
  }
}

const onRecordScroll = (event) => {
  const el = event.target
  if (!el || recordLoading.value || !recordHasMore.value) return
  const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10
  if (nearBottom) {
    loadLvRewardRecords(true)
  }
}

onMounted(() => {
  loadLvSummary()
  loadLvRewardRecords(false)
})
</script>

<style scoped lang="scss">
.lv-page {
  min-height: 100vh;
  background-color: #f5f5f7;
  background-image: url('@/assets/imgs/bkbg.png');
  background-size: cover;
  background-position: center;
  padding-bottom: 40px;
}

.lv-section-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin: 24px 0 12px;
}

.lv-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lv-card__label {
  font-size: 12px;
  color: #64748b;
}

.lv-card__value {
  font-size: 30px;
  line-height: 1;
  font-weight: 700;
  color: #0f172a;
}

.lv-card__btn {
  width: fit-content;
  border: none;
  border-radius: 10px;
  padding: 10px 20px;
  font-size: 14px;
  color: #fff;
  background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
}

.lv-card__btn:disabled {
  opacity: 0.6;
}

.lv-records {
  max-height: 380px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.lv-records__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 14px 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.lv-records__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #111827;
  font-weight: 600;
}

.lv-records__status {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
}

.lv-records__status.is-pending {
  color: #d97706;
  background: #ffedd5;
}

.lv-records__status.is-success {
  color: #15803d;
  background: #dcfce7;
}

.lv-records__status.is-failed {
  color: #b91c1c;
  background: #fee2e2;
}

.lv-records__time {
  margin-top: 4px;
  font-size: 12px;
  color: #64748b;
}

.lv-records__amount {
  font-size: 15px;
  font-weight: 700;
  color: #ea580c;
}

.lv-records__footer {
  text-align: center;
  font-size: 12px;
  color: #64748b;
  padding: 8px 0;
}
</style>
