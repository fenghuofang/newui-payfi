
<template>
  <div class="deploy-page">
    <VNavBack
      v-if="isMobile"
      :title="_t18('coinIssuance_41')"
    />
    <VMenu v-else />
    
    <div class="deploy-container">
      <div
        v-if="!isMobile"
        class="page-header"
      >
        <el-page-header
          @back="router.back()"
          :title="_t18('trade_34')"
        ></el-page-header>
      </div>

      <!-- Deployment Summary Card -->
      <div class="summary-card">
        <div class="card-header">
          {{ _t18('coinIssuance_42') }}
        </div>
        
        <div class="info-list">
          <!-- Token Name -->
          <div class="info-row">
            <span class="info-label">{{ _t18('trade_1') }}</span>
            <span class="info-value">{{ myObject.name }}</span>
          </div>

          <!-- Total Supply -->
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_25') }}</span>
            <span class="info-value">{{ myObject.singleMintAmount }}{{ myObject.symbol }}</span>
          </div>

          <!-- Decimal Places -->
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_43') }}</span>
            <span class="info-value">8</span>
          </div>

          <!-- Casting Type -->
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_44') }}</span>
            <span class="info-value" v-if="myObject.singleMintAmount > 0">{{ _t18('coinIssuance_3') }}</span>
            <span class="info-value" v-else>{{ _t18('coinIssuance_8') }}</span>
          </div>

          <!-- Estimated Cost -->
          <div class="info-row">
            <span class="info-label">{{ _t18('coinIssuance_45') }}</span>
            <span class="info-value">{{ myObject.cityFee }} LV + {{ myObject.launchFee }} BTC</span>
          </div>
        </div>
      </div>

      <!-- Safety Inspection Card -->
      <div class="safety-card">
        <div class="card-header">
          {{ _t18('coinIssuance_46') }}
        </div>
        
        <div class="safety-content">
          <div class="check-icon-wrapper">
            <div class="check-icon-glow"></div>
            <div class="check-icon-circle">
              <img src="@/assets/imgs/Button.png" alt="" srcset="">
            </div>
          </div>
          <div class="safety-text">{{ _t18('coinIssuance_47') }}</div>
        </div>
      </div>

      <!-- Confirm Deployment Button -->
      <div class="deploy-btn" @click="confirmDeploy">
        {{ _t18('coinIssuance_41') }}
      </div>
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
const { t, locale } = useI18n()

const { btcToSatoshi, ModelContract } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'

const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
// 获取并解析对象
const myObject = JSON.parse(route.query.item) || {}
const myType = route.query.type

//部署确定按钮 createToken 单笔铸造和公平发射接口
const confirmDeploy = async () => {
  let obj = {}
  if (myType == 1) {
    //单笔铸造
    obj = {
      name: myObject.name,
      symbol: myObject.symbol,
      singleMintAmount: [btcToSatoshi(myObject.singleMintAmount)],
      iconUrl: [myObject.iconUrl], // 如果没有值，传递 null 或者省略该字段
      description: [myObject.description],
    }
  } else {
    //公平发射接口
    obj = {
      name: myObject.name,
      symbol: myObject.symbol,
      singleMintAmount: [],
      iconUrl: [myObject.iconUrl], // 如果没有值，传递 null 或者省略该字段
      description: [myObject.description],
    }
  }

  let ModelContractActor = await ModelContract()
  let setcreateToken = await ModelContractActor.createToken(obj)

  if (setcreateToken.ok) {
    ElMessage({
      message: _t18('coinIssuance_48', { t }),
      type: 'success',
    })
    router.push('/coinIssuance')
  } else {
    ElMessage({
      message: setcreateToken.err,
      type: 'warning',
    })
  }
}
</script>

<style scoped lang="scss">
// Page Container
.deploy-page {
  min-height: 100vh;
  background-color: #f5f5f5;
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: 30px;
}

.deploy-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 16px;
  padding-top: 76px; // 56px navbar + 20px spacing

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px; // 64px navbar + 40px spacing
  }
}

// Page Header
.page-header {
  margin-bottom: 24px;
}

// Card Base Styles
.summary-card,
.safety-card {
  background-color: #ffffff;
  border-radius: 24px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (min-width: 768px) {
    padding: 32px;
  }
}

// Card Header
.card-header {
  font-size: 18px;
  font-weight: 700;
  color: #111111;
  margin-bottom: 20px;

  @media (min-width: 768px) {
    font-size: 20px;
    margin-bottom: 24px;
  }
}

// Deployment Summary - Info List
.info-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;

  &:not(:last-child) {
    border-bottom: 1px solid #f3f4f6;
  }
}

.info-label {
  font-size: 14px;
  color: #78828A;
  font-weight: 400;
  flex-shrink: 0;
  margin-right: 16px;

  @media (min-width: 768px) {
    font-size: 15px;
  }
}

.info-value {
  font-size: 14px;
  color: #111111;
  font-weight: 600;
  text-align: right;

  @media (min-width: 768px) {
    font-size: 15px;
  }
}

// Safety Inspection Card
.safety-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;

  @media (min-width: 768px) {
    padding: 48px 20px;
  }
}

// Check Icon with Glow Effect
.check-icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.check-icon-glow {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.4) 0%,
    rgba(236, 72, 153, 0.3) 40%,
    rgba(139, 92, 246, 0.1) 70%,
    transparent 100%
  );
  animation: pulse 2s ease-in-out infinite;
  z-index: 0;
}

.check-icon-circle {
  position: relative;
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background-color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1;

  svg {
    width: 48px;
    height: 48px;
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
}

.safety-text {
  font-size: 14px;
  color: #78828A;
  text-align: center;
  line-height: 1.5;

  @media (min-width: 768px) {
    font-size: 15px;
  }
}

// Deploy Button
.deploy-btn {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  // background: #7D41FF;
  background: linear-gradient(90deg, #7D41FF 0%, #C77DFF 100%);
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(125, 65, 255, 0.25);
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  position: relative;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(125, 65, 255, 0.35);
    background: linear-gradient(90deg, #8B5CF6 0%, #D891FF 100%);
  }

  &:active {
    transform: translateY(0);
  }

  @media (min-width: 768px) {
    height: 56px;
    font-size: 18px;
  }
}

// Element Plus Overrides
:deep(.el-page-header) {
  .el-page-header__back {
    color: #111111;
  }
  
  .el-page-header__title {
    color: #6B7280;
  }
}
</style>
