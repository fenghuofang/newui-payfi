<template>
  <van-popup
    v-model:show="show"
    round
    :close-on-click-overlay="false"
    :closeable="false"
  >
    <div class="pay-password">
      <div class="pay-password__title">{{ t('pwd_1') }}</div>
      <p class="pay-password__desc">{{ t('pwd_2') }}</p>
      <label class="pay-password__label">{{ t('pwd_9') }}</label>
      <input
        v-model="password"
        class="pay-password__input"
        type="password"
        autocomplete="new-password"
        :placeholder="t('pwd_4')"
      />
      <label class="pay-password__label">{{ t('pwd_3') }}</label>
      <input
        v-model="confirmPassword"
        class="pay-password__input"
        type="password"
        autocomplete="new-password"
        :placeholder="t('pwd_3')"
      />
      <div class="pay-password__actions">
        <button v-if="canCancel" class="pay-password__cancel" type="button" :disabled="loading" @click="cancelSetup">
          {{ t('pwd_11') }}
        </button>
        <button class="pay-password__submit" :disabled="loading" @click="submit">
          {{ loading ? t('my_55') : t('pwd_8') }}
        </button>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Principal } from '@dfinity/principal'
import useWeb3 from '@/hooks/useWeb3.js'
import { useAddressCounterStore } from '@/stores/user.js'
import { isValidPayPassword, registerPayPasswordSetup } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'

const { t } = useI18n()
const { ModelContract } = useWeb3()
const userStore = useAddressCounterStore()

// 暂时关闭登录后的设置交易密码弹框，改为 true 即可恢复
const PASSWORD_SETUP_ENABLED = false

const show = ref(false)
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const checking = ref(false)
let checkedPrincipal = ''
let setupResolver = null
let openedForAction = false
const canCancel = ref(false)

const resetForm = () => {
  password.value = ''
  confirmPassword.value = ''
}

const checkPassword = async (principal) => {
  if (!PASSWORD_SETUP_ENABLED) return
  if (!principal || checking.value || checkedPrincipal === principal) return
  checking.value = true
  try {
    const actor = await ModelContract()
    const hasPassword = await actor.hasUserPassword(Principal.fromText(principal))
    checkedPrincipal = principal
    show.value = hasPassword !== true
    if (!show.value) resetForm()
  } catch (error) {
  } finally {
    checking.value = false
  }
}

watch(
  () => userStore.userPrincipal,
  (principal) => {
    if (!PASSWORD_SETUP_ENABLED) {
      if (!openedForAction) show.value = false
      return
    }
    if (!principal) {
      show.value = false
      checkedPrincipal = ''
      resetForm()
      return
    }
    checkPassword(principal)
  },
  { immediate: true }
)

const finishSetup = (value) => {
  const done = setupResolver
  setupResolver = null
  openedForAction = false
  canCancel.value = false
  done?.(value)
}

const openForSetup = () => {
  if (setupResolver) finishSetup(null)
  openedForAction = true
  canCancel.value = true
  resetForm()
  show.value = true
  return new Promise((resolve) => {
    setupResolver = resolve
  })
}

const cancelSetup = () => {
  show.value = false
  resetForm()
  finishSetup(null)
}

onMounted(() => registerPayPasswordSetup(openForSetup))
onBeforeUnmount(() => registerPayPasswordSetup(null))

const submit = async () => {
  if (!PASSWORD_SETUP_ENABLED && !openedForAction) return
  if (!isValidPayPassword(password.value)) {
    ElMessage.warning(t('pwd_4'))
    return
  }
  if (password.value !== confirmPassword.value) {
    ElMessage.warning(t('pwd_5'))
    return
  }
  if (loading.value) return
  loading.value = true
  try {
    const actor = await ModelContract()
    const result = await actor.setUserPassword({ password: password.value })
    if (result && Object.prototype.hasOwnProperty.call(result, 'err')) {
      const errMsg = formatPasswordResultError(result.err, t) || t('pwd_7')
      ElMessage.warning(errMsg)
      return
    }
    const saved = password.value
    checkedPrincipal = userStore.userPrincipal
    show.value = false
    resetForm()
    finishSetup(saved)
    ElMessage.success(t('pwd_6'))
  } catch (error) {
    ElMessage.error(error?.message || t('pwd_7'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.pay-password {
  width: 90vw;
  max-width: 400px;
  padding: 28px 22px 22px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 18px 40px rgba(15, 40, 90, 0.12);
}

.pay-password__title {
  font-size: 18px;
  font-weight: 800;
  color: #101828;
  text-align: center;
}

.pay-password__desc {
  margin: 12px 0 20px;
  font-size: 13px;
  line-height: 1.65;
  color: #667085;
  text-align: center;
}

.pay-password__label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #101828;
}

.pay-password__input {
  width: 100%;
  height: 46px;
  margin-bottom: 16px;
  padding: 0 14px;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  outline: none;
  font-size: 15px;
  color: #101828;
  box-sizing: border-box;
  background: #ffffff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    border-color: #3659df;
    box-shadow: 0 0 0 3px rgba(54, 89, 223, 0.12);
  }

  &::placeholder {
    color: #98a2b3;
  }
}

.pay-password__actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.pay-password__cancel,
.pay-password__submit {
  flex: 1;
  height: 48px;
  border: none;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.pay-password__cancel {
  background: #f2f4f7;
  color: #344054;
}

.pay-password__submit {
  background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
  color: #ffffff;
  box-shadow: 0 10px 22px rgba(54, 89, 223, 0.28);

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
}

:deep(.van-popup) {
  background: transparent;
}
</style>
