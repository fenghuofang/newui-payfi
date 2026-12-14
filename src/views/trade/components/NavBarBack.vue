<template>
  <div class="modern-navbar">
    <div class="navbar-content">
      <!-- Left: Back Button -->
      <div class="back-button" @click="router.back()">
        <img src="@/assets/imgs/fanhui.png" alt="返回" class="back-icon" />
      </div>

      <!-- Center: Title -->
      <div class="navbar-title">
        {{ tokenName || 'PayFi.Fun' }}
      </div>

      <!-- Right: Actions -->
      <div class="navbar-actions">
        <div class="action-button" @click="handleStarClick" :class="{ 'loading': isStarLoading }" :disabled="isStarLoading">
          <template v-if="isStarLoading">
            <el-icon :size="22" class="loading-icon">
              <Loading />
            </el-icon>
          </template>
          <template v-else>
            <el-icon :size="22" :color="FavoritedToken ? '#FFD700' : '#6B7280'">
              <Star />
            </el-icon>
          </template>
        </div>
      </div>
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

const props = defineProps({
  tokenName: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['shareClick', 'starClick'])

const router = useRouter()
const FavoritedToken = inject('FavoritedToken')
const isStarLoading = ref(false)

const handleStarClick = () => {
  if (isStarLoading.value) return
  
  isStarLoading.value = true
  
  // Emit starClick event to parent component
  emit('starClick', () => {
    // Callback function to reset loading state when收藏成功
    isStarLoading.value = false
  })
}
</script>

<style scoped lang="scss">
.modern-navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 56px;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  z-index: 100;
  display: flex;
  align-items: center;
  padding: 0 16px;

  @media (min-width: 768px) {
    height: 64px;
    padding: 0 24px;
  }
}

.navbar-content {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

// Left: Back Button
.back-button {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;

  &:hover {
    background-color: #e5e7eb;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  .back-icon {
    width: 48px;
    height: 48px;
    object-fit: contain;
  }
}

// Center: Title
.navbar-title {
  flex: 1;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: 0.5px;

  @media (min-width: 768px) {
    font-size: 20px;
  }
}

// Right: Actions
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.action-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #e5e7eb;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  &.loading {
    cursor: not-allowed;
    opacity: 1;
    background-color: #e5e7eb;
    border: 2px solid #d1d5db;

    &:hover {
      background-color: #e5e7eb;
      transform: none;
    }

    .loading-icon {
      animation: spin 1s linear infinite;
      color: #374151;
      font-weight: bold;
    }
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

// Placeholder to prevent content jump
.modern-navbar + * {
  margin-top: 56px;

  @media (min-width: 768px) {
    margin-top: 64px;
  }
}
</style>
