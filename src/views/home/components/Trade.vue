<script setup>
import { computed } from 'vue'
import { useScreen } from '@/hooks/useScreen'
const { isMobile } = useScreen()
import { useRouter } from 'vue-router'
const router = useRouter()
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const featureList = [
  {
    key: 'feature_ownership',
    icon: new URL('@/assets/imgs/homeIcon3.png', import.meta.url).href,
    titleKey: 'home_45',
    descKey: 'home_46',
  },
  {
    key: 'feature_transparency',
    icon: new URL('@/assets/imgs/homeIcon1.png', import.meta.url).href,
    titleKey: 'home_47',
    descKey: 'home_48',
  },
  {
    key: 'feature_creator',
    icon: new URL('@/assets/imgs/homeIcon2.png', import.meta.url).href,
    titleKey: 'home_49',
    descKey: 'home_50',
  },
]

const pcDescription = computed(() => {
  return `${_t18('home_37')} ${_t18('home_38')} ${_t18('home_39')}`
})

const onClick = (item) => {
  if (!item) return
  router.push(item)
}
</script>

<template>
  <div
    :class="isMobile ? 'trade_mobile' : 'trade_pc'"
    class="trade_box"
  >
    <div
      v-if="isMobile"
      class="trade-bg"
    >
      <p class="c-#FFFFFF text-19px text-center font-500 pt-38px">
        {{ _t18('home_36') }}
      </p>
      <div
        class="trade-bg-content p-15px mx-15px"
        v-for="(feature, index) in featureList"
        :key="feature.key"
        :class="index === 0 ? 'mt-32px' : 'mt-10px'"
      >
        <img :src="feature.icon" alt="" class="w-36px h-36px">
        <div class="mt-23px">
          <p class="c-#FFFFFF text-15px text-left font-500 ">{{ _t18(feature.titleKey) }}</p>
          <p class="c-#808E9F text-11px text-left font-400 mt-10px leading-19px">
            {{ _t18(feature.descKey) }}
          </p>
        </div>
      </div>
      <div class="w-100% h-36px text-center mt-30px">
        <span class="c-#19363F inline-block h-100% leading-36px text-15px text-center font-500  bg-#FFFFFF px-23px rounded-95px">
          {{ _t18('home_40') }}
        </span>
      </div>
      <div class="GroupHomeBG mt-30px">
        <p class="c-#FFFFFF text-13px text-center font-400 ">{{ _t18('home_37') }}</p>
        <p class="c-#FFFFFF text-13px text-center font-400 mt-10px leading-19px">{{ _t18('home_38') }}</p>
        <p class="c-#FFFFFF text-13px text-center font-400 mt-10px leading-19px">{{ _t18('home_39') }}</p>
      </div>
    </div>
    <div
      v-else
      class="trade-bg-pc"
    >
      <div class="trade-pc-header">
        <div class="trade-flag">{{ _t18('home_44') }}</div>
        <h2 class="trade-title">{{ _t18('home_36') }}</h2>
        <p class="trade-subtitle">{{ pcDescription }}</p>
      </div>
      <div class="trade-pc-features">
        <div
          class="trade-pc-card"
          v-for="feature in featureList"
          :key="feature.key"
        >
          <div class="trade-pc-icon">
            <img :src="feature.icon" alt="" />
          </div>
          <div class="trade-pc-cardTitle">{{ _t18(feature.titleKey) }}</div>
          <div class="trade-pc-cardDesc">{{ _t18(feature.descKey) }}</div>
        </div>
      </div>
      <button class="trade-pc-btn" @click="onClick('/trade')">
        {{ _t18('home_40') }}
      </button>
      <div class="trade-pc-illustration"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.trade_box {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 174px auto 0;
  opacity: 0;
  transform: translateY(36px);
  animation: sectionRise 0.85s cubic-bezier(0.22, 0.61, 0.36, 1) 0.1s forwards;

  .blue_btn_1 {
    margin-top: 41px;
    min-width: 126px;
    padding: 8px 34px;
    position: relative;
    height: 32px;
    line-height: 30px;
    border-radius: 14px;
    background: linear-gradient(80deg, rgba(28, 255, 155, 1), rgba(130, 63, 245, 1));
    padding: 1px;
    font-weight: 500;
    font-size: 14px;
    text-align: center;
    .blue_btn_1-border {
      background: #08090a;
      border-radius: 14px;
      height: 100%;
      width: 100%;
    }
  }
  .trade_1 {
    margin-top: 36px;
    font-weight: 600;
    font-size: 53px;
  }
  .trade_2 {
    margin-top: 15px;
    p {
      font-weight: 400;
      font-size: 14px;
      color: #534c5f;
      line-height: 26px;
    }
  }
  .trade_btn {
    margin-top: 20px;
    padding: 17px 42px;
    cursor: pointer;
  }
  .trade_3 {
    margin-top: 35px;
    font-weight: 500;
    font-size: 14px;
  }
}
.trade_pc {
  width: 100%;
  max-width: 1680px;
  padding: 0 32px;
}
.trade_mobile {
  width: 350px;
  // background-color: #FFF;

  // height: 667px;
  // background: url('@/assets/imgs/tradeBg_m.png') no-repeat;
  // background-size: 100% 100%;
  margin: 50px auto 0;
  .blue_btn_1 {
    margin-top: 68px;
  }
  .trade_1 {
    font-size: 24px;
  }
  .trade_2 {
    margin-top: 46px;
    p {
      text-align: center;
      font-size: 14px;
    }
  }
  .trade_btn {
    margin-top: 30px;
  }
  .trade_3 {
    margin-top: 20px;
    font-size: 14px;
    text-align: center;
  }
}
.trade-bg{
  width: 100%;
  height: 965px;
  background: radial-gradient( 33% 33% at 27% 75%, #0D2329 0%, #0D2329 100%), radial-gradient( 33% 33% at 27% 75%, #1144BA 0%, #0D2329 100%);
  border-radius: 15px;
  position: relative;
  overflow: hidden;
  animation: auroraShift 10s ease-in-out infinite alternate;
  .trade-bg-content{
    height: 150px;
    background: rgba(255,255,255,0.06);
    box-shadow: inset 0px 0 4px 0px rgba(255,255,255,0.04), 0px 11 8px -4px rgba(0,0,0,0.05), 0px 6 4px -4px rgba(0,0,0,0.05);
    border-radius: 15px 15px 15px 15px;
    border: 1px solid rgba(255,255,255,0.02);
    opacity: 0;
    transform: translateY(22px);
    animation: cardLift 0.7s ease-out forwards;

    &:nth-of-type(1) { animation-delay: 0.32s; }
    &:nth-of-type(2) { animation-delay: 0.42s; }
    &:nth-of-type(3) { animation-delay: 0.52s; }
  }
  .GroupHomeBG{
    width: 100%;
    height: 291px;
    background: url('@/assets/imgs/GroupHome.png') no-repeat;
    background-size: 100% 100%;
    opacity: 0;
    transform: translateY(24px);
    animation: featureReveal 0.8s ease-out 0.6s forwards;
  }
}
.trade-bg-pc {
  width: 100%;
  min-height: 640px;
  border-radius: 34px;
  padding: 78px 88px 140px;
  background: linear-gradient(185deg, #071726 0%, #15345b 46%, #0a4f94 100%);
  position: relative;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(7, 24, 45, 0.38);
  display: flex;
  flex-direction: column;
  gap: 48px;
  align-items: center;
  opacity: 0;
  transform: translateY(32px) scale(0.97);
  animation: panelReveal 0.85s cubic-bezier(0.22, 0.61, 0.36, 1) 0.18s forwards;
}
.trade-pc-header {
  text-align: center;
  color: #fff;
  max-width: 760px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  opacity: 0;
  transform: translateY(24px);
  animation: fadeCascade 0.75s ease-out 0.28s forwards;
}
.trade-flag {
  display: inline-flex;
  align-self: center;
  padding: 6px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.12);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.trade-title {
  margin: 0;
  font-size: 44px;
  font-weight: 600;
}
.trade-subtitle {
  margin: 0;
  font-size: 16px;
  line-height: 26px;
  color: rgba(255, 255, 255, 0.75);
}
.trade-pc-features {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;
}
.trade-pc-card {
  padding: 30px;
  border-radius: 22px;
  background: rgba(18, 40, 70, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 0 60px rgba(255, 255, 255, 0.05), 0 24px 40px rgba(4, 18, 32, 0.4);
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: #fff;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  opacity: 0;
  transform: translateY(28px) scale(0.95);
  animation: cardPop 0.72s cubic-bezier(0.22, 0.68, 0.25, 1.05) forwards;
}
.trade-pc-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 32px 52px rgba(4, 18, 32, 0.48);
}
.trade-pc-card:nth-child(1) { animation-delay: 0.4s; }
.trade-pc-card:nth-child(2) { animation-delay: 0.5s; }
.trade-pc-card:nth-child(3) { animation-delay: 0.6s; }
.trade-pc-icon img {
  width: 44px;
  height: 44px;
}
.trade-pc-cardTitle {
  font-size: 18px;
  font-weight: 600;
}
.trade-pc-cardDesc {
  font-size: 14px;
  line-height: 24px;
  color: rgba(255, 255, 255, 0.75);
}
.trade-pc-btn {
  padding: 15px 44px;
  border: none;
  border-radius: 999px;
  font-size: 16px;
  font-weight: 600;
  color: #12324a;
  background: linear-gradient(140deg, #ffffff 0%, #d3e6ff 100%);
  box-shadow: 0 20px 34px rgba(12, 33, 52, 0.35);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(18px);
  animation: buttonLift 0.6s ease-out 0.68s forwards;
}
.trade-pc-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, rgba(255, 255, 255, 0) 10%, rgba(255, 255, 255, 0.55) 45%, rgba(255, 255, 255, 0) 75%);
  transform: translateX(-120%);
  animation: buttonShimmer 2.8s ease-in-out 1.2s infinite;
}
.trade-pc-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 28px 42px rgba(12, 33, 52, 0.4);
}
.trade-pc-illustration {
  position: absolute;
  bottom: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: 1080px;
  max-width: 110%;
  height: 420px;
  background: url('@/assets/imgs/homegea.png') no-repeat;
  background-size: contain;
  background-position: center bottom;
  pointer-events: none;
  opacity: 0.95;
  animation: illustrationParallax 12s ease-in-out 0.8s infinite alternate;
}

@keyframes sectionRise {
  from {
    opacity: 0;
    transform: translateY(36px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes auroraShift {
  0% {
    background-position: 0% 50%;
    filter: blur(0);
  }
  50% {
    background-position: 100% 50%;
    filter: blur(2px);
  }
  100% {
    background-position: 0% 50%;
    filter: blur(0);
  }
}

@keyframes cardLift {
  0% {
    opacity: 0;
    transform: translateY(24px) scale(0.95);
  }
  60% {
    opacity: 1;
    transform: translateY(-6px) scale(1.02);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes featureReveal {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes panelReveal {
  0% {
    opacity: 0;
    transform: translateY(32px) scale(0.94);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes fadeCascade {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes cardPop {
  0% {
    opacity: 0;
    transform: translateY(28px) scale(0.92);
  }
  60% {
    opacity: 1;
    transform: translateY(-6px) scale(1.03);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes buttonLift {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes buttonShimmer {
  0% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(120%);
  }
}

@keyframes illustrationParallax {
  0% {
    transform: translate(-50%, 0) scale(1);
  }
  50% {
    transform: translate(-52%, -6px) scale(1.02);
  }
  100% {
    transform: translate(-50%, 0) scale(1);
  }
}
</style>
