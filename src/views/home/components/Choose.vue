<script setup>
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
const chooseList = [
  {
    img: new URL('@/assets/imgs/OwnYour.png', import.meta.url).href,
    pcimg: new URL('@/assets/imgs/OwnYour.png', import.meta.url).href,
    title: 'home_1',
    intro: 'home_2',
  },

  {
    img: new URL('@/assets/imgs/OwnYour4.png', import.meta.url).href,
    pcimg: new URL('@/assets/imgs/OwnYour4.png', import.meta.url).href,

    title: 'home_3',
    intro: 'home_4',
  },
  {
    img: new URL('@/assets/imgs/OwnYour3.png', import.meta.url).href,
    pcimg: new URL('@/assets/imgs/OwnYour3.png', import.meta.url).href,
    title: 'home_5',
    intro: 'home_6',
  },
  {
    img: new URL('@/assets/imgs/OwnYour2.png', import.meta.url).href,
    pcimg: new URL('@/assets/imgs/OwnYour2.png', import.meta.url).href,
    title: 'home_7',
    intro: 'home_8',
  },
]

const timelineList = [
  {
    title: 'home_12',
    intro: 'home_13',
  },
  {
    title: 'home_14',
    intro: 'home_16',
  },
  {
    title: 'home_17',
    intro: 'home_18',
  },
]
</script>

<template>
  <div
    :class="isMobile ? 'choose_mobile' : 'choose_pc'"
    class="choose_box bg-#FFF"
  >

    <div
      :class="[
        'choose_header',
        isMobile ? 'choose_header--mobile' : 'choose_header--pc',
      ]"
    >
      <div class="choose_headline c-#19363F font-bold text-19px">
        {{ _t18('home_10') }}
      </div>
      <div class="choose_subtitle c-#687B81 text-11px mt-23px">
        {{ _t18('home_11') }}
      </div>
    </div>

    <template v-if="isMobile">
      <div
        class="choose_card-mobile bg-#FAFBFB h-240px mt-32px mx-15px"
        v-for="(item, index) in chooseList"
        :key="index"
      >
        <img :src="item.img" alt="" class="w-100% h-137px" />
        <div class="c-#19363F ml-15px mt-15px font-bold text-15px text-left">{{ _t18(item.title) }}</div>
        <div class="c-#687B81 ml-15px mt-19px text-11px text-left leading-19px">{{ _t18(item.intro) }}</div>
      </div>
    </template>
    <div v-else class="choose_grid">
      <div class="choose_grid-card" v-for="(item, index) in chooseList" :key="index">
        <div class="choose_card-image">
          <img :src="item.pcimg" alt="" />
        </div>
        <div class="choose_card-body">
          <div class="choose_card-title">{{ _t18(item.title) }}</div>
          <div class="choose_card-desc">{{ _t18(item.intro) }}</div>
        </div>
      </div>
    </div>

    <div class="choose_1 c-#19363F">{{ _t18('home_10') }}</div>
    <template v-if="isMobile">
      <div class="px-20px w-100% mt-32px">
        <div class="w-100% h-237px bg-#FAFBFB  bghonme pt-170px pl-16px">
          <div class="c-#19363F font-bold text-13px text-left ">{{ _t18('home_42') }}</div>
          <div class="c-#849398 text-9px mt-10px text-left">{{ _t18('home_43') }}</div>
        </div>
      </div>
      <div class="choose_timeline-mobile-wrap w-100% mt-32px px-15px">
        <div
          class="choose_timeline-mobile"
          v-for="(item, index) in timelineList"
          :key="index"
        >
          <div class="choose_timeline-mobile-axis">
            <div class="dot"></div>
            <div
              class="line"
              :class="{ 'line--last': index === timelineList.length - 1 }"
            ></div>
          </div>
          <div class="choose_timeline-mobile-content">
            <p class="title">{{ _t18(item.title) }}</p>
            <p class="desc">{{ _t18(item.intro) }}</p>
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="choose_feature-pc">
        <div class="choose_feature-left">
          <div
            class="choose_timeline-pc"
            v-for="(item, index) in timelineList"
            :key="index"
          >
            <div class="choose_timeline-dot"></div>
            <div
              class="choose_timeline-line"
              v-if="index !== timelineList.length - 1"
            ></div>
            <div class="choose_timeline-content">
              <div class="choose_timeline-title">{{ _t18(item.title) }}</div>
              <div class="choose_timeline-desc">{{ _t18(item.intro) }}</div>
            </div>
          </div>
        </div>
        <div class="choose_feature-right">
          <div class="choose_feature-card">
            <div class="choose_feature-illustration bghonme"></div>
            <div class="choose_feature-cardText">
              <div class="choose_feature-cardTitle">{{ _t18('home_42') }}</div>
              <div class="choose_feature-cardDesc">
                {{ _t18('home_43') }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

  </div>
</template>

<style scoped lang="scss">
.choose_box {
  max-width: 1653px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  position: relative;
  opacity: 0;
  transform: translateY(32px);
  animation: sectionFadeIn 0.85s cubic-bezier(0.22, 0.61, 0.36, 1) 0.1s forwards;

  &::after {
    content: '';
    position: absolute;
    inset: -60px -80px;
    background: radial-gradient(70% 50% at 50% 0%, rgba(41, 121, 164, 0.1), transparent 75%);
    pointer-events: none;
    opacity: 0;
    animation: sectionGlow 2.2s ease-out 0.4s forwards;
  }
  .blue_btn_1 {
    margin-top: 41px;
    min-width: 232px;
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
  .choose_1 {
    font-weight: 600;
    font-size: 53px;
    margin-top: 26px;
  }
  .choose_2 {
    font-weight: 400;
    font-size: 18px;
    color: #a0a0b8;
    margin-top: 27px;
  }
  .choose_list {
    display: flex;
    justify-content: space-between;
    margin-top: 73px;
    gap: 20px;
    margin-bottom: 100px;
    .list_item {
      width: 280px;
      height: 301px;
      background: #0a021a;
      box-shadow: inset 0px 0px 16px 5px rgba(103, 47, 223, 0.12);
      border-radius: 10px;
      padding: 30px 32px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-between;
      img {
        width: 83px;
        height: auto;
      }
      .list_title {
        font-weight: 500;
        font-size: 20px;
      }
      .list_intro {
        font-weight: 400;
        font-size: 14px;
        color: #a0a0b8;
      }
    }
  }
  .choose_3 {
    display: flex;
    justify-content: space-between;
    margin-top: 48px;
    gap: 20px;
    .item_1 {
      width: 740px;
      height: 380px;
    }
    .item_2 {
      width: 400px;
      height: 380px;
    }
  }
  .choose_4 {
    margin-top: 20px !important;
  }
  .ys_btn {
    margin-top: 68px;
    padding: 17px 58px;
    cursor: pointer;
  }
  .choose_header {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    opacity: 0;
    transform: translateY(18px);
    animation: headerDrift 0.7s ease-out 0.2s forwards;
  }
  .choose_headline {
    font-size: 40px;
    font-weight: 700;
    text-align: left;
    width: 100%;
    position: relative;
    display: inline-flex;
    align-items: center;

    &::after {
      content: '';
      height: 3px;
      flex: 1;
      margin-left: 16px;
      background: linear-gradient(90deg, rgba(25, 54, 63, 0.55), rgba(25, 54, 63, 0));
      transform: scaleX(0);
      transform-origin: left;
      animation: headlineUnderline 0.8s ease-out 0.45s forwards;
    }
  }
  .choose_subtitle {
    font-size: 16px;
    line-height: 26px;
    color: #4a6671;
    text-align: left;
    max-width: 420px;
    margin-top: 18px;
    opacity: 0;
    transform: translateY(20px);
    animation: subtitleFade 0.75s ease-out 0.32s forwards;
  }
  .choose_grid {
    margin-top: 32px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
    width: 100%;
  }
  .choose_grid-card {
    display: flex;
    flex-direction: column;
    padding: 32px;
    border-radius: 28px;
    background: linear-gradient(140deg, rgba(255, 255, 255, 0.92) 0%, rgba(241, 247, 248, 0.92) 100%);
    box-shadow: 0 24px 50px rgba(16, 47, 63, 0.08);
    border: 1px solid rgba(203, 220, 227, 0.5);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    opacity: 0;
    transform: translateY(24px) scale(0.96);
    animation: cardLift 0.72s cubic-bezier(0.22, 0.68, 0.25, 1.05) forwards;

    &:nth-child(1) { animation-delay: 0.38s; }
    &:nth-child(2) { animation-delay: 0.48s; }
    &:nth-child(3) { animation-delay: 0.58s; }
    &:nth-child(4) { animation-delay: 0.68s; }
  }
  .choose_grid-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 32px 60px rgba(16, 47, 63, 0.12);
  }
  .choose_card-image {
    width: 100%;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
  }
  .choose_card-image img {
    width: 100%;
    height: auto;
    object-fit: cover;
    animation: imageFloat 7s ease-in-out 0.6s infinite alternate;
  }
  .choose_card-body {
    margin-top: 28px;
    text-align: left;
  }
  .choose_card-title {
    font-size: 22px;
    font-weight: 600;
    color: #19363f;
  }
  .choose_card-desc {
    margin-top: 12px;
    font-size: 16px;
    line-height: 26px;
    color: #4a6671;
  }
}
.choose_pc {
  .choose_header {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 40px;
  }
  .choose_subtitle {
    margin-top: 0;
    text-align: right;
    max-width: 520px;
  }
  .choose_feature-pc {
    margin-top: 56px;
    width: 100%;
    display: flex;
    align-items: stretch;
    gap: 40px;
  }
  .choose_feature-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 36px;
  }
  .choose_timeline-pc {
    position: relative;
    padding-left: 84px;
    min-height: 110px;
    opacity: 0;
    transform: translateX(-26px);
    animation: timelineSlide 0.65s ease-out forwards;

    &:nth-child(1) { animation-delay: 0.52s; }
    &:nth-child(2) { animation-delay: 0.64s; }
    &:nth-child(3) { animation-delay: 0.76s; }
  }
  .choose_timeline-dot {
    position: absolute;
    left: 0;
    top: 0;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: radial-gradient(58% 58% at 30% 30%, #49b3c7 0%, #0c2c3a 100%);
    box-shadow: 0 18px 40px rgba(9, 35, 49, 0.35);
  }
  .choose_timeline-line {
    position: absolute;
    left: 23px;
    top: 52px;
    bottom: -36px;
    width: 2px;
    background-image: repeating-linear-gradient(
      to bottom,
      rgba(80, 110, 122, 0.45) 0,
      rgba(80, 110, 122, 0.45) 12px,
      rgba(80, 110, 122, 0.1) 12px,
      rgba(80, 110, 122, 0.1) 24px
    );
  }
  .choose_timeline-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .choose_timeline-title {
    font-size: 20px;
    font-weight: 600;
    color: #1a3742;
  }
  .choose_timeline-desc {
    font-size: 16px;
    line-height: 26px;
    color: #516b75;
    max-width: 420px;
  }
  .choose_feature-right {
    flex: 1;
    display: flex;
    align-items: stretch;
  }
  .choose_feature-card {
    flex: 1;
    border-radius: 32px;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(238, 246, 249, 0.95) 100%);
    box-shadow: 0 28px 60px rgba(16, 47, 63, 0.12);
    display: flex;
    flex-direction: column;
    padding: 36px 40px 40px;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: translateY(28px) scale(0.95);
    animation: featureReveal 0.8s ease-out 0.58s forwards;
  }
  .choose_feature-illustration {
    position: absolute;
    inset: 0;
    opacity: 0.75;
    background-size: cover;
    background-position: center;
  }
  .choose_feature-cardText {
    position: relative;
    margin-top: auto;
    max-width: 360px;
  }
  .choose_feature-cardTitle {
    font-size: 24px;
    font-weight: 600;
    color: #1a3742;
  }
  .choose_feature-cardDesc {
    margin-top: 14px;
    font-size: 16px;
    line-height: 26px;
    color: #4c6973;
  }
  .choose_3 {
    .fs-22 {
      font-weight: 600;
      font-size: 22px;
    }
    .fs-16-blue {
      font-weight: 400;
      font-size: 16px;
      color: #a0a0b8;
    }
    .fs-60 {
      font-weight: 600;
      font-size: 26px;
    }
    .chooseBg_1 {
      background: url('@/assets/imgs/chooseBg1.png') no-repeat;
      background-size: 100% 100%;
      padding: 117px 20px 20px 352px;
      .text_1 {
        margin-top: 10px;
      }
    }
    .chooseBg_2 {
      background: url('@/assets/imgs/chooseBg2.png') no-repeat;
      background-size: 100% 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 50px 20px;
      > div:nth-child(2) {
        margin-left: 20px;
      }
    }
    .chooseBg_3 {
      background: url('@/assets/imgs/chooseBg3.png') no-repeat;
      background-size: 100% 100%;
      text-align: center;
      position: relative;
      .text_2 {
        margin-top: 76px;
      }
      .text_3 {
        position: absolute;
        bottom: 13px;
        left: 20px;
        right: 20px;
      }
    }
    .chooseBg_4 {
      background: url('@/assets/imgs/chooseBg4.png') no-repeat;
      background-size: 100% 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      .text_4 {
        margin-left: 129px;
      }
      .right {
        margin-right: 68px;
        max-width: 320px;
        text-align: left;
        .text_5 {
          margin-bottom: 10px;
        }
      }
    }
  }
}
.choose_mobile {
  // max-width: 350px;
  text-align: center;
  .choose_header {
    align-items: center;
    gap: 12px;
  }
  .choose_headline {
    text-align: center;
  }
  .choose_subtitle {
    text-align: center;
    max-width: 100%;
  }
  .blue_btn_1 {
    margin-top: 13px;
  }
  .choose_1 {
    font-size: 24px;
  }
  .choose_2 {
    font-size: 14px;
    margin-top: 10px;
  }
  .choose_list {
    margin-top: 53px;
    margin-bottom: 60px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    .list_item {
      width: 320px;
      height: 238px;
      .list_intro {
        text-align: left;
      }
    }
  }
  .choose_3 {
    display: flex;
    flex-direction: column;
    width: 351px;
    margin: 43px auto 0;
    .fs-22 {
      font-weight: 600;
      font-size: 22px;
    }
    .fs-16-blue {
      font-weight: 400;
      font-size: 14px;
      color: #a0a0b8;
    }
    .fs-60 {
      font-weight: 600;
      font-size: 20px;
    }
    .chooseBg_1 {
      width: 351px;
      height: 425px;
      background: url('@/assets/imgs/chooseBg1_m.png') no-repeat;
      background-size: 100% 100%;
      .text_m1 {
        margin-top: 320px;
      }
      .text_1 {
        margin-top: 10px;
      }
    }
    .chooseBg_2 {
      width: 351px;
      height: 300px;
      background: url('@/assets/imgs/chooseBg3_m.png') no-repeat;
      background-size: 100% 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 45px 40px;
    }
    .chooseBg_3 {
      width: 351px;
      height: 350px;
      background: url('@/assets/imgs/chooseBg2_m.png') no-repeat;
      background-size: 100% 100%;
      text-align: center;
      padding: 0 18px;
      .text_2 {
        margin-top: 240px;
      }
      .text_3 {
        margin-top: 20px;
      }
    }
    .chooseBg_4 {
      width: 351px;
      height: 330px;
      background: url('@/assets/imgs/chooseBg4_m.png') no-repeat;
      background-size: 100% 100%;
      padding: 0 36px;
      .right {
        margin-top: 198px;
        .text_5 {
          margin-bottom: 10px;
        }
      }
    }
  }
  .ys_btn {
    margin-top: 20px;
  }
  .choose_headline {
    text-align: center;
  }
  .choose_subtitle {
    text-align: center;
  }
  .choose_card-mobile {
    border-radius: 16px;
    opacity: 0;
    transform: translateY(24px);
    animation: cardLift 0.65s ease-out forwards;

    &:nth-child(1) { animation-delay: 0.35s; }
    &:nth-child(2) { animation-delay: 0.45s; }
    &:nth-child(3) { animation-delay: 0.55s; }
    &:nth-child(4) { animation-delay: 0.65s; }
  }
  .choose_timeline-mobile-wrap {
    display: flex;
    flex-direction: column;
    // gap: 18px;
  }
  .choose_timeline-mobile {
    display: flex;
    gap: 16px;
    min-height: 96px;
    text-align: left;
    opacity: 0;
    transform: translateX(-20px);
    animation: timelineSlide 0.6s ease-out forwards;

    &:nth-child(1) { animation-delay: 0.58s; }
    &:nth-child(2) { animation-delay: 0.68s; }
    &:nth-child(3) { animation-delay: 0.78s; }
  }
  .choose_timeline-mobile-axis {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .choose_timeline-mobile-axis .dot {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #19363f;
  }
  .choose_timeline-mobile-axis .line {
    width: 2px;
    flex: 1;
    margin-top: 6px;
    background-image: repeating-linear-gradient(
      to bottom,
      rgba(25, 54, 63, 0.35) 0,
      rgba(25, 54, 63, 0.35) 6px,
      rgba(25, 54, 63, 0) 6px,
      rgba(25, 54, 63, 0) 12px
    );
  }
  .choose_timeline-mobile-axis .line.line--last {
    flex: 0;
    height: 18px;
  }
  .choose_timeline-mobile-content .title {
    font-size: 13px;
    font-weight: 600;
    color: #19363f;
  }
  .choose_timeline-mobile-content .desc {
    margin-top: 10px;
    font-size: 11px;
    line-height: 18px;
    color: #687b81;
  }
}
.bghonme{
  background: url('@/assets/imgs/Imagelonge.png') no-repeat;
  background-size: 100% 100%;
}

@keyframes sectionFadeIn {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes sectionGlow {
  0% { opacity: 0; }
  60% { opacity: 1; }
  100% { opacity: 0.35; }
}

@keyframes headerDrift {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes subtitleFade {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes headlineUnderline {
  to {
    transform: scaleX(1);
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

@keyframes imageFloat {
  0% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-12px) scale(1.01);
  }
  100% {
    transform: translateY(0) scale(1);
  }
}

@keyframes timelineSlide {
  from {
    opacity: 0;
    transform: translateX(-24px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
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
</style>
