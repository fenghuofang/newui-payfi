
<template>
  <div class="kline-chart">
    <div
      ref="chartContainer"
      class="chart-container"
    ></div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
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
    default: 5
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
let resizeObserver = null
let latestDataLength = 0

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

// 模拟 K 线数据
const generateKLineData = async () => {
  var data = await KlineData()
  return data
}
const KlinHistoryList = ref([]) //K线历史数据
const KlineData = async () => {
  if (!props.tokenName) {
    return []
  }

  if (isMarketKlineToken()) {
    return fetchMarketKlineData()
  }

  const queryConfig = resolveKlineQueryConfig(props.resolutionMinutes, false)
  let ModelContractActor = await ModelContract()
  let obj = {
    // UI 上的 5M/1H/6H/24H 表示查看范围，这里换算成真正的K线粒度和条数。
    resolutionMinutes: queryConfig.resolutionMinutes,
    tokenCid: canisterId, //代币id
    last: queryConfig.lastBars,
  }

  let Result = await ModelContractActor.getKlineData(obj)
  if (Result.ok) {
    KlinHistoryList.value = Result.ok
    const data = normalizeChartSeries(Result.ok)
    return data
  } else {
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
    return []
  }
}

// klinecharts 中实体宽度 ≈ barSpace * 0.88
const MIN_BAR_SPACE = 10
const MAX_BAR_SPACE = 20
const TARGET_VISIBLE_BARS = 28

const getOptimalBarSpace = (dataLength = 0) => {
  const containerWidth = chartContainer.value?.clientWidth || 360
  const visibleBars = Math.min(Math.max(dataLength, 1), TARGET_VISIBLE_BARS)
  const computed = Math.round(containerWidth / visibleBars)
  return Math.min(Math.max(computed, MIN_BAR_SPACE), MAX_BAR_SPACE)
}

const applyBarSpace = (dataLength = 0) => {
  if (!chart) return
  chart.setBarSpace(getOptimalBarSpace(dataLength))
}

const refreshKlineChart = async () => {
  if (!chart) return

  const currentRequestId = ++chartRequestId
  const klineData = await generateKLineData()

  if (currentRequestId !== chartRequestId) return

  const normalizedData = Array.isArray(klineData) ? klineData : []
  latestDataLength = normalizedData.length
  chart.applyNewData(normalizedData)
  applyBarSpace(latestDataLength)

  if (isMarketKlineToken() && normalizedData.length > 0) {
    chart.setPriceVolumePrecision(8, 2)
  }

  if (typeof chart.scrollToRealTime === 'function') {
    chart.scrollToRealTime()
  }

  chart.resize()
}
// 初始化图表
onMounted(async () => {
  await new Promise(resolve => setTimeout(resolve, 50))

  if (!chartContainer.value) {
    return
  }

  // 初始化实例
  chart = init(chartContainer.value)

  chart.setStyles({
    grid: {
      show: true,
      horizontal: {
        show: true,
        size: 1,
        color: 'rgba(148, 163, 184, 0.22)',
        style: 'dashed',
        dashedValue: [4, 4]
      },
      vertical: {
        show: false
      }
    },
    candle: {
      type: 'candle_solid',
      bar: {
        compareRule: 'current_open',
        upColor: '#22c55e',
        downColor: '#ef4444',
        noChangeColor: '#94a3b8',
        upBorderColor: '#16a34a',
        downBorderColor: '#dc2626',
        noChangeBorderColor: '#94a3b8',
        upWickColor: '#22c55e',
        downWickColor: '#ef4444',
        noChangeWickColor: '#94a3b8'
      },
      priceMark: {
        show: true,
        high: {
          show: true,
          color: '#64748b',
          textOffset: 4,
          textSize: 11,
          textFamily: 'Helvetica Neue',
          textWeight: '500'
        },
        low: {
          show: true,
          color: '#64748b',
          textOffset: 4,
          textSize: 11,
          textFamily: 'Helvetica Neue',
          textWeight: '500'
        },
        last: {
          show: true,
          compareRule: 'current_open',
          upColor: '#374151',
          downColor: '#374151',
          noChangeColor: '#374151',
          line: {
            show: true,
            style: 'dashed',
            dashedValue: [4, 4],
            size: 1,
            color: 'rgba(100, 116, 139, 0.45)'
          },
          text: {
            show: true,
            style: 'fill',
            size: 11,
            paddingLeft: 8,
            paddingTop: 4,
            paddingRight: 8,
            paddingBottom: 4,
            borderStyle: 'solid',
            borderSize: 0,
            borderColor: 'transparent',
            borderDashedValue: [2, 2],
            color: '#ffffff',
            family: 'Helvetica Neue',
            weight: '600',
            borderRadius: 4
          },
          extendTexts: []
        }
      },
      tooltip: {
        showRule: 'follow_cross',
        showType: 'rect',
        rect: {
          position: 'fixed',
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 6,
          paddingBottom: 6,
          offsetLeft: 12,
          offsetTop: 12,
          offsetRight: 12,
          offsetBottom: 12,
          borderRadius: 12,
          borderSize: 1,
          borderColor: 'rgba(139, 92, 246, 0.12)',
          color: 'rgba(255, 255, 255, 0.92)'
        },
        title: {
          show: true,
          size: 13,
          family: 'Helvetica Neue',
          weight: '600',
          color: '#111827',
          marginLeft: 8,
          marginTop: 6,
          marginRight: 8,
          marginBottom: 4
        },
        legend: {
          size: 12,
          family: 'Helvetica Neue',
          weight: '500',
          color: '#6b7280',
          marginLeft: 8,
          marginTop: 4,
          marginRight: 8,
          marginBottom: 6,
          defaultValue: '--',
          template: [
            { title: 'Time', value: '{time}' },
            { title: 'Open', value: '{open}' },
            { title: 'High', value: '{high}' },
            { title: 'Low', value: '{low}' },
            { title: 'Close', value: '{close}' }
          ]
        },
        features: []
      }
    },
    xAxis: {
      show: true,
      size: 'auto',
      axisLine: {
        show: false
      },
      tickText: {
        show: true,
        color: '#9ca3af',
        family: 'Helvetica Neue',
        weight: '500',
        size: 11,
        marginStart: 8,
        marginEnd: 8
      },
      tickLine: {
        show: false
      }
    },
    timeScale: {
      show: true,
      size: 'auto',
      axisLine: {
        show: true,
        color: '#e5e7eb',
        size: 1
      },
      tickText: {
        show: true,
        color: '#9ca3af',
        family: 'Helvetica Neue',
        weight: '500',
        size: 10,
        marginStart: 4,
        marginEnd: 4
      }
    },
    yAxis: {
      show: true,
      size: 'auto',
      axisLine: {
        show: false
      },
      tickText: {
        show: true,
        color: '#9ca3af',
        family: 'Helvetica Neue',
        weight: '500',
        size: 11,
        marginStart: 10,
        marginEnd: 10
      },
      tickLine: {
        show: false
      }
    },
    crosshair: {
      show: true,
      horizontal: {
        show: true,
        line: {
          show: true,
          style: 'dashed',
          dashedValue: [4, 4],
          size: 1,
          color: 'rgba(100, 116, 139, 0.28)'
        },
        text: {
          show: true,
          style: 'fill',
          color: '#ffffff',
          size: 11,
          family: 'Helvetica Neue',
          weight: '500',
          borderStyle: 'solid',
          borderDashedValue: [2, 2],
          borderSize: 0,
          borderColor: 'transparent',
          borderRadius: 4,
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 4,
          paddingBottom: 4,
          backgroundColor: '#374151'
        },
        features: []
      },
      vertical: {
        show: true,
        line: {
          show: true,
          style: 'dashed',
          dashedValue: [4, 4],
          size: 1,
          color: 'rgba(100, 116, 139, 0.2)'
        },
        text: {
          show: true,
          style: 'fill',
          color: '#ffffff',
          size: 11,
          family: 'Helvetica Neue',
          weight: '500',
          borderStyle: 'solid',
          borderDashedValue: [2, 2],
          borderSize: 0,
          borderColor: 'transparent',
          borderRadius: 4,
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 4,
          paddingBottom: 4,
          backgroundColor: '#374151'
        }
      }
    }
  })
  applyBarSpace(0)
  chart.setOffsetRightDistance(0)
  chart.setRightMinVisibleBarCount(2)

  // 设置自定义API格式化时间和价格
  chart.setCustomApi({
    formatDate: (dateTimeFormat, timestamp) => {
      const date = new Date(timestamp)
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      return `${hours}:${minutes}`
    }
  })

  await refreshKlineChart()

  if (typeof ResizeObserver !== 'undefined' && chartContainer.value) {
    resizeObserver = new ResizeObserver(() => {
      applyBarSpace(latestDataLength)
      chart?.resize()
    })
    resizeObserver.observe(chartContainer.value)
  }
  // // 添加技术指标（如 MA 均线）
  // chart.createTechnicalIndicator("MA", false, {
  //   id: "candle_pane", // 主图显示
  // });
})

watch(
  () => [props.tokenName, props.resolutionMinutes],
  async ([newTokenName, newResolution], [oldTokenName, oldResolution] = []) => {
    if (!chart) return
    if (newTokenName === oldTokenName && newResolution === oldResolution) return
    await refreshKlineChart()
  }
)

// 在组件卸载时销毁图表实例
onUnmounted(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
  dispose(chart)
})
</script>

<style scoped>
.kline-chart {
  width: 100%;
  height: 100%;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 400px;
  border-radius: 22px;
  overflow: hidden;
  background:
    radial-gradient(circle at top, rgba(139, 92, 246, 0.08), transparent 38%),
    linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.75),
    0 16px 40px rgba(15, 23, 42, 0.06);
}
</style>
