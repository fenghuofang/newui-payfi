<template>
  <div class="trade-detail-page loading-overlay-wrapper">
    <!-- <LoadingOverlay
      :visible="loading"
      :label="_t18('trade_49')"
      :caption="_t18('trade_69')"
    /> -->
    <NavBarBack
      v-if="isMobile"
      :tokenName="gettokenInfo.tokenInfo.name"
      @share-click="shareDialogRef.open()"
      @starClick="toggleFavorite"
    />
    <VMenu v-else />
    <div class="detail-container">
      <div
        v-if="!isMobile"
        class="flex items-center mb-5"
      >
        <el-page-header
          @back="router.back()"
          :title="_t18('trade_34')"
        >
          <template #content>
            <div class="flex items-center gap-x-4">
              <el-icon
                :color="FavoritedToken ? 'gold' : '#fff'"
                class="cursor-pointer"
                @click="toggleFavorite"
              >
                <Star />
              </el-icon>
            </div>
          </template>
        </el-page-header>
      </div>
      <div
        v-if="tabActive === '1'"
        class="content-section"
      >
        <!-- Portfolio Value Card -->
        <div class="portfolio-value-card ">
          <div class="portfolio-label">{{ _t18('trade_21') }}</div>
          <div class="portfolio-amount">
            {{ isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketPriceChange.currentPrice ? parseFloat(marketPriceChange.currentPrice).toFixed(4) : gettokenInfo.price.toFixed(4) }} SATS
            <!-- BK2/BK2 使用市场 API 的涨跌幅 -->
            <template v-if="isMarketKlineToken(gettokenInfo.tokenInfo.name)">
              <span
                v-if="marketPriceChange.changePercent && parseFloat(marketPriceChange.changePercent) >= 0"
                class="c-[#16CE7B] ml-2 text-14px"
              >
                +{{ parseFloat(marketPriceChange.changePercent).toFixed(2) }}%
              </span>
              <span
                v-else-if="marketPriceChange.changePercent && parseFloat(marketPriceChange.changePercent) < 0"
                class="c-[#C3193C] ml-2 text-14px"
              >
                {{ parseFloat(marketPriceChange.changePercent).toFixed(2) }}%
              </span>
              <span v-else class="c-[#999] ml-2 text-14px">--</span>
            </template>
            <!-- 其他代币使用合约返回的 price24h -->
            <template v-else>
              <span
                v-if="gettokenInfo.price24h >= 0"
                class="c-[#16CE7B] ml-2 text-14px"
              >
                +{{ gettokenInfo.price24h }}%
              </span>
              <span
                v-else
                class="c-[#C3193C] ml-2 text-14px"
              >
                {{ gettokenInfo.price24h }}%
              </span>
            </template>
          </div>
        </div>

        <!-- K-Line Chart with Controls -->
        <div class="chart-wrapper">
          <!-- Chart Header with Price -->
          <div class="flex items-center justify-between">
            <div class="chart-price-info">
              <div class="chart-token-icon">
                <img
                  v-if="gettokenInfo.tokenInfo.iconUrl && gettokenInfo.tokenInfo.iconUrl[0]"
                  :src="gettokenInfo.tokenInfo.iconUrl[0]"
                  alt=""
                  class="chart-icon-img"
                />
                <div
                  v-else
                  class="chart-icon-placeholder"
                >
                  {{ transformFirstChar(gettokenInfo.tokenInfo.name) }}
                </div>
              </div>
              <div class="chart-price-text">
                <div class="chart-price-value">
                  {{ isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketPriceChange.currentPrice ? parseFloat(marketPriceChange.currentPrice).toFixed(4) : gettokenInfo.price.toFixed(4) }} SATS
                </div>
                <div class="chart-token-name">
                  ≈ {{ (satoshiToBTC(isMarketKlineToken(gettokenInfo.tokenInfo.name) && marketPriceChange.currentPrice ? parseFloat(marketPriceChange.currentPrice) : gettokenInfo.price) * btcPrice).toFixed(8) }} USDT
                </div>
              </div>
            </div>

            <!-- Chart Type Toggle (Top Right) -->
            <div class="chart-type-toggle">
              <button
                :class="['toggle-btn', { active: chartType === 'candle' }]"
                @click="chartType = 'candle'"
              >
                <img
                  src="@/assets/imgs/Candlecon.png"
                  :alt="_t18('trade_candle')"
                />
              </button>
              <button
                :class="['toggle-btn', { active: chartType === 'line' }]"
                @click="chartType = 'line'"
              >
                <img
                  src="@/assets/imgs/DiagramIcon.png"
                  :alt="_t18('trade_line')"
                />
              </button>
            </div>
          </div>

          <!-- Chart Container -->
          <div class="chart-main">
            <!-- K线图 (蜡烛图) -->
            <KLineChart
              v-if="chartType === 'candle'"
              :resolution-minutes="Number(selectedRange)"
              :token-name="gettokenInfo.tokenInfo.name"
              :key="`candle-${selectedRange}-${myObject}`"
            />
            <!-- 折线图 -->
            <LineChart
              v-else-if="chartType === 'line'"
              :resolution-minutes="Number(selectedRange)"
              :token-name="gettokenInfo.tokenInfo.name"
              :key="`line-${selectedRange}-${myObject}`"
            />
          </div>

          <!-- Time Range Selector -->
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
        </div>

        <!-- Liquidity Button -->
        <div
          class="liquidity-btn"
          @click="swapDialogRefopen"
        >
          <span>{{ _t18('header_1') }}</span>
        </div>

        <!-- Key Statistics -->
        <div class="statistics-section">
          <div class="section-header">
            <h3 class="section-title">{{ _t18('trade_46') }}</h3>
            <span
              class="view-all"
              @click="tabActive = '2'"
              >{{ _t18('trade_47') }}</span
            >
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
              <div class="stat-value">{{ Number(gettokenInfo.buyTxCount) + Number(gettokenInfo.sellTxCount) }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">{{ _t18('trade_26') }}</div>
              <div class="stat-value">{{ getTempYearMonthDay(Number(gettokenInfo.tokenInfo.created_time) / 1000000) }}</div>
            </div>
          </div>
        </div>

        <!-- Token Detail Tabs 数据需接口返回-->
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
            <!-- Liquidity -->
            <div
              v-if="detailTabActive === 'liquidity'"
              class="token-detail-list"
            >
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_57') }}</span>
                <span class="token-detail-value">{{ AmmPoolInfo.btcReserve }} SATS</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_58') }}</span>
                <span class="token-detail-value">{{ FROMATNUMBER(satoshiToBTC(Number(AmmPoolInfo.tokenReserve))) }} </span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_59') }}</span>
                <span class="token-detail-value token-detail-value--green">{{liquidityInfo.addBtcAmount}} BTC</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_60') }}</span>
                <span class="token-detail-value token-detail-value--red">{{liquidityInfo.removeBtcAmount}} BTC</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_61') }}</span>
                <span class="token-detail-value">{{ _t18('common_yes') }}</span>
              </div>
            </div>
            <!-- Trading -->
            <div
              v-else-if="detailTabActive === 'trading'"
              class="token-detail-list"
            >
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
            <!-- Token Info -->
            <div
              v-else-if="detailTabActive === 'tokenInfo'"
              class="token-detail-list"
            >
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_66') }}</span>
                <span class="token-detail-value">{{ FROMATNUMBER(Number(gettokenInfo.supply)) }}</span>
              </div>
              <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_67') }}</span>
                <span class="token-detail-value">{{ getTempYearMonthDay(Number(gettokenInfo.tokenInfo.created_time) / 1000000) }}</span>
              </div>
              <!-- <div class="token-detail-row">
                <span class="token-detail-label">{{ _t18('trade_68') }}</span>
                <span class="token-detail-value">48/27</span>
              </div> -->
            </div>
          </div>
        </div>

        <!-- Details Section -->
        <div class="details-section">
          <h3 class="section-title">{{ _t18('trade_22') }}</h3>
          <div class="details-content">
            {{ describe || gettokenInfo.tokenInfo.description }}
          </div>
        </div>
      </div>
      <div
        v-if="tabActive === '2'"
        class="content-section"
      >
        <!-- Trade History -->
        <!-- <h3 class="section-title mb-4" style="margin-left: 8px;">{{ _t18('trade_27') }}</h3> -->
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
          <div
            class="history-table"
            ref="historyTableRef"
            @scroll="handleHistoryScroll"
          >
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
              <span
                class="history-col"
                :class="getHistoryTypeClass(v)"
              >
                {{ getHistoryTypeLabel(v) }}
              </span>
              <span :class="getHistoryTypeClass(v)" class="history-col">{{ getHistoryAmount(v) }}</span>
              <span v-if="activeHistoryTab !== 'liquidity'" :class="getHistoryTypeClass(v)" class="history-col">{{ getHistoryPrice(v) }}</span>
              <span :class="getHistoryTypeClass(v)" class="history-col">{{ formatStringWithPlaceholder(v.trader.toString(), 3, 3) }}</span>
              <span :class="getHistoryTypeClass(v)" class="history-col">{{ getTempHourMinuteSechond(Number(v.timestamp) / 1000000) }}</span>
            </div>
            <!-- 加载提示 -->
            <div
              v-if="historyLoading"
              class="history-loading"
            >
              <span>{{ _t18('trade_loading') }}</span>
            </div>
            <div
              v-else-if="!historyHasMore && HistoryList.length > 0"
              class="history-no-more"
            >
              <span>{{ _t18('trade_no_more') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ShareDialog ref="shareDialogRef" />
    <SwapDialog
      ref="swapDialogRef"
      @setTrade="setTradeF"
    />
  </div>
</template>

<script setup>
import NavBarBack from './components/NavBarBack.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen'
import { ref, onMounted, onUnmounted, provide, nextTick, watch } from 'vue'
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
const liquidityInfo = ref({
  addBtcAmount: 0,
  removeBtcAmount: 0,
  highestPrice: 0,
  lowestPrice: 0,
  openingPrice: 0,
})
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
  if (tabActive.value !== '2' || !historyHasMore.value || historyLoading.value) return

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
  if (newVal === '2') {
    // 切换到历史记录 tab 时，如果列表为空则加载
    if (HistoryList.value.length === 0) {
      await resetHistoryPagination()
    } else {
      await fillHistoryUntilScrollable()
    }
  }
})

watch(activeHistoryTab, () => {
  if (tabActive.value === '2') {
    resetHistoryPagination()
  }
})
</script>

<style scoped lang="scss">
// Page Container
.trade-detail-page {
  min-height: 100vh;
  background-color: #ffffff;
  overflow-x: hidden;
  overflow-y: auto;
  // padding-bottom: 80px;
}

.detail-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 16px;
  // padding-top: 76px; // 56px navbar + 20px spacing

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px; // 64px navbar + 40px spacing
  }
}

// Content Section
.content-section {
  margin-top: 0;
  height: calc(100vh - 215px);

  @media (min-width: 768px) {
    margin-top: 20px;
  }
}

// Portfolio Value Card (Top Card)
.portfolio-value-card {
  padding: 50px 0 24px 0;

  @media (min-width: 768px) {
    padding: 28px 0;
  }
}

.portfolio-label {
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 12px;
}

.portfolio-amount {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.1;
  letter-spacing: -0.8px;
  margin-bottom: 8px;

  @media (min-width: 768px) {
    font-size: 42px;
  }
}

.portfolio-change {
  font-size: 12px;
  font-weight: 600;

  .change-positive {
    color: #22c55e;
  }

  .change-negative {
    color: #ef4444;
  }
}

// Chart Wrapper (New Design)
.chart-wrapper {
  position: relative;
  padding: 18px;
  background:
    linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid rgba(226, 232, 240, 0.9);
  border-radius: 24px;
  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.06),
    0 2px 10px rgba(15, 23, 42, 0.03);
  margin-bottom: 24px;
}

// Chart Price Info (Top Left)
.chart-price-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.chart-token-icon {
  flex-shrink: 0;
}

.chart-icon-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.chart-icon-placeholder {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffa941 0%, #ff8c00 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
}

.chart-price-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.chart-price-value {
  font-size: 16px;
  font-weight: 700;
  color: #1f2937;
  line-height: 1.1;
  letter-spacing: -0.5px;

  @media (min-width: 768px) {
    font-size: 32px;
  }
}

.chart-token-name {
  font-size: 14px;
  color: #6b7280;
  font-weight: 400;
}

// Chart Type Toggle (Top Right)
.chart-type-toggle {
  display: flex;
  gap: 6px;
  z-index: 10;
  padding: 4px;
  background: rgba(248, 250, 252, 0.88);
  border: 1px solid rgba(226, 232, 240, 0.95);
  border-radius: 14px;
  backdrop-filter: blur(10px);
}

.toggle-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background-color: transparent;
  border: 1px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
  overflow: hidden;

  img {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }

  &:hover {
    background-color: #ffffff;
    border-color: rgba(167, 139, 250, 0.3);
    box-shadow: 0 6px 16px rgba(139, 92, 246, 0.12);
  }

  &.active {
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    border-color: transparent;
    box-shadow: 0 10px 22px rgba(124, 58, 237, 0.28);

    img {
      filter: brightness(0) invert(1);
    }
  }
}

// Chart Main Container
.chart-main {
  height: 420px;
  margin: 18px 0 12px;
  padding: 0;
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(248, 250, 252, 0.98) 100%);
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);

  @media (min-width: 768px) {
    height: 460px;
  }
}

// Time Range Selector (Bottom)
.time-range-selector {
  display: flex;
  gap: 10px;
  justify-content: center;
  padding-top: 18px;
  margin-top: 4px;
  border-top: none;
  flex-wrap: wrap;
}

.range-btn {
  padding: 10px 18px;
  border-radius: 24px;
  background-color: #f8fafc;
  border: 1px solid rgba(226, 232, 240, 0.95);
  font-size: 14px;
  font-weight: 600;
  color: #475569;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 60px;

  &:hover {
    background-color: #ffffff;
    border-color: rgba(167, 139, 250, 0.45);
    color: #7c3aed;
  }

  &.active {
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    color: #ffffff;
    border-color: transparent;
    box-shadow: 0 10px 22px rgba(139, 92, 246, 0.24);
  }
}

// Old Chart Container (Keep for compatibility)
.chart-container {
  margin-bottom: 24px;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
  height: 420px;
}

// Liquidity Button
.liquidity-btn {
  width: 100%;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(139, 92, 246, 0.25);

  span {
    font-size: 17px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: 0.3px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(139, 92, 246, 0.35);
  }

  &:active {
    transform: translateY(0);
  }
}

// Statistics Section
.statistics-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  font-weight: 600;
  font-size: 20px;
  color: #121212;
  margin: 0;
}

.view-all {
  font-weight: 400;
  font-size: 14px;
  color: #7d41ff;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #7c3aed;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.stat-card {
  padding: 8px 12px;
  height: 65px;
  background-color: #f5f5f5;
  border-radius: 12px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);

  &:hover {
    background-color: #f3f4f6;
    transform: translateY(-2px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }
}

.stat-label {
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  word-break: break-word;
}

// Details Section
.token-detail-nav {
  margin-bottom: 24px;
}

.token-detail-tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 16px;
  padding: 4px;
  background-color: #f9fafb;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
}

.token-detail-tab {
  flex: 1;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #9ca3af;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: #6b7280;
  }

  &.active {
    background-color: #ffffff;
    color: #111;
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
}

.token-detail-card {
  padding: 20px;
  background-color: #fff;
  border-radius: 16px;
  border: 1px solid #f0f0f0;
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
}

.token-detail-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.token-detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.token-detail-label {
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
}

.token-detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #111;

  &--green {
    color: #22c55e;
  }

  &--red {
    color: #ef4444;
  }
}

.details-section {
  margin-bottom: 24px;
}

.history-tabs {
  display: flex;
  gap: 4px;
  margin: 0 8px 16px;
  padding: 4px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 18px;
  border: 1px solid rgba(129, 140, 248, 0.25);
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.08),
    inset 0 4px 12px rgba(99, 102, 241, 0.1);
  position: sticky;
  top: 80px;
  z-index: 50;
  backdrop-filter: blur(10px);
}

.history-tab {
  flex: 1;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 500;
  color: #9ca3af;
  background: transparent;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: #6b7280;
  }

  &.active {
    background-color: #ffffff;
    color: #111;
    font-weight: 600;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
}

.details-content {
  font-size: 14px;
  line-height: 1.6;
  color: #4b5563;
  margin-top: 12px;
}

// History Section
.history-section {
  margin-top: 8px;
  padding: 16px;
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
    margin-top: 76px;
}

.history-table {
  overflow-x: auto;
  overflow-y: auto;
  min-height: 500px;
  height: calc(100vh - 250px);
  max-height: 930px;
  position: relative;

  @media (max-width: 767px) {
    height: calc(100vh - 190px);
    min-height: 500px;
  }
}

.history-header,
.history-row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  padding: 12px 0;
  min-width: 500px;
}

.history-grid-four {
  grid-template-columns: repeat(4, 1fr);
  min-width: 400px;
}

.history-header {
  border-bottom: 2px solid #e5e7eb;
  font-weight: 600;
  color: #6b7280;
  font-size: 13px;
}

.history-row {
  border-bottom: 1px solid #f3f4f6;
  font-size: 14px;
  color: #1f2937;

  &:last-child {
    border-bottom: none;
  }
}

.history-col {
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trade-buy {
  color: #22c55e;
  font-weight: 600;
}

.trade-sell {
  color: #ef4444;
  font-weight: 600;
}

.history-loading,
.history-no-more {
  padding: 20px;
  text-align: center;
  color: #6b7280;
  font-size: 14px;
}

.history-loading {
  color: #8b5cf6;
}

.token-header-info {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.token-header-name {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
}

// Reusable token icon styles for Tab 2
.token-icon-wrapper {
  flex-shrink: 0;
}

.token-icon-img {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
}

.token-icon-placeholder {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffa941 0%, #ff8c00 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 24px;
  font-weight: 700;
}

.token-description {
  font-size: 14px;
  line-height: 1.6;
  color: #4b5563;
  margin-bottom: 20px;
}

.token-links {
  margin-bottom: 24px;
}

.token-link {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;

  .link-label {
    color: #6b7280;
    font-weight: 500;
  }

  .link-value {
    color: #8b5cf6;
    word-break: break-all;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.subsection-title {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 24px 0 16px 0;
}

// Override Element Plus Tabs
:deep(.el-tabs) {
  .el-tabs__item {
    color: #6b7280;
    font-weight: 500;
  }

  .el-tabs__item.is-active {
    color: #8b5cf6;
  }

  .el-tabs__active-bar {
    background-color: #8b5cf6;
  }

  .el-tabs__nav-wrap:after {
    height: 1px;
    background-color: #e5e7eb;
  }
}

:deep(.el-page-header) {
  .el-page-header__back {
    color: #1f2937;
  }

  .el-page-header__title {
    color: #1f2937;
  }
}
</style>
