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
  margin-bottom: 14px;
  padding: 12px;
  background: #f7faff;
  border: 1px solid #e8effc;
  border-radius: 14px;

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
        font-size: 13px;
        font-weight: 600;
      }

      .count {
        font-size: 13px;
        font-weight: 600;
        color: #667085;
      }
    }

    .progress-bar {
      height: 8px;
      background: #e8effc;
      border-radius: 999px;
      overflow: hidden;

      .progress-fill {
        height: 100%;
        border-radius: 999px;
        transition: width 0.3s ease;
      }
    }

    &.support {
      .label {
        color: #16a34a;
      }

      .progress-fill {
        background: linear-gradient(90deg, #22c55e, #4ade80);
      }
    }

    &.oppose {
      .label {
        color: #ef4444;
      }

      .progress-fill {
        background: linear-gradient(90deg, #ef4444, #fb7185);
      }
    }
  }
}
</style>
