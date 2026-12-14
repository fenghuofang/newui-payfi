<template>
  <div class="shine-wrapper">
    <VNavBar v-if="isMobile" />
    <VMenu v-else />
    <div class="shine-content">
      <div class="shine-card">
        <div class="address-section">
          <label class="section-label">BTC {{ _t18('shineUpon_1') }}:</label>
          <div class="address-field">
            <span class="address-text">
              {{ btcbaddress.btcAddress }}
            </span>
          </div>
        </div>

        <div class="token-section">
          <h3 class="token-title">{{ _t18('shineUpon_2') }}</h3>
          <div class="token-card">
            <div class="token-header">
              <span class="col-index">#</span>
              <span class="col-title">BRC20</span>
              <span class="col-title">SRC20</span>
            </div>
            <div class="token-row" v-for="(pair, index) in tokenPairs" :key="`token-row-${index}`">
              <span class="col-index">{{ index + 1 }}</span>
              <div class="token-cell">
                <div class="token-avatar">
                  <img v-if="pair.brc && pair.brc.iconUrl" :src="pair.brc.iconUrl" alt="" />
                  <span v-else>{{ getTokenInitial(pair.brc) }}</span>
                </div>
                <div class="token-info">
                  <span class="token-name">{{ formatName(pair.brc) }}</span>
                  <span class="token-symbol">{{ formatSymbol(pair.brc, 'BRC') }}</span>
                </div>
              </div>
              <div class="token-cell">
                <div class="token-avatar">
                  <img v-if="pair.src && pair.src.iconUrl" :src="pair.src.iconUrl" alt="" />
                  <span v-else>{{ getTokenInitial(pair.src) }}</span>
                </div>
                <div class="token-info">
                  <span class="token-name">{{ formatName(pair.src) }}</span>
                  <span class="token-symbol">{{ formatSymbol(pair.src, 'SRC') }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button class="copy-button" @click="CopyClick">
        {{ _t18('my_24') }}
      </button>
    </div>
    <VTabBar v-if="isMobile" />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import { CopyDocument } from '@element-plus/icons-vue'
import VMenu from '@/components/VMenu/index.vue'
import VTabBar from '@/components/VTabBar/index.vue'
import VNavBar from '@/components/VNavBar/index.vue'
import { getData, postData } from '@/utils/request' // 导入封装的 API 方法
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessage } from 'element-plus'

import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

import useClipboard from 'vue-clipboard3'
const { toClipboard } = useClipboard()
const useAddressCounter = useAddressCounterStore()
const { isMobile } = useScreen()
const btcbaddress = ref({})
const supported = ref({})
// 初始化两个数组
const brc20Array = ref([])
const src20Array = ref([])
const tokenPairs = computed(() => {
  const maxLen = Math.max(brc20Array.value.length, src20Array.value.length)
  const pairs = Array.from({ length: maxLen }, (_, index) => ({
    brc: brc20Array.value[index] || null,
    src: src20Array.value[index] || null,
  }))
  // 限制最多显示30行
  return pairs.slice(0, 30)
})

const formatName = (token, fallback = '--') => {
  if (!token) return fallback
  const name = token.name || token.ticker || fallback
  return name.charAt(0).toUpperCase() + name.slice(1)
}

const formatSymbol = (token, fallback = '--') => {
  if (!token) return fallback
  const symbol = token.symbol || token.ticker || fallback
  return symbol.toUpperCase()
}

const getTokenInitial = (token, fallback = '-') => {
  if (!token) return fallback
  const name = token.name || token.ticker || fallback
  return name.charAt(0).toUpperCase()
}

const loadData = async () => {
  let res = await postData('/api/btc/address', { principalId: useAddressCounter.userPrincipal })
  //获取当前环境支持的BRC20和SRC20代币列表。
  let res2 = await getData('/api/tokens/supported', { principalId: useAddressCounter.userPrincipal })
  btcbaddress.value = res.data
  // supported.value = res2.data
  // 遍历后端返回的数据
  res2.data.forEach((item) => {
    if (item.type === "brc20") {
      brc20Array.value.push(item); // 将 type 为 brc20 的数据放入 brc20Array
    } else if (item.type === "src20") {
      src20Array.value.push(item); // 将 type 为 src20 的数据放入 src20Array
    }
  });
}
//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(btcbaddress.value.btcAddress)
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}
onMounted(() => {
  loadData()
}) // 组件挂载时加载数据
</script>

<style scoped lang="scss">
::deep(.el-input__wrapper) {
  border: none;
  background: transparent;
  box-shadow: none;
}

::deep(.el-select__wrapper) {
  width: 100%;
  border: none;
  background: transparent;
  box-shadow: none;
}

.shine-wrapper {
  overflow-y: auto;
  min-height: 100vh;
  background: linear-gradient(180deg, #f0e8ff 0%, #f8fbff 100%);
  /* 或者用更柔和的版本： */
  /* background: linear-gradient(180deg, #f5f0ff 0%, #ffffff 100%); */
  padding-bottom: 40px;
}

.shine-wrapper::before {
  content: '';
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(106, 140, 250, 0.05);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
}

.shine-content {
  width: min(720px, 92%);
  margin: 32px auto 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.shine-card {
  border-radius: 28px;
  padding: 32px 28px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.address-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  color: #78828A;
}

.address-field {
  background: #ffffff;
  border: 2px solid #0354EA;
  border-radius: 24px;
  padding: 10px 20px;
  min-height: 52px;

  display: flex;
  align-items: center;
}

.address-text {
  font-size: 14px;
  color: #111111;
  word-break: break-all;
}

.token-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.token-title {
  font-size: 14px;
  font-weight: 600;
  color: #78828A;
}

.token-card {
  background: #F9FAFA;
  border-radius: 24px;
  padding: 24px;
  border: 1px solid rgba(128, 140, 255, 0.18);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.token-header,
.token-row {
  display: grid;
  grid-template-columns: 60px 1fr 0.85fr;
  align-items: center;
  gap: 12px;
}

.token-header {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
}

.token-row {
  background: #ffffff;
  border-radius: 18px;
  padding: 14px 10px;
  box-shadow: 0 8px 24px rgba(99, 102, 241, 0.08);
  gap: 12px;
}

.token-row+.token-row {
  margin-top: 12px;
}

.col-index {
  width: 30px;
  font-size: 12px;
  font-weight: 600;
  color: #19363F;
}

.col-title {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  text-align: center;
  display: block;
  width: 100%;
}

.token-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.token-avatar {
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background: linear-gradient(135deg, #f3f4ff, #e5e7ff);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-size: 16px;
  font-weight: 700;
  color: #4c51bf;
}

.token-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.token-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.token-name {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
}

.token-symbol {
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
}

.copy-button {
  width: 100%;
  height: 56px;
  border-radius: 999px;
    background: linear-gradient(90deg, #9d5cff 0%, #6a8cfa 100%);
  border-radius: 24px;
  color: #ffffff;
  font-weight: 600;
  padding: 16px 0;
  box-shadow: 0 8px 20px rgba(157, 92, 255, 0.25);
  transition: all 0.2s ease;
  border: none;
}

.copy-button:hover {
  transform: scale(0.98);
  box-shadow: 0 4px 12px rgba(157, 92, 255, 0.2);
}

@media (max-width: 640px) {
  .shine-card {
    padding: 24px 20px;
  }

  .token-card {
    padding: 18px;
  }

  .token-header,
  .token-row {
    grid-template-columns: 8px 1fr 0.85fr;
  }
}
</style>
