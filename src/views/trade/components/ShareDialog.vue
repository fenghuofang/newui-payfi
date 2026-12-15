<template>
  <van-popup
    v-model:show="show"
    round
    position="bottom"
    closeable
    :close-on-click-overlay="true"
    :style="{ maxWidth: '480px', margin: '0 auto' }"
  >
    <div class="share-sheet">
      <div class="share-sheet__handle" />
      <h3>{{ _t18('trade_36') }}</h3>
      <p>
        {{
          isZh
            ? `邀请好友一起查看 ${tokenLabel} 行情与流动性`
            : _t18('trade_37')
        }}
      </p>

      <div class="share-sheet__qr">
        <QrCode v-if="link" :value="link" :size="168" />
      </div>

      <div class="share-sheet__link">{{ link }}</div>

      <button type="button" class="share-sheet__btn" @click="CopyClick">
        <el-icon><CopyDocument /></el-icon>
        {{ isZh ? '复制链接' : _t18('trade_38') }}
      </button>
    </div>
  </van-popup>
</template>

<script setup>
import { ref, computed, inject } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
import QrCode from '@/components/QrCode/index.vue'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { toClipboard } = useClipboard()
const { locale } = useI18n()
const route = useRoute()
const gettokenInfo = inject('gettokenInfo')

const isZh = computed(() => String(locale.value || '').startsWith('zh'))
const show = ref(false)
const link = ref('')
const tokenLabel = computed(() => gettokenInfo?.value?.tokenInfo?.name || 'Token')

const open = () => {
  const id = route.query.id || ''
  link.value = `${window.location.origin}${window.location.pathname}#/tradeDetail?id=${id}`
  show.value = true
}

const close = () => {
  show.value = false
}

const CopyClick = async () => {
  try {
    await toClipboard(link.value)
    ElMessage.success(_t18('shineUpon_3'))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4'))
  }
}

defineExpose({ open, close })
</script>

<style scoped lang="scss">
.share-sheet {
  background: #fff;
  padding: 8px 16px 28px;
  color: #111;
  text-align: center;
}

.share-sheet__handle {
  width: 36px;
  height: 4px;
  border-radius: 999px;
  background: #e5e7eb;
  margin: 4px auto 12px;
}

h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
}

p {
  margin: 0 0 18px;
  font-size: 13px;
  color: #8e8e93;
  line-height: 1.5;
}

.share-sheet__qr {
  width: 196px;
  height: 196px;
  margin: 0 auto 16px;
  padding: 14px;
  border-radius: 16px;
  background: #f7f8fa;
  display: flex;
  align-items: center;
  justify-content: center;
}

.share-sheet__link {
  padding: 14px;
  border-radius: 12px;
  background: #f5f7fb;
  font-size: 12px;
  color: #555;
  word-break: break-all;
  text-align: left;
  margin-bottom: 16px;
}

.share-sheet__btn {
  width: 100%;
  height: 50px;
  border: none;
  border-radius: 14px;
  background: #3b5ded;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}
</style>
