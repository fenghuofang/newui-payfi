<script setup>
import { useScreen } from '@/hooks/useScreen'
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'

const { isMobile } = useScreen()
const router = useRouter()

const onClick = (path) => {
  if (!path) return
  router.push(path)
}

const scrollToFeatures = () => {
  document.getElementById('home-features')?.scrollIntoView({ behavior: 'smooth' })
}

const stats = [
  { value: '$56.0M', label: 'home_74' },
  { value: '1,247', label: 'home_75' },
  { value: '2,100万', label: 'home_76' },
]

</script>

<template>
  <section class="hero" :class="isMobile ? 'is-mobile' : 'is-pc'">
    <div class="hero-bg" aria-hidden="true">
      <img class="hero-bg__img" src="@/assets/home-v2/hero-bg-slice@2x.png" alt="" />
    </div>

    <div class="hero-inner">
      <div class="hero-copy">
        <div class="hero-badge">
          <i class="hero-badge__dot"></i>
          <span>{{ _t18('home_72') }}</span>
        </div>

        <h1 class="hero-title">
          <span>{{ _t18('home_22') }}</span>
          <span class="hero-title__accent">{{ _t18('home_23') }}</span>
        </h1>

        <p class="hero-desc">{{ _t18('home_41') }}</p>

        <div class="hero-actions">
          <button class="btn primary" type="button" @click="onClick('/trade')">
            {{ _t18('home_52') }}
          </button>
          <button class="btn ghost" type="button" @click="scrollToFeatures">
            {{ _t18('home_53') }}
          </button>
        </div>
      </div>

      <div class="hero-panel">
        <div class="price-shell">
          <img
            class="price-shell__orbit"
            src="@/assets/home-v2/card-orbit.png"
            alt=""
            aria-hidden="true"
          />
          <div class="price-card">
            <div class="price-card__head">
              <div class="price-card__identity">
                <img src="@/assets/home-v2/logo-p.png" alt="" />
                <div>
                  <strong>Pay Fi Token</strong>
                  <em>PF · {{ _t18('home_83') }}</em>
                </div>
              </div>
              <span class="price-card__up">+1.00%</span>
            </div>

            <div class="price-card__quote">
              <strong class="price-card__price">$0.283</strong>
              <span class="price-card__vol">24H $36.4K</span>
            </div>

            <img class="price-card__chart" src="@/assets/home-v2/price-curve.svg" alt="" />
          </div>

          <div class="price-card__btns">
            <button class="pill dark" type="button" @click.stop="onClick('/trade')">
              <img src="@/assets/imgs/BTC.png" alt="" />
              <span class="arrow">→</span>
              <img src="@/assets/home-v2/logo-p.png" alt="" />
              <b>{{ _t18('home_84') }}</b>
            </button>
            <button class="pill light" type="button" @click.stop="onClick('/coinIssuance')">
              <img class="pill__progress" src="@/assets/home-v2/icon-progress.png" alt="" />
              <b>{{ _t18('home_85') }}</b>
            </button>
          </div>
        </div>

        <div class="stats">
          <div class="stats__row">
            <div v-for="item in stats" :key="item.label" class="stats__item">
              <i></i>
              <strong>{{ item.value }}</strong>
              <span>{{ _t18(item.label) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  overflow: hidden;
  background: #ffffff;
}

.hero-bg {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  /* 避开固定顶栏，背景从图标栏下方开始 */
  top: 76px;
  pointer-events: none;
  overflow: hidden;
  background:
    radial-gradient(90% 60% at 12% 18%, rgba(90, 140, 255, 0.14), transparent 62%),
    radial-gradient(70% 50% at 88% 8%, rgba(92, 133, 255, 0.18), transparent 58%);
}

.hero-bg__img {
  position: absolute;
  left: 50%;
  top: 0;
  width: 112%;
  max-width: 820px;
  height: auto;
  transform: translateX(-46%);
  object-fit: contain;
  object-position: top center;
  opacity: 1;
  filter: contrast(1.35) saturate(1.2);
  -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  width: min(100%, 375px);
  margin: 0 auto;
  padding: 100px 16px 24px;
  box-sizing: border-box;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 12px 0 10px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid rgba(54, 89, 223, 0.16);
  box-shadow: 0 4px 14px rgba(54, 89, 223, 0.06);
  color: #3659df;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.hero-badge__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3659df;
  box-shadow: 0 0 0 3px rgba(54, 89, 223, 0.16);
}

.hero-title {
  margin: 16px 0 0;
  font-size: 32px;
  line-height: 1.22;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #101828;

  span {
    display: block;
  }
}

.hero-title__accent {
  background: linear-gradient(100deg, #2f55e0 0%, #4f7cff 48%, #3b6cff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-desc {
  margin: 12px 0 0;
  color: #667085;
  font-size: 13px;
  line-height: 1.65;
  max-width: 343px;
}

.hero-actions {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
}

.btn {
  flex: 1;
  height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  border: none;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.btn.primary {
  color: #fff;
  background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
  box-shadow: 0 10px 22px rgba(54, 89, 223, 0.32);
}

.btn.ghost {
  color: #101828;
  background: #ffffff;
  border: 1px solid #d0d5dd;
}

.hero-panel {
  margin-top: 24px;
}

/* 蓝色圆角外壳套白色圆角卡片 */
.price-shell {
  position: relative;
  padding: 10px 10px 12px;
  border-radius: 24px;
  overflow: hidden;
  background:
    radial-gradient(120% 80% at 80% 20%, rgba(120, 160, 255, 0.28), transparent 55%),
    linear-gradient(165deg, #e8efff 0%, #d7e3ff 48%, #eef3ff 100%);
  border: 1px solid rgba(54, 89, 223, 0.14);
  box-shadow: 0 16px 36px rgba(54, 89, 223, 0.1);
}

.price-shell__orbit {
  position: absolute;
  left: 50%;
  bottom: -8%;
  width: 120%;
  height: auto;
  transform: translateX(-50%);
  object-fit: cover;
  pointer-events: none;
  opacity: 0.9;
  z-index: 0;
}

.price-card {
  position: relative;
  z-index: 1;
  padding: 16px 14px 12px;
  border-radius: 18px;
  background: #ffffff;
  border: 1px solid rgba(54, 89, 223, 0.06);
  box-shadow: 0 8px 24px rgba(15, 40, 90, 0.06);
}

.price-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.price-card__identity {
  display: flex;
  align-items: center;
  gap: 10px;

  img {
    width: 38px;
    height: 38px;
    border-radius: 50%;
  }

  strong {
    display: block;
    font-size: 15px;
    font-weight: 700;
    color: #101828;
  }

  em {
    display: block;
    margin-top: 2px;
    font-style: normal;
    font-size: 12px;
    color: #98a2b3;
  }
}

.price-card__up {
  flex-shrink: 0;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(18, 183, 106, 0.12);
  color: #12b76a;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
}

.price-card__quote {
  margin-top: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}

.price-card__price {
  font-size: 32px;
  line-height: 1;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #101828;
}

.price-card__vol {
  font-size: 12px;
  color: #98a2b3;
  padding-bottom: 4px;
}

.price-card__chart {
  width: 100%;
  margin-top: 6px;
  display: block;
}

.price-card__btns {
  position: relative;
  z-index: 1;
  margin-top: 12px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 0 2px;
}

.pill {
  height: 44px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  cursor: pointer;
  padding: 0 10px;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }

  b {
    font-weight: 700;
    white-space: nowrap;
  }

  .arrow {
    opacity: 0.7;
    font-size: 12px;
  }
}

.pill__progress {
  width: 20px !important;
  height: 20px !important;
  border-radius: 0 !important;
  object-fit: contain;
}

.pill.dark {
  border: none;
  background: #101828;
  color: #fff;
}

.pill.light {
  background: #ffffff;
  color: #101828;
  border: 1px solid rgba(54, 89, 223, 0.22);
}

.stats {
  position: relative;
  margin-top: 12px;
  height: 98px;
  border-radius: 22px;
  overflow: hidden;
  isolation: isolate;
  box-sizing: border-box;
  background: url('@/assets/home-v2/bg-stats-bar.png') center / 100% 100% no-repeat;
  box-shadow: 0 10px 24px rgba(27, 63, 156, 0.22);
}

.stats__row {
  position: relative;
  z-index: 1;
  height: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  padding: 0 6px;
}

.stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #fff;
  position: relative;
  height: 100%;
  padding: 18px 4px 16px;
  box-sizing: border-box;
  gap: 0;

  &:not(:last-child)::after {
    content: '';
    position: absolute;
    right: 0;
    top: 22px;
    bottom: 22px;
    width: 1px;
    background: rgba(255, 255, 255, 0.16);
  }

  i {
    display: block;
    width: 14px;
    height: 2px;
    border-radius: 99px;
    background: #6aa6ff;
    box-shadow: 0 0 5px rgba(106, 166, 255, 0.6);
    flex-shrink: 0;
  }

  strong {
    display: block;
    margin-top: 8px;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.1;
    color: #ffffff;
  }

  span {
    display: block;
    margin-top: 4px;
    font-size: 11px;
    font-weight: 400;
    line-height: 1.2;
    color: rgba(255, 255, 255, 0.64);
  }
}

.is-pc {
  .hero-inner {
    width: min(100%, 1120px);
    padding: 128px 40px 56px;
  }

  .hero-copy {
    max-width: 640px;
  }

  .hero-badge {
    height: 34px;
    font-size: 12px;
    letter-spacing: 0.04em;
  }

  .hero-title {
    margin-top: 20px;
    font-size: 56px;
    line-height: 1.16;
  }

  .hero-desc {
    margin-top: 16px;
    font-size: 16px;
    line-height: 1.7;
    max-width: 560px;
  }

  .hero-actions {
    margin-top: 28px;
    gap: 14px;
  }

  .btn {
    height: 50px;
    padding: 0 28px;
    font-size: 15px;
  }

  .hero-bg {
    top: 76px;
  }

  .hero-bg__img {
    top: 0;
    width: min(100%, 1200px);
    max-width: 1200px;
    transform: translateX(-50%);
    filter: contrast(1.25) saturate(1.12);
  }

  .hero-panel {
    margin-top: 48px;
    width: 100%;
    max-width: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .price-shell {
    margin-top: 0;
    width: 400px;
    max-width: 400px;
    flex: 0 0 400px;
    height: auto;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 12px 12px 14px;
    border-radius: 28px;
  }

  .price-card {
    flex: none;
    padding: 22px 22px 16px;
    border-radius: 20px;
  }

  .price-card__btns {
    margin-top: 14px;
    padding: 0 4px;
  }

  .hero-actions .btn {
    flex: 1;
  }

  .price-card__price {
    font-size: 36px;
  }

  .stats {
    margin-top: 0;
    margin-left: auto;
    width: auto;
    max-width: none;
    flex: 1 1 auto;
    min-width: 0;
    height: 160px;
    min-height: 160px;
    max-height: 160px;
    border-radius: 24px;
    /* PC 不用背景图，避免拉高后变形 */
    background:
      repeating-linear-gradient(
        -28deg,
        transparent 0 18px,
        rgba(140, 180, 255, 0.08) 18px 19px
      ),
      linear-gradient(118deg, #0b1a44 0%, #1a3fad 48%, #2f5fff 100%);
    box-shadow:
      0 14px 32px rgba(27, 63, 156, 0.26),
      inset 0 1px 0 rgba(180, 210, 255, 0.28);
  }

  .stats__row {
    width: 100%;
    height: 100%;
  }

  .stats__item {
    height: 100%;
    padding: 28px 12px;

    &:not(:last-child)::after {
      top: 32px;
      bottom: 32px;
    }
  }

  .stats__item i {
    width: 18px;
    height: 3px;
  }

  .stats__item strong {
    margin-top: 12px;
    font-size: 28px;
  }

  .stats__item span {
    margin-top: 8px;
    font-size: 13px;
  }
}

@media (min-width: 993px) and (max-width: 1180px) {
  .is-pc .hero-inner {
    padding-left: 28px;
    padding-right: 28px;
  }

  .is-pc .hero-title {
    font-size: 44px;
  }

  .is-pc .hero-panel {
    gap: 16px;
  }

  .is-pc .price-shell {
    width: 360px;
    max-width: 360px;
    flex-basis: 360px;
  }

  .is-pc .stats {
    height: 148px;
    min-height: 148px;
    max-height: 148px;
  }

  .is-pc .stats__item strong {
    font-size: 24px;
  }
}
</style>
