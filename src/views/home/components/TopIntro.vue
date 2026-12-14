<script setup>
import { Right } from '@element-plus/icons-vue'
import { useScreen } from '@/hooks/useScreen'
const { isMobile } = useScreen()
import { useRouter } from 'vue-router'
const router = useRouter()

import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const onClick = (item) => {
  if (!item) return
  router.push(item)
}
</script>

<template>
  <div
    :class="isMobile ? 'top_mobile' : 'top_pc'"
    class="top_box bg-#FFF"
  >
    <div class="top_1 pr-11px">
      <div class="left_btn bg-#1B5FFD rounded-[95px]">
        <img
          src="@/assets/icons/flame.svg"
          alt=""
          class="flame-icon"
        />
        <span>{{ _t18('home_34') }}</span>
      </div>
      <div class="mid_text">{{ _t18('home_35') }}</div>
      <el-icon><Right /></el-icon>
    </div>
    <div class="top_title c-#19363F mt-23px font-bold text-27px ">
      <p class="top_title-line">{{ _t18('home_22') }}</p>
      <p class="top_title-line">{{ _t18('home_23') }}</p>
    </div>
    <div class="top_subtitle c-#19363F mt-23px text-11px font-400 leading-19px mx-18px indent-32px">
      <p class="text-indent-2em">{{ _t18('home_41') }}</p>
    </div>
    <div
      class="top_cta bg-#19363F rounded-[95px] h-36px text-#FFF text-15px font-500 leading-36px  px-20px mt-30px cursor-pointer"
      @click="onClick('/trade')"
    >
      {{ _t18('home_33') }}
    </div>
    <div class="top_4">
      <img v-if="isMobile" src="@/assets/imgs/Imagbeg.png" alt="" class="w-100% h-100%">
      <img v-else src="@/assets/imgs/homgbg2.png" alt="" class="w-100% h-100%">
    </div>
  </div>
</template>

<style scoped lang="scss">
.top_box {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 80px;
  position: relative;
  opacity: 0;
  transform: translateY(32px) scale(0.98);
  animation: heroAppear 0.8s cubic-bezier(0.22, 0.61, 0.36, 1) 0.1s forwards;

  &::after {
    content: '';
    position: absolute;
    inset: -60px -40px -40px;
    background: radial-gradient(45% 65% at 50% 0%, rgba(53, 140, 196, 0.12), transparent 75%);
    opacity: 0;
    pointer-events: none;
    animation: heroGlow 2.8s ease-out 0.4s forwards;
  }

  .top_1 {
    min-width: 339px;
    cursor: pointer;
    margin-top: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 30px;
    color: #19363F;
    background: rgba(25,54,63,0.02);
    box-shadow: inset 0px 0px 4px 0px rgba(25,54,63,0.04);
    border-radius: 32px;
    border: 1px solid rgba(25,54,63,0.02);
    animation: fadeSlideUp 0.7s ease-out 0.2s forwards;
    opacity: 0;
    transform: translateY(18px);

    .left_btn {
      min-width: 70px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      color: #F7F8F8;
      padding: 10px 14px;
      height: 100%;
      font-size: 11px;
      font-weight: 500;
      animation: flamePulse 2.6s ease-in-out 1s infinite alternate;
      position: relative;
    }
    .flame-icon {
      width: 14px;
      height: 14px;
      display: block;
    }
    .mid_text {
      font-size: 11px;
      margin: 0 15px;
    }
  }
  .top_3 {
    p {
      font-weight: 400;
      font-size: 16px;
      color: #a0a0b8;
    }
  }
  .top_btn {
    font-size: 16px;
    margin-top: 30px;
    padding: 17px 40px;
    cursor: pointer;
  }
  .top_4 {
    height: 358px;
    display: flex;
    justify-content: space-between;
    margin-top: 40px;
    animation: heroImageFloat 8s ease-in-out 1.2s infinite alternate;
    > div {
      display: flex;
      align-items: center;
      margin-right: 100px;
      img {
        width: 40px;
        height: 40px;
        border-radius: 8px 8px 8px 8px;
        margin-right: 10px;
      }
    }
    > div:last-child {
      margin-right: 0;
    }
  }
}
.top_pc {
  width: 100%;
  padding: 140px 0 100px;
  // background: radial-gradient(120% 160% at 50% 0%, rgba(229, 240, 247, 0.55) 0%, rgba(255, 255, 255, 0) 56%) #f8fbfd;
  .top_1 {
    margin-top: 0;
    min-width: 440px;
    border-radius: 999px;
    background: rgba(11, 92, 148, 0.08);
    border: 1px solid rgba(11, 92, 148, 0.16);
    box-shadow: 0 18px 32px rgba(10, 55, 80, 0.08);
    .left_btn {
      min-width: 88px;
      height: 36px;
      padding: 0 18px;
      font-size: 12px;
      background: linear-gradient(120deg, #1b5ffd 0%, #35a7ff 100%);
      box-shadow: 0 8px 16px rgba(27, 95, 253, 0.25);
    }
    .mid_text {
      font-size: 14px;
      color: #13435c;
      margin: 0 18px;
    }
    .flame-icon {
      width: 16px;
      height: 16px;
    }
    .el-icon {
      color: #13435c;
    }
  }
  .top_title {
    margin-top: 36px;
    text-align: center;
    max-width: 1552px;
    font-size: 56px;
    line-height: 1.15;
    font-weight: 700;
    .top_title-line {
      opacity: 0;
      transform: translateY(26px);
      animation: titleRise 0.75s ease-out forwards;

      &:nth-child(1) {
        animation-delay: 0.32s;
      }

      &:nth-child(2) {
        animation-delay: 0.46s;
      }
    }
  }
  .top_title-line {
    margin: 0;
    text-indent: 0;
  }
  .top_subtitle {
    max-width: 640px;
    margin: 26px auto 0;
    text-align: center;
    font-size: 16px;
    line-height: 26px;
    color: #3f5b67;
    text-indent: 0;
  }
  .top_subtitle p {
    text-indent: 0;
  }
  .top_cta {
    margin-top: 38px;
    width: 210px;
    height: 52px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 26px;
    font-size: 17px;
    background: linear-gradient(120deg, #083f5b 0%, #17687f 100%);
    box-shadow: 0 20px 35px rgba(12, 57, 82, 0.25);
    line-height: normal;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: translateY(18px) scale(0.96);
    animation: ctaPop 0.65s cubic-bezier(0.16, 0.84, 0.44, 1) 0.7s forwards;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(110deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.5) 45%, rgba(255, 255, 255, 0) 90%);
      transform: translateX(-120%);
      animation: ctaShimmer 3.2s ease-in-out 1.4s infinite;
    }
  }
  .top_4 {
    margin-top: 48px;
    height: auto;
    max-width: 1709px;
  }
  .top_4 img {
    width: 100%;
    object-fit: contain;
  }
}
.top_mobile {
  width: 100%;
  // height: 908px;
  // background-image: url('@/assets/imgs/topBg_m.png');
  // background-repeat: no-repeat;
  // background-size: 100% 350px;
  // background-position: bottom;
  .top_1 {
    margin-top: 40px;
    .left_btn {
      min-height: 34px;
    }
  }
  .top_2 {
    max-width: 288px;
    p {
      font-size: 32px;
      margin-bottom: 0px;
    }
  }
  .top_3 {
    max-width: 298px;
    p {
      font-size: 16px;
    }
  }
  .top_4 {
    flex-wrap: wrap;
    > div {
      width: 50%;
      margin-right: 0px;
      margin-bottom: 30px;
    }
  }
}

@keyframes heroAppear {
  0% {
    opacity: 0;
    transform: translateY(36px) scale(0.96);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes heroGlow {
  0% {
    opacity: 0;
  }
  60% {
    opacity: 1;
  }
  100% {
    opacity: 0.45;
  }
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes titleRise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes ctaPop {
  0% {
    opacity: 0;
    transform: translateY(18px) scale(0.94);
  }
  60% {
    opacity: 1;
    transform: translateY(-4px) scale(1.02);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes ctaShimmer {
  0% {
    transform: translateX(-120%);
  }
  60% {
    transform: translateX(120%);
  }
  100% {
    transform: translateX(120%);
  }
}

@keyframes flamePulse {
  0% {
    box-shadow: 0 0 0 rgba(21, 99, 250, 0.0);
    transform: translateZ(0) scale(1);
  }
  50% {
    box-shadow: 0 0 18px rgba(61, 126, 255, 0.45);
    transform: translateZ(0) scale(1.04);
  }
  100% {
    box-shadow: 0 0 36px rgba(61, 126, 255, 0.2);
    transform: translateZ(0) scale(1.02);
  }
}

@keyframes heroImageFloat {
  0% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-18px) scale(1.015);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}
</style>
