<template>
  <van-dialog
    :show="show"
    :title="isSupport ? t('vote.supportTitle', '支持投票') : t('vote.opposeTitle', '反对投票')"
    show-cancel-button
    class="vote-dialog"
    @update:show="onShowChange"
    @confirm="emit('confirm')"
    @closed="emit('closed')"
  >
    <div class="vote-dialog-content">
      <div class="dialog-topic-title">{{ topic?.title }}</div>

      <div class="balance-info">
        <span class="balance-label">{{ t('vote.myBalance', '我的余额') }}:</span>
        <span v-if="balanceLoading" class="balance-loading">
          <van-loading type="spinner" size="14px" />
        </span>
        <span v-else class="balance-value">{{ balance }} BK2</span>
      </div>

      <div class="input-wrapper">
        <div class="input-label">{{ t('vote.voteAmount', '投票数量') }} (BK2)</div>
        <van-field
          :model-value="amount"
          :placeholder="t('vote.inputAmount', '请输入投票数量')"
          type="number"
          class="vote-amount-input"
          clearable
          @update:model-value="onAmountChange"
        >
          <template #right-icon>
            <span
              class="max-btn"
              @click="emit('set-max')"
              >MAX</span
            >
          </template>
        </van-field>
      </div>

      <div class="vote-tips">
        <div class="tip-row">
          <span class="tip-label">{{ t('vote.minVoteTip', '最低票数') }}:</span>
          <span class="tip-value">{{ topic?.minVoteAmount }} BK2</span>
        </div>
        <div class="tip-row">
          <span class="tip-label">{{ t('vote.feeTip', '手续费') }}:</span>
          <span class="tip-value">{{ topic?.feeAmount }} BK2</span>
        </div>
        <div class="tip-row highlight">
          <span class="tip-label">{{ t('vote.actualPayment', '实际支付') }}:</span>
          <span class="tip-value payment">{{ actualPayment }} BK2</span>
        </div>
      </div>

      <div
        v-if="topic?.endTime"
        class="countdown-section"
      >
        <div class="countdown-label">{{ t('vote.timeRemaining', '距离投票结束') }}:</div>
        <div class="countdown-timer">{{ countdownText }}</div>
      </div>

      <div class="claim-hint">
        <van-icon name="info-o" />
        <span>{{ t('vote.claimHint', '投票结束后可在"我的投票"中领取回 BK2') }}</span>
      </div>
    </div>
  </van-dialog>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  isSupport: {
    type: Boolean,
    default: true,
  },
  topic: {
    type: Object,
    default: null,
  },
  amount: {
    type: [String, Number],
    default: '',
  },
  balance: {
    type: [String, Number],
    default: '0',
  },
  balanceLoading: {
    type: Boolean,
    default: false,
  },
  actualPayment: {
    type: [String, Number],
    default: '0',
  },
  countdownText: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:show', 'update:amount', 'set-max', 'confirm', 'closed'])
const { t } = useI18n()

const onShowChange = (val) => {
  emit('update:show', val)
}

const onAmountChange = (val) => {
  emit('update:amount', val)
}
</script>

<style scoped lang="scss">
.vote-dialog-content {
  padding: 16px;

  .dialog-topic-title {
    font-size: 15px;
    font-weight: 700;
    color: #101828;
    margin-bottom: 12px;
    text-align: center;
    line-height: 1.4;
  }

  .balance-info {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
    padding: 10px 16px;
    background: #f0f4ff;
    border: 1px solid #e4ecfb;
    border-radius: 12px;

    .balance-label {
      font-size: 13px;
      color: #667085;
    }

    .balance-value {
      font-size: 14px;
      font-weight: 700;
      color: #3659df;
    }

    .balance-loading {
      display: inline-flex;
      align-items: center;
      color: #3659df;
    }
  }

  .input-wrapper {
    margin-bottom: 16px;

    .input-label {
      font-size: 13px;
      color: #667085;
      margin-bottom: 8px;
    }

    .vote-amount-input {
      background: #f7faff;
      border: 1px solid #e4ecfb;
      border-radius: 12px;
      padding: 4px 12px;

      :deep(.van-field__control) {
        font-size: 18px;
        font-weight: 700;
        color: #101828;
      }

      :deep(.van-field__right-icon) {
        padding: 0;
      }

      .max-btn {
        font-size: 12px;
        font-weight: 700;
        color: #3659df;
        padding: 4px 10px;
        background: rgba(54, 89, 223, 0.1);
        border-radius: 999px;
        cursor: pointer;
      }
    }
  }

  .vote-tips {
    padding: 12px;
    background: #f7faff;
    border: 1px solid #e8effc;
    border-radius: 12px;
    margin-bottom: 16px;

    .tip-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      &:last-child {
        margin-bottom: 0;
      }

      &.highlight {
        padding-top: 8px;
        border-top: 1px dashed #d0d5dd;
      }

      .tip-label {
        font-size: 13px;
        color: #98a2b3;
      }

      .tip-value {
        font-size: 13px;
        color: #101828;
        font-weight: 600;

        &.payment {
          font-size: 14px;
          font-weight: 700;
          color: #3659df;
        }
      }
    }
  }

  .countdown-section {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background: #fff7ed;
    border: 1px solid #fed7aa;
    border-radius: 12px;
    margin-bottom: 12px;

    .countdown-label {
      font-size: 13px;
      color: #667085;
    }

    .countdown-timer {
      font-size: 14px;
      font-weight: 700;
      color: #ea580c;
      font-family: monospace;
    }
  }

  .claim-hint {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 12px;
    background: rgba(54, 89, 223, 0.08);
    border-radius: 12px;

    .van-icon {
      font-size: 14px;
      color: #3659df;
    }

    span {
      font-size: 12px;
      color: #3659df;
      line-height: 1.4;
    }
  }
}
</style>

<style lang="scss">
.vote-dialog {
  .van-dialog__header {
    font-weight: 700;
    color: #101828;
  }

  .van-dialog__confirm {
    color: #3659df;
    font-weight: 700;
  }
}
</style>
