<template>
  <div class="trade-page">
  <LoadingOverlay :visible="loading" :label="_t18('trade_77')" :caption="_t18('trade_78')" />
    <VNavBar
      v-if="isMobile"
      @searchTokens="getsearchTokens"
    />
    <VMenu v-else />
    <div
      class="trade-container loading-overlay-wrapper"
    >
      <!-- Search Bar -->
      <div class="search-container">
        <div class="search-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        <input 
          v-model="searchValue"
          @input="handleSearch"
          type="text" 
          :placeholder="_t18('trade_86')" 
          class="search-input"
        />
      </div>

      <!-- 市场概览 -->
      <div class="stats-bar">
        <div class="stats-bar__item">
          <em>{{ _t18('trade_87') }}</em>
          <strong>{{ marketOverview.mcap }}</strong>
        </div>
        <div class="stats-bar__item">
          <em>{{ _t18('trade_88') }}</em>
          <strong>{{ marketOverview.volume }}</strong>
        </div>
        <div class="stats-bar__item">
          <em>{{ _t18('trade_89') }}</em>
          <strong>{{ marketOverview.projects }}</strong>
        </div>
      </div>

      <div v-if="isMobile">
        <div class="list-head">
          <div class="list-head__left">
            <h3>{{ _t18('trade_90') }}</h3>
            <span>{{ total }}</span>
          </div>
          <div class="list-head__tag">
            <i></i>
            {{ _t18('trade_91') }}
          </div>
        </div>

        <div class="list-cols">
          <span>{{ _t18('trade_92') }}</span>
          <span>{{ _t18('trade_93') }}</span>
          <span>{{ _t18('trade_94') }}</span>
        </div>

        <div class="token-list">
          <div
            v-for="(item, index) in tableData"
            :key="index"
            class="token-row"
            @click="rowClick(item)"
          >
            <div class="token-row__id">
              <div class="token-row__icon">
                <img
                  v-if="item.tokenInfo.iconUrl && item.tokenInfo.iconUrl.length > 0"
                  :src="item.tokenInfo.iconUrl[0]"
                  alt=""
                />
                <div v-else class="token-row__placeholder">
                  {{ transformFirstChar(item.tokenInfo.name) }}
                </div>
              </div>
              <div class="token-row__meta">
                <strong>{{ item.tokenInfo.symbol || item.tokenInfo.name }}</strong>
                <em>{{ formatTokenMcap(item) }} · {{ formatCreatedTime(item.tokenInfo?.created_time) }}</em>
              </div>
            </div>

            <div class="token-row__price">
              <strong>{{ formatTokenUsd(item) }}</strong>
              <em>{{ formatTokenSats(item) }}</em>
            </div>

            <div class="token-row__change">
              <span :class="['change-pill', getChangeClass(item.price24h)]">
                {{ formatPercentWithToken(item.price24h, item.tokenInfo?.symbol || item.tokenInfo?.name) }}
              </span>
            </div>
          </div>
        </div>

        <div class="pager">
          <el-pagination
            :default-page-size="pageSize"
            v-model:current-page="pageNum"
            @prev-click="prevClick"
            @next-click="nextClick"
            background
            layout="prev, pager, next"
            :total="total"
          />
        </div>
      </div>
      <div v-else class="desktop-trade">
        <div class="desktop-table">
          <div class="desktop-table-header">
            <div class="desktop-cell desktop-cell--rank">#</div>
            <div class="desktop-cell desktop-cell--token">{{_t18('trade_1')}}</div>
            <div class="desktop-cell desktop-cell--price">{{ _t18('trade_21') }}</div>
            <div class="desktop-cell desktop-cell--change">{{ _t18('trade_82') }}</div>
            <div class="desktop-cell desktop-cell--change">{{ _t18('trade_83') }}</div>
            <div class="desktop-cell desktop-cell--change">{{ _t18('trade_84') }}</div>
            <div class="desktop-cell desktop-cell--marketcap">{{ _t18('trade_85') }}</div>
            <div class="desktop-cell desktop-cell--volume">{{ _t18('trade_4') }}</div>
            <div class="desktop-cell desktop-cell--supply">{{_t18('trade_5')}}</div>
            <div class="desktop-cell desktop-cell--supply">{{ _t18('trade_52') }}</div>
            
          </div>

          <div class="desktop-table-body">
            <div
              v-for="(item, index) in tableData"
              :key="index"
              class="desktop-row"
              @click="rowClick(item)"
            >
              <div class="desktop-cell desktop-cell--rank">
                {{ getRank(index) }}
              </div>

              <div class="desktop-cell desktop-cell--token">
                <div class="token-info">
                  <div class="token-icon">
                    <img
                      v-if="item.tokenInfo.iconUrl && item.tokenInfo.iconUrl.length > 0"
                      :src="item.tokenInfo.iconUrl[0]"
                      alt=""
                    />
                    <div v-else class="crypto-icon-placeholder desktop">
                      {{ transformFirstChar(item.tokenInfo.name) }}
                    </div>
                  </div>
                  <div class="token-meta">
                    <div class="token-name">{{ item.tokenInfo.name }}</div>
                    <div class="token-symbol">{{ item.tokenInfo.symbol || item.tokenInfo.name.substring(0, 3).toUpperCase() }}</div>
                  </div>
                </div>
              </div>

              <div class="desktop-cell desktop-cell--price">
                {{ formatPrice(item.price) }}SATS
              </div>

              <div class="desktop-cell desktop-cell--change">
                <span :class="['change-badge', getChangeClass(item.price5m)]">
                  {{ formatPercentWithToken(item.price5m, item.tokenInfo?.name) }}
                </span>
              </div>

              <div class="desktop-cell desktop-cell--change">
                <span :class="['change-badge', getChangeClass(item.price1h)]">
                  {{ formatPercentWithToken(item.price1h, item.tokenInfo?.name) }}
                </span>
              </div>

              <div class="desktop-cell desktop-cell--change">
                <span :class="['change-badge', getChangeClass(item.price6h)]">
                  {{ formatPercentWithToken(item.price6h, item.tokenInfo?.name) }}
                </span>
              </div>
              <div class="desktop-cell desktop-cell--change">
                <span :class="['change-badge', getChangeClass(item.price24h)]">
                  {{ formatPercentWithToken(item.price24h, item.tokenInfo?.name) }}
                </span>
              </div>

              <div class="desktop-cell desktop-cell--volume">
                {{ satoshiToBTC(Number(item.tradingVolume)) }}
              </div>

              <div class="desktop-cell desktop-cell--supply">
                {{ Number(item.buyTxCount) + Number(item.buyTxCount) }}
              </div>

              <div class="desktop-cell desktop-cell--chart">
                <svg width="100" height="36" viewBox="0 0 66 33" fill="none">
                  <path 
                    :d="generateChartPath(item.kline7d)" 
                    :stroke="getChangeColor(item.kline7d)" 
                    stroke-width="2" 
                    fill="none"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <!-- #1C60FD -->
        <div class="desktop-pagination">
          <el-pagination
            :default-page-size="pageSize"
            v-model:current-page="pageNum"
            @prev-click="prevClick"
            @next-click="nextClick"
            background
            layout="prev, pager, next"
            :total="total"
          />
        </div>
      </div>
    </div>

    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, onActivated, onDeactivated } from 'vue'
import VMenu from '@/components/VMenu/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR } = useWeb3()
import { getTemp } from '@/utils/index'
import { getData } from '@/utils/request.js'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const { isMobile } = useScreen()
const router = useRouter()
const total = ref(10) //总页数
const pageSize = ref(100) //条数
const pageNum = ref(1) //页数
const tableData = ref([])
const loading = ref(false)
const searchValue = ref('')
const btcPrice = ref(0)
let searchTimeout = null

const satsToUsd = (sats) => {
  const btc = Number(satoshiToBTC(Number(sats) || 0))
  if (!Number.isFinite(btc) || !btcPrice.value) return null
  return btc * btcPrice.value
}

const formatCreatedTime = (time) => {
  const raw = Number(time)
  if (!Number.isFinite(raw) || raw <= 0) return '--'
  const ms = raw > 1e15 ? raw / 1e6 : raw > 1e12 ? raw / 1e3 : raw
  const diff = Date.now() - ms
  if (!Number.isFinite(diff) || diff < 0) return '--'
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${Math.max(mins, 1)}分钟前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}小时前`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}天前`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}月前`
  return `${Math.floor(months / 12)}年前`
}

const fetchBTCPrice = async () => {
  try {
    const response = await getData('/v1/btc/price')
    if (response?.price) btcPrice.value = parseFloat(response.price)
  } catch (e) {}
}

const prevClick = async () => {
  getLsit()
}
const nextClick = async () => {
  getLsit()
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
const rowClick = async (item) => {

  // 检查 canisterId 是否是 Principal 实例
  if (item.tokenInfo.canisterId instanceof Principal) {
  } else {
    item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfo.canisterId._arr) // 转换为 Principal
  }
  // 确保可以调用 toText()
  const canisterIdText = item.tokenInfo.canisterId.toText()
  if (Object.keys(item.tokenInfo.tokenState)[0] == 'Trading') {
    router.push({
      path: '/tradeDetail', // 路由地址
      query: { id: canisterIdText }, // 查询参数
    })
  } else {
    router.push({
      path: '/mintDetail', // 路由地址
      query: { id: canisterIdText }, // 查询参数
    })
  }
}
//

//查询接口
const getsearchTokens = async (searchValue) => {
  if (searchValue) {
    loading.value = true

    let ModelContractActor = await ModelContract()

    let obj = {
      offset: [],
      limit: [],
      searchQuery: searchValue,
    }
    let searchLsit = await ModelContractActor.searchTokens(obj)
    if (searchLsit) {
      total.value = Number(searchLsit.total)
      tableData.value = searchLsit.items
      await applyMarketTokenData(tableData.value)
      loading.value = false
    }
  } else {
    getLsit()
  }
}

const getLsit = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let obj = [
    {
      limit: [pageSize.value * pageNum.value], // ?Nat, Some(100)
      offset: [pageNum.value - 1], // ?Nat, Some(0)
      sortBy: [], // ?variant, Some(#price24h)
      sortDirection: [{ desc: null }], // ?variant, Some(#desc)
    },
  ]

  let userLsit = await ModelContractActor.getTokenList(obj)
  if (userLsit) {
    total.value = Number(userLsit.total)
    tableData.value = userLsit.items

    await applyMarketTokenData(tableData.value)

    // LV 第一，BK2 第二，其余保持原有相对顺序
    const tokenRank = (symbol) => {
      if (symbol === 'LV') return 0
      if (symbol === 'BK2') return 1
      return 2
    }
    tableData.value.sort(
      (a, b) => tokenRank(a.tokenInfo?.symbol) - tokenRank(b.tokenInfo?.symbol),
    )
    loading.value = false
  } else {
    loading.value = false
    ElMessage({
      message: userLsit.err,
      type: 'warning',
    })
  }
}

// Handle search input with debounce
const handleSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    getsearchTokens(searchValue.value)
  }, 500)
}

// Generate chart path based on kline7d data (66x33)
const generateChartPath = (kline7d) => {
  // 如果没有数据或数据为空，返回默认路径
  if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
    return "M 0,16.5 L 66,16.5" // 返回一条水平线
  }

  // 处理嵌套数组结构：kline7d[0] 才是实际的数据数组
  let dataArray = kline7d
  if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
    dataArray = kline7d[0]
  }

  if (!dataArray || dataArray.length === 0) {
    return "M 0,16.5 L 66,16.5"
  }

  const width = 66
  const height = 33
  const padding = 2 // 上下留一些边距

  // 通用收盘价解析：兼容对象/数组结构
  const getCloseValue = (item) => {
    if (!item) return null

    // 数组结构：[ts, open, high, low, close]
    if (Array.isArray(item)) {
      const close = item[4]
      const n = Number(close)
      return Number.isFinite(n) ? n : null
    }

    // 对象结构：{ close: ... }
    if (typeof item === 'object' && 'close' in item) {
      const value = item.close
      const n = typeof value === 'bigint' ? Number(value) : Number(value)
      return Number.isFinite(n) ? n : null
    }

    return null
  }

  // 提取所有合法收盘价
  const closes = dataArray
    .map(getCloseValue)
    .filter((val) => val !== null)

  if (closes.length === 0) {
    return "M 0,16.5 L 66,16.5"
  }

  // 找到最小值和最大值，用于归一化
  const minPrice = Math.min(...closes)
  const maxPrice = Math.max(...closes)
  const priceRange = maxPrice - minPrice || 1 // 避免除零

  // 计算每个点的坐标
  const points = closes.map((close, index) => {
    const x = closes.length === 1 ? width / 2 : (index / (closes.length - 1)) * width
    // Y坐标：价格越高，Y值越小（SVG坐标系，Y轴向下）
    const normalizedPrice = (close - minPrice) / priceRange
    const y = height - padding - normalizedPrice * (height - padding * 2)
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return null
    }
    return { x, y }
  }).filter(Boolean)

  if (points.length === 0) {
    return "M 0,16.5 L 66,16.5"
  }

  // 生成 SVG 路径
  if (points.length === 1) {
    return `M ${points[0].x},${points[0].y}`
  }

  let path = `M ${points[0].x},${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    path += ` L ${points[i].x},${points[i].y}`
  }

  return path
}

// Get change color for chart based on kline7d data (绿色=上涨，红色=下跌)
const getChangeColor = (kline7d) => {
  // 如果没有数据或数据为空，返回默认颜色
  if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
    return '#6b7280' // 灰色
  }

  // 处理嵌套数组结构：kline7d[0] 才是实际的数据数组
  let dataArray = kline7d
  if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
    dataArray = kline7d[0]
  }

  if (!dataArray || dataArray.length === 0) {
    return '#6b7280'
  }

  // 通用收盘价解析：与 generateChartPath 保持一致
  const getCloseValue = (item) => {
    if (!item) return null

    if (Array.isArray(item)) {
      const close = item[4]
      const n = Number(close)
      return Number.isFinite(n) ? n : null
    }

    if (typeof item === 'object' && 'close' in item) {
      const value = item.close
      const n = typeof value === 'bigint' ? Number(value) : Number(value)
      return Number.isFinite(n) ? n : null
    }

    return null
  }

  // 获取第一个和最后一个合法收盘价
  const firstClose = getCloseValue(dataArray[0])
  const lastClose = getCloseValue(dataArray[dataArray.length - 1])

  if (firstClose === null || lastClose === null) {
    return '#6b7280'
  }

  // 如果最后一个价格大于第一个价格，显示绿色（上涨），否则显示红色（下跌）
  return lastClose >= firstClose ? '#22c55e' : '#ef4444'
}

const getRank = (index) => {
  return (pageNum.value - 1) * pageSize.value + index + 1
}

const formatPercent = (value) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return '--'
  if (numericValue === 0) return '0.00%'
  const sign = numericValue > 0 ? '+' : ''
  return `${sign}${numericValue.toFixed(2)}%`
}

// 判断是否为市场代币(BK2)
const isMarketToken = (tokenName) => ['BK2'].includes(String(tokenName || '').toUpperCase())

// 获取市场代币(BK2)的价格和24小时涨跌幅
const fetchMarketPriceChange = async (tokenName) => {
  if (!isMarketToken(tokenName)) return null
  try {
    const symbol = String(tokenName).toUpperCase()
    const response = await getData(`/v1/market/price/change?symbol=${encodeURIComponent(symbol)}`)
    if (response) {
      const currentPrice = Number(response.currentPrice)
      const changePercent = Number(response.changePercent)
      return {
        currentPrice: Number.isFinite(currentPrice) ? currentPrice : null,
        changePercent: Number.isFinite(changePercent) ? changePercent : null,
      }
    }
  } catch (error) {
  }
  return null
}

// 获取市场代币(BK2)的7天K线数据用于迷你图表
const fetchMarketKline7d = async (tokenName) => {
  if (!isMarketToken(tokenName)) return null
  try {
    const symbol = String(tokenName).toUpperCase()
    // 获取7天数据，每小时一个点: 7天 * 24小时 = 168条
    const response = await getData(`/v1/market/kline?symbol=${encodeURIComponent(symbol)}&interval=1h&limit=168`)
    if (Array.isArray(response)) return response
    if (Array.isArray(response?.candles)) return response.candles
    if (Array.isArray(response?.data)) return response.data
    if (Array.isArray(response?.data?.candles)) return response.data.candles
  } catch (error) {
  }
  return null
}

const applyMarketTokenData = async (list) => {
  if (!Array.isArray(list) || list.length === 0) return

  for (const item of list) {
    const tokenName = item?.tokenInfo?.symbol || item?.tokenInfo?.name
    if (!isMarketToken(tokenName)) continue

    const [marketData, kline7d] = await Promise.all([
      fetchMarketPriceChange(tokenName),
      fetchMarketKline7d(tokenName),
    ])

    if (marketData?.currentPrice !== null) {
      item.price = marketData.currentPrice
    }
    if (marketData?.changePercent !== null) {
      item.price24h = marketData.changePercent
    }
    if (kline7d !== null) {
      item.kline7d = kline7d
    }
  }
}

// 针对 BK2 的涨跌幅格式化（保留4位小数）
const formatPercentWithToken = (value, tokenName) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return '--'
  const isBk2Token = ['BK2'].includes(String(tokenName || '').toUpperCase())
  const decimals = isBk2Token ? 4 : 2
  if (numericValue === 0) return `0.${'0'.repeat(decimals)}%`
  const sign = numericValue > 0 ? '+' : ''
  return `${sign}${numericValue.toFixed(decimals)}%`
}

const getChangeClass = (value) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue) || numericValue === 0) return 'neutral'
  return numericValue > 0 ? 'positive' : 'negative'
}

const formatPrice = (value) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return '--'
  if (numericValue === 0) return '$0.00'
  if (Math.abs(numericValue) >= 1) {
    return `$${numericValue.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
  }
  return `$${numericValue.toFixed(6)}`
}

const formatNumberWithSuffix = (value) => {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return '--'
  const abs = Math.abs(numericValue)
  if (abs >= 1e9) return `${(numericValue / 1e9).toFixed(2)}B`
  if (abs >= 1e6) return `${(numericValue / 1e6).toFixed(2)}M`
  if (abs >= 1e3) return `${(numericValue / 1e3).toFixed(2)}K`
  return numericValue.toFixed(2)
}

const formatMarketValue = (value) => {
  const formatted = formatNumberWithSuffix(value)
  return formatted === '--' ? '--' : `$${formatted}`
}

const formatVolume = (value) => {
  return formatMarketValue(value)
}

const formatSupply = (item) => {
  if (!item || !item.tokenInfo) return '--'
  const rawSupply = item.tokenInfo.max_supply || item.tokenInfo.collateral || 0
  const formatted = formatNumberWithSuffix(rawSupply)
  return formatted === '--'
    ? '--'
    : `${formatted} ${item.tokenInfo.symbol || ''}`.trim()
}

const marketOverview = computed(() => {
  let mcapSats = 0
  let volumeSats = 0
  for (const item of tableData.value || []) {
    mcapSats += Number(item.marketcap) || 0
    volumeSats += Number(item.tradingVolume) || 0
  }
  const mcapUsd = satsToUsd(mcapSats)
  const volumeUsd = satsToUsd(volumeSats)
  return {
    mcap: mcapUsd !== null ? formatMarketValue(mcapUsd) : `${formatNumberWithSuffix(satoshiToBTC(mcapSats))} BTC`,
    volume: volumeUsd !== null ? formatMarketValue(volumeUsd) : `${formatNumberWithSuffix(satoshiToBTC(volumeSats))} BTC`,
    projects: String(total.value || 0),
  }
})

const formatTokenUsd = (item) => {
  if (isMarketToken(item?.tokenInfo?.symbol || item?.tokenInfo?.name)) {
    return formatPrice(item.price)
  }
  const usd = satsToUsd(item?.price)
  if (usd === null) return '--'
  if (usd >= 1) return `$${usd.toFixed(2)}`
  if (usd >= 0.01) return `$${usd.toFixed(3)}`
  return `$${usd.toFixed(6)}`
}

const formatTokenSats = (item) => {
  const n = Number(item?.price)
  if (!Number.isFinite(n)) return '--'
  if (isMarketToken(item?.tokenInfo?.symbol || item?.tokenInfo?.name)) {
    return String(n)
  }
  return `${Number(n.toFixed(1))} sats`
}

const formatTokenMcap = (item) => {
  const usd = satsToUsd(item?.marketcap)
  if (usd !== null) return formatMarketValue(usd)
  const btc = Number(satoshiToBTC(Number(item?.marketcap) || 0))
  return Number.isFinite(btc) ? `${btc.toFixed(4)} BTC` : '--'
}

onMounted(() => {
  fetchBTCPrice()
  getLsit()
})

// 定义定时器变量
let refreshInterval = null

// 组件激活时调用
onActivated(() => {
  // 组件被激活时立即刷新数据
  getLsit()
  
  // 设置定时器，每10秒刷新一次数据
  refreshInterval = setInterval(() => {
    getLsit()
  }, 10000)
})

// 组件失活时调用
onDeactivated(() => {
  // 清除定时器
  if (refreshInterval) {
    clearInterval(refreshInterval)
    refreshInterval = null
  }
})
</script>

<style scoped lang="scss">
.trade-page {
  min-height: 100vh;
  overflow-x: hidden;
  overflow-y: auto;
  background-color: #ffffff;
  padding-bottom: 100px;
}

.trade-container {
  width: 100%;
  max-width: 1648px;
  margin: 0 auto;
  padding: 12px 16px 24px;

  @media (min-width: 768px) {
    padding: 28px 32px;
    max-width: 1120px;
  }

  @media (min-width: 1024px) {
    max-width: 1280px;
  }
}

.search-container {
  position: relative;
  width: 100%;
  margin-bottom: 12px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #98a2b3;
  pointer-events: none;
  z-index: 2;
}

.search-input {
  width: 100%;
  height: 44px;
  padding: 0 16px 0 42px;
  border: none;
  border-radius: 999px;
  font-size: 14px;
  outline: none;
  background: #f2f4f7;
  color: #0f172a;
  box-sizing: border-box;

  &::placeholder {
    color: #98a2b3;
  }

  &:focus {
    box-shadow: 0 0 0 2px rgba(54, 89, 223, 0.15);
  }
}

.stats-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 14px 10px;
  margin-bottom: 18px;
  border-radius: 16px;
  background: #eaf1ff;
}

.stats-bar__item {
  text-align: center;

  em {
    display: block;
    font-style: normal;
    font-size: 11px;
    color: #667085;
  }

  strong {
    display: block;
    margin-top: 6px;
    font-size: 16px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.02em;
  }
}

.list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.list-head__left {
  display: flex;
  align-items: center;
  gap: 8px;

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 800;
    color: #0f172a;
  }

  span {
    min-width: 22px;
    height: 20px;
    padding: 0 7px;
    border-radius: 999px;
    background: #eef2f8;
    color: #667085;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}

.list-head__tag {
  height: 28px;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  background: #f2f4f7;
  color: #344054;
  font-size: 12px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #3659df;
  }
}

.list-cols {
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.85fr;
  gap: 8px;
  padding: 0 2px 8px;
  color: #98a2b3;
  font-size: 11px;

  span:nth-child(2),
  span:nth-child(3) {
    text-align: right;
  }
}

.token-list {
  display: flex;
  flex-direction: column;
}

.token-row {
  display: grid;
  grid-template-columns: 1.4fr 1fr 0.85fr;
  gap: 8px;
  align-items: center;
  padding: 14px 2px;
  border-bottom: 1px solid #f2f4f7;
  cursor: pointer;

  &:active {
    background: #f8fafc;
  }
}

.token-row__id {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.token-row__icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: #eef2f8;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.token-row__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: #3659df;
  background: #e8efff;
}

.token-row__meta {
  min-width: 0;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 800;
    color: #0f172a;
    line-height: 1.2;
  }

  em {
    display: block;
    margin-top: 4px;
    font-style: normal;
    font-size: 11px;
    color: #98a2b3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.token-row__price {
  text-align: right;

  strong {
    display: block;
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.2;
  }

  em {
    display: block;
    margin-top: 4px;
    font-style: normal;
    font-size: 11px;
    color: #98a2b3;
  }
}

.token-row__change {
  display: flex;
  justify-content: flex-end;
}

.change-pill {
  min-width: 68px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  &.positive {
    background: #e8f8ef;
    color: #12b76a;
  }

  &.negative {
    background: #fef3f2;
    color: #f04438;
  }

  &.neutral {
    background: #f2f4f7;
    color: #667085;
  }
}

.pager {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

// legacy desktop helpers keep below
.crypto-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.crypto-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 12px;
  background-color: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 8px;
  background: rgba(255, 255, 255, 0.75);  
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);

  @media (min-width: 480px) {
    padding: 14px 16px;
    gap: 12px;
  }

  @media (min-width: 768px) {
    padding: 16px 20px;
    border-radius: 16px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    background-color: #f3f4f6;
  }

  &:active {
    transform: translateY(0);
  }
}

// Left Section: Icon + Name
.crypto-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 1 auto;
  min-width: 0;
  max-width: 35%;

  @media (min-width: 480px) {
    gap: 10px;
    max-width: 38%;
  }

  @media (min-width: 640px) {
    gap: 12px;
    max-width: 35%;
  }

  @media (min-width: 768px) {
    max-width: 30%;
  }
}

.crypto-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;

  @media (min-width: 480px) {
    width: 40px;
    height: 40px;
  }

  @media (min-width: 768px) {
    width: 48px;
    height: 48px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.crypto-icon-placeholder {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFA941 0%, #FF8C00 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;

  @media (min-width: 480px) {
    width: 40px;
    height: 40px;
    font-size: 18px;
  }

  @media (min-width: 768px) {
    width: 48px;
    height: 48px;
    font-size: 20px;
  }
}

.crypto-name {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.name-text {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (min-width: 480px) {
    font-size: 15px;
  }

  @media (min-width: 768px) {
    font-size: 16px;
  }
}

.ticker-text {
  font-size: 12px;
  font-weight: 400;
  color: #6b7280;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (min-width: 480px) {
    font-size: 12px;
  }

  @media (min-width: 768px) {
    font-size: 13px;
  }
}

// Middle Section: Chart
.crypto-chart {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  min-width: 66px;
  max-width: 35%;

  @media (min-width: 480px) {
    padding: 0 8px;
  }

  @media (min-width: 640px) {
    padding: 0 12px;
    max-width: 40%;
  }

  @media (min-width: 768px) {
    padding: 0 16px;
    max-width: 48%;
  }

  svg {
    width: 66px;
    height: 33px;
    display: block;
    flex-shrink: 0;
  }
}

// Right Section: Price + Change
.crypto-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex: 0 0 auto;
  min-width: 0;
  max-width: 30%;

  @media (min-width: 480px) {
    gap: 4px;
    max-width: 28%;
  }

  @media (min-width: 640px) {
    max-width: 25%;
  }

  @media (min-width: 768px) {
    max-width: 22%;
  }
}

.desktop-trade {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}

.desktop-table {
  width: 100%;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

.desktop-table-header,
.desktop-row {
  display: grid;
  grid-template-columns: 64px minmax(200px, 2.5fr) 140px repeat(3, 110px) 170px 170px 160px 140px;
  padding: 18px 24px;
  align-items: center;
  column-gap: 12px;
}

.desktop-table-header {
  background: #f9fafb;
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.desktop-row {
  border-top: 1px solid #f1f5f9;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.desktop-row:nth-child(even) {
  background: #fcfcfd;
}

.desktop-row:hover {
  background: #fffdf7;
  transform: translateY(-1px);
}

.desktop-cell {
  font-size: 14px;
  color: #1f2937;
  min-width: 0;
}

.desktop-cell--rank {
  font-weight: 600;
  color: #9ca3af;
}

.desktop-cell--token .token-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.desktop-cell--token .token-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #f1f5f9;
}

.desktop-cell--token .token-icon img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.token-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.token-name {
  font-weight: 600;
  font-size: 15px;
  color: #111827;
}

.token-symbol {
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
}

.desktop-cell--price {
  font-weight: 600;
}

.change-badge {
  padding: 4px 10px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.change-badge.positive {
  color: #4CC028;
  background: rgba(76, 192, 40, 0.16);
}

.change-badge.negative {
  color: #EA4C4C;
  background: rgba(234, 76, 76, 0.15);
}

.change-badge.neutral {
  color: #374151;
  background: rgba(107, 114, 128, 0.12);
}

.desktop-cell--marketcap,
.desktop-cell--volume,
.desktop-cell--supply {
  font-weight: 500;
  color: #111827;
}

.desktop-cell--chart {
  display: flex;
  justify-content: center;
}

.desktop-cell--chart svg {
  width: 90px;
  height: 36px;
}

.desktop-pagination {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 1023px) {
  .desktop-trade {
    display: none;
  }
}

.price-text {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;  
  text-align: left;
  @media (min-width: 480px) {
    font-size: 14px;
  }

  @media (min-width: 768px) {
    font-size: 16px;
  }
}

.change-info {
  display: flex;
  gap: 4px;
  align-items: center;
  flex-wrap: nowrap;

  @media (min-width: 480px) {
    gap: 6px;
  }
}

.change-value,
.change-percent {
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
  color: #19363F;

  @media (min-width: 480px) {
    font-size: 12px;
  }

  @media (min-width: 768px) {
    font-size: 13px;
  }
}

.change-value.positive,
.change-percent.positive {
  color: #22c55e;
}

.change-value.negative,
.change-percent.negative {
  color: #ef4444;
}

// Pagination
:deep(.el-pager li.is-active) {
  background-color: #1C60FD !important;
}

:deep(.el-pagination) {
  @media (max-width: 480px) {
    .btn-prev,
    .btn-next,
    .el-pager li {
      min-width: 28px;
      height: 28px;
      line-height: 28px;
      font-size: 13px;
    }
  }
}
</style>
