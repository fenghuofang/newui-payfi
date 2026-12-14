import { defineStore } from 'pinia'
import { setLanguage } from '@/i18n'
import { DEFAULT_LANGUAGE, STORAGE_LANGUAGE_KEY } from '@/utils/const.js'
export const useSettingStore = defineStore('setting', {
  state: () => ({
    // 当前语言
    // language: localStorage.getItem(STORAGE_LANGUAGE_KEY) || navigator.language || DEFAULT_LANGUAGE,
      language: localStorage.getItem(STORAGE_LANGUAGE_KEY)  || DEFAULT_LANGUAGE,

    // 语言列表
    languageList: [
       {
        key: 'en',
        name: 'English',
        icon: new URL('@/assets/imgs/language/en.png', import.meta.url).href,
      },
      {
        key: 'zh',
        name: '中文',
        icon: new URL('@/assets/imgs/language/zh.png', import.meta.url).href,
      },
     
      {
        key: 'ja',
        name: '日本語',
        icon: new URL('@/assets/imgs/language/ja.png', import.meta.url).href,
      },
      {
        key: 'ko',
        name: '한국어',
        icon: new URL('@/assets/imgs/language/kr.png', import.meta.url).href,
      },
      {
        key: 'th',
        name: 'ไทย',
        icon: new URL('@/assets/imgs/language/th.png', import.meta.url).href,
      },

      {
        key: 'hi',
        name: 'हिंदी',
        icon: new URL('@/assets/imgs/language/hi.png', import.meta.url).href,
      },
       {
        key: 'es',
        name: 'español',
        icon: new URL('@/assets/imgs/language/es.png', import.meta.url).href,
      },
        {
        key: 'ar',
        name: 'عرب',
        icon: new URL('@/assets/imgs/language/ar.png', import.meta.url).href,
      },
       {
        key: 'fr',
        name: 'Français',
        icon: new URL('@/assets/imgs/language/fr.png', import.meta.url).href,
      },
        {
        key: 'bn',
        name: 'বাংলা',
        icon: new URL('@/assets/imgs/language/bn.png', import.meta.url).href,
      },
       {
        key: 'pt',
        name: 'Português',
        icon: new URL('@/assets/imgs/language/pt.png', import.meta.url).href,
      },
      {
        key: 'ru',
        name: 'Русский',
        icon: new URL('@/assets/imgs/language/ru.png', import.meta.url).href,
      },
      { key: 'de',        
        name: 'Deutsch',        
        icon: new URL('@/assets/imgs/language/de.png', import.meta.url).href,      
      },
      {
        key: 'vi',
        name: 'Tiếng Việt',
        icon: new URL('@/assets/imgs/language/vi.jpg', import.meta.url).href,
      },
    ]
  }),
  actions: {
    // 设置多语言
    setLanguage(language) {
      if (this.language !== language) {
        this.language = language
        localStorage.setItem(STORAGE_LANGUAGE_KEY, language)
        setLanguage(language)
      }
    },
  },
})
