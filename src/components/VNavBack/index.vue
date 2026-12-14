
<template>
  <div class="nav-back-wrapper">
    <div class="nav-back-container">
      <!-- Left: Back Button -->
      <div class="back-button" @click="handleBack">
        <img src="@/assets/imgs/fanhui.png"  class="back-icon" />
      </div>

      <!-- Center: Title -->
      <div class="nav-title">
        {{ title }}
      </div>

      <!-- Right: Placeholder for balance -->
      <div class="nav-right"></div>
    </div>
  </div>
</template>

<script setup>
defineOptions({
  name: 'VNavBack'
})
import { useRouter } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  showBack: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['back'])
const router = useRouter()

const handleBack = () => {
  emit('back')
  router.back()
}
</script>

<style scoped lang="scss">
.nav-back-wrapper {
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

.nav-back-container {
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
  width: 40px;
  height: 40px;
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
    width: 40px;
    height: 40px;
    object-fit: contain;
  }
}

// Center: Title
.nav-title {
  flex: 1;
  text-align: left;
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-left: 12px;
  text-align: center;

  @media (min-width: 768px) {
    font-size: 20px;
  }
}

// Right: Placeholder
.nav-right {
  width: 40px;
  flex-shrink: 0;
}
</style>
