export function getTemp(timestamp) {
    
  // let timestamp = 1662537367
  // 此处时间戳以毫秒为单位
  let date = new Date(parseInt(timestamp))
  let Year = date.getFullYear()
  let Moth = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
  let Day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  let Hour = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
  let Minute = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
  let Sechond = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
  return (
    Year + '-' +
    Moth + '-' + Day + ' ' + Hour + ':' + Minute
     +
    ":" +
    Sechond
  )
  // let  GMT =  Year + '-' + Moth + '-' + Day + '   '+ Hour +':'+ Minute  + ':' + Sechond;
  // 时间戳

}
export function getTempHourMinuteSechond(timestamp) {
  // let timestamp = 1662537367
  // 此处时间戳以毫秒为单位
  let date = new Date(parseInt(timestamp))
  let Year = date.getFullYear()
  let Moth = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
  let Day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  let Hour = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
  let Minute = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
  let Sechond = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
  return (
    // Year + '-' +
    // Moth + '-' + 
    // Day + ' ' +
     Hour + ':' + Minute
     +
    ":" +
    Sechond
  )
  // let  GMT =  Year + '-' + Moth + '-' + Day + '   '+ Hour +':'+ Minute  + ':' + Sechond;
  // 时间戳

}
//只要年月日
export function getTempYearMonthDay(timestamp) {
  let date = new Date(parseInt(timestamp))
  let Year = date.getFullYear()
  let Moth = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
  let Day = date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate()
  return Year + '-' + Moth + '-' + Day
}
export function formatNumber(num) {
  // 确保输入值是有效的数字
  if (num === undefined || num === null || num === '' || isNaN(num)) {
    return '0' // 若无效，返回默认值
  }

  const originalValue = typeof num === 'string' ? num.trim() : String(num)
  const numericValue = Number(num)

  if (!Number.isFinite(numericValue)) {
    return '0'
  }

  const units = [
    { value: 1e9, suffix: 'B' }, // 十亿
    { value: 1e6, suffix: 'M' }, // 百万
    { value: 1e3, suffix: 'K' }, // 千
  ]

  // 处理绝对值小于 1 的小数，只有当小数点后面有3个或更多连续的0时才使用 0.0{n}rest 格式
  if (Math.abs(numericValue) < 1) {
    if (numericValue === 0) return '0'
    const isNegative = numericValue < 0
    // 字符串输入优先使用原值，避免 0.00004989 被扩成 0.00004989000000000001
    const absStr =
      typeof num === 'string' && !/[eE]/.test(originalValue)
        ? originalValue.replace(/^-/, '')
        : Math.abs(numericValue).toFixed(20)
    const match = absStr.match(/^0\.(0+)(\d[\d]*)$/)
    if (match) {
      const zeroCount = match[1].length
      // 只有当连续0的个数大于等于3时才使用特殊格式
      if (zeroCount >= 3) {
        // 只保留有效数字，去掉尾随的零
        const restDigits = match[2].replace(/0+$/, '')
        return `${isNegative ? '-' : ''}0.0{${zeroCount}}${restDigits}`
      }
    }
    // 兜底：保留最多 8 位小数（去掉多余 0）
    const fixed = numericValue.toFixed(8)
    const trimmed = fixed.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1')
    return `${isNegative ? '-' : ''}${trimmed}`
  }

  for (const unit of units) {
    if (numericValue >= unit.value) {
      return (numericValue / unit.value).toFixed(1) + unit.suffix
    }
  }

  // 普通数字统一保留最多 8 位小数，并去掉尾随 0，避免暴露浮点精度误差
  return numericValue.toFixed(8).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1')
}