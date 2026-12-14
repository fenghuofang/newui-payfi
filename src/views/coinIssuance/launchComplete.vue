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
      <div class=" p-[16px] rounded-[12px]  flex flex-col items-center">
        <span class="text-18px font-bold c-[#111111]">{{ _t18('coinIssuance_49') }} </span>
        <img
          src="@/assets/imgs/huojian.png"
          alt=""
          class="w-[188px] h-[188px] my-[16px]"
        />
        <span class="text-13px c-#60646E">{{ _t18('coinIssuance_50') }}</span>
        <div class="ceragb bg-white p-[16px] h-[113px] rounded-[12px] w-full p-[16px] flex flex-col   mt-[41px]">
          <span class="text-14px font-bold c-[#111827]">{{ _t18('coinIssuance_51') }}</span>
          <span class="c-#111827 bg-#F7F9FA px-24px py-10px rounded-[99px] mt-8px">{{ myObject }}</span>
        </div>
      </div>

      <div class="ceragb bg-white p-[16px] rounded-[12px] mt-[16px]">
        <div class="flex items-center justify-between ">
          <span class="text-14px font-bold c-[#111827]">{{ _t18('coinIssuance_52') }}</span>
        </div>
        <div class="flex justify-between mt-11px">
          <span class="text-12px c-[#111827]">{{ _t18('coinIssuance_53') }}</span>
          <span class="text-14px c-[#111827]">100%</span>
        </div>
        <p class="text-12px c-#111827 mt-14px bg-#F7F9FA px-12px py-10px rounded-[99px]">{{ satoshiToBTC(0.8 * Number(gettokenInfo.tokenInfo.max_supply)) }} {{ gettokenInfo.tokenInfo.name }}已分发给{{ Number(gettokenInfo.holderCount) }}位参与者</p>
        <van-divider :style="{ borderColor: '#F3F3F3' }" class="mt-24px" />
        <div class="mt-24px flex ">
          <div class="flex-1 flex items-center  h-[84px] rounded-[24px] bg-#F6F8FE pl-8px">
            <img src="@/assets/imgs/launching1.png" class="w-[48px] h-[48px]" alt="">
            <div class="ml-8px flex flex-col">
              <span class="text-14px font-bold c-[#111827]">{{ icrc1_total }}</span>
            <span class="text-12px c-#111827">{{ _t18('coinIssuance_54') }}</span>
            </div>
          </div>
          <div class="flex-1 flex items-center  h-[84px] rounded-[24px] ml-[15px] bg-#F6F8FE pl-8px">
            <img src="@/assets/imgs/launching2.png" class="w-[48px] h-[48px]" alt="">
            <div class="ml-8px flex flex-col">
              <span class="text-14px font-bold c-[#111827]">{{ Number(gettokenInfo.holderCount) }}</span>
            <span class="text-12px c-#111827">{{ _t18('coinIssuance_57') }}</span>
            </div>
          </div>
        </div>
        <div class="mt-19px flex">
          <div class="flex-1 flex items-center  h-[84px] rounded-[24px] bg-#F6F8FE pl-8px">
            <img src="@/assets/imgs/launching1.png" class="w-[48px] h-[48px]" alt="">
            <div class="ml-8px flex flex-col">
              <span class="text-14px font-bold c-[#111827]">{{ getSixDecimalPlaces(gettokenInfo.price) }} SATS</span>
            <span class="text-12px c-#111827">{{ _t18('coinIssuance_58') }}</span>
            </div>
          </div>
          <div class="flex-1 flex items-center  h-[84px] rounded-[24px] ml-[15px] bg-#F6F8FE pl-8px">
            <img src="@/assets/imgs/launching2.png" class="w-[48px] h-[48px]" alt="">
            <div class="ml-8px flex flex-col">
              <span class="text-14px font-bold c-[#111827]">{{ satoshiToBTC(Number(gettokenInfo.marketcap)) }}</span>
              <span class="text-12px c-#111827">{{ _t18('trade_3') }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ceragb bg-white p-[16px] rounded-[12px] mt-[16px]">
        <div class="flex items-center justify-between">
          <span class="text-14px font-bold c-[#111827]">{{ _t18('coinIssuance_59') }}</span>  
        </div>
        <p class="text-12px c-#777777 mt-25px">{{ _t18('coinIssuance_60') }}</p>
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
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
const { isMobile } = useScreen()
const router = useRouter()
const route = useRoute()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

// 获取并解析对象
const myObject = route.query.id || {}
// 将字符串还原为 Principal 对象
const canisterId = Principal.fromText(myObject)
const icrc1_total = route.query.icrc1_total || 0
const gettokenInfo = ref({
  price: 0,
  tokenInfo: {
    name: '',
    collateral: '',
    marketcap: '',
  },
})
const getDetails = async () => {
  let ModelContractActor = await ModelContract()
  // const principal = Principal.fromText(useAddressCounter.userPrincipal);
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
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
.text-lg {
  background: linear-gradient(90deg, #779fff 0%, #a9c0ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.ceragb{
  box-shadow: 0px 4px 20px -6px rgba(0,0,0,0.06), 0px 0px 0px 1px rgba(0,0,0,0.03);
}
</style>
