<template>
  <div class="complete-page">
    <VNavBack v-if="isMobile" :title="gettokenInfo.tokenInfo.name" />
    <VMenu v-else />

    <div class="complete-body">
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
              <p>{{ _t18('coinIssuance_3') }}</p>
            </div>
          </div>
          <span class="hero-card__status">{{ isZh ? '已完成' : _t18('coinIssuance_49') }}</span>
        </div>

        <div class="hero-card__progress-label">{{ isZh ? '最终发行进度' : _t18('coinIssuance_53') }}</div>
        <div class="hero-card__percent">100%</div>
        <div class="hero-card__bar">
          <i style="width: 100%" />
        </div>
        <div class="hero-card__meta">
          <span>{{ isZh ? '已分发给社区成员' : _t18('coinIssuance_50') }}</span>
          <strong>
            {{ satoshiToBTC(0.8 * Number(gettokenInfo.tokenInfo.max_supply || 0)) }}
            {{ gettokenInfo.tokenInfo.symbol || gettokenInfo.tokenInfo.name }}
          </strong>
        </div>
      </section>

      <section class="stat-grid">
        <div>
          <span>{{ _t18('coinIssuance_54') }}</span>
          <strong>{{ icrc1_total }}</strong>
        </div>
        <div>
          <span>{{ _t18('coinIssuance_57') }}</span>
          <strong>{{ Number(gettokenInfo.holderCount) }}</strong>
        </div>
        <div>
          <span>{{ _t18('coinIssuance_58') }}</span>
          <strong>{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</strong>
        </div>
      </section>

      <section class="summary-card">
        <h4>{{ _t18('coinIssuance_52') }}</h4>
        <div class="summary-card__row">
          <span>{{ _t18('coinIssuance_51') }}</span>
          <strong>{{ myObject }}</strong>
        </div>
        <div class="summary-card__row">
          <span>{{ _t18('trade_3') }}</span>
          <strong>{{ satoshiToBTC(Number(gettokenInfo.marketcap)) }}</strong>
        </div>
        <p class="summary-card__note">
          {{ satoshiToBTC(0.8 * Number(gettokenInfo.tokenInfo.max_supply || 0)) }}
          {{ gettokenInfo.tokenInfo.name }}{{ _t18('coinIssuance_55') }}{{ Number(gettokenInfo.holderCount) }}{{ _t18('coinIssuance_56') }}
        </p>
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
const { satoshiToBTC, ModelContract, getSixDecimalPlaces } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const myObject = route.query.id || {}
const canisterId = Principal.fromText(myObject)
const icrc1_total = route.query.icrc1_total || 0
const gettokenInfo = ref({
  price: 0,
  holderCount: 0,
  marketcap: 0,
  tokenInfo: {
    name: '',
    symbol: '',
    collateral: '',
    marketcap: '',
    max_supply: 0,
    iconUrl: [],
  },
})

const getDetails = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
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
.complete-page {
  min-height: 100vh;
  background: #fff;
  overflow: auto;
}

.complete-body {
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
  background: #f7f9ff;
  padding: 16px;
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

  img,
  .hero-card__avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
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
  background: #e8f8ef;
  color: #12b76a;
  font-size: 12px;
  font-weight: 600;
}

.hero-card__progress-label {
  font-size: 13px;
  color: #8e8e93;
}

.hero-card__percent {
  margin-top: 6px;
  font-size: 32px;
  font-weight: 700;
}

.hero-card__bar {
  margin-top: 10px;
  height: 8px;
  border-radius: 999px;
  background: #e6f6ed;
  overflow: hidden;

  i {
    display: block;
    height: 100%;
    background: #12b76a;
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

.summary-card {
  margin-top: 14px;
  border-radius: 16px;
  border: 1px solid #eef1f6;
  padding: 16px;

  h4 {
    margin: 0 0 12px;
    font-size: 15px;
    font-weight: 700;
  }
}

.summary-card__row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #8e8e93;

  strong {
    color: #111;
    font-weight: 600;
    text-align: right;
    word-break: break-all;
  }
}

.summary-card__note {
  margin: 8px 0 0;
  padding: 10px 12px;
  border-radius: 12px;
  background: #f7f8fc;
  font-size: 12px;
  color: #111;
  line-height: 1.5;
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
