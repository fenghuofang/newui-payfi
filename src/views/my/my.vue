<template>
  <div class="my-page loading-overlay-wrapper">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />

    <div class="my-wrap">
      <div class="asset-head">
        <div class="asset-head__user">
          <button type="button" class="asset-head__qr" :title="_t18('my_27')" @click="walletQrVisible = true">
            <van-icon name="contact" size="18" />
          </button>
          <div class="asset-head__meta">
            <strong>Pay Fi {{ isZh ? '资产' : 'Assets' }}</strong>
            <em>· Bitcoin {{ isZh ? '网络' : 'Network' }}</em>
          </div>
          <button type="button" class="asset-head__copy" @click="CopyClick">
            <el-icon><CopyDocument /></el-icon>
          </button>
        </div>

        <p class="asset-head__label">{{ _t18('my_5') }} (USD)</p>
        <h2 class="asset-head__value">${{ FROMATNUMBER(totalAssets) }}</h2>
        <div class="asset-head__addr" @click="CopyClick">
          {{ formatStringWithPlaceholder(walletAddres) }}
        </div>
      </div>

      <div class="action-primary">
        <button type="button" class="action-primary__btn action-primary__btn--dark" @click="open('1')">
          <span class="action-primary__ico">↓</span>
          {{ _t18('my_2') }}
        </button>
        <button type="button" class="action-primary__btn action-primary__btn--light" @click="open('2')">
          <span class="action-primary__ico">↑</span>
          {{ _t18('my_3') }}
        </button>
      </div>

      <div class="action-secondary">
        <button type="button" @click="open('3')">{{ _t18('my_25') }}</button>
        <button type="button" @click="openMoveDialog">{{ _t18('my_43') }}</button>
        <button type="button" @click="open('4')">{{ _t18('my_26') }}</button>
        <button type="button" @click="router.push('/shineUpon')">{{ _t18('header_2') }}</button>
      </div>

      <div class="section-tabs">
        <button
          v-for="tab in sectionTabs"
          :key="tab.key"
          class="section-tabs__item"
          :class="{ 'is-active': activeSection === tab.key }"
          @click="selectSection(tab.key)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="section-card">
        <div class="section-card__header">
          <div class="section-card__title-wrap">
            <span class="section-card__title">{{ currentSectionTitle }}</span>
            <span v-if="activeSection === 'holdings'" class="section-card__count">
              {{ displayedPositions.length + 2 }}
            </span>
          </div>
          <div v-if="activeSection === 'holdings'" class="section-card__actions">
            <span class="section-card__hint">{{ isZh ? '数量 / 估值' : 'Qty / Value' }}</span>
            <button class="section-card__action section-card__action--ghost" @click="goLvClaimPage">
              {{ _t18('my_33') }} LV
            </button>
            <button class="section-card__action" @click="renewCiclk" :disabled="loading">
              <template v-if="loading">
                <span class="loading-spinner"></span>
                {{ _t18('my_22_updating') }}...
              </template>
              <template v-else>
                {{ _t18('my_22') }}
              </template>
            </button>
          </div>
        </div>

        <div class="section-card__body">
          <template v-if="activeSection === 'holdings'">
            <div class="portfolio-list">
              <div class="portfolio-item">
                <div class="portfolio-token">
                  <img src="@/assets/imgs/ckbtc_logo.svg" alt="CKBTC" class="portfolio-avatar" />
                  <div>
                    <p class="portfolio-name">BTC</p>
                    <p class="portfolio-symbol">Wallet BTC</p>
                  </div>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(balanceWalletBTC) }}</p>
                  <button
                    type="button"
                    class="portfolio-transfer"
                    :disabled="transferringWalletBtc"
                    @click.stop="transferWalletBtc"
                  >
                    {{ transferringWalletBtc ? _t18('trade_49') : _t18('my_43') }}
                  </button>
                </div>
              </div>
              <div class="portfolio-item" @click="openTransactionRecords">
                <div class="portfolio-token">
                  <img src="@/assets/imgs/BTC.png" alt="BTC" class="portfolio-avatar" />
                  <div>
                    <p class="portfolio-name">BTC</p>
                    <p class="portfolio-symbol">ckBTC</p>
                  </div>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(balanceBTC) }}</p>
                  <p class="portfolio-sub">
                    ${{ FROMATNUMBER((Number(balanceBTC) * Number(btcPrice) || 0).toFixed(2)) }}
                  </p>
                </div>
              </div>
              <div
                class="portfolio-item"
                v-for="(item, index) in displayedPositions"
                :key="`${item.tokenInfoExtended?.tokenInfo?.name || 'token'}-${index}`"
                @click="openTokenTransactionRecords(item)"
              >
                <div class="portfolio-token">
                  <img
                    v-if="item.tokenInfoExtended.tokenInfo.iconUrl[0]"
                    :src="item.tokenInfoExtended.tokenInfo.iconUrl[0]"
                    alt=""
                    class="portfolio-avatar"
                  />
                  <div
                    v-else
                    class="crypto-icon-placeholder portfolio-avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center"
                  >
                    {{ transformFirstChar(item.tokenInfoExtended.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="portfolio-name">
                      {{ item.tokenInfoExtended.tokenInfo.symbol || item.tokenInfoExtended.tokenInfo.name }}
                    </p>
                    <p class="portfolio-symbol">{{ item.tokenInfoExtended.tokenInfo.name }}</p>
                  </div>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(satoshiToBTC(item.balance.toString())) }}</p>
                  <p
                    class="portfolio-change"
                    :class="{ positive: getDisplayPrice5m(item) > 0, negative: getDisplayPrice5m(item) < 0 }"
                  >
                    <span v-if="getDisplayPrice5m(item) > 0">+</span>{{ getDisplayPrice5m(item) }}%
                  </p>
                </div>
              </div>
            </div>
          </template>

          <template v-else-if="activeSection === 'favorites'">
            <div v-if="myCollect.length" class="fav-list">
              <div class="fav-item" v-for="Vitem in myCollect" :key="Vitem">
                <div class="fav-item__left">
                  <img
                    v-if="Vitem.tokenInfo.iconUrl[0]"
                    :src="Vitem.tokenInfo.iconUrl[0]"
                    alt=""
                    class="fav-item__avatar"
                  />
                  <div
                    v-else
                    class="crypto-icon-placeholder fav-item__avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center"
                  >
                    {{ transformFirstChar(Vitem.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="fav-item__name">
                      {{ Vitem.tokenInfo.symbol || Vitem.tokenInfo.name }}
                    </p>
                    <p class="fav-item__meta">
                      {{ formatTVL(Vitem.marketcap) }} ·
                      {{ getTempYearMonthDay(Number(Vitem.tokenInfo.created_time) / 1000000) }}
                    </p>
                  </div>
                </div>
                <div class="fav-item__right">
                  <span
                    class="fav-item__badge"
                    :class="{
                      up: Vitem.price24h > 0,
                      down: Vitem.price24h < 0,
                    }"
                  >
                    <span v-if="Vitem.price24h > 0">+</span>{{ Vitem.price24h }}%
                  </span>
                </div>
              </div>
            </div>
            <div v-else class="empty-state">
              <img class="empty-state__img" src="@/assets/imgs/payfi/empty-record.png" alt="" />
              <p class="empty-state__title">{{ isZh ? '暂无记录' : _t18('fluidity_12') }}</p>
              <p class="empty-state__desc">
                {{ isZh ? '你的资产与参与记录会显示在这里。' : 'Your assets and activity will show up here.' }}
              </p>
            </div>
          </template>

          <template v-else-if="activeSection === 'issuance'">
            <div v-if="myCoinIssuance.length" class="fav-list">
              <div class="fav-item" v-for="Coiitem in myCoinIssuance" :key="Coiitem">
                <div class="fav-item__left">
                  <img
                    v-if="Coiitem.tokenInfo.iconUrl[0]"
                    :src="Coiitem.tokenInfo.iconUrl[0]"
                    alt=""
                    class="fav-item__avatar"
                  />
                  <div
                    v-else
                    class="crypto-icon-placeholder fav-item__avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center"
                  >
                    {{ transformFirstChar(Coiitem.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="fav-item__name">
                      {{ Coiitem.tokenInfo.symbol || Coiitem.tokenInfo.name }}
                    </p>
                    <p class="fav-item__meta">
                      {{ formatTVL(Coiitem.marketcap) }} ·
                      {{ getTempYearMonthDay(Number(Coiitem.tokenInfo.created_time) / 1000000) }}
                    </p>
                  </div>
                </div>
                <div class="fav-item__right">
                  <span
                    class="fav-item__badge"
                    :class="{
                      up: Coiitem.price24h > 0,
                      down: Coiitem.price24h < 0,
                    }"
                  >
                    <span v-if="Coiitem.price24h > 0">+</span>{{ Coiitem.price24h }}%
                  </span>
                </div>
              </div>
            </div>
            <div v-else class="empty-state">
              <img class="empty-state__img" src="@/assets/imgs/payfi/empty-record.png" alt="" />
              <p class="empty-state__title">{{ isZh ? '暂无记录' : _t18('fluidity_12') }}</p>
              <p class="empty-state__desc">
                {{ isZh ? '你的资产与参与记录会显示在这里。' : 'Your assets and activity will show up here.' }}
              </p>
            </div>
          </template>

          <template v-else>
            <div v-if="management.length" class="lp-cards">
              <div class="lp-card" v-for="manaitem in management" :key="manaitem">
                <div class="lp-card__head">
                  <div class="lp-card__pair">
                    <div class="lp-card__icons">
                      <img
                        v-if="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0]"
                        :src="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0]"
                        alt=""
                      />
                      <div
                        v-else
                        class="crypto-icon-placeholder text-12px text-#111111 font-bold leading-none flex items-center justify-center"
                      >
                        {{ transformFirstChar(manaitem.tokenInfoExtended.tokenInfo.name) }}
                      </div>
                      <img src="@/assets/imgs/BTC.png" alt="BTC" />
                    </div>
                    <div>
                      <p class="lp-card__name">
                        {{ manaitem.tokenInfoExtended.tokenInfo.symbol || manaitem.tokenInfoExtended.tokenInfo.name }}
                        / BTC
                      </p>
                      <p class="lp-card__fee">
                        {{ formatTVL(manaitem.tokenInfoExtended.marketcap) }}
                      </p>
                    </div>
                  </div>
                  <button type="button" class="lp-card__manage" @click="natofluidity(manaitem)">
                    {{ _t18('header_5') }}
                  </button>
                </div>
                <div class="lp-card__grid">
                  <div>
                    <em>{{ _t18('my_9') }}</em>
                    <strong>{{ formatLP(manaitem.lpTokens) }}</strong>
                  </div>
                  <div>
                    <em>{{ _t18('my_10') }}</em>
                    <strong>
                      {{
                        formatRevenue(
                          manaitem.feeEarningsTokens,
                          manaitem.tokenInfoExtended.tokenInfo.name
                        )
                      }}
                    </strong>
                  </div>
                  <div>
                    <em>{{ _t18('coinIssuance_14') }}</em>
                    <strong>{{ formatTVL(manaitem.tokenInfoExtended.marketcap) }}</strong>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="empty-state">
              <img class="empty-state__img" src="@/assets/imgs/payfi/empty-record.png" alt="" />
              <p class="empty-state__title">{{ isZh ? '暂无记录' : _t18('fluidity_12') }}</p>
              <p class="empty-state__desc">
                {{ isZh ? '你的资产与参与记录会显示在这里。' : 'Your assets and activity will show up here.' }}
              </p>
            </div>
          </template>
        </div>
      </div>
    </div>
    <VTabBar v-if="isMobile" />
    <ManageDialog ref="manageDialog" />
    <MoveDialog
      ref="moveDialog"
      :btc-balance="balanceBTC"
      :bk2-balance="moveBk2Balance"
      :bk2-icon="moveBk2Icon"
      @success="onMoveSuccess"
    />
    <teamDialog ref="TeamDialog" />
    <RechargeDialog ref="rechargeDialog" :btcAddress="btcAddress" :icpAddress="icpAddress" :balance="balanceBTC"
      @success="onRechargeSuccess" />
    <RegisterDialog ref="registerDialog" />
    <TransactionDialog ref="transactionDialog" />
    <TokenTransactionDialog ref="tokenTransactionDialog" />
    <van-popup v-model:show="walletQrVisible" closeable round position="center" :close-on-click-overlay="true">
      <div class="flex flex-col items-center px-24px py-28px w-[280px] max-w-[90vw] bg-#FFFFFF">
        <div class="text-16px font-bold c-#121212 mb-16px text-center">
          {{ _t18('my_27') }}
        </div>
        <template v-if="walletAddres">
          <div class="p-12px rounded-12px bg-#fff">
            <QrCode :value="walletAddres" :size="200" />
          </div>
          <p class="text-12px c-#666 mt-14px break-all text-center leading-snug">
            {{ walletAddres }}
          </p>
        </template>
        <p v-else class="text-14px c-#78828A text-center">
          {{ _t18('trade_6') }}
        </p>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch, nextTick } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import ManageDialog from './components/manageDialog.vue'
import MoveDialog from './components/MoveDialog.vue'
import teamDialog from './components/teamDialog.vue'
import RechargeDialog from './components/RechargeDialog.vue'
import RegisterDialog from './components/RegisterDialog.vue'
import TransactionDialog from './components/TransactionDialog.vue'
import TokenTransactionDialog from './components/TokenTransactionDialog.vue'
import QrCode from '@/components/QrCode/index.vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { useRouter, useRoute } from 'vue-router'
import { CopyDocument } from '@element-plus/icons-vue'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR, formatStringWithPlaceholder, getCkBTCBalance, transferCkbtcToOwnSubaccount, contractLogin } = useWeb3()
import { getTemp, getTempYearMonthDay } from '@/utils/index'
import { Principal } from '@dfinity/principal'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
const router = useRouter()
const route = useRoute()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import useClipboard from 'vue-clipboard3'
const { toClipboard } = useClipboard()
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { bkbtcApi } from '@/utils/bkbtcApi.js'
import { getData, postData } from '@/utils/request.js'
import bk2Icon from '@/assets/imgs/bk2-1.png'
const canisterId = Principal.fromText('d4ytx-myaaa-aaaar-qb4zq-cai');
// 
// 缓存配置（5分钟）
const CACHE_DURATION = 5 * 60 * 1000
const cache = {
  btcPrice: { value: null, timestamp: 0 },
  addresses: { btcAddress: null, icpAddress: null, timestamp: 0 },
}

// BK2 代币扩展详情（用于兜底展示）
const fallbackBK2TokenInfoExtended = ref(null)
const getBK2TokenInfoExtended = async () => {
  try {
    const ModelContractActor = await ModelContract()
    const Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
    fallbackBK2TokenInfoExtended.value = Result?.[0] ?? null
  } catch (error) {
    fallbackBK2TokenInfoExtended.value = null
  }
}


const moveDialog = ref()
const transferringWalletBtc = ref(false)
const openMoveDialog = () => {
  moveDialog.value?.open()
}

const formatIcrcTransferError = (result) => {
  const err = result?.Err
  if (!err || typeof err !== 'object') {
    return t('my_85')
  }
  const key = Object.keys(err)[0]
  const detail = err[key]
  if (detail && typeof detail === 'object') {
    if (detail.message) return String(detail.message)
    if (detail.balance !== undefined) return t('my_76')
  }
  return key || t('my_85')
}

const transferWalletBtc = async () => {
  if (transferringWalletBtc.value) return
  if (!useAddressCounter.userPrincipal) {
    ElMessage.warning(t('header_10'))
    return
  }
  transferringWalletBtc.value = true
  try {
    const result = await transferCkbtcToOwnSubaccount()
    if (result && Object.prototype.hasOwnProperty.call(result, 'Ok')) {
      ElMessage.success(t('my_35'))
      await Promise.all([getCkbtcContractActor(), getcontractActor()])
    } else {
      ElMessage.warning(formatIcrcTransferError(result))
    }
  } catch (error) {
    ElMessage.error(error?.message || t('my_85'))
  } finally {
    transferringWalletBtc.value = false
  }
}

const isCacheValid = (cacheItem) => {
  return cacheItem.timestamp && Date.now() - cacheItem.timestamp < CACHE_DURATION
}

const btcPrice = ref('0')
const totalAssets = ref('0')
const temp = ref(false)

const getBTCPrice = async () => {
  try {
    if (isCacheValid(cache.btcPrice) && cache.btcPrice.value) {
      btcPrice.value = cache.btcPrice.value
      calculateTotalAssets()
      return
    }
    let Result = await bkbtcApi.getBTCPrice()
    btcPrice.value = Result.price
    cache.btcPrice = { value: Result.price, timestamp: Date.now() }
    calculateTotalAssets()
  } catch (error) {
  }
}
//计算总资产 = 我的持仓总资产
const calculateTotalAssets = () => {
  totalAssets.value = 0
  myPositions.value.forEach((item, index) => {
    const balance = satoshiToBTC(Number(item.balance))
    const price = satoshiToBTC(Number(item.tokenInfoExtended.price))
    const tokenValue = balance * price * Number(btcPrice.value)
    totalAssets.value += tokenValue
  })

  const btcValue = Number(balanceBTC.value) * Number(btcPrice.value)
  const walletBtcValue = Number(balanceWalletBTC.value) * Number(btcPrice.value)

  totalAssets.value += btcValue
  totalAssets.value += walletBtcValue
  totalAssets.value = Number(totalAssets.value).toFixed(3)
}

//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(walletAddres.value)
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}
const loading = ref(false)
const myPositions = ref([]) //我的持仓
const myCollect = ref([]) //我的收藏
const myCoinIssuance = ref([]) //我的发币
const management = ref([]) //流动性管理
const currentHour = ref(new Date().getHours())
const fallbackBK2Balance = ref('0')
const hasBk2OrBK2Position = (positions = []) => {
  return positions.some((item) => {
    const tokenName = item?.tokenInfoExtended?.tokenInfo?.name || item?.tokenInfoExtended?.tokenInfo?.symbol || ''
    const normalizedName = String(tokenName).toUpperCase()
    return normalizedName === 'BK2' || normalizedName === 'BK2'
  })
}

const getFallbackBK2Position = () => {
  const extended = fallbackBK2TokenInfoExtended.value
  const defaultTokenInfo = {
    name: 'BK2',
    symbol: 'BK2',
    iconUrl: [bk2Icon],
    canisterId,
  }
  const defaultExtended = {
    price5m: 0,
    kline7d: [],
    tokenInfo: defaultTokenInfo,
  }
  if (!extended) {
    return {
      __isFallbackBK2: true,
      balance: fallbackBK2Balance.value,
      kline7d: [],
      tokenInfoExtended: defaultExtended,
    }
  }
  const ti = extended.tokenInfo || {}
  const iconUrl = Array.isArray(ti.iconUrl) ? ti.iconUrl : (ti.iconUrl ? [ti.iconUrl] : [bk2Icon])
  return {
    __isFallbackBK2: true,
    balance: fallbackBK2Balance.value,
    kline7d: extended.kline7d ?? [],
    tokenInfoExtended: {
      ...extended,
      tokenInfo: { ...ti, canisterId, iconUrl },
    },
  }
}

// 持仓项展示用 price5m：兜底 BK2 用 fallbackBK2TokenInfoExtended，其余用 item
const getDisplayPrice5m = (item) => {
  if (item?.__isFallbackBK2) {
    const p = fallbackBK2TokenInfoExtended.value?.price5m
    return p != null && p !== '' ? Number(p) : 0
  }
  const p = item?.tokenInfoExtended?.price5m
  return p != null && p !== '' ? Number(p) : 0
}

const activeSection = ref('holdings')
const displayedPositions = computed(() => {
  const positions = Array.isArray(myPositions.value) ? myPositions.value : []
  return hasBk2OrBK2Position(positions) ? positions : [...positions, getFallbackBK2Position()]
})
const moveBk2Token = computed(() => {
  const positions = displayedPositions.value || []
  return (
    positions.find((item) => {
      const name = item?.tokenInfoExtended?.tokenInfo?.name || item?.tokenInfoExtended?.tokenInfo?.symbol || ''
      return String(name).toUpperCase() === 'BK2'
    }) || null
  )
})
const moveBk2Balance = computed(() => {
  if (!moveBk2Token.value) {
    return '0'
  }
  return satoshiToBTC(moveBk2Token.value.balance?.toString?.() ?? '0')
})
const moveBk2Icon = computed(() => {
  const iconUrl = moveBk2Token.value?.tokenInfoExtended?.tokenInfo?.iconUrl?.[0]
  return iconUrl || bk2Icon
})
const sectionTabs = computed(() => [
  { key: 'holdings', label: _t18('my_4') },
  { key: 'favorites', label: _t18('my_6') },
  { key: 'issuance', label: _t18('my_18') },
  { key: 'management', label: _t18('my_8') },
])
const sectionTitleMap = computed(() => ({
  holdings: _t18('my_4'),
  favorites: _t18('my_6'),
  issuance: _t18('my_18'),
  management: _t18('my_8'),
}))
const currentSectionTitle = computed(() => sectionTitleMap.value[activeSection.value] || '')
const greetingKey = computed(() => {
  const hour = currentHour.value
  if (hour >= 5 && hour < 12) {
    return 'my_37_morning'
  } else if (hour >= 12 && hour < 18) {
    return 'my_37_afternoon'
  } else {
    return 'my_37_evening'
  }
})
const selectSection = (key) => {
  activeSection.value = key
}

const { isMobile } = useScreen()
const type = ref('1')

const activeName = ref('1')

const manageDialog = ref()
const TeamDialog = ref()
const rechargeDialog = ref()
const registerDialog = ref()
const transactionDialog = ref()
const tokenTransactionDialog = ref()
const walletQrVisible = ref(false)

// 比特银行相关变量
const btcAddress = ref('')
const icpAddress = ref('')
// 打开交易记录弹窗方法
const openTransactionRecords = () => {
  transactionDialog.value.open()
}

// 打开代币交易记录弹窗方法
const openTokenTransactionRecords = (item) => {
  // 兜底 BK2 行点击：直接跳详情页，固定 canisterId
  if (item?.__isFallbackBK2 === true) {
    // tokenInfo.canisterId instanceof Principal
    //     ? tokenInfo.canisterId.toText()
    //     : Principal.fromUint8Array(tokenInfo.canisterId._arr).toText()

    tokenTransactionDialog.value.open({
      name:'BK2',
      symbol:'BK2',
      canisterId: 'd4ytx-myaaa-aaaar-qb4zq-cai',
    })
    // router.push({
    //   path: '/bkData',
    //   query: { id: 'd4ytx-myaaa-aaaar-qb4zq-cai' },
    // })
    return
  }
  
  const tokenInfo = item?.tokenInfoExtended?.tokenInfo
  if (!tokenInfo) {
    return
  }

  // if (tokenInfo.name === 'BK2' || tokenInfo.name === 'BK2') {
  //   // 跳详情页
  //   let canister = tokenInfo.canisterId
  //   if (!(canister instanceof Principal)) {
  //     if (canister && canister._arr) {
  //       canister = Principal.fromUint8Array(canister._arr)
  //     } else {
  //       return
  //     }
  //   }
  //   const canisterIdText = canister.toText()
  //   router.push({
  //     path: '/bkData',
  //     query: { id: canisterIdText },
  //   })
  // } else {
  //   const canisterId =
  //     tokenInfo.canisterId instanceof Principal
  //       ? tokenInfo.canisterId.toText()
  //       : Principal.fromUint8Array(tokenInfo.canisterId._arr).toText()

  //   tokenTransactionDialog.value.open({
  //     name: tokenInfo.name,
  //     symbol: tokenInfo.symbol,
  //     canisterId: canisterId,
  //   })
  // }
  const canisterId =
      tokenInfo.canisterId instanceof Principal
        ? tokenInfo.canisterId.toText()
        : Principal.fromUint8Array(tokenInfo.canisterId._arr).toText()
    
    tokenTransactionDialog.value.open({
      name: tokenInfo.name,
      symbol: tokenInfo.symbol,
      canisterId: canisterId,
    })

}

// 充值成功回调
const onRechargeSuccess = () => {
  getcontractActor()
  getCkbtcContractActor()
}

const onMoveSuccess = () => {
  getcontractActor()
  getCkbtcContractActor()
  getUserAllTokenBalances()
}

const open = async (val) => {
  if (val === '1' || val === '2' || val === '3') {
    manageDialog.value.open(val)
  } else if (val === '5') {
    // 检查缓存是否有效
    if (isCacheValid(cache.addresses) && cache.addresses.btcAddress && cache.addresses.icpAddress) {
      btcAddress.value = cache.addresses.btcAddress
      icpAddress.value = cache.addresses.icpAddress
      rechargeDialog.value.open()
      return
    }

    try {
      const icpAddressValue = useAddressCounter.userPrincipal
      const result = await bkbtcApi.getBTCAddress({ icp_address: icpAddressValue })

      if (result.data === null || !result.data) {
        registerDialog.value.open()
      } else {
        try {
          const icpAddressResult = await bkbtcApi.getICPAddress({ icp_address: icpAddressValue })

          btcAddress.value = result.data.btc_address
          icpAddress.value = icpAddressResult.data.icp_topup_address
          cache.addresses = {
            btcAddress: result.data.btc_address,
            icpAddress: icpAddressResult.data.icp_topup_address,
            timestamp: Date.now(),
          }
          rechargeDialog.value.open()
        } catch (error) {
          TeamDialog.value.open(val, result.data)
        }
      }
    } catch (error) {
      // 即使失败也打开TeamDialog
      TeamDialog.value.open(val)
    }
  } else {
    TeamDialog.value.open(val)
  }
}

const openBindParentDialogFromQuery = async () => {
  if (route.query.bindParent !== '1') return
  await nextTick()
  TeamDialog.value?.open('4')
  const nextQuery = { ...route.query }
  delete nextQuery.bindParent
  router.replace({
    path: route.path,
    query: nextQuery,
  })
}
const walletAddres = computed(() => {
  return useAddressCounter.userPrincipal
})
//跟新BTC余额
const renewCiclk = async () => {
  if (!useAddressCounter.userPrincipal) {
    await contractLogin()
    return
  }
  if (loading.value) return
  loading.value = true
  try {
    let getBTCCharge = await BTCCharge()
    let ckbtcbalance = await getBTCCharge.update_ckbtc_balance()
    if (ckbtcbalance.ok) {
      balanceBTC.value = satoshiToBTC(Number(ckbtcbalance.ok))
    } else {
      ElMessage.warning(_t18('my_81', { t }))
    }
    await getCkbtcContractActor();
    window.location.reload();
  } catch (error) {
    ElMessage.warning(_t18('my_81', { t }))
  } finally {
    loading.value = false
  }
}
const transformFirstChar = (input) => {
  if (!input || input.length === 0) {
    return _t18('trade_6') // 防止空字符串
  }

  const firstChar = input.charAt(0) // 获取第一个字符

  // 判断是否为小写字母
  if (firstChar >= 'a' && firstChar <= 'z') {
    // 转为大写并拼接剩余部分
    return firstChar.toUpperCase()
  } else {
    return firstChar // 如果第一个字符不是小写字母，保持原样
  }
}

const getFallbackBK2Balance = async () => {
  try {
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getUserTokenBalance({ tokenCid: canisterId, user: [] })
    fallbackBK2Balance.value = String(result || 0)
  } catch (error) {
    fallbackBK2Balance.value = '0'
  }
}
//获取我的持仓
const getUserAllTokenBalances = async () => {
  if (!useAddressCounter.userPrincipal) return
  loading.value = true
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.getUserAllTokenBalances({ user: [] })
    myPositions.value = Result
    if (!hasBk2OrBK2Position(Result)) {
      await Promise.all([getBK2TokenInfoExtended(), getFallbackBK2Balance()])
    } else {
      fallbackBK2Balance.value = '0'
      fallbackBK2TokenInfoExtended.value = null
    }
    calculateTotalAssets()
  } catch (error) {
  } finally {
    loading.value = false
  }
}
//获取我的收藏
const getUserFavoriteTokens = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.getUserFavoriteTokens({ user: [] })
    myCollect.value = Result
  } catch (error) {
  }
}
//获取子账户BTC余额
const balanceBTC = ref('0')

const getcontractActor = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    let getBTCCharge = await BTCCharge()
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
    if (ckbtcbalance.ok) {
      balanceBTC.value = satoshiToBTC(Number(ckbtcbalance.ok))
    }
  } catch (error) {
  }
}

//获取子账户BTC余额
const balanceWalletBTC = ref('0')

//获取钱包 ckbtc
const getCkbtcContractActor = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    let ckbtcbalance = await getCkBTCBalance()
    balanceWalletBTC.value = satoshiToBTC(Number(ckbtcbalance))
  } catch (error) {
  }
}

//获取我的发币
const getUserCreatedTokenList = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    let ModelContractActor = await ModelContract()
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    let Result = await ModelContractActor.getUserCreatedTokenList({ user: principal })
    myCoinIssuance.value = Result
  } catch (error) {
  }
}
//获取流动性管理
const getUserLiquidityPositions = async () => {
  if (!useAddressCounter.userPrincipal) return
  try {
    let ModelContractActor = await ModelContract()
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    let Result = await ModelContractActor.getUserLiquidityPositions({ user: principal, offset: [0], limit: [50] })
    management.value = Result.ok.items
  } catch (error) {
  }
}
//跳转到流动性页面
const natofluidity = async (item) => {
  // 检查 canisterId 是否是 Principal 实例
  if (item.tokenInfoExtended.tokenInfo.canisterId instanceof Principal) {
  } else {
    item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfoExtended.tokenInfo.canisterId._arr) // 转换为 Principal
  }
  // 确保可以调用 toText()
  const canisterIdText = item.tokenInfoExtended.tokenInfo.canisterId.toText()
  router.push({
    path: '/fluidity', // 路由地址
    query: { id: canisterIdText }, // 查询参数
  })
}

const goToBkData = () => {
  router.push('/bkData')
}

const goLvClaimPage = () => {
  router.push('/lvClaim')
}
// Generate chart path based on kline7d data (66x33)
const generateChartPath = (kline7d) => {
  // 如果没有数据或数据为空，返回默认路径
  if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
    return 'M 0,16.5 L 66,16.5' // 返回一条水平线
  }

  // 处理嵌套数组结构：kline7d[0] 才是实际的数据数组
  let dataArray = kline7d
  if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
    dataArray = kline7d[0]
  }

  if (!dataArray || dataArray.length === 0) {
    return 'M 0,16.5 L 66,16.5'
  }

  const width = 66
  const height = 33
  const padding = 2 // 上下留一些边距

  // 提取所有收盘价
  const closes = dataArray
    .map((item) => {
      // 处理 BigInt 类型的值
      if (!item || typeof item !== 'object') return null
      const close = typeof item.close === 'bigint' ? Number(item.close) : Number(item.close)
      return close
    })
    .filter((val) => val !== null && !isNaN(val) && isFinite(val))

  if (closes.length === 0) {
    return 'M 0,16.5 L 66,16.5'
  }

  // 找到最小值和最大值，用于归一化
  const minPrice = Math.min(...closes)
  const maxPrice = Math.max(...closes)
  const priceRange = maxPrice - minPrice || 1 // 避免除零

  // 计算每个点的坐标
  const denominator = closes.length > 1 ? closes.length - 1 : 1
  const points = closes.map((close, index) => {
    const x = (index / denominator) * width
    // Y坐标：价格越高，Y值越小（SVG坐标系，Y轴向下）
    const normalizedPrice = (close - minPrice) / priceRange
    const y = height - padding - normalizedPrice * (height - padding * 2)
    return { x, y }
  })

  // 生成 SVG 路径
  if (points.length === 1) {
    // 只有一个点时，用水平线段展示，避免出现 NaN
    const p = points[0]
    const xStart = 0
    const xEnd = width
    return `M ${xStart},${p.y} L ${xEnd},${p.y}`
  }

  let path = `M ${points[0].x},${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    path += ` L ${points[i].x},${points[i].y}`
  }

  return path
}

// Get change color for chart based on kline7d data (绿色=上涨，红色=下跌)
const getChangeColor = (kline7d) => {
  // 如果没有数据或数据为空，返回默认颜色
  if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
    return '#6b7280' // 灰色
  }

  // 处理嵌套数组结构：kline7d[0] 才是实际的数据数组
  let dataArray = kline7d
  if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
    dataArray = kline7d[0]
  }

  if (!dataArray || dataArray.length === 0) {
    return '#6b7280'
  }

  // 获取第一个和最后一个收盘价
  const firstItem = dataArray[0]
  const lastItem = dataArray[dataArray.length - 1]

  if (!firstItem || !lastItem || typeof firstItem !== 'object' || typeof lastItem !== 'object') {
    return '#6b7280'
  }

  // 处理 BigInt 类型的值
  const firstClose = typeof firstItem.close === 'bigint' ? Number(firstItem.close) : Number(firstItem.close)
  const lastClose = typeof lastItem.close === 'bigint' ? Number(lastItem.close) : Number(lastItem.close)

  // 判断价格变化
  if (isNaN(firstClose) || isNaN(lastClose) || !isFinite(firstClose) || !isFinite(lastClose)) {
    return '#6b7280'
  }

  // 如果最后一个价格大于第一个价格，显示绿色（上涨），否则显示红色（下跌）
  return lastClose >= firstClose ? '#22c55e' : '#ef4444'
}

// 格式化TVL值，将数字转换为$30K格式
const formatTVL = (value) => {
  if (!value || value === 0) return '$0'
  const num = Number(value)
  if (num >= 1000000) {
    return `$${(num / 1000000).toFixed(1)}M`
  } else if (num >= 1000) {
    return `$${(num / 1000).toFixed(0)}K`
  } else {
    return `$${num.toFixed(0)}`
  }
}

// 根据百分比值返回颜色类名
const getPercentageColor = (value) => {
  if (value > 0) {
    return 'c-#22E238' // 绿色
  } else if (value < 0) {
    return 'c-#E44949' // 红色
  } else {
    return 'c-#555555' // 灰色
  }
}

// 格式化LP代币数量
const formatLP = (value) => {
  if (!value || value === 0) return '0'
  const num = Number(value)
  if (num >= 10000) {
    return `${(num / 10000).toFixed(0)}W`
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`
  } else {
    return num.toFixed(0)
  }
}

// 格式化收益
const formatRevenue = (value, tokenName) => {
  if (!value || value === 0) return `0 `
  const num = Number(value)
  if (num >= 10000) {
    return `${(num / 10000).toFixed(0)}W `
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K`
  } else {
    return `${num.toFixed(0)} `
  }
}

///v1/invite/user/icp-status  查询用户 ICP 绑定状态
const hasIcpAddress = ref(false)
const getICPStatus = async () => {
  if (useAddressCounter.userBTCAddress) {
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    const addr = useAddressCounter.userBTCAddress
    const url = `/v1/invite/user/icp-status?btc_address=${encodeURIComponent(addr)}`
    const res = await getData(url)
    hasIcpAddress.value = res.hasIcpAddress
    if (!hasIcpAddress.value) {
      // 需要绑定 ICP 地址
      try {
        const bindRes = await postData('/v1/invite/user/bind-icp', {
          btc_address: useAddressCounter.userBTCAddress,
          icp_address: principal.toString(),
        })
        hasIcpAddress.value = true
      } catch (error) {
      }
    }

  } else {
    // 需要重新登录
  }
}

const loadMyPageData = () => {
  if (!useAddressCounter.userPrincipal) return
  getICPStatus()
  getBTCPrice()
  getcontractActor()
  getCkbtcContractActor()
  getUserAllTokenBalances()
  getUserFavoriteTokens()
  getUserCreatedTokenList()
  getUserLiquidityPositions()
}

onMounted(() => {
  openBindParentDialogFromQuery()
  if (!useAddressCounter.userPrincipal) {
    contractLogin()
    return
  }
  loadMyPageData()
})

watch(walletAddres, (value, oldValue) => {
  if (!value || value === oldValue) return
  loadMyPageData()
})

watch(
  () => route.query.bindParent,
  (value) => {
    if (value === '1') {
      openBindParentDialogFromQuery()
    }
  }
)
</script>

<style scoped lang="scss">
.my-page {
  min-height: 100vh;
  background: #fff;
  color: #111;
  overflow: auto;
}

.my-wrap {
  max-width: 720px;
  margin: 0 auto;
  padding: 8px 16px 110px;
}

.asset-head {
  padding: 8px 0 4px;
}

.asset-head__user {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
}

.asset-head__qr,
.asset-head__copy {
  border: none;
  background: transparent;
  color: #3b59f6;
  padding: 0;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.asset-head__meta {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  flex: 1;

  strong {
    font-size: 15px;
    font-weight: 700;
    color: #111;
  }

  em {
    font-style: normal;
    font-size: 12px;
    color: #8e8e93;
  }
}

.asset-head__label {
  margin: 0;
  font-size: 13px;
  color: #8e8e93;
}

.asset-head__value {
  margin: 6px 0 0;
  font-size: 36px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #111;
}

.asset-head__addr {
  margin-top: 10px;
  font-size: 12px;
  color: #8e8e93;
  word-break: break-all;
  cursor: pointer;
}

.action-primary {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 22px;
}

.action-primary__btn {
  height: 48px;
  border: none;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}

.action-primary__btn--dark {
  background: #111;
  color: #fff;
}

.action-primary__btn--light {
  background: #eef1f6;
  color: #111;
}

.action-primary__ico {
  font-size: 16px;
  line-height: 1;
}

.action-secondary {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 12px;

  button {
    height: 40px;
    border: none;
    border-radius: 999px;
    background: #f5f6f8;
    color: #111;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    padding: 0 4px;
  }
}

.section-tabs {
  display: flex;
  gap: 0;
  margin-top: 24px;
  border-bottom: 1px solid #eceef2;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
}

.section-tabs__item {
  flex: 0 0 auto;
  border: none;
  background: transparent;
  padding: 12px 14px;
  font-size: 14px;
  color: #8e8e93;
  cursor: pointer;
  position: relative;
  white-space: nowrap;
}

.section-tabs__item.is-active {
  color: #111;
  font-weight: 700;

  &::after {
    content: '';
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 0;
    height: 3px;
    border-radius: 999px;
    background: #111;
  }
}

.section-card {
  padding: 18px 0 0;
}

.section-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.section-card__title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.section-card__title {
  font-size: 16px;
  font-weight: 700;
  color: #111;
}

.section-card__count {
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background: #eef1f6;
  color: #555;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.section-card__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.section-card__hint {
  font-size: 12px;
  color: #8e8e93;
}

.section-card__action {
  border: none;
  background: #111;
  color: #fff;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 12px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.section-card__action--ghost {
  background: #f5f6f8;
  color: #111;
}

.section-card__action:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.loading-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.portfolio-list,
.fav-list {
  display: flex;
  flex-direction: column;
}

.portfolio-item,
.fav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #f0f1f4;
  cursor: pointer;
  background: transparent;
}

.portfolio-token,
.fav-item__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  flex: 1;
}

.portfolio-avatar,
.fav-item__avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  flex-shrink: 0;
  object-fit: cover;
}

.portfolio-name,
.fav-item__name {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #111;
}

.portfolio-symbol,
.fav-item__meta,
.portfolio-sub {
  margin: 3px 0 0;
  font-size: 12px;
  color: #8e8e93;
}

.portfolio-stats,
.fav-item__right {
  text-align: right;
  flex-shrink: 0;
}

.portfolio-value {
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #111;
}

.portfolio-transfer {
  margin-top: 6px;
  border: none;
  background: #111;
  color: #fff;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.portfolio-transfer:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.portfolio-change {
  margin: 4px 0 0;
  font-size: 12px;
  color: #8e8e93;
}

.portfolio-change.positive {
  color: #1f9d55;
}

.portfolio-change.negative {
  color: #e44949;
}

.fav-item__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 62px;
  height: 28px;
  padding: 0 10px;
  border-radius: 8px;
  background: #f2f3f5;
  color: #555;
  font-size: 12px;
  font-weight: 700;
}

.fav-item__badge.up {
  background: #e8f8ee;
  color: #1f9d55;
}

.fav-item__badge.down {
  background: #fdecec;
  color: #e44949;
}

.lp-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.lp-card {
  border: 1px solid #eceef2;
  border-radius: 16px;
  padding: 14px;
  background: #fff;
}

.lp-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.lp-card__pair {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.lp-card__icons {
  display: flex;
  align-items: center;

  img,
  .crypto-icon-placeholder {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 2px solid #fff;
    background: #f5f6f8;
    object-fit: cover;
  }

  img + img,
  img + .crypto-icon-placeholder,
  .crypto-icon-placeholder + img {
    margin-left: -8px;
  }
}

.lp-card__name {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  color: #111;
}

.lp-card__fee {
  margin: 2px 0 0;
  font-size: 12px;
  color: #8e8e93;
}

.lp-card__manage {
  border: none;
  background: transparent;
  color: #3b59f6;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  flex-shrink: 0;
}

.lp-card__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  border-top: 1px solid #f0f1f4;
  padding-top: 12px;

  > div {
    text-align: center;
    padding: 0 4px;

    &:not(:last-child) {
      border-right: 1px solid #f0f1f4;
    }
  }

  em {
    display: block;
    font-style: normal;
    font-size: 11px;
    color: #8e8e93;
    margin-bottom: 4px;
  }

  strong {
    display: block;
    font-size: 13px;
    font-weight: 700;
    color: #111;
    word-break: break-all;
  }
}

.empty-state {
  text-align: center;
  padding: 48px 16px 56px;
}

.empty-state__img {
  width: 120px;
  height: 120px;
  margin: 0 auto 16px;
  display: block;
  object-fit: contain;
}

.empty-state__title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #8e8e93;
}

.empty-state__desc {
  margin: 8px 0 0;
  font-size: 13px;
  color: #b0b3ba;
  line-height: 1.5;
}

@media (min-width: 768px) {
  .my-page {
    background: #f7f8fb;
  }

  .my-wrap {
    width: 100%;
    max-width: 1280px;
    margin: 28px auto 48px;
    padding: 28px 32px 36px;
    background: #ffffff;
    border-radius: 24px;
    border: 1px solid rgba(16, 24, 40, 0.06);
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.06);
    box-sizing: border-box;
  }

  .asset-head {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      'user user'
      'label value'
      'addr addr';
    column-gap: 24px;
    row-gap: 6px;
    align-items: end;
    padding-bottom: 8px;
  }

  .asset-head__user {
    grid-area: user;
    margin-bottom: 12px;
  }

  .asset-head__label {
    grid-area: label;
    align-self: end;
  }

  .asset-head__value {
    grid-area: value;
    margin: 0;
    font-size: 44px;
    text-align: right;
  }

  .asset-head__addr {
    grid-area: addr;
    margin-top: 4px;
  }

  .action-primary {
    margin-top: 28px;
    gap: 16px;
    max-width: 480px;
  }

  .action-secondary {
    margin-top: 14px;
    max-width: 640px;
    gap: 12px;

    button {
      height: 44px;
      font-size: 13px;
    }
  }

  .section-tabs {
    margin-top: 32px;
  }

  .section-tabs__item {
    padding-left: 18px;
    padding-right: 18px;
    font-size: 15px;
  }

  .section-card {
    padding-top: 22px;
  }

  .portfolio-item,
  .fav-item {
    padding-left: 4px;
    padding-right: 4px;
  }
}
</style>
