<template>
  <div v-if="show" class="recharge-dialog-overlay">
    <div class="recharge-dialog-content">
      <div class="recharge-dialog-header">
        <h3>{{ tokenInfo.name }} {{ _t18('my_64') }}</h3>
        <h6 class="text-16px c-#000 font-bold bk2-data-title" v-if="tokenInfo.name == 'BK2'" @click="goBkData">{{ _t18('bk_1') }}</h6>
        <button class="recharge-dialog-close" @click="close">&times;</button>
      </div>
      <div
        ref="listBodyRef"
        class="recharge-dialog-body"
        @scroll.passive="handleScroll"
      >
        <div v-if="loading && transactions.length === 0" class="loading-state">
          <p>{{ _t18('my_55') }}</p>
        </div>
        <div v-else-if="transactions.length === 0" class="empty-state">
          <img src="@/assets/imgs/payfi/empty-record.png" alt="" class="empty-state__img" />
          <p>{{ _t18('my_56') }}</p>
        </div>
        <template v-else>
          <div class="transaction-list">
            <div
              class="transaction-item"
              v-for="(tx, index) in transactions"
              :key="tx.id || `${tx.txTimestamp}-${tx.amount}-${index}`"
            >
            <div class="transaction-row">
              <div class="transaction-left">
                <span :class="getTxTypeClass(tx)">
                  {{ getTxTypeLabel(tx) }}
                </span>
                <span
                  v-if="getTxKind(tx) === 'transfer' && getCounterpartyAddress(tx)"
                  class="transaction-addr flex items-center"
                >
                  {{ formatAddress(getCounterpartyAddress(tx)) }}
                  <el-icon
                    @click="copyAddress(getCounterpartyAddress(tx))"
                    class="cursor-pointer text-[#7D41FF] ml-4px shrink-0"
                    size="14px"
                  >
                    <CopyDocument />
                  </el-icon>
                </span>
              </div>
              <span class="transaction-amount" :class="getTxAmountClass(tx)">
                {{ getTxAmountPrefix(tx) }}{{ formatTokenAmount(tx.amount) }} {{ tokenInfo.symbol }}
              </span>
            </div>
            <div class="transaction-detail" v-if="getTxKind(tx) !== 'bridge'">
              <span class="detail-btc" v-if="tx.btc_amount">{{ isSendTx(tx) ? '-' : '+' }}{{ FROMATNUMBER(satoshiToBTC(tx.btc_amount)) }} BTC</span>
              <span class="detail-usdt" v-if="tx.usdt_value">${{ tx.usdt_value }}</span>
            </div>
            <div class="transaction-bottom">
              <span class="transaction-time">{{ tx.displayTime }}</span>
            </div>
            </div>
          </div>
          <div class="transaction-footer">
            <span v-if="loadingMore">{{ _t18('trade_loading') }}</span>
            <span v-else-if="hasMore">上拉加载更多</span>
            <span v-else>{{ _t18('trade_no_more') }}</span>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { bkbtcApi } from '@/utils/bkbtcApi.js'
import { useAddressCounterStore } from '@/stores/user.js'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR, formatStringWithPlaceholder, getCkBTCBalance } = useWeb3();

const { toClipboard } = useClipboard()
const { t } = useI18n()
const router = useRouter()
const useAddressCounter = useAddressCounterStore()

const show = ref(false)
const loading = ref(false)
const loadingMore = ref(false)
const transactions = ref([])
const tokenInfo = ref({ name: '', symbol: '', canisterId: '' })
const listBodyRef = ref(null)
const listOffset = ref(0)
const total = ref(0)
const hasMore = ref(true)
const PAGE_SIZE = 10
const userPrincipal = computed(() => useAddressCounter.userPrincipal || '')

// 精度处理：BK2 8位精度 → 像比特币一样保留 8 位小数
const formatTokenAmount = (rawAmount) => {
  if (!rawAmount) return '0.00000000' // 空值返回 8 位小数
  
  const decimals = 8
  const divisor = Math.pow(10, decimals)
  const realNum = Number(rawAmount) / divisor

  // 保留 8 位小数（和比特币格式完全相同）
  return realNum.toFixed(8)
}

const open = (token) => {
  tokenInfo.value = {
    name: token.name || '',
    symbol: token.symbol || '',
    canisterId: token.canisterId || ''
  }
  transactions.value = []
  listOffset.value = 0
  total.value = 0
  hasMore.value = true
  show.value = true
  getTransactionRecords(true)
}

const close = () => {
  show.value = false
  transactions.value = []
  listOffset.value = 0
  total.value = 0
  hasMore.value = true
}

const goBkData = () => {
  close()
  router.push({
    path: '/bkData',
    query: { id: 'd4ytx-myaaa-aaaar-qb4zq-cai' },
  })
}

const formatTxTime = (txTimestamp) => {
  if (!txTimestamp) return '-'
  const date = new Date(txTimestamp)
  if (Number.isNaN(date.getTime())) return txTimestamp
  return date.toLocaleString('zh-CN', {
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

const formatAddress = (address) => {
  if (!address) return '-'
  if (address.length <= 12) return address
  return `${address.slice(0, 5)}...${address.slice(-8)}`
}

const isSendTx = (tx) => (tx?.fromSub || '').trim() === userPrincipal.value.trim()
const isReceiveTx = (tx) => (tx?.toSub || '').trim() === userPrincipal.value.trim()
const getTxKind = (tx) => tx?.kind || tx?.tx_type || ''
const getCounterpartyAddress = (tx) => (isSendTx(tx) ? tx?.toSub : tx?.fromSub)

const copyAddress = async (address) => {
  if (!address) return
  try {
    await toClipboard(address)
    ElMessage.success(_t18('my_57', { t }))
  } catch (error) {
    ElMessage.warning(_t18('my_58', { t }))
  }
}

const getTxTypeClass = (tx) => {
  const txKind = getTxKind(tx)
  if (txKind === 'transfer') {
    if (isSendTx(tx)) return 'type-sell'
    if (isReceiveTx(tx)) return 'type-buy'
    return 'type-default'
  }
  if (txKind === 'buy') return 'type-buy'
  if (txKind === 'sell') return 'type-sell'
  if (txKind === 'bridge') return 'type-bridge'
  return 'type-default'
}

const getTxTypeLabel = (tx) => {
  const txKind = getTxKind(tx)
  if (txKind === 'transfer') {
    if (isSendTx(tx)) return _t18('my_41')
    if (isReceiveTx(tx)) return _t18('my_42')
    return txKind
  }
  if (txKind === 'buy') return _t18('my_65')
  if (txKind === 'sell') return _t18('my_66')
  if (txKind === 'bridge') return _t18('my_63')
  return txKind
}

const getTxAmountClass = (tx) => {
  const txKind = getTxKind(tx)
  if (txKind === 'transfer') {
    if (isSendTx(tx)) return 'negative'
    if (isReceiveTx(tx)) return 'positive'
    return ''
  }
  if (txKind === 'buy') return 'positive'
  if (txKind === 'sell') return 'negative'
  if (txKind === 'bridge') return 'bridge'
  return ''
}

const getTxAmountPrefix = (tx) => {
  const txKind = getTxKind(tx)
  if (txKind === 'transfer') {
    if (isSendTx(tx)) return '-'
    if (isReceiveTx(tx)) return '+'
    return ''
  }
  if (txKind === 'buy') return '+'
  if (txKind === 'sell') return '-'
  return '+'
}

const normalizeTransactionItem = (item) => ({
  ...item,
  displayTime: formatTxTime(item.txTimestamp || item.tx_time),
})

const getTransactionRecords = async (reset = false) => {
  if (!tokenInfo.value.canisterId) {
    transactions.value = []
    return
  }
  if (loading.value || loadingMore.value) return

  if (reset) {
    loading.value = true
    transactions.value = []
    listOffset.value = 0
    total.value = 0
    hasMore.value = true
    if (listBodyRef.value) {
      listBodyRef.value.scrollTop = 0
    }
  } else {
    if (!hasMore.value) return
    loadingMore.value = true
  }

  try {
    const params = {
      tokenId: tokenInfo.value.canisterId,
      kind: 'transfer',
      addr: useAddressCounter.userPrincipal,
      limit: PAGE_SIZE,
      offset: listOffset.value,
    }

    const result = await bkbtcApi.getICPTransactionRecords(params)
    const data = result?.data || result || {}
    const items = Array.isArray(data.items) ? data.items : []
    const nextList = items.map(normalizeTransactionItem)

    transactions.value = reset
      ? nextList
      : [...transactions.value, ...nextList]
    listOffset.value = Number(data.offset ?? listOffset.value) + items.length

    if (data.total != null && Number.isFinite(Number(data.total))) {
      total.value = Number(data.total)
      hasMore.value = transactions.value.length < total.value
    } else {
      hasMore.value = items.length >= PAGE_SIZE
    }

    if (!Array.isArray(data.items) && reset) {
      ElMessage.warning(_t18('my_61', { t }))
    }
  } catch (error) {
    if (reset) {
      transactions.value = []
      listOffset.value = 0
      total.value = 0
      hasMore.value = false
      ElMessage.error(_t18('my_62', { t }))
    }
  } finally {
    loading.value = false
    loadingMore.value = false
  }
}

const loadMoreTransactions = () => {
  if (!hasMore.value || loading.value || loadingMore.value) return
  getTransactionRecords(false)
}

const handleScroll = (event) => {
  const target = event?.target
  if (!target) return
  const nearBottom =
    target.scrollTop + target.clientHeight >= target.scrollHeight - 24
  if (nearBottom) {
    loadMoreTransactions()
  }
}

defineExpose({ open, close })
</script>

<style scoped lang="scss">
.recharge-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.recharge-dialog-content {
  background-color: #fff;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  height: 70vh;
  max-height: 560px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.recharge-dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f0f0f0;
  flex-shrink: 0;
}

.recharge-dialog-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.bk2-data-title {
  margin: 0;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}

.recharge-dialog-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #909399;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.3s;
}

.recharge-dialog-close:hover {
  background-color: #f0f0f0;
  color: #303133;
}

.recharge-dialog-body {
  flex: 1;
  min-height: 0;
  padding: 0 24px 16px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.transaction-list {
  margin-top: 10px;
}

.transaction-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 0 8px;
  font-size: 12px;
  color: #999;
}

.transaction-item {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.transaction-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.transaction-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
  flex: 1;
  padding-right: 8px;
}

.transaction-addr {
  font-size: 12px;
  color: #666;
  word-break: break-all;
}

.type-sell {
  color: #ef4444;
  font-size: 14px;
  font-weight: 500;
}

.type-buy {
  color: #22c55e;
  font-size: 14px;
  font-weight: 500;
}

.type-bridge {
  color: #7d41ff;
  font-size: 14px;
  font-weight: 500;
}

.type-default {
  color: #666;
  font-size: 14px;
  font-weight: 500;
}

.transaction-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}

.detail-btc {
  font-size: 12px;
  color: #666;
}

.detail-usdt {
  font-size: 12px;
  color: #999;
}

.transaction-bottom {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 4px;
}

.transaction-time {
  font-size: 12px;
  color: #999;
}

.transaction-amount {
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
  text-align: right;
}

.transaction-amount.positive {
  color: #22c55e;
}

.transaction-amount.negative {
  color: #ef4444;
}

.transaction-amount.bridge {
  color: #7d41ff;
}

.loading-state {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
  color: #666;
}

.empty-state {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 0;
  color: #999;
}

.empty-state__img {
  width: 112px;
  height: 112px;
  object-fit: contain;
  margin-bottom: 12px;
}
</style>