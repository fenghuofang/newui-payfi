
<template>
  <div class="h-[100vh] overflow-auto bg-#FFF">
    <VNavBack
      v-if="isMobile"
      :title="gettokenInfo.tokenInfo.name"
    />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[20px] mx-auto pb-[30px] pt-70px">
      <div
        v-if="!isMobile"
        class="flex items-center mb-5"
      >
        <el-page-header
          @back="router.back()"
          :title="_t18('trade_34')"
        ></el-page-header>
      </div>
 
      <div class="ceragb bg-white p-[16px] rounded-[12px] h-[279px] ">
        <div class="flex items-center justify-between text-14px font-bold c-#111827">
          <span>{{ _t18('coinIssuance_15') }} </span>
        </div>
        <div class="mt-24px flex">
          <div class="flex-1 flex  items-center  h-[84px] rounded-[24px] bg-#F6F8FE">
            <img src="@/assets/imgs/launching1.png" class="w-[48px] h-[48px]" alt="">
            <div class="flex flex-col  ml-8px">
              <span class="text-24px font-bold text-#111111">{{ getSixDecimalPlaces(Number(icrc1_total)) }}</span>
              <span class="text-12px c-#9CA4AB mt-4px">{{ _t18('coinIssuance_61') }}</span>
            </div>
          </div>
          <div class="flex-1 flex  items-center  h-[84px] rounded-[24px] bg-#F6F8FE ml-[15px]">
            <img src="@/assets/imgs/launching2.png" class="w-[48px] h-[48px]" alt="">
            <div class="flex flex-col  ml-8px">
              <span class="text-24px font-bold text-#111111">{{ getSixDecimalPlaces(Number(gettokenInfo.holderCount)) }}</span>
              <span class="text-12px c-#9CA4AB mt-4px">{{ _t18('coinIssuance_62') }}</span>
            </div>
          </div>
        </div>
        <div class="mt-24px flex">
          <div class="flex-1 flex  items-center  h-[84px] rounded-[24px] bg-#F6F8FE">
            <img src="@/assets/imgs/launching3.png" class="w-[48px] h-[48px]" alt="">
            <div class="flex flex-col  ml-8px">
              <span class="text-24px font-bold text-#111111">{{ getSixDecimalPlaces(Number(gettokenInfo.marketcap)) }}</span>
              <span class="text-12px c-#9CA4AB mt-4px">{{ _t18('coinIssuance_63') }}</span>
            </div>
          </div>
          <div class="flex-1 flex  items-center  h-[84px] rounded-[24px] bg-#F6F8FE ml-[15px]">
            <img src="@/assets/imgs/launching4.png" class="w-[48px] h-[48px]" alt="">
            <div class="flex flex-col  ml-8px">
              <span class="text-24px font-bold text-#111111">{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</span>
              <span class="text-12px c-#9CA4AB mt-4px">{{ _t18('coinIssuance_58') }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class=" bg-white p-[16px] rounded-[12px] h-[279px] ceragb mt-24px">
        <div class="flex items-center justify-between text-14px font-bold c-#111827">
          <span>{{ _t18('coinIssuance_64') }}</span>
        </div>
        <div
          v-for="v in TradeHistory"
          :key="v"
          class="mt-[20px]"
        >
          <span class="text-12px c-#60646E">{{ formatStringWithPlaceholder(v.trader.toString()) }}</span>
          <p class="flex justify-between text-14px c-#111827 font-bold">
            <span>{{ _t18('coinIssuance_65') }} {{ satoshiToBTC(Number(v.btcAmount)) }} BTC</span>
            <span class="c-[#1AF834]">{{ _t18('coinIssuance_66') }} {{ satoshiToBTC(Number(v.tokenAmount)) }} {{ gettokenInfo.tokenInfo.name }}</span>
          </p>
        </div>
      </div>
      <div class=" bg-white p-[16px] rounded-[12px] h-[134px] ceragb mt-24px">
        <div class="flex items-center justify-between">
          <span class="text-14px font-bold c-#111827">{{ _t18('coinIssuance_59') }}</span>
        </div>
        <p class="mt-24px text-12px c-#60646E">{{ _t18('coinIssuance_60') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import VNavBack from '@/components/VNavBack/index.vue'
import VMenu from '@/components/VMenu/index.vue'
import { useScreen } from '@/hooks/useScreen.js'
import { useRouter, useRoute } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { formatStringWithPlaceholder, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces } = useWeb3()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
// 获取并解析对象
const myObject = route.query.id || {}
const icrc1_total = route.query.icrc1_total || 0
const gettokenInfo = ref({
  price: 0,
  tokenInfo: {
    name: '',
    collateral: '',
    marketcap: '',
  },
})
const TradeHistory = ref([])
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
const getDetails = async () => {
  let ModelContractActor = await ModelContract()
  // const principal = Principal.fromText(useAddressCounter.userPrincipal);
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  //获取公平发射参与记录
  let obj = {
    tokenCid: canisterId,
    offset: [0],
    limit: [3],
  }
  let getTradeHistory = await ModelContractActor.getTokenTradeHistory(obj)
  TradeHistory.value = getTradeHistory.items

  gettokenInfo.value = Result[0]
  if (Result) {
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

.card-bg1 {
  background: url('@/assets/imgs/card-bg1.png') 0 0 / 100% 100% no-repeat;
}

.card-bg2 {
  background: url('@/assets/imgs/card-bg2.png') 0 0 / 100% 100% no-repeat;
}

.card-bg3 {
  background: url('@/assets/imgs/card-bg3.png') 0 0 / 100% 100% no-repeat;
}

.card-bg4 {
  background: url('@/assets/imgs/card-bg4.png') 0 0 / 100% 100% no-repeat;
}
.ceragb{
  box-shadow: 0px 4px 20px -6px rgba(0,0,0,0.06), 0px 0px 0px 1px rgba(0,0,0,0.03);
}
</style>
