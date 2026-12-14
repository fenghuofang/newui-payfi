<template>
  <div class="h-[100vh] overflow-auto bg-#FFF loading-overlay-wrapper">
    <!-- <LoadingOverlay
      :visible="loading"
      label="Loading"
      caption="Dashboard"
    /> -->
    <!-- <VNavBar v-if="isMobile" />
  <VMenu v-else /> -->
    <div class="bg-#121212 h-427px rounded-bl-24px rounded-br-24px">
      <div class="flex items-center pt-20px pl-[24px]">
        <div>
          <img class="w-[40px] h-[40px] rounded-[50%]" src="@/assets/imgs/touxiang.png" alt="" />
        </div>
        <div class="ml-[15px] min-w-0 flex-1">
          <div class="flex items-center gap-8px min-w-0">
            <!-- 二维码 -->
            <button type="button"
              class="inline-flex shrink-0 items-center justify-center border-none bg-transparent p-0 cursor-pointer text-12px c-#78828A hover:c-white"
              :title="_t18('my_27')" @click="walletQrVisible = true">
              <van-icon name="qr" size="30" />
              <!-- <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="currentColor"
                aria-hidden="true">
                <path
                  d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm6-2h2v2h-2v-2zm4 0h2v2h-2v-2zm0 4h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 0h2v2h-2v-2z" />
              </svg> -->
            </button>
            <span class="min-w-0 truncate text-18px c-white">
              {{ formatStringWithPlaceholder(walletAddres) }}
            </span>
            <el-icon class="shrink-0 cursor-pointer text-18px c-white" @click="CopyClick">
              <CopyDocument />
            </el-icon>
          </div>
        </div>
      </div>
      <div class="my-img m-[24px] h-[204px] p-19px flex justify-between">
        <div>
          <p class="text-14px c-white">{{ _t18('my_38') }}</p>
          <p class="text-24px c-white mt-5px">${{ FROMATNUMBER(totalAssets) }}</p>
        </div>
        <div>
          <img class="w-[40px] h-[40px] rounded-[50%]" src="@/assets/imgs/Wallet_slices1/mg1.png" alt="" />
        </div>
      </div>
      <div class="flex items-center mx-24px">
        <div class="flex-1 text-center" @click="open('1')">
          <p class="w-40px mx-auto">
            <img class="w-40px mx-auto" src="@/assets/imgs/Wallet_slices1/mg2.png" alt="" />
          </p>
          <p class="text-center mt-5px">{{ _t18('my_2') }}</p>
        </div>
        <div class="flex-1 text-center" @click="open('2')">
          <p class="w-40px mx-auto">
            <img class="w-40px mx-auto" src="@/assets/imgs/Wallet_slices1/mg4.png" alt="" />
          </p>
          <p class="text-center mt-5px">{{ _t18('my_3') }}</p>
        </div>
        <div class="flex-1 text-center" @click="open('3')">
          <p class="w-40px mx-auto">
            <img class="w-40px mx-auto" src="@/assets/imgs/Wallet_slices1/mg3.png" alt="" />
          </p>
          <p class="text-center mt-5px">{{ _t18('my_25') }}</p>
        </div>
        <div class="flex-1 text-center" @click="openMoveDialog">
          <p class="w-40px mx-auto">
            <img class="w-[40px] h-[40px]" src="@/assets/imgs/btc_64x64.png" alt="" />
          </p>
          <p class="text-center mt-5px">{{ _t18('my_43') }}</p>
        </div>
        <div class="flex-1 text-center" @click="open('4')">
          <p class="w-40px mx-auto">
            <img class="w-40px mx-auto" src="@/assets/imgs/Wallet_slices1/mg5.png" alt="" />
          </p>
          <p class="text-center mt-5px">{{ _t18('my_26') }}</p>
        </div>
      </div>
    </div>

    <div class="section-tabs">
      <button v-for="tab in sectionTabs" :key="tab.key" class="section-tabs__item"
        :class="{ 'is-active': activeSection === tab.key }" @click="selectSection(tab.key)">
        {{ tab.label }}
      </button>
    </div>
    <div>
      <div class="section-card">
        <div class="section-card__header">
          <span class="section-card__title">{{ currentSectionTitle }}</span>
          <div v-if="activeSection === 'holdings'" class="section-card__actions">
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
                    <p class="portfolio-symbol">BTC</p>
                  </div>
                </div>
                <div class="crypto-chart">
                  <svg width="70" height="25" viewBox="0 0 66 33" fill="none">
                    <path :d="generateChartPath(null)" :stroke="getChangeColor(null)" stroke-width="2" fill="none"
                      stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(balanceWalletBTC) }} </p>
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
                    <p class="portfolio-symbol">BTC</p>
                  </div>
                </div>
                <div class="crypto-chart">
                  <svg width="70" height="25" viewBox="0 0 66 33" fill="none">
                    <path :d="generateChartPath(null)" :stroke="getChangeColor(null)" stroke-width="2" fill="none"
                      stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(balanceBTC) }} </p>
                </div>
              </div>
              <div class="portfolio-item" v-for="(item, index) in displayedPositions"
                :key="`${item.tokenInfoExtended?.tokenInfo?.name || 'token'}-${index}`"
                @click="openTokenTransactionRecords(item)">
                <div class="portfolio-token">
                  <img v-if="item.tokenInfoExtended.tokenInfo.iconUrl[0]"
                    :src="item.tokenInfoExtended.tokenInfo.iconUrl[0]" alt="" class="portfolio-avatar" />
                  <div v-else
                    class="crypto-icon-placeholder portfolio-avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center">
                    {{ transformFirstChar(item.tokenInfoExtended.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="portfolio-name">{{ item.tokenInfoExtended.tokenInfo.name }}</p>
                    <p class="portfolio-symbol">{{ item.tokenInfoExtended.tokenInfo.symbol }}</p>
                  </div>
                </div>
                <div class="crypto-chart">
                  <svg width="70" height="25" viewBox="0 0 66 33" fill="none">
                    <path :d="generateChartPath(item.kline7d || item.tokenInfoExtended?.kline7d)"
                      :stroke="getChangeColor(item.kline7d || item.tokenInfoExtended?.kline7d)" stroke-width="2"
                      fill="none" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <div class="portfolio-stats">
                  <p class="portfolio-value">{{ FROMATNUMBER(satoshiToBTC(item.balance.toString())) }} </p>
                  <p class="portfolio-change"
                    :class="{ positive: getDisplayPrice5m(item) > 0, negative: getDisplayPrice5m(item) < 0 }">
                    <span v-if="getDisplayPrice5m(item) > 0">+</span>{{ getDisplayPrice5m(item) }}%
                  </p>
                </div>
              </div>

            </div>
          </template>

          <template v-else-if="activeSection === 'favorites'">
            <div v-if="myCollect.length" class="token-table">
              <div class="token-table__head">
                <div class="token-table__cell token-table__cell--token">{{ _t18('trade_1') }}</div>
                <div class="token-table__cell text-center">{{ _t18('coinIssuance_14') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_82') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_83') }}</div>
                <div class="token-table__cell text-right">{{ _t18('my_84') }}</div>
              </div>
              <div class="token-table__row" v-for="Vitem in myCollect" :key="Vitem">
                <div class="token-table__cell token-table__cell--token">
                  <img v-if="Vitem.tokenInfo.iconUrl[0]" :src="Vitem.tokenInfo.iconUrl[0]" alt=""
                    class="table-avatar" />
                  <div v-else
                    class="crypto-icon-placeholder table-avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center">
                    {{ transformFirstChar(Vitem.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="token-name">{{ Vitem.tokenInfo.name }}</p>
                    <p class="token-meta">{{ getTempYearMonthDay(Number(Vitem.tokenInfo.created_time) / 1000000) }}</p>
                  </div>
                </div>
                <div class="token-table__cell text-center">{{ formatTVL(Vitem.marketcap) }}</div>
                <div class="token-table__cell text-center">
                  <span :class="getPercentageColor(Vitem.price1h)"> <span v-if="Vitem.price1h > 0">+</span>{{
                    Vitem.price1h }}% </span>
                </div>
                <div class="token-table__cell text-center">
                  <span :class="getPercentageColor(Vitem.price6h)"> <span v-if="Vitem.price6h > 0">+</span>{{
                    Vitem.price6h }}% </span>
                </div>
                <div class="token-table__cell text-right">
                  <span :class="getPercentageColor(Vitem.price24h)"> <span v-if="Vitem.price24h > 0">+</span>{{
                    Vitem.price24h }}% </span>
                </div>
              </div>
            </div>
            <p v-else class="empty-state">
              {{ _t18('fluidity_12') }}
            </p>
          </template>

          <template v-else-if="activeSection === 'issuance'">
            <div v-if="myCoinIssuance.length" class="token-table">
              <div class="token-table__head">
                <div class="token-table__cell token-table__cell--token">{{ _t18('trade_1') }}</div>
                <div class="token-table__cell text-center">{{ _t18('coinIssuance_14') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_82') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_83') }}</div>
                <div class="token-table__cell text-right">{{ _t18('my_84') }}</div>
              </div>
              <div class="token-table__row" v-for="Coiitem in myCoinIssuance" :key="Coiitem">
                <div class="token-table__cell token-table__cell--token">
                  <img v-if="Coiitem.tokenInfo.iconUrl[0]" :src="Coiitem.tokenInfo.iconUrl[0]" alt=""
                    class="table-avatar" />
                  <div v-else
                    class="crypto-icon-placeholder table-avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center">
                    {{ transformFirstChar(Coiitem.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="token-name">{{ Coiitem.tokenInfo.name }}</p>
                    <p class="token-meta">{{ getTempYearMonthDay(Number(Coiitem.tokenInfo.created_time) / 1000000) }}
                    </p>
                  </div>
                </div>
                <div class="token-table__cell text-center">{{ formatTVL(Coiitem.marketcap) }}</div>
                <div class="token-table__cell text-center">
                  <span :class="getPercentageColor(Coiitem.price1h)"> <span v-if="Coiitem.price1h > 0">+</span>{{
                    Coiitem.price1h }}% </span>
                </div>
                <div class="token-table__cell text-center">
                  <span :class="getPercentageColor(Coiitem.price6h)"> <span v-if="Coiitem.price6h > 0">+</span>{{
                    Coiitem.price6h }}% </span>
                </div>
                <div class="token-table__cell text-right">
                  <span :class="getPercentageColor(Coiitem.price24h)"> <span v-if="Coiitem.price24h > 0">+</span>{{
                    Coiitem.price24h }}% </span>
                </div>
              </div>
            </div>
            <p v-else class="empty-state">
              {{ _t18('fluidity_12') }}
            </p>
          </template>

          <template v-else>
            <div v-if="management.length" class="token-table">
              <div class="token-table__head">
                <div class="token-table__cell token-table__cell--token">{{ _t18('trade_1') }}</div>
                <div class="token-table__cell text-center">{{ _t18('coinIssuance_14') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_9') }}</div>
                <div class="token-table__cell text-center">{{ _t18('my_10') }}</div>
                <div class="token-table__cell text-right">{{ _t18('trade_5') }}</div>
              </div>
              <div class="token-table__row" v-for="manaitem in management" :key="manaitem">
                <div class="token-table__cell token-table__cell--token">
                  <img v-if="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0]"
                    :src="manaitem.tokenInfoExtended.tokenInfo.iconUrl[0]" alt="" class="table-avatar" />
                  <div v-else
                    class="crypto-icon-placeholder table-avatar text-14px text-#111111 font-bold leading-none flex items-center justify-center">
                    {{ transformFirstChar(manaitem.tokenInfoExtended.tokenInfo.name) }}
                  </div>
                  <div>
                    <p class="token-name">{{ manaitem.tokenInfoExtended.tokenInfo.name }}</p>
                    <p class="token-meta">{{
                      getTempYearMonthDay(Number(manaitem.tokenInfoExtended.tokenInfo.created_time) / 1000000) }}</p>
                  </div>
                </div>
                <div class="token-table__cell text-center">{{ formatTVL(manaitem.tokenInfoExtended.marketcap) }}</div>
                <div class="token-table__cell text-center">
                  <p class="table-detail">{{ formatLP(manaitem.lpTokens) }} </p>
                  <!-- <p class="table-detail mt-4px">{{ satoshiToBTC(Number(manaitem.feeEarningsBtc || 0), 2) }} BTC</p> -->
                </div>
                <div class="token-table__cell text-center">
                  <p class="table-detail">{{ formatRevenue(manaitem.feeEarningsTokens,
                    manaitem.tokenInfoExtended.tokenInfo.name) }}</p>
                </div>
                <div class="token-table__cell text-right">
                  <button class="manage-button" @click="natofluidity(manaitem)">
                    {{ _t18('header_5') }}
                  </button>
                </div>
              </div>
            </div>
            <p v-else class="empty-state">
              {{ _t18('fluidity_12') }}
            </p>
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
:deep(.el-tabs__nav-wrap:after) {
  height: 0px;
}

:deep(.el-tabs__item) {
  padding: 0 10px;
  color: #6d6c73;
}

:deep(.el-tabs__item.is-active, .el-tabs__item:hover) {
  color: #fff;
}

:deep(.el-tabs__active-bar) {
  background-color: #3c42ff;
}

.crypto-chart {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  min-width: 66px;
  max-width: 35%;

  @media (min-width: 480px) {
    padding: 0 8px;
  }

  @media (min-width: 640px) {
    padding: 0 12px;
    max-width: 40%;
  }

  @media (min-width: 768px) {
    padding: 0 16px;
    max-width: 48%;
  }

  svg {
    width: 66px;
    height: 33px;
    display: block;
    flex-shrink: 0;
  }
}

.portfolio-item {
  cursor: pointer;
  transition: all 0.2s ease;
  background: rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  border: 1px solid rgba(129, 140, 248, 0.25);
  box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
}

.portfolio-item:hover {
  background-color: #f9f9f9;
}

.portfolio-section {
  padding: 20px 24px;
}

.section-tabs {
  display: flex;
  background: #f8fafc;
  border-radius: 12px;
  margin: 0px 12px;
  margin-top: 24px;
  padding: 4px;
  gap: 6px;
  background: rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  border: 1px solid rgba(129, 140, 248, 0.25);
  box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
}

.section-tabs__item {
  flex: 1;
  border: none;
  background: transparent;
  border-radius: 999px;
  padding: 10px 8px;
  font-size: 14px;
  color: #8e9bae;
  cursor: pointer;
  transition: all 0.2s;
}

.section-tabs__item.is-active {
  background: #fff;
  color: #111;
  font-weight: 600;
  box-shadow: 0 6px 16px rgba(69, 105, 255, 0.12);
}

.section-card {
  border-radius: 24px;
  padding: 24px;
}

.section-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-card__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-card__title {
  font-size: 18px;
  font-weight: 700;
  color: #111;
}

.section-card__action {
  border: none;
  background: #7d41ff;
  color: #fff;
  border-radius: 999px;
  padding: 8px 20px;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
}

.section-card__action--ghost {
  background: #ffffff;
  color: #111111;
  border: 1px solid #e5e7eb;
}

.section-card__action:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.loading-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.portfolio-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.portfolio-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8f9fb;
  border-radius: 18px;
  padding: 16px;
}

.portfolio-token {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.portfolio-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.portfolio-name {
  font-size: 16px;
  font-weight: 700;
  color: #111;
}

.portfolio-symbol {
  font-size: 12px;
  color: #9ca4ab;
}

.portfolio-stats {
  text-align: right;
  min-width: 120px;
}

.portfolio-value {
  font-size: 14px;
  font-weight: 700;
  color: #111;
}

.portfolio-transfer {
  margin-top: 6px;
  border: none;
  background: #7d41ff;
  color: #fff;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
}

.portfolio-transfer:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.portfolio-change {
  font-size: 12px;
  margin-top: 4px;
  color: #555;
}

.portfolio-change.positive {
  color: #22e238;
}

.portfolio-change.negative {
  color: #e44949;
}

.token-table {
  width: 100%;
  overflow-x: auto;
  padding-bottom: 6px;
}

.token-table__head,
.token-table__row {
  display: grid;
  grid-template-columns: 2fr repeat(3, 1fr) 1fr;
  align-items: center;
  padding: 12px 0;
}

.token-table__head {
  border-bottom: 1px solid #f0f0f0;
  color: #9ca4ab;
  font-size: 12px;
  font-weight: 500;
}

.token-table__row {
  border-bottom: 1px solid #f5f5f5;
}

.token-table__cell {
  font-size: 13px;
  color: #111;
}

.token-table__cell--token {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.token-name {
  font-size: 14px;
  font-weight: 600;
  color: #111;
}

.token-meta {
  font-size: 10px;
  color: #9ca4ab;
}

.table-detail {
  font-size: 12px;
  color: #111;
}

.manage-button {
  border: 1px solid #7d41ff;
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 12px;
  color: #111;
  background: #fff;
  cursor: pointer;
}

.empty-state {
  text-align: center;
  color: #9ca4ab;
  font-size: 14px;
  padding: 40px 0;
}

@media (max-width: 768px) {

  .token-table__head,
  .token-table__row {
    grid-template-columns: 1.8fr repeat(4, 1fr);
    gap: 4px;
  }

  .token-table__cell,
  .token-table__head {
    font-size: 12px;
  }

  .token-name {
    font-size: 13px;
  }

  .token-table__cell--token {
    gap: 8px;
  }

  .table-avatar {
    width: 36px;
    height: 36px;
  }
}
</style>
