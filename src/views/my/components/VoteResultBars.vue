<template>
  <div class="vote-results">
    <div class="result-item support">
      <div class="result-header">
        <span class="label">{{ t('vote.support', '支持') }}</span>
        <span class="count">{{ supportPercent(topic) }}%</span>
      </div>
      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: supportPercent(topic) + '%' }"
        ></div>
      </div>
    </div>

    <div class="result-item oppose">
      <div class="result-header">
        <span class="label">{{ t('vote.oppose', '反对') }}</span>
        <span class="count">{{ opposePercent(topic) }}%</span>
      </div>
      <div class="progress-bar">
        <div
          class="progress-fill"
          :style="{ width: opposePercent(topic) + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

defineProps({
  topic: {
    type: Object,
    required: true,
  },
  supportPercent: {
    type: Function,
    required: true,
  },
  opposePercent: {
    type: Function,
    required: true,
  },
})

const { t } = useI18n()
</script>

<style scoped lang="scss">
.vote-results {
  margin-bottom: 16px;

  .result-item {
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }

    .result-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 6px;

      .label {
        font-size: 14px;
        font-weight: 500;
      }

      .count {
        font-size: 13px;
        color: #999;
      }
    }

    .progress-bar {
      height: 8px;
      background: #e8e8e8;
      border-radius: 4px;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.3s ease;
      }
    }

    &.support {
      .label {
        color: #52c41a;
      }

      .progress-fill {
        background: linear-gradient(90deg, #52c41a, #73d13d);
      }
    }

    &.oppose {
      .label {
        color: #ff4d4f;
      }

      .progress-fill {
        background: linear-gradient(90deg, #ff4d4f, #ff7875);
      }
    }
  }
}
</style>
