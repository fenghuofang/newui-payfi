<template>
  <div class="launching-page">
    <VNavBack v-if="isMobile" :title="gettokenInfo.tokenInfo.name" />
    <VMenu v-else />

    <div class="launching-body">
      <div v-if="!isMobile" class="page-header">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
      </div>

      <section class="hero-card">
        <div class="hero-card__top">
          <div class="hero-card__identity">
            <img
              v-if="gettokenInfo.tokenInfo?.iconUrl?.[0]"
              :src="gettokenInfo.tokenInfo.iconUrl[0]"
              alt=""
            />
            <div v-else class="hero-card__avatar">
              {{ (gettokenInfo.tokenInfo.name || '?').slice(0, 1) }}
            </div>
            <div>
              <h3>{{ gettokenInfo.tokenInfo.name }}</h3>
              <p>{{ _t18('coinIssuance_8') }} · {{ _t18('coinIssuance_38') }}</p>
            </div>
          </div>
          <span class="hero-card__status is-live">{{ _t18('coinIssuance_15') }}</span>
        </div>

        <div class="hero-card__progress-label">{{ isZh ? '当前发射进度' : _t18('coinIssuance_15') }}</div>
        <div class="hero-card__percent">{{ progressPercent }} %</div>
        <div class="hero-card__bar">
          <i :style="{ width: progressPercent + '%' }" />
        </div>
        <div class="hero-card__meta">
          <span>{{ isZh ? '按贡献比例公平分配' : _t18('coinIssuance_60') }}</span>
          <strong>{{ getSixDecimalPlaces(Number(icrc1_total)) }} {{ gettokenInfo.tokenInfo.symbol || gettokenInfo.tokenInfo.name }}</strong>
        </div>
      </section>

      <section class="stat-grid">
        <div>
          <span>{{ _t18('coinIssuance_61') }}</span>
          <strong>{{ getSixDecimalPlaces(Number(icrc1_total)) }}</strong>
        </div>
        <div>
          <span>{{ _t18('coinIssuance_62') }}</span>
          <strong>{{ getSixDecimalPlaces(Number(gettokenInfo.holderCount)) }}</strong>
        </div>
        <div>
          <span>{{ _t18('coinIssuance_58') }}</span>
          <strong>{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</strong>
        </div>
      </section>

      <div class="stat-extra">
        <div>
          <span>{{ _t18('coinIssuance_63') }}</span>
          <strong>{{ getSixDecimalPlaces(Number(gettokenInfo.marketcap)) }}</strong>
        </div>
      </div>

      <section class="participants">
        <div class="participants__head">
          <h4>{{ _t18('coinIssuance_64') }}</h4>
          <span>{{ _t18('coinIssuance_66') }}</span>
        </div>
        <div class="participants__list">
          <div v-for="(v, idx) in TradeHistory" :key="idx" class="participants__item">
            <div class="participants__rank">{{ String(idx + 1).padStart(2, '0') }}</div>
            <div class="participants__info">
              <strong>{{ formatStringWithPlaceholder(v.trader.toString()) }}</strong>
              <span>{{ _t18('coinIssuance_65') }} {{ satoshiToBTC(Number(v.btcAmount)) }} BTC</span>
            </div>
            <em>{{ satoshiToBTC(Number(v.tokenAmount)) }} {{ gettokenInfo.tokenInfo.name }}</em>
          </div>
          <div v-if="!TradeHistory.length" class="participants__empty">{{ _t18('coinIssuance_67') }}</div>
        </div>
      </section>

      <div class="tip-box">
        <img src="@/assets/imgs/payfi/icon-info.png" alt="" />
        <span>{{ _t18('coinIssuance_60') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { formatStringWithPlaceholder, satoshiToBTC, ModelContract, getSixDecimalPlaces } = useWeb3()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
const myObject = route.query.id || {}
const icrc1_total = route.query.icrc1_total || 0
const gettokenInfo = ref({
  price: 0,
  fundingPercent: 0,
  holderCount: 0,
  marketcap: 0,
  tokenInfo: {
    name: '',
    symbol: '',
    collateral: '',
    marketcap: '',
    iconUrl: [],
  },
})
const TradeHistory = ref([])
const canisterId = Principal.fromText(myObject)

const progressPercent = computed(() => {
  const p = Number(gettokenInfo.value.fundingPercent)
  if (!Number.isNaN(p) && p > 0) return getSixDecimalPlaces(p)
  return 0
})

const getDetails = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  let obj = {
    tokenCid: canisterId,
    offset: [0],
    limit: [3],
  }
  let getTradeHistory = await ModelContractActor.getTokenTradeHistory(obj)
  TradeHistory.value = getTradeHistory.items

  gettokenInfo.value = Result[0]
  if (!Result) {
    ElMessage({ message: Result.err, type: 'warning' })
  }
}
onMounted(() => {
  getDetails()
})
</script>

<style scoped lang="scss">
.launching-page {
  min-height: 100vh;
  background: #fff;
  overflow: auto;
}

.launching-body {
  width: 92%;
  max-width: 1200px;
  margin: 20px auto 30px;
  padding-top: 70px;

  @media (min-width: 768px) {
    width: 75%;
  }
}

.page-header {
  margin-bottom: 20px;
}

.hero-card {
  border-radius: 18px;
  border: 1px solid #eef1f6;
  background: #fff;
  padding: 16px;
  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.06);
}

.hero-card__top {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
}

.hero-card__identity {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;

  img,
  .hero-card__avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }

  p {
    margin: 4px 0 0;
    font-size: 12px;
    color: #8e8e93;
  }
}

.hero-card__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eef3ff;
  color: #3b5ded;
  font-weight: 700;
}

.hero-card__status {
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background: #eef3ff;
  color: #3b5ded;
}

.hero-card__progress-label {
  font-size: 13px;
  color: #8e8e93;
}

.hero-card__percent {
  margin-top: 6px;
  font-size: 32px;
  font-weight: 700;
  color: #111;
}

.hero-card__bar {
  margin-top: 10px;
  height: 8px;
  border-radius: 999px;
  background: #eef1f6;
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    background: #3b5ded;
    border-radius: inherit;
  }
}

.hero-card__meta {
  margin-top: 10px;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: #8e8e93;

  strong {
    color: #111;
  }
}

.stat-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-radius: 16px;
  background: #f7f8fc;
  padding: 14px 8px;

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    text-align: center;
    position: relative;

    span {
      font-size: 11px;
      color: #8e8e93;
    }

    strong {
      font-size: 14px;
      color: #111;
    }

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 20%;
      bottom: 20%;
      width: 1px;
      background: #e5e7eb;
    }
  }
}

.stat-extra {
  margin-top: 10px;
  border-radius: 14px;
  background: #f7f8fc;
  padding: 12px 14px;

  > div {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: #8e8e93;

    strong {
      color: #111;
    }
  }
}

.participants {
  margin-top: 18px;
}

.participants__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;

  h4 {
    margin: 0;
    font-size: 15px;
    font-weight: 700;
  }

  span {
    font-size: 12px;
    color: #8e8e93;
  }
}

.participants__list {
  border-radius: 16px;
  border: 1px solid #eef1f6;
  overflow: hidden;
}

.participants__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;

  &:not(:last-child) {
    border-bottom: 1px solid #f3f4f6;
  }

  em {
    margin-left: auto;
    font-style: normal;
    font-size: 13px;
    font-weight: 700;
    color: #111;
    white-space: nowrap;
  }
}

.participants__rank {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #eef3ff;
  color: #3b5ded;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.participants__info {
  min-width: 0;

  strong {
    display: block;
    font-size: 13px;
    color: #111;
  }

  span {
    font-size: 11px;
    color: #8e8e93;
  }
}

.participants__empty {
  padding: 24px;
  text-align: center;
  color: #8e8e93;
  font-size: 13px;
}

.tip-box {
  margin-top: 14px;
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px 14px;
  border-radius: 12px;
  background: #eef3ff;
  color: #5b6cff;
  font-size: 12px;
  line-height: 1.5;

  img {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 1px;
    filter: brightness(0) saturate(100%) invert(42%) sepia(78%) saturate(1846%) hue-rotate(214deg) brightness(97%) contrast(92%);
  }
}
</style>
