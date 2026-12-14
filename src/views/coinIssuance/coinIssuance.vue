<template>
  <div class="h-[100vh] overflow-hidden bg-#FFF flex flex-col">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[8px] md:mt-[20px] mx-auto pb-[16px] md:pb-0 flex-grow flex flex-col">
      <div class="flex rounded-[12px] bg-[#F8FAFC] py-[4px] px-[4px] tab">
        <div
          class="h-[32px] md:h-[40px] lh-[32px] md:lh-[40px] flex-1 text-[14px] md:text-16px c-#8E9BAE text-center cursor-pointer rounded-[12px]"
          :class="{ 'btn-bgcs': curIdx === 0 }"
          @click="curIdx = 0"
        >
          {{ _t18('coinIssuance_1') }}
        </div>
        <div
          class="h-[32px] md:h-[40px] lh-[32px] md:lh-[40px] flex-1 text-[14px] md:text-16px c-#8E9BAE text-center cursor-pointer rounded-[12px]"
          :class="{ 'btn-bgcs': curIdx === 1 }"
          @click="curIdx = 1"
        >
          {{ _t18('my_18') }}
        </div>
      </div>
      <template v-if="curIdx === 0">
        <div class="mt-[10px] md:mt-[12px] flex-grow flex flex-col">
          <div
            :class="[isMobile ? 'flex-grow px-[20px] py-[20px]' : 'h-[233px] px-[28px] py-[28px]', 'c-white flex flex-col', isMobile ? 'card-bg9' : 'card-bg5']"
          >
            <span :class="isMobile ? 'text-[20px]' : 'text-24px'"> {{ _t18('coinIssuance_3') }}</span>
            <div :class="isMobile ? 'mt-[12px]' : 'mt-15px'">
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_4') }}</span>
              </div>
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_5') }}</span>
              </div>
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_6') }}</span>
              </div>
            </div>
            <div
              class="h-[36px] md:h-[40px] px-[12px] lh-[36px] md:lh-[40px] rounded-[40px] bg-[#5491F7] c-white text-sm md:text-sm w-fit cursor-pointer mt-8px md:mt-8px"
              @click="router.push('/createCoin')"
            >
              {{ _t18('coinIssuance_7') }}
            </div>
          </div>
          <div
            :class="[isMobile ? 'flex-grow px-[20px] py-[20px] mt-[12px] md:mt-[10px]' : 'h-[233px] px-[28px] py-[28px] mt-[16px]', 'c-white flex flex-col', isMobile ? 'card-bg10' : 'card-bg6']"
          >
            <span :class="isMobile ? 'text-[20px]' : 'text-24px'"> {{ _t18('coinIssuance_8') }}</span>
            <div :class="isMobile ? 'mt-[12px]' : 'mt-15px'">
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_9') }}</span>
              </div>
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_10') }}</span>
              </div>
              <div class="flex items-center mb-4px">
                <img
                  src="@/assets/imgs/dh.png"
                  alt=""
                  class="w-[14px] h-[14px]"
                />
                <span class="ml-[6px] text-sm">{{ _t18('coinIssuance_11') }}</span>
              </div>
            </div>
            <div
              class="h-[36px] md:h-[40px] px-[12px] lh-[36px] md:lh-[40px] rounded-[40px] bg-[#5491F7] c-white text-sm md:text-sm w-fit cursor-pointer mt-8px md:mt-8px"
              @click="router.push('/createLaunch')"
            >
              {{ _t18('coinIssuance_12') }}
            </div>
          </div>
        </div>
        <div :class="isMobile ? 'mt-[12px] flex-grow' : 'mt-[16px]'" class="flex items-center">
          <div :class="isMobile ? 'h-[80px]' : 'h-[84px]'" class="flex-1 flex flex-col items-center justify-center rounded-[24px] card-bg3">
            <span :class="isMobile ? 'text-[18px]' : 'text-[22px]'" class="fw-bold">{{ TokenCount || 0 }} </span>
            <span class="text-sm md:text-sm">{{ _t18('coinIssuance_13') }}</span>
          </div>
          <div :class="isMobile ? 'h-[80px] ml-[10px]' : 'h-[84px] ml-[15px]'" class="flex-1 flex flex-col items-center justify-center rounded-[24px] card-bg2">
            <span :class="isMobile ? 'text-[18px]' : 'text-[22px]'" class="fw-bold">{{ MarketCap }} </span>
            <span class="text-sm md:text-sm">{{ _t18('coinIssuance_14') }} BTC</span>
          </div>
        </div>
      </template>
      <div v-if="curIdx === 1" class="mt-[12px] md:mt-[16px]">
        <template v-if="FairLaunch.length > 0">
          <div
            v-for="(item, index) in FairLaunch"
            :key="index"
            :class="[isMobile ? 'h-[180px] p-[12px]' : 'h-[216px] p-[16px]', 'rounded-[12px] bg-[#FFFFFF] shadow-[0px_4px_20px_-6px_rgba(0,0,0,0.06),_0px_0px_0px_1px_rgba(0,0,0,0.03)]']"
          >
            <div
              :class="[isMobile ? 'h-[150px]' : 'h-[186px]', 'c-#111827 flex flex-col justify-between']"
            >
              <div class="flex justify-between">
                <span :class="isMobile ? 'text-base' : 'text-lg'" class="fw-600">{{ item.tokenInfo.name }}</span>
                <span class="text-xs c-#597EF7">{{ _t18('coinIssuance_8') }}</span>
              </div>
              <div :class="isMobile ? 'gap-x-[10px]' : 'gap-x-[20px]'" class="flex">
                <div :class="isMobile ? 'h-[60px]' : 'h-[80px]'" class="bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#284DDF]">
                  <img src="@/assets/imgs/Frame21472235.png" :class="isMobile ? 'w-[36px] h-[36px] ml-6px' : 'w-[48px] h-[48px] ml-8px'" alt="">
                  <div class="flex flex-col justify-center items-center" :class="isMobile ? 'ml-6px' : 'ml-8px'">
                    <span :class="isMobile ? 'text-[12px]' : 'text-[14px]'" class="text-#111111 fw-600">{{ getSixDecimalPlaces(item.fundingPercent) }}%</span>
                    <span class="text-10px c-#9CA4AB mt-5px">{{ _t18('coinIssuance_15') }}</span>
                  </div>
                </div>
                <div :class="isMobile ? 'h-[60px]' : 'h-[80px]'" class="bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#284DDF]">
                  <img src="@/assets/imgs/Frame2147223553.png" :class="isMobile ? 'w-[36px] h-[36px] ml-6px' : 'w-[48px] h-[48px] ml-8px'" alt="">
                  <div class="flex flex-col justify-center items-center" :class="isMobile ? 'ml-6px' : 'ml-8px'">
                    <span :class="isMobile ? 'text-[12px]' : 'text-[14px]'" class="text-#111111 fw-600">{{ getSixDecimalPlaces(Number(item.icrc1_total)) }}</span>
                    <span class="text-10px c-#9CA4AB mt-5px">{{ _t18('coinIssuance_16') }}</span>
                  </div>
                </div>
              </div>
              <div
                :class="[isMobile ? 'h-[40px] mt-[12px]' : 'h-[48px] mt-[20px]', 'text-center lh-[40px] md:lh-[48px] btn-bg rounded-[24px] btn-bg cursor-pointer text-#FFFFFF fw-600']"
                @click="getDetails(item)"
              >
                {{ _t18('coinIssuance_17') }}
              </div>
            </div>
          </div>
        </template>
        <div
          v-else
          class="empty-record-card"
        >
          <div class="empty-record-icon">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M34 18V10a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v24a2 2 0 0 0 2 2h6" stroke="#A0AEC0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M18 30h20M18 22h20M18 14h8" stroke="#C7D2FE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <rect x="24" y="24" width="18" height="18" rx="4" stroke="#4F46E5" stroke-width="2.5"/>
              <path d="M30 33h6" stroke="#4F46E5" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          </div>
          <p class="empty-record-title">{{ _t18('coinIssuance_67') }}</p>
          <p class="empty-record-desc">{{ _t18('fluidity_12') }}</p>
        </div>
        <div
          v-for="(vtem, indexa) in TokenList"
          :key="indexa"
          :class="[isMobile ? 'h-[160px] mt-[10px] p-[12px]' : 'h-[216px] mt-[16px] p-[16px]', 'rounded-[12px] bg-[#FFFFFF] shadow-[0px_4px_20px_-6px_rgba(0,0,0,0.06),_0px_0px_0px_1px_rgba(0,0,0,0.03)]']"
        >
          <div
            :class="[isMobile ? 'h-[130px]' : 'h-[166px]', 'c-#111827 flex flex-col justify-between']"
          >
            <div class="flex justify-between">
              <span :class="isMobile ? 'text-lg' : 'text-24px'" class="fw-600">{{ vtem.tokenInfo.name }}</span>
              <span class="text-xs c-#597EF7">{{ _t18('coinIssuance_18') }}</span>
            </div>
            <div :class="isMobile ? 'gap-x-[10px]' : 'gap-x-[20px]'" class="flex">
              <div :class="isMobile ? 'h-[60px] pl-6px' : 'h-[80px] pl-8px'" class="bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#B633DE]">
                <img src="@/assets/imgs/Frame21472235.png" :class="isMobile ? 'w-[36px] h-[36px]' : 'w-[48px] h-[48px]'" alt="">
                <div class="flex flex-col justify-center items-center" :class="isMobile ? 'ml-6px' : 'ml-8px'">
                  <span :class="isMobile ? 'text-[12px]' : 'text-[14px]'" class="text-#111111 fw-600">{{ satoshiToBTC(Number(vtem.tokenInfo.max_supply)) }}</span>
                  <span class="text-10px c-#9CA4AB mt-5px">{{ _t18('coinIssuance_19') }}</span>
                </div>
              </div>
            </div>
          </div>
          <!-- <div class="h-[56px] mt-[20px] text-center lh-[56px] btn-bg rounded-[16px] btn-bg cursor-pointer"
            @click="router.push('/launchComplete')">
            查看详情
          </div> -->
        </div>
      </div>
    </div>
    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import { useRouter } from 'vue-router'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR } = useWeb3()
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const router = useRouter()
const { isMobile } = useScreen()

const TokenList = ref([])
const FairLaunch = ref([])
const curIdx = ref(0)
const TokenCount = ref(0)
const MarketCap = ref(0)
const getDetails = async (item) => {
  // 检查 canisterId 是否是 Principal 实例
  if (item.tokenInfo.canisterId instanceof Principal) {
  } else {
    item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfo.canisterId._arr) // 转换为 Principal
  }

  // 确保可以调用 toText()
  const canisterIdText = item.tokenInfo.canisterId.toText()
  if (item.fundingPercent == 100) {
    router.push({
      path: '/launchComplete', // 路由地址
      query: { id: canisterIdText, icrc1_total: item.icrc1_total }, // 查询参数
    })
  } else {
    router.push({
      path: '/launching', // 路由地址
      query: { id: canisterIdText, icrc1_total: item.icrc1_total }, // 查询参数
    })
  }
}
const getLsit = async () => {
  let ModelContractActor = await ModelContract()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let userLsit = await ModelContractActor.getUserCreatedTokenList({ user: principal })
  let getTotalTokenCount = await ModelContractActor.getTotalTokenCount()
  let getTotalMarketCap = await ModelContractActor.getTotalMarketCap()

  TokenCount.value = getTotalTokenCount
  
  MarketCap.value = satoshiToBTC(Number(getTotalMarketCap))
  if (userLsit) {
    TokenList.value = filterByMaxSupply(userLsit, true)
    FairLaunch.value = filterByMaxSupply(userLsit, false)
    for (let index = 0; index < FairLaunch.value.length; index++) {
      const canisterIdText = FairLaunch.value[index].tokenInfo.canisterId.toText()
      let TokenData = await TokenIDR(canisterIdText)
      let icrc1_total = await TokenData.icrc1_total_supply()
      FairLaunch.value[index].icrc1_total = satoshiToBTC(Number(icrc1_total))
    }
    //
  } else {
    ElMessage({
      message: userLsit.err,
      type: 'warning',
    })
  }
}
//传入false公平发射反之就是单笔
const filterByMaxSupply = (data, isEqual) => {
  return data.filter((item) => {
    // 确保 tokenInfo 和 tokenState 存在
    const collateral = Number(item.tokenInfo?.collateral)
    const tokenState = item.tokenInfo?.tokenState
    // 确保 tokenState 是对象，获取其第一个键
    const firstKey = tokenState && typeof tokenState === 'object' ? Object.keys(tokenState)[0] : null
    // 根据 isEqual 参数判断筛选条件
    return isEqual ? firstKey === 'Trading' && collateral === 0 : firstKey !== 'Trading' || collateral !== 0
  })
}
onMounted(() => {
  getLsit()
})
</script>
<style scoped lang="scss">
.tab {
  // background: rgba(255, 255, 255, 0.75); 
    border-radius: 18px;
    border: 1px solid rgba(129, 140, 248, 0.25);
    box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
}

.card-bg5 {
  background: url('@/assets/imgs/card-bg5.png') 0 0 / 100% 100% no-repeat;
}

.card-bg9 {
  background: url('@/assets/imgs/card-bg9.png') 0 0 / 100% 100% no-repeat;
}

.card-bg6 {
  background: url('@/assets/imgs/card-bg6.png') 0 0 / 100% 100% no-repeat;
}

.card-bg10 {
  background: url('@/assets/imgs/card-bg10.png') 0 0 / 100% 100% no-repeat;
}

.card-bg2 {
  background: url('@/assets/imgs/card-bg2.png') 0 0 / 100% 100% no-repeat;
}

.card-bg3 {
  background: url('@/assets/imgs/card-bg3.png') 0 0 / 100% 100% no-repeat;
}

.card-bg7 {
  background: url('@/assets/imgs/card-bg7.png') 0 0 / 100% 100% no-repeat;
}

.card-bg11 {
  background: url('@/assets/imgs/card-bg11.png') 0 0 / 100% 100% no-repeat;
}

.card-bg8 {
  background: url('@/assets/imgs/card-bg8.png') 0 0 / 100% 100% no-repeat;
}

.card-bg12 {
  background: url('@/assets/imgs/card-bg12.png') 0 0 / 100% 100% no-repeat;
}

.empty-record-card {
  min-height: 216px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px dashed #dbe3f3;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #475569;
}

.empty-record-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: #eef2ff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-record-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.empty-record-desc {
  font-size: 13px;
  color: #6b7280;
}
</style>
