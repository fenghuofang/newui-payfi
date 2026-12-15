<template>
  <div class="launch-page">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />

    <div class="launch-body">
      <div class="launch-tabs">
        <button
          type="button"
          class="launch-tabs__item"
          :class="{ 'is-active': curIdx === 0 }"
          @click="curIdx = 0"
        >
          {{ _t18('header_4') }}
        </button>
        <button
          type="button"
          class="launch-tabs__item"
          :class="{ 'is-active': curIdx === 1 }"
          @click="curIdx = 1"
        >
          {{ _t18('coinIssuance_2') }}
        </button>
      </div>

      <template v-if="curIdx === 0">
        <div class="mode-grid">
          <article class="mode-card mode-card--fair" @click="router.push('/createLaunch')">
            <div class="mode-card__top">
              <span class="mode-card__badge">{{ _t18('coinIssuance_38') }}</span>
              <span class="mode-card__arrow" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>
            <img class="mode-card__art mode-card__art--curve" src="@/assets/imgs/payfi/fair-launch-card.svg" alt="" />
            <h3>{{ _t18('coinIssuance_8') }}</h3>
            <p class="mode-card__desc">
              {{ isZh ? '平等参与 · 自动建池' : `${_t18('coinIssuance_11')} · ${_t18('coinIssuance_12')}` }}
            </p>
          </article>

          <article class="mode-card mode-card--single" @click="router.push('/createCoin')">
            <div class="mode-card__top">
              <span class="mode-card__badge">{{ isZh ? '一次铸造' : _t18('coinIssuance_3') }}</span>
              <span class="mode-card__arrow" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6H9.5M9.5 6L6.5 3M9.5 6L6.5 9" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>
            <img class="mode-card__art mode-card__art--cube" src="@/assets/imgs/payfi/single-mint-cube.svg" alt="" />
            <h3>{{ _t18('coinIssuance_3') }}</h3>
            <p class="mode-card__desc">
              {{ isZh ? '自由分配 · 即刻发行' : `${_t18('coinIssuance_5')} · ${_t18('coinIssuance_4')}` }}
            </p>
          </article>
        </div>

        <div class="stat-bar">
          <div class="stat-bar__item">
            <strong>{{ TokenCount || 0 }}</strong>
            <span>{{ _t18('coinIssuance_13') }}</span>
          </div>
          <div class="stat-bar__divider" />
          <div class="stat-bar__item">
            <strong>{{ MarketCap }}</strong>
            <span>{{ _t18('coinIssuance_14') }} BTC</span>
          </div>
        </div>
      </template>

      <div v-else class="project-list">
        <template v-if="FairLaunch.length > 0 || TokenList.length > 0">
          <article
            v-for="(item, index) in FairLaunch"
            :key="'fair-' + index"
            class="project-card"
          >
            <div class="project-card__head">
              <div class="project-card__identity">
                <img
                  v-if="item.tokenInfo?.iconUrl?.[0]"
                  :src="item.tokenInfo.iconUrl[0]"
                  alt=""
                />
                <div v-else class="project-card__avatar">{{ (item.tokenInfo.name || '?').slice(0, 1) }}</div>
                <div>
                  <h4>{{ item.tokenInfo.name }}</h4>
                  <p>{{ _t18('coinIssuance_8') }} · {{ _t18('coinIssuance_38') }}</p>
                </div>
              </div>
              <span
                class="project-card__status"
                :class="Number(item.fundingPercent) >= 100 ? 'is-done' : 'is-live'"
              >
                {{ Number(item.fundingPercent) >= 100 ? (isZh ? '已完成' : 'Done') : (isZh ? '进行中' : 'Live') }}
              </span>
            </div>

            <div class="project-card__amount">
              {{ getSixDecimalPlaces(Number(item.icrc1_total)) }}
              <em>{{ item.tokenInfo.symbol || item.tokenInfo.name }}</em>
            </div>

            <div class="project-card__progress">
              <div class="project-card__progress-top">
                <span>{{ _t18('coinIssuance_16') }}</span>
                <strong>{{ getSixDecimalPlaces(item.fundingPercent) }}%</strong>
              </div>
              <div class="project-card__bar">
                <i
                  :style="{ width: Math.min(100, Number(item.fundingPercent) || 0) + '%' }"
                  :class="{ 'is-done': Number(item.fundingPercent) >= 100 }"
                />
              </div>
            </div>

            <button type="button" class="project-card__btn" @click="getDetails(item)">
              {{ _t18('coinIssuance_17') }}
            </button>
          </article>

          <article
            v-for="(vtem, indexa) in TokenList"
            :key="'single-' + indexa"
            class="project-card"
          >
            <div class="project-card__head">
              <div class="project-card__identity">
                <img
                  v-if="vtem.tokenInfo?.iconUrl?.[0]"
                  :src="vtem.tokenInfo.iconUrl[0]"
                  alt=""
                />
                <div v-else class="project-card__avatar">{{ (vtem.tokenInfo.name || '?').slice(0, 1) }}</div>
                <div>
                  <h4>{{ vtem.tokenInfo.name }}</h4>
                  <p>{{ _t18('coinIssuance_18') }}</p>
                </div>
              </div>
              <span class="project-card__status is-done">{{ _t18('coinIssuance_18') }}</span>
            </div>

            <div class="project-card__amount">
              {{ satoshiToBTC(Number(vtem.tokenInfo.max_supply)) }}
              <em>{{ vtem.tokenInfo.symbol || vtem.tokenInfo.name }}</em>
            </div>

            <div class="project-card__progress">
              <div class="project-card__progress-top">
                <span>{{ _t18('coinIssuance_19') }}</span>
                <strong>100%</strong>
              </div>
              <div class="project-card__bar">
                <i class="is-done" style="width: 100%" />
              </div>
            </div>
          </article>
        </template>

        <div v-else class="empty-record-card">
          <img class="empty-record-img" src="@/assets/imgs/payfi/empty-record.png" alt="" />
          <p class="empty-record-title">{{ _t18('coinIssuance_67') }}</p>
          <p class="empty-record-desc">{{ _t18('fluidity_12') }}</p>
        </div>
      </div>
    </div>

    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { satoshiToBTC, ModelContract, getSixDecimalPlaces, TokenIDR } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const router = useRouter()
const { isMobile } = useScreen()

const TokenList = ref([])
const FairLaunch = ref([])
const curIdx = ref(0)
const TokenCount = ref(0)
const MarketCap = ref(0)
const getDetails = async (item) => {
  if (!(item.tokenInfo.canisterId instanceof Principal)) {
    item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfo.canisterId._arr)
  }

  const canisterIdText = item.tokenInfo.canisterId.toText()
  if (item.fundingPercent == 100) {
    router.push({
      path: '/launchComplete',
      query: { id: canisterIdText, icrc1_total: item.icrc1_total },
    })
  } else {
    router.push({
      path: '/launching',
      query: { id: canisterIdText, icrc1_total: item.icrc1_total },
    })
  }
}
const getLsit = async () => {
  let ModelContractActor = await ModelContract()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let userLsit = await ModelContractActor.getUserCreatedTokenList({ user: principal })
  let getTotalTokenCount = await ModelContractActor.getTotalTokenCount()
  let getTotalMarketCap = await ModelContractActor.getTotalMarketCap()

  TokenCount.value = getTotalTokenCount

  MarketCap.value = satoshiToBTC(Number(getTotalMarketCap))
  if (userLsit) {
    TokenList.value = filterByMaxSupply(userLsit, true)
    FairLaunch.value = filterByMaxSupply(userLsit, false)
    for (let index = 0; index < FairLaunch.value.length; index++) {
      const canisterIdText = FairLaunch.value[index].tokenInfo.canisterId.toText()
      let TokenData = await TokenIDR(canisterIdText)
      let icrc1_total = await TokenData.icrc1_total_supply()
      FairLaunch.value[index].icrc1_total = satoshiToBTC(Number(icrc1_total))
    }
  } else {
    ElMessage({
      message: userLsit.err,
      type: 'warning',
    })
  }
}
const filterByMaxSupply = (data, isEqual) => {
  return data.filter((item) => {
    const collateral = Number(item.tokenInfo?.collateral)
    const tokenState = item.tokenInfo?.tokenState
    const firstKey = tokenState && typeof tokenState === 'object' ? Object.keys(tokenState)[0] : null
    return isEqual ? firstKey === 'Trading' && collateral === 0 : firstKey !== 'Trading' || collateral !== 0
  })
}
onMounted(() => {
  getLsit()
})
</script>

<style scoped lang="scss">
.launch-page {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (min-width: 768px) {
    background: #f7f8fb;
  }
}

.launch-body {
  width: 100%;
  max-width: 1280px;
  margin: 8px auto 0;
  padding: 0 16px 16px;
  box-sizing: border-box;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;

  @media (min-width: 768px) {
    width: 100%;
    margin: 28px auto 40px;
    padding: 28px 32px 36px;
    background: #ffffff;
    border-radius: 24px;
    border: 1px solid rgba(16, 24, 40, 0.06);
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.06);
  }
}

.launch-tabs {
  display: flex;
  align-items: baseline;
  gap: 22px;
  padding: 6px 2px 4px;
}

.launch-tabs__item {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 22px;
  font-weight: 600;
  color: #c0c4cc;
  cursor: pointer;
  line-height: 1.2;

  &.is-active {
    color: #111;
    font-weight: 800;
  }
}

.mode-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
  width: 100%;
}

.mode-card {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  border-radius: 20px;
  padding: 12px 10px 14px;
  color: #fff;
  overflow: hidden;
  min-height: 156px;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.mode-card--fair {
  background: linear-gradient(165deg, #5b8cff 0%, #3b5ded 48%, #2f4fd0 100%);
}

.mode-card--single {
  background: linear-gradient(165deg, #2a3148 0%, #171d2f 58%, #0f1422 100%);
}

.mode-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  position: relative;
  z-index: 2;
}

.mode-card__badge {
  max-width: calc(100% - 32px);
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mode-card__arrow {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.55);
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.mode-card__art {
  position: absolute;
  pointer-events: none;
  z-index: 1;
}

.mode-card__art--curve {
  left: 4px;
  right: 4px;
  top: 40px;
  width: calc(100% - 8px);
  max-height: 72px;
  object-fit: contain;
  opacity: 0.95;
}

.mode-card__art--cube {
  right: 0;
  top: 34px;
  width: 72%;
  max-width: 96px;
  max-height: 88px;
  object-fit: contain;
}

.mode-card h3 {
  margin: auto 0 4px;
  font-size: 17px;
  font-weight: 700;
  position: relative;
  z-index: 2;
}

.mode-card__desc {
  margin: 0;
  font-size: 10px;
  line-height: 1.4;
  opacity: 0.88;
  position: relative;
  z-index: 2;
  word-break: break-word;
}

.stat-bar {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 16px 8px;
  border-radius: 0;
  background: transparent;
  border-top: 1px solid #eef1f6;
  border-bottom: 1px solid #eef1f6;
}

.stat-bar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  strong {
    font-size: 20px;
    font-weight: 700;
    color: #111;
  }

  span {
    font-size: 12px;
    color: #8e8e93;
  }
}

.stat-bar__divider {
  width: 1px;
  height: 36px;
  background: #e5e7eb;
}

.project-list {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-card {
  border-radius: 18px;
  background: #fff;
  border: 1px solid #eef1f6;
  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.06);
  padding: 16px;
}

.project-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.project-card__identity {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;

  img,
  .project-card__avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  h4 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
    color: #111;
  }

  p {
    margin: 4px 0 0;
    font-size: 12px;
    color: #8e8e93;
  }
}

.project-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eef3ff;
  color: #3b5ded;
  font-weight: 700;
}

.project-card__status {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;

  &.is-live {
    background: #eef3ff;
    color: #3b5ded;
  }

  &.is-done {
    background: #e8f8ef;
    color: #12b76a;
  }
}

.project-card__amount {
  margin-top: 14px;
  font-size: 28px;
  font-weight: 700;
  color: #111;

  em {
    font-style: normal;
    font-size: 14px;
    color: #8e8e93;
    margin-left: 4px;
  }
}

.project-card__progress {
  margin-top: 14px;
}

.project-card__progress-top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #8e8e93;
  margin-bottom: 8px;

  strong {
    color: #111;
  }
}

.project-card__bar {
  height: 8px;
  border-radius: 999px;
  background: #eef1f6;
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: #3b5ded;

    &.is-done {
      background: #12b76a;
    }
  }
}

.project-card__btn {
  margin-top: 14px;
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 999px;
  background: #f3f4f8;
  color: #111;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.empty-record-card {
  min-height: 240px;
  border-radius: 18px;
  background: #f9fafb;
  border: 1px dashed #dbe3f3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 24px;
}

.empty-record-img {
  width: 72px;
  height: 72px;
  object-fit: contain;
}

.empty-record-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.empty-record-desc {
  margin: 0;
  font-size: 13px;
  color: #6b7280;
}
</style>
