<template>
  <div class="detail-nav">
    <button type="button" class="detail-nav__btn" @click="router.back()">
      <van-icon name="arrow-left" size="20" />
    </button>

    <div class="detail-nav__title">
      {{ tokenName || 'Pay Fi' }}
    </div>

    <div class="detail-nav__actions">
      <button type="button" class="detail-nav__btn" @click="emit('shareClick')">
        <img src="@/assets/imgs/payfi/Icon_23@2x.png" alt="" class="detail-nav__share" />
      </button>
      <button
        type="button"
        class="detail-nav__btn"
        :class="{ loading: isStarLoading }"
        :disabled="isStarLoading"
        @click="handleStarClick"
      >
        <el-icon v-if="isStarLoading" :size="20" class="loading-icon">
          <Loading />
        </el-icon>
        <el-icon v-else :size="20" :color="FavoritedToken ? '#3B5DED' : '#8E8E93'">
          <Star />
        </el-icon>
      </button>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'VNavBack',
})
import { inject, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Star, Loading } from '@element-plus/icons-vue'

defineProps({
  tokenName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['shareClick', 'starClick'])
const router = useRouter()
const FavoritedToken = inject('FavoritedToken')
const isStarLoading = ref(false)

const handleStarClick = () => {
  if (isStarLoading.value) return
  isStarLoading.value = true
  emit('starClick', () => {
    isStarLoading.value = false
  })
}
</script>

<style scoped lang="scss">
.detail-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 56px;
  padding: 0 12px;
  background: #fff;
  display: grid;
  grid-template-columns: 40px 1fr auto;
  align-items: center;
  gap: 8px;
}

.detail-nav__btn {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: #111;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  &.loading {
    opacity: 0.7;
    cursor: not-allowed;
  }
}

.detail-nav__share {
  width: 18px;
  height: 18px;
  object-fit: contain;
  filter: brightness(0);
}

.detail-nav__title {
  text-align: center;
  font-size: 17px;
  font-weight: 700;
  color: #111;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.detail-nav__actions {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.loading-icon {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
