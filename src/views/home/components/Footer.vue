<!--
 * @Author: pq yxqxq79@gmail.com
 * @Date: 2025-08-14 23:37:15
 * @LastEditors: pq yxqxq79@gmail.com
 * @LastEditTime: 2025-11-12 00:55:57
 * @FilePath: \DCBBPrivated:\小花\lv-payfi-swap\src\views\home\components\Footer.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
import { useScreen } from '@/hooks/useScreen'
const { isMobile } = useScreen()

import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
</script>

<template>
  <div
    :class="isMobile ? 'footer_mobile' : 'footer_pc'"
    class="footer_box"
  >
    <div class="footer_1">
      <img
        src="@/assets/imgs/logo-icon.png"
        class="h-[40px] w-[40px]"
        alt=""
      />
      <span class="c-#19363F text-[20px] ml-2">PayFi.Fun</span>
    </div>
 
    <div class="footer_3">
      <div>{{ _t18('home_51') }}</div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.footer_box {
  width: 100%;
  text-align: center;
  position: relative;
  margin-top: 110px;
  background: rgba(25,54,63,0.01);
  box-shadow: inset 0px 0 4px 0px rgba(25,54,63,0.04);
  border-radius: 0px 0px 0px 0px;
  border: 1px solid rgba(25,54,63,0.02);
  overflow: hidden;
  opacity: 0;
  transform: translateY(32px);
  animation: footerRise 0.8s ease-out 0.2s forwards;

  &::before {
    content: '';
    position: absolute;
    inset: -120px -40px 60px;
    background: linear-gradient(140deg, rgba(27, 95, 253, 0.08), rgba(13, 111, 180, 0.08), transparent 75%);
    opacity: 0;
    animation: footerGlow 2.4s ease-out 0.4s forwards;
  }

  .footer_1 {
    height: 86px;
    display: flex;
    align-items: center;
    justify-content: center;
    // img {
    //   width: 174px;
    //   height: 40px;
    // }
  }

}
.footer_pc {
  height: 120px;
  // background: url('@/assets/imgs/footerBg.png') no-repeat;
  // background-size: 100% 100%;
  .footer_3 {
    position: absolute;
    bottom: 0px;
    left: 380px;
    right: 380px;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    height: 39px;
    background-color: #F8F9F9;
    display: flex;
    align-items: center;
    justify-content: center;
    div {
      font-weight: 500;
      font-size: 13px;
      color: #a0a0b8;
    }
  }
}
.footer_mobile {
  height: 125px;
  // background: url('@/assets/imgs/footerBg.png') no-repeat;
  // background-size: 100% 100%;
  .footer_3 {
    position: absolute;
    bottom: 0px;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #F8F9F9;
    width: 100%;
    div {
      font-weight: 500;
      font-size: 11px;
      color: #19363F;
    }
  }
}

@keyframes footerRise {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes footerGlow {
  0% { opacity: 0; }
  60% { opacity: 1; }
  100% { opacity: 0.35; }
}
</style>
