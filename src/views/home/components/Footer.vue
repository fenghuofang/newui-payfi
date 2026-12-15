<script setup>
import { useRouter } from 'vue-router'
import { _t18 } from '@/utils/public.js'

const router = useRouter()

const navs = [
  { name: 'home_144', path: '/trade' },
  { name: 'home_145', path: '/coinIssuance' },
  { name: 'home_146', path: '/fluidity' },
  { name: 'home_147', path: '/my' },
]
</script>

<template>
  <footer class="footer">
    <div class="inner">
      <div class="brand">
        <div class="brand__left">
          <img src="@/assets/home-v2/logo-p.png" alt="" />
          <strong>Pay Fi</strong>
        </div>
        <span>Bitcoin Ecosystem</span>
      </div>

      <nav class="nav">
        <button
          v-for="item in navs"
          :key="item.path"
          type="button"
          @click="router.push(item.path)"
        >
          {{ _t18(item.name) }}
        </button>
      </nav>

      <p class="copy">{{ _t18('home_148') }}</p>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  width: 100%;
  background: #fff;
  border-top: 1px solid #eef2f8;
}

.inner {
  width: 100%;
  max-width: 375px;
  margin: 0 auto;
  padding: 20px 16px 28px;
  box-sizing: border-box;
}

.brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand__left {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  img {
    width: 32px;
    height: 32px;
    border-radius: 9px;
  }

  strong {
    font-size: 16px;
    color: #0f172a;
  }
}

.brand > span {
  font-size: 12px;
  color: #98a2b3;
}

.nav {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid #eef2f8;
  border-bottom: 1px solid #eef2f8;

  button {
    border: none;
    background: transparent;
    height: 44px;
    color: #667085;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    position: relative;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      right: 0;
      top: 28%;
      bottom: 28%;
      width: 1px;
      background: #eef2f8;
    }
  }
}

.copy {
  margin: 14px 0 0;
  color: #98a2b3;
  font-size: 12px;
}

@media (min-width: 993px) {
  .inner {
    max-width: 1120px;
    padding: 28px 40px 40px;
  }

  .brand__left {
    gap: 10px;

    img {
      width: 40px;
      height: 40px;
      border-radius: 11px;
    }

    strong {
      font-size: 18px;
    }
  }

  .brand > span {
    font-size: 13px;
  }

  .nav {
    margin-top: 20px;

    button {
      height: 52px;
      font-size: 14px;
    }
  }

  .copy {
    margin-top: 18px;
    font-size: 13px;
  }
}
</style>
