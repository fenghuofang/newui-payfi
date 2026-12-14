<template>
  <div class="records-wrap">
    <div class="claim-all-bar">
      <van-button
        type="primary"
        block
        :disabled="claimableCount === 0"
        @click="emit('claim-all')"
      >
        {{ t('vote.claim', '领取 BK2') }}{{ claimableCount > 0 ? ` (${formatAmount(claimableAmount)} BK2)` : '' }}
      </van-button>
      <div
        v-if="claimableCount > 0"
        class="claim-summary"
      >
        {{ t('vote.claimableSummary', '共{count}笔可领取').replace('{count}', claimableCount) }}
      </div>
    </div>

    <div class="records-list">
      <div
        v-for="record in records"
        :key="record.id"
        class="record-card"
      >
        <div class="record-header">
          <span
            class="record-option"
            :class="record.option"
            >{{ formatOption(record.option) }}</span
          >
          <span
            class="record-status"
            :class="record.status"
            >{{ formatRecordStatus(record.status) }}</span
          >
        </div>

        <div class="record-amount">
          <span class="label">{{ t('vote.voteAmount', '投票数量') }}:</span>
          <span class="value">{{ formatAmount(record.voteAmount) }} BK2</span>
        </div>

        <div class="record-actual">
          <span class="label">{{ t('vote.actualVotes', '实际计票') }}:</span>
          <span class="value">{{ formatAmount(record.actualVotes) }} BK2</span>
        </div>

        <div class="record-fee">
          <span class="label">{{ t('vote.fee', '手续费') }}:</span>
          <span class="value">{{ formatAmount(record.feeAmount) }} BK2</span>
        </div>

        <div class="record-time">{{ formatTime(record.createdAt) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

defineProps({
  records: {
    type: Array,
    default: () => [],
  },
  claimableCount: {
    type: Number,
    default: 0,
  },
  claimableAmount: {
    type: Number,
    default: 0,
  },
  formatOption: {
    type: Function,
    required: true,
  },
  formatRecordStatus: {
    type: Function,
    required: true,
  },
  formatAmount: {
    type: Function,
    required: true,
  },
  formatTime: {
    type: Function,
    required: true,
  },
})

const emit = defineEmits(['claim-all'])
const { t } = useI18n()
</script>

<style scoped lang="scss">
.records-list {
  padding: 16px;
}

.claim-all-bar {
  padding: 16px 16px 0;

  .claim-summary {
    margin-top: 8px;
    text-align: center;
    font-size: 12px;
    color: #999;
  }
}

.record-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .record-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 12px;

    .record-option {
      font-size: 14px;
      font-weight: 600;

      &.support {
        color: #52c41a;
      }

      &.oppose {
        color: #ff4d4f;
      }
    }

    .record-status {
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;

      &.pending {
        background: #e6e6e6;
        color: #666;
      }

      &.confirmed {
        background: #e6f7ff;
        color: #1890ff;
      }

      &.claimable {
        background: #fff7e6;
        color: #fa8c16;
      }

      &.claimed,
      &.refunded {
        background: #f6ffed;
        color: #52c41a;
      }
    }
  }

  .record-amount,
  .record-actual,
  .record-fee {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 14px;

    .label {
      color: #999;
    }

    .value {
      color: #333;
      font-weight: 500;
    }
  }

  .record-time {
    font-size: 12px;
    color: #999;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px dashed #eee;
  }
}
</style>
