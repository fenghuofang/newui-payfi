
<template>
  <div class="line-chart">
    <div
      ref="chartContainer"
      class="chart-container"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { init, dispose } from 'klinecharts'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
import { getTemp, getTempHourMinuteSechond } from '@/utils/index'
import { getData } from '@/utils/request.js'
import { normalizeChartSeries, resolveKlineQueryConfig } from './klineData'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces } = useWeb3()

import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const router = useRouter()
const route = useRoute()

// 接收 props
const props = defineProps({
  resolutionMinutes: {
    type: Number,
    default: 1440
  },
  tokenName: {
    type: String,
    default: ''
  }
})

// 获取并解析对象
const myObject = route.query.id || ''
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
// 图表 DOM 引用
const chartContainer = ref(null)
let chart
let chartRequestId = 0

const isMarketKlineToken = () => ['BK2', 'BK2'].includes(String(props.tokenName || '').toUpperCase())

const getMarketKlineList = (result) => {
  if (Array.isArray(result)) return result
  if (Array.isArray(result?.candles)) return result.candles
  if (Array.isArray(result?.data)) return result.data
  if (Array.isArray(result?.data?.candles)) return result.data.candles
  if (Array.isArray(result?.data?.items)) return result.data.items
  if (Array.isArray(result?.data?.list)) return result.data.list
  if (Array.isArray(result?.items)) return result.items
  if (Array.isArray(result?.list)) return result.list
  return []
}

const fetchMarketKlineData = async () => {
  try {
    const symbol = String(props.tokenName || '').toUpperCase()
    const queryConfig = resolveKlineQueryConfig(props.resolutionMinutes, true)
    const requestCandidates = [
      `/v1/market/kline?symbol=${encodeURIComponent(symbol)}&interval=${queryConfig.marketInterval}&limit=${queryConfig.lastBars}`,
      `/v1/market/kline?coin=${encodeURIComponent(symbol)}&interval=${queryConfig.marketInterval}&limit=${queryConfig.lastBars}`,
      `/v1/market/kline?token=${encodeURIComponent(symbol)}&interval=${queryConfig.marketInterval}&limit=${queryConfig.lastBars}`,
      `/v1/market/kline?interval=${queryConfig.marketInterval}&limit=${queryConfig.lastBars}`,
    ]

    let list = []
    for (const endpoint of requestCandidates) {
      const result = await getData(endpoint)
      list = getMarketKlineList(result)
      if (list.length > 0) break
    }

    return normalizeChartSeries(list)
  } catch (error) {
    return []
  }
}

// 获取K线数据用于折线图
const generateLineData = async () => {
  try {
    if (isMarketKlineToken()) {
      return fetchMarketKlineData()
    }

    const queryConfig = resolveKlineQueryConfig(props.resolutionMinutes, false)
    let ModelContractActor = await ModelContract()
    let obj = {
      // UI 上的 5M/1H/6H/24H 表示查看范围，这里换算成真正的K线粒度和条数。
      resolutionMinutes: queryConfig.resolutionMinutes,
      tokenCid: canisterId,
      last: queryConfig.lastBars,
    }

    let Result = await ModelContractActor.getKlineData(obj)

    if (Result.ok) {
      const data = normalizeChartSeries(Result.ok)
      if (data.length > 0) {
      }
      return data
    } else {
      ElMessage({
        message: Result.err,
        type: 'warning',
      })
      return []
    }
  } catch (error) {
    return []
  }
}

const refreshLineChart = async () => {
  if (!chart) return

  const currentRequestId = ++chartRequestId
  const lineData = await generateLineData()

  if (currentRequestId !== chartRequestId) return

  chart.applyNewData(Array.isArray(lineData) ? lineData : [])

  if (isMarketKlineToken() && lineData.length > 0) {
    chart.setPriceVolumePrecision(8, 2)
  }

  if (typeof chart.scrollToRealTime === 'function') {
    chart.scrollToRealTime()
  }

  chart.resize()
}

// 初始化图表
onMounted(async () => {
  // 等待DOM完全渲染
  await new Promise(resolve => setTimeout(resolve, 50))
  
  try {
    if (!chartContainer.value) {
      return
    }

    // 初始化实例
    chart = init(chartContainer.value)

    // 设置为折线图样式
    chart.setStyles({
      candle: {
        type: 'area',
        area: {
          lineSize: 3,
          lineColor: '#8b5cf6',
          smooth: true,
          backgroundColor: [{
            offset: 0,
            color: 'rgba(139, 92, 246, 0.4)'
          }, {
            offset: 1,
            color: 'rgba(139, 92, 246, 0.05)'
          }]
        },
        priceMark: {
          high: { show: false },
          low: { show: false },
          last: {
            show: true,
            upColor: '#8b5cf6',
            downColor: '#8b5cf6',
            noChangeColor: '#8b5cf6'
          }
        }
      },
      grid: {
        show: true,
        horizontal: {
          show: true,
          size: 1,
          color: '#e5e7eb',
          style: 'dashed'
        }
      }
    })

    await refreshLineChart()
  } catch (error) {
  }
})

watch(
  () => [props.tokenName, props.resolutionMinutes],
  async ([newTokenName, newResolution], [oldTokenName, oldResolution] = []) => {
    if (!chart) return
    if (newTokenName === oldTokenName && newResolution === oldResolution) return
    await refreshLineChart()
  }
)

// 在组件卸载时销毁图表实例
onUnmounted(() => {
  if (chart) {
    dispose(chart)
  }
})
</script>

<style scoped>
.line-chart {
  width: 100%;
  height: 100%;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 400px;
}
</style>
