<template>
  <van-popup
    v-model:show="show"
    closeable
    round
    :close-on-click-overlay="false"
  >
    <div class="dialog-bg flex flex-col w-[335px] md:w-[500px] pt-[40px] pb-[20px] loading-overlay-wrapper bg-[#1a1a2e]">
      <LoadingOverlay :visible="loading" :label="_t18('my_39')" :caption="_t18('my_40')" />
      <div class="text-18px c-#FFFFFF font-bold text-center">{{ _t18('my_71') }}</div>
      <div class="flex flex-col m-[24px]">
        <div class="text-12px c-#9CA3AF">{{ _t18('my_45') }}</div>
        <div class="bg-[#2a2a3e] rounded-[16px] h-[54px] px-[16px] flex items-center mt-8px">
          <div class="flex items-center justify-between w-full">
            <span class="text-14px c-#FFFFFF truncate mr-2">{{ btcAddress }}</span>
            <el-icon @click="copyAddress(btcAddress)" class="cursor-pointer text-[#7D41FF]" size="18px">
              <CopyDocument />
            </el-icon>
          </div>
        </div>

        <div class="text-12px c-#9CA3AF mt-16px">{{ _t18('my_47') }}</div>
        <div class="bg-[#2a2a3e] rounded-[16px] h-[54px] px-[16px] flex items-center mt-8px">
          <div class="flex items-center justify-between w-full">
            <span class="text-14px c-#FFFFFF truncate mr-2">{{ icpAddress }}</span>
            <el-icon @click="copyAddress(icpAddress)" class="cursor-pointer text-[#7D41FF]" size="18px">
              <CopyDocument />
            </el-icon>
          </div>
        </div>

        <div class="flex items-center justify-between text-[14px] mt-32px">
          <span class="text-12px c-#9CA3AF">{{ _t18('my_49') }}</span>
          <span class="text-16px c-#FFFFFF font-bold">{{ _t18('trade_44') }}: {{ FROMATNUMBER(balance) }} BTC</span>
        </div>
        <div class="bg-[#2a2a3e] rounded-[16px] h-[64px] px-[16px] flex items-center mt-8px">
          <div class="flex items-center w-full">
            <input
              type="text"
              v-model="rechargeAmount"
              @input="handleAmountInput"
              :placeholder="_t18('my_50')"
              class="w-[80%] mr-auto text-[#FFFFFF] font-bold bg-transparent border-none outline-none"
            />
            <div class="text-[#FFFFFF] font-bold text-18px flex items-center">
              <span class="text-[#7D41FF] cursor-pointer text-16px underline decoration-2 underline-offset-4 mr-2" @click="fillMaxAmount">MAX</span>
              <span>BTC</span>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between mt-16px">
          <span class="text-12px c-#9CA3AF">{{ _t18('my_15') }}</span>
          <span class="text-16px c-#FFFFFF font-bold">0.0000001 BTC</span>
        </div>

        <div class="text-16px fw-bold h-[48px] mt-[24px] text-center lh-[48px] rounded-[24px] bg-[#7D41FF] text-white cursor-pointer"
          @click="confirmRecharge">
          {{ _t18('my_72') }}
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import useWeb3 from '@/hooks/useWeb3.js'
import { Principal } from '@dfinity/principal'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
const { toClipboard } = useClipboard()
const { t } = useI18n()
const { btcToSatoshi, ModelContract } = useWeb3()

const props = defineProps({
  btcAddress: { type: String, default: '' },
  icpAddress: { type: String, default: '' },
  balance: { type: String, default: '0' }
})

const emit = defineEmits(['success'])

const show = ref(false)
const loading = ref(false)
const rechargeAmount = ref('')

const open = () => {
  rechargeAmount.value = ''
  show.value = true
}

const close = () => {
  show.value = false
}

const copyAddress = async (address) => {
  if (!address) return
  try {
    await toClipboard(address)
    ElMessage.success(_t18('my_57', { t }))
  } catch (error) {
    ElMessage.warning(_t18('my_58', { t }))
  }
}

const fillMaxAmount = () => {
  rechargeAmount.value = props.balance
}

const handleAmountInput = () => {
  let value = rechargeAmount.value
  value = value.replace(/[^0-9.]/g, '')
  const parts = value.split('.')
  if (parts.length > 2) {
    value = parts[0] + '.' + parts.slice(1).join('')
  }
  rechargeAmount.value = value
}

const confirmRecharge = async () => {
  if (!rechargeAmount.value || parseFloat(rechargeAmount.value) <= 0) {
    ElMessage.warning(_t18('my_59', { t }))
    return
  }

  const inputAmount = parseFloat(rechargeAmount.value)
  const currentBalance = parseFloat(props.balance)
  if (inputAmount > currentBalance) {
    ElMessage.warning(_t18('my_23', { t }))
    return
  }

  const password = await requestPayPassword()
  if (!password) return

  try {
    loading.value = true
    let ModelContractActor = await ModelContract()
    const principal = Principal.fromText(props.icpAddress)
    let obj = {
      'to': principal,
      'tokenCid': [],
      'password': password,
      'isBtc': true,
      'amount': btcToSatoshi(rechargeAmount.value),
    }

    let Result = await ModelContractActor.internalTransfer(obj)
    loading.value = false
    if (Result.ok) {
      ElMessage.success(_t18('my_35', { t }))
      close()
      emit('success')
    } else {
      ElMessage({
        message: formatPasswordResultError(Result.err, t) || t('pwd_17'),
        type: 'warning',
      })
    }
  } catch (error) {
    loading.value = false
    ElMessage.error(_t18('my_60', { t }))
  }
}

defineExpose({ open, close })
</script>
