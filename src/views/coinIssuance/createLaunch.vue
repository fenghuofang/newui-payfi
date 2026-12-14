<template>
  <div class="create-page">
    <VNavBack
      v-if="isMobile"
      :title="_t18('coinIssuance_36')"
    />
    <VMenu v-else />
    
    <div class="create-container">
      <div
        v-if="!isMobile"
        class="page-header"
      >
        <el-page-header
          @back="router.back()"
          :title="_t18('trade_34')"
        ></el-page-header>
      </div>

      <!-- Main Form Card -->
      <div class="form-card">
        <!-- Token Name -->
        <div class="form-group">
          <label class="field-label">{{ _t18('trade_1') }}</label>
          <div class="input-box">
            <el-input
              v-model="DepositAddress.name"
              :placeholder="_t18('coinIssuance_31')"
            />
          </div>
        </div>

        <!-- Token Symbol -->
        <div class="form-group">
          <label class="field-label">{{ _t18('coinIssuance_24') }}</label>
          <div class="input-box">
            <el-input
              v-model="DepositAddress.symbol"
              :placeholder="_t18('coinIssuance_32')"
            />
          </div>
        </div>

        <!-- Total Supply -->
        <div class="form-group">
          <label class="field-label">{{ _t18('coinIssuance_25') }}</label>
          <div class="input-box">
            <el-input
              v-model="inputValue"
              :placeholder="_t18('coinIssuance_26')"
            />
          </div>
        </div>

        <!-- Token Icon Upload -->
        <div class="form-group">
          <label class="field-label">{{ _t18('coinIssuance_27') }}</label>
          <div class="modern-upload">
            <el-upload
              class="upload-area"
              action="https://file.btcfirwa.fun/upload"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
              :before-upload="beforeAvatarUpload"
              drag
            >
              <div class="upload-content">
                <img
                  v-if="imageUrl"
                  :src="imageUrl"
                  class="uploaded-image"
                />
                <template v-else>
                  <div class="upload-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" y1="3" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <div class="upload-text">
                    Drag image here or click here to select.
                  </div>
                  <div class="upload-hint">
                    (png, webp, jpg, jpeg, .svg, .gif)
                  </div>
                </template>
              </div>
            </el-upload>
          </div>
        </div>

        <!-- Token Description -->
        <div class="form-group">
          <label class="field-label">{{ _t18('coinIssuance_28') }}</label>
          <div class="textarea-box">
            <el-input
              type="textarea"
              v-model="DepositAddress.description"
              :placeholder="_t18('coinIssuance_34')"
              :rows="4"
            />
          </div>
        </div>

        <!-- X(Twitter) -->
        <div class="form-group">
          <label class="field-label">X(Twitter)</label>
          <div class="input-box">
            <el-input 
              v-model="XTwitter" 
              placeholder="Twitter" 
            />
          </div>
        </div>

        <!-- Website -->
        <div class="form-group">
          <label class="field-label">Website</label>
          <div class="input-box">
            <el-input 
              v-model="Website" 
              placeholder="Website" 
            />
          </div>
        </div>

        <!-- Telegram -->
        <div class="form-group">
          <label class="field-label">Telegram</label>
          <div class="input-box">
            <el-input 
              v-model="Telegram" 
              placeholder="Telegram" 
            />
          </div>
        </div>
      </div>

      <!-- Fee Info Card -->
      <div class="info-card">
        <div class="info-header">
          {{ _t18('coinIssuance_37') }}
        </div>
        <div class="info-content">
          <div class="info-text">{{ _t18('coinIssuance_38') }}</div>
          <div class="info-text">{{ _t18('coinIssuance_39') }}</div>
        </div>
      </div>

      <!-- Deploy Button -->
      <div class="deploy-btn" @click="deploy">
        {{ _t18('coinIssuance_40') }}
      </div>
    </div>
  </div>
</template>

<script setup>
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const { isMobile } = useScreen()
const router = useRouter()
const inputValue = ref(2100000)

const imageUrl = ref('')
const XTwitter = ref('')
const Website = ref('')
const Telegram = ref('')
const DepositAddress = ref({
  name: '',
  symbol: '',
  singleMintAmount: '',
  iconUrl: '',
  description: '',
})
//上传图片回显
const handleAvatarSuccess = (response, uploadFile) => {
  DepositAddress.value.iconUrl = response.url
  imageUrl.value = response.url
}
//上传图片
const beforeAvatarUpload = (rawFile) => {
  if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('Avatar picture size can not exceed 2MB!')
    return false
  }
  return true
}

const deploy = async () => {
  if (!DepositAddress.value.name) {
    return ElMessage({
      message: _t18('coinIssuance_31', { t }),
      type: 'warning',
    })
  }
  if (!DepositAddress.value.symbol) {
    return ElMessage({
      message: _t18('coinIssuance_32', { t }),
      type: 'warning',
    })
  }
  if (!DepositAddress.value.description) {
    return ElMessage({
      message: _t18('coinIssuance_34', { t }),
      type: 'warning',
    })
  }
  let textValue = `${DepositAddress.value.description}###${XTwitter.value}###${Website.value}###${Telegram.value}`
  let obj = {
    name: DepositAddress.value.name,
    symbol: DepositAddress.value.symbol,
    singleMintAmount: [],
    iconUrl: [imageUrl.value], // 如果没有值，传递 null 或者省略该字段
    description: [textValue],
  }
  let ModelContractActor = await ModelContract()
  let setcreateToken = await ModelContractActor.validateCreateParams(obj)
  if (setcreateToken.ok) {
    DepositAddress.value.cityFee = satoshiToBTC(Number(setcreateToken.ok.cityFee))
    DepositAddress.value.launchFee = satoshiToBTC(Number(setcreateToken.ok.launchFee))
    router.push({
      path: '/deploy', // 路由地址
      query: { item: JSON.stringify(DepositAddress.value), type: 2 }, // 查询参数
    })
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
.create-page {
  min-height: 100vh;
  background-color: #ffffff;
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: 30px;
}

.create-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 23px;
  padding-top: 95px; // 56px navbar + 20px spacing6px navbar + 20px spacing

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px; // 64px navbar + 40px spacing
  }
}

// Page Header
.page-header {
  margin-bottom: 24px;
}

// Form Card
.form-card {
  background-color: #ffffff;
  border-radius: 24px;
  // padding: 24px;
  // margin-bottom: 20px;

  @media (min-width: 768px) {
    padding: 32px;
  }
}

// Form Group
.form-group {
  margin-bottom: 20px;

  &:last-child {
    margin-bottom: 0;
  }
}

// Field Label
.field-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #78828A;
  margin-bottom: 8px;
}

// Input Box
.input-box {
  border: 2px solid #0354EA;
  border-radius: 24px;
  padding: 10px 18px;
  background-color: #ffffff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #0248c7;
  }

  &:focus-within {
    border-color: #0248c7;
    box-shadow: 0 0 0 3px rgba(3, 84, 234, 0.1);
  }

  :deep(.el-input__wrapper) {
    border: none;
    background: transparent;
    box-shadow: none;
    padding: 0;
  }

  :deep(.el-input__inner) {
    font-size: 16px;
    color: #111111;
    padding: 0;
    height: 32px;

    &::placeholder {
      color: #9CA3AF;
    }
  }
}

// Textarea Box
.textarea-box {
  border: 2px solid #0354EA;
  border-radius: 24px;
  padding: 14px 18px;
  background-color: #ffffff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #0248c7;
  }

  &:focus-within {
    border-color: #0248c7;
    box-shadow: 0 0 0 3px rgba(3, 84, 234, 0.1);
  }

  :deep(.el-textarea__inner) {
    border: none;
    background: transparent;
    box-shadow: none;
    padding: 0;
    font-size: 16px;
    color: #111111;
    resize: none;

    &::placeholder {
      color: #9CA3AF;
    }
  }
}

// Modern Upload Area
.modern-upload {
  width: 100%;
  border: 2px solid #0354EA;
  border-radius: 24px;
  overflow: hidden;
  background-color: #ffffff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #0248c7;
  }

  :deep(.el-upload) {
    width: 100%;
    display: block;
  }

  :deep(.el-upload-dragger) {
    width: 100%;
    height: 200px;
    border: none;
    border-radius: 0;
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;

    &:hover {
      background-color: rgba(3, 84, 234, 0.02);
    }
  }
}

.upload-area {
  width: 100%;
  height: 100%;
}

.upload-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.upload-icon {
  margin-bottom: 12px;
}

.upload-text {
  font-size: 16px;
  color: #111111;
  font-weight: 500;
  margin-bottom: 8px;
  text-align: center;
}

.upload-hint {
  font-size: 14px;
  color: #9CA3AF;
  text-align: center;
}

.uploaded-image {
  max-width: 100%;
  max-height: 180px;
  object-fit: contain;
  border-radius: 12px;
}

// Info Card
.info-card {
  background-color: #ffffff;
  border-radius: 24px;
  padding: 24px 0;
  margin-bottom: 20px;

  @media (min-width: 768px) {
    padding: 32px;
  }
}

.info-header {
  font-size: 18px;
  font-weight: 600;
  color: #111111;
  margin-bottom: 16px;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  background: url('@/assets/imgs/card-bg3.png') center/cover no-repeat;
  border-radius: 16px;
  min-height: 80px;
  justify-content: center;
}

.info-text {
  font-size: 14px;
  color: #000;
  text-align: center;
}

// Deploy Button
.deploy-btn {
  width: 100%;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(90deg, #7D41FF 0%, #C77DFF 100%);
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(125, 65, 255, 0.25);
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;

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
