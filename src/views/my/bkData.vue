<template>
  <div class="bk-page">
    <VNavBack :title="_t18('bk_1')" />

    <!-- <header class="bk-header">
      <div
        class="bk-header__left"
        @click="goHome"
      >
        <span class="bk-header__icon">
          <img
            src="@/assets/imgs/bknav.png"
            alt=""
          />
        </span>
        <span class="bk-header__title">{{ _t18('bk_1') }}</span>
      </div>
      <div class="bk-header__right">
        <span class="bk-header__dot"></span>
        <span class="bk-header__addr">{{ shortAddress }}</span>
      </div>
    </header> -->

    <main class="bk-content">
      <!-- LP Data -->
      <section class="bk-lp">
        <div class="bk-lp__stats">
          <!-- <div>
            <div class="bk-lp__label">{{ _t18('bk_2') }}</div>
            <div class="bk-lp__value">{{ FROMATNUMBER(satoshiToBTC(Number(btcReserve), 3)) }} BTC</div>
          </div> -->
          <div class="stat-card">
            <div class="stat-label">{{ _t18('trade_3') }}</div>
            <div class="stat-value">{{ FROMATNUMBER(satoshiToBTC(Number(gettokenInfo.marketcap), 2)) }} BTC</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">{{ _t18('trade_59') }}</div>
            <div class="stat-value token-detail-value--green">{{ liquidityInfo.addBtcAmount }} BTC</div>
          </div>
        </div>
        <div class="bk-lp__row">
          <div class="bk-lp__col">
            <div class="bk-lp__sublabel">{{ _t18('bk_3') }}</div>
            <div class="bk-lp__subvalue">{{ lpData.addressCount }}</div>
          </div>
          <div class="bk-lp__col">
            <div class="bk-lp__sublabel">{{ _t18('bk_4') }}</div>
            <div class="bk-lp__subvalue bk-lp__subvalue--green">{{ (lpData.myRatio * 100).toFixed(4) }}%</div>
          </div>
          <div class="bk-lp__col">
            <div class="bk-lp__sublabel">{{ _t18('bk_5') }}</div>
            <div class="bk-lp__subvalue">{{ formatLP(lpData.myAmount) }}</div>
          </div>
        </div>
      </section>

      <!-- Economic Model -->
      <h3 class="bk-section-title">{{ _t18('bk_6') }}</h3>
      <div class="bk-economic">
        <div class="bk-economic__card">
          <div class="bk-economic__header">
            <img src="@/assets/imgs/bkxh.png" class="bk-economic__icon" alt="" />
            <span>{{ _t18('bk_7') }}</span>
          </div>
          <div class="bk-economic__sublabel">{{ _t18('bk_8') }}</div>
          <div class="bk-economic__value">{{ formatSatoshiStat(economicData.burnTotal) }}</div>
          <div class="bk-economic__daily">
            <div class="bk-economic__daily-item">
              <span class="bk-economic__daily-label">{{ _t18('bk_9') }}</span>
              <span class="bk-economic__daily-val bk-economic__daily-val--red">+ {{
                formatSatoshiStat(economicData.burnToday) }}</span>
            </div>
            <!-- <div class="bk-economic__daily-item">
              <span class="bk-economic__daily-label">{{ _t18('bk_10') }}</span>
              <span class="bk-economic__daily-val bk-economic__daily-val--gray">{{ formatSatoshiStat(economicData.burnYesterday) }}</span>
            </div> -->
          </div>
        </div>
        <div class="bk-economic__card">
          <div class="bk-economic__header">
            <img src="@/assets/imgs/bksf.png" class="bk-economic__icon" alt="" />
            <span>{{ _t18('bk_11') }}</span>
          </div>
          <div class="bk-economic__sublabel">{{ _t18('bk_12') }}</div>
          <div class="bk-economic__value">{{ formatSatoshiStat(economicData.releaseTotal) }}</div>
          <div class="bk-economic__daily">
            <div class="bk-economic__daily-item">
              <span class="bk-economic__daily-label">{{ _t18('bk_13') }}</span>
              <span class="bk-economic__daily-val bk-economic__daily-val--green">+ {{
                formatSatoshiStat(economicData.releaseToday) }}</span>
            </div>
            <!-- <div class="bk-economic__daily-item">
              <span class="bk-economic__daily-label">{{ _t18('bk_14') }}</span>
              <span class="bk-economic__daily-val bk-economic__daily-val--gray">{{ formatSatoshiStat(economicData.releaseYesterday) }}</span>
            </div> -->
          </div>
        </div>
      </div>

      <!-- Community Network -->
      <!-- <h3 class="bk-section-title">{{ _t18('bk_15') }}</h3> -->
      <div class="bk-community mt-20px">
        <div class="bk-community__identity">
          <div class="bk-community__top">
            <div class="bk-community__cell">
              <div class="bk-community__label">{{ _t18('bk_16') }}</div>
              <div class="bk-community__identity-wrap">
                <span class="bk-community__badge" v-if="zoneIdentity.is1 || zoneIdentity.is2">
                  {{ zoneIdentity.is2 ? 'S2' : 'S1' }}
                </span>
                <span class="bk-community__gen">{{ _t18('bk_17') }} {{ userPrincipal }}</span>
              </div>
            </div>
            <div class="bk-community__cell">
              <div class="bk-community__label text-right">{{ _t18('bk_18') }}</div>
              <div class="bk-community__value text-right">{{ zoneIdentity.teamTotalUsers }}</div>
            </div>
          </div>
          <div class="bk-community__subcards">
            <div class="bk-community__subcard">
              <div class="bk-community__label">{{ _t18('bk_19') }}</div>
              <div class="bk-community__value">{{ FROMATNUMBER(zoneIdentity.bigZone) }}</div>
            </div>
            <div class="bk-community__subcard">
              <div class="bk-community__label">{{ _t18('bk_20') }}</div>
              <div class="bk-community__value">{{ FROMATNUMBER(zoneIdentity.smallZone) }}</div>
            </div>
          </div>
        </div>

        <!-- 超级节点区域始终显示 -->
        <div class="bk-rewards-section">
          <div class="bk-reward-unified-card">
            <!-- 头部 -->
            <div class="bk-reward-unified__header">
              <div class="flex items-center gap-12px">
                <span class="bk-reward-unified__icon">
                  <img src="@/assets/imgs/supernode.png" alt="" />
                </span>
                <div class="bk-reward-unified__title">{{ _t18('bk_68') }}</div>
              </div>
              <div class="flex justify-between mt-10px">
                <div class="text-#000">{{ _t18('bk_67') }}{{ nodeSharePercentage }}</div>
                <!-- <div class="text-#000 ">{{ _t18('bk_71') }}{{ nodeShareRatio }}</div> -->
              </div>

              <!-- <div class="text-#000 ml-30px">持股数量：{{nodeSharePercentage}}</div> -->
              <!-- <div class="text-#000 ml-30px">持股比例：{{nodeSharePercentage}}</div> -->
            </div>
            


            <!-- 奖励列表 -->
            <div class="bk-reward-unified__list">
              <div class="bk-reward-bk2-row">
                <div class="bk-reward-bk2-card">
                  <div class="bk-reward-bk2__header">
                    <span class="bk-reward-bk2__name">{{ _t18('bk_64') }}</span>
                  </div>
                  <div class="bk-reward-bk2__value">
                    <span class="bk-reward-bk2__amount bk-reward-bk2__amount--highlight">{{
                      rewardsData.nodeBk2.totalDisplayAmount }}</span>
                  </div>
                  <div class="bk-reward-bk2__header">
                    <span class="bk-reward-bk2__name">{{ _t18('bk_63') }}</span>
                  </div>
                  <div class="bk-reward-bk2__value">
                    <span class="bk-reward-bk2__amount bk-reward-bk2__amount--highlight">{{
                      rewardsData.nodeBk2.displayAmount }}</span>
                  </div>
                  <button class="bk-reward-bk2__btn"
                    :disabled="nodeRewardsClaimLoading.nodeBk2 || rewardsData.nodeBk2.displayAmount === '0'"
                    @click="onClaimReward('nodeBk2')">
                    {{ nodeRewardsClaimLoading.nodeBk2 ? _t18('bk_35') : _t18('bk_34') }}
                  </button>
                </div>

                <div class="bk-reward-unified__item">
                  <div class="bk-reward-unified__item-header">
                    <span class="bk-reward-unified__name">{{ _t18('bk_22') }}</span>
                  </div>
                  <div class="bk-reward-unified__stats bk-reward-unified__stats--single">
                    <div class="bk-reward-unified__stat">
                      <span class="bk-reward-unified__stat-value bk-reward-unified__stat-value--highlight">{{
                        rewardsData.node.totalDisplayAmount }}</span>
                    </div>
                  </div>
                  <div class="bk-reward-unified__item-header">
                    <span class="bk-reward-unified__name">{{ _t18('bk_63') }}</span>
                  </div>
                  <div class="bk-reward-unified__stats bk-reward-unified__stats--single">
                    <div class="bk-reward-unified__stat">
                      <span class="bk-reward-unified__stat-value bk-reward-unified__stat-value--highlight">{{
                        rewardsData.node.displayAmount }}</span>
                    </div>
                  </div>
                  <button class="bk-reward-unified__btn"
                    :disabled="nodeRewardsClaimLoading.node || rewardsData.node.displayAmount === '0'"
                    @click="onClaimReward('node')">
                    {{ nodeRewardsClaimLoading.node ? _t18('bk_35') : _t18('bk_34') }}
                  </button>
                </div>
              </div>
            </div>
            <!-- 里程碑奖励 -->
            <div class="bk-reward-bk2-card mt-10px">
              <div class="bk-reward-bk2__header">
                <span class="bk-reward-bk2__name">{{ _t18('bk_65') }}</span>
                <span class="bk-reward-bk2__unit">BK2</span>
              </div>
              <div class="bk-reward-bk2__value">
                <span class="bk-reward-bk2__amount bk-reward-bk2__amount--highlight">{{
                  rewardsData.milestone.displayAmount }}</span>
              </div>
              <button class="bk-reward-bk2__btn"
                :disabled="nodeRewardsClaimLoading.milestone || rewardsData.milestone.displayAmount === '0'"
                @click="onClaimReward('milestone')">
                {{ nodeRewardsClaimLoading.milestone ? _t18('bk_35') : _t18('bk_34') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Earnings -->
      <h3 class="bk-section-title">{{ _t18('bk_24') }}</h3>
      <div class="bk-earnings">
        <div class="bk-earnings__card">
          <div class="bk-earnings__label">{{ _t18('bk_25') }}</div>
          <div class="bk-earnings__value bk-earnings__value--orange">{{ FROMATNUMBER(combinedClaimableBk2AllLp) }}</div>
        </div>
        <div class="bk-earnings__card">
          <div class="bk-earnings__label">{{ _t18('bk_26') }}</div>
          <div class="bk-earnings__value">{{ earningsData.dividendBtc }}</div>
        </div>
      </div>
      <!-- 领取奖励（领取 BK2 LP 奖励）（领取动态分红 BTC） -->
      <div class="bk-claim">
        <div class="bk-claim__card">
          <div class="bk-claim__label">{{ _t18('bk_32') }}</div>
          <div class="bk-claim__amount">
            <span class="bk-claim__value">{{ FROMATNUMBER(combinedClaimableBk2Lp) }}</span>
          </div>
          <button class="bk-claim__btn bk-claim__btn--primary"
            :disabled="!hasClaimableBk2Lp || claimLoading.bk2" @click="onClaimBk2Lp">
            {{ claimLoading.bk2 ? _t18('bk_35') : _t18('bk_34') }}
          </button>
          <div class="bk-claim__tip">
            <span class="bk-claim__tip-text text-#64748b text-12px">{{ _t18('bk_72') }} 0 SATS</span>
          </div>
        </div>
        <div class="bk-claim__card">
          <div class="bk-claim__label">{{ _t18('bk_33') }}</div>
          <div class="bk-claim__amount">
            <span class="bk-claim__value bk-claim__value--orange">{{ FROMATNUMBER(claimableDividendBtc) }}</span>
            <!-- <span class="bk-claim__unit">
              <img class="w-24px h-24px" src="@/assets/imgs/btc-ic0.png" alt="" srcset="" />
            </span> -->
          </div>
          <button class="bk-claim__btn bk-claim__btn--primary"
            :disabled="!hasClaimableDividendBtc || claimLoading.btc || claimCooldown.btc" @click="onClaimDividendBtc">
            {{ claimLoading.btc ? _t18('bk_35') : claimCooldown.btc ? _t18('bk_37') : _t18('bk_34') }}
          </button>
          <div class="bk-claim__tip">
            <span class="bk-claim__tip-text text-#64748b text-12px">{{ _t18('bk_72') }} 100 SATS</span>
          </div>
        </div>
      </div>
      <!-- 社区投票入口 -->
      <div class="bk-vote-card mt-10px">
        <div class="bk-vote-card__content" @click="router.push('/bk2/vote')">
          <div class="bk-vote-card__icon">
            <svg
              class="bk-vote-card__svg"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="4"
                y="3.5"
                width="16"
                height="17"
                rx="3"
                stroke="currentColor"
                stroke-width="1.8"
              />
              <path
                d="M8 9.5h8M8 13h5.5"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <path
                d="M15.2 15.2l1.3 1.3 2.5-2.6"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div class="bk-vote-card__info">
            <div class="bk-vote-card__title">{{ _t18('bk_vote_title', '社区投票') }}</div>
            <div class="bk-vote-card__desc">{{ _t18('bk_vote_desc', '参与BK2社区治理投票') }}</div>
          </div>
          <div class="bk-vote-card__arrow">
            <van-icon name="arrow" size="18" color="#98a2b3" />
          </div>
        </div>
      </div>
      <!-- 奖池奖励 + 寻宝岛奖励 -->
      <div class="bk-reward-bk2-row mt-10px">
        <div class="bk-reward-bk2-card">
          <div class="bk-reward-bk2__header">
            <span class="bk-reward-bk2__name">{{ _t18('reward_type_prize_pool') }}
              <span v-if="zoneIdentity.is1 || zoneIdentity.is2">{{ zoneIdentity.is2 ? 'S2' : 'S1' }}</span>
            </span>
            <span class="bk-reward-bk2__unit">BK2</span>
          </div>
          <div class="bk-reward-bk2__value">
            <span class="bk-reward-bk2__amount bk-reward-bk2__amount--highlight">{{
              rewardsData.prizePool.displayAmount }}</span>
          </div>
          <button class="bk-reward-bk2__btn"
            :disabled="nodeRewardsClaimLoading.prizePool || rewardsData.prizePool.displayAmount === '0'"
            @click="onClaimReward('prizePool')">
            {{ nodeRewardsClaimLoading.prizePool ? _t18('bk_35') : _t18('bk_34') }}
          </button>
        </div>
        <div class="bk-reward-bk2-card">
          <div class="bk-reward-bk2__header">
            <span class="bk-reward-bk2__name">{{ _t18('reward_type_treasure') }}</span>
            <span class="bk-reward-bk2__unit">BK2</span>
          </div>
          <div class="bk-reward-bk2__value">
            <span class="bk-reward-bk2__amount bk-reward-bk2__amount--highlight">{{
              rewardsData.treasure.displayAmount }}</span>
          </div>
          <button class="bk-reward-bk2__btn"
            :disabled="nodeRewardsClaimLoading.treasure || rewardsData.treasure.displayAmount === '0'"
            @click="onClaimReward('treasure')">
            {{ nodeRewardsClaimLoading.treasure ? _t18('bk_35') : _t18('bk_34') }}
          </button>
        </div>
      </div>
      <!-- Reward Records -->
      <div class="bk-rewards-header">
        <h3 class="bk-section-title">{{ _t18('bk_27') }}</h3>
        <div class="bk-rewards__filters">
          <span
            v-for="f in rewardFilters"
            :key="f.value"
            class="bk-rewards__filter"
            :class="{ 'is-active': activeFilter === f.value }"
            @click="activeFilter = f.value"
          >
            {{ _t18(f.labelKey) }}
          </span>
        </div>
      </div>
      <div class="bk-rewards" style="max-height: 300px; overflow-y: auto" @scroll.passive="onRewardScroll">
        <div class="bk-rewards__list">
          <div v-for="(item, i) in filteredRewards" :key="i" class="bk-rewards__item">
            <div class="bk-rewards__badge">
              <img v-if="item.type === 'BTC'" src="@/assets/imgs/btc-ic0.png" alt="BTC" class="w-24px h-24px" />
              <img v-else src="@/assets/imgs/bk2.png" alt="BK2" class="w-24px h-24px" />
            </div>
            <div class="bk-rewards__info">
              <div class="bk-rewards__type">
                {{ getRewardTypeLabel(item.rewardTypeKey) }}
                <span class="bk-rewards__status" :class="'is-' + item.status">
                  {{ getRewardStatusLabel(item.status) }}
                </span>
              </div>
              <div class="bk-rewards__time">{{ item.time }}</div>
            </div>
            <div class="bk-rewards__amount" :class="item.type === 'BTC' ? 'cbtc' : 'cbk2'">
              + {{ item.amount }}
            </div>
          </div>
        </div>
        <div class="bk-rewards__footer text-center text-#000 text-12px mt-10px" v-if="rewardLoading || !rewardHasMore">
          <span v-if="rewardLoading">{{ _t18('trade_loading') }}</span>
          <span v-else>{{ _t18('trade_no_more') }}</span>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useAddressCounterStore } from '@/stores/user.js'
import { _t18 } from '@/utils/public.js'
import VNavBack from '@/components/VNavBack/index.vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { getTemp, getTempHourMinuteSechond, getTempYearMonthDay, formatNumber } from '@/utils/index'
import { getData, postData } from '@/utils/request.js'
import {
  buildRewardClaimMessage,
  buildRewardClaimRequestPayload,
  normalizeRewardClaimSignature,
  parseRewardClaimNoncePayload,
} from '@/utils/rewardClaimSignature.js'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Principal } from '@dfinity/principal'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'

const router = useRouter()
const useAddressCounter = useAddressCounterStore()
const { t } = useI18n()
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } =
  useWeb3()
const FROMATNUMBER = formatNumber
const shortAddress = computed(() => {
  const addr = useAddressCounter.userPrincipal || '0x8A1234567890abcdef1234567890abcdef9b3F'
  if (addr.length <= 10) return addr
  return `${addr.slice(0, 4)}...${addr.slice(-4)}`
})


const goHome = () => router.push('/my')
const loading = ref(false)
const gettokenInfo = ref({})
const lpData = ref({
  totalValue: '0',
  addressCount: '0',
  myRatio: '0',
  myAmount: '0',
})

const liquidityInfo = ref({
  addBtcAmount: 0,
  removeBtcAmount: 0,
  highestPrice: 0,
  lowestPrice: 0,
  openingPrice: 0,
})

const getLiquidity = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  // 合约定义：getLiquidityPoolsStatistics 只接收一个 Principal 参数，不能传 { tokenId: canisterId }
  let Result = await ModelContractActor.getLiquidityPoolsStatistics(canisterId);
  
  if (Result) {
    // 合约返回 IDL.Nat 为 BigInt，转成 BTC 显示（保留 8 位，避免小额被四舍五入成 0）
    const toBtcDisplay = (val) => {
      if (val === undefined || val === null) return '0'
      const n = typeof val === 'bigint' ? Number(val) : Number(val)
      if (!Number.isFinite(n)) return '0'
      // 先按 8 位小数计算，再去掉末尾多余的 0 和小数点
      const fixed = satoshiToBTC(n, 8)
      return fixed.replace(/\.?0+$/, '') || '0'
    }
    liquidityInfo.value.addBtcAmount = toBtcDisplay(Result.addBtcAmount)
    liquidityInfo.value.removeBtcAmount = toBtcDisplay(Result.removeBtcAmount)
    liquidityInfo.value.highestPrice = Result.highestPrice
    liquidityInfo.value.lowestPrice = Result.lowestPrice
    liquidityInfo.value.openingPrice = Result.openingPrice
    loading.value = false
  } else {
    loading.value = false
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
  }
}



// 记录原始 LP 数量（未做 K/W 缩写），用于计算占比
const myLpAmountRaw = ref(0)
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


const economicData = ref({
  burnTotal: '0',
  burnToday: '0',
  burnYesterday: '0',
  releaseTotal: '0',
  releaseToday: '0',
  releaseYesterday: '0',
})

const formatSatoshiStat = (value) => {
  const raw = Number(value ?? 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'
  return FROMATNUMBER(satoshiToBTC(raw))
}

const communityData = ref({
  teamCount: '1,245',
  // bigArea: '5,200,000.00',
  // smallArea: '2,450,000.00',
  bigArea: '0',
  smallArea: '0',
  nodeReward: '0',
})

const createEmptyRewardSummary = () => ({
  claimedAmount: '0',
  claimedCount: 0,
  failedAmount: '0',
  pendingAmount: '0',
  totalAmount: '0',
  displayAmount: '0',
  totalDisplayAmount: '0',
  claimedDisplayAmount: '0',
  failedDisplayAmount: '0',
})

const createDefaultRewardsState = () => ({
  node: createEmptyRewardSummary(),
  nodeBk2: createEmptyRewardSummary(),
  lpAll: createEmptyRewardSummary(),
  prizePool: createEmptyRewardSummary(),
  milestone: createEmptyRewardSummary(),
  treasure: createEmptyRewardSummary(),
})

// 奖励数据：节点奖励、节点 BK2、奖池奖励、里程碑奖励
const rewardsData = ref(createDefaultRewardsState())
// 用户 S1/S2 身份与小区业绩
const zoneIdentity = ref({
  principal: '',
  btcAddress: '',
  is1: false,
  is2: false,
  parentPrincipal: '',
  bigZone: '0',
  smallZone: '0',
  profitLevel: 0,
})
// 是否为超级节点。区域始终显示，这里只保留身份结果。
const isSuperNode = ref(false)
// 奖励领取 loading 状态
const nodeRewardsClaimLoading = ref({
  node: false,
  nodeBk2: false,
  lpAll: false,
  prizePool: false,
  milestone: false,
  treasure: false,
})

const earningsData = ref({
  btcTotal: '0',
  dividendBtc: '0',
})
const route = useRoute()
// 获取并解析对象
const myObject = route.query.id || ''
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
//获取代币信息
const getDetails = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  gettokenInfo.value = Result[0]
}

// 查询用户 S1/S2 身份与小区业绩
const fetchZoneIdentity = async () => {
  try {
    const principal = useAddressCounter.userPrincipal
    if (!principal) return

    const res = await getData(`/v1/zone-performance/identity?principal=${encodeURIComponent(principal)}`)
    if (!res) return

    zoneIdentity.value = {
      principal: res.principal ?? principal,
      btcAddress: res.btcAddress ?? '',
      is1: Boolean(res.is1),
      is2: Boolean(res.is2),
      bigZone: res.bigZone ?? '0',
      smallZone: res.smallZone ?? '0',
      profitLevel: Number(res.profitLevel ?? 0),
      parentPrincipal: res.parentPrincipal ?? '',
      teamTotalUsers: res.teamTotalUsers ?? '0',
    }

  } catch (e) {
  }
}

const userPrincipal = ref('')
//获取有效用户
const getValidDynamicDividendGenerations = async () => {
  try {
    if (!useAddressCounter.userPrincipal) return
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getValidDynamicDividendGenerations({ user: [principal] })
    userPrincipal.value = result.ok
  } catch (e) {
  }
}


// 可领取奖励金额
const claimableBk2Lp = ref('0')
const claimableDividendBtc = ref('0')
const claimLoading = ref({ bk2: false, btc: false })
/** 节流：点击后进入冷却，防止重复提交 */
const claimCooldown = ref({ bk2: false, btc: false })
const CLAIM_THROTTLE_MS = 2000

const decimalDisplayToSatoshi = (value) => {
  const normalized = String(value ?? '0').trim()
  if (!normalized) return 0

  const negative = normalized.startsWith('-')
  const unsignedValue = negative ? normalized.slice(1) : normalized
  const [integerPart = '0', decimalPart = ''] = unsignedValue.split('.')
  const safeIntegerPart = integerPart.replace(/\D/g, '') || '0'
  const safeDecimalPart = decimalPart.replace(/\D/g, '')
  const satoshi = Number(safeIntegerPart) * 100000000 + Number((safeDecimalPart + '00000000').slice(0, 8))

  return negative ? -satoshi : satoshi
}

const combinedClaimableBk2Lp = computed(() => {
  const contractAmount = decimalDisplayToSatoshi(claimableBk2Lp.value)
  const lpAllPendingAmount = decimalDisplayToSatoshi(rewardsData.value.lpAll?.displayAmount)
  const total = contractAmount + lpAllPendingAmount

  return formatBk2Claimable(total)
})

const combinedClaimableBk2AllLp = computed(() => {
  const contractAmount = decimalDisplayToSatoshi(earningsData.value.btcTotal)
  const lpAllAmount = decimalDisplayToSatoshi(rewardsData.value.lpAll?.totalDisplayAmount)
  const total = contractAmount + lpAllAmount

  return formatBk2Claimable(total)
})

const hasClaimableBk2Lp = computed(() => Number(combinedClaimableBk2Lp.value) > 0)
const hasClaimableDividendBtc = computed(() => Number(claimableDividendBtc.value) > 0)

/** 进入冷却并定时解除 */
const startClaimCooldown = (key) => {
  claimCooldown.value = { ...claimCooldown.value, [key]: true }
  setTimeout(() => {
    claimCooldown.value = { ...claimCooldown.value, [key]: false }
  }, CLAIM_THROTTLE_MS)
}

const onClaimBk2Lp = async () => {
  if (!hasClaimableBk2Lp.value) {
    ElMessage.warning(_t18('bk_39', { t }))
    return
  }
  if (claimLoading.value.bk2) return

  const contractClaimableAmount = Number(claimableBk2Lp.value)

  if (contractClaimableAmount > 0) {
    if (!useAddressCounter.userPrincipal) {
      ElMessage.warning(_t18('bk_38', { t }))
      return
    }

    const password = await requestPayPassword()
    if (!password) return

    claimLoading.value.bk2 = true
    try {
      const ModelContractActor = await ModelContract()
      const result = await ModelContractActor.claimBk2LpReward({ password })
      if (result && typeof result === 'object' && 'ok' in result) {
        const amount = formatBk2Claimable(result.ok)
        ElMessage.success(`${_t18('bk_36', { t })} ${amount} BK2`)
        claimableBk2Lp.value = '0'
        getBk2List()
        fetchRewardStatistics()
      } else if (result && typeof result === 'object' && 'err' in result) {
        ElMessage.warning(formatPasswordResultError(result.err, t) || _t18('bk_40', { t }))
      } else {
        ElMessage.warning(_t18('bk_40', { t }))
      }
    } catch (e) {
      ElMessage.warning(e?.message || _t18('bk_40', { t }))
    } finally {
      claimLoading.value.bk2 = false
    }
    return
  }

  claimLoading.value.bk2 = true
  try {
    await onClaimReward('lpAll')
  } finally {
    claimLoading.value.bk2 = false
  }
}

const onClaimDividendBtc = async () => {
  if (!useAddressCounter.userPrincipal) {
    ElMessage.warning(_t18('bk_38', { t }))
    return
  }
  if (!hasClaimableDividendBtc.value) {
    ElMessage.warning(_t18('bk_41', { t }))
    return
  }
  if (claimLoading.value.btc || claimCooldown.value.btc) return
  const password = await requestPayPassword()
  if (!password) return
  claimLoading.value.btc = true
  startClaimCooldown('btc')
  try {
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.claimBk2DynamicDividendBtc({ password });
    
    if (result && typeof result === 'object' && 'ok' in result) {
      const amount = formatBtcClaimable(result.ok)
      ElMessage.success(`${_t18('bk_36', { t })} ${amount} ckBTC`)
      claimableDividendBtc.value = '0'
      getBk2List()
      fetchRewardStatistics()
    } else if (result && typeof result === 'object' && 'err' in result) {
      ElMessage.warning(formatPasswordResultError(result.err, t) || _t18('bk_40', { t }))
    } else {
      ElMessage.warning(_t18('bk_40', { t }))
    }
  } catch (e) {
    ElMessage.warning(e?.message || _t18('bk_40', { t }))
  } finally {
    claimLoading.value.btc = false
  }
}

const REWARD_FILTER_NODE = 'NODE'
const REWARD_FILTER_BTC = 'BTC'
const REWARD_FILTER_BK2 = 'BK2'
const REWARD_FILTER_S1_S2 = 'S1_S2'
const REWARD_FILTER_TREASURE = 'TREASURE'

const rewardFilters = [
  { labelKey: 'reward_type_treasure', value: REWARD_FILTER_TREASURE },
  { labelKey: 'bk_55', value: REWARD_FILTER_BK2 },
  { labelKey: 'bk_56', value: REWARD_FILTER_BTC },
  { labelKey: 'bk_57', value: REWARD_FILTER_NODE },
  { labelKey: 'bk_66', value: REWARD_FILTER_S1_S2 },
]
const activeFilter = ref(REWARD_FILTER_BK2)

// 奖励记录列表与分页状态
const rewardList = ref([])
const rewardPageSize = ref(20)
const rewardOffset = ref(0)
const rewardHasMore = ref(true)
const rewardLoading = ref(false)

const rewardTypeLabelMap = {
  DynamicDividend: _t18('reward_type_dynamic_dividend'),
  LpReward: _t18('reward_type_lp'),
  NewLpReward: _t18('reward_type_new_lp'),
  lp_all: _t18('reward_type_lp'),
  node_reward_pool: _t18('reward_type_node'),
  NodeReward: _t18('reward_type_node'),
  '节点奖励': _t18('reward_type_node'),
  node_bk2: _t18('bk_64'),
  nodeBk2: _t18('bk_64'),
  prize_pool: _t18('reward_type_prize_pool'),
  prizePool: _t18('reward_type_prize_pool'),
  milestone: _t18('reward_type_milestone'),
  treasure: _t18('reward_type_treasure'),
  node: _t18('reward_type_node_dividend'),
  lp:_t18('reward_type_lp'),
  lp_dynamic: _t18('reward_type_dynamic_dividend'),
}

const rewardStatusLabelMap = {
  pending: _t18('reward_status_pending'),
  failed: _t18('reward_status_failed'),
  success: _t18('reward_status_success'),
}

const getVariantKey = (variant) => {
  if (!variant || typeof variant !== 'object') return ''
  return Object.keys(variant)[0] || ''
}

const getRewardTypeLabel = (rewardTypeKey) => {
  return rewardTypeLabelMap[rewardTypeKey] || rewardTypeKey || '--'
}

const getRewardStatusLabel = (status) => {
  return rewardStatusLabelMap[status] || status || ' '
}

const parseNodeRewardTime = (value) => {
  if (!value) return getTemp(Date.now())
  const numeric = Number(value)
  if (Number.isFinite(numeric) && numeric > 0) {
    return getTemp(normalizeTimestampToMs(numeric))
  }

  const timestamp = new Date(value).getTime()
  if (Number.isFinite(timestamp) && timestamp > 0) {
    return getTemp(timestamp)
  }

  return getTemp(Date.now())
}

const normalizeTimestampToMs = (timestamp) => {
  const value = Number(timestamp || 0)
  if (!Number.isFinite(value) || value <= 0) return 0
  if (value > 1e15) return Math.floor(value / 1000000)
  if (value > 1e12) return value
  if (value > 1e9) return value * 1000
  return value
}

const formatRewardAmount = (amount, rewardTokenType) => {
  const tokenType = getVariantKey(rewardTokenType)
  const raw = typeof amount === 'bigint' ? Number(amount) : Number(amount || 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'

  const normalizedAmount = raw / 100000000

  // 通用去尾 0 工具：先保留足够精度，再把末尾 0 和小数点干掉
  const trimZeros = (num, decimals = 8) => {
    const fixed = num.toFixed(decimals)
    return fixed.replace(/\.?0+$/, '') || '0'
  }

  // BTC：始终用高精度显示小额，防止被四舍五入成 0
  if (tokenType === 'BTC') {
    return trimZeros(normalizedAmount, 8)
  }

  // BK2 等代币：大于 1 用 2 位，小于 1 用高精度，但都不补多余的 0
  if (normalizedAmount >= 1) {
    return trimZeros(normalizedAmount, 2)
  }

  return trimZeros(normalizedAmount, 8)
}

const getRewardTokenTypeParam = () => {
  if (activeFilter.value === REWARD_FILTER_BTC) return [{ BTC: null }]
  if (activeFilter.value === REWARD_FILTER_BK2) return [{ BK2: null }]
  return []
}

const filteredRewards = computed(() => {
  if (activeFilter.value === REWARD_FILTER_BTC) {
    return rewardList.value.filter(item => item.type === 'BTC')
  }
  if (activeFilter.value === REWARD_FILTER_BK2) {
    return rewardList.value.filter(item => item.type === 'BK2')
  }
  if (activeFilter.value === REWARD_FILTER_S1_S2) {
    return rewardList.value.filter(
      item =>
        item.rewardTypeKey === 'prize_pool'
        || item.rewardTypeKey === 'prizePool'
        || item.rewardTypeKey === 'milestone',
    )
  }
  if (activeFilter.value === REWARD_FILTER_TREASURE) {
    return rewardList.value.filter(item => item.rewardTypeKey === 'treasure')
  }
  return rewardList.value
})

const formatNodeRewardAmount = (amount) => {
  const raw = Number(amount ?? 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'
  // 将 satoshi 转换为 BTC (除以 10^8)
  const btc = raw / 100000000
  const fixed = btc.toFixed(8)
  return fixed.replace(/\.?0+$/, '') || '0'
}

const loadNodeRewardRecords = async (isLoadMore = false) => {
  try {
    const address = useAddressCounter.userBTCAddress
    if (!address) {
      rewardList.value = []
      rewardHasMore.value = false
      return
    }

    const page = Math.floor(rewardOffset.value / rewardPageSize.value) + 1
    const params = new URLSearchParams({
      address,
      page: String(page),
      pageSize: String(rewardPageSize.value),
    })
    if (activeFilter.value === REWARD_FILTER_BK2) {
      params.set('rewardType', 'lp_all')
    } else if (activeFilter.value === REWARD_FILTER_S1_S2) {
      params.set('rewardType', 'prize_pool')
    } else if (activeFilter.value === REWARD_FILTER_TREASURE) {
      params.set('rewardType', 'treasure')
    }
    const url = `/v1/rewards/user?${params.toString()}`

    const res = await getData(url)

    // API 直接返回数据对象，不是 {code, data} 格式
    // 格式: {address, page, pageSize, records, total, totalPages}
    const data = res || {}
    const records = data.records || []
    const total = Number(data.total ?? 0)


    // 根据 rewardType 判断 token 类型
    const getTokenTypeByRewardType = (rewardType) => {
      if (rewardType === 'node') return 'BTC'
      if (
        rewardType === 'prize_pool'
        || rewardType === 'prizePool'
        || rewardType === 'milestone'
        || rewardType === 'treasure'
        || rewardType === 'node_bk2'
        || rewardType === 'nodeBk2'
      ) return 'BK2'
      return 'BK2'
    }

    // 根据 token 类型格式化金额
    const formatAmountByTokenType = (amount, tokenType) => {
      const raw = Number(amount ?? 0)
      if (!Number.isFinite(raw) || raw <= 0) return '0'
      // BTC 和 BK2 都需要除以 10^8
      const normalized = raw / 100000000
      const fixed = normalized.toFixed(8)
      return fixed.replace(/\.?0+$/, '') || '0'
    }

    const mapped = records.map((item) => {
      const tokenType = getTokenTypeByRewardType(item.rewardType)
      return {
        type: tokenType,
        rewardTypeKey: item.rewardType,
        status: item.status,
        time: parseNodeRewardTime(item.createdAt || item.updatedAt || item.createTime || item.time),
        amount: formatAmountByTokenType(item.amount, tokenType),
      }
    })

    if (isLoadMore) {
      rewardList.value = [...rewardList.value, ...mapped]
    } else {
      rewardList.value = mapped
    }

    rewardOffset.value += mapped.length
    rewardHasMore.value =
      total > 0 ? rewardOffset.value < total : mapped.length >= rewardPageSize.value

  } catch (error) {
    // 清空列表并抛出错误让上层处理
    rewardList.value = []
    rewardHasMore.value = false
    throw error
  }
}

const formatBk2Claimable = (nat) => {
  const raw = typeof nat === 'bigint' ? Number(nat) : Number(nat ?? 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'
  const normalized = raw / 100000000
  if (normalized >= 1) return normalized.toFixed(2)
  return normalized.toFixed(4).replace(/\.?0+$/, '') || '0'
}

const formatBtcClaimable = (nat) => {
  const raw = typeof nat === 'bigint' ? Number(nat) : Number(nat ?? 0)
  if (!Number.isFinite(raw) || raw <= 0) return '0'
  const btc = raw / 100000000
  // 高精度 + 去尾 0，避免小额变成 0.0000
  const fixed = btc.toFixed(8)
  return fixed.replace(/\.?0+$/, '') || '0'
}


// 统一从 getRewardStatistics 获取四块数据：
// - earningsData.btcTotal        ← stats.bk2All         （BK2 LP 历史累计奖励）
// - earningsData.dividendBtc     ← stats.btcAll         （BTC 动态分红历史累计）
// - claimableBk2Lp               ← stats.bk2Claimable   （BK2 LP 可领取）
// - claimableDividendBtc         ← stats.btcClaimable   （BTC 动态分红可领取）
const fetchRewardStatistics = async () => {
  try {
    if (!useAddressCounter.userPrincipal) {
      earningsData.value.btcTotal = '0'
      earningsData.value.dividendBtc = '0'
      claimableBk2Lp.value = '0'
      claimableDividendBtc.value = '0'
      return
    }

    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    const ModelContractActor = await ModelContract()
    const stats = await ModelContractActor.getRewardStatistics({
      user: [principal],
    })

    const safeNat = (val) =>
      typeof val === 'bigint' ? Number(val) : Number(val ?? 0)

    // 顶部展示：>=1 BTC 保留 4 位小数；小于 1 BTC 用 8 位再去尾 0，避免小额被四舍五入成 0
    const toBtcDisplaySmart = (nat) => {
      const raw = safeNat(nat)
      if (!Number.isFinite(raw) || raw <= 0) return '0'
      const btc = raw / 100000000
      if (btc >= 1) return btc.toFixed(4)
      const fixed = btc.toFixed(8)
      return fixed.replace(/\.?0+$/, '') || '0'
    }

    // 顶部两个统计卡片
    // 左侧：BK2 LP 奖励总量（设计文案叫“BTC 总奖励”，实际含义为 BK2 历史奖励）
    earningsData.value.btcTotal = formatBk2Claimable(stats.bk2All)
    // 右侧：BTC 动态分红历史累计数量
    earningsData.value.dividendBtc = toBtcDisplaySmart(stats.btcAll)

    // 下方两个可领取卡片
    claimableBk2Lp.value = formatBk2Claimable(stats.bk2Claimable)
    claimableDividendBtc.value = formatBtcClaimable(stats.btcClaimable)
  } catch (error) {
    earningsData.value.btcTotal = '0'
    earningsData.value.dividendBtc = '0'
    claimableBk2Lp.value = '0'
    claimableDividendBtc.value = '0'
    ElMessage.warning(_t18('bk_42', { t }))
  }
}

// **返回值**：`PaginationResult<BK2Reward>` — 按时间倒序返回的奖励历史分页列表
const getBk2List = async (isLoadMore = false) => {
  try {
    if (rewardLoading.value) return
    rewardLoading.value = true

    // 首次加载或切换筛选时重置分页
    if (!isLoadMore) {
      rewardOffset.value = 0
      rewardHasMore.value = true
    }

    if (
      activeFilter.value === REWARD_FILTER_BK2
      || activeFilter.value === REWARD_FILTER_NODE
      || activeFilter.value === REWARD_FILTER_S1_S2
      || activeFilter.value === REWARD_FILTER_TREASURE
    ) {
      await loadNodeRewardRecords(isLoadMore)
      return
    }

    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getBk2RewardRecords({
      user: [],
      limit: [rewardPageSize.value],
      offset: [rewardOffset.value],
      rewardType: [],
      rewardTokenType: getRewardTokenTypeParam(),
    })

    const mapped = (result?.items || []).map((item) => {
      const rewardType = getVariantKey(item.rewardType)
      const rewardTokenType = getVariantKey(item.rewardTokenType)

      return {
        type: rewardTokenType || 'BK2',
        rewardTypeKey: rewardType,
        time: getTemp(normalizeTimestampToMs(item.timestamp)),
        amount: formatRewardAmount(item.amount, item.rewardTokenType),
      }
    })

    if (isLoadMore) {
      rewardList.value = [...rewardList.value, ...mapped]
    } else {
      rewardList.value = mapped
    }

    const total = Number(result?.total ?? 0)
    rewardOffset.value += mapped.length
    rewardHasMore.value = rewardOffset.value < total
  } catch (error) {
    // 不清空列表，保留之前的数据
    // 根据当前筛选类型显示不同的错误消息
    const isApiRewardFilter =
      activeFilter.value === REWARD_FILTER_NODE
      || activeFilter.value === REWARD_FILTER_S1_S2
      || activeFilter.value === REWARD_FILTER_TREASURE
    const isNetworkError = !error.response && error.message?.includes('Network')
    const errorMsg = isNetworkError
      ? (isApiRewardFilter ? '网络错误，请检查连接' : 'Network error, please check connection')
      : _t18(isApiRewardFilter ? 'bk_58' : 'bk_43', { t })
    ElMessage.warning(errorMsg)
  } finally {
    rewardLoading.value = false
  }
}

watch(activeFilter, () => {
  getBk2List(false)
})

onMounted(() => {
  getBk2List()
  getDetails()
  getLpTokenHolders()
  getLpTokenBalance()
  computeMyLpRatio()
  fetchRewardStatistics()
  loadBurnSummary()
  checkSuperNode()
  loadSuperNodeClaimSummary()
  loadReleaseSummary()
  fetchZoneIdentity()
  getValidDynamicDividendGenerations();
  getLiquidity()
})

// 燃烧总额读链上 getBk2BurnTotals；今日/昨日仍用后端日汇总
const loadBurnSummary = async () => {
  const toNumber = (v) => {
    const n = typeof v === 'bigint' ? Number(v) : Number(v ?? 0)
    return Number.isFinite(n) ? n : 0
  }
  try {
    const ModelContractActor = await ModelContract()
    const burnAll = await ModelContractActor.getBk2BurnTotals()
    economicData.value.burnTotal = toNumber(burnAll)
  } catch (e) {
  }
  try {
    const res = await getData('/v1/burn/summary')
    const data = res?.data || res || {}
    economicData.value.burnToday = toNumber(
      data.todayBurn ?? data.todayBurnAmount ?? data.todayDestroy,
    )
    economicData.value.burnYesterday = toNumber(
      data.yesterdayBurn ?? data.yesterdayBurnAmount ?? data.yesterdayDestroy,
    )
  } catch (e) {
  }
}

// 调用 /v1/rewards/super-node/check 接口，判断是否为超级节点

const checkSuperNode = async () => {
  try {
    const address = useAddressCounter.userBTCAddress
    // 没有 BTC 地址时，直接视为非超级节点
    if (!address) {
      isSuperNode.value = false
      communityData.value.nodeReward = '0'
      return
    }

    const res = await getData(
      `/v1/rewards/super-node/check?address=${encodeURIComponent(address)}`,
    )
    const data = res?.data || res || {}
    // 文档示例：{ "today": "...", "totalAmount": "...", "isSuperNode": "Y" }
    const flag = data.isSuperNode ?? data.superNode ?? data.super_node
    isSuperNode.value = flag === 'Y' || flag === true
  } catch (e) {
    isSuperNode.value = false
    communityData.value.nodeReward = '0'
  }
}

// 格式化 satoshi 为 BTC 显示
const formatSatoshiToBtcDisplay = (satoshi) => {
  const n = Number(satoshi ?? 0)
  if (!Number.isFinite(n) || n <= 0) return '0'
  const btc = n / 100000000
  const fixed = btc.toFixed(8)
  return fixed.replace(/\.?0+$/, '') || '0'
}

const CLAIM_REQUEST_CONFIG = {
  skipAuth: true,
}

// 领取提交走链上转账，后端最长可能阻塞约 5 分钟（轮询至 ingress 过期），超时放宽到 90 秒
const CLAIM_SUBMIT_REQUEST_CONFIG = {
  skipAuth: true,
  timeout: 90000,
}

const CLAIM_REWARD_TYPE_MAP = {
  node: {
    dataKey: 'node',
    requestType: 'node',
    loadingKey: 'node',
  },
  nodeBk2: {
    dataKey: 'nodeBk2',
    requestType: 'node_bk2',
    loadingKey: 'nodeBk2',
  },
  lpAll: {
    dataKey: 'lpAll',
    requestType: 'lp_all',
    loadingKey: 'lpAll',
  },
  prizePool: {
    dataKey: 'prizePool',
    requestType: 'prize_pool',
    loadingKey: 'prizePool',
  },
  milestone: {
    dataKey: 'milestone',
    requestType: 'milestone',
    loadingKey: 'milestone',
  },
  treasure: {
    dataKey: 'treasure',
    requestType: 'treasure',
    loadingKey: 'treasure',
  },
}

const getClaimRewardConfig = (rewardType) => {
  const config = CLAIM_REWARD_TYPE_MAP[rewardType]
  if (!config) return null
  return {
    ...config,
    data: rewardsData.value[config.dataKey],
  }
}

const parseClaimResponse = (payload) => {
  const data = payload?.data || payload || {}
  const success = data.success

  return {
    success: typeof success === 'boolean' ? success : true,
    address: data.address ?? '',
    rewardType: data.rewardType ?? '',
    amount: data.amount ?? '',
    txId: data.txId ?? data.txid ?? '',
    claimedAt: data.claimedAt ?? '',
    message: data.message ?? data.msg ?? '',
  }
}

const parseRewardSummary = (rewardData) => {
  const toSafeNumber = (value) => {
    const num = Number(value ?? 0)
    return Number.isFinite(num) ? num : 0
  }

  const claimedAmount = String(rewardData?.claimedAmount ?? '0')
  const failedAmount = String(rewardData?.failedAmount ?? '0')
  const pendingAmount = String(rewardData?.pendingAmount ?? '0')
  const totalAmount = String(toSafeNumber(claimedAmount) + toSafeNumber(pendingAmount))
 
  return {
    claimedAmount,
    claimedCount: toSafeNumber(rewardData?.claimedCount),
    failedAmount,
    pendingAmount,
    totalAmount,
    displayAmount: formatSatoshiToBtcDisplay(pendingAmount),
    totalDisplayAmount: formatSatoshiToBtcDisplay(totalAmount),
    claimedDisplayAmount: formatSatoshiToBtcDisplay(claimedAmount),
    failedDisplayAmount: formatSatoshiToBtcDisplay(failedAmount),
  }
}

const resetRewardSummary = () => {
  rewardsData.value = createDefaultRewardsState()
  communityData.value.nodeReward = '0'
}
//节点份额占比
const nodeSharePercentage = ref('0')
const nodeShareRatio = ref('0%')

// 调用 /v1/rewards/claims/summary 接口，获取四种奖励数据
const loadSuperNodeClaimSummary = async () => {
  try {
    const address = useAddressCounter.userBTCAddress
    if (!address) {
      resetRewardSummary()
      return
    }

    const res = await getData(
      `/v1/rewards/claims/summary?address=${encodeURIComponent(address)}`,
    )
    const data = res?.data || res || {}
    nodeSharePercentage.value = data?.balance;
    nodeShareRatio.value = `${data?.balanceRatio}%`;
    rewardsData.value = {
      node: parseRewardSummary(data?.node),
      nodeBk2: parseRewardSummary(data?.nodeBk2 ?? data?.node_bk2 ?? data?.bk2),
      lpAll: parseRewardSummary(data?.lpAll ?? data?.lp_all),
      prizePool: parseRewardSummary(data?.prizePool ?? data?.prize_pool),
      milestone: parseRewardSummary(data?.milestone),
      treasure: parseRewardSummary(data?.treasure),
    }

    // 兼容旧逻辑，显示节点奖励的待领取数量
    communityData.value.nodeReward = rewardsData.value.node.displayAmount

  } catch (e) {
    resetRewardSummary()
  }
}

const getWalletForSignature = async () => {
  let wallet = null
  let accounts = []

  if (window.unisat) {
    wallet = window.unisat
    accounts = (await wallet.requestAccounts()) || []
    return { wallet, account: accounts[0] || '' }
  }

  if (window.TokenPocketProvider) {
    wallet = window.TokenPocketProvider
    if (wallet?.bitcoin?.requestAccounts) {
      accounts = (await wallet.bitcoin.requestAccounts()) || []
    }
    return { wallet, account: accounts[0] || '' }
  }

  if (window.okxwallet) {
    wallet = window.okxwallet
    accounts = (await wallet.bitcoin.requestAccounts()) || []
    return { wallet, account: accounts[0] || '' }
  }

  throw new Error(_t18('bk_54', { t }))
}

const signClaimMessageWithWallet = async (message, expectedAddress) => {
  const { wallet, account } = await getWalletForSignature()

  if (account && expectedAddress && account.toLowerCase() !== expectedAddress.toLowerCase()) {
    throw new Error(
      _t18('bk_53', {
        t,
        current: account,
        expected: expectedAddress,
      }),
    )
  }

  if (wallet?.signMessage) {
    return wallet.signMessage(message)
  }

  if (wallet?.bitcoin?.signMessage) {
    return wallet.bitcoin.signMessage(message)
  }

  throw new Error(_t18('bk_52', { t }))
}

// 领取指定类型的奖励
const onClaimReward = async (rewardType) => {
  const config = getClaimRewardConfig(rewardType)
  if (!config) {
    ElMessage.warning(_t18('bk_invalid_reward_type', { t }))
    return
  }

  const pendingAmount = config.data.displayAmount

  // 判断如果没有可提取余额，就提示
  if (!pendingAmount || pendingAmount === '0') {
    ElMessage.warning(_t18('bk_51', { t }))
    return
  }
  if (Number(pendingAmount) < 0.000001) {
    ElMessage.warning(_t18('bk_59', { t }))
    return
  }

  try {
    const address = useAddressCounter.userBTCAddress
    if (!address) {
      ElMessage.warning(_t18('bk_47', { t }))
      return
    }

    nodeRewardsClaimLoading.value[config.loadingKey] = true

    const nonceRes = await postData('/v1/rewards/claims/nonce', {
      address,
    }, CLAIM_REQUEST_CONFIG)
    const noncePayload = parseRewardClaimNoncePayload(nonceRes)
    const nonce = noncePayload.nonce

    if (!nonce) {
      throw new Error(_t18('bk_48', { t }))
    }

    const signMessage = noncePayload.message || buildRewardClaimMessage(nonce)
    const walletSignature = await signClaimMessageWithWallet(signMessage, address)
    const signature = normalizeRewardClaimSignature(walletSignature)
    if (!signature) {
      throw new Error(_t18('bk_49', { t }))
    }

    // 签名请求体字段统一由工具函数生成，避免多人修改时字段名漂移
    const claimReq = buildRewardClaimRequestPayload({
      address,
      signature,
      rewardType: config.requestType,
    })
    const claimRes = await postData('/v1/rewards/claims', claimReq, CLAIM_SUBMIT_REQUEST_CONFIG)
    const claimResult = parseClaimResponse(claimRes)

    if (!claimResult.success) {
      throw new Error(claimResult.message || _t18('bk_40', { t }))
    }

    ElMessage.success(_t18('bk_50', { t }))
    await checkSuperNode()
    await loadSuperNodeClaimSummary()
  } catch (e) {
    ElMessage.warning(e?.message || _t18('bk_40', { t }))
  } finally {
    nodeRewardsClaimLoading.value[config.loadingKey] = false
  }
}

// 兼容旧函数名
const onClaimSuperNodeReward = () => onClaimReward('node')

// 调用 /v1/burn/release/summary 接口，更新 BK 释放数据
const loadReleaseSummary = async () => {
  try {
    const res = await getData('/v1/burn/release/summary')
    const data = res?.data || res || {}

    const toNumber = (v) => {
      const n = Number(v ?? 0)
      return Number.isFinite(n) ? n : 0
    }
    // 文档字段：today（今日释放量）、yesterday（昨日释放量）、totalRelease（历史累计释放）
    // 做少量兼容以防后端细节调整
    economicData.value.releaseTotal = toNumber(
      data.totalRelease
    )
    economicData.value.releaseToday = toNumber(
      data.todayRelease
    )
    economicData.value.releaseYesterday = toNumber(
      data.yesterdayRelease
    )
  } catch (e) {
  }
}

// getLpTokenHolders 获取全网 LP 地址数量
const getLpTokenHolders = async () => {
  try {
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getLpTokenHolders({
      tokenCid: canisterId,
      offset: [0],
      limit: [1],
    })

    if (result && typeof result === 'object' && 'ok' in result) {
      const total = Number(result.ok?.total ?? 0)
      lpData.value.addressCount = Number.isFinite(total)
        ? total.toLocaleString('en-US')
        : '0'
    } else if (result && typeof result === 'object' && 'err' in result) {
      lpData.value.addressCount = '0'
    } else {
      lpData.value.addressCount = '0'
    }
  } catch (error) {
    lpData.value.addressCount = '0'
  }
}

// getLpTokenBalance 获取我的 LP 数量
const getLpTokenBalance = async () => {
  try {
    if (!useAddressCounter.userPrincipal) {
      lpData.value.myAmount = '0'
      myLpAmountRaw.value = 0
      return
    }

    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getLpTokenBalance({
      tokenCid: canisterId,
      user: principal,
    })

    // 兼容 Result 包装或直接返回数量
    const rawAmount =
      result && typeof result === 'object' && 'ok' in result
        ? result.ok
        : result

    const amountNumber =
      typeof rawAmount === 'bigint'
        ? Number(rawAmount)
        : Number(rawAmount ?? 0)

    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      lpData.value.myAmount = '0'
      myLpAmountRaw.value = 0
      return
    }

    myLpAmountRaw.value = amountNumber

    // 保留 6 位小数，再去掉多余 0
    const fixed = amountNumber.toFixed(6)
    lpData.value.myAmount = fixed.replace(/\.?0+$/, '') || '0'
  } catch (error) {
    lpData.value.myAmount = '0'
    myLpAmountRaw.value = 0
  }
}
const btcReserve = ref(0)
// 调用 getAmmPoolInfo 获取 totalLPTokens，并结合我的 LP 数量计算占比
const computeMyLpRatio = async () => {
  try {
    const ModelContractActor = await ModelContract()
    const poolOpt = await ModelContractActor.getAmmPoolInfo(canisterId)
    
    btcReserve.value = poolOpt[0]?.btcReserve ?? 0

    const pool = Array.isArray(poolOpt) ? poolOpt[0] : null
    const totalLPTokens =
      pool && typeof pool.totalLPTokens !== 'undefined'
        ? (typeof pool.totalLPTokens === 'bigint'
          ? Number(pool.totalLPTokens)
          : Number(pool.totalLPTokens))
        : 0

    if (!Number.isFinite(totalLPTokens) || totalLPTokens <= 0) {
      lpData.value.myRatio = '0'
      return
    }

    const my = myLpAmountRaw.value
    if (!Number.isFinite(my) || my <= 0) {
      lpData.value.myRatio = '0'
      return
    }

    const ratio = (my / totalLPTokens)

    if (!Number.isFinite(ratio) || ratio <= 0) {
      lpData.value.myRatio = '0'
      return
    }

    // 占比非常小时避免直接显示为 0%
    if (ratio < 0.0001) {
      lpData.value.myRatio = '<0.0001'
      return
    }

    const fixed = ratio.toFixed(6)
    lpData.value.myRatio = fixed.replace(/\.?0+$/, '') || '0'
  } catch (error) {
    lpData.value.myRatio = '0'
  }
}
// 奖励列表滚动加载更多
const onRewardScroll = (e) => {
  const el = e.target
  if (!el || rewardLoading.value || !rewardHasMore.value) return

  const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10
  if (nearBottom) {
    getBk2List(true)
  }
}
</script>

<style scoped lang="scss">
.bk-page {
  min-height: 100vh;
  background-color: #f7faff;
  background-image:
    radial-gradient(80% 50% at 50% 0%, rgba(54, 89, 223, 0.08), transparent 70%),
    url('@/assets/imgs/bkbg.png');
  background-size: cover;
  background-position: center;
  padding-bottom: 40px;
}

.bk-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;

  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
  }

  &__icon {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 50%;
    border: 1px solid #fff;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 20px;
      height: 20px;
    }
  }

  &__title {
    font-size: 18px;
    font-weight: 700;
    color: #111;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: 8px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 9999px;
    border: 1px solid #fff;
    padding: 7px 12px;
  }

  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #22c55e;
  }

  &__addr {
    font-size: 14px;
    color: #6b7280;
  }
}

.bk-content {
  width: min(100%, 800px);
  margin: 0 auto;
  padding: 76px 16px 32px;
  box-sizing: border-box;
}

.bk-section-title {
  font-size: 15px;
  font-weight: 700;
  color: #101828;
  margin: 22px 0 12px;
}

/* LP Section */
.bk-lp {
  background: #ffffff;
  border-radius: 20px;
  padding: 18px 16px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 12px 28px rgba(54, 89, 223, 0.06);
  margin-bottom: 16px;

  &__stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__label {
    font-size: 11px;
    font-weight: 500;
    color: #64748b;
    margin-bottom: 6px;
  }

  &__value {
    font-size: 28px;
    font-weight: 700;
    color: #111;
    margin-bottom: 20px;
  }

  &__row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    padding-top: 14px;
    border-top: 1px solid #eef2f8;
  }

  &__col {
    min-width: 0;
  }

  &__sublabel {
    font-size: 11px;
    font-weight: 500;
    color: #64748b;
    margin-bottom: 6px;
  }

  &__subvalue {
    font-size: 14px;
    font-weight: 700;
    color: #0f172a;

    &--green {
      color: #22c55e;
    }
  }
}

/* Economic Section */
.bk-economic {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;

  &__card {
    flex: 1;
    min-width: 140px;
    background: #ffffff;
    border-radius: 18px;
    padding: 18px;
    border: 1px solid #e4ecfb;
    box-shadow: 0 8px 20px rgba(54, 89, 223, 0.05);
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
    color: #111;
    margin-bottom: 12px;
  }

  &__icon {
    width: 24px;
    height: 24px;
  }

  &__sublabel {
    font-size: 11px;
    font-weight: 500;
    color: #64748b;
    margin-bottom: 6px;
  }

  &__value {
    font-size: 18px;
    font-weight: 700;
    color: #111;
  }

  &__daily {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__daily-item {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  &__daily-label {
    font-size: 10px;
    font-weight: 400;
    color: #64748b;
  }

  &__daily-val {
    font-size: 12px;
    font-weight: 700;

    &--red {
      color: #ef4444;
    }

    &--green {
      color: #22c55e;
    }

    &--gray {
      color: #9ca3af;
    }
  }
}

/* Community Section */
.bk-community {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bk-community__identity {
  border-radius: 22px;
  padding: 20px;
  background: linear-gradient(135deg, #e8efff 0%, #dbe7ff 52%, #eef3ff 100%);
  border: 1px solid rgba(54, 89, 223, 0.12);
}

.bk-community__top {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.bk-community__cell {
  flex: 1;
  min-width: 120px;
}

.bk-community__label {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
  margin-bottom: 6px;
}

.bk-community__value {
  font-size: 18px;
  font-weight: 700;
  color: #111;
}

.bk-community__identity-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bk-community__badge {
  display: inline-block;
  background: #3659df;
  color: #fff;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
}

.bk-community__gen {
  font-size: 13px;
  color: #6b7280;
  background: #ffffff;
  padding: 4px 12px;
  border-radius: 8px;
}

.bk-community__subcards {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.bk-community__subcard {
  flex: 1;
  min-width: 120px;
  background: #ffffff;
  border: 1px solid rgba(54, 89, 223, 0.1);
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(54, 89, 223, 0.05);
}

.bk-community__node {
  border-radius: 18px;
  padding: 20px;
  background: linear-gradient(135deg, #eef3ff 0%, #e4ecfb 100%);
  border: 1px solid rgba(54, 89, 223, 0.12);
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.bk-community__node-left {
  flex: 1;
  min-width: 120px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.bk-community__node-icon {
  width: 40px;
  height: 40px;
  background: #ffffff;
  border-radius: 50%;
  border: 1px solid #e4ecfb;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  img {
    width: 18px;
    height: 18px;
  }
}

.bk-community__node-text {
  font-size: 13px;
  font-weight: 600;
  color: #d97706;
}

.bk-community__node-right {
  .bk-community__label {
    margin-bottom: 4px;
  }
}

.bk-community__node-reward {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;

  span {
    font-size: 10px;
    font-weight: 400;
    color: #64748b;
  }
}

/* Earnings Section */
.bk-earnings {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 24px;
  border: 1px solid #fff;
  padding: 9px;
}

.bk-earnings__card {
  flex: 1;
  min-width: 140px;
  background: #ffffff;
  border-radius: 18px;
  padding: 18px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 8px 20px rgba(54, 89, 223, 0.05);
}

.bk-earnings__label {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
  margin-bottom: 6px;
}

.bk-earnings__value {
  font-size: 18px;
  font-weight: 700;
  color: #111;

  &--orange {
    color: #3659df;
  }
}

/* Claim Reward Section */
.bk-claim {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 16px;
}

.bk-claim__card {
  flex: 1;
  min-width: 140px;
  background: #ffffff;
  border-radius: 18px;
  padding: 18px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 8px 20px rgba(54, 89, 223, 0.05);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bk-claim__label {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
}

.bk-claim__amount {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.bk-claim__value {
  font-size: 20px;
  font-weight: 700;
  color: #111;

  &--orange {
    color: #3659df;
  }
}

.bk-claim__unit {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}

.bk-claim__btn {
  margin-top: 4px;
  padding: 10px 16px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 700;
  border: 1px solid #e2e8f0;
  background: #fff;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;

  &:not(:disabled):hover {
    background: #f1f5f9;
    color: #334155;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &--primary {
    background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
    border-color: #3659df;
    color: #fff;
    border-radius: 999px;
    box-shadow: 0 8px 18px rgba(54, 89, 223, 0.22);

    &:not(:disabled):hover {
      opacity: 0.92;
    }
  }
}

/* Rewards Section */
.bk-rewards-header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  margin: 22px 0 14px;

  .bk-section-title {
    margin: 0;
  }
}

.bk-rewards__filters {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  padding: 4px 0 2px;

  &::-webkit-scrollbar {
    display: none;
  }
}

.bk-rewards__filter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 13px;
  line-height: 1;
  padding: 8px 14px;
  white-space: nowrap;
  color: #667085;
  cursor: pointer;
  background: #ffffff;
  border: 1px solid #e4ecfb;
  border-radius: 999px;
  transition: all 0.2s ease;

  &.is-active {
    color: #ffffff;
    font-weight: 700;
    background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
    border-color: #3659df;
    box-shadow: 0 6px 14px rgba(54, 89, 223, 0.22);
  }
}

.bk-rewards__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bk-rewards__item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  border-radius: 16px;
  padding: 14px 16px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 6px 16px rgba(54, 89, 223, 0.04);
}

.bk-rewards__badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &.is-btc {
    background: #fffbeb;
    color: #d97706;
    border: 1px solid #fef3c7;
  }

  &.is-bk2 {
    background: #ecfdf5;
    color: #00a86b;
    border: 1px solid #d1fae5;
  }
}

.bk-rewards__info {
  flex: 1;
  min-width: 0;
}

.bk-rewards__type {
  font-weight: 600;
  font-size: 12px;
  color: #1e293b;
}

.bk-rewards__time {
  font-weight: 400;
  font-size: 10px;
  color: #94a3b8;
  margin-top: 4px;
}

.bk-rewards__status {
  display: inline-block;
  font-weight: 500;
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 4px;
  margin-left: 8px;

  &.is-pending {
    background: #fef3c7;
    color: #d97706;
  }

  &.is-failed {
    background: #fee2e2;
    color: #dc2626;
  }

  &.is-success {
    background: #d1fae5;
    color: #059669;
  }
}

.bk-rewards__amount {
  font-weight: bold;
  font-size: 13px;
  flex-shrink: 0;

  &.cbtc {
    color: #d97706;
  }

  &.cbk2 {
    color: #00a86b;
  }
}

/* Rewards Section - 三种奖励显示 */
.bk-rewards-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
}

/* 统一的奖励卡片 */
.bk-reward-unified-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 18px;
  box-shadow: 0 12px 28px rgba(54, 89, 223, 0.06);
  border: 1px solid #e4ecfb;
}

.bk-reward-unified__header {
  // display: flex;
  // align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.bk-reward-unified__icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }
}

.bk-reward-unified__title {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;
}

.bk-reward-unified__list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.bk-reward-unified__item {
  width: 100%;
  background: #f7faff;
  border-radius: 16px;
  padding: 16px;
  border: 1px solid #e4ecfb;
}

.bk-reward-unified__item-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.bk-reward-unified__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;

  &--btc {
    background: #f59e0b;
  }

  &--bk2 {
    background: #00a86b;
  }
}

.bk-reward-unified__name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  flex: 1;
}

.bk-reward-unified__unit {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
  background: rgba(100, 116, 139, 0.1);
  padding: 2px 8px;
  border-radius: 6px;
}

.bk-reward-unified__stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 12px;
}

.bk-reward-unified__stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bk-reward-unified__stat-label {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
}

.stat-card {
  min-width: 0;
  padding: 12px 12px 14px;
  border-radius: 14px;
  background: #f7faff;
  border: 1px solid #e8effc;
}

.stat-label {
  font-size: 12px;
  font-weight: 500;
  color: #667085;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 18px;
  font-weight: 800;
  color: #101828;
  word-break: break-word;
  letter-spacing: -0.02em;
}

.token-detail-label {
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
}

.token-detail-value {
  font-size: 14px;
  font-weight: 600;
  color: #111;

  &--green {
    color: #22c55e;
  }

  &--red {
    color: #ef4444;
  }
}

.bk-reward-unified__stat-value {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;

  &--highlight {
    color: #3659df;
  }
}

.bk-reward-unified__btn {
  width: 100%;
  min-height: 40px;
  font-size: 14px;
  font-weight: 700;
  background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
  color: white;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: opacity 0.2s;
  box-shadow: 0 8px 16px rgba(54, 89, 223, 0.2);

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }
}

/* 单列布局（节点奖励） */
.bk-reward-unified__stats--single {
  grid-template-columns: 1fr;
}

/* BK2 奖励并排展示 */
.bk-reward-bk2-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  grid-column: 1 / -1;
}

.bk-reward-bk2-card {
  background: #f7faff;
  border-radius: 16px;
  padding: 16px;
  border: 1px solid #e4ecfb;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bk-reward-bk2__header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bk-reward-bk2__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #00a86b;
}

.bk-reward-bk2__name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  flex: 1;
}

.bk-reward-bk2__unit {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
  background: rgba(0, 168, 107, 0.1);
  padding: 2px 8px;
  border-radius: 6px;
}

.bk-reward-bk2__value {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bk-reward-bk2__label {
  font-size: 11px;
  font-weight: 500;
  color: #64748b;
}

.bk-reward-bk2__amount {
  font-size: 18px;
  font-weight: 700;
  color: #1e293b;

  &--highlight {
    color: #00a86b;
  }
}

.bk-reward-bk2__btn {
  width: 100%;
  min-height: 36px;
  font-size: 13px;
  font-weight: 700;
  background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
  color: white;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: opacity 0.2s;
  box-shadow: 0 6px 14px rgba(54, 89, 223, 0.2);

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    box-shadow: none;
  }
}

/* 社区投票入口卡片 */
.bk-vote-card {
  background: #ffffff;
  border-radius: 18px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 8px 20px rgba(54, 89, 223, 0.05);

  &__content {
    display: flex;
    align-items: center;
    padding: 16px;
    cursor: pointer;

    &:active {
      background: #f7faff;
    }
  }

  &__icon {
    width: 44px;
    height: 44px;
    background: linear-gradient(135deg, #e8efff 0%, #d4e0ff 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
    color: #3659df;
    flex-shrink: 0;
  }

  &__svg {
    width: 22px;
    height: 22px;
  }

  &__info {
    flex: 1;
  }

  &__title {
    font-size: 15px;
    font-weight: 700;
    color: #101828;
    margin-bottom: 4px;
  }

  &__desc {
    font-size: 13px;
    color: #98a2b3;
  }

  &__arrow {
    display: flex;
    align-items: center;
    color: #98a2b3;
  }
}

/* 响应式适配 */
@media (max-width: 480px) {
  .bk-reward-unified__stats {
    gap: 8px;
  }

  .bk-reward-unified__stat-value {
    font-size: 13px;
  }

  .bk-reward-bk2-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .bk-reward-bk2-card,
  .bk-reward-unified__item {
    padding: 14px;
  }

  .bk-reward-bk2__amount {
    font-size: 16px;
  }

  /* 社区投票入口卡片 */
  .bk-vote-card {
    // margin: 0 16px;
  }
}
</style>
