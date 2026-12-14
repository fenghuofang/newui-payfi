<template>
  <div class="create-coin-page">
    <VNavBack v-if="isMobile" :title="_t18('coinIssuance_20')" />
    <VMenu v-else />
    <div class="create-container">
      <div v-if="!isMobile" class="flex items-center mb-5">
        <el-page-header @back="router.back()" :title="_t18('trade_34')">
        </el-page-header>
      </div>
      
      <div class="form-card">
        <div class="form-content">
          <div class="form-field">
            <label class="field-label">{{ _t18('trade_1') }}</label>
            <div class="input-box">
              <el-input v-model="DepositAddress.name" :placeholder="_t18('coinIssuance_31')" />
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">{{ _t18('coinIssuance_24') }}</label>
            <div class="input-box">
              <el-input v-model="DepositAddress.symbol" :placeholder="_t18('coinIssuance_32')" />
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">{{ _t18('coinIssuance_25') }}</label>
            <div class="input-box">
              <el-input v-model="DepositAddress.singleMintAmount" :placeholder="_t18('coinIssuance_26')" />
            </div>
          </div>
          <div class="form-field">
            <label class="field-label">{{ _t18('coinIssuance_27') }}</label>
            <div class="upload-box">
              <el-upload class="upload-area" action="https://file.btcfirwa.fun/upload" :show-file-list="false"
                :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload">
                <div class="upload-content">
                  <img v-if="imageUrl" :src="imageUrl" class="uploaded-image" />
                  <template v-else>
                    <div class="upload-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="17 8 12 3 7 8"></polyline>
                        <line x1="12" y1="3" x2="12" y2="15"></line>
                      </svg>
                    </div>
                    <div class="upload-text">Drag image here or click here to select.</div>
                    <div class="upload-hint">(png, webp, jpg, jpeg, .svg, .gif)</div>
                  </template>
                </div>
              </el-upload>
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">{{ _t18('coinIssuance_28') }}</label>
            <div class="textarea-box">
              <el-input v-model="DepositAddress.description" type="textarea" :rows="4"
                :placeholder="_t18('coinIssuance_34')" />
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">X(Twitter)</label>
            <div class="input-box">
              <el-input v-model="XTwitter" placeholder="Twitter" />
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">Website</label>
            <div class="input-box">
              <el-input v-model="Website" placeholder="Website" />
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">Telegram</label>
            <div class="input-box">
              <el-input v-model="Telegram" placeholder="Telegram" />
            </div>
          </div>
        </div>

        <div class="deploy-btn" @click="deploy">
          {{ _t18('coinIssuance_30') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
const { isMobile } = useScreen()
const router = useRouter()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const DepositAddress = ref({
  name: '',
  symbol: '',
  singleMintAmount: '',
  iconUrl: 'SSSSSSSSSa',
  description: '',
})

const imageUrl = ref('')
const XTwitter = ref('')
const Website = ref('')
const Telegram = ref('')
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
//部署确定按钮 createToken 单笔铸造和公平发射接口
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
  if (!DepositAddress.value.singleMintAmount) {
    return ElMessage({
      message: _t18('coinIssuance_33', { t }),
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
    singleMintAmount: [btcToSatoshi(DepositAddress.value.singleMintAmount)],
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
      query: { item: JSON.stringify(DepositAddress.value), type: 1 }, // 查询参数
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
.create-coin-page {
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
  padding-top: 95px; // 56px navbar + 20px spacing

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px; // 64px navbar + 40px spacing
  }
}

// Form Card
.form-card {
  background-color: #ffffff;
  border-radius: 24px;
  // padding: 20px 24px;
  // box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

  @media (min-width: 768px) {
    padding: 40px 32px;
  }
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

// Form Field
.form-field {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.field-label {
  font-size: 14px;
  font-weight: 500;
  color: #78828A ;
}

// Input Box
.input-box {
  border: 2px solid #0354EA;
  border-radius: 24px;
  padding: 10px 18px;
  background-color: #ffffff;
  transition: all 0.3s ease;
  :deep(.el-input__inner) {
    font-size: 16px;
    color: #111111;
  }
  &:hover {
    border-color: #0354EA;
  }

  &:focus-within {
    border-color: #0354EA;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
  }
}

// Textarea Box
.textarea-box {
  border: 2px solid #0354EA;
  border-radius: 16px;
  padding: 14px 18px;
  background-color: #ffffff;
  transition: all 0.3s ease;

  &:hover {
    border-color: #0354EA;
  }

  &:focus-within {
    border-color: #0354EA;
    box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
  }
}

// Upload Box
.upload-box {
  border: 2px solid #0354EA;
  border-radius: 16px;
  background-color: #ffffff;
  overflow: hidden;
  transition: all 0.3s ease;
  min-height: 180px;
  &:hover {
    border-color: #0354EA;
  }
}

.upload-area {
  width: 100%;
  height: 100%;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
  min-height: 180px;
  cursor: pointer;
}

.upload-icon {
  margin-bottom: 16px;
  color: #6b7280;
}

.upload-text {
  font-size: 15px;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 8px;
  text-align: center;
}

.upload-hint {
  font-size: 13px;
  color: #9ca3af;
  text-align: center;
}

.uploaded-image {
  max-width: 100%;
  max-height: 200px;
  object-fit: contain;
  border-radius: 12px;
}

// Deploy Button
.deploy-btn {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(90deg, #7D41FF 0%, #C77DFF 100%);
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 16px rgba(125, 65, 255, 0.25);
  margin-top: 32px;
  font-size: 17px;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: 0.3px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(125, 65, 255, 0.35);
    background: linear-gradient(90deg, #8B5CF6 0%, #D891FF 100%);
  }

  &:active {
    transform: translateY(0);
  }
}

// Override Element Plus Input Styles
:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;
}

:deep(.el-input__inner) {
  font-size: 16px;
  color: #1f2937;
  font-weight: 500;

  &::placeholder {
    color: #d1d5db;
    font-weight: 400;
  }
}

:deep(.el-textarea__inner) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;
  font-size: 15px;
  color: #1f2937;
  line-height: 1.6;
  resize: none;

  &::placeholder {
    color: #d1d5db;
  }
}

// Override Element Plus Upload Styles
:deep(.el-upload) {
  width: 100%;
  height: 100%;
  display: block;
}

:deep(.el-upload-dragger) {
  border: none;
  background: transparent;
  padding: 0;
  width: 100%;
  height: 100%;
}

// Override Element Plus Page Header
:deep(.el-page-header) {
  .el-page-header__back {
    color: #1f2937;
  }

  .el-page-header__title {
    color: #1f2937;
  }
}
</style>
