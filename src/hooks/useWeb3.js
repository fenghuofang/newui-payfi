
// import { contractsOBJ, modeContract, ustdOBJ, web3 } from '@/config/web3.js'
import { computed, ref } from 'vue'
import { Ed25519KeyIdentity, DelegationChain, Delegation } from '@dfinity/identity'
import { HttpAgent, Actor } from '@dfinity/agent'
import { Principal } from '@dfinity/principal'
// import { idlFactory } from "./your_contract"; // 替换为你的 IDL 文件路径
import { idlFactory } from './idl.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { idlFactoryBTC } from './ckbtc_converter.did.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { ModelContractidlFactory } from './ModelContract.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { useAddressCounterStore } from '@/stores/user.js'
import { TokenIDRS } from './TokenIDR.js'
import { getData, postData } from '@/utils/request'
import { getFinalIdentity, hasSession, saveSession } from '@/utils/sessionVault.js'
import { guardDelegationActor } from '@/utils/delegationGuard.js'
import { toSubaccount } from '@/utils/icrcSubaccount.js'
const useAddressCounter = useAddressCounterStore()
const lpCoin = ref()
const leaderAddress = ref()
const allowance = ref()

const account = ref(null) // 存储用户的比特币地址
const captionAccount = computed(() => {
  if (!account.value) return '连接钱包'
  const strLength = account.value.length
  const shortName = account.value.substring(0, 5)
  const shortName2 = account.value.substring(strLength - 4, strLength)
  return `${shortName}***${shortName2}`
})
const formatStringWithPlaceholder = (str, frontLen = 3, endLen = 2, placeholder = '***') => { 
  if (!str || typeof str !== 'string') return '' // 参数校验

  const strLength = str.length
  if (strLength <= frontLen + endLen) {
    return str // 如果字符串长度不足，直接返回原字符串
  }

  const shortName = str.substring(0, frontLen) // 前部分
  const shortName2 = str.substring(strLength - endLen, strLength) // 后部分

  return `${shortName}${placeholder}${shortName2}`
}
// 创建siwb合约实例
function createSiwbActor() {
  const agent = new HttpAgent() // 构造空agent即可，不需要身份。
  return Actor.createActor(idlFactory, {
    agent,
    canisterId: 'gknke-niaaa-aaaah-arioa-cai',
  })
}
function createDelegationChainFromGetResult(getResult, middlePubkeyDer) {
  const delegations = [
    {
      delegation: new Delegation(getResult.delegation.pubkey, getResult.delegation.expiration, getResult.delegation.targets ? getResult.delegation.targets[0] : undefined),
      signature: getResult.signature,
    },
  ]
  // 使用传递的middlePubkeyDer来构建委托链
  return DelegationChain.fromDelegations(delegations, middlePubkeyDer)
}

let loginTask = null

export default function useWeb3() {
  // 拉起钱包获取地址
  // 拉起钱包获取地址
  const contractLogin = () => {
    if (hasSession() && useAddressCounter.userPrincipal) return Promise.resolve()
    if (loginTask) return loginTask
    loginTask = runContractLogin().finally(() => {
      loginTask = null
    })
    return loginTask
  }

  const runContractLogin = async () => {
    try {
      // 判断当前钱包类型
      let wallet = null

      if (window.unisat) {
        wallet = window.unisat
      } else if (window.TokenPocketProvider) {
        wallet = window.TokenPocketProvider
      } else if (window.okxwallet) {
        wallet = window.okxwallet
      } else {
        alert('请安装 UniSat、TP钱包或OK钱包后重试！')
        return
      }

      // 获取 Bitcoin 地址
      let accounts = []
      if (window.unisat) {
        // UniSat 和部分钱包支持 requestAccounts 方法
        accounts = await wallet.requestAccounts()
      } else if (window.okxwallet) {
        // 获取账户地址
        accounts = await wallet.bitcoin.requestAccounts();
      } else {
        throw new Error('当前钱包不支持获取账户的方法')
      }
      const btcAddress = accounts[0]
      if (!btcAddress) {
        throw new Error('未获取到有效的 Bitcoin 地址')
      }

      // 创建 siwb 实例
      const actor = createSiwbActor()

      // 请求预登录接口获取签名挑战信息
      const prepare = await actor.siwb_prepare_login(btcAddress)
      const challenge = prepare.Ok
      
      // 签名挑战信息
      let signature = ''
      if (wallet.signMessage) {
        signature = await wallet.signMessage(challenge) // UniSat 和 OK钱包
      } else if (wallet.bitcoin.signMessage) {
        // TP钱包或其他钱包的签名方式
        signature = await wallet.bitcoin.signMessage(challenge)
      } else {
        throw new Error('当前钱包不支持消息签名的方法')
      }
       
      // 获取钱包的公钥
      let walletPubKeyHex = ''
      if (window.unisat) {
        walletPubKeyHex = await wallet.getPublicKey() // UniSat 和 OK钱包
      } else if (wallet.bitcoin.getPublicKey) {
        walletPubKeyHex = await wallet.bitcoin.getPublicKey()// TP钱包
      } else {
        throw new Error('当前钱包不支持获取公钥的方法')
      }
      // 构造 siwb 所需的 session 会话
      const edIdentity = Ed25519KeyIdentity.generate()
      const pubkeyDer = edIdentity.getPublicKey().toDer()
      const sessionKey = Array.from(new Uint8Array(pubkeyDer))

      // 会话只留在当前标签页，委托过期由接口报错后再清除并重新登录
      await useAddressCounter.setSessionKey(sessionKey)
      await useAddressCounter.setSignature(signature)
      await useAddressCounter.setWalletPubKeyHex(walletPubKeyHex)
      await useAddressCounter.setUserAddress(btcAddress)

      // 登录请求
      const loginResult = await actor.siwb_login(useAddressCounter.signature, useAddressCounter.userBTCAddress, useAddressCounter.walletPubKeyHex, useAddressCounter.sessionKey, { ECDSA: null })
      const loginInfo = loginResult.Ok
      const userCanisterPubkeyDer = loginInfo.user_canister_pubkey

      // 获取代理登录信息
      const delegationResult = await actor.siwb_get_delegation(useAddressCounter.userBTCAddress, useAddressCounter.sessionKey, loginInfo.expiration)

      // 从代理链获取最终生成的身份
      const delegationChain = createDelegationChainFromGetResult(delegationResult.Ok, userCanisterPubkeyDer)
      saveSession(edIdentity, delegationChain)

      // 调用 BTCCharge 方法
      await BTCCharge()

      // 等待一下确保 userPrincipal 已设置
    } catch (err) {
    }
  }
  // 自动检查和绑定ICP地址
  const autoBindIcpAddress = async (btcAddress) => {
    if (!btcAddress) {
      return { success: false, reason: 'btc_address_empty' }
    }
    try {
      // 1. 查询用户ICP绑定状态
      const checkUrl = `/v1/invite/user/icp-status?btc_address=${encodeURIComponent(btcAddress)}`

      const icpStatusRes = await getData(checkUrl)

      // 2. 如果已绑定ICP，则不需要处理
      if (icpStatusRes && icpStatusRes.hasIcpAddress) {
        return { success: true, alreadyBound: true, icpAddress: icpStatusRes.icpAddress }
      }

      // 3. 未绑定ICP，获取用户的ICP Principal并自动绑定
      const icpAddress = useAddressCounter.userPrincipal

      if (!icpAddress) {
        return { success: false, reason: 'user_principal_empty' }
      }


      const bindPayload = {
        btc_address: btcAddress,
        icp_address: icpAddress
      }

      const bindRes = await postData('/v1/invite/user/bind-icp', bindPayload)

      if (bindRes && bindRes.success) {
        return { success: true, bindRes }
      } else {
        return { success: false, reason: bindRes?.error || 'bind_failed', bindRes }
      }
    } catch (error) {
      // 静默处理错误，不影响登录流程
      return { success: false, reason: 'request_error', error: error?.message || String(error) }
    }
  }

  // 自动绑定上级邀请人，走后端接口 /v1/invite/user/bind-code
  const autoBindInviter = async (btcAddress) => {
    const inviteCode = (localStorage.getItem('InviteCode') || '').trim()
    if (!inviteCode) {
      return { success: false, reason: 'invite_code_empty' }
    }

    // 不能绑定自己
    if (inviteCode === useAddressCounter.userPrincipal) {
      localStorage.removeItem('InviteCode')
      return { success: false, reason: 'self_invite' }
    }

    // 同一 btcAddress + inviteCode 成功绑定过一次后不再重复请求
    const bindDoneKey = `invite_bind_done_${btcAddress}_${inviteCode}`
    if (localStorage.getItem(bindDoneKey)) {
      return { success: true, alreadyBound: true }
    }

    try {
      const res = await postData('/v1/invite/user/bind-code', {
        btc_address: btcAddress,
        invite_code: inviteCode,
      })

      if (res && res.success) {
        localStorage.setItem(bindDoneKey, 'true')
        localStorage.removeItem('InviteCode')
        return { success: true, res }
      }
      return { success: false, reason: res?.message || 'bind_failed', res }
    } catch (error) {
      // 静默处理错误，不影响登录流程
      return { success: false, reason: 'request_error', error: error?.message || String(error) }
    }
  }
  //创建BTC重提合约
  const BTCCharge = async () => {
    const finalIdentity = getFinalIdentity()
    const principalStr = finalIdentity.getPrincipal().toString()

    useAddressCounter.setUserPrincipal(principalStr)

    // 页面刷新后，自动检查并绑定ICP地址
    const btcAddress = useAddressCounter.userBTCAddress
    if (btcAddress) {
      // 使用 localStorage 标记避免重复检查
      const bindCheckedKey = `icp_bind_checked_${btcAddress}`
      const alreadyChecked = localStorage.getItem(bindCheckedKey)
      if (!alreadyChecked) {
        const bindResult = await autoBindIcpAddress(btcAddress)
        if (bindResult?.success) {
          localStorage.setItem(bindCheckedKey, 'true')
        } else {
        }
      } else {
      }

      // 有邀请码时，自动绑定上级邀请人
      await autoBindInviter(btcAddress)
    }

    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })

    // 保存 agent 到 store 并设置登录状态
    useAddressCounter.setAgent(agent)

    // 创建合约 Actor
    const contractActor = guardDelegationActor(Actor.createActor(idlFactoryBTC, {
      agent, // 使用带身份的 HttpAgent
      canisterId: '533td-baaaa-aaaar-qbsya-cai', // 替换为具体的 Canister ID
    }))
    // 如果是开发环境，执行 fetchRootKey（生产环境不需要）
    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }
    //  // 调用合约方法
    // const balance = await contractActor.whoami()
    // 使用传递的middlePubkeyDer来构建委托链
    return contractActor
  }
  //创建模式合约
  const ModelContract = async () => {
    const finalIdentity = getFinalIdentity()
    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())
    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })

    // 保存 agent 到 store 并设置登录状态
    useAddressCounter.setAgent(agent)

    // 创建合约 Actor
    const ModelContractActor = guardDelegationActor(Actor.createActor(ModelContractidlFactory, {
      agent, // 使用带身份的 HttpAgent
      canisterId: '542vx-myaaa-aaaar-qbsyq-cai', // 替换为具体的 Canister ID
    }))
    // 如果是开发环境，执行 fetchRootKey（生产环境不需要）
    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }
    //  // 调用合约方法
    // const balance = await contractActor.whoami()
    // 使用传递的middlePubkeyDer来构建委托链
    return ModelContractActor
  }
  //通用代币合约
  const TokenIDR = async (canisterId) => {
    const finalIdentity = getFinalIdentity()

    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())
    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })

    // 保存 agent 到 store 并设置登录状态
    useAddressCounter.setAgent(agent)

    // 创建合约 Actor
    const TokenIDRActor = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent, // 使用带身份的 HttpAgent
      canisterId: canisterId, // 替换为具体的 Canister ID
    }))
    // 如果是开发环境，执行 fetchRootKey（生产环境不需要）
    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }
    return TokenIDRActor
  }

  // 直接查询 ckBTC 链上余额（不通过中间合约）
  const getCkBTCBalance = async () => {
    const finalIdentity = getFinalIdentity()
    const userPrincipal = finalIdentity.getPrincipal()

    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity,
      host: 'https://ic0.app', // ICP 主网地址
    })

    // ckBTC ledger canister ID
    const ckBTCCanisterId = 'mxzaz-hqaaa-aaaar-qaada-cai'
    
    // 创建 ckBTC ledger Actor
    const ckBTCLedger = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent,
      canisterId: ckBTCCanisterId,
    }))

    // 如果是开发环境，执行 fetchRootKey（生产环境不需要）
    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }

    // 调用 icrc1_balance_of 查询余额
    const balance = await ckBTCLedger.icrc1_balance_of({
      owner: userPrincipal,
      subaccount: [], // 默认子账户
    })

    return balance
  }

  // 将钱包默认账户的 ckBTC 划转到 533td 上、由当前钱包 Principal 生成的子账户
  const CKBTC_CONVERTER_ID = '533td-baaaa-aaaar-qbsya-cai'
  const transferCkbtcToOwnSubaccount = async (amount) => {
    const finalIdentity = getFinalIdentity()
    const userPrincipal = finalIdentity.getPrincipal()

    const agent = new HttpAgent({
      identity: finalIdentity,
      host: 'https://ic0.app',
    })

    const ckBTCLedger = guardDelegationActor(Actor.createActor(TokenIDRS, {
      agent,
      canisterId: 'mxzaz-hqaaa-aaaar-qaada-cai',
    }))

    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }

    const fee = BigInt(await ckBTCLedger.icrc1_fee())
    const account = {
      owner: userPrincipal,
      subaccount: [],
    }
    let transferAmount = amount == null ? null : BigInt(amount)
    if (transferAmount == null) {
      const balance = BigInt(await ckBTCLedger.icrc1_balance_of(account))
      if (balance <= fee) {
        return { Err: { InsufficientFunds: { balance } } }
      }
      transferAmount = balance - fee
    }
    const subaccount = toSubaccount(userPrincipal)
    const result = await ckBTCLedger.icrc1_transfer({
      to: {
        owner: Principal.fromText(CKBTC_CONVERTER_ID),
        subaccount: [subaccount],
      },
      fee: [fee],
      memo: [],
      from_subaccount: [],
      created_at_time: [],
      amount: transferAmount,
    })
    return result
  }

  // 只从当前标签页会话恢复，刷新后同一标签页可继续使用
  const restoreLogin = async () => {
    try {
      if (!hasSession()) {
        return false
      }

      const finalIdentity = getFinalIdentity()
      const principalStr = finalIdentity.getPrincipal().toString()

      // 创建带身份的 HttpAgent
      const agent = new HttpAgent({
        identity: finalIdentity,
        host: 'https://ic0.app',
      })

      // 恢复 store 中的状态
      useAddressCounter.setUserPrincipal(principalStr)
      useAddressCounter.setAgent(agent)

      return true
    } catch (error) {
      return false
    }
  }

  // Satoshi 转换为 BTC
  const satoshiToBTC = (satoshi, decimals = 8) => {
    return (Number(satoshi) / 100000000).toFixed(decimals) // 默认保留 8 位小数
  }
  // BTC 转换为 Satoshi
  const btcToSatoshi = (btc) => {
    return BigInt(Math.round(btc * 100000000)) // 转换为 BigInt 类型
  }
  //保留小数后六位
  const getSixDecimalPlaces = (value, decimals = 6) => {
    const numericValue = Number(value)

    if (!Number.isFinite(numericValue)) {
      return '0'
    }

    if (numericValue === 0) {
      return '0'
    }

    return numericValue.toFixed(decimals)
  }
  return {
    account,
    captionAccount,
    lpCoin,
    allowance,
    leaderAddress,
    TokenIDR,
    contractLogin,
    BTCCharge,
    getCkBTCBalance,
    transferCkbtcToOwnSubaccount,
    satoshiToBTC,
    btcToSatoshi,
    ModelContract,
    getSixDecimalPlaces,
    formatStringWithPlaceholder,
    restoreLogin,
  }
}
