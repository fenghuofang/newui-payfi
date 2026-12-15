<template>
  <div class="create-page">
    <VNavBack v-if="isMobile" :title="_t18('coinIssuance_36')" />
    <VMenu v-else />

    <div class="create-container">
      <div v-if="!isMobile" class="page-header">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
      </div>

      <div class="upload-hero">
        <el-upload
          class="upload-area"
          action="https://file.btcfirwa.fun/upload"
          :show-file-list="false"
          :on-success="handleAvatarSuccess"
          :before-upload="beforeAvatarUpload"
          drag
        >
          <div class="upload-content">
            <img v-if="imageUrl" :src="imageUrl" class="uploaded-image" />
            <template v-else>
              <div class="upload-circle">
                <img src="@/assets/imgs/payfi/icon-upload.png" alt="" />
              </div>
              <div class="upload-text">{{ isZh ? '上传代币图标' : _t18('coinIssuance_27') }}</div>
              <div class="upload-hint">支持 PNG、JPG、WebP，最大 5 MB</div>
            </template>
          </div>
        </el-upload>
      </div>

      <h3 class="section-title">{{ isZh ? '基本信息' : _t18('coinIssuance_21') }}</h3>

      <div class="form-card">
        <div class="form-row">
          <div class="form-group">
            <label class="field-label">{{ _t18('trade_1') }}</label>
            <div class="input-box">
              <el-input v-model="DepositAddress.name" :placeholder="_t18('coinIssuance_31')" />
            </div>
          </div>
          <div class="form-group">
            <label class="field-label">{{ _t18('coinIssuance_24') }}</label>
            <div class="input-box">
              <el-input v-model="DepositAddress.symbol" :placeholder="_t18('coinIssuance_32')" />
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="field-label">{{ _t18('coinIssuance_25') }}</label>
          <div class="input-box">
            <el-input v-model="inputValue" :placeholder="_t18('coinIssuance_26')" />
          </div>
        </div>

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

        <div class="form-group">
          <label class="field-label">X(Twitter)</label>
          <div class="input-box">
            <el-input v-model="XTwitter" placeholder="Twitter" />
          </div>
        </div>

        <div class="form-group">
          <label class="field-label">Website</label>
          <div class="input-box">
            <el-input v-model="Website" placeholder="Website" />
          </div>
        </div>

        <div class="form-group">
          <label class="field-label">Telegram</label>
          <div class="input-box">
            <el-input v-model="Telegram" placeholder="Telegram" />
          </div>
        </div>
      </div>

      <div class="mechanism-card">
        <div class="mechanism-card__head">
          <span class="mechanism-card__badge">{{ _t18('coinIssuance_38') }}</span>
          <h4>{{ _t18('coinIssuance_37') }}</h4>
          <p>{{ _t18('coinIssuance_39') }}</p>
          <img class="mechanism-card__art" src="@/assets/imgs/payfi/fair-launch.svg" alt="" />
        </div>
        <div class="mechanism-card__body">
          <div class="mechanism-card__row">
            <span>{{ _t18('coinIssuance_25') }}</span>
            <strong>{{ inputValue || '21,000,000' }}</strong>
          </div>
        </div>
      </div>

      <button type="button" class="deploy-btn" @click="deploy">
        {{ isZh ? '下一步：确认发射' : _t18('coinIssuance_40') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { satoshiToBTC, ModelContract } = useWeb3()
import { ElMessage } from 'element-plus'
import { ref, computed } from 'vue'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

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
  if (!DepositAddress.value.description) {
    return ElMessage({ message: _t18('coinIssuance_34', { t }), type: 'warning' })
  }
  let textValue = `${DepositAddress.value.description}###${XTwitter.value}###${Website.value}###${Telegram.value}`
  let obj = {
    name: DepositAddress.value.name,
    symbol: DepositAddress.value.symbol,
    singleMintAmount: [],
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
      query: { item: JSON.stringify(DepositAddress.value), type: 2 },
    })
  } else {
    ElMessage({ message: setcreateToken.err, type: 'warning' })
  }
}
</script>

<style scoped lang="scss">
.create-page {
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

.page-header {
  margin-bottom: 24px;
}

.upload-hero {
  border-radius: 18px;
  background: #f4f7ff;
  padding: 8px;
  margin-bottom: 20px;
}

.upload-content {
  min-height: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}

.upload-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: 1.5px dashed #9db0ea;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;

  img {
    width: 28px;
    height: 28px;
  }
}

.upload-text {
  font-size: 15px;
  font-weight: 700;
  color: #111;
}

.upload-hint {
  font-size: 12px;
  color: #9ca3af;
}

.uploaded-image {
  max-width: 120px;
  max-height: 120px;
  border-radius: 50%;
  object-fit: cover;
}

.section-title {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 700;
  color: #111;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-group {
  margin-bottom: 16px;
}

.field-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #8e8e93;
  margin-bottom: 8px;
}

.input-box,
.textarea-box {
  border-radius: 14px;
  padding: 12px 14px;
  background: #f4f6fb;
}

.mechanism-card {
  margin: 8px 0 20px;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid #e8edf8;
}

.mechanism-card__head {
  position: relative;
  padding: 18px 16px 20px;
  background: linear-gradient(135deg, #4f7cff 0%, #3659df 100%);
  color: #fff;
  overflow: hidden;

  h4 {
    margin: 10px 0 6px;
    font-size: 18px;
  }

  p {
    margin: 0;
    font-size: 12px;
    opacity: 0.9;
    max-width: 70%;
    line-height: 1.5;
  }
}

.mechanism-card__badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  font-size: 11px;
  font-weight: 600;
}

.mechanism-card__art {
  position: absolute;
  right: -20px;
  bottom: -10px;
  width: 55%;
  opacity: 0.55;
  pointer-events: none;
}

.mechanism-card__body {
  background: #fff;
  padding: 14px 16px;
}

.mechanism-card__row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #8e8e93;

  strong {
    color: #111;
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

:deep(.el-input__wrapper),
:deep(.el-textarea__inner) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;
}

:deep(.el-upload),
:deep(.el-upload-dragger) {
  width: 100%;
  border: none;
  background: transparent;
  padding: 0;
}
</style>
