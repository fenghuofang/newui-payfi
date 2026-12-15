<template>
  <div class="history-page min-h-[100vh] bg-white">
    <VNavBack :title="_t18('my_69')" />
    <div class="history-content pt-[56px] px-[16px] pb-[24px] max-w-[800px] mx-auto">
      <!-- Tabs -->
      <div class="flex rounded-[16px] bg-[#F8FAFC] p-[4px] w-full max-w-[400px] mx-auto mt-[16px]">
        <div
          class="h-[44px] flex-1 text-center cursor-pointer rounded-[12px] flex items-center justify-center text-14px transition-all"
          :class="activeTab === 'recharge' ? 'bg-white text-#121212 font-bold shadow-sm' : 'text-#8E9BAE'"
          @click="activeTab = 'recharge'"
        >
          {{ _t18('my_2') }}
        </div>
        <div
          class="h-[44px] flex-1 text-center cursor-pointer rounded-[12px] flex items-center justify-center text-14px transition-all"
          :class="activeTab === 'withdrawal' ? 'bg-white text-#121212 font-bold shadow-sm' : 'text-#8E9BAE'"
          @click="activeTab = 'withdrawal'"
        >
          {{ _t18('my_3') }}
        </div>
      </div>

      <!-- Transaction List -->
      <div class="mt-[24px]">
        <div
          v-if="filteredTransactions.length === 0"
          class="flex flex-col items-center justify-center py-[60px]"
        >
          <img
            src="@/assets/imgs/payfi/empty-record.png"
            alt=""
            class="w-[112px] h-[112px] object-contain mb-[16px]"
          />
          <span class="text-15px font-600 c-#8E8E93">{{ _t18('my_56') }}</span>
          <span class="text-13px c-#B0B3BA mt-[8px] text-center">
            {{ String(locale || '').startsWith('zh') ? '你的资产与参与记录会显示在这里。' : 'Your assets and activity will show up here.' }}
          </span>
        </div>
        <div
          v-else
          class="transaction-list"
          ref="listRef"
          @scroll.passive="handleScroll"
        >
          <div
            v-for="(tx, index) in filteredTransactions"
            :key="tx.id || index"
            class="transaction-item flex items-center py-[16px] border-b border-[#F0F0F0]"
          >
            <div class="flex items-center flex-1 min-w-0">
              <div class="flex items-center justify-center w-[40px] h-[40px] rounded-[50%] bg-[#FF9500] flex-shrink-0">
                <span class="text-white font-bold text-16px">B</span>
              </div>
              <div class="ml-[12px] min-w-0 flex-1">
                <div class="text-14px font-bold c-#111827 font-medium">
                  {{ activeTab === 'recharge' ? 'BTC ' + _t18('my_2') : 'BTC ' + _t18('my_3') }}
                </div>
                <div class="text-12px c-#8B8B8B mt-[4px]">{{ tx.tx_time || '-' }}</div>
                <div class="text-12px c-#8B8B8B mt-[2px] truncate" :title="getDisplayAddress(tx)">
                  {{ getDisplayAddress(tx) }}
                </div>
              </div>
            </div>
            <div class="flex flex-col items-end flex-shrink-0 ml-[12px]">
              <div class="text-14px font-bold c-#111827">{{ activeTab === 'recharge' ? '+' : '-' }}{{ FROMATNUMBER(tx.amount) }} BTC</div>
              <div
                class="text-12px mt-[4px]"
                :class="getStatusClass(tx)"
              >
                {{ getStatusText(tx) }}
              </div>

              <div
                v-if="activeTab === 'withdrawal'"
                class="text-12px c-#8B8B8B mt-[2px]"
              >
                {{ _t18('my_15') }} {{ formatFee(tx) }} BTC
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAddressCounterStore } from '@/stores/user.js'
import { getTemp } from '@/utils/index'
import VNavBack from '@/components/VNavBack/index.vue'
import { _t18 } from '@/utils/public.js'
import { bkbtcApi } from '@/utils/bkbtcApi.js'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
const activeTab = ref('recharge')
const listRef = ref(null)
const ICP_TOKEN_ID = 'mxzaz-hqaaa-aaaar-qaada-cai'
const PAGE_SIZE = 20
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR, formatStringWithPlaceholder, getCkBTCBalance } = useWeb3();
// 充值记录（kind=mint）
const rechargeList = ref([])
const rechargeOffset = ref(0)
const rechargeTotal = ref(0)
const rechargeLoading = ref(false)

// 提现记录（kind=burn）
const withdrawalList = ref([])
const withdrawalOffset = ref(0)
const withdrawalTotal = ref(0)
const withdrawalLoading = ref(false)

const hasMoreRecharge = computed(
  () => rechargeList.value.length < rechargeTotal.value,
)

const hasMoreWithdrawal = computed(
  () => withdrawalList.value.length < withdrawalTotal.value,
)

const filteredTransactions = computed(() => {
  if (activeTab.value === 'recharge') {
    return rechargeList.value
  }
  return withdrawalList.value
})

const resetListScroll = () => {
  if (listRef.value) {
    listRef.value.scrollTop = 0
  }
}

const formatTxTime = (timestamp) => {
  if (!timestamp) return '-'
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return '-'
  return getTemp(date.getTime())
}

const formatSatoshiToBTC = (value) => {
  const num = Number(value || 0)
  if (!Number.isFinite(num)) return '0'
  const btc = num / 100000000
  return btc.toFixed(8).replace(/\.?0+$/, '')
}

const normalizeTransactionRecord = (item) => ({
  ...item,
  amount: formatSatoshiToBTC(item?.amount),
  fee: formatSatoshiToBTC(item?.fee),
  tx_time: formatTxTime(item?.txTimestamp || item?.createdAt),
})

const fetchICPTransactionHistory = async (kind, reset = false) => {
  const isRecharge = kind === 'mint'
  const targetList = isRecharge ? rechargeList : withdrawalList
  const targetOffset = isRecharge ? rechargeOffset : withdrawalOffset
  const targetTotal = isRecharge ? rechargeTotal : withdrawalTotal
  const targetLoading = isRecharge ? rechargeLoading : withdrawalLoading

  try {
    const addr = useAddressCounter.userPrincipal
    if (!addr) {
      targetList.value = []
      targetOffset.value = 0
      targetTotal.value = 0
      return
    }

    if (targetLoading.value) return
    targetLoading.value = true

    if (reset) {
      targetList.value = []
      targetOffset.value = 0
      targetTotal.value = 0
    }

    const params = {
      tokenId: ICP_TOKEN_ID,
      kind,
      addr,
      limit: PAGE_SIZE,
      offset: targetOffset.value,
    }

    const res = await bkbtcApi.getICPTransactionRecords(params)
    const data = res?.data || res || {}
    const list = Array.isArray(data.items) ? data.items : []
    const normalizedList = list.map(normalizeTransactionRecord)

    targetList.value = [...targetList.value, ...normalizedList]
    targetOffset.value = Number(data.offset ?? targetOffset.value) + list.length
    targetTotal.value = Number(data.total ?? targetList.value.length)
  } catch (e) {
    if (reset) {
      targetList.value = []
      targetOffset.value = 0
      targetTotal.value = 0
    }
  } finally {
    targetLoading.value = false
  }
}

const fetchRechargeHistory = (reset = false) => fetchICPTransactionHistory('mint', reset)
const fetchWithdrawalHistory = (reset = false) => fetchICPTransactionHistory('burn', reset)

const formatFee = (tx) => {
  return tx.fee == null ? '0' : tx.fee
}

const getStatusText = (tx) => {
  const status = String(tx.status || '').toLowerCase()
  if (!status) return _t18('my_70')
  if (status === 'pending') return 'Pending'
  if (status === 'processing') return 'Confirming'
  if (status === 'completed') return 'Credited'
  if (status === 'rejected') return 'Rejected'
  if (tx.status) return tx.status
  return _t18('my_70')
}

const getStatusClass = (tx) => {
  const status = (tx.status || '').toLowerCase()
  if (status.includes('pending') || status.includes('processing') || status.includes('confirming')) return 'c-[#FF9500]'
  if (status.includes('rejected')) return 'c-[#ef4444]'
  return 'c-#22c55e'
}

const getDisplayAddress = (tx) => {
  if (!tx) return '-'
  const isReceive = activeTab.value === 'recharge' || tx.kind === 'mint'
  const address = isReceive ? (tx.from || tx.fromSub) : (tx.to || tx.toSub)
  return address || '-'
}

// 上拉加载更多
const handleScroll = (e) => {
  const el = e.target
  if (!el) return
  const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 20

  if (!nearBottom) return

  if (activeTab.value === 'recharge') {
    if (!hasMoreRecharge.value || rechargeLoading.value) return
    fetchRechargeHistory()
    return
  }

  if (activeTab.value === 'withdrawal') {
    if (!hasMoreWithdrawal.value || withdrawalLoading.value) return
    fetchWithdrawalHistory()
  }
}

watch(
  () => route.query.tab,
  (tab) => {
    if (tab === 'recharge' || tab === 'withdrawal') {
      activeTab.value = tab
    }
  },
  { immediate: true }
)

watch(
  activeTab,
  (tab) => {
    resetListScroll()

    if (tab === 'recharge') {
      fetchRechargeHistory(true)
      return
    }

    if (tab === 'withdrawal') {
      fetchWithdrawalHistory(true)
    }
  },
  { immediate: true }
)

onMounted(() => {
  resetListScroll()
})
</script>

<style scoped lang="scss">
.history-page {
  min-height: 100vh;
}
.transaction-item:last-child {
  border-bottom: none;
}

.transaction-list {
  max-height: calc(100vh - 180px);
  overflow-y: auto;
}
</style>
