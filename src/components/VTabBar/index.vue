<template>
  <van-tabbar
    v-model="active"
    :border="false"
    placeholder
    style="height: 100px;"
    inactive-color="#8B8B8B"
    active-color="#121212"
    @change="onClick"
  >
    <van-tabbar-item
      v-for="v in navList"
      :key="v.key"
      :name="v.path"
    >
      <span >{{ _t18(v.name) }}</span>
      <!-- <span>{{ v.icon }}</span> -->
      <template #icon="props">
        <!-- <v-svg
          :name="props.active ? 'v.icon' : ''"
          width="20"
          height="20"
        /> -->
        <img
          v-if="props.active"
          :src="v.imgAtv"
          alt=""
          :style="v.iconStyle"
        />
        <img
          v-else
          :src="v.img"
          alt=""
          :style="v.iconStyle"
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
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

const route = useRoute()
const router = useRouter()

const active = ref(route.path)
const navList = computed(() => {
  return [
    {
      key: '1',
      names: '交易',
      name: 'header_1',
      icon: 'menu-1',
      path: '/trade',
      img: new URL('@/assets/icons/menu-1.png', import.meta.url).href,
      imgAtv: new URL('@/assets/icons/menu-6.png', import.meta.url).href,
      iconStyle: { width: '24px', height: '24px' },
    },
    {
      key: '2',
      names: '映射',
      name: 'header_2',
      icon: 'menu-2',
      path: '/shineUpon',
      img: new URL('@/assets/icons/menu-2.png', import.meta.url).href,
      imgAtv: new URL('@/assets/icons/menu-7.png', import.meta.url).href,
      iconStyle: { width: '24px', height: '24px' },
    },
    {
      key: '3',
      names: '',
      name: '',
      icon: 'menu-3',
      path: '/fluidity',
      img: new URL('@/assets/icons/menu-3.png', import.meta.url).href,
      imgAtv: new URL('@/assets/icons/menu-3.png', import.meta.url).href,
      iconStyle: { width: '48px', height: '48px' },
    },
    {
      key: '4',
      // names: '发币',
      names: '创建',
      name: 'my_20', //创建
      icon: 'menu-4',
      path: '/coinIssuance',
      img: new URL('@/assets/icons/menu-4.png', import.meta.url).href,
      imgAtv: new URL('@/assets/icons/menu-8.png', import.meta.url).href,
      iconStyle: { width: '24px', height: '24px' },
    },
    {
      key: '5',
      names: '我的',
      name: 'my_19',
      icon: 'menu-5',
      path: '/my',
      img: new URL('@/assets/imgs/tab/menu-5.png', import.meta.url).href,
      imgAtv: new URL('@/assets/icons/menu-9.png', import.meta.url).href,
      iconStyle: { width: '24px', height: '24px' },
    },
  ]
})

const onClick = (path) => {
  if (!path) return
  router.push(path)
}
</script>

<style scoped lang="scss">
:deep(.van-tabbar-item__icon) {
  margin-bottom: 12px !important;
}
:deep(.van-tabbar-item__icon img) {

  display: block;
}

:deep(.van-tabbar-item__text) {
  font-size: 14px !important;
  font-weight: bold;
}
:deep(.van-tabbar) {
  height: 100px !important;
  font-size: 14px !important;
}
:deep(.van-tabbar) {
  background: #FFF !important;
  backdrop-filter: blur(20px);
  font-size: 14px !important;
  .van-tabbar-item--active {
    // background: linear-gradient(350.2572130918464deg, #1cff9b 0%, #823ff5 100%) !important;
    // background-clip: text !important;
    // -webkit-background-clip: text !important; /* 关键点 */
    // -webkit-text-fill-color: transparent !important; /* 关键点 */
  }
}
</style>
