<script setup>
import { useScreen } from '@/hooks/useScreen'
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'
import { useI18n } from 'vue-i18n'

const { isMobile } = useScreen()
const router = useRouter()
const { t, locale } = useI18n()

const highlights = [
  {
    key: 'speed',
    title: 'home_1',
    desc: 'home_2',
    icon: new URL('@/assets/home-v2/icon-spark.png', import.meta.url).href,
  },
  {
    key: 'map',
    title: 'home_3',
    desc: 'home_4',
    icon: new URL('@/assets/home-v2/icon-chain-2.png', import.meta.url).href,
  },
  {
    key: 'swap',
    title: 'home_5',
    desc: 'home_6',
    icon: new URL('@/assets/home-v2/icon-payfi.png', import.meta.url).href,
  },
]

const onClick = (path) => {
  if (!path) return
  router.push(path)
}
</script>

<template>
  <section class="scene" :class="isMobile ? 'scene--mobile' : 'scene--pc'">
    <div class="scene__panel">
      <div class="scene__bg-wrap">
        <img src="@/assets/home-v2/bg-feature-alt.png" alt="" class="scene__bg" />
      </div>

      <div class="scene__content">
        <span class="scene__flag">{{ _t18('home_44') }}</span>
        <h2 class="scene__title">{{ _t18('home_36') }}</h2>
        <p class="scene__desc">
          {{ _t18('home_37') }}
          {{ _t18('home_38') }}
          {{ _t18('home_39') }}
        </p>

        <div class="scene__cards">
          <article
            v-for="item in highlights"
            :key="item.key"
            class="scene__card"
          >
            <img :src="item.icon" alt="" />
            <h3>{{ _t18(item.title) }}</h3>
            <p>{{ _t18(item.desc) }}</p>
          </article>
        </div>

        <button class="scene__btn" type="button" @click="onClick('/trade')">
          {{ _t18('home_40') }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.scene {
  width: 100%;
}

.scene__panel {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: linear-gradient(160deg, #142042 0%, #1d3268 55%, #243f84 100%);
}

.scene__bg-wrap {
  position: absolute;
  inset: 0;
  opacity: 0.35;
  pointer-events: none;
}

.scene__bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scene__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.scene__flag {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #d7e3ff;
  font-size: 12px;
  font-weight: 600;
}

.scene__title {
  margin: 16px 0 0;
  color: #fff;
  font-weight: 700;
}

.scene__desc {
  margin: 12px 0 0;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.7;
}

.scene__cards {
  width: 100%;
  display: grid;
  gap: 12px;
}

.scene__card {
  text-align: left;
  padding: 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);

  img {
    width: 36px;
    height: 36px;
    border-radius: 10px;
  }

  h3 {
    margin: 12px 0 0;
    color: #fff;
    font-size: 15px;
    font-weight: 700;
  }

  p {
    margin: 8px 0 0;
    color: rgba(255, 255, 255, 0.68);
    font-size: 12px;
    line-height: 1.6;
  }
}

.scene__btn {
  margin-top: 24px;
  min-width: 160px;
  height: 44px;
  padding: 0 24px;
  border: none;
  border-radius: 999px;
  background: #fff;
  color: #1d3268;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
}

.scene--pc {
  max-width: 1080px;
  margin: 48px auto 0;
  padding: 0 24px;

  .scene__content {
    padding: 56px 48px 48px;
  }

  .scene__title {
    font-size: 36px;
  }

  .scene__desc {
    max-width: 640px;
    font-size: 15px;
  }

  .scene__cards {
    margin-top: 32px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}

.scene--mobile {
  padding: 24px 16px 0;

  .scene__content {
    padding: 32px 16px 28px;
  }

  .scene__title {
    font-size: 22px;
  }

  .scene__desc {
    font-size: 13px;
  }

  .scene__cards {
    margin-top: 20px;
  }
}
</style>
