<template>
  <div class="records-wrap">
    <div class="claim-all-bar">
      <van-button
        type="primary"
        block
        class="claim-all-btn"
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
.records-wrap {
  padding: 0;
}

.records-list {
  padding-top: 12px;
}

.claim-all-bar {
  padding: 0 0 4px;

  .claim-all-btn {
    height: 44px;
    border-radius: 999px;
    font-weight: 700;
    background: linear-gradient(180deg, #4a6ef0 0%, #3659df 100%);
    border: none;
    box-shadow: 0 8px 18px rgba(54, 89, 223, 0.22);

    &:disabled {
      opacity: 0.45;
      box-shadow: none;
    }
  }

  .claim-summary {
    margin-top: 8px;
    text-align: center;
    font-size: 12px;
    color: #98a2b3;
  }
}

.record-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 16px;
  margin-bottom: 12px;
  border: 1px solid #e4ecfb;
  box-shadow: 0 8px 20px rgba(54, 89, 223, 0.05);

  .record-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;

    .record-option {
      font-size: 14px;
      font-weight: 700;

      &.support {
        color: #16a34a;
      }

      &.oppose {
        color: #ef4444;
      }
    }

    .record-status {
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;

      &.pending {
        background: #f2f4f7;
        color: #667085;
      }

      &.confirmed {
        background: rgba(54, 89, 223, 0.1);
        color: #3659df;
      }

      &.claimable,
      &.claim_failed {
        background: #fff7ed;
        color: #ea580c;
      }

      &.claimed,
      &.refunded {
        background: rgba(34, 197, 94, 0.12);
        color: #16a34a;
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
      color: #98a2b3;
    }

    .value {
      color: #101828;
      font-weight: 600;
    }
  }

  .record-time {
    font-size: 12px;
    color: #98a2b3;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid #eef2f8;
  }
}
</style>
