<template>
  <div class="trade-detail-page loading-overlay-wrapper">
    <NavBarBack
      v-if="isMobile"
      :tokenName="gettokenInfo.tokenInfo.name"
      @shareClick="shareDialogRef.open()"
      @starClick="toggleFavorite"
    />
    <VMenu v-else />

    <div class="detail-wrap">
      <div v-if="!isMobile" class="pc-head">
        <el-page-header @back="router.back()" :title="_t18('trade_34')">
          <template #content>
            <div class="flex items-center gap-x-4">
              <el-icon
                :color="FavoritedToken ? '#3B5DED' : '#8E8E93'"
                class="cursor-pointer"
                @click="toggleFavorite"
              >
                <Star />
              </el-icon>
              <el-icon class="cursor-pointer" color="#111" @click="shareDialogRef.open()">
                <Share />
              </el-icon>
            </div>
          </template>
        </el-page-header>
      </div>

      <!-- 头部资产信息 -->
      <div class="token-head">
        <div class="token-head__row">
          <div class="token-head__id">
            <img
              v-if="gettokenInfo.tokenInfo.iconUrl && gettokenInfo.tokenInfo.iconUrl[0]"
              :src="gettokenInfo.tokenInfo.iconUrl[0]"
              alt=""
            />
            <div v-else class="token-head__ph">
              {{ transformFirstChar(gettokenInfo.tokenInfo.name) }}
            </div>
            <div>
              <strong>{{ gettokenInfo.tokenInfo.name }}</strong>
              <em>· Bitcoin {{ isZh ? '生态' : 'Network' }}</em>
            </div>
          </div>
          <div class="token-head__hl">
            <p>
              <span>24H {{ isZh ? '最高' : 'High' }}</span>
              <b>{{ displayHigh }}</b>
            </p>
            <p>
              <span>24H {{ isZh ? '最低' : 'Low' }}</span>
              <b>{{ displayLow }}</b>
            </p>
          </div>
        </div>

        <div class="token-head__price">
          <h2>{{ displayPrice }} SATS</h2>
          <div class="token-head__change">
            <span class="chg" :class="priceChangeClass">{{ displayChange }}</span>
            <em>24H</em>
          </div>
          <p class="token-head__usd">
            ≈ {{ displayUsd }} USDT
          </p>
        </div>

        <div class="token-stats">
          <div>
            <em>{{ _t18('trade_3') }}</em>
            <strong>{{ FROMATNUMBER(satoshiToBTC(Number(gettokenInfo.marketcap), 2)) }} BTC</strong>
          </div>
          <div>
            <em>24H {{ _t18('trade_23') }}</em>
            <strong>{{ satoshiToBTC(Number(gettokenInfo.tradingVolume)) }} BTC</strong>
          </div>
          <div>
            <em>{{ _t18('trade_24') }}</em>
            <strong>{{ gettokenInfo.holderCount }}</strong>
          </div>
        </div>
      </div>

      <!-- 价格 / 详情 -->
      <div class="main-tabs">
        <button type="button" :class="{ active: tabActive === '1' }" @click="tabActive = '1'">
          {{ _t18('trade_21') }}
        </button>
        <button type="button" :class="{ active: tabActive === '2' }" @click="tabActive = '2'">
          {{ _t18('trade_22') }}
        </button>
      </div>

      <!-- 价格：图表 + 成交 -->
      <div v-if="tabActive === '1'" class="panel">
        <div class="chart-tools">
          <div class="time-range-selector">
            <button
              v-for="range in timeRanges"
              :key="range.value"
              :class="['range-btn', { active: selectedRange === range.value }]"
              @click="selectedRange = range.value"
            >
              {{ range.label }}
            </button>
          </div>
          <div class="chart-type-toggle">
            <button
              :class="['toggle-btn', { active: chartType === 'candle' }]"
              @click="chartType = 'candle'"
            >
              <img src="@/assets/imgs/Candlecon.png" :alt="_t18('trade_candle')" />
            </button>
            <button
              :class="['toggle-btn', { active: chartType === 'line' }]"
              @click="chartType = 'line'"
            >
              <img src="@/assets/imgs/DiagramIcon.png" :alt="_t18('trade_line')" />
            </button>
          </div>
        </div>

        <div class="chart-main">
          <KLineChart
            v-if="chartType === 'candle'"
            :resolution-minutes="Number(selectedRange)"
            :token-name="gettokenInfo.tokenInfo.name"
            :key="`candle-${selectedRange}-${myObject}`"
          />
          <LineChart
            v-else
            :resolution-minutes="Number(selectedRange)"
            :token-name="gettokenInfo.tokenInfo.name"
            :key="`line-${selectedRange}-${myObject}`"
          />
        </div>

        <div class="history-tabs">
          <button
            v-for="item in historyTabs"
            :key="item.value"
            :class="['history-tab', { active: activeHistoryTab === item.value }]"
            @click="activeHistoryTab = item.value"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="history-section">
          <div class="history-table" ref="historyTableRef" @scroll="handleHistoryScroll">
            <div :class="['history-header', { 'history-grid-four': activeHistoryTab === 'liquidity' }]">
              <span class="history-col">{{ _t18('trade_28') }}</span>
              <span class="history-col">{{ _t18('trade_29') }}</span>
              <span v-if="activeHistoryTab !== 'liquidity'" class="history-col">{{ _t18('trade_21') }}</span>
              <span class="history-col">{{ _t18('trade_30') }}</span>
              <span class="history-col">{{ _t18('trade_2') }}</span>
            </div>
            <div
              v-for="(v, index) in HistoryList"
              :key="`${v.timestamp}-${index}`"
              :class="['history-row', { 'history-grid-four': activeHistoryTab === 'liquidity' }]"
            >
              <span class="history-col" :class="getHistoryTypeClass(v)">{{ getHistoryTypeLabel(v) }}</span>
              <span :class="getHistoryTypeClass(v)" class="history-col">{{ getHistoryAmount(v) }}</span>
              <span
                v-if="activeHistoryTab !== 'liquidity'"
                :class="getHistoryTypeClass(v)"
                class="history-col"
              >{{ getHistoryPrice(v) }}</span>
              <span :class="getHistoryTypeClass(v)" class="history-col">
                {{ formatStringWithPlaceholder(v.trader.toString(), 3, 3) }}
              </span>
              <span :class="getHistoryTypeClass(v)" class="history-col">
                {{ getTempHourMinuteSechond(Number(v.timestamp) / 1000000) }}
              </span>
            </div>
            <div v-if="historyLoading" class="history-loading">
              <span>{{ _t18('trade_loading') }}</span>
            </div>
            <div v-else-if="!historyHasMore && HistoryList.length > 0" class="history-no-more">
              <span>{{ _t18('trade_no_more') }}</span>
            </div>
            <div v-else-if="!HistoryList.length && !historyLoading" class="history-empty">
              <img src="@/assets/imgs/payfi/empty-record.png" alt="" />
              <p>{{ _t18('trade_no_more') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 详情：关键统计 + 简介 + 统计子页签 -->
      <div v-else class="panel">
        <div class="statistics-section">
          <div class="section-header">
            <h3 class="section-title">{{ _t18('trade_46') }}</h3>
          </div>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_3') }}</div>
              <div class="stat-value">{{ FROMATNUMBER(satoshiToBTC(Number(gettokenInfo.marketcap), 2)) }} BTC</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_23') }}</div>
              <div class="stat-value">{{ satoshiToBTC(Number(gettokenInfo.tradingVolume)) }} BTC</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_24') }}</div>
              <div class="stat-value">{{ gettokenInfo.holderCount }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_25') }}</div>
              <div class="stat-value">{{ FROMATNUMBER(Number(gettokenInfo.supply)) }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_4') }}</div>
              <div class="stat-value">{{ Number(gettokenInfo.buyTxCount || 0) + Number(gettokenInfo.sellTxCount || 0) }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_26') }}</div>
              <div class="stat-value">{{ getTempYearMonthDay(Number(gettokenInfo.tokenInfo.created_time) / 1000000) }}</div>
            </div>
          </div>
        </div>

        <div class="intro-card">
          <h3>{{ isZh ? '项目简介' : _t18('trade_22') }}</h3>
          <p>{{ describe || gettokenInfo.tokenInfo.description }}</p>
          <div class="intro-list">
            <div>
              <em>{{ isZh ? '所属网络' : 'Network' }}</em>
              <strong>Bitcoin {{ isZh ? '生态' : 'Network' }}</strong>
            </div>
            <div>
              <em>{{ isZh ? '合约地址' : 'Contract' }}</em>
              <strong @click="copyContract">{{ formatStringWithPlaceholder(myObject, 4, 4) }}</strong>
            </div>
            <div>
              <em>{{ _t18('trade_26') }}</em>
              <strong>{{ getTempYearMonthDay(Number(gettokenInfo.tokenInfo.created_time) / 1000000) }}</strong>
            </div>
          </div>
        </div>

        <div class="token-detail-nav">
          <div class="token-detail-tabs">
            <button
              :class="['token-detail-tab', { active: detailTabActive === 'liquidity' }]"
              @click="detailTabActive = 'liquidity'"
            >
              {{ _t18('trade_54') }}
            </button>
            <button
              :class="['token-detail-tab', { active: detailTabActive === 'trading' }]"
              @click="detailTabActive = 'trading'"
            >
              {{ _t18('trade_55') }}
            </button>
            <button
              :class="['token-detail-tab', { active: detailTabActive === 'tokenInfo' }]"
              @click="detailTabActive = 'tokenInfo'"
            >
              {{ _t18('trade_56') }}
            </button>
          </div>
          <div class="token-detail-card">
            <div v-if="detailTabActive === 'liquidity'" class="token-detail-list">
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_57') }}</span>
                <span class="token-detail-value">{{ AmmPoolInfo.btcReserve }} SATS</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_58') }}</span>
                <span class="token-detail-value">{{ FROMATNUMBER(satoshiToBTC(Number(AmmPoolInfo.tokenReserve))) }}</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_59') }}</span>
                <span class="token-detail-value token-detail-value--green">{{ liquidityInfo.addBtcAmount }} BTC</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_60') }}</span>
                <span class="token-detail-value token-detail-value--red">{{ liquidityInfo.removeBtcAmount }} BTC</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_61') }}</span>
                <span class="token-detail-value">{{ _t18('common_yes') }}</span>
              </div>
            </div>
            <div v-else-if="detailTabActive === 'trading'" class="token-detail-list">
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_62') }}</span>
                <span class="token-detail-value">
                  {{ FROMATNUMBER(isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketStats24h.openingPrice !== null ? marketStats24h.openingPrice : liquidityInfo.openingPrice) }}
                </span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_63') }}</span>
                <span class="token-detail-value token-detail-value--green">
                  {{ FROMATNUMBER(isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketStats24h.highestPrice !== null ? marketStats24h.highestPrice : liquidityInfo.highestPrice) }}
                </span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_64') }}</span>
                <span class="token-detail-value token-detail-value--red">
                  {{ FROMATNUMBER(isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketStats24h.lowestPrice !== null ? marketStats24h.lowestPrice : liquidityInfo.lowestPrice) }}
                </span>
              </div>
            </div>
            <div v-else class="token-detail-list">
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_66') }}</span>
                <span class="token-detail-value">{{ FROMATNUMBER(Number(gettokenInfo.supply)) }}</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_67') }}</span>
                <span class="token-detail-value">{{ getTempYearMonthDay(Number(gettokenInfo.tokenInfo.created_time) / 1000000) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="risk-tip">
          <van-icon name="info-o" />
          <span>{{ isZh ? '数字资产价格波动较大，请充分了解风险后参与。' : 'Digital asset prices are volatile. Please understand the risks before participating.' }}</span>
        </div>
      </div>
    </div>

    <div class="bottom-bar">
      <button type="button" class="bottom-bar__ghost" @click="goFluidity">
        {{ isZh ? '流动性管理' : _t18('header_5') }}
      </button>
      <button type="button" class="bottom-bar__primary" @click="swapDialogRefopen">
        {{ isZh ? '立即交易' : _t18('header_1') }}
      </button>
    </div>

    <ShareDialog ref="shareDialogRef" />
    <SwapDialog ref="swapDialogRef" @setTrade="setTradeF" />
  </div>
</template>

<script setup>
import NavBarBack from './components/NavBarBack.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen'
import { ref, computed, onMounted, onUnmounted, provide, nextTick, watch } from 'vue'
import { Share, Star } from '@element-plus/icons-vue'
import { useRouter, useRoute } from 'vue-router'
import ShareDialog from './components/ShareDialog.vue'
import SwapDialog from './components/SwapDialog.vue'
import KLineChart from './components/KLineChart.vue'
import LineChart from './components/LineChart.vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { formatNumber, getTemp, getTempHourMinuteSechond, getTempYearMonthDay } from '@/utils/index'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import axios from 'axios'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { _t18 } from '@/utils/public.js'
import { getData } from '@/utils/request.js'
import { useI18n } from 'vue-i18n'
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))
const btcPrice = ref(null)
const FROMATNUMBER = formatNumber

const fetchBTCPrice = async () => {
  try {
    const response = await getData('/v1/btc/price')
    if (response && response.price) {
      btcPrice.value = parseFloat(response.price) // 获取 USDT 价格
    }
  } catch (error) {
  }
}

const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
// 获取并解析对象
const myObject = route.query.id || ''
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
const tabActive = ref('1')
const detailTabActive = ref('liquidity')
const shareDialogRef = ref()
const swapDialogRef = ref()
const historyTableRef = ref()
const activeHistoryTab = ref('trade')
const lastHistoryScrollTop = ref(0)
const historyTabs = [
  { label: _t18('trade_75'), value: 'trade' },
  { label: _t18('trade_76'), value: 'liquidity' },
]
const HistoryList = ref([])
const balanceAddres = ref(0)
const loading = ref(false)
const FavoritedToken = ref(false)
// 分页相关
const historyPageSize = ref(10)
const historyOffset = ref(0)
const historyTotal = ref(0)
const historyLoading = ref(false)
const historyHasMore = ref(true)
const describe = ref()
const XTwitter = ref('')
const Website = ref('')
const Telegram = ref('')
const chartType = ref('candle')
// 默认 24H（1440 分钟）
const selectedRange = ref('1440')
const timeRanges = [
  { label: '5M', value: '5' },
  { label: '1H', value: '60' },
  { label: '6H', value: '360' },
  { label: '24H', value: '1440' },
]
const gettokenInfo = ref({
  price: 0,
  tokenInfo: {
    name: '',
    collateral: '',
    marketcap: '',
  },
})
const isMarketKlineToken = (tokenName) => ['BK2', 'BK2'].includes(String(tokenName || '').toUpperCase())

// 市场代币价格变动信息（用于 BK2/BK2）
const marketPriceChange = ref({
  changeDirection: '',
  changePercent: '',
  currentPrice: '',
})

// 市场代币24小时统计数据（用于 BK2/BK2）
const marketStats24h = ref({
  highestPrice: null,
  lowestPrice: null,
  openingPrice: null,
})

const liquidityInfo = ref({
  addBtcAmount: 0,
  removeBtcAmount: 0,
  highestPrice: 0,
  lowestPrice: 0,
  openingPrice: 0,
})

const displayPrice = computed(() => {
  if (isMarketKlineToken(gettokenInfo.value.tokenInfo.name) && marketPriceChange.value.currentPrice) {
    return parseFloat(marketPriceChange.value.currentPrice).toFixed(4)
  }
  return Number(gettokenInfo.value.price || 0).toFixed(4)
})

const displayUsd = computed(() => {
  const sats = Number(
    isMarketKlineToken(gettokenInfo.value.tokenInfo.name) && marketPriceChange.value.currentPrice
      ? marketPriceChange.value.currentPrice
      : gettokenInfo.value.price || 0
  )
  return (satoshiToBTC(sats) * Number(btcPrice.value || 0)).toFixed(8)
})

const displayChange = computed(() => {
  if (isMarketKlineToken(gettokenInfo.value.tokenInfo.name)) {
    const pct = parseFloat(marketPriceChange.value.changePercent || '')
    if (!Number.isFinite(pct)) return '--'
    return `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`
  }
  const pct = Number(gettokenInfo.value.price24h)
  if (!Number.isFinite(pct)) return '--'
  return `${pct >= 0 ? '+' : ''}${pct}%`
})

const priceChangeClass = computed(() => {
  if (isMarketKlineToken(gettokenInfo.value.tokenInfo.name)) {
    const pct = parseFloat(marketPriceChange.value.changePercent || '')
    if (!Number.isFinite(pct)) return ''
    return pct >= 0 ? 'up' : 'down'
  }
  return Number(gettokenInfo.value.price24h) >= 0 ? 'up' : 'down'
})

const displayHigh = computed(() => {
  const val =
    isMarketKlineToken(gettokenInfo.value.tokenInfo.name) && marketStats24h.value.highestPrice !== null
      ? marketStats24h.value.highestPrice
      : liquidityInfo.value.highestPrice
  return FROMATNUMBER(val)
})

const displayLow = computed(() => {
  const val =
    isMarketKlineToken(gettokenInfo.value.tokenInfo.name) && marketStats24h.value.lowestPrice !== null
      ? marketStats24h.value.lowestPrice
      : liquidityInfo.value.lowestPrice
  return FROMATNUMBER(val)
})

const goFluidity = () => {
  router.push({ path: '/fluidity' })
}

const copyContract = async () => {
  try {
    await navigator.clipboard.writeText(String(myObject || ''))
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}

// 获取市场代币价格变动
const fetchMarketPriceChange = async (tokenName) => {
  if (!isMarketKlineToken(tokenName)) return
  try {
    const symbol = String(tokenName).toUpperCase()
    const response = await getData(`/v1/market/price/change?symbol=${encodeURIComponent(symbol)}`)
    if (response && response.changePercent !== undefined) {
      marketPriceChange.value = {
        changeDirection: response.changeDirection || '',
        changePercent: response.changePercent || '0',
        currentPrice: response.currentPrice || '',
      }
    }
  } catch (error) {
  }
}

// 获取市场代币24小时统计数据 (High/Low/Opening)
const fetchMarketStats24h = async (tokenName) => {
  if (!isMarketKlineToken(tokenName)) return
  try {
    const symbol = String(tokenName).toUpperCase()
    // 获取24小时K线数据来计算 High/Low/Opening
    const response = await getData(`/v1/market/kline?symbol=${encodeURIComponent(symbol)}&interval=1h&limit=24`)
    let candles = []
    if (Array.isArray(response)) candles = response
    else if (Array.isArray(response?.candles)) candles = response.candles
    else if (Array.isArray(response?.data)) candles = response.data
    else if (Array.isArray(response?.data?.candles)) candles = response.data.candles

    if (candles.length > 0) {
      // 计算24小时最高、最低、开盘价
      const highs = candles.map(c => parseFloat(c.high || c[2] || 0)).filter(v => v > 0)
      const lows = candles.map(c => parseFloat(c.low || c[3] || 0)).filter(v => v > 0)
      const firstCandle = candles[0]
      const opening = parseFloat(firstCandle.open || firstCandle[1] || 0)

      marketStats24h.value = {
        highestPrice: highs.length > 0 ? Math.max(...highs) : null,
        lowestPrice: lows.length > 0 ? Math.min(...lows) : null,
        openingPrice: opening > 0 ? opening : null,
      }
    }
  } catch (error) {
  }
}
const transformFirstChar = (input) => {
  if (!input || input.length === 0) {
    return _t18('trade_6') // 防止空字符串
  }

  const firstChar = input.charAt(0) // 获取第一个字符

  // 判断是否为小写字母
  if (firstChar >= 'a' && firstChar <= 'z') {
    // 转为大写并拼接剩余部分
    return firstChar.toUpperCase()
  } else {
    return firstChar // 如果第一个字符不是小写字母，保持原样
  }
}
const AmmPoolInfo = ref({})
//获取代币流动性池信息 getLiquidityPoolsInfo
const getLiquidityPoolsInfo = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId);
  
  if (getAmmPoolInfo) {
    AmmPoolInfo.value = getAmmPoolInfo[0]
    loading.value = false
  } else {
    loading.value = false
    ElMessage({
      message: getAmmPoolInfo.err,
      type: 'warning',
    })
  }
}
//获取指定代币流动性池的 BTC 累计统计信息  getLiquidityPoolsStatistics
const getLiquidity = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  // 合约定义：getLiquidityPoolsStatistics 只接收一个 Principal 参数，不能传 { tokenId: canisterId }
  let Result = await ModelContractActor.getLiquidityPoolsStatistics(canisterId);
  
  if (Result) {
    // 合约返回 IDL.Nat 为 BigInt，转成 BTC 显示（保留 8 位，避免小额被四舍五入成 0）
    const toBtcDisplay = (val) => {
      if (val === undefined || val === null) return '0'
      const n = typeof val === 'bigint' ? Number(val) : Number(val)
      if (!Number.isFinite(n)) return '0'
      // 先按 8 位小数计算，再去掉末尾多余的 0 和小数点
      const fixed = satoshiToBTC(n, 8)
      return fixed.replace(/\.?0+$/, '') || '0'
    }
    liquidityInfo.value.addBtcAmount = toBtcDisplay(Result.addBtcAmount)
    liquidityInfo.value.removeBtcAmount = toBtcDisplay(Result.removeBtcAmount)
    liquidityInfo.value.highestPrice = Result.highestPrice
    liquidityInfo.value.lowestPrice = Result.lowestPrice
    liquidityInfo.value.openingPrice = Result.openingPrice
    loading.value = false
  } else {
    loading.value = false
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
  }
}
//获取代币信息
const getDetails = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })

  gettokenInfo.value = Result[0]
  // 详情加载完成后保持默认 24H，不再针对 BK2/BK2 强制切回 5M
  selectedRange.value = '1440'

  // BK2/BK2 单独获取市场涨跌幅和24小时统计数据
  if (isMarketKlineToken(gettokenInfo.value.tokenInfo.name)) {
    await Promise.all([
      fetchMarketPriceChange(gettokenInfo.value.tokenInfo.name),
      fetchMarketStats24h(gettokenInfo.value.tokenInfo.name)
    ])
  }
  let desarr = gettokenInfo.value.tokenInfo.description[0]
  const arrSring = desarr.split('###')
  describe.value = arrSring[0]
  XTwitter.value = arrSring[1]
  Website.value = arrSring[2]
  Telegram.value = arrSring[3]

  let isgomb = filterByMaxSupply(Result, false)
  if (isgomb.length > 0) {
    gettokenInfo.value.supply = '2100000'
  } else {
    gettokenInfo.value.supply = satoshiToBTC(Number(gettokenInfo.value.tokenInfo.max_supply))
  }
  if (Result) {
    loading.value = false
  } else {
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
  }
}
// 提供全局变量
provide('gettokenInfo', gettokenInfo)
provide('FavoritedToken', FavoritedToken)
const filterByMaxSupply = (data, isEqual) => {
  return data.filter((item) => {
    // 确保 tokenInfo 和 tokenState 存在
    const collateral = Number(item.tokenInfo?.collateral)
    const tokenState = item.tokenInfo?.tokenState
    // 确保 tokenState 是对象，获取其第一个键
    const firstKey = tokenState && typeof tokenState === 'object' ? Object.keys(tokenState)[0] : null
    // 根据 isEqual 参数判断筛选条件
    return isEqual ? firstKey === 'Trading' && collateral === 0 : firstKey !== 'Trading' || collateral !== 0
  })
}
const getOptionalNatValue = (value) => {
  if (Array.isArray(value)) {
    return value.length > 0 ? value[0] : 0
  }
  return value ?? 0
}

const formatHistoryLpAmount = (value) => {
  const num = typeof value === 'bigint' ? Number(value) : Number(value ?? 0)
  if (!Number.isFinite(num) || num <= 0) return '0 LP'
  return `${FROMATNUMBER(num)} LP`
}

const getTradeTypeKey = (record) => getFirstKey(record?.tradeType || {})

const getHistoryTypeClass = (record) => {
  const tradeType = getTradeTypeKey(record)
  return tradeType === 'SwapBtcToToken' || tradeType === 'AddLiquidity' ? 'trade-buy' : 'trade-sell'
}

const getHistoryTypeLabel = (record) => {
  const tradeType = getTradeTypeKey(record)
  if (tradeType === 'SwapBtcToToken') return _t18('trade_31')
  if (tradeType === 'SwapTokenToBtc') return _t18('trade_32')
  if (tradeType === 'AddLiquidity') return '添加流动性'
  if (tradeType === 'RemoveLiquidity') return '移除流动性'
  return tradeType || '--'
}

const getHistoryAmount = (record) => {
  const tradeType = getTradeTypeKey(record)
  if (tradeType === 'AddLiquidity' || tradeType === 'RemoveLiquidity') {
    return formatHistoryLpAmount(getOptionalNatValue(record?.lpTokens))
  }
  return FROMATNUMBER(satoshiToBTC(Number(record?.tokenAmount), 2))
}

const getHistoryPrice = (record) => {
  const price = Number(record?.price)
  if (!Number.isFinite(price) || price <= 0) return '--'
  return FROMATNUMBER(price)
}

//成交/流动性记录
const TradeHistory = async (isLoadMore = false) => {
  if (historyLoading.value) return

  historyLoading.value = true
  let ModelContractActor = await ModelContract()

  // 如果是加载更多，不重复获取收藏状态和余额
  if (!isLoadMore) {
    try {
      const getBTCCharge = await BTCCharge()
      const hasUserFavor = await ModelContractActor.hasUserFavoritedToken({ tokenCid: canisterId, user: [] })
      FavoritedToken.value = hasUserFavor
      const principal = Principal.fromText(useAddressCounter.userPrincipal)
      const ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
      if (ckbtcbalance?.ok !== undefined) {
        balanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok))
      }
    } catch (error) {
    }
  }

  let obj = {
    limit: [historyPageSize.value],
    offset: [historyOffset.value],
    tokenCid: canisterId,
  }
  let Result =
    activeHistoryTab.value === 'liquidity'
      ? await ModelContractActor.getLiquidityTradeHistory(obj)
      : await ModelContractActor.getSwapTradeHistory(obj)

  if (Result) {
    if (isLoadMore) {
      // 加载更多时追加数据
      HistoryList.value = [...HistoryList.value, ...Result.items]
    } else {
      // 首次加载或刷新时替换数据
      HistoryList.value = Result.items
    }

    historyTotal.value = Number(Result.total)
    historyOffset.value = Number(Result.offset) + Result.items.length
    historyHasMore.value = HistoryList.value.length < historyTotal.value

    historyLoading.value = false
  } else {
    historyLoading.value = false
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
  }
}

// 加载更多历史记录
const loadMoreHistory = async () => {
  if (!historyHasMore.value || historyLoading.value) return
  await TradeHistory(true)
}

const fillHistoryUntilScrollable = async () => {
  await nextTick()

  const historyTableEl = historyTableRef.value
  if (!historyTableEl) return

  while (
    historyHasMore.value &&
    !historyLoading.value &&
    historyTableEl.scrollHeight <= historyTableEl.clientHeight + 1
  ) {
    await TradeHistory(true)
    await nextTick()
  }
}

// 重置分页并重新加载
const resetHistoryPagination = async () => {
  historyOffset.value = 0
  historyHasMore.value = true
  lastHistoryScrollTop.value = 0

  if (historyTableRef.value) {
    historyTableRef.value.scrollTop = 0
    historyTableRef.value.scrollLeft = 0
  }

  await TradeHistory(false)
  await fillHistoryUntilScrollable()
}
//K线历史数据
// 获取 tradeType 对象的第一个键
const getFirstKey = (obj) => {
  return Object.keys(obj)[0] // 返回对象的第一个键
}
const swapDialogRefopen = () => {
  swapDialogRef.value.open()
}
//收藏和取消收藏
const toggleFavorite = async (callback) => {
  loading.value = true
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.toggleFavoriteToken(canisterId)
    if (Result.ok || Result.ok == false) {
      let hasUserFavor = await ModelContractActor.hasUserFavoritedToken({ tokenCid: canisterId, user: [] })
      // 收藏状态查询函数hasUserFavoritedToken
      FavoritedToken.value = hasUserFavor
      ElMessage({
        message: _t18('trade_35', { t }),
        type: 'success',
      })
    } else {
      ElMessage({
        message: Result.err,
        type: 'warning',
      })
    }
  } catch (error) {
    ElMessage({
      message: _t18('trade_74'),
      type: 'error',
    })
  } finally {
    loading.value = false
    // 调用回调函数重置加载状态
    if (typeof callback === 'function') {
      callback()
    }
  }
}
const setTradeF = async () => {

  getDetails()
  resetHistoryPagination()
}

// 处理历史记录滚动事件（容器滚动）
const handleHistoryScroll = (e) => {
  const target = e.target
  const currentScrollTop = target.scrollTop
  const scrollDeltaY = currentScrollTop - lastHistoryScrollTop.value

  lastHistoryScrollTop.value = currentScrollTop

  // 只在向下的纵向滚动时触发分页，避免横向滑动误触发
  if (scrollDeltaY <= 0) return
  if (target.scrollHeight <= target.clientHeight + 1) return

  // 计算是否滚动到底部（距离底部50px时触发加载）
  const scrollBottom = target.scrollHeight - currentScrollTop - target.clientHeight
  if (scrollBottom < 50 && historyHasMore.value && !historyLoading.value) {
    loadMoreHistory()
  }
}

// 处理页面滚动事件（窗口滚动）
const handleWindowScroll = () => {
  if (tabActive.value !== '1' || !historyHasMore.value || historyLoading.value) return

  // 获取历史记录容器
  const historySection = document.querySelector('.history-section')
  if (!historySection) return

  const rect = historySection.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight

  // 如果历史记录区域在视口中，且接近底部
  if (rect.bottom <= windowHeight + 100) {
    loadMoreHistory()
  }
}

onMounted(() => {
  getDetails()
  resetHistoryPagination()
  fetchBTCPrice()
  getLiquidity()
  getLiquidityPoolsInfo()
  // 监听窗口滚动（用于移动端）
  window.addEventListener('scroll', handleWindowScroll, { passive: true })
})

onUnmounted(() => {
  // 清理滚动监听
  window.removeEventListener('scroll', handleWindowScroll)
})

// 监听 tab 切换，重置分页
watch(tabActive, async (newVal) => {
  if (newVal === '1') {
    if (HistoryList.value.length === 0) {
      await resetHistoryPagination()
    } else {
      await fillHistoryUntilScrollable()
    }
  }
})

watch(activeHistoryTab, () => {
  if (tabActive.value === '1') {
    resetHistoryPagination()
  }
})
</script>

<style scoped lang="scss">
.trade-detail-page {
  min-height: 100vh;
  background: #fff;
  color: #111;
  padding-bottom: 96px;
}

.detail-wrap {
  max-width: 720px;
  margin: 0 auto;
  padding: 64px 16px 24px;
}

.pc-head {
  margin-bottom: 16px;
}

.token-head {
  margin-bottom: 8px;
}

.token-head__row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.token-head__id {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;

  img,
  .token-head__ph {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
    object-fit: cover;
  }

  .token-head__ph {
    background: #3b5ded;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }

  strong {
    display: block;
    font-size: 15px;
    font-weight: 700;
  }

  em {
    font-style: normal;
    font-size: 12px;
    color: #8e8e93;
  }
}

.token-head__hl {
  text-align: right;

  p {
    margin: 0 0 4px;
    font-size: 12px;
    color: #8e8e93;
  }

  b {
    margin-left: 6px;
    color: #111;
    font-weight: 600;
  }
}

.token-head__price {
  margin-top: 14px;

  h2 {
    margin: 0;
    font-size: 34px;
    font-weight: 800;
    letter-spacing: -0.02em;
  }
}

.token-head__change {
  margin-top: 8px;
  display: flex;
  align-items: center;
  gap: 8px;

  .chg {
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 8px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 700;
    background: #f2f3f5;
    color: #555;
  }

  .chg.up {
    background: #e8f8ee;
    color: #1f9d55;
  }

  .chg.down {
    background: #fdecec;
    color: #e44949;
  }

  em {
    font-style: normal;
    font-size: 12px;
    color: #8e8e93;
  }
}

.token-head__usd {
  margin: 8px 0 0;
  font-size: 13px;
  color: #8e8e93;
}

.token-stats {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 14px 0;
  border-top: 1px solid #f0f1f4;
  border-bottom: 1px solid #f0f1f4;

  > div {
    text-align: center;
    padding: 0 6px;

    &:not(:last-child) {
      border-right: 1px solid #f0f1f4;
    }
  }

  em {
    display: block;
    font-style: normal;
    font-size: 11px;
    color: #8e8e93;
    margin-bottom: 4px;
  }

  strong {
    display: block;
    font-size: 13px;
    font-weight: 700;
    word-break: break-all;
  }
}

.statistics-section {
  margin-bottom: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.section-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111;
}

.view-all {
  font-size: 13px;
  color: #3b5ded;
  cursor: pointer;
  font-weight: 600;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.stat-card {
  padding: 12px 14px;
  border-radius: 14px;
  background: #f7f8fa;
  border: 1px solid #eceef2;
  min-height: 68px;
}

.stat-label {
  font-size: 12px;
  color: #8e8e93;
  margin-bottom: 6px;
}

.stat-value {
  font-size: 15px;
  font-weight: 700;
  color: #111;
  word-break: break-word;
}

.main-tabs {
  display: flex;
  gap: 0;
  margin-top: 8px;
  border-bottom: 1px solid #eceef2;

  button {
    border: none;
    background: transparent;
    padding: 14px 16px;
    font-size: 15px;
    color: #8e8e93;
    cursor: pointer;
    position: relative;
  }

  button.active {
    color: #111;
    font-weight: 700;

    &::after {
      content: '';
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 0;
      height: 3px;
      border-radius: 999px;
      background: #111;
    }
  }
}

.panel {
  padding-top: 14px;
}

.chart-tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.time-range-selector {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.range-btn {
  border: none;
  background: transparent;
  color: #98a2b3;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;

  &.active {
    background: #f2f4f7;
    color: #101828;
  }
}

.chart-type-toggle {
  display: flex;
  gap: 6px;
}

.toggle-btn {
  width: 34px;
  height: 34px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  background: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  img {
    width: 16px;
    height: 16px;
  }

  &.active {
    background: #3b5ded;
    border-color: #3b5ded;

    img {
      filter: brightness(0) invert(1);
    }
  }
}

.chart-main {
  height: 320px;
  border-radius: 0;
  overflow: hidden;
  background: #ffffff;
  border: none;
}

.history-tabs {
  display: flex;
  gap: 0;
  margin-top: 18px;
  border-bottom: 1px solid #eceef2;
}

.history-tab {
  border: none;
  background: transparent;
  padding: 12px 14px;
  font-size: 14px;
  color: #8e8e93;
  cursor: pointer;
  position: relative;

  &.active {
    color: #111;
    font-weight: 700;

    &::after {
      content: '';
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 0;
      height: 3px;
      border-radius: 999px;
      background: #111;
    }
  }
}

.history-section {
  margin-top: 8px;
}

.history-table {
  max-height: 420px;
  overflow: auto;
}

.history-header,
.history-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  padding: 12px 0;
  min-width: 480px;
}

.history-grid-four {
  grid-template-columns: repeat(4, 1fr);
  min-width: 400px;
}

.history-header {
  color: #8e8e93;
  font-size: 12px;
  border-bottom: 1px solid #f0f1f4;
}

.history-row {
  font-size: 13px;
  border-bottom: 1px solid #f5f6f8;
}

.history-col {
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trade-buy {
  color: #1f9d55;
  font-weight: 600;
}

.trade-sell {
  color: #e44949;
  font-weight: 600;
}

.history-loading,
.history-no-more,
.history-empty {
  padding: 24px 0;
  text-align: center;
  color: #8e8e93;
  font-size: 13px;
}

.history-empty img {
  width: 96px;
  height: 96px;
  object-fit: contain;
  margin: 0 auto 10px;
  display: block;
}

.intro-card {
  border: 1px solid #eceef2;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 14px;

  h3 {
    margin: 0 0 10px;
    font-size: 16px;
    font-weight: 700;
  }

  > p {
    margin: 0 0 14px;
    font-size: 13px;
    line-height: 1.6;
    color: #8e8e93;
  }
}

.intro-list {
  display: flex;
  flex-direction: column;
  gap: 12px;

  > div {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  em {
    font-style: normal;
    font-size: 13px;
    color: #8e8e93;
  }

  strong {
    font-size: 13px;
    font-weight: 600;
    text-align: right;
    word-break: break-all;
  }
}

.token-detail-nav {
  margin-bottom: 14px;
}

.token-detail-tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid #eceef2;
  margin-bottom: 12px;
}

.token-detail-tab {
  border: none;
  background: transparent;
  padding: 12px 12px;
  font-size: 13px;
  color: #8e8e93;
  cursor: pointer;
  position: relative;

  &.active {
    color: #111;
    font-weight: 700;

    &::after {
      content: '';
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 0;
      height: 3px;
      border-radius: 999px;
      background: #111;
    }
  }
}

.token-detail-card {
  border: 1px solid #eceef2;
  border-radius: 16px;
  padding: 14px;
}

.token-detail-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.token-detail-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.token-detail-label {
  font-size: 13px;
  color: #8e8e93;
}

.token-detail-value {
  font-size: 13px;
  font-weight: 600;
  text-align: right;

  &--green {
    color: #1f9d55;
  }

  &--red {
    color: #e44949;
  }
}

.risk-tip {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #eef3ff;
  color: #5b6cff;
  font-size: 12px;
  line-height: 1.5;
}

.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 90;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: rgba(255, 255, 255, 0.96);
  border-top: 1px solid #f0f1f4;
  backdrop-filter: blur(8px);
}

.bottom-bar__ghost,
.bottom-bar__primary {
  height: 48px;
  border: none;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.bottom-bar__ghost {
  background: #f2f4f7;
  color: #111;
}

.bottom-bar__primary {
  background: #3b5ded;
  color: #fff;
  box-shadow: 0 8px 18px rgba(59, 93, 237, 0.25);
}

@media (min-width: 768px) {
  .detail-wrap {
    padding-top: 24px;
  }

  .chart-main {
    height: 380px;
  }
}
</style>
