import { useI18n } from 'vue-i18n'

/**
 * 多语言封装，兼容两种用法：
 * 1）_t18('key')
 * 2）_t18('key', { t, ...values })
 * 3）_t18('key', { ...values })  // 不传 t 时自动从 useI18n 获取
 */
export const _t18 = (key, params = {}) => {
  // 如果传入了 { t, ...values }
  if (params && typeof params.t === 'function') {
    const { t, ...values } = params
    return Object.keys(values).length ? t(key, values) : t(key)
  }

  // 否则在当前 setup 上下文中获取 t
  const { t } = useI18n()
  return params && Object.keys(params).length ? t(key, params) : t(key)
}
