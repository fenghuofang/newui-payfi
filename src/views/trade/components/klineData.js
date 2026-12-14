const DEFAULT_LAST_BARS = 200

// 市场 K 线配置（BK2/BK2）：5M/1H/6H/24H 表示查看最近 X 分钟/小时的数据范围
const MARKET_RANGE_QUERY_MAP = {
  5: {
    resolutionMinutes: 1,
    lastBars: 5,
    marketInterval: '1m',
  },
  60: {
    resolutionMinutes: 1,
    lastBars: 60,
    marketInterval: '1m',
  },
  360: {
    resolutionMinutes: 5,
    lastBars: 72,
    marketInterval: '5m',
  },
  1440: {
    resolutionMinutes: 5,
    lastBars: 288,
    marketInterval: '5m',
  },
}

// 合约 K 线配置：5M/1H/6H/24H 表示 K 线粒度
const CONTRACT_RANGE_QUERY_MAP = {
  5: {
    resolutionMinutes: 5,
    lastBars: 200,
    marketInterval: '5m',
  },
  60: {
    resolutionMinutes: 60,
    lastBars: 100,
    marketInterval: '1h',
  },
  360: {
    resolutionMinutes: 360,
    lastBars: 100,
    marketInterval: '6h',
  },
  1440: {
    resolutionMinutes: 1440,
    lastBars: 100,
    marketInterval: '1d',
  },
}

export const resolveKlineQueryConfig = (rangeMinutes, isMarket = false) => {
  const normalizedRange = Number(rangeMinutes)
  const configMap = isMarket ? MARKET_RANGE_QUERY_MAP : CONTRACT_RANGE_QUERY_MAP

  if (configMap[normalizedRange]) {
    return configMap[normalizedRange]
  }

  const fallbackResolution = Number.isFinite(normalizedRange) && normalizedRange > 0 ? normalizedRange : 5
  const fallbackIntervalMap = {
    1: '1m',
    5: '5m',
    15: '15m',
    30: '30m',
    60: '1h',
    240: '4h',
    1440: '1d',
  }

  return {
    resolutionMinutes: fallbackResolution,
    lastBars: DEFAULT_LAST_BARS,
    marketInterval: fallbackIntervalMap[fallbackResolution] || '5m',
  }
}

export const normalizeTimestampToMs = (timestamp) => {
  if (typeof timestamp === 'string' && Number.isNaN(Number(timestamp))) {
    const parsed = Date.parse(timestamp)
    return Number.isFinite(parsed) ? parsed : 0
  }

  const value = Number(timestamp ?? 0)
  if (!Number.isFinite(value) || value <= 0) return 0
  if (value > 1e15) return Math.floor(value / 1000000)  // nanoseconds -> milliseconds
  if (value > 1e12) return value  // already milliseconds
  if (value > 1e9) return value * 1000  // seconds -> milliseconds (1.5e9 < value < 1e12)
  return value
}

export const normalizeChartItem = (item) => ({
  timestamp: normalizeTimestampToMs(item?.time ?? item?.timestamp),
  open: Number(item?.open ?? 0),
  close: Number(item?.close ?? 0),
  high: Number(item?.high ?? 0),
  low: Number(item?.low ?? 0),
  volume: Number(item?.volume ?? 0),
})

export const normalizeChartSeries = (list) => {
  const normalizedList = (Array.isArray(list) ? list : [])
    .map(normalizeChartItem)
    .filter(
      (item) =>
        item.timestamp > 0 &&
        [item.open, item.close, item.high, item.low, item.volume].every(Number.isFinite)
    )
    .sort((a, b) => a.timestamp - b.timestamp)

  const dedupedByTimestamp = new Map()
  normalizedList.forEach((item) => {
    dedupedByTimestamp.set(item.timestamp, item)
  })

  return Array.from(dedupedByTimestamp.values()).sort((a, b) => a.timestamp - b.timestamp)
}
