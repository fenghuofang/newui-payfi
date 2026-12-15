<script setup>
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'

const router = useRouter()
const go = (path) => path && router.push(path)
const openWallet = () => window.open('https://bkbtc.btcfirwa.fun/#/', '_blank')
</script>

<template>
  <div id="home-features" class="choose">
    <section class="wrap">
      <!-- CORE ENGINE -->
      <header class="hd">
        <p class="hd__label">CORE ENGINE</p>
        <h2 class="hd__title">
          <span>{{ _t18('home_86') }}</span>
          <span>{{ _t18('home_154') }}</span>
        </h2>
      </header>

      <div class="engine-grid">
        <!-- 01 Swap -->
        <article class="mod mod--light" @click="go('/trade')">
          <div class="swap">
            <div class="field">
              <div class="field__top">
                <span>{{ _t18('home_87') }}</span>
                <span class="chip"><img src="@/assets/imgs/BTC.png" alt="" />BTC</span>
              </div>
              <div class="field__val">0.015</div>
            </div>
            <div class="swap__btn"><img src="@/assets/home-v2/swap-arrows.svg" alt="" /></div>
            <div class="field field--out">
              <div class="field__top">
                <span>{{ _t18('home_88') }}</span>
                <span class="chip"><img src="@/assets/home-v2/logo-p.png" alt="" />PF</span>
              </div>
              <div class="field__val field__val--blue">4,281.06</div>
            </div>
          </div>
          <div class="mod__txt">
            <p class="kicker">01 / {{ _t18('home_89') }}</p>
            <h3>{{ _t18('home_90') }}</h3>
            <p class="desc">{{ _t18('home_91') }}</p>
            <span class="cta">{{ _t18('home_92') }}</span>
          </div>
        </article>

        <!-- 02 发币：统一深蓝（图1） -->
        <article class="mod mod--dark" @click="go('/coinIssuance')">
          <div class="launch-visual">
            <img class="launch-visual__chart" src="@/assets/home-v2/fair-launch.svg" alt="" />
            <span class="pill pill--dark">{{ _t18('home_149') }}</span>
            <span class="pill pill--green pill--launch-green">{{ _t18('home_98') }}</span>
          </div>
          <div class="mod__txt mod__txt--dark">
            <p class="kicker kicker--soft">02 / {{ _t18('home_77') }}</p>
            <h3>{{ _t18('home_99') }}</h3>
            <p class="desc">{{ _t18('home_100') }}</p>
            <span class="cta cta--white">{{ _t18('home_101') }}</span>
          </div>
        </article>

        <!-- 03 流动性 -->
        <article class="mod mod--light mod--lp" @click="go('/fluidity')">
          <div class="lp-visual">
            <img class="lp-visual__orbit" src="@/assets/home-v2/liquidity-orbit.svg" alt="" />
            <div class="lp-visual__pair">
              <img src="@/assets/home-v2/logo-p.png" alt="" />
              <i>+</i>
              <img src="@/assets/imgs/BTC.png" alt="" />
            </div>
            <span class="lp-visual__label">{{ _t18('home_102') }}</span>
          </div>
          <div class="mod__txt">
            <p class="kicker">03 / {{ _t18('home_103') }}</p>
            <h3>{{ _t18('home_104') }}</h3>
            <p class="desc">{{ _t18('home_105') }}</p>
            <span class="cta">{{ _t18('home_80') }}</span>
          </div>
        </article>
      </div>

      <!-- ECOSYSTEM -->
      <header class="hd hd--gap">
        <p class="hd__label">ECOSYSTEM UNIVERSE</p>
        <h2 class="hd__title">
          <span>{{ _t18('home_106') }}</span>
          <span>{{ _t18('home_155') }}</span>
        </h2>
      </header>

      <!-- BTC Market -->
      <article class="mod mod--market market" @click="go('/trade')">
        <div class="market__head">
          <div class="market__brand">
            <span class="market__icon"></span>
            <div>
              <strong>BTC Market</strong>
              <em>{{ _t18('home_107') }}</em>
            </div>
          </div>
          <button class="market__go" type="button">{{ _t18('home_108') }}</button>
        </div>
        <div class="market__quote">
          <img src="@/assets/imgs/BTC.png" alt="" />
          <b>$96,420.50</b>
          <span class="up">+2.84%</span>
          <span class="vol">24H $1.84B</span>
        </div>
        <img class="market__chart" src="@/assets/home-v2/btc-market-chart.svg" alt="" />
        <div class="market__pairs">
          <div class="pair-box">
            <img src="@/assets/imgs/BTC.png" alt="" />
            <span>BTC / USDT</span>
            <strong class="green">+2.84%</strong>
          </div>
          <div class="pair-box">
            <img src="@/assets/home-v2/logo-p.png" alt="" />
            <span>PF / BTC</span>
            <strong class="green">+1.00%</strong>
          </div>
        </div>
      </article>

      <div class="eco-grid">
        <!-- GameFi -->
        <article class="mod mod--white">
          <div class="media">
            <img src="@/assets/home-v2/gamefi.svg" alt="" />
            <span class="pill pill--glass left">
              <i class="pill__dot" aria-hidden="true"></i>
              {{ _t18('home_109') }}
            </span>
            <span class="pill pill--glass right">{{ _t18('home_110') }}</span>
          </div>
          <div class="mod__txt row">
            <span class="mini-ico"></span>
            <div>
              <p class="kicker">GAMEFI - {{ _t18('home_111') }}</p>
              <h3>{{ _t18('home_112') }}</h3>
              <p class="desc">{{ _t18('home_113') }}</p>
            </div>
          </div>
        </article>

        <!-- 跨境 -->
        <article class="mod mod--white mod--borderless">
          <div class="media media--light">
            <img src="@/assets/home-v2/cross-border.svg" alt="" />
            <span class="pill pill--white pill--ink left">HKG ⇄ SIN</span>
            <span class="pill pill--white right">{{ _t18('home_114') }}</span>
          </div>
          <div class="mod__txt row">
            <span class="mini-ico mini-ico--globe"></span>
            <div>
              <p class="kicker">BORDERLESS PORT · {{ _t18('home_115') }}</p>
              <h3>{{ _t18('home_116') }}</h3>
              <p class="desc">{{ _t18('home_117') }}</p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- AI：全宽铺满（图1） -->
    <section class="ai">
      <div class="ai__orbit" aria-hidden="true"></div>
      <div class="ai__inner">
        <p class="ai__label">AI FENGSHUI COMMERCE</p>
        <h2 class="ai__title">
          <span>{{ _t18('home_118') }}</span>
          <span>{{ _t18('home_156') }}</span>
        </h2>
        <p class="ai__desc">{{ _t18('home_119') }}</p>
        <img class="ai__img" src="@/assets/home-v2/ai-compass.svg" alt="" />
        <div class="ai__bar">
          <div>
            <em>{{ _t18('home_120') }}</em>
            <strong>{{ _t18('home_121') }}</strong>
          </div>
          <div>
            <em>{{ _t18('home_122') }}</em>
            <strong>98.4%</strong>
          </div>
          <div>
            <em>{{ _t18('home_123') }}</em>
            <strong>{{ _t18('home_124') }}</strong>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap wrap--tail">
      <!-- 大象钱包 -->
      <article class="mod mod--wallet wallet" @click="openWallet">
        <div class="wallet__icons">
          <div class="wallet__brand">
            <img class="wallet__logo" src="@/assets/home-v2/icon-elephant.svg" alt="" />
            <span>{{ _t18('home_153') }}</span>
          </div>
          <div class="wallet__bridge" aria-hidden="true">
            <i></i>
            <b></b>
            <i></i>
          </div>
          <div class="wallet__brand">
            <img class="wallet__logo" src="@/assets/home-v2/logo-p.png" alt="" />
            <span>Pay Fi</span>
          </div>
        </div>
        <h3>{{ _t18('home_125') }}</h3>
        <p>{{ _t18('home_126') }}</p>
        <div class="wallet__stats">
          <div>
            <strong>{{ _t18('home_127') }}</strong>
            <span>BTC & EVM</span>
          </div>
          <div>
            <strong>{{ _t18('home_128') }}</strong>
            <span>{{ _t18('home_129') }}</span>
          </div>
          <div>
            <strong>2,100万</strong>
            <span>{{ _t18('home_150') }}</span>
          </div>
        </div>
        <button type="button">{{ _t18('home_130') }}</button>
      </article>
    </section>
  </div>
</template>

<style scoped lang="scss">
.choose {
  width: 100%;
}

.wrap {
  width: 100%;
  max-width: 375px;
  margin: 0 auto;
  padding: 8px 16px 12px;
  box-sizing: border-box;

  &--tail {
    padding-top: 0;
    padding-bottom: 4px;
  }
}

.hd {
  margin: 20px 0 14px;

  &--gap {
    margin-top: 28px;
  }
}

.hd__label {
  margin: 0;
  color: #3659df;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hd__title {
  margin: 8px 0 0;
  color: #0f172a;
  font-size: 26px;
  line-height: 1.3;
  font-weight: 800;

  span {
    display: block;
  }
}

.mod {
  margin-top: 12px;
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
}

.mod--light {
  /* 蓝色圆角外壳，内部白色框 */
  background:
    radial-gradient(90% 60% at 85% 8%, rgba(120, 160, 255, 0.22), transparent 55%),
    linear-gradient(165deg, #e8efff 0%, #dbe7ff 45%, #eef3ff 100%);
  border: 1px solid rgba(54, 89, 223, 0.14);
  box-shadow: 0 12px 28px rgba(16, 40, 90, 0.06);
}

.mod--white {
  background: #fff;
  border: 1px solid #e7eef9;
  box-shadow: 0 12px 28px rgba(16, 40, 90, 0.06);
}

.mod--market {
  background: linear-gradient(180deg, #f7faff 0%, #ffffff 55%);
  border: 1px solid #dbe6fb;
  box-shadow:
    0 0 0 1px rgba(232, 239, 255, 0.9),
    0 12px 28px rgba(54, 89, 223, 0.08);
}

.mod--wallet {
  border: 1px solid #dae6fc;
  box-sizing: border-box;
  background: linear-gradient(160deg, #f8faff 8.49%, #edf3ff 91.51%);
  box-shadow: 0px 12px 28px #2642b810, 0px 1px #ffffff inset;
}

.mod--dark {
  background:
    radial-gradient(70% 45% at 70% 18%, rgba(54, 89, 223, 0.22), transparent 70%),
    linear-gradient(180deg, #121a33 0%, #0b1120 48%, #0a0f1c 100%);
  box-shadow: 0 14px 30px rgba(8, 16, 40, 0.28);
}

.swap {
  position: relative;
  padding: 14px 14px 10px;
}

.field {
  background: #ffffff;
  border-radius: 20px;
  padding: 14px 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 20px rgba(54, 89, 223, 0.08);

  &--out {
    border: 1.5px solid rgba(54, 89, 223, 0.28);
  }

  & + .field,
  & + .swap__btn + .field {
    margin-top: 0;
  }
}

.field__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #98a2b3;
  font-size: 12px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px 0 6px;
  border-radius: 999px;
  background: #f2f4f7;
  color: #0f172a;
  font-size: 13px;
  font-weight: 700;

  img {
    width: 20px;
    height: 20px;
    border-radius: 50%;
  }
}

.field__val {
  margin-top: 10px;
  font-size: 30px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: #0f172a;
  line-height: 1;

  &--blue {
    color: #3659df;
  }
}

.swap__btn {
  width: 42px;
  height: 42px;
  margin: -12px auto;
  border-radius: 50%;
  background: #3659df;
  border: 4px solid #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  box-shadow: 0 8px 16px rgba(54, 89, 223, 0.3);

  img {
    width: 16px;
    height: 16px;
    filter: brightness(0) invert(1);
  }
}

.mod__txt {
  padding: 4px 18px 18px;

  h3 {
    margin: 6px 0 0;
    font-size: 22px;
    line-height: 1.3;
    font-weight: 800;
    color: #0f172a;
  }

  &--dark {
    padding-top: 2px;

    h3 {
      color: #fff;
    }

    .desc {
      color: rgba(168, 180, 210, 0.78);
    }
  }

  &.row {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding-top: 14px;
  }
}

.kicker {
  margin: 0;
  color: #3659df;
  font-size: 12px;
  font-weight: 700;

  &--soft {
    color: #7f9cff;
  }
}

.desc {
  margin: 8px 0 0;
  color: #667085;
  font-size: 12px;
  line-height: 1.7;
}

.cta {
  display: inline-block;
  margin-top: 12px;
  color: #3659df;
  font-size: 13px;
  font-weight: 700;

  &--white {
    color: #fff;
  }
}

.launch-visual {
  position: relative;
  min-height: 188px;
  padding: 18px 12px 28px;
  overflow: hidden;
  background:
    radial-gradient(55% 60% at 78% 22%, rgba(70, 110, 255, 0.28), transparent 68%),
    radial-gradient(40% 50% at 20% 80%, rgba(40, 70, 160, 0.18), transparent 70%),
    repeating-linear-gradient(
      0deg,
      transparent 0 13px,
      rgba(120, 150, 220, 0.06) 13px 14px
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0 13px,
      rgba(120, 150, 220, 0.06) 13px 14px
    );
}

.launch-visual__chart {
  position: relative;
  z-index: 1;
  width: 100%;
  display: block;
  filter: drop-shadow(0 0 10px rgba(120, 180, 255, 0.35));
}

.pill {
  position: absolute;
  z-index: 2;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &--dark {
    top: 14px;
    left: 14px;
    background: rgba(28, 32, 42, 0.78);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(8px);
  }

  &--green {
    color: #34d399;
    border: 1px solid rgba(52, 211, 153, 0.55);
    background: rgba(16, 185, 129, 0.12);
    box-shadow: none;
  }

  /* 发币卡：右侧绿色标签靠曲线中下 */
  &--launch-green {
    top: 52%;
    right: 14px;
    left: auto;
    bottom: auto;
    color: #6ee7b7;
    border: 1px solid rgba(52, 211, 153, 0.7);
    background: rgba(6, 40, 28, 0.72);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  }

  &--glass {
    background: rgba(10, 16, 32, 0.55);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(8px);
  }

  &--white {
    background: #ffffff;
    color: #3659df;
    border: 1px solid rgba(255, 255, 255, 0.9);
    box-shadow: 0 6px 14px rgba(54, 89, 223, 0.1);
  }

  &--ink {
    color: #344054;
  }

  &.left {
    top: 14px;
    left: 14px;
  }

  &.right {
    right: 14px;
    bottom: 18px;
    top: auto;
  }
}

.pill__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 6px rgba(52, 211, 153, 0.8);
  flex-shrink: 0;
}

.lp-visual {
  position: relative;
  min-height: 176px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 18px 12px 8px;
}

.lp-visual__orbit {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.lp-visual__pair {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;

  img {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 8px 16px rgba(16, 40, 90, 0.14);
  }

  i {
    font-style: normal;
    color: #3659df;
    font-weight: 700;
  }
}

.lp-visual__label {
  position: relative;
  z-index: 1;
  margin-top: 14px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: #fff;
  color: #3659df;
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  box-shadow: 0 6px 14px rgba(16, 40, 90, 0.08);
}

.market {
  padding: 16px;
}

.market__head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.market__brand {
  display: flex;
  gap: 8px;
  align-items: center;

  strong {
    display: block;
    font-size: 14px;
    color: #0f172a;
  }

  em {
    display: block;
    margin-top: 2px;
    font-style: normal;
    font-size: 11px;
    color: #98a2b3;
  }
}

.market__icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #3659df, #6b93ff);
  flex-shrink: 0;
}

.market__go {
  height: 30px;
  padding: 0 10px;
  border: none;
  border-radius: 999px;
  background: #eaf0ff;
  color: #3659df;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.market__quote {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;

  img {
    width: 22px;
    height: 22px;
    border-radius: 50%;
  }

  b {
    font-size: 26px;
    letter-spacing: -0.03em;
    color: #0f172a;
  }
}

.up {
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: rgba(18, 183, 106, 0.12);
  color: #12b76a;
  font-size: 12px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
}

.vol {
  font-size: 12px;
  color: #98a2b3;
}

.market__chart {
  width: 100%;
  margin-top: 8px;
  display: block;
}

.market__pairs {
  margin-top: 10px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.pair-box {
  height: 44px;
  padding: 0 10px;
  border-radius: 14px;
  background: #f3f7ff;
  border: 1px solid #e2eafc;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #667085;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
  }

  span {
    flex: 1;
  }

  .green {
    color: #12b76a;
    font-size: 12px;
  }
}

.media {
  position: relative;
  min-height: 180px;
  background: #15203f;

  img {
    width: 100%;
    display: block;
  }

  &--light {
    background:
      radial-gradient(70% 65% at 55% 48%, rgba(88, 140, 255, 0.22), transparent 68%),
      linear-gradient(160deg, #eff5ff 0%, #dce8ff 48%, #eef4ff 100%);
  }
}

.mod--borderless {
  .mod__txt.row {
    padding: 16px 16px 18px;
    gap: 12px;
  }

  .kicker {
    font-size: 11px;
    letter-spacing: 0.02em;
  }

  h3 {
    margin-top: 4px;
    font-size: 20px;
    line-height: 1.25;
    letter-spacing: -0.02em;
  }

  .desc {
    margin-top: 6px;
    font-size: 12px;
    line-height: 1.65;
    color: #667085;
  }

  .mini-ico {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: #eef3ff;
    box-shadow: inset 0 0 0 1px rgba(54, 89, 223, 0.08);
  }
}

.mini-ico {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #3659df, #6b93ff);
  flex-shrink: 0;

  &--globe {
    position: relative;
    background: #eef3ff;
    box-shadow: inset 0 0 0 1px rgba(54, 89, 223, 0.1);

    &::after {
      content: '';
      position: absolute;
      inset: 9px;
      border-radius: 50%;
      border: 2px solid #3659df;
      background:
        linear-gradient(#3659df, #3659df) center / 2px 100% no-repeat,
        linear-gradient(#3659df, #3659df) center / 100% 2px no-repeat;
      opacity: 0.85;
    }
  }
}

.ai {
  position: relative;
  width: 100%;
  margin-top: 12px;
  padding: 36px 0 28px;
  overflow: hidden;
  color: #fff;
  text-align: center;
  background:
    radial-gradient(58% 42% at 50% 42%, rgba(54, 89, 223, 0.34), transparent 72%),
    radial-gradient(40% 30% at 80% 12%, rgba(90, 140, 255, 0.18), transparent 70%),
    linear-gradient(180deg, #0b1228 0%, #070b16 100%);
}

.ai__orbit {
  position: absolute;
  left: 50%;
  top: 46%;
  width: min(140vw, 560px);
  height: min(140vw, 560px);
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1px dashed rgba(180, 200, 255, 0.18);
  box-shadow:
    0 0 0 48px rgba(180, 200, 255, 0.04),
    inset 0 0 0 56px transparent;
  pointer-events: none;

  &::before,
  &::after {
    content: '';
    position: absolute;
    inset: 12%;
    border-radius: 50%;
    border: 1px dashed rgba(180, 200, 255, 0.14);
  }

  &::after {
    inset: 24%;
    border-style: dotted;
    border-color: rgba(180, 200, 255, 0.12);
  }
}

.ai__inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 375px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

.ai__label {
  margin: 0;
  color: #d4af37;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.ai__title {
  margin: 12px 0 0;
  font-size: 24px;
  line-height: 1.35;
  font-weight: 800;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);

  span {
    display: block;
  }
}

.ai__desc {
  margin: 12px 0 0;
  color: rgba(255, 255, 255, 0.62);
  font-size: 12px;
  line-height: 1.75;
}

.ai__img {
  width: min(100%, 280px);
  margin: 18px auto 0;
  display: block;
}

.ai__bar {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-radius: 22px;
  background:
    linear-gradient(180deg, rgba(36, 48, 88, 0.72) 0%, rgba(18, 28, 56, 0.82) 100%);
  border: 1px solid rgba(160, 180, 230, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 10px 24px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(10px);
  padding: 16px 8px;

  > div {
    position: relative;
    padding: 0 6px;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 18%;
      bottom: 18%;
      width: 1px;
      background: rgba(180, 195, 230, 0.18);
    }

    em {
      display: block;
      font-style: normal;
      font-size: 11px;
      color: #C8B68E;
    }

    strong {
      display: block;
      margin-top: 6px;
      font-size: 14px;
      color: #fff;
      font-weight: 700;
    }
  }
}

.wallet {
  margin-top: 12px;
  padding: 22px 18px 18px;
  text-align: center;

  h3 {
    margin: 18px 0 0;
    font-size: 20px;
    color: #0f172a;
    font-weight: 800;
  }

  p {
    margin: 10px 0 0;
    color: #667085;
    font-size: 12px;
    line-height: 1.75;
  }

  button {
    margin-top: 16px;
    width: 100%;
    height: 48px;
    border: none;
    border-radius: 999px;
    background: #3659df;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
  }
}

.wallet__icons {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 14px;
}

.wallet__brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  span {
    font-size: 12px;
    color: #667085;
    font-weight: 600;
  }
}

.wallet__logo {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: block;
  object-fit: cover;
  box-shadow: 0 8px 16px rgba(54, 89, 223, 0.18);
}

.wallet__bridge {
  width: 72px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;

  i {
    flex: 1;
    height: 0;
    border-top: 1.5px dashed #7ea0ff;
  }

  b {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #3659df;
    flex-shrink: 0;
  }
}

.wallet__stats {
  margin-top: 16px;
  padding: 14px 0;
  border-top: 1px solid #e8eef8;
  border-bottom: 1px solid #e8eef8;
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  > div {
    position: relative;
    padding: 0 4px;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 12%;
      bottom: 12%;
      width: 1px;
      background: #e8eef8;
    }

    strong {
      display: block;
      font-size: 14px;
      color: #0f172a;
      font-weight: 800;
    }

    span {
      display: block;
      margin-top: 4px;
      font-size: 11px;
      color: #98a2b3;
    }
  }
}

@media (min-width: 993px) {
  .wrap {
    max-width: 1120px;
    padding: 24px 40px 28px;
  }

  .hd {
    margin: 36px 0 20px;

    &--gap {
      margin-top: 48px;
    }
  }

  .hd__label {
    font-size: 13px;
  }

  .hd__title {
    margin-top: 10px;
    font-size: 36px;
  }

  .engine-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;

    .mod {
      margin-top: 0;
    }

    .mod--lp {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      align-items: stretch;

      .lp-visual {
        min-height: 240px;
      }

      .mod__txt {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 28px 28px 28px 8px;
      }
    }
  }

  .eco-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 16px;

    .mod {
      margin-top: 0;
    }
  }

  .market {
    margin-top: 16px;
  }

  .ai {
    margin-top: 28px;
    padding: 64px 0 48px;
  }

  .ai__inner {
    max-width: 720px;
    padding: 0 40px;
  }

  .ai__title {
    font-size: 36px;
  }

  .ai__desc {
    font-size: 15px;
    max-width: 520px;
    margin-left: auto;
    margin-right: auto;
  }

  .ai__img {
    width: min(100%, 340px);
    margin-top: 28px;
  }

  .ai__bar {
    margin-top: 28px;
    padding: 18px 12px;
    border-radius: 20px;

    > div em {
      font-size: 13px;
    }

    > div strong {
      font-size: 18px;
    }
  }

  .wallet {
    max-width: 560px;
    margin: 20px auto 0;
    padding: 36px 40px 32px;

    h3 {
      font-size: 24px;
    }

    p {
      font-size: 14px;
    }

    button {
      height: 52px;
      font-size: 15px;
    }
  }
}
</style>
