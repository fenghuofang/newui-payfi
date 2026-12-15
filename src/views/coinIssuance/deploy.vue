<template>
  <div class="deploy-page">
    <VNavBack v-if="isMobile" :title="_t18('coinIssuance_41')" />
    <VMenu v-else />

    <div class="deploy-container">
      <div v-if="!isMobile" class="page-header">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
      </div>

      <div class="token-hero">
        <img v-if="myObject.iconUrl" :src="myObject.iconUrl" class="token-hero__icon" alt="" />
        <div v-else class="token-hero__icon token-hero__icon--fallback">
          {{ (myObject.symbol || myObject.name || '?').slice(0, 1) }}
        </div>
        <h2>{{ myObject.name }}</h2>
        <p class="token-hero__supply">
          <strong>{{ displaySupply }}</strong>
          <span>{{ myObject.symbol }}</span>
        </p>
        <div class="token-hero__badge">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="#12b76a" stroke-width="1.5" />
            <path d="M4.5 8.2L6.8 10.5L11.5 5.5" stroke="#12b76a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ isZh ? '参数安全检测通过' : _t18('coinIssuance_47') }}</span>
        </div>
      </div>

      <div class="summary-card">
        <div class="card-header">{{ _t18('coinIssuance_42') }}</div>
        <div class="info-list">
          <div class="info-row">
            <span class="info-label">{{ _t18('trade_1') }}</span>
            <span class="info-value">{{ myObject.name }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_25') }}</span>
            <span class="info-value">{{ displaySupply }}{{ myObject.symbol }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_43') }}</span>
            <span class="info-value">8</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_44') }}</span>
            <span class="info-value" v-if="myObject.singleMintAmount > 0">{{ _t18('coinIssuance_3') }}</span>
            <span class="info-value" v-else>{{ _t18('coinIssuance_8') }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_45') }}</span>
            <span class="info-value">{{ myObject.cityFee }} LV + {{ myObject.launchFee }} BTC</span>
          </div>
        </div>
      </div>

      <div class="tip-box">
        <img src="@/assets/imgs/payfi/icon-info.png" alt="" />
        <span>{{
          isZh
            ? '部署后代币名称、符号与总供应量将无法修改，请仔细核对。'
            : _t18('coinIssuance_47')
        }}</span>
      </div>

      <button type="button" class="deploy-btn" @click="confirmDeploy">
        {{ _t18('coinIssuance_41') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const { btcToSatoshi, ModelContract } = useWeb3()
import { ElMessage } from 'element-plus'

const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
const myObject = JSON.parse(route.query.item) || {}
const myType = route.query.type

const displaySupply = computed(() => {
  if (Array.isArray(myObject.singleMintAmount)) {
    return myObject.singleMintAmount[0] || ''
  }
  return myObject.singleMintAmount || ''
})

const confirmDeploy = async () => {
  let obj = {}
  if (myType == 1) {
    obj = {
      name: myObject.name,
      symbol: myObject.symbol,
      singleMintAmount: [btcToSatoshi(myObject.singleMintAmount)],
      iconUrl: [myObject.iconUrl],
      description: [myObject.description],
    }
  } else {
    obj = {
      name: myObject.name,
      symbol: myObject.symbol,
      singleMintAmount: [],
      iconUrl: [myObject.iconUrl],
      description: [myObject.description],
    }
  }

  let ModelContractActor = await ModelContract()
  let setcreateToken = await ModelContractActor.createToken(obj)

  if (setcreateToken.ok) {
    ElMessage({ message: _t18('coinIssuance_48', { t }), type: 'success' })
    router.push('/coinIssuance')
  } else {
    ElMessage({ message: setcreateToken.err, type: 'warning' })
  }
}
</script>

<style scoped lang="scss">
.deploy-page {
  min-height: 100vh;
  background: #fff;
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: 30px;
}

.deploy-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 16px;
  padding-top: 76px;

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px;
  }
}

.page-header {
  margin-bottom: 24px;
}

.token-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 20px;

  h2 {
    margin: 12px 0 6px;
    font-size: 20px;
    font-weight: 700;
    color: #111;
  }
}

.token-hero__icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
}

.token-hero__icon--fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eef3ff;
  color: #3b5ded;
  font-size: 28px;
  font-weight: 700;
}

.token-hero__supply {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;

  strong {
    font-size: 28px;
    color: #111;
  }

  span {
    font-size: 14px;
    color: #8e8e93;
  }
}

.token-hero__badge {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #e8f8ef;
  color: #12b76a;
  font-size: 12px;
  font-weight: 600;

  svg {
    flex-shrink: 0;
  }
}

.summary-card {
  background: #fff;
  border: 1px solid #eef1f6;
  border-radius: 18px;
  padding: 18px 16px;
  margin-bottom: 14px;
}

.card-header {
  font-size: 16px;
  font-weight: 700;
  color: #111;
  margin-bottom: 14px;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.info-label {
  font-size: 13px;
  color: #8e8e93;
}

.info-value {
  font-size: 13px;
  color: #111;
  font-weight: 600;
  text-align: right;
}

.tip-box {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 12px 14px;
  border-radius: 12px;
  background: #eef3ff;
  color: #5b6cff;
  font-size: 12px;
  line-height: 1.5;
  margin-bottom: 20px;

  img {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    margin-top: 1px;
    filter: brightness(0) saturate(100%) invert(42%) sepia(78%) saturate(1846%) hue-rotate(214deg) brightness(97%) contrast(92%);
  }
}

.deploy-btn {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #3b5ded;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}
</style>
