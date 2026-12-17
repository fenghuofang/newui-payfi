<template>
  <div class="topic-card">
    <div class="topic-header">
      <h3 class="topic-title">{{ topic.title }}</h3>
      <span
        class="topic-status"
        :class="topic.status"
        >{{ formatStatus(topic.status) }}</span
      >
    </div>

    <div
      class="topic-description"
      :class="{ expanded: descriptionExpanded }"
    >
      <div
        ref="descriptionRef"
        class="description-text"
      >{{ topic.description }}</div>
      <div
        v-if="descriptionOverflow"
        class="expand-toggle"
        @click="descriptionExpanded = !descriptionExpanded"
      >
        <span>{{ descriptionExpanded ? t('vote.collapse', '收起') : t('vote.expand', '展开') }}</span>
        <van-icon :name="descriptionExpanded ? 'arrow-up' : 'arrow-down'" />
      </div>
    </div>

    <div
      v-if="showVoteInfo"
      class="vote-info"
    >
      <div class="info-item">
        <span class="label">{{ t('vote.minVote', '最低票数') }}:</span>
        <span class="value">{{ topic.minVoteAmount }} BK2</span>
      </div>
      <div class="info-item">
        <span class="label">{{ t('vote.fee', '手续费') }}:</span>
        <span class="value">{{ topic.feeAmount }} BK2</span>
      </div>
      <div
        v-if="topic.status === 'active' && topic.endTime"
        class="info-item countdown-item"
      >
        <span class="label">{{ t('vote.timeRemaining', '剩余时间') }}:</span>
        <span class="value countdown">{{ getTopicCountdown(topic.endTime) }}</span>
      </div>
      <div
        v-else
        class="info-item"
      >
        <span class="label">{{ t('vote.endTime', '结束时间') }}:</span>
        <span class="value">{{ formatTime(topic.endTime) }}</span>
      </div>
    </div>

    <VoteResultBars
      :topic="topic"
      :support-percent="supportPercent"
      :oppose-percent="opposePercent"
    />

    <div
      v-if="showActions"
      class="vote-actions"
    >
      <template v-if="isEndingSoon">
        <div class="ending-soon-hint">
          <van-icon name="clock-o" />
          <span>{{ t('vote.endingSoon', '即将截止，暂停投票') }}</span>
        </div>
      </template>
      <template v-else>
        <van-button
          type="primary"
          class="vote-btn support-btn"
          @click="emitVote(true)"
        >
          {{ t('vote.support', '支持') }}
        </van-button>
        <van-button
          type="danger"
          class="vote-btn oppose-btn"
          @click="emitVote(false)"
        >
          {{ t('vote.oppose', '反对') }}
        </van-button>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import VoteResultBars from './VoteResultBars.vue'

const descriptionExpanded = ref(false)
const descriptionOverflow = ref(false)
const descriptionRef = ref(null)

const checkOverflow = () => {
  nextTick(() => {
    const el = descriptionRef.value
    if (el) {
      descriptionOverflow.value = el.scrollHeight > el.clientHeight + 2
    }
  })
}

onMounted(() => {
  checkOverflow()
})

const props = defineProps({
  topic: {
    type: Object,
    required: true,
  },
  showVoteInfo: {
    type: Boolean,
    default: false,
  },
  showActions: {
    type: Boolean,
    default: false,
  },
  isEndingSoon: {
    type: Boolean,
    default: false,
  },
  formatStatus: {
    type: Function,
    required: true,
  },
  formatTime: {
    type: Function,
    required: true,
  },
  getTopicCountdown: {
    type: Function,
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

const emit = defineEmits(['vote'])
const { t } = useI18n()

const emitVote = (isSupport) => {
  emit('vote', {
    topic: props.topic,
    isSupport,
  })
}
</script>

<style scoped lang="scss">
.topic-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 18px 16px;
  margin-bottom: 14px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 12px 28px rgba(54, 89, 223, 0.06);
}

.topic-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;

  .topic-title {
    font-size: 16px;
    font-weight: 700;
    color: #101828;
    margin: 0;
    flex: 1;
    line-height: 1.4;
  }

  .topic-status {
    flex-shrink: 0;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;

    &.pending {
      background: #f2f4f7;
      color: #667085;
    }

    &.active {
      background: rgba(54, 89, 223, 0.1);
      color: #3659df;
    }

    &.closed {
      background: rgba(34, 197, 94, 0.12);
      color: #16a34a;
    }

    &.cancelled {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }
  }
}

.topic-description {
  margin-bottom: 14px;

  .description-text {
    font-size: 14px;
    color: #667085;
    line-height: 1.6;
    white-space: pre-line;
    word-break: break-word;
    max-height: 4.8em;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  &.expanded .description-text {
    max-height: none;
    overflow: visible;
  }

  .expand-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    margin-top: 8px;
    padding: 4px 0;
    font-size: 13px;
    color: #3659df;
    cursor: pointer;
    user-select: none;

    .van-icon {
      font-size: 12px;
    }
  }
}

.vote-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 12px;
  margin-bottom: 14px;
  padding: 12px;
  background: #f7faff;
  border: 1px solid #e8effc;
  border-radius: 14px;

  .info-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;

    .label {
      font-size: 12px;
      color: #98a2b3;
    }

    .value {
      font-size: 13px;
      color: #101828;
      font-weight: 600;
      word-break: break-word;
    }
  }

  .countdown-item {
    grid-column: 1 / -1;

    .countdown {
      color: #3659df;
      font-weight: 700;
    }
  }
}

.vote-actions {
  display: flex;
  gap: 12px;
  margin-top: 4px;

  .vote-btn {
    flex: 1;
    height: 42px;
    border-radius: 999px;
    font-weight: 700;

    &.support-btn {
      background: linear-gradient(180deg, #34d399 0%, #16a34a 100%);
      border-color: #16a34a;
      box-shadow: 0 8px 16px rgba(22, 163, 74, 0.22);
    }

    &.oppose-btn {
      background: #ffffff;
      border: 1px solid #fda4a4;
      color: #ef4444;
    }
  }

  .ending-soon-hint {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 12px;
    background: #fff7ed;
    border: 1px solid #fed7aa;
    border-radius: 14px;
    color: #ea580c;
    font-size: 14px;
    font-weight: 500;

    .van-icon {
      font-size: 16px;
    }
  }
}
</style>
