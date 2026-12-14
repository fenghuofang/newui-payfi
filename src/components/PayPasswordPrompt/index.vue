<template>
  <van-popup
    v-model:show="show"
    round
    :z-index="4000"
    :close-on-click-overlay="false"
    :closeable="false"
  >
    <div class="pay-password">
      <div class="pay-password__title">{{ t('pwd_10') }}</div>
      <p class="pay-password__desc">{{ t('pwd_12') }}</p>
      <label class="pay-password__label">{{ t('pwd_9') }}</label>
      <input
        v-model="password"
        class="pay-password__input"
        type="password"
        autocomplete="off"
        :placeholder="t('pwd_4')"
        @keyup.enter="confirm"
      />
      <div class="pay-password__actions">
        <button class="pay-password__cancel" type="button" @click="cancel">{{ t('pwd_11') }}</button>
        <button class="pay-password__submit" type="button" @click="confirm">{{ t('pwd_13') }}</button>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Principal } from '@dfinity/principal'
import useWeb3 from '@/hooks/useWeb3.js'
import { useAddressCounterStore } from '@/stores/user.js'
import { isValidPayPassword, registerPayPasswordPrompt, requestPayPasswordSetup } from '@/utils/payPassword.js'

const { t } = useI18n()
const { ModelContract } = useWeb3()
const userStore = useAddressCounterStore()
const show = ref(false)
const password = ref('')
let resolver = null

const settle = (value) => {
  const done = resolver
  resolver = null
  show.value = false
  password.value = ''
  done?.(value)
}

const needsSetup = async () => {
  const principal = userStore.userPrincipal
  if (!principal) return false
  try {
    const actor = await ModelContract()
    const hasPassword = await actor.hasUserPassword(Principal.fromText(principal))
    return hasPassword !== true
  } catch {
    return false
  }
}

const open = async () => {
  if (await needsSetup()) {
    return requestPayPasswordSetup()
  }
  if (resolver) settle(null)
  return new Promise((resolve) => {
    resolver = resolve
    password.value = ''
    show.value = true
  })
}

const cancel = () => settle(null)

const confirm = () => {
  if (!isValidPayPassword(password.value)) {
    ElMessage.warning(t('pwd_4'))
    return
  }
  settle(password.value)
}

onMounted(() => registerPayPasswordPrompt(open))
onBeforeUnmount(() => registerPayPasswordPrompt(null))
</script>

<style scoped lang="scss">
.pay-password {
  width: 90vw;
  max-width: 400px;
  padding: 28px 24px 24px;
  background: #ffffff;
  border-radius: 24px;
}

.pay-password__title {
  font-size: 18px;
  font-weight: 700;
  color: #111111;
  text-align: center;
}

.pay-password__desc {
  margin: 12px 0 20px;
  font-size: 14px;
  line-height: 22px;
  color: #666666;
  text-align: center;
}

.pay-password__label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  color: #374151;
}

.pay-password__input {
  width: 100%;
  height: 46px;
  margin-bottom: 20px;
  padding: 0 14px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  outline: none;
  font-size: 16px;
  color: #111111;
  box-sizing: border-box;

  &:focus {
    border-color: #7d41ff;
  }
}

.pay-password__actions {
  display: flex;
  gap: 12px;
}

.pay-password__cancel,
.pay-password__submit {
  flex: 1;
  height: 46px;
  border: none;
  border-radius: 24px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.pay-password__cancel {
  background: #f3f4f6;
  color: #374151;
}

.pay-password__submit {
  background: #7d41ff;
  color: #ffffff;
}
</style>
