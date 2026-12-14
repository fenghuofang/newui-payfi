<template>
  <van-popup
    v-model:show="show"
    closeable
    round
    :close-on-click-overlay="false"
  >
    <div class="dialog-bg flex flex-col w-[335px] md:w-[400px] pt-[40px] pb-[20px]">
      <div class="text-18px c-#000000 font-bold text-center">{{ _t18('my_51') }}</div>
      <div class="flex flex-col m-[24px]">
        <p class="text-14px c-#666666 text-center lh-[22px]">{{ _t18('my_52', { url: registerUrl }) }}</p>
        <div class="text-16px fw-bold h-[48px] mt-[24px] text-center lh-[48px] rounded-[24px] bg-[#7D41FF] text-white cursor-pointer"
          @click="goToRegister">
          {{ _t18('my_53') }}
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref } from 'vue'
import { _t18 } from '@/utils/public.js'

const registerUrl = 'https://bkbtc.btcfirwa.fun'

const show = ref(false)

const open = () => {
  show.value = true
}

const close = () => {
  show.value = false
}

const goToRegister = () => {
  window.open(registerUrl, '_blank')
  close()
}

defineExpose({ open, close })
</script>
