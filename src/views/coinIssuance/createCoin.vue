<template>
  <div class="create-coin-page">
    <VNavBack v-if="isMobile" :title="_t18('coinIssuance_20')" />
    <VMenu v-else />
    <div class="create-container">
      <div v-if="!isMobile" class="flex items-center mb-5">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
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
              <el-upload
                class="upload-area"
                action="https://file.btcfirwa.fun/upload"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
              >
                <div class="upload-content">
                  <img v-if="imageUrl" :src="imageUrl" class="uploaded-image" />
                  <template v-else>
                    <img class="upload-icon" src="@/assets/imgs/payfi/icon-upload.png" alt="" />
                    <div class="upload-text">点击上传图标</div>
                    <div class="upload-hint">支持 PNG、JPG、WebP，最大 5 MB</div>
                  </template>
                </div>
              </el-upload>
            </div>
          </div>

          <div class="form-field">
            <label class="field-label">{{ _t18('coinIssuance_28') }}</label>
            <div class="textarea-box">
              <el-input
                v-model="DepositAddress.description"
                type="textarea"
                :rows="4"
                :placeholder="_t18('coinIssuance_34')"
              />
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

        <button type="button" class="deploy-btn" @click="deploy">
          {{ isZh ? '下一步：确认部署' : _t18('coinIssuance_30') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { satoshiToBTC, btcToSatoshi, ModelContract } = useWeb3()
import { ElMessage } from 'element-plus'
const { isMobile } = useScreen()
const router = useRouter()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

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

const handleAvatarSuccess = (response) => {
  DepositAddress.value.iconUrl = response.url
  imageUrl.value = response.url
}

const beforeAvatarUpload = (rawFile) => {
  if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('Avatar picture size can not exceed 2MB!')
    return false
  }
  return true
}

const deploy = async () => {
  if (!DepositAddress.value.name) {
    return ElMessage({ message: _t18('coinIssuance_31', { t }), type: 'warning' })
  }
  if (!DepositAddress.value.symbol) {
    return ElMessage({ message: _t18('coinIssuance_32', { t }), type: 'warning' })
  }
  if (!DepositAddress.value.singleMintAmount) {
    return ElMessage({ message: _t18('coinIssuance_33', { t }), type: 'warning' })
  }
  if (!DepositAddress.value.description) {
    return ElMessage({ message: _t18('coinIssuance_34', { t }), type: 'warning' })
  }
  let textValue = `${DepositAddress.value.description}###${XTwitter.value}###${Website.value}###${Telegram.value}`
  let obj = {
    name: DepositAddress.value.name,
    symbol: DepositAddress.value.symbol,
    singleMintAmount: [btcToSatoshi(DepositAddress.value.singleMintAmount)],
    iconUrl: [imageUrl.value],
    description: [textValue],
  }
  let ModelContractActor = await ModelContract()
  let setcreateToken = await ModelContractActor.validateCreateParams(obj)
  if (setcreateToken.ok) {
    DepositAddress.value.cityFee = satoshiToBTC(Number(setcreateToken.ok.cityFee))
    DepositAddress.value.launchFee = satoshiToBTC(Number(setcreateToken.ok.launchFee))
    router.push({
      path: '/deploy',
      query: { item: JSON.stringify(DepositAddress.value), type: 1 },
    })
  } else {
    ElMessage({ message: setcreateToken.err, type: 'warning' })
  }
}
</script>

<style scoped lang="scss">
.create-coin-page {
  min-height: 100vh;
  background: #fff;
  overflow-x: hidden;
  overflow-y: auto;
  padding-bottom: 30px;
}

.create-container {
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 23px;
  padding-top: 95px;

  @media (min-width: 768px) {
    padding: 40px 24px;
    padding-top: 104px;
  }
}

.form-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.field-label {
  font-size: 14px;
  font-weight: 600;
  color: #111;
}

.input-box,
.textarea-box {
  border: none;
  border-radius: 14px;
  padding: 12px 14px;
  background: #f4f6fb;
}

.upload-box {
  border: 1.5px dashed #c9d4f0;
  border-radius: 16px;
  background: #f7f9ff;
  overflow: hidden;
  min-height: 160px;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  min-height: 160px;
  cursor: pointer;
}

.upload-icon {
  width: 36px;
  height: 36px;
  margin-bottom: 12px;
}

.upload-text {
  font-size: 15px;
  font-weight: 600;
  color: #111;
  margin-bottom: 6px;
}

.upload-hint {
  font-size: 12px;
  color: #9ca3af;
}

.uploaded-image {
  max-width: 100%;
  max-height: 180px;
  object-fit: contain;
  border-radius: 12px;
}

.deploy-btn {
  margin-top: 28px;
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

:deep(.el-input__wrapper),
:deep(.el-textarea__inner) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;
}

:deep(.el-input__inner),
:deep(.el-textarea__inner) {
  font-size: 15px;
  color: #111;
}

:deep(.el-upload) {
  width: 100%;
  display: block;
}
</style>
