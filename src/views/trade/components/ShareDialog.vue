<!--
 * @Author: pq yxqxq79@gmail.com
 * @Date: 2025-08-01 10:18:46
 * @LastEditors: pq yxqxq79@gmail.com
 * @LastEditTime: 2025-08-01 16:17:49
 * @FilePath: \order2-h5d:\小花\lv-pay-fi-fun\src\views\trade\components\ShareDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <van-popup
    v-model:show="show"
    closeable
    round
  >
    <div class="dialog-bg flex flex-col items-center w-[335px] py-[40px] px-[20px]">
      <span class="text-lg">{{ _t18('trade_36') }}</span>
      <span class="text-sm mt-6">>{{ _t18('trade_37') }}</span>
      <div class="mt-4 rounded-[16px] bg-[#ECF1FF] h-[56px] w-full flex items-center justify-between px-[16px]">
        <span class="c-[#333]">{{ link }} </span>
        <el-icon
          color="#333"
          class="ml-2"
          @click="CopyClick"
          ><CopyDocument
        /></el-icon>
      </div>
      <div
        class="w-full h-[56px] mt-[30px] text-center lh-[56px] btn-bg rounded-[16px] btn-bg cursor-pointer"
        @click="CopyClick"
      >
        {{ _t18('trade_38') }}
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { ref } from 'vue'
import { CopyDocument } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import useClipboard from 'vue-clipboard3'
const { toClipboard } = useClipboard()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const show = ref(false)
const link = ref('https://PayFi.Fun/token/2d97')
const open = () => {
  show.value = true
}

const close = () => {
  show.value = false
}
//点击复制
const CopyClick = async () => {
  try {
    await toClipboard(link.value)
    ElMessage.success(_t18('shineUpon_3', { t }))
  } catch (e) {
    ElMessage.warning(_t18('shineUpon_4', { t }))
  }
}

defineExpose({
  open,
  close,
})
</script>

<style scoped lang="scss">
:deep(.van-popup) {
  background: #08090a;
}
</style>
