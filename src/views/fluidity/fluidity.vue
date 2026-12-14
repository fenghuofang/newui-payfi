<template>
  <div class="min-h-[100vh] overflow-auto bg-[#FFF] loading-overlay-wrapper">
    <!-- <LoadingOverlay :visible="loading" label="Loading" caption="Liquidity" /> -->
    <VNavBar v-if="isMobile" />
    <VMenu v-else />
    <div class="w-[92%] md:w-[75%] md:max-w-[1200px] mt-[20px] mx-auto pb-[20px] md:pb-0">
      <div class="flex rounded-[16px] bg-[#F8FAFC] p-[4px] hesdbg">
        <div class="h-[44px] lh-[46px] flex-1 text-#8E9BAE text-center cursor-pointer rounded-[16px]"
          :class="{ 'btn-bgcs': curIdx === 0 }" @click="curIdx = 0">
          {{ _t18('fluidity_1') }}
        </div>
        <div class="h-[44px] lh-[46px] flex-1 text-#8E9BAE text-center cursor-pointer rounded-[16px]"
          :class="{ 'btn-bgcs': curIdx === 1 }" @click="curIdx = 1">
          {{ _t18('fluidity_2') }}
        </div>
      </div>
      <div v-if="curIdx === 0" class="card rounded-[24px]  py-[20px] mt-[24px]">
        <div class="h-[120px] card-time pt-[15px] pl-[16px] ">
          <div class="rounded-[16px]  flex items-center justify-between">
            <div class="w-[60%] ">
              <div class="w-[40px] h-[40px] ">
                <img src="@/assets/imgs/BTC.png" class="w-[40px] h-[40px] rounded-full" alt="" />
              </div>
              <div class="flex items-center text-16px mt-8px">
                <span class="font-bold">BTC</span>
              </div>
              <!-- <div class="flex items-center text-14px text-[#8B8B8B] mt-4px">
                {{ _t18('fluidity_13') }} : $49980.00 
                需要获取当前BT余额
                <span class="text-14px text-[#8B8B8B]">
                  {{ FROMATNUMBER(balanceBTC) }} BTC
                </span>
              </div> -->
            </div>
            <div class="w-[250px] flex">
              <el-input class="w-[160px] text-#FFFFFF flex-1" type="number" inputmode="decimal" pattern="[0-9]*" v-model="toInput" @input="inputCick2" @keydown="handleKeyDown" :placeholder="_t18('trade_42')" />
              <span class="ml-2 px-3 py-1 pt-[6px] rounded text-sm" style="color: #F7931A; text-shadow: 0px 0px 10px #F7931A;" @click="setToMax">{{ _t18('trade_16') }}</span>
            </div>
          </div>
        </div>
        <div class="flex justify-center mt-[-20px]">
          <img src="@/assets/imgs/Button@3x.png" class="w-[64px] h-[64px] cursor-pointer" alt="" />
        </div>
        <div class="h-[120px] card-time2 pt-[15px] pl-[16px] mt-[-20px]">
          <div class="rounded-[16px]  flex items-center justify-between">
            <div class="w-[60%] ">
              <div class="w-[40px] h-[40px] ">
                <img v-if="iconUrl == ''"  src="@/assets/imgs/mytx.png" class="w-[40px] h-[40px] rounded-full" alt="" />
                <img v-else :src="iconUrl" class="w-[40px] h-[40px] rounded-full" alt="" />
              </div>
              <div class="flex items-center text-16px mt-8px text-#121212">
                <div class="c-black mr-1 w-[100%] c-pointer p-10px" @click="show = true" >
                  {{ valueSelect=='' ? _t18('fluidity_3') : valueSelect }} <van-icon name="arrow-down" />
                  <!-- <el-select v-model="valueSelect" :placeholder="_t18('fluidity_3')" @change="changeSelect">
                    <el-option v-for="item in options" :key="item.tokenInfo.name" :label="item.tokenInfo.name"
                      :value="item.tokenInfo.name" />
                  </el-select> -->
                </div>
              </div>

            </div>
            <div class="w-[40%] fromInputCick">
              <el-input
                v-if="(valueSelect === 'BK2' || valueSelect === 'BK2') ? isShowInput : true"
                v-model="fromInput"
                type="number"
                inputmode="decimal"
                pattern="[0-9]*"
                @input="inputCick"
                @keydown="handleKeyDown"
                class="text-#121212"
                :placeholder="_t18('trade_42')"
              />
            </div>
          </div>
        </div>
        <!-- <div class="flex relative mt-5">
          <div class="w-full h-[1px] bg-[#D0DCFF] absolute left-0 right-0 top-[3px]"></div>
          <div class="flex w-full justify-between">
            <div class="flex flex-col items-start" @click="scheduleCick2(0)">
              <div class="w-[6px] h-[6px] bg-white rotate-45" :class="{ 'btn-bg': canischedulesterId2 >= 0 }"></div>
              <span class="text-sm mt-3">0%</span>
            </div>
            <div class="flex flex-col items-center" @click="scheduleCick2(25)">
              <div class="w-[6px] h-[6px] bg-white rotate-45" :class="{ 'btn-bg': canischedulesterId2 >= 25 }"></div>
              <span class="text-sm mt-3">25%</span>
            </div>
            <div class="flex flex-col items-center" @click="scheduleCick2(50)">
              <div class="w-[6px] h-[6px] bg-white rotate-45" :class="{ 'btn-bg': canischedulesterId2 >= 50 }"></div>
              <span class="text-sm mt-3">50%</span>
            </div>
            <div class="flex flex-col items-center" @click="scheduleCick2(70)">
              <div class="w-[6px] h-[6px] bg-white rotate-45" :class="{ 'btn-bg': canischedulesterId2 >= 70 }"></div>
              <span class="text-sm mt-3">75%</span>
            </div>
            <div class="flex flex-col items-end" @click="scheduleCick2(100)">
              <div class="w-[6px] h-[6px] bg-white rotate-45" :class="{ 'btn-bg': canischedulesterId2 >= 100 }"></div>
              <span class="text-sm mt-3">100%</span>
            </div>
          </div>
        </div> -->
        <div class=" mt-[16px] mb-[10px] ml-[10px] flex items-center justify-end  text-14px text-[#8B8B8B]">
                {{ _t18('fluidity_13') }} : 
                <!-- 需要获取当前BT余额 -->
                <span class="text-14px text-[#8B8B8B]">
                  {{ FROMATNUMBER(balanceBTC) }} BTC
                </span>
              </div>
        <div
          class="flex items-center justify-between text-xs bg-#F5F5F5 h-[46px] rounded-tl-[18px] rounded-tr-[18px] px-16px">
          <span class="text-#8B8B8B text-12px">{{ _t18('fluidity_4') }}</span>
          <span class="text-#121212 text-16px">1:1</span>
        </div>
        <div
          class="flex items-center justify-between text-xs mt-[2px] bg-#F5F5F5 h-[46px] rounded-bl-[18px] rounded-br-[18px] px-16px">
          <span class="text-#8B8B8B text-12px">{{ _t18('fluidity_5') }}</span>
          <div class="flex items-center">
            <img src="@/assets/imgs/BTC.png" class="w-[20px] h-[20px] cursor-pointer" alt="" />
            <span class="ml-2 text-#121212 text-16px">{{ toInput  }}</span>
          </div>
        </div>
      </div>
      <div v-if="curIdx === 1" class="card rounded-[24px] py-[20px] mt-[24px]">
        <div class="h-[120px] bg-[#000] rounded-[15px] card-time pt-[15px] pl-[16px] mt-[-20px]">
          <div class="rounded-[16px]  flex items-center justify-between">
            <div class="w-[40%] ">
              <div class="w-[40px] h-[40px] ">
                <img v-if="iconUrl2 == ''" src="@/assets/imgs/mytx.png" class="w-[40px] h-[40px] rounded-full" alt="" />
                <img v-else :src="iconUrl2" class="w-[40px] h-[40px] rounded-full" alt="" />
              </div>
              <div class="flex items-center text-16px mt-8px text-#FFF curIdx1Cick">
                <div class="c-#FFF mr-1 w-[100%] c-pointer p-10px flex items-center" @click="show2 = true" >
                  {{ valueSelect2 == '' ? _t18('fluidity_3') : valueSelect2 }} <van-icon name="arrow-down" />
                  <!-- <el-select v-model="valueSelect2" :placeholder="_t18('fluidity_3')" @change="changeSelect2">
                <el-option v-for="item in options2" :key="item.tokenInfoExtended.tokenInfo.name"
                  :label="item.tokenInfoExtended.tokenInfo.name + ':LP'"
                  :value="item.tokenInfoExtended.tokenInfo.name" />
              </el-select> -->
                </div>
              </div>

            </div>
            <div class="w-[250px]" style="display: flex; flex-direction: column; align-items: center;">
              <div class="w-full flex">
                <el-input v-model="fromInput3" type="number" inputmode="decimal" pattern="[0-9]*" @input="handleRemoveLiquidityInput" @blur="handleRemoveLiquidityBlur" @keydown="handleKeyDown" class="text-#FFF flex-1" :placeholder="_t18('trade_42')" />
                <span class="ml-2 px-3 py-1 pt-[6px] rounded text-sm" style="color: #F7931A; text-shadow: 0px 0px 10px #F7931A;" @click="setFromInput3Max">{{ _t18('trade_16') }}</span>
              </div>
              <div class="mt-[15px]">{{ formatLP(lpTokens || 0) }} LP</div>
            </div>
          </div>
        </div>
        <!-- <div class="bg-[#ECF1FF] rounded-[16px] h-[56px] px-[10px] flex items-center mt-4">
          <el-input v-model="fromInput3" @input="inputCick3" class="h-full" :placeholder="_t18('trade_42')" />
          <div class="flex items-center w-[100%]">
            <div class="c-black mr-1 w-[100%]">
              <el-select v-model="valueSelect2" :placeholder="_t18('fluidity_3')" @change="changeSelect2">
                <el-option v-for="item in options2" :key="item.tokenInfoExtended.tokenInfo.name"
                  :label="item.tokenInfoExtended.tokenInfo.name + ':LP'"
                  :value="item.tokenInfoExtended.tokenInfo.name" />
              </el-select>
            </div>
          </div>
        </div> -->
        <div
          class="flex items-center justify-between text-xs mt-[16px] bg-#F5F5F5 h-[46px] rounded-tl-[18px] rounded-tr-[18px] px-16px">
          <span class="text-#8B8B8B text-12px">{{ _t18('fluidity_7') }}</span>
          <span class="text-#121212 text-16px">{{ takeover.btcOut ? satoshiToBTC(Number(takeover.btcOut)) : 0 }}
            BTC</span>
        </div>
        <!-- <div
          class="flex items-center justify-between text-xs mt-[2px] bg-#F5F5F5 h-[46px]  rounded-br-[18px] px-16px">
          <span class="text-#8B8B8B text-12px">拥有的LP</span>
          <div class="flex items-center">
            <span class="ml-2 text-#121212 text-16px">{{ lpTokensNumber }}</span>
          </div>
        </div> -->
        <div
          class="flex items-center justify-between text-xs mt-[2px] bg-#F5F5F5 h-[46px] rounded-bl-[18px] rounded-br-[18px] px-16px">
          <span class="text-#8B8B8B text-12px">{{ _t18('fluidity_8') }}{{ valueSelect2 }}</span>
          <div class="flex items-center">
            <img src="@/assets/imgs/BTC.png" class="w-[20px] h-[20px] cursor-pointer" alt="" />
            <span class="ml-2 text-#121212 text-16px">{{ takeover.tokensOut ? satoshiToBTC(Number(takeover.tokensOut)) :
              0 }} {{ valueSelect2 }}</span>
          </div>
        </div>
        <!-- <div class="flex justify-between text-sm mt-[40px]">
          <span>{{ _t18('fluidity_7') }}BTC</span>
          <span>{{ takeover.btcOut ? satoshiToBTC(Number(takeover.btcOut)) : 0 }} BTC</span>
        </div>
        <div class="flex justify-between text-sm mt-[10px]">
          <span>{{ _t18('fluidity_8') }}{{ valueSelect2 }}</span>
          <span>{{ takeover.tokensOut ? satoshiToBTC(Number(takeover.tokensOut)) : 0 }} {{ valueSelect2 }}</span>
        </div> -->
        <!-- <div class="flex justify-between text-sm mt-[10px]">
          <span>滑点</span>
          <span>1%</span>
        </div> -->
      </div>
      <div v-if="curIdx === 1"
        class="h-[46px] mt-[24px] text-center lh-[46px] text-[16px] btn-bg rounded-[16px]"
        :class="{ 'cursor-pointer': !loading, 'opacity-60': loading }"
        @click="removeLiquidity" style="font-weight: 600">
        {{ loading ? _t18('trade_loading') : _t18('fluidity_8') }}
      </div>
      <div v-if="curIdx === 0"
        class="h-[46px] mt-[24px] text-center lh-[46px] text-[16px] btn-bg rounded-[16px]"
        :class="{ 'cursor-pointer': !isAddLiquidityBusy, 'opacity-60': isAddLiquidityBusy }"
        @click="handleAddLiquidityClick" style="font-weight: 600">
        {{ isAddLiquidityBusy ? _t18('trade_loading') : _t18('home_32') }}
      </div>
    </div>
    <!-- 添加流动性币种选择弹窗 -->
    <van-popup
      v-model:show="show"
      :style="{ height: '65%' }"
      position="bottom"
      class="token-popup"
      round
    >
      <div class="token-popup__header">
        <button class="token-popup__action token-popup__action--cancel" @click="handlePopupCancel">
          {{ _t18('header_8') }}
        </button>
        <div class="token-popup__search">
          <input
            v-model="popupSearch"
            type="text"
            class="token-popup__search-input"
            :placeholder="_t18('header_11')"
          />
        </div>
        <button
          class="token-popup__action token-popup__action--confirm"
          @click="handlePopupConfirm"
        >
          {{ _t18('fluidity_8') }}
        </button>
      </div>
      <div class="token-popup__body">
        <div
          v-for="item in filteredOptions"
          :key="item.tokenInfo.name"
          class="token-popup__item"
          :class="{ active: popupSelected && popupSelected.tokenInfo.name === item.tokenInfo.name }"
          @click="handleTokenSelect(item)"
        >

          <div class="flex items-center w-120px">
            <img
              :src="Array.isArray(item.tokenInfo.iconUrl) ? item.tokenInfo.iconUrl[0] : item.tokenInfo.iconUrl"
              class="token-popup__avatar mr-10px"
              alt=""
            />
            <div class="token-popup__info">
              <span class="token-popup__name">{{ item.tokenInfo.name }}</span>
            </div>
          </div>
        </div>
        <div v-if="filteredOptions.length === 0" class="token-popup__empty">
          {{ _t18('fluidity_12') }}
        </div>
      </div>
    </van-popup>
    <!-- 减少流动性币种选择弹窗 -->
    <van-popup
      v-model:show="show2"
      :style="{ height: '65%' }"
      position="bottom"
      class="token-popup"
      round
    >
      <div class="token-popup__header">
        <button class="token-popup__action token-popup__action--cancel" @click="handlePopupCancel2">
          {{ _t18('header_8') }}
        </button>
        <div class="token-popup__search">
          <input
            v-model="popupSearch2"
            type="text"
            class="token-popup__search-input"
            :placeholder="_t18('header_11')"
          />
        </div>
        <button class="token-popup__action token-popup__action--confirm" @click="handlePopupConfirm2">
          {{ _t18('fluidity_8') }}
        </button>
      </div>
     
      <div class="token-popup__body">
        <div
          v-for="item in filteredOptions2"
          :key="item.tokenInfoExtended?.tokenInfo?.name || Math.random()"
          class="token-popup__item"
          :class="{ active: popupSelected2 && popupSelected2.tokenInfoExtended?.tokenInfo?.name === item.tokenInfoExtended?.tokenInfo?.name }"
          @click="handleTokenSelect2(item)"
        >
          <div class="flex items-center justify-between w-full">
            <div class="flex items-center">
              <img
                :src="Array.isArray(item.tokenInfoExtended?.tokenInfo?.iconUrl) ? item.tokenInfoExtended.tokenInfo.iconUrl[0] : (item.tokenInfoExtended?.tokenInfo?.iconUrl || '')"
                class="token-popup__avatar mr-10px"
                alt=""
              />
              <div class="token-popup__info">
                <span class="token-popup__name">{{ item.tokenInfoExtended?.tokenInfo?.name || '' }}</span>
              </div>
            </div>
            <div class="token-popup__lp-amount">
              {{ formatLP(Number(item.lpTokens || 0)) }} LP
            </div>
          </div>
        </div>
        <div v-if="filteredOptions2.length === 0" class="token-popup__empty">
          {{ _t18('fluidity_12') }}
        </div>
      </div>
    </van-popup>
    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import VMenu from '@/components/VMenu/index.vue'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import useWeb3 from '@/hooks/useWeb3.js'
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract, getSixDecimalPlaces, TokenIDR } = useWeb3()
import { getTemp } from '@/utils/index'
import { Principal } from '@dfinity/principal'
import { ElMessage } from 'element-plus'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
import { useAddressCounterStore } from '@/stores/user.js'
const useAddressCounter = useAddressCounterStore()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
const { t, locale } = useI18n()
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'
const router = useRouter()

const loading = ref(false)
const addLiquidityPending = ref(false)
const addLiquiditySubmitting = ref(false)
const addLiquidityCooldown = ref(false)
const ADD_LIQUIDITY_DEBOUNCE_MS = 300
const ADD_LIQUIDITY_THROTTLE_MS = 2000
const REMOVE_LIQUIDITY_DEBOUNCE_MS = 600
let addLiquidityDebounceTimer = null
let addLiquidityCooldownTimer = null
let removeLiquidityPreviewTimer = null
let removeLiquidityPreviewRequestId = 0
const { isMobile } = useScreen()
const show = ref(false)//币种选择弹窗
const show2 = ref(false)//币种选择弹窗
const curIdx = ref(0)
const ISAmmPoolInfo = ref(true)
const fromInput = ref('0')
const toInput = ref('')
const valueSelect = ref('')
const valueSelect2 = ref('')
const canisterId = ref('')
const canisterId2 = ref('')
const popupSearch2 = ref('')
const fromInput3 = ref("")
const takeover = ref({})

const value = ref('')
const balanceAddres = ref('')
const BTCbalanceAddres = ref('')
const lpTokens = ref(0)
const lpTokensNumber = ref('0')


//进度条
const canischedulesterId = ref('0')
const canischedulesterId2 = ref('0')
const canischedulesterId3 = ref('0')
const isAddLiquidityBusy = computed(() => {
  return (
    loading.value ||
    addLiquidityPending.value ||
    addLiquiditySubmitting.value ||
    addLiquidityCooldown.value
  )
})

const scheduleCick = (item) => {
  canischedulesterId.value = item
  fromInput.value = (balanceAddres.value * (item / 100)).toFixed(2)
}
const scheduleCick2 = (item) => {
  canischedulesterId2.value = item
  toInput.value = (BTCbalanceAddres.value * (item / 100)).toFixed(2)
}
const scheduleCick3 = (item) => {
  canischedulesterId3.value = item
  if (valueSelect2.value == '')
    return ElMessage({
      message: _t18('fluidity_9', { t }),
      type: 'success',
    })
  previewRemoveLiquidity()
  fromInput3.value = parseInt(lpTokens.value * (item / 100))
}
const startAddLiquidityCooldown = () => {
  addLiquidityCooldown.value = true
  if (addLiquidityCooldownTimer) {
    clearTimeout(addLiquidityCooldownTimer)
  }
  addLiquidityCooldownTimer = setTimeout(() => {
    addLiquidityCooldown.value = false
    addLiquidityCooldownTimer = null
  }, ADD_LIQUIDITY_THROTTLE_MS)
}

const handleAddLiquidityClick = () => {
  if (isAddLiquidityBusy.value) return

  addLiquidityPending.value = true
  if (addLiquidityDebounceTimer) {
    clearTimeout(addLiquidityDebounceTimer)
  }

  addLiquidityDebounceTimer = setTimeout(async () => {
    addLiquidityPending.value = false
    addLiquidityDebounceTimer = null
    await addLiquidity()
  }, ADD_LIQUIDITY_DEBOUNCE_MS)
}

//加入流动性确定
const addLiquidity = async () => {
  // 判断输入的 BTC 数量不能大于 BTC 余额
  if (Number(toInput.value) > Number(balanceBTC.value)) {
    return ElMessage({
      message: _t18('fluidity_14', { t }),
      type: 'warning',
    })
  }
  // 验证最小输入为0.001 BTC（仅限于BK2代币）
  if (valueSelect.value === 'BK2' && Number(toInput.value) < 0.001) {
    return ElMessage({
      message: _t18('fluidity_15'),
      type: 'warning',
    })
  }
  if (!fromInput.value) {
    return ElMessage({
      message: _t18('trade_42', { t }),
      type: 'warning',
    })
  }

  if (addLiquiditySubmitting.value || addLiquidityCooldown.value) return

  const password = await requestPayPassword()
  if (!password) return

  addLiquiditySubmitting.value = true
  startAddLiquidityCooldown()
  loading.value = true

  try {
    let ModelContractActor = await ModelContract()
    let obj = {
      tokenCid: canisterId.value,
      password,
      minLpTokens: 0,
      maxTokenAmount: ISAmmPoolInfo.value == false ? btcToSatoshi(fromInput.value) : btcToSatoshi(fromInput.value * 2), //最大滑点
      btcAmount: btcToSatoshi(toInput.value),
    }
    let getAmmPoolInfo = await ModelContractActor.addLiquidity(obj)
    if (getAmmPoolInfo.ok) {
      return ElMessage({
        message: _t18('fluidity_10', { t }),
        type: 'success',
      })
    } else {
      return ElMessage({
        message: formatPasswordResultError(getAmmPoolInfo.err, t) || t('pwd_17'),
        type: 'warning',
      })
    }
  } catch (error) {
    return ElMessage({
      message: error?.message || _t18('bk_40', { t }),
      type: 'warning',
    })
  } finally {
    loading.value = false
    addLiquiditySubmitting.value = false
  }
}

onUnmounted(() => {
  if (addLiquidityDebounceTimer) {
    clearTimeout(addLiquidityDebounceTimer)
  }
  if (addLiquidityCooldownTimer) {
    clearTimeout(addLiquidityCooldownTimer)
  }
  if (removeLiquidityPreviewTimer) {
    clearTimeout(removeLiquidityPreviewTimer)
  }
})

// 格式化LP代币数量
const formatLP = (value) => {
  if (!value || value === 0) return '0'
  const num = Number(value)
  if (num >= 10000) {
    return `${(num / 10000).toFixed(0)}W`
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`
  } else {
    return num.toFixed(0)
  }
}

// 解析LP数量，处理不同的数据结构
const parseLP = (value) => {
  
  if (!value) {
    return 0
  }
  
  // 处理带有 _arr 属性的对象（如：{ _arr: [8, 4, 2, 8, 0, 0, 0, 0] }）
  if (value._arr && Array.isArray(value._arr)) {
    
    try {
      const joined = value._arr.join('')
      
      const num = Number(joined)
      
      return num
    } catch (e) {
      return 0
    }
  }
  
  // 处理格式化后的字符串，如 "8428W"
  const match = value.toString().match(/^(\d+(\.\d+)?)\s*(W|K)$/)
  if (match) {
    const num = Number(match[1])
    const unit = match[3]
    
    if (unit === 'W') {
      const result = num * 10000
      return result
    } else if (unit === 'K') {
      const result = num * 1000
      return result
    }
  }
  
  // 尝试直接转换
  const directNum = Number(value)
  
  const result = directNum || 0
  return result
}

//获取子账户BTC余额
const balanceBTC = ref('0')

const getcontractActor = async () => {
  let getBTCCharge = await BTCCharge()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
  if (ckbtcbalance.ok) {
    balanceBTC.value = satoshiToBTC(Number(ckbtcbalance.ok))
  }
}


//减少流动性确定
const removeLiquidity = async (item) => {
  // 检查是否正在处理，防止重复点击
  if (loading.value) {
    return
  }

  const password = await requestPayPassword()
  if (!password) return

  loading.value = true
  
  try {
    let ModelContractActor = await ModelContract()
    let obj = {
      tokenCid: canisterId2.value,
      password,
      lpTokens: parseInt(fromInput3.value),
      minBtcOut: 0, //最大滑点
      minTokensOut: 0,
    }
    let getAmmPoolInfo = await ModelContractActor.removeLiquidity(obj)

    if (getAmmPoolInfo.ok) {
      return ElMessage({
        message: _t18('fluidity_11', { t }),
        type: 'success',
      })
    } else {
      return ElMessage({
        message: formatPasswordResultError(getAmmPoolInfo.err, t) || t('pwd_17'),
        type: 'warning',
      })
    }
  } catch (error) {
    return ElMessage({
      message: error?.message || _t18('bk_40', { t }),
      type: 'warning',
    })
  } finally {
    loading.value = false
  }
}

const inputCick = async (item) => {
  // 验证输入是否为数字
  fromInput.value = fromInput.value.replace(/[^0-9.]/g, '');
  // 确保只有一个小数点
  const parts = fromInput.value.split('.');
  if (parts.length > 2) {
    fromInput.value = parts[0] + '.' + parts.slice(1).join('');
  }
  canischedulesterId.value = ((fromInput.value / balanceAddres.value) * 100).toFixed(2);
}
const inputCick2 = async (item) => {
  // 验证输入是否为数字
  toInput.value = toInput.value.replace(/[^0-9.]/g, '');
  // 确保只有一个小数点
  const parts = toInput.value.split('.');
  if (parts.length > 2) {
    toInput.value = parts[0] + '.' + parts.slice(1).join('');
  }
  if (toInput.value <= 0 && toInput.value == '') return
  
  // 验证最小输入为0.001 BTC（仅限于BK2代币）
  const inputValue = Number(toInput.value);
  if (valueSelect.value === 'BK2' && inputValue > 0 && inputValue < 0.001) {
    toInput.value = '0.001';
    ElMessage({
      message: _t18('fluidity_15'),
      type: 'warning',
    });
  }
  
  // if (valueSelect.value == 'BK2' || valueSelect.value == 'BK2') {
  //   if(isShowInput.value){
  //     return 
  //   }
  // }
  
  canischedulesterId2.value = ((toInput.value / BTCbalanceAddres.value) * 100).toFixed(2);
  if (ISAmmPoolInfo.value) {
    //已经有流动性
    if (canisterId.value) {
      if (toInput.value > 0 && toInput.value != '') {
        let ModelContractActor = await ModelContract();
        let Result = await ModelContractActor.previewAddLiquidity({ tokenCid: canisterId.value, tokenAmount: [], btcAmount: [btcToSatoshi(Number(toInput.value))] });
        fromInput.value = Number(satoshiToBTC(Number(Result.ok.tokensRequired)))
      }
    }
  }
}
const resetRemoveLiquidityPreview = () => {
  removeLiquidityPreviewRequestId += 1
  takeover.value = {}
  canischedulesterId3.value = '0'
}

const sanitizeRemoveLiquidityInput = () => {
  // 验证输入是否为数字
  fromInput3.value = fromInput3.value.replace(/[^0-9.]/g, '');
  // 确保只有一个小数点
  const parts = fromInput3.value.split('.');
  if (parts.length > 2) {
    fromInput3.value = parts[0] + '.' + parts.slice(1).join('');
  }
}

const scheduleRemoveLiquidityPreview = () => {
  if (removeLiquidityPreviewTimer) {
    clearTimeout(removeLiquidityPreviewTimer)
  }
  removeLiquidityPreviewTimer = setTimeout(() => {
    removeLiquidityPreviewTimer = null
    previewRemoveLiquidity()
  }, REMOVE_LIQUIDITY_DEBOUNCE_MS)
}

const inputCick3 = () => {
  sanitizeRemoveLiquidityInput()
  if (!fromInput3.value || Number(fromInput3.value) <= 0) {
    resetRemoveLiquidityPreview()
    return
  }
  canischedulesterId3.value = lpTokens.value
    ? ((fromInput3.value / lpTokens.value) * 100).toFixed(2)
    : '0'
  if (!valueSelect2.value) {
    return
  }
  scheduleRemoveLiquidityPreview()
}

const handleRemoveLiquidityInput = () => {
  inputCick3()
}

const handleRemoveLiquidityBlur = async () => {
  sanitizeRemoveLiquidityInput()
  if (removeLiquidityPreviewTimer) {
    clearTimeout(removeLiquidityPreviewTimer)
    removeLiquidityPreviewTimer = null
  }
  if (!fromInput3.value || Number(fromInput3.value) <= 0) {
    resetRemoveLiquidityPreview()
    return
  }
  canischedulesterId3.value = lpTokens.value
    ? ((fromInput3.value / lpTokens.value) * 100).toFixed(2)
    : '0'
  await previewRemoveLiquidity()
}

const setToMax = () => {
  toInput.value = balanceBTC.value
}

const setFromInput3Max = () => {
  fromInput3.value = lpTokens.value
  inputCick3()
}

// 处理键盘事件，阻止非法字符输入
const handleKeyDown = (e) => {
  const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', 'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
  
  // 阻止e、E、+、-等非法字符
  if (!allowedKeys.includes(e.key) && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
  }
  
  // 防止多个小数点
  if (e.key === '.' && e.target.value.includes('.')) {
    e.preventDefault();
  }
  
  // 防止以小数点开头
  if (e.key === '.' && e.target.value === '') {
    e.preventDefault();
  }
}
const iconUrl = ref('')
const changeSelect = async (e) => {
  // 查询 ID 是否存在
  const findElementById = options.value.find((item) => item.tokenInfo.name === valueSelect.value)
  iconUrl.value = findElementById.tokenInfo.iconUrl
  canisterId.value = findElementById.tokenInfo.canisterId
  loading.value = true
  getUserTokenBalance()
  let ModelContractActor = await ModelContract()
  let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId.value)
  if (Number(getAmmPoolInfo[0].totalLPTokens) == 0) {
    ISAmmPoolInfo.value = false
  } else {
    ISAmmPoolInfo.value = true
  }
  loading.value = false
}
const iconUrl2 = ref('')
const changeSelect2 = async (e) => {
  // 查询 ID 是否存在
  const findElementById = options2.value.find((item) => item.tokenInfoExtended?.tokenInfo?.name === valueSelect2.value)
  if (!findElementById || !findElementById.tokenInfoExtended?.tokenInfo) {
    return ElMessage({
      message: _t18('fluidity_9', { t }),
      type: 'warning',
    })
  }
  iconUrl2.value = findElementById.tokenInfoExtended.tokenInfo.iconUrl
  canisterId2.value = findElementById.tokenInfoExtended.tokenInfo.canisterId
  
  // 只有当 findElementById.lpTokens 存在且不为 0 时才更新 lpTokens.value
  // 这样可以保留 handlePopupConfirm2 中设置的正确值
  if (findElementById.lpTokens) {
    const lpValue = Number(findElementById.lpTokens || 0)
    if (lpValue > 0) {
      lpTokens.value = lpValue
    }
  }
}
//是否显示显示输入框
const isShowInput = ref(true)
//判断BK2和BK2是不是第一次添加流动
const changeSelectBK2BK2 = async (e) => {
  // 查询 ID 是否存在
  const findElementById = options.value.find((item) => item.tokenInfo.name === valueSelect.value)
  iconUrl.value = findElementById.tokenInfo.iconUrl
  canisterId.value = findElementById.tokenInfo.canisterId
  loading.value = true
  getUserTokenBalance()
  let ModelContractActor = await ModelContract()
  let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId.value)
  if (Number(getAmmPoolInfo[0].tokenReserve) == 0 && Number(getAmmPoolInfo[0].btcReserve) == 0) {
    isShowInput.value = true 
  } else {
    isShowInput.value = false
  }

  loading.value = false
}

//添加BK2的流动性的时候判断他的上级是不是已经绑定了，如果没有绑定就跳转到绑定上级邀请人 
const parentIsBound = ref(false)
const checkParentIsBound = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getInviteby()
  if (Result) {
    parentIsBound.value = true
  } else {
    parentIsBound.value = false
  }
}

const requiresParentBind = (tokenName) => tokenName === 'BK2' || tokenName === 'BK2'



//预览接受的BTC和代币
const previewRemoveLiquidity = async () => {
  const currentValue = Number(fromInput3.value)
  if (!currentValue || currentValue <= 0) {
    resetRemoveLiquidityPreview()
    return
  }
  if (valueSelect2.value == '') {
    return ElMessage({
      message: _t18('fluidity_9', { t }),
      type: 'warning',
    })
  }

  const requestId = ++removeLiquidityPreviewRequestId
  let ModelContractActor = await ModelContract();
  // 计算输入的代币数是不是过小
  let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId2.value);
  if (requestId !== removeLiquidityPreviewRequestId) return

  if((currentValue/Number(getAmmPoolInfo[0].totalLPTokens))*Number(getAmmPoolInfo[0].btcReserve)<1000){
    let minLpTokens = 1000/Number(getAmmPoolInfo[0].btcReserve)*Number(getAmmPoolInfo[0].totalLPTokens)
    resetRemoveLiquidityPreview()
    return ElMessage({
      message: `输入的最小LP数量不能小于${minLpTokens}`,
      type: 'warning',
    })
  }
  // getAmmPoolInfo
  let Result = await ModelContractActor.previewRemoveLiquidity({ lpTokens: parseInt(currentValue), tokenCid: canisterId2.value })
  if (requestId !== removeLiquidityPreviewRequestId) return
  if (Result.ok) {
    takeover.value = Result.ok
  }
}
const options = ref([])
const options2 = ref([])
const popupSearch = ref('')
const popupSelected = ref(null)
const popupSelected2 = ref(null)
const filteredOptions = computed(() => {
  const keyword = popupSearch.value.trim().toLowerCase()
  if (!keyword) return options.value
  return options.value.filter((item) => {
    const name = item.tokenInfo.name?.toLowerCase() || ''
    const symbol = item.tokenInfo.symbol?.toLowerCase() || ''
    return name.includes(keyword) || symbol.includes(keyword)
  })
})
const filteredOptions2 = computed(() => {
  const keyword = popupSearch2.value.trim().toLowerCase()
  if (!keyword) return options2.value || []
  return (options2.value || []).filter((item) => {
    if (!item.tokenInfoExtended?.tokenInfo) return false
    const name = item.tokenInfoExtended.tokenInfo.name?.toLowerCase() || ''
    const symbol = item.tokenInfoExtended.tokenInfo.symbol?.toLowerCase() || ''
    return name.includes(keyword) || symbol.includes(keyword)
  })
})
//获取添加币种下拉
const getTradingTokenList = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTradingTokenList()
  options.value = Result
  loading.value = false
}
//获取持有代币列表
const getUserLiquidityPositions = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let Result = await ModelContractActor.getUserLiquidityPositions({ user: principal, offset: [0], limit: [100] })
  options2.value = Result.ok.items
  loading.value = false
}
//获取代币余额和BTC余额
const getUserTokenBalance = async () => {
  let ModelContractActor = await ModelContract()
  let getBTCCharge = await BTCCharge()

  let Result = await ModelContractActor.getUserTokenBalance({ tokenCid: canisterId.value, user: [] })
  const principal = Principal.fromText(useAddressCounter.userPrincipal)
  let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])
  balanceAddres.value = satoshiToBTC(Number(Result))
  BTCbalanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok))
}
onMounted(() => {
  getTradingTokenList()
  getUserLiquidityPositions()
  getcontractActor()
  checkParentIsBound()
})

const handlePopupCancel = () => {
  show.value = false
  popupSearch.value = ''
  popupSelected.value = null
}

const handlePopupCancel2 = () => {
  show2.value = false
  popupSearch2.value = ''
  popupSelected2.value = null
}
const handleTokenSelect = (item) => {
  popupSelected.value = item
}
const handleTokenSelect2 = (item) => {
  popupSelected2.value = item
}
const handlePopupConfirm2 = async () => {
  
  if (popupSelected2.value) {
    // 直接从 popupSelected2.value 获取 LP 数量
    let lpTokensValue = 0
    
    // 首先尝试从 popupSelected2.value 直接获取
    if (popupSelected2.value.lpTokens) {
      
      lpTokensValue = parseLP(popupSelected2.value.lpTokens)
    } 
    // 然后尝试从 tokenInfoExtended 获取
    else if (popupSelected2.value.tokenInfoExtended?.lpTokens) {
      lpTokensValue = parseLP(popupSelected2.value.tokenInfoExtended.lpTokens)
    }
    
    // 强制设置 lpTokens.value
    lpTokens.value = lpTokensValue
    
    // 继续原来的逻辑，但不调用 changeSelect2()，避免覆盖 lpTokens.value
    if (popupSelected2.value.tokenInfoExtended?.tokenInfo?.name) {
      valueSelect2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.name
      
      // 只更新 iconUrl2 和 canisterId2，不更新 lpTokens
      if (popupSelected2.value.tokenInfoExtended?.tokenInfo) {
        iconUrl2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.iconUrl
        canisterId2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.canisterId
      }
    }
  }
  
  show2.value = false
  
  // 延迟一秒后再次检查 lpTokens.value
  setTimeout(() => {
  }, 1000)
}

const handlePopupConfirm = async () => {
  if (popupSelected.value) {
    const selectedTokenName = popupSelected.value.tokenInfo.name
    if (requiresParentBind(selectedTokenName)) {
      if (!parentIsBound.value) {
        show.value = false
        popupSearch.value = ''
        popupSelected.value = null
        ElMessage({
          message: '请先绑定上级邀请人',
          type: 'warning',
        })
        router.push({
          path: '/my',
          query: {
            bindParent: '1',
          },
        })
        return
      }
    }
    valueSelect.value = selectedTokenName
    await changeSelect()
    if(selectedTokenName == 'BK2' || selectedTokenName == 'BK2'){
      await changeSelectBK2BK2()
    }
  }
  show.value = false
}
</script>

<style scoped lang="scss">
.hesdbg {
      background-image: url(/src/assets/imgs/bg2a.png);
    background-size: 100% 100%;
}


/* 针对 Element Plus 输入框的 placeholder 进行优化 */
:deep(.el-input__inner::placeholder) {
  font-size: 12px; /* 适当减小字号 */
  overflow: visible;
}
/* 或者如果 input 宽度太小，强制不换行并显示省略号 */
:deep(.el-input__inner) {
  padding-right: 0px; /* 减少内边距 */
}

:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
}

:deep(.el-select__placeholder) {
  color: #121212 !important;
  font-weight: bold;
  font-size: 16px;
}

:deep(.el-input__inner) {
  color: #FFFFFF !important;
  text-align: center;
  font-weight: bold;
}

:deep(.el-select__wrapper) {
  background: transparent !important;
  color: #121212 !important;
  box-shadow: none;
}

:deep(.el-icon) {
  font-size: 16px;
  color: #121212 !important;
}

.fromInputCick {
  :deep(.el-input__inner) {
    color: #121212 !important;
    text-align: center;
    font-size: 16px;
    font-weight: bold;
  }
}

.curIdx1Cick {
  :deep(.el-select__wrapper) {
    background: transparent !important;
    color: #FFF !important;
    box-shadow: none;
  }
  :deep(.el-select__placeholder) {
    color: #FFF !important;
    font-weight: bold;
    font-size: 16px;
  }
  :deep(.el-icon) {
    font-size: 16px;
    color: #FFF !important;
  }
}

.token-popup {
  padding: 24px 0;
}

.token-popup__header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 20px 16px;
}

.token-popup__action {
  border: none;
  background: transparent;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.token-popup__action--cancel {
  color: #94a3b8;
}

.token-popup__action--confirm {
  color: #1c60fd;
}

.token-popup__search {
  flex: 1;
  background: #f3f4f6;
  border-radius: 999px;
  padding: 6px 14px;
}

.token-popup__search-input {
  width: 100%;
  height: 30px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #0f172a;
  outline: none;
}

.token-popup__body {
  max-height: calc(100% - 70px);
  overflow-y: auto;
  padding: 0 20px 16px;
}

.token-popup__item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.token-popup__item:hover,
.token-popup__item.active {
  background: #f1f5ff;
}

.token-popup__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

.token-popup__info {
  margin-left: 12px;
  display: flex;
  flex-direction: column;
}

.token-popup__name {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
}

.token-popup__symbol {
  font-size: 12px;
  color: #94a3b8;
}

.token-popup__lp-amount {
  font-size: 14px;
  color: #0f172a;
  font-weight: 400;
}

.token-popup__empty {
  text-align: center;
  color: #94a3b8;
  margin-top: 60px;
}

.btn-bgcs {
  background-color: #fff;
  color: #7D41FF !important;
  font-weight: 600;
}
</style>