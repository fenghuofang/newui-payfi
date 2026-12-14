
import { defineStore } from 'pinia'
import { clearSession } from '@/utils/sessionVault.js'

export const useUserStore = defineStore('user', {
  state: () => ({
    isLogin: false, // 登录状态
    agent: null, // ICP agent
    btcAddress: '', // BTC 地址
    icpAddress: '', // ICP 地址 (Principal)
    expiration: '',
    edIdentity: '',
    sessionKey: '',
    signature: '',
    walletPubKeyHex: '',
    userPrincipal: '', //用户的代理身份principal
    userBTCAddress: null,
    finalIdentity: null, // 保存身份对象
    Uintdata: [], // 用普通数组存储 Uint8Array
  }),
  getters: {
    // 从 userPrincipal 计算 icpAddress
    icpAddressGetter: (state) => state.userPrincipal || state.icpAddress,
    // 从 userBTCAddress 计算 btcAddress
    btcAddressGetter: (state) => state.userBTCAddress || state.btcAddress,
    // 计算登录状态
    isLoginGetter: (state) => !!state.userPrincipal || state.isLogin,
  },
  actions: {
    increment(value) {
      this.expiration = value
    },
    setSessionKey(value) {
      this.sessionKey = value
    },
    setUserAddress(user) {
      this.userBTCAddress = user
      this.btcAddress = user
    },
    setUserPrincipal(user) {
      this.userPrincipal = user
      this.icpAddress = user
    },
    setAgent(agent) {
      this.agent = agent
      this.isLogin = !!agent
    },
    setEdIdentity(edIdentity) {
      this.edIdentity = edIdentity
    },
    setSignature(signature) {
      this.signature = signature
    },
    setWalletPubKeyHex(walletPubKeyHex) {
      this.walletPubKeyHex = walletPubKeyHex
    },

    setData(uint8Array) {
      this.Uintdata = Array.from(uint8Array) // 转换为普通数组
    },
    getUint8Array() {
      return new Uint8Array(this.Uintdata) // 将普通数组转换回 Uint8Array
    },
    // 刷新后内存会话消失，清掉持久化里残留的登录标记
    dropExpiredLogin() {
      this.expiration = ''
      this.Uintdata = []
      this.walletPubKeyHex = ''
      this.signature = ''
      this.edIdentity = ''
      this.finalIdentity = null
      this.userPrincipal = ''
      this.icpAddress = ''
      this.userBTCAddress = null
      this.btcAddress = ''
      this.sessionKey = ''
      this.agent = null
      this.isLogin = false
    },
    //推出登录
    setLogoout() {
      clearSession()
      this.dropExpiredLogin()
      // 清除 localStorage 和 sessionStorage
      localStorage.clear()
      sessionStorage.clear()
      // 刷新页面
      location.reload()
    },
  },
  persist: {
    pick: ['userPrincipal', 'icpAddress', 'userBTCAddress', 'btcAddress', 'isLogin'],
  },
})

// 保持向后兼容的别名导出
export const useAddressCounterStore = useUserStore
