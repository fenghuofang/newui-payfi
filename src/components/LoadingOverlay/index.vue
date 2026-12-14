<template>
  <transition name="app-loading-fade">
    <div v-if="visible" class="app-loading-overlay" :style="{ background }">
      <div class="lv-loading">
        <div class="lv-loading__text">
          <span
            v-for="(char, index) in displayText"
            :key="index"
            class="lv-loading__char"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            {{ char === ' ' ? '\u00A0' : char }}
          </span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  label: { type: String, default: 'Loading' },
  caption: { type: String, default: 'Syncing Data' },
  background: {
    type: String,
    default: 'linear-gradient(170deg, rgba(8, 14, 32, 0.9), rgba(6, 24, 52, 0.74))',
  },
})

const displayText = computed(() => {
  const text = props.caption ? `${props.label} ${props.caption}` : props.label
  return text.split('')
})
</script>

<style scoped lang="scss">
.app-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(18px) saturate(135%);
  -webkit-backdrop-filter: blur(18px) saturate(135%);
  border-radius: inherit;
  z-index: 20;
}

.app-loading-fade-enter-active,
.app-loading-fade-leave-active {
  transition: opacity 0.28s ease;
}

.app-loading-fade-enter-from,
.app-loading-fade-leave-to {
  opacity: 0;
}

.lv-loading {
  display: flex;
  align-items: center;
  justify-content: center;
}

.lv-loading__text {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  font-size: 14px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  font-weight: 600;
  white-space: nowrap;
}

.lv-loading__char {
  display: inline-block;
  color: rgba(230, 239, 255, 0.95);
  animation: lv-char-blink 1.5s ease-in-out infinite;
  text-shadow: 0 0 8px rgba(120, 172, 255, 0.4);
}

@keyframes lv-char-blink {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
    text-shadow: 0 0 8px rgba(120, 172, 255, 0.2);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
    text-shadow: 0 0 18px rgba(120, 172, 255, 0.8), 0 0 28px rgba(141, 188, 255, 0.5);
  }
}
</style>
