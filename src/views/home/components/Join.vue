<script setup>
import { ref } from 'vue'
import { Plus, Minus } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'

const router = useRouter()
const active = ref(-1)

const faqs = [
  { q: 'home_131', a: 'home_132' },
  { q: 'home_133', a: 'home_134' },
  { q: 'home_135', a: 'home_136' },
  { q: 'home_137', a: 'home_138' },
  { q: 'home_139', a: 'home_140' },
  { q: 'home_141', a: 'home_142' },
]

const toggle = (i) => {
  active.value = active.value === i ? -1 : i
}
</script>

<template>
  <section id="faq" class="join">
    <div class="wrap">
      <header class="hd">
        <p>FAQ</p>
        <h2>{{ _t18('home_68') }}</h2>
      </header>

      <div class="list">
        <div
          v-for="(item, i) in faqs"
          :key="item.q"
          class="item"
          :class="{ open: active === i }"
          @click="toggle(i)"
        >
          <div class="item__row">
            <span>{{ _t18(item.q) }}</span>
            <i>
              <el-icon><Minus v-if="active === i" /><Plus v-else /></el-icon>
            </i>
          </div>
          <p v-show="active === i">{{ _t18(item.a) }}</p>
        </div>
      </div>
    </div>

    <!-- CTA：全宽铺满（图4） -->
    <div class="banner">
      <img class="banner__bg" src="@/assets/home-v2/bg-cta.png" alt="" />
      <div class="banner__content">
        <span>GET STARTED</span>
        <h3>
          <em>{{ _t18('home_151') }}</em>
          <em>{{ _t18('home_152') }}</em>
        </h3>
        <button type="button" @click="router.push('/trade')">
          {{ _t18('home_143') }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.join {
  width: 100%;
}

.wrap {
  width: 100%;
  max-width: 375px;
  margin: 0 auto;
  padding: 16px 16px 8px;
  box-sizing: border-box;
}

.hd {
  p {
    margin: 0;
    color: #3659df;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  h2 {
    margin: 8px 0 0;
    font-size: 26px;
    color: #0f172a;
    font-weight: 800;
  }
}

.list {
  margin-top: 14px;
  border-radius: 20px;
  background: #fff;
  border: 1px solid #eef2f8;
  box-shadow: 0 10px 24px rgba(16, 40, 90, 0.05);
  overflow: hidden;
}

.item {
  padding: 0 16px;
  border-bottom: 1px solid #eef2f8;
  cursor: pointer;

  &:last-child {
    border-bottom: 0;
  }

  p {
    margin: 0 0 14px;
    color: #667085;
    font-size: 12px;
    line-height: 1.7;
  }
}

.item__row {
  min-height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #0f172a;
  font-size: 13px;
  font-weight: 600;

  i {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #eaf0ff;
    color: #3659df;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
}

.banner {
  position: relative;
  width: 100%;
  margin-top: 18px;
  min-height: 248px;
  overflow: hidden;
  background: linear-gradient(180deg, #4a78ff 0%, #3659df 48%, #2a46c4 100%);
}

.banner__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
}

.banner__content {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 375px;
  margin: 0 auto;
  min-height: 240px;
  padding: 36px 24px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  span {
    color: rgba(255, 255, 255, 0.88);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  h3 {
    margin: 14px 0 0;
    color: #fff;
    font-size: 26px;
    line-height: 1.35;
    font-weight: 800;

    em {
      display: block;
      font-style: normal;
    }
  }

  button {
    margin-top: 22px;
    width: 100%;
    max-width: 280px;
    height: 48px;
    border: none;
    border-radius: 999px;
    background: #fff;
    color: #3659df;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 10px 24px rgba(16, 40, 90, 0.18);
  }
}

@media (min-width: 993px) {
  .wrap {
    max-width: 1120px;
    padding: 40px 40px 16px;
  }

  .hd {
    p {
      font-size: 13px;
    }

    h2 {
      margin-top: 10px;
      font-size: 36px;
    }
  }

  .list {
    margin-top: 20px;
    border-radius: 24px;
  }

  .item__row {
    min-height: 64px;
    font-size: 16px;
  }

  .item p {
    font-size: 14px;
    max-width: 880px;
  }

  .banner {
    margin-top: 36px;
    min-height: 320px;
  }

  .banner__content {
    max-width: 720px;
    min-height: 320px;
    padding: 56px 40px;

    span {
      font-size: 12px;
    }

    h3 {
      margin-top: 16px;
      font-size: 40px;
    }

    button {
      margin-top: 28px;
      max-width: 320px;
      height: 54px;
      font-size: 16px;
    }
  }
}
</style>
