<template>
  <div class="shine-page">
    <VNavBack v-if="isMobile" :title="_t18('header_2')" />
    <VMenu v-else />

    <div class="shine-body">
      <div v-if="!isMobile" class="page-header">
        <el-page-header @back="router.back()" :title="_t18('trade_34')" />
      </div>

      <section class="shine-card">
        <label class="field-label">BTC {{ _t18('shineUpon_1') }}</label>
        <div class="addr-box">
          {{ btcbaddress.btcAddress || '—' }}
        </div>

        <h3 class="section-title">{{ _t18('shineUpon_2') }}</h3>
        <div class="token-table">
          <div class="token-table__head">
            <span>#</span>
            <span>BRC20</span>
            <span>SRC20</span>
          </div>
          <div
            v-for="(pair, index) in tokenPairs"
            :key="`token-row-${index}`"
            class="token-table__row"
          >
            <span class="token-table__index">{{ index + 1 }}</span>
            <div class="token-cell">
              <div class="token-avatar">
                <img v-if="pair.brc && pair.brc.iconUrl" :src="pair.brc.iconUrl" alt="" />
                <span v-else>{{ getTokenInitial(pair.brc) }}</span>
              </div>
              <div class="token-info">
                <strong>{{ formatName(pair.brc) }}</strong>
                <em>{{ formatSymbol(pair.brc, 'BRC') }}</em>
              </div>
            </div>
            <div class="token-cell">
              <div class="token-avatar">
                <img v-if="pair.src && pair.src.iconUrl" :src="pair.src.iconUrl" alt="" />
                <span v-else>{{ getTokenInitial(pair.src) }}</span>
              </div>
              <div class="token-info">
                <strong>{{ formatName(pair.src) }}</strong>
                <em>{{ formatSymbol(pair.src, 'SRC') }}</em>
              </div>
            </div>
          </div>
          <div v-if="!tokenPairs.length" class="token-empty">—</div>
        </div>
      </section>

      <button type="button" class="copy-btn" @click="CopyClick">
        {{ _t18('my_24') }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useScreen } from '@/hooks/useScreen.js'
import VMenu from '@/components/VMenu/index.vue'
import VNavBack from '@/components/VNavBack/index.vue'
import { getData, postData } from '@/utils/request'
import { useAddressCounterStore } from '@/stores/user.js'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import useClipboard from 'vue-clipboard3'

const { toClipboard } = useClipboard()
const { t } = useI18n()
const router = useRouter()
const useAddressCounter = useAddressCounterStore()
const { isMobile } = useScreen()
const btcbaddress = ref({})
const brc20Array = ref([])
const src20Array = ref([])

const tokenPairs = computed(() => {
  const maxLen = Math.max(brc20Array.value.length, src20Array.value.length)
  const pairs = Array.from({ length: maxLen }, (_, index) => ({
    brc: brc20Array.value[index] || null,
    src: src20Array.value[index] || null,
  }))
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
  let res2 = await getData('/api/tokens/supported', { principalId: useAddressCounter.userPrincipal })
  btcbaddress.value = res.data
  brc20Array.value = []
  src20Array.value = []
  res2.data.forEach((item) => {
    if (item.type === 'brc20') {
      brc20Array.value.push(item)
    } else if (item.type === 'src20') {
      src20Array.value.push(item)
    }
  })
}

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
})
</script>

<style scoped lang="scss">
.shine-page {
  min-height: 100vh;
  background: #fff;
  overflow: auto;
}

.shine-body {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 76px 16px 28px;
  box-sizing: border-box;

  @media (min-width: 768px) {
    padding: 40px 24px 40px;
  }
}

.page-header {
  margin-bottom: 20px;
}

.shine-card {
  border-radius: 18px;
  border: 1px solid #eef1f6;
  background: #fff;
  padding: 18px 16px;
  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.06);
}

.field-label,
.section-title {
  display: block;
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 700;
  color: #111;
}

.section-title {
  margin-top: 22px;
}

.addr-box {
  min-height: 52px;
  padding: 14px 16px;
  border-radius: 14px;
  background: #f4f6fb;
  font-size: 14px;
  color: #111;
  word-break: break-all;
  line-height: 1.5;
}

.token-table {
  border-radius: 16px;
  background: #f7f8fc;
  padding: 12px;
}

.token-table__head,
.token-table__row {
  display: grid;
  grid-template-columns: 28px 1fr 1fr;
  gap: 8px;
  align-items: center;
}

.token-table__head {
  padding: 4px 6px 10px;
  font-size: 12px;
  font-weight: 600;
  color: #8e8e93;
  text-align: center;

  span:first-child {
    text-align: left;
  }
}

.token-table__row {
  background: #fff;
  border-radius: 14px;
  padding: 12px 8px;
  margin-bottom: 8px;
}

.token-table__index {
  font-size: 12px;
  font-weight: 700;
  color: #8e8e93;
}

.token-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.token-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #eef3ff;
  color: #3b5ded;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.token-info {
  min-width: 0;

  strong {
    display: block;
    font-size: 13px;
    color: #111;
  }

  em {
    display: block;
    margin-top: 2px;
    font-style: normal;
    font-size: 11px;
    color: #8e8e93;
  }
}

.token-empty {
  padding: 24px 0;
  text-align: center;
  color: #8e8e93;
  font-size: 13px;
}

.copy-btn {
  margin-top: 18px;
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 999px;
  background: #3b5ded;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}
</style>
