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
import { ref, computed, nextTick, onMounted } from 'vue'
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
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.topic-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;

  .topic-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0;
    flex: 1;
    margin-right: 12px;
  }

  .topic-status {
    padding: 4px 10px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 500;

    &.pending {
      background: #e6e6e6;
      color: #666;
    }

    &.active {
      background: #e6f7ff;
      color: #1890ff;
    }

    &.closed {
      background: #f6ffed;
      color: #52c41a;
    }

    &.cancelled {
      background: #fff1f0;
      color: #ff4d4f;
    }
  }
}

.topic-description {
  margin-bottom: 16px;

  .description-text {
    font-size: 14px;
    color: #666;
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
    color: #1890ff;
    cursor: pointer;
    user-select: none;

    .van-icon {
      font-size: 12px;
    }
  }
}

.vote-info {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
  padding: 12px;
  background: #f8f8f8;
  border-radius: 8px;

  .info-item {
    display: flex;
    align-items: center;
    gap: 4px;

    .label {
      font-size: 13px;
      color: #999;
    }

    .value {
      font-size: 13px;
      color: #333;
      font-weight: 500;
    }
  }

  .countdown-item {
    .countdown {
      color: #fa8c16;
      font-weight: 600;
    }
  }
}

.vote-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;

  .vote-btn {
    flex: 1;
    border-radius: 8px;

    &.support-btn {
      background: #52c41a;
      border-color: #52c41a;
    }

    &.oppose-btn {
      background: #ff4d4f;
      border-color: #ff4d4f;
    }
  }

  .ending-soon-hint {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 12px;
    background: #fff7e6;
    border: 1px solid #ffd591;
    border-radius: 8px;
    color: #fa8c16;
    font-size: 14px;
    font-weight: 500;

    .van-icon {
      font-size: 16px;
    }
  }
}
</style>
