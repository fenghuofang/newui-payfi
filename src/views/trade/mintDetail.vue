<template>
  <div class="overflow-auto  loading-overlay-wrapper ">
    <LoadingOverlay :visible="loading" :label="_t18('trade_49')" :caption="_t18('trade_50')" />
    <VNavBack v-if="isMobile" :title="_t18('trade_7')" />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[100px] mx-auto pb-[30px]">
      <div v-if="!isMobile" class="flex items-center mb-5">
        <el-page-header @back="router.back()" :title="_t18('trade_34')"></el-page-header>
      </div>
      <div class="flex justify-center">
        <van-circle v-model:current-rate="currentRate" :rate="getSixDecimalPlaces(gettokenInfo.fundingPercent)"
          layer-color="#C8E3FD" text-color="#04CEE9" :speed="100" size="187px"
          :text="getSixDecimalPlaces(gettokenInfo.fundingPercent)" />
      </div>
      <div class="bgshow h-152px p-16px mt-31px">
        <p class="text-[#111827] text-14px fw-600">{{ _t18('trade_48') }}</p>
        <div class="flex items-center justify-between mt-16px">
          <div class="flex items-center  bg-#F6F8FE px-8px py-16px rounded-16px w-148px">
            <img src="@/assets/imgs/launching1.png" alt="" class="w-48px h-48px">
            <div class="flex flex-col ml-7px">
              <p class="text-[14px] fw-bold text-[#111111]">{{ TokenBalance }}</p>
              <p class="text-10px c-#9CA4AB mt-2"> {{ _t18('trade_11') }}</p>
            </div>
          </div>
          <div class="flex items-center  bg-#F6F8FE px-8px py-16px rounded-16px w-148px">
            <img src="@/assets/imgs/launching2.png" alt="" class="w-48px h-48px">
            <div class="flex flex-col ml-7px">
              <p class="text-[14px] fw-bold text-[#111111]">{{ gettokenInfo.holderCount }}</p>
              <p class="text-10px c-#9CA4AB mt-2"> {{ _t18('trade_12') }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="h-199px bgshow rounded-12px mt-16px p-16px">
        <p class="text-[#111827] text-14px fw-600">{{ _t18('trade_14') }}</p>
        <div
          class=" rounded-[24px] w-full px-[16px] h-[56px] flex items-center mt-16px border border-solid border-#0354EA ">
          <el-input v-model="MINTValue" :placeholder="_t18('trade_15')" />
          <span class="c-[#0B50EA] cursor-pointer whitespace-nowrap" @click="MINTValue = BTCBalance">{{ _t18('trade_16')
            }}</span>
        </div>
        <div class="mt-19px flex c-#60646E items-center justify-between text-12px">
          <span>{{ _t18('trade_17') }}：</span>
          <span class="c-[#111827] text-14px fw-bold">{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</span>
        </div>
        <div class="mt-2 flex c-#60646E items-center justify-between text-12px">
          <span>{{ _t18('trade_18') }}：</span>
          <span class="c-[#111827] text-14px fw-bold">1%</span>
        </div>
      </div>
      <div class="h-[48px] mt-[30px] text-center text-16px fw-bold lh-[48px]  rounded-[24px] bg-#7D41FF cursor-pointer"
        @click="BTCMint">
        {{ _t18('trade_19') }}
      </div>
    </div>
  </div>
</template>

<script setup>
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { ref, onMounted, provide } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
import { getTemp, getTempHourMinuteSechond } from '@/utils/index'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, BTCCharge, ModelContract, getSixDecimalPlaces } = useWeb3()
import { useAddressCounterStore } from '@/stores/user.js'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
const router = useRouter()
const route = useRoute()
const useAddressCounter = useAddressCounterStore()
// 获取并解析对象
const myObject = route.query.id || ''
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)

const { isMobile } = useScreen()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const loading = ref(false)
const MINTValue = ref('')
const TokenBalance = ref(0)
const BTCBalance = ref(0)

const gettokenInfo = ref({
  price: 0,
  fundingPercent: 0,
  tokenInfo: {
    name: '',
    collateral: '',
    marketcap: '',
  },
})
//mint

const BTCMint = async () => {
  const password = await requestPayPassword()
  if (!password) return
  loading.value = true
  try {
    let ModelContractActor = await ModelContract()
    let Result = await ModelContractActor.buyToken({ tokenCid: canisterId, password, btcAmount: btcToSatoshi(MINTValue.value) })
    if (Result.ok) {
      return ElMessage({
        message: _t18('trade_20', { t }),
        type: 'success',
      })
    }
    return ElMessage({
      message: formatPasswordResultError(Result.err, t) || t('pwd_17'),
      type: 'warning',
    })
  } catch (error) {
    ElMessage({
      message: formatPasswordResultError(error?.message, t) || error?.message || '买入失败，请重试',
      type: 'warning',
    })
  } finally {
    loading.value = false
  }
}
//获取代币信息
const getDetails = async () => {
  loading.value = true
  let getBTCCharge = await BTCCharge()
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  let Result2 = await ModelContractActor.getUserTokenBalance({ tokenCid: canisterId, user: [] })
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
  BTCBalance.value = satoshiToBTC(Number(ckbtcbalance.ok))
  gettokenInfo.value = Result[0]
  TokenBalance.value = getSixDecimalPlaces(satoshiToBTC(Number(Result2)))

  if (Result) {
    loading.value = false
  } else {
    ElMessage({
      message: Result.err,
      type: 'warning',
    })
  }
}

onMounted(() => {
  getDetails()
})
</script>

<style scoped lang="scss">
:deep(.el-divider--vertical) {
  display: none;
}

:deep(.van-progress__portion) {
  background: linear-gradient(180deg, #4f84ff 0%, #3c42ff 100%), #c07308;
}

:deep(.van-progress__pivot) {
  width: 16px;
  height: 16px;
  background: #ffffff;
  border-radius: 16px;
  border: 2px solid #445eff;
  min-width: inherit;
}

:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
  padding: 0;

  .el-input__inner {
    color: #000;
  }
}

.card-bg2 {
  background: url('@/assets/imgs/card-bg2.png') 0 0 / 100% 100% no-repeat;
}

.card-bg1 {
  background: url('@/assets/imgs/card-bg1.png') 0 0 / 100% 100% no-repeat;
}

.bgshow {
  background: #FFFFFF;
  box-shadow: 0px 4px 20px -6px rgba(0, 0, 0, 0.06), 0px 0px 0px 1px rgba(0, 0, 0, 0.03);
  border-radius: 12px;
}
</style>
