<template>
  <div class="lp-page loading-overlay-wrapper">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />

    <div class="lp-wrap">
      <div class="lp-tabs">
        <button type="button" :class="{ active: curIdx === 0 }" @click="curIdx = 0">
          {{ _t18('fluidity_1') }}
        </button>
        <button type="button" :class="{ active: curIdx === 1 }" @click="curIdx = 1">
          {{ _t18('fluidity_2') }}
        </button>
      </div>

      <template v-if="curIdx === 0">
        <div class="pool-row">
          <span>{{ _t18('fluidity_16') }}</span>
          <button type="button" class="pool-chip" @click="show = true">
            <img v-if="iconUrl" :src="Array.isArray(iconUrl) ? iconUrl[0] : iconUrl" alt="" />
            <img v-else src="@/assets/imgs/mytx.png" alt="" />
            <img src="@/assets/imgs/BTC.png" alt="" />
            <b>{{ valueSelect || _t18('fluidity_3') }} / BTC</b>
            <van-icon name="arrow-down" />
          </button>
        </div>

        <div class="input-stack">
          <div class="input-card">
            <div class="input-card__top">
              <em>{{ _t18('fluidity_17') }}</em>
              <div class="input-card__avail">
                <span>{{ _t18('fluidity_19') }} {{ balanceAddres || '0' }}</span>
                <button type="button" @click="scheduleCick(100)">{{ _t18('trade_16') }}</button>
              </div>
            </div>
            <div class="input-card__main">
              <el-input
                v-if="(valueSelect === 'BK2') ? isShowInput : true"
                v-model="fromInput"
                type="number"
                inputmode="decimal"
                pattern="[0-9]*"
                @input="inputCick"
                @keydown="handleKeyDown"
                placeholder="0.00"
              />
              <button type="button" class="token-pill" @click="show = true">
                <img v-if="iconUrl" :src="Array.isArray(iconUrl) ? iconUrl[0] : iconUrl" alt="" />
                <img v-else src="@/assets/imgs/mytx.png" alt="" />
                <span>{{ valueSelect || _t18('fluidity_3') }}</span>
                <van-icon name="arrow-down" />
              </button>
            </div>
          </div>

          <div class="plus-badge" aria-hidden="true">+</div>

          <div class="input-card">
            <div class="input-card__top">
              <em>{{ _t18('fluidity_18') }}</em>
              <div class="input-card__avail">
                <span>{{ _t18('fluidity_19') }} {{ balanceBTC || '0' }}</span>
                <button type="button" @click="setToMax">{{ _t18('trade_16') }}</button>
              </div>
            </div>
            <div class="input-card__main">
              <el-input
                v-model="toInput"
                type="number"
                inputmode="decimal"
                pattern="[0-9]*"
                @input="inputCick2"
                @keydown="handleKeyDown"
                placeholder="0.00"
              />
              <div class="token-pill token-pill--static">
                <img src="@/assets/imgs/BTC.png" alt="" />
                <span>BTC</span>
              </div>
            </div>
          </div>
        </div>

        <div class="pct-row">
          <button
            v-for="p in [25, 50, 75, 100]"
            :key="'add-' + p"
            type="button"
            :class="{ active: Number(canischedulesterId2) === p }"
            @click="scheduleCick2(p); inputCick2()"
          >
            {{ p }}%
          </button>
        </div>

        <div class="meta-list">
          <div class="meta-list__row">
            <span>{{ _t18('fluidity_5') }}</span>
            <strong>{{ toInput || '0' }} BTC</strong>
          </div>
          <div class="meta-list__row">
            <span>{{ _t18('fluidity_4') }}</span>
            <strong>1:1</strong>
          </div>
        </div>

        <div class="tip-box">
          <i>i</i>
          <p>{{ _t18('fluidity_25') }}</p>
        </div>

        <button
          type="button"
          class="cta-btn"
          :disabled="isAddLiquidityBusy"
          @click="handleAddLiquidityClick"
        >
          {{ isAddLiquidityBusy ? _t18('trade_loading') : _t18('fluidity_20') }}
        </button>
      </template>

      <template v-else>
        <div class="pool-row">
          <span>{{ _t18('fluidity_16') }}</span>
          <button type="button" class="pool-chip" @click="show2 = true">
            <img v-if="iconUrl2" :src="Array.isArray(iconUrl2) ? iconUrl2[0] : iconUrl2" alt="" />
            <img v-else src="@/assets/imgs/mytx.png" alt="" />
            <img src="@/assets/imgs/BTC.png" alt="" />
            <b>{{ valueSelect2 || _t18('fluidity_3') }} / BTC</b>
            <van-icon name="arrow-down" />
          </button>
        </div>

        <div class="share-card">
          <em>{{ _t18('fluidity_21') }}</em>
          <strong>{{ formatLP(lpTokens || 0) }}</strong>
        </div>

        <div class="input-card">
          <div class="input-card__top">
            <em>{{ _t18('fluidity_22') }}</em>
            <div class="input-card__avail">
              <span>{{ _t18('fluidity_19') }} {{ formatLP(lpTokens || 0) }}</span>
              <button type="button" @click="setFromInput3Max">{{ _t18('trade_16') }}</button>
            </div>
          </div>
          <div class="input-card__main">
            <el-input
              v-model="fromInput3"
              type="number"
              inputmode="decimal"
              pattern="[0-9]*"
              @input="handleRemoveLiquidityInput"
              @blur="handleRemoveLiquidityBlur"
              @keydown="handleKeyDown"
              placeholder="0.00"
            />
            <div class="token-pill token-pill--static">
              <img v-if="iconUrl2" :src="Array.isArray(iconUrl2) ? iconUrl2[0] : iconUrl2" alt="" />
              <img v-else src="@/assets/imgs/mytx.png" alt="" />
              <span>LP</span>
            </div>
          </div>
        </div>

        <div class="pct-row">
          <button
            v-for="p in [25, 50, 75, 100]"
            :key="'rm-' + p"
            type="button"
            :class="{ active: Number(canischedulesterId3) === p }"
            @click="scheduleCick3(p)"
          >
            {{ p }}%
          </button>
        </div>

        <div class="meta-list">
          <div class="meta-list__row">
            <span>{{ _t18('fluidity_24') }} {{ valueSelect2 || 'Token' }}</span>
            <strong>{{ takeover.tokensOut ? satoshiToBTC(Number(takeover.tokensOut)) : '0' }}</strong>
          </div>
          <div class="meta-list__row">
            <span>{{ _t18('fluidity_24') }} BTC</span>
            <strong>{{ takeover.btcOut ? satoshiToBTC(Number(takeover.btcOut)) : '0' }}</strong>
          </div>
        </div>

        <div class="tip-box">
          <i>i</i>
          <p>{{ _t18('fluidity_26') }}</p>
        </div>

        <button type="button" class="cta-btn" :disabled="loading" @click="removeLiquidity">
          {{ loading ? _t18('trade_loading') : _t18('fluidity_27') }}
        </button>
      </template>
    </div>

    <van-popup
      v-model:show="show"
      :style="isMobile ? { height: '65%' } : { width: '480px', maxWidth: '92vw', maxHeight: '80vh' }"
      :position="isMobile ? 'bottom' : 'center'"
      class="token-popup"
      round
    >
      <div class="token-popup__title">
        <span>{{ _t18('fluidity_23') }}</span>
        <button type="button" class="token-popup__close" @click="handlePopupCancel">×</button>
      </div>
      <div class="token-popup__body">
        <div
          v-for="item in filteredOptions"
          :key="item.tokenInfo.name"
          class="token-popup__item"
          :class="{ active: popupSelected && popupSelected.tokenInfo.name === item.tokenInfo.name }"
          @click="handleTokenSelect(item); handlePopupConfirm()"
        >
          <div class="token-popup__left">
            <img
              :src="Array.isArray(item.tokenInfo.iconUrl) ? item.tokenInfo.iconUrl[0] : item.tokenInfo.iconUrl"
              class="token-popup__avatar"
              alt=""
            />
            <div class="token-popup__info">
              <strong>{{ item.tokenInfo.symbol || item.tokenInfo.name }} / BTC</strong>
              <em>{{ item.tokenInfo.name }}</em>
            </div>
          </div>
          <van-icon
            v-if="popupSelected && popupSelected.tokenInfo.name === item.tokenInfo.name"
            name="success"
            color="#3659df"
          />
        </div>
        <div v-if="filteredOptions.length === 0" class="token-popup__empty">{{ _t18('fluidity_12') }}</div>
      </div>
    </van-popup>

    <van-popup
      v-model:show="show2"
      :style="isMobile ? { height: '65%' } : { width: '480px', maxWidth: '92vw', maxHeight: '80vh' }"
      :position="isMobile ? 'bottom' : 'center'"
      class="token-popup"
      round
    >
      <div class="token-popup__title">
        <span>{{ _t18('fluidity_23') }}</span>
        <button type="button" class="token-popup__close" @click="handlePopupCancel2">×</button>
      </div>
      <div class="token-popup__body">
        <div
          v-for="item in filteredOptions2"
          :key="item.tokenInfoExtended?.tokenInfo?.name || Math.random()"
          class="token-popup__item"
          :class="{
            active:
              popupSelected2 &&
              popupSelected2.tokenInfoExtended?.tokenInfo?.name === item.tokenInfoExtended?.tokenInfo?.name,
          }"
          @click="handleTokenSelect2(item); handlePopupConfirm2()"
        >
          <div class="token-popup__left">
            <img
              :src="
                Array.isArray(item.tokenInfoExtended?.tokenInfo?.iconUrl)
                  ? item.tokenInfoExtended.tokenInfo.iconUrl[0]
                  : item.tokenInfoExtended?.tokenInfo?.iconUrl || ''
              "
              class="token-popup__avatar"
              alt=""
            />
            <div class="token-popup__info">
              <strong>
                {{ item.tokenInfoExtended?.tokenInfo?.symbol || item.tokenInfoExtended?.tokenInfo?.name || '' }} / BTC
              </strong>
              <em>{{ item.tokenInfoExtended?.tokenInfo?.name || '' }}</em>
            </div>
          </div>
          <span class="token-popup__lp-amount">{{ formatLP(Number(item.lpTokens || 0)) }} LP</span>
        </div>
        <div v-if="filteredOptions2.length === 0" class="token-popup__empty">{{ _t18('fluidity_12') }}</div>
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
.lp-page {
  min-height: 100vh;
  overflow: auto;
  background: #fff;
  padding-bottom: 110px;
}

.lp-wrap {
  width: min(100%, 560px);
  margin: 0 auto;
  padding: 16px 16px 28px;
  box-sizing: border-box;
}

.lp-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: #f2f4f7;

  button {
    height: 44px;
    border: none;
    border-radius: 12px;
    background: transparent;
    color: #98a2b3;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;

    &.active {
      background: #fff;
      color: #0f172a;
      box-shadow: 0 4px 12px rgba(16, 40, 90, 0.08);
    }
  }
}

.pool-row {
  margin-top: 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  > span {
    color: #667085;
    font-size: 13px;
  }
}

.pool-chip {
  height: 36px;
  padding: 0 10px;
  border: 1px solid #eef2f8;
  border-radius: 999px;
  background: #fff;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    object-fit: cover;
  }

  b {
    font-size: 13px;
    color: #0f172a;
    font-weight: 700;
  }
}

.input-stack {
  position: relative;
  margin-top: 14px;
}

.input-card {
  margin-top: 12px;
  padding: 14px 14px 12px;
  border-radius: 18px;
  background: #f5f7fb;
}

.input-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;

  em {
    font-style: normal;
    font-size: 12px;
    color: #667085;
  }
}

.input-card__avail {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #98a2b3;

  button {
    border: none;
    background: transparent;
    color: #3659df;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    padding: 0;
  }
}

.input-card__main {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;

  :deep(.el-input) {
    flex: 1;
  }

  :deep(.el-input__wrapper) {
    border: none !important;
    background: transparent !important;
    box-shadow: none !important;
    padding: 0;
  }

  :deep(.el-input__inner) {
    color: #0f172a !important;
    font-size: 28px !important;
    font-weight: 800 !important;
    text-align: left !important;
    height: 40px;
    line-height: 40px;
  }
}

.token-pill {
  height: 36px;
  padding: 0 10px;
  border: none;
  border-radius: 999px;
  background: #fff;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(16, 40, 90, 0.06);

  img {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    object-fit: cover;
  }

  span {
    font-size: 13px;
    font-weight: 700;
    color: #0f172a;
  }

  &--static {
    cursor: default;
  }
}

.plus-badge {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border-radius: 50%;
  background: #fff;
  border: 4px solid #fff;
  box-shadow: 0 4px 12px rgba(16, 40, 90, 0.12);
  color: #0f172a;
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.pct-row {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;

  button {
    height: 36px;
    border-radius: 999px;
    border: 1px solid #e4e7ec;
    background: #fff;
    color: #667085;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;

    &.active {
      border-color: #3659df;
      color: #3659df;
      background: #eef3ff;
    }
  }
}

.meta-list {
  margin-top: 16px;
}

.meta-list__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  border-bottom: 1px solid #f2f4f7;
  font-size: 13px;

  span {
    color: #667085;
  }

  strong {
    color: #0f172a;
    font-weight: 700;
  }
}

.share-card {
  margin-top: 14px;
  padding: 18px 16px;
  border-radius: 18px;
  background: #eaf1ff;

  em {
    display: block;
    font-style: normal;
    font-size: 12px;
    color: #667085;
  }

  strong {
    display: block;
    margin-top: 8px;
    font-size: 32px;
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.03em;
  }
}

.tip-box {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #f5f7fb;
  display: flex;
  gap: 10px;
  align-items: flex-start;

  i {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #d0d5dd;
    color: #fff;
    font-style: normal;
    font-size: 11px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 1px;
  }

  p {
    margin: 0;
    color: #667085;
    font-size: 12px;
    line-height: 1.6;
  }
}

.cta-btn {
  margin-top: 18px;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #3659df;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.token-popup {
  padding: 8px 0 20px;
}

.token-popup__title {
  position: relative;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

.token-popup__close {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #f2f4f7;
  color: #667085;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.token-popup__body {
  max-height: calc(100% - 60px);
  overflow-y: auto;
  padding: 0 16px;
}

.token-popup__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 4px;
  border-bottom: 1px solid #f2f4f7;
  cursor: pointer;

  &.active {
    background: transparent;
  }
}

.token-popup__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.token-popup__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  background: #eef2f8;
}

.token-popup__info {
  min-width: 0;

  strong {
    display: block;
    font-size: 15px;
    color: #0f172a;
    font-weight: 700;
  }

  em {
    display: block;
    margin-top: 2px;
    font-style: normal;
    font-size: 12px;
    color: #98a2b3;
  }
}

.token-popup__lp-amount {
  font-size: 13px;
  color: #667085;
  flex-shrink: 0;
}

.token-popup__empty {
  text-align: center;
  color: #98a2b3;
  margin-top: 60px;
}

@media (min-width: 993px) {
  .lp-page {
    padding-bottom: 48px;
    background: #f7f8fb;
  }

  .lp-wrap {
    width: 100%;
    max-width: 1280px;
    margin: 28px auto 40px;
    padding: 28px 32px 36px;
    box-sizing: border-box;
    background: #ffffff;
    border-radius: 24px;
    border: 1px solid rgba(16, 24, 40, 0.06);
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.06);
  }

  .lp-tabs {
    width: min(100%, 420px);
    margin: 0 auto;
  }

  .pool-row {
    margin-top: 28px;
  }

  .input-stack,
  .pct-row,
  .meta-list,
  .tip-box,
  .share-card,
  .cta-btn {
    max-width: none;
    width: 100%;
  }

  .input-card {
    padding: 18px 20px 16px;
    border-radius: 20px;
  }

  .cta-btn {
    margin-top: 28px;
    height: 52px;
    font-size: 16px;
  }
}
</style>