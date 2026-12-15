<template>
  <van-popup
    v-model:show="show"
    round
    :position="isMobile ? 'bottom' : 'center'"
    closeable
    :close-on-click-overlay="true"
    :style="isMobile ? { maxWidth: '480px', margin: '0 auto', minHeight: '70vh' } : { width: '480px', maxWidth: '92vw', maxHeight: '90vh' }"
  >
    <div class="status-sheet">
      <div class="status-sheet__nav">
        <button type="button" class="status-sheet__back" @click="onBack">
          <van-icon name="arrow-left" size="20" />
        </button>
        <h3>{{ isZh ? '交易状态' : 'Trade Status' }}</h3>
        <span class="status-sheet__nav-spacer" />
      </div>

      <div class="status-sheet__body">
        <img
          class="status-sheet__img"
          src="@/assets/imgs/payfi/empty-offline.png"
          alt=""
        />
        <h4>{{ titleText }}</h4>
        <p>{{ descText }}</p>

        <div class="status-sheet__tip">
          <van-icon name="info-o" />
          <span>{{ tipText }}</span>
        </div>

        <div class="status-sheet__actions">
          <button type="button" class="btn-ghost" @click="onBack">
            {{ isZh ? '返回修改' : 'Go Back' }}
          </button>
          <button type="button" class="btn-primary" @click="onRetry">
            {{ isZh ? '重试' : 'Retry' }}
          </button>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useScreen } from '@/hooks/useScreen'

const { isMobile } = useScreen()
const emit = defineEmits(['back', 'retry'])
const { locale } = useI18n()
const isZh = computed(() => String(locale.value || '').startsWith('zh'))

const show = ref(false)
const title = ref('')
const description = ref('')
const tip = ref('')

const titleText = computed(
  () => title.value || (isZh.value ? '交易尚未提交' : 'Trade not submitted')
)
const descText = computed(
  () =>
    description.value ||
    (isZh.value
      ? '暂时无法连接交易服务，请稍后重试。'
      : 'Unable to reach the trade service. Please try again later.')
)
const tipText = computed(
  () =>
    tip.value ||
    (isZh.value
      ? '未扣除资产，你可以返回修改或再次尝试。'
      : 'No assets were deducted. You can go back or retry.')
)

const open = (payload = {}) => {
  title.value = payload.title || ''
  description.value = payload.description || payload.message || ''
  tip.value = payload.tip || ''
  show.value = true
}

const close = () => {
  show.value = false
}

const onBack = () => {
  close()
  emit('back')
}

const onRetry = () => {
  close()
  emit('retry')
}

defineExpose({ open, close })
</script>

<style scoped lang="scss">
.status-sheet {
  background: #fff;
  min-height: 70vh;
  padding: 8px 16px 28px;
  color: #111;
}

.status-sheet__nav {
  display: grid;
  grid-template-columns: 36px 1fr 36px;
  align-items: center;
  margin-bottom: 28px;

  h3 {
    margin: 0;
    text-align: center;
    font-size: 17px;
    font-weight: 700;
  }
}

.status-sheet__back {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #111;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

.status-sheet__nav-spacer {
  width: 36px;
  height: 36px;
}

.status-sheet__body {
  text-align: center;
  padding-top: 24px;
}

.status-sheet__img {
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin: 0 auto 20px;
  display: block;
}

.status-sheet__body h4 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  color: #111;
}

.status-sheet__body > p {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: #8e8e93;
}

.status-sheet__tip {
  margin: 28px auto 0;
  max-width: 360px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  text-align: left;
  padding: 14px;
  border-radius: 14px;
  background: #eef3ff;
  color: #5b6cff;
  font-size: 13px;
  line-height: 1.5;

  :deep(.van-icon) {
    margin-top: 1px;
    flex-shrink: 0;
  }
}

.status-sheet__actions {
  margin-top: 28px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.btn-ghost,
.btn-primary {
  height: 48px;
  border: none;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.btn-ghost {
  background: #f2f4f7;
  color: #111;
}

.btn-primary {
  background: #3b5ded;
  color: #fff;
  box-shadow: 0 8px 18px rgba(59, 93, 237, 0.28);
}
</style>
