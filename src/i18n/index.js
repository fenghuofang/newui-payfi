/*
 * @Author: pq yxqxq79@gmail.com
 * @Date: 2025-08-14 23:37:15
 * @LastEditors: pq yxqxq79@gmail.com
 * @LastEditTime: 2026-03-12 11:54:40
 * @FilePath: \DCBBPrivated:\小花\lv-payfi-swap\src\i18n\index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { createI18n } from 'vue-i18n'
import { DEFAULT_LANGUAGE } from '@/utils/const.js'

/**
 * i18n 实例
 */
let i18nInstance = null

/**
 * 创建i18n实例
 * 当前语言 locale
 * 默认语言 fallback
 * 允许的语言 availableLocales
 */
export const setupI18n = async (locale) => {
  // 处理系统语言映射问题
  if (['zh-CN', 'zh'].includes(locale)) {
    locale = 'zh'
  } else if (['zh-TW', 'zh-hk', 'zh-mo'].includes(locale)) {
    locale = 'tw'
  } else if (['lo'].includes(locale)) {
    locale = 'lao'
  } else if (['en', 'en-US', 'en-GB'].includes(locale)) {
    locale = 'en'
  }
  //
  let i18n = createI18n({
    locale: locale,
    fallbackLocale: locale,
    availableLocales: [],
    globalInjection: true,
    silentTranslationWarn: true,
    missingWarn: false,
    fallbackWarn: false,
    legacy: false,
  })
  i18nInstance = i18n
  await loadLocaleMessages(i18n, locale)
  setI18nLanguage(i18n, locale)
  return i18n
}

/**
 * 设置语言
 */
//  获取语言
import { useSettingStore } from '@/stores/setting.js'

export function setI18nLanguage(i18n, locale) {
  if (i18n.mode === 'legacy') {
    i18n.global.locale = locale
  } else {
    i18n.global.locale.value = locale
  }
  const settingStore = useSettingStore()
  const currentLanguage = settingStore.languageList.filter((item) => item.dictValue === locale)
  document.querySelector('html').setAttribute('lang', locale)
  if (currentLanguage.length > 0) {
    document.querySelector('html').setAttribute('language', currentLanguage[0].dictValue)
  } else {
    document.querySelector('html').setAttribute('language', DEFAULT_LANGUAGE)
  }
  settingStore.setLanguage(locale)
}

/**
 * 根据配置获取语言文件
 */
export const loadLocaleMessages = async (i18n, locale = '') => {
  const messages = await import(`./locales/${locale}.json`)
  i18n.global.setLocaleMessage(locale, messages.default)
  return messages
}

/**
 * 切换语言
 */
export const setLanguage = async (locale) => {
  if (!i18nInstance?.global?.availableLocales.value?.includes(locale)) {
    await loadLocaleMessages(i18nInstance, locale)
  }
  await setI18nLanguage(i18nInstance, locale)
}
