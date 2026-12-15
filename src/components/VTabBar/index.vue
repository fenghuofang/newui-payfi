<template>
  <van-tabbar
    v-model="active"
    :border="false"
    placeholder
    inactive-color="#9CA3AF"
    active-color="#121212"
    @change="onClick"
  >
    <van-tabbar-item
      v-for="v in navList"
      :key="v.key"
      :name="v.path"
    >
      <span>{{ _t18(v.name) }}</span>
      <template #icon="props">
        <img
          :src="props.active ? v.imgAtv : v.img"
          alt=""
          class="tab-icon"
        />
      </template>
    </van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { _t18 } from '@/utils/public.js'

defineOptions({
  name: 'VTabBar',
})
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const active = ref(route.path)
watch(
  () => route.path,
  (path) => {
    active.value = path
  },
)

const navList = computed(() => [
  {
    key: '1',
    name: 'home_144',
    path: '/trade',
    img: new URL('@/assets/imgs/payfi/tab/tab-market.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-market-active.png', import.meta.url).href,
  },
  {
    key: '2',
    name: 'header_4',
    path: '/coinIssuance',
    img: new URL('@/assets/imgs/payfi/tab/tab-launch.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-launch-active.png', import.meta.url).href,
  },
  {
    key: '3',
    name: 'header_3',
    path: '/fluidity',
    img: new URL('@/assets/imgs/payfi/tab/tab-liquidity.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-liquidity-active.png', import.meta.url).href,
  },
  {
    key: '4',
    name: 'my_19',
    path: '/my',
    img: new URL('@/assets/imgs/payfi/tab/tab-my.png', import.meta.url).href,
    imgAtv: new URL('@/assets/imgs/payfi/tab/tab-my-active.png', import.meta.url).href,
  },
])

const onClick = (path) => {
  if (!path) return
  router.push(path)
}
</script>

<style scoped lang="scss">
:deep(.van-tabbar) {
  height: 64px !important;
  background: #fff !important;
  box-shadow: 0 -1px 0 rgba(17, 17, 17, 0.04);
}

:deep(.van-tabbar-item__icon) {
  margin-bottom: 4px !important;
}

:deep(.van-tabbar-item__text) {
  font-size: 11px !important;
  font-weight: 600;
}

.tab-icon {
  width: 22px;
  height: 22px;
  display: block;
  object-fit: contain;
}
</style>
