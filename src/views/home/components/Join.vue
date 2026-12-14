<script setup>
import { Plus } from '@element-plus/icons-vue'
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
    :class="isMobile ? 'join_mobile' : 'join_pc'"
    class="join_box"
  >
    <div class="join-content" :class="{ 'is-pc': !isMobile }">
      <div class="join_1 c-#75868C text-19px text-center font-500">
        <p>{{ _t18('home_24') }}</p>
        <p>{{ _t18('home_25') }}</p>
      </div>
      <div class="join_list">
        <div class="j_item">
          <span>{{ _t18('home_27') }}</span>
          <el-icon><Plus /></el-icon>
        </div>
        <div class="j_item">
          <span>{{ _t18('home_28') }}</span>
          <el-icon><Plus /></el-icon>
        </div>
        <div class="j_item">
          <span>{{ _t18('home_29') }}</span>
          <el-icon><Plus /></el-icon>
        </div>
        <div class="j_item">
          <span>{{ _t18('home_30') }}</span>
          <el-icon><Plus /></el-icon>
        </div>
      </div>
      <div class="join-summary mt-76px">
        <p class="c-#19363F text-19px text-center font-500 ">LV {{ _t18('home_31') }}</p>
        <!-- <p class="c-#56C334 text-23px text-center font-bold mt-10px leading-normal">LV $ 1</p> -->
        <p class="mt-30px h-41px text-center"  @click="onClick('/coinIssuance')">
          <span class="bg-#19363F inline-block c-#FFFFFF px-23px h-100% leading-41px text-15px text-center font-500 rounded-95px">{{ _t18('home_32') }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.join_box {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  position: relative;
  opacity: 0;
  transform: translateY(32px);
  animation: joinRise 0.85s cubic-bezier(0.22, 0.61, 0.36, 1) 0.15s forwards;

  &::before {
    content: '';
    position: absolute;
    inset: -40px -60px;
    background: radial-gradient(60% 45% at 50% 0%, rgba(56, 137, 205, 0.12), transparent 70%);
    opacity: 0;
    pointer-events: none;
    animation: joinGlow 2s ease-out 0.35s forwards;
  }
  .join-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 48px;
    opacity: 0;
    transform: translateY(18px);
    animation: joinContentFade 0.75s ease-out 0.25s forwards;
  }
  .join-content.is-pc {
    max-width: 1080px;
    background: #fff;
    border-radius: 32px;
    padding: 72px 120px 88px;
    box-shadow: 0 32px 80px rgba(18, 62, 89, 0.08);
    border: 1px solid rgba(203, 220, 228, 0.45);
  }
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
    font-size: 14px;
    text-align: center;
    .blue_btn_1-border {
      background: #08090a;
      border-radius: 14px;
      height: 100%;
      width: 100%;
    }
  }
  .join_1 {
    margin-top: 20px;
    p {
      font-weight: 600;
      font-size: 53px;
      text-align: center;
    }
  }
  .join_2 {
    margin-top: 47px;
    font-weight: 400;
    font-size: 16px;
    color: #a0a0b8;
  }
  .join_list {
    margin-top: 85px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    .j_item {
      width: 700px;
      height: 60px;
      padding: 0 19px;
      color:#19363F;
      background: rgba(25,54,63,0.02);
      box-shadow: inset 0px 0 4px 0px rgba(25,54,63,0.04);
      border-radius: 15px 15px 15px 15px;
      border: 1px solid rgba(25,54,63,0.02);
      display: flex;
      align-items: center;
      justify-content: space-between;
      opacity: 0;
      transform: translateX(-20px);
      animation: listSlide 0.6s ease-out forwards;
      transition: transform 0.2s ease, box-shadow 0.2s ease;

      &:nth-child(1) { animation-delay: 0.36s; }
      &:nth-child(2) { animation-delay: 0.44s; }
      &:nth-child(3) { animation-delay: 0.52s; }
      &:nth-child(4) { animation-delay: 0.6s; }

      &:hover {
        transform: translateX(-6px);
        box-shadow: inset 0 0 6px rgba(25, 54, 63, 0.08), 0 12px 24px rgba(18, 62, 83, 0.12);
      }
      span {
        font-size: 13px;
      }
    }
  }
  .join_3 {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .text_1 {
      font-weight: 500;
      font-size: 24px;
    }
    .text_2 {
      margin-top: 15px;
      font-weight: 500;
      font-size: 18px;
      color: #7285eb;
    }
    .join_btn {
      margin-top: 15px;
      padding: 17px 42px;
      cursor: pointer;
    }
  }
  .join-summary {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    opacity: 0;
    transform: translateY(22px);
    animation: summaryPop 0.7s ease-out 0.58s forwards;
  }
}
.join_pc {
  margin-top: 50px;
  .join_1 {
    margin-top: 0;
    p {
      font-size: 48px;
      line-height: 1.25;
    }
  }
  .join_list {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px 22px;
    margin-top: 32px;
    .j_item {
      width: 100%;
      height: 72px;
      padding: 0 28px;
      font-size: 14px;
      justify-content: space-between;
    }
  }
  .join-summary {
    margin-top: 24px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }
  .join-summary p:nth-child(1) {
    font-size: 20px;
  }
  .join-summary p:nth-child(2) {
    font-size: 28px;
  }
}
.join_mobile {
  width: 350px;
  // margin: 121px auto 0;
  .join-content {
    padding: 0;
    gap: 40px;
  }
  .join_1 {
    p {
      font-size: 22px;
      line-height: 35px;
    }
  }
  .join_2 {
    margin-top: 30px;
    text-align: center;
    font-size: 14px;
  }
  .join_3 {
    margin-top: 9px;
    width: 350px;
    height: 231px;
    background: url('@/assets/imgs/joinBg.png') no-repeat;
    background-size: 100% 100%;
  }
  .join_list {
    margin-top: 37px;
    .j_item {
      width: 350px;
      height: 46px;
      span {
        font-size: 13px;
      }
    }
  }
}

@keyframes joinRise {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes joinGlow {
  0% { opacity: 0; }
  60% { opacity: 1; }
  100% { opacity: 0.3; }
}

@keyframes joinContentFade {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes listSlide {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes summaryPop {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  70% {
    opacity: 1;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
