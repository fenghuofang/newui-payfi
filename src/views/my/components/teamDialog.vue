<template>
  <van-popup
    v-model:show="show"
    class="team-dialog-popup"
    :style="{ width: '90%', maxWidth: '420px', maxHeight: '90vh' }"
    closeable
    round
    :close-on-click-overlay="false"
  >
    <div class="loading-overlay-wrapper">
      <LoadingOverlay :visible="loading" label="Loading" caption="Invite" />
      <div v-if="type == 4" class="invite-wrapper">
        <div class="invite-card">
          <div class="invite-card__header">
            <h2 class="invite-title uppercase tracking-wide">{{ _t18('my_28') }}</h2>
          </div>
          <div class="invite-card__body">
            <div class="invite-field">
              <div class="invite-field__text">
                <p class="invite-label">{{ _t18('my_28') }}</p>
                <p class="invite-value">{{ MyInviteCode }}</p>
              </div>
              <button class="invite-chip" @click="CopyClick">{{ _t18('my_24') }}</button>
            </div>

            <div class="invite-field mt-32px">
              <div class="invite-field__text">
                <p class="invite-label">{{ _t18('my_29') }}</p>
                <p class="invite-value">{{ Available }} SATS</p>
              </div>
              <button class="invite-chip" @click="claimRewards">{{ _t18('my_33') }}</button>
            </div>

            <div class="invite-input-group mt-32px">
              <p class="invite-label ">{{ _t18('my_30') }}</p>
              <div class="invite-input">
                <textarea
                  v-model="bindInvite"
                  class="invite-input__inner invite-input__textarea"
                  rows="2"
                  :placeholder="_t18('my_73', { t })"
                />
              </div>
            </div>

            <button
              class="invite-submit invite-submit--bind"
              v-if="!parentIsBound"
              :disabled="loading || bindInvitePending || bindInviteSubmitting || bindInviteCooldown"
              @click="handleBindInviteClick"
            >
              <template v-if="bindInviteSubmitting">
                <span class="invite-submit__spinner"></span>
                {{ _t18('my_39', { t }) }}
              </template>
              <template v-else>
                {{ _t18('fluidity_8') }}
              </template>
            </button>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import useWeb3 from '@/hooks/useWeb3.js'
import QrCode from '@/components/QrCode/index.vue'
import { useAddressCounterStore } from '@/stores/user.js'
import { Principal } from "@dfinity/principal";
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { postData } from '@/utils/request.js'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
const { toClipboard } = useClipboard()
const { BTCCharge, satoshiToBTC, btcToSatoshi, ModelContract } = useWeb3();
const useAddressCounter = useAddressCounterStore()
import LoadingOverlay from '@/components/LoadingOverlay/index.vue'

const { t } = useI18n()
const show = ref(false)
const type = ref('1')
const DepositAddress = ref('')
const selectValue = ref('BTC')
const balanceAddres = ref('0')
const inputValue = ref('0')
const AddressValue = ref('')
const cardID = ref('')
const loading = ref(false);
const MyInviteCode = ref();
const Available = ref();

// 绑定邀请码防抖/节流控制
const BIND_INVITE_DEBOUNCE_MS = 300
const BIND_INVITE_THROTTLE_MS = 3000
const bindInvitePending = ref(false)
const bindInviteSubmitting = ref(false)
const bindInviteCooldown = ref(false)
let bindInviteDebounceTimer = null
let bindInviteCooldownTimer = null
let bindInvitePreparePromise = null

const parentIsBound = ref(false)
const checkParentIsBound = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getInviteby();
  if (Result) {
    parentIsBound.value = true
  } else {
    parentIsBound.value = false
  }
}

// 我的上级地址
const inviterAddress = ref('')
const getInviterAddress = async () => {
  if (!useAddressCounter.userPrincipal) {
    inviterAddress.value = ''
    bindInvite.value = ''
    return
  }
  try {
    let ModelContractActor = await ModelContract()
    const principal = Principal.fromText(useAddressCounter.userPrincipal)
    const result = await ModelContractActor.getInviterAddress({ user: [principal] })
    inviterAddress.value = result?.toText ? result.toText() : String(result || '')
    bindInvite.value = inviterAddress.value
  } catch (e) {
    inviterAddress.value = ''
    bindInvite.value = ''
  }
}




//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(MyInviteCode.value)
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}

const loadInviteDialogData = async () => {
  await Promise.allSettled([
    getMyInviteCode(),
    checkParentIsBound(),
    getInviterAddress(),
  ])

  // 绑定邀请码时需要先准备好地址，放到弹窗打开时做，避免点击“确定”时再触发合约请求
  if (!parentIsBound.value) {
    try {
      await ensureDepositAddress()
    } catch (error) {
    }
  }
}

const open = async (ty) => {
  ty && (type.value = ty)
  show.value = true

  if (String(type.value) !== '4') return

  loading.value = true
  try {
    await loadInviteDialogData()
  } finally {
    loading.value = false
  }
}
// 查询可领取奖励数量getAvailableRewards
//获取推广链接https://pizzafun.cc
const getMyInviteCode = async () => {
  // 不再请求邀请码，直接使用自己的 ICP 地址（principal）生成邀请链接
  const icpAddress = useAddressCounter.userPrincipal || ''
  MyInviteCode.value = `${window.location.origin}/#/?InviteCode=${icpAddress}`

  let ModelContractActor = await ModelContract();
  let bleRewards = await ModelContractActor.getAvailableRewards();
  Available.value = bleRewards
}

const bindInvite = ref('')

const startBindInviteCooldown = () => {
  bindInviteCooldown.value = true
  if (bindInviteCooldownTimer) {
    clearTimeout(bindInviteCooldownTimer)
  }
  bindInviteCooldownTimer = setTimeout(() => {
    bindInviteCooldown.value = false
    bindInviteCooldownTimer = null
  }, BIND_INVITE_THROTTLE_MS)
}

// 绑定上级，直接走后端接口 /v1/invite/user/bind-code
const bindInviteCode = async () => {
  const inviteCode = bindInvite.value.trim()
  if (!inviteCode) {
    return ElMessage({
      message: _t18('my_73', { t }),
      type: 'warning',
    })
  }

  // 防止并发/频繁点击
  if (bindInviteSubmitting.value || bindInviteCooldown.value) return

  bindInviteSubmitting.value = true
  startBindInviteCooldown()

  try {
    // 地址改为弹窗打开时预加载，点击“确定”时不再额外触发合约请求
    if (!DepositAddress.value) {
      ElMessage({
        message: _t18('my_74', { t }),
        type: 'warning',
      })
      return
    }

    const res = await postData('/v1/invite/user/bind-code', {
      btc_address: useAddressCounter.userBTCAddress,
      invite_code: inviteCode,
    })

    if (res && res.success) {
      parentIsBound.value = true
      show.value = false
      ElMessage.success(_t18('my_31', { t }))
    } else {
      ElMessage({
        message: res?.message || _t18('bk_40', { t }),
        type: 'warning',
      })
    }
  } catch (error) {
    ElMessage({
      message: error?.response?.data?.message || error?.message || _t18('bk_40', { t }),
      type: 'warning',
    })
  } finally {
    bindInviteSubmitting.value = false
  }
}

// 点击绑定按钮：防抖 + 节流
const handleBindInviteClick = () => {
  if (loading.value || bindInvitePending.value || bindInviteSubmitting.value || bindInviteCooldown.value) {
    return
  }
  bindInvitePending.value = true
  if (bindInviteDebounceTimer) {
    clearTimeout(bindInviteDebounceTimer)
  }
  bindInviteDebounceTimer = setTimeout(async () => {
    bindInvitePending.value = false
    bindInviteDebounceTimer = null
    await bindInviteCode()
  }, BIND_INVITE_DEBOUNCE_MS)
}
//领取奖励接口
const claimRewards = async () => {
  const password = await requestPayPassword()
  if (!password) return
  loading.value = true
  let ModelContractActor = await ModelContract();
  let CoinTokens = await ModelContractActor.claimRewards({ password });
  loading.value = false;
  show.value = false;
  if (CoinTokens.ok) {
    
    ElMessage({
      message: _t18('my_34', { t }),
      type: 'success',
    })
  } else {
    show.value = false;

    ElMessage({
      message: formatPasswordResultError(CoinTokens.err, t) || t('pwd_17'),
      type: 'warning',
    })
  }

}
//激活卡号
const burnPlatformCoinTokens = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract();
  let obj = {
    usdValue: 30.0,
    cardID: cardID.value
  }
  let CoinTokens = await ModelContractActor.burnPlatformCoinTokens(obj);
  loading.value = false;
  show.value = false
  if (CoinTokens.ok) {
    ElMessage({
      message: '激活成功',
      type: 'success',
    })
  } else {
    show.value = false;

    ElMessage({
      message: CoinTokens.err,
      type: 'warning',
    })
  }

}

const close = () => {
  show.value = false
}
//获取存款地址
const getcontractActor = async () => {
  let getBTCCharge = await BTCCharge();
  // const principal = Principal.fromText("2vrsx-fae");
  let balance = await getBTCCharge.get_btc_deposit_address([])
  const principal = Principal.fromText(useAddressCounter.userPrincipal);

  let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal])

  if (ckbtcbalance.ok) {
    balanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok))
  }
  if (balance.ok) {
    DepositAddress.value = balance.ok
  }
}

const ensureDepositAddress = async () => {
  if (DepositAddress.value) {
    return DepositAddress.value
  }

  if (!bindInvitePreparePromise) {
    bindInvitePreparePromise = (async () => {
      await getcontractActor()
      return DepositAddress.value
    })()
  }

  try {
    return await bindInvitePreparePromise
  } finally {
    bindInvitePreparePromise = null
  }
}

//提现
const convert_ckbtc_to_btc = async () => {
  const password = await requestPayPassword()
  if (!password) return
  try {
    loading.value = true

    let getBTCCharge = await BTCCharge();

    let obj = {
      amount: btcToSatoshi(inputValue.value),
      btc_address: AddressValue.value,
      password,
    }
    // const principal = Principal.fromText(obj);

    let ckbtcbalance = await getBTCCharge.convert_ckbtc_to_btc(obj);
    loading.value = false
    if (ckbtcbalance.ok) {
      ElMessage({
        message: _t18('my_16', { t }),
        type: 'success',
      })
    } else {
      ElMessage({
        message: Object.keys(ckbtcbalance.err)[0],
        type: 'warning',
      })
    }
    getcontractActor();

  } catch (error) {

  }


}

onMounted(() => {
  bindInvite.value = localStorage.getItem('InviteCode') || '';
  // getMyInviteCode();
})

onUnmounted(() => {
  if (bindInviteDebounceTimer) {
    clearTimeout(bindInviteDebounceTimer)
  }
  if (bindInviteCooldownTimer) {
    clearTimeout(bindInviteCooldownTimer)
  }
})
defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
:deep(.team-dialog-popup.van-popup) {
  overflow: hidden;
  box-sizing: border-box;
}

:deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
}

:deep(.el-select__wrapper) {
  width: 100%;
  border: none;
  background: transparent;
  box-shadow: none;
}

input {
  border: none;
}

.invite-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0;
  // background: radial-gradient(circle at top, rgba(255, 255, 255, 0.12), transparent 65%),
  //   radial-gradient(circle at bottom, rgba(99, 102, 241, 0.15), transparent 50%),
    // #eef1ff;
  border-radius: 32px;
  // box-shadow: 0 35px 80px rgba(79, 70, 229, 0.25);
}

.invite-card {
  width: 100%;
  max-width: none;
  border-radius: 32px;
  position: relative;
  padding: 28px 24px 24px;
  box-sizing: border-box;
}

.invite-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}

.invite-card__header {
  text-align: center;
  margin-bottom: 24px;
}

.invite-title {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
  letter-spacing: 1.5px;
}

.invite-card__body {
  display: flex;
  flex-direction: column;
  // gap: 24px;
}

.invite-field {

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.invite-field__text {
  flex: 1 1 auto;
  min-width: 0;
}

.invite-label {
  font-size: 14px;
  color: #121212;
  font-weight: 500;
  line-height: 1.4;
}

.invite-value {
  margin-top: 6px;
  font-size: 15px;
  color: #111827;
  font-weight: 600;
  word-break: break-all;
  line-height: 1.6;
}

.invite-chip {
  flex: 0 0 auto;
  padding: 8px 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  box-shadow: 0 12px 25px rgba(124, 58, 237, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.invite-chip:hover {
  transform: translateY(-2px);
  box-shadow: 0 18px 32px rgba(124, 58, 237, 0.35);
}

.invite-input-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.invite-input {
  background: rgba(255, 255, 255, 0.75);
  border-radius: 18px;
  border: 1px solid rgba(129, 140, 248, 0.25);
  box-shadow: inset 0 4px 12px rgba(99, 102, 241, 0.1);
  padding: 14px 18px;
}

.invite-input__inner {
  width: 100%;
  min-height: 64px;
  background: transparent;
  color: #111827;
  font-size: 14px;
  font-weight: 500;
  outline: none;
  border: none;
  resize: none;
  overflow-x: hidden;
  overflow-y: auto;
  white-space: normal;
  word-break: break-all;
}

.invite-input__textarea {
  line-height: 1.5;
}

.invite-input__inner::placeholder {
  color: rgba(107, 114, 128, 0.6);
}

.invite-submit {
  margin-top: 32px;
  width: 100%;
  height: 48px;
  border-radius: 999px;
  background: linear-gradient(135deg, #8b5cf6, #6366f1);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  box-shadow: 0 18px 40px rgba(99, 102, 241, 0.35);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.invite-submit:disabled {
  cursor: not-allowed;
  opacity: 0.7;
  transform: none;
  box-shadow: none;
}

.invite-submit:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 26px 55px rgba(99, 102, 241, 0.4);
}

.invite-submit__spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  margin-right: 8px;
  vertical-align: middle;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: invite-spin 0.8s linear infinite;
}

@keyframes invite-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (min-width: 768px) {
  .invite-wrapper {
    max-width: 420px;
    padding: 0;
  }

  .invite-card {
    max-width: 420px;
    padding: 32px 28px 24px;
  }

  .invite-title {
    font-size: 22px;
  }

  .invite-chip {
    font-size: 15px;
    padding: 9px 20px;
  }

  .invite-input__inner {
    font-size: 15px;
  }

  .invite-submit {
    height: 60px;
    font-size: 17px;
  }
}
</style>
