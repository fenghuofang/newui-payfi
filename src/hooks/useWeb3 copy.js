
// import { contractsOBJ, modeContract, ustdOBJ, web3 } from '@/config/web3.js'
import { computed, ref } from 'vue'
import { Ed25519KeyIdentity, DelegationChain, DelegationIdentity, Delegation } from '@dfinity/identity'
import { HttpAgent, Actor } from '@dfinity/agent'
import { Principal } from '@dfinity/principal' // 可选，用于处理 Principal 数据类型
// import { idlFactory } from "./your_contract"; // 替换为你的 IDL 文件路径
import { idlFactory } from './idl.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { idlFactoryBTC } from './ckbtc_converter.did.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { ModelContractidlFactory } from './ModelContract.js' // SIWB的IDL文件，ICP的Dashboard可以找到
import { useAddressCounterStore } from '@/stores/user.js'
import { TokenIDRS } from './TokenIDR.js'
const useAddressCounter = useAddressCounterStore()
const canisterId = 'stxih-wyaaa-aaaah-aq2la-cai' // 替换为你的 Canister ID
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

export default function useWeb3() {
  // 拉起钱包获取地址
  // 拉起钱包获取地址
  const contractLogin = async () => {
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

        // // 如果是 OKX 钱包，确保切换到 BTC 网络
        // if (wallet === window.okxTonWallet) {
        //   const chainInfo = await wallet.getChain()

        //   if (chainInfo && chainInfo.chain !== 'BTC') {
        //     alert('请切换到 BTC 网络后重试！')
        //     return
        //   }
        // }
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
      const arr = edIdentity.toJSON()
      localStorage.setItem('edIdentity', JSON.stringify(arr))
      
      // 保存会话信息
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
      localStorage.setItem('delegationChain', JSON.stringify(delegationChain.toJSON()))

      // 调用 BTCCharge 方法
      await BTCCharge()
    } catch (err) {
    }
  }
  //创建BTC重提合约
  const BTCCharge = async () => {
    const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
    const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)

    // 2. 恢复代理链
    const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
    const getdelegationChain = DelegationChain.fromJSON(chainObj)

    const finalIdentity = DelegationIdentity.fromDelegation(identityRestored, getdelegationChain)

    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())
    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })
    // 创建合约 Actor
    const contractActor = Actor.createActor(idlFactoryBTC, {
      agent, // 使用带身份的 HttpAgent
      canisterId: '533td-baaaa-aaaar-qbsya-cai', // 替换为具体的 Canister ID
    })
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
    const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
    const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)
    // 2. 恢复代理链
    const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
    const getdelegationChain = DelegationChain.fromJSON(chainObj)

    const finalIdentity = DelegationIdentity.fromDelegation(identityRestored, getdelegationChain)

    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())
    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })

    // 创建合约 Actor
    const ModelContractActor = Actor.createActor(ModelContractidlFactory, {
      agent, // 使用带身份的 HttpAgent
      canisterId: '542vx-myaaa-aaaar-qbsyq-cai', // 替换为具体的 Canister ID
    })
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
    const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
    const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)
    // 2. 恢复代理链
    const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
    const getdelegationChain = DelegationChain.fromJSON(chainObj)

    const finalIdentity = DelegationIdentity.fromDelegation(identityRestored, getdelegationChain)

    useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())
    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity, // 使用 finalIdentity
      host: 'https://ic0.app', // ICP 主网地址
    })
    // 创建合约 Actor
    const TokenIDRActor = Actor.createActor(TokenIDRS, {
      agent, // 使用带身份的 HttpAgent
      canisterId: canisterId, // 替换为具体的 Canister ID
    })
    // 如果是开发环境，执行 fetchRootKey（生产环境不需要）
    if (process.env.NODE_ENV === 'development') {
      await agent.fetchRootKey()
    }
    return TokenIDRActor
  }

  // 直接查询 ckBTC 链上余额（不通过中间合约）
  const getCkBTCBalance = async () => {
    const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
    const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)
    // 恢复代理链
    const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
    const getdelegationChain = DelegationChain.fromJSON(chainObj)

    const finalIdentity = DelegationIdentity.fromDelegation(identityRestored, getdelegationChain)
    const userPrincipal = finalIdentity.getPrincipal()

    // 创建带身份的 HttpAgent
    const agent = new HttpAgent({
      identity: finalIdentity,
      host: 'https://ic0.app', // ICP 主网地址
    })

    // ckBTC ledger canister ID
    const ckBTCCanisterId = 'mxzaz-hqaaa-aaaar-qaada-cai'
    
    // 创建 ckBTC ledger Actor
    const ckBTCLedger = Actor.createActor(TokenIDRS, {
      agent,
      canisterId: ckBTCCanisterId,
    })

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
    satoshiToBTC,
    btcToSatoshi,
    ModelContract,
    getSixDecimalPlaces,
    formatStringWithPlaceholder,
  }
}
