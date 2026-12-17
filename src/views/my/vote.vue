<template>
  <div class="vote-page">
    <!-- 头部 -->
    <div class="header">
      <div
        class="back"
        @click="router.back()"
      >
        <van-icon name="arrow-left" />
      </div>
      <div class="title">{{ t('vote.title', '社区投票') }}</div>
      <div class="placeholder"></div>
    </div>

    <!-- Tab 切换 -->
    <van-tabs
      v-model:active="activeTab"
      class="vote-tabs"
    >
      <!-- 进行中话题 -->
      <van-tab :title="t('vote.activeTopics', '进行中')">
        <div
          v-if="loading.active"
          class="loading-state"
        >
          <van-loading type="spinner" />
        </div>
        <div
          v-else-if="activeTopics.length > 0"
          class="topics-list"
        >
          <VoteTopicCard
            v-for="topic in activeTopics"
            :key="topic.id"
            :topic="topic"
            :show-vote-info="true"
            :show-actions="topic.status === 'active'"
            :is-ending-soon="isVoteEndingSoon(topic.endTime)"
            :format-status="formatStatus"
            :format-time="formatTime"
            :get-topic-countdown="getTopicCountdown"
            :support-percent="supportPercent"
            :oppose-percent="opposePercent"
            @vote="openVoteDialogFromCard"
          />
        </div>
        <div
          v-else
          class="empty-state"
        >
          <van-empty :description="t('vote.noActiveTopics', '暂无进行中的投票')" />
        </div>
      </van-tab>

      <!-- 历史话题 -->
      <van-tab :title="t('vote.historyTopics', '历史')">
        <div
          v-if="loading.history"
          class="loading-state"
        >
          <van-loading type="spinner" />
        </div>
        <div
          v-else-if="historyTopics.length > 0"
          class="topics-list"
        >
          <VoteTopicCard
            v-for="topic in historyTopics"
            :key="topic.id"
            :topic="topic"
            :format-status="formatStatus"
            :format-time="formatTime"
            :get-topic-countdown="getTopicCountdown"
            :support-percent="supportPercent"
            :oppose-percent="opposePercent"
          />
        </div>
        <div
          v-else
          class="empty-state"
        >
          <van-empty :description="t('vote.noHistoryTopics', '暂无历史投票')" />
        </div>
      </van-tab>

      <!-- 我的投票 -->
      <van-tab :title="t('vote.myVotes', '我的投票')">
        <div
          v-if="loading.myVotes"
          class="loading-state"
        >
          <van-loading type="spinner" />
        </div>
        <div
          v-else-if="myVoteRecords.length > 0"
          class="records-wrap"
        >
          <MyVoteRecordList
            :records="myVoteRecords"
            :claimable-count="claimableRecords.length"
            :claimable-amount="claimableAmount"
            :format-option="formatOption"
            :format-record-status="formatRecordStatus"
            :format-amount="formatAmount"
            :format-time="formatTime"
            @claim-all="claimAllVoteRecords"
          />
        </div>
        <div
          v-else
          class="empty-state"
        >
          <van-empty :description="t('vote.noMyVotes', '暂无投票记录')" />
        </div>
      </van-tab>
    </van-tabs>

    <!-- 投票弹窗 -->
    <VoteDialog
      :show="voteDialog.show"
      :is-support="voteDialog.isSupport"
      :topic="voteDialog.topic"
      :amount="voteDialog.amount"
      :balance="userBK2Balance"
      :balance-loading="balanceLoading"
      :actual-payment="actualPayment"
      :countdown-text="countdownText"
      @update:show="onVoteDialogShowChange"
      @update:amount="onVoteDialogAmountChange"
      @set-max="setMaxAmount"
      @confirm="confirmVote"
      @closed="stopCountdown"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { showToast, showLoadingToast, closeToast } from 'vant'
import { useI18n } from 'vue-i18n'
import { Actor, HttpAgent } from '@dfinity/agent'
import { Principal } from '@dfinity/principal'
import { getFinalIdentity } from '@/utils/sessionVault.js'
import { guardDelegationActor } from '@/utils/delegationGuard.js'
import request from '@/utils/request.js'
import { idlFactory as voteIdlFactory } from '@/hooks/vote.did.js'
import { useUserStore } from '@/stores/user.js'
import useWeb3 from '@/hooks/useWeb3.js'
import { executeVoteClaim } from '@/utils/voteClaimSignature.js'
import { requestPayPassword } from '@/utils/payPassword.js'
import { formatPasswordResultError } from '@/utils/passwordResult.js'
import VoteTopicCard from '@/views/my/components/VoteTopicCard.vue'
import VoteDialog from '@/views/my/components/VoteDialog.vue'
import MyVoteRecordList from '@/views/my/components/MyVoteRecordList.vue'

const router = useRouter()
const { restoreLogin, ModelContract } = useWeb3()
const { t, locale } = useI18n()
const userStore = useUserStore()

const getVoteLang = () => {
  const currentLocale = locale.value
  if (currentLocale === 'zh') return 'zh-CN'
  if (currentLocale === 'tw') return 'zh-TW'
  return currentLocale || 'zh-CN'
}

// 投票合约 Canister ID
const VOTE_CANISTER_ID = '542vx-myaaa-aaaar-qbsyq-cai'

// Tab 状态
const activeTab = ref(0)

// 加载状态
const loading = ref({
  active: false,
  history: false,
  myVotes: false,
})

// 数据
const activeTopics = ref([])
const historyTopics = ref([])
const myVoteRecords = ref([])
const claimableRecords = computed(() => myVoteRecords.value.filter((record) => record.status === 'claimable' || record.status === 'claim_failed'))
const claimableAmount = computed(() => {
  return claimableRecords.value.reduce((sum, record) => {
    const amount = parseFloat(record.actualVotes ?? record.voteAmount ?? 0) || 0
    return sum + amount
  }, 0)
})

// 投票弹窗
const voteDialog = ref({
  show: false,
  topic: null,
  isSupport: true,
  amount: '',
})

// 用户 BK2 余额
const userBK2Balance = ref('0')
const balanceLoading = ref(false)
const BK2_CANISTER_ID = 'd4ytx-myaaa-aaaar-qb4zq-cai'

// 获取用户 BK2 余额
const fetchUserBK2Balance = async () => {
  if (!userStore.icpAddress) {
    balanceLoading.value = false
    return
  }
  balanceLoading.value = true
  try {
    const ModelContractActor = await ModelContract()
    const result = await ModelContractActor.getUserTokenBalance({
      tokenCid: Principal.fromText(BK2_CANISTER_ID),
      user: [Principal.fromText(userStore.icpAddress)],
    })
    userBK2Balance.value = formatAmount(Number(result || 0) / 1e8)
  } catch (error) {
    userBK2Balance.value = '0'
  } finally {
    balanceLoading.value = false
  }
}

// 计算实际支付金额（投票数量 + 手续费）
const actualPayment = computed(() => {
  if (!voteDialog.value.topic || !voteDialog.value.amount) return 0
  const amount = parseFloat(voteDialog.value.amount) || 0
  const fee = parseFloat(voteDialog.value.topic.feeAmount) || 0
  return Math.max(0, amount + fee)
})

// 设置最大金额
const setMaxAmount = () => {
  const balance = parseFloat(userBK2Balance.value) || 0
  const fee = parseFloat(voteDialog.value.topic?.feeAmount) || 0
  // 减去手续费后能投的最大金额
  const maxVoteAmount = Math.max(0, balance - fee)
  voteDialog.value.amount = maxVoteAmount.toFixed(4)
}

// 倒计时文本
const countdownText = ref('')
let countdownTimer = null

// 更新倒计时
const updateCountdown = () => {
  if (!voteDialog.value.topic?.endTime) {
    countdownText.value = ''
    return
  }

  const now = Math.floor(Date.now() / 1000)
  const endTime = voteDialog.value.topic.endTime
  const diff = endTime - now

  if (diff <= 0) {
    countdownText.value = t('vote.ended', '已结束')
    return
  }

  const days = Math.floor(diff / 86400)
  const hours = Math.floor((diff % 86400) / 3600)
  const minutes = Math.floor((diff % 3600) / 60)
  const seconds = diff % 60

  if (days > 0) {
    countdownText.value = `${days}天 ${hours}时 ${minutes}分`
  } else if (hours > 0) {
    countdownText.value = `${hours}时 ${minutes}分 ${seconds}秒`
  } else {
    countdownText.value = `${minutes}分 ${seconds}秒`
  }
}

// 开始倒计时
const startCountdown = () => {
  stopCountdown()
  updateCountdown()
  countdownTimer = setInterval(updateCountdown, 1000)
}

// 停止倒计时
const stopCountdown = () => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
    countdownTimer = null
  }
}

// 格式化状态
const formatStatus = (status) => {
  const statusMap = {
    pending: t('vote.statusPending', '待开始'),
    active: t('vote.statusActive', '进行中'),
    closed: t('vote.statusClosed', '已结束'),
    cancelled: t('vote.statusCancelled', '已取消'),
  }
  return statusMap[status] || status
}

// 格式化选项
const formatOption = (option) => {
  const optionMap = {
    support: t('vote.support', '支持'),
    oppose: t('vote.oppose', '反对'),
  }
  return optionMap[option] || option
}

// 格式化记录状态
const formatRecordStatus = (status) => {
  const statusMap = {
    pending: t('vote.recordPending', '待确认'),
    confirmed: t('vote.recordConfirmed', '已确认'),
    claimable: t('vote.recordClaimable', '可领取'),
    claimed: t('vote.recordClaimed', '已领取'),
    refunded: t('vote.recordRefunded', '已退款'),
    claim_failed: t('vote.recordClaimFailed', '领取失败'),
  }
  return statusMap[status] || status
}

// 格式化时间
const formatTime = (timestamp) => {
  if (!timestamp) return '-'
  const date = new Date(timestamp * 1000)
  return date.toLocaleString()
}

// 获取话题倒计时
const getTopicCountdown = (endTime) => {
  const now = Math.floor(Date.now() / 1000)
  const diff = endTime - now

  if (diff <= 0) {
    return t('vote.ended', '已结束')
  }

  const days = Math.floor(diff / 86400)
  const hours = Math.floor((diff % 86400) / 3600)
  const minutes = Math.floor((diff % 3600) / 60)

  if (days > 0) {
    return `${days}天 ${hours}时 ${minutes}分`
  } else if (hours > 0) {
    return `${hours}时 ${minutes}分`
  } else {
    return `${minutes}分`
  }
}

// 检查投票是否即将结束（剩余时间少于5分钟）
const VOTE_ENDING_THRESHOLD = 5 * 60 // 5分钟，单位秒

const isVoteEndingSoon = (endTime) => {
  if (!endTime) return false
  const now = Math.floor(Date.now() / 1000)
  const diff = endTime - now
  return diff > 0 && diff <= VOTE_ENDING_THRESHOLD
}

// 格式化金额
const formatAmount = (amount) => {
  if (!amount) return '0'
  return parseFloat(amount).toFixed(4)
}

// 计算支持百分比
const supportPercent = (topic) => {
  const total = parseFloat(topic.supportAmount || 0) + parseFloat(topic.opposeAmount || 0)
  if (total === 0) return 0
  return ((parseFloat(topic.supportAmount || 0) / total) * 100).toFixed(2)
}

// 计算反对百分比
const opposePercent = (topic) => {
  const total = parseFloat(topic.supportAmount || 0) + parseFloat(topic.opposeAmount || 0)
  if (total === 0) return 0
  return ((parseFloat(topic.opposeAmount || 0) / total) * 100).toFixed(2)
}

const recreateAgent = () => {
  return new HttpAgent({
    identity: getFinalIdentity(),
    host: 'https://ic0.app',
  })
}

// 获取投票 Actor
const getVoteActor = async () => {
  const agent = recreateAgent()
  return guardDelegationActor(Actor.createActor(voteIdlFactory, {
    agent,
    canisterId: VOTE_CANISTER_ID,
  }))
}

// 打开投票弹窗
const openVoteDialog = async (topic, isSupport) => {
  if (!userStore.isLogin) {
    showToast(t('vote.loginFirst', '请先登录'))
    return
  }

  // 检查投票是否即将结束
  if (isVoteEndingSoon(topic.endTime)) {
    showToast(t('vote.voteEndedSoon', '投票即将结束，暂停投票'))
    return
  }

  voteDialog.value = {
    show: true,
    topic,
    isSupport,
    amount: '',
  }
  // 获取用户 BK2 余额
  await fetchUserBK2Balance()
  // 启动倒计时
  startCountdown()
}

const openVoteDialogFromCard = ({ topic, isSupport }) => {
  openVoteDialog(topic, isSupport)
}

const onVoteDialogShowChange = (show) => {
  voteDialog.value.show = show
}

const onVoteDialogAmountChange = (amount) => {
  voteDialog.value.amount = amount
}

// 确认投票
const confirmVote = async () => {
  const { topic, isSupport, amount } = voteDialog.value

  if (!amount || parseFloat(amount) <= 0) {
    showToast(t('vote.inputValidAmount', '请输入有效的投票数量'))
    return
  }

  const minAmount = parseFloat(topic.minVoteAmount) || 1
  const fee = parseFloat(topic.feeAmount) || 0
  const voteAmount = parseFloat(amount)

  if (voteAmount < minAmount) {
    showToast(t('vote.amountTooSmall', '投票数量不能低于最低票数'))
    return
  }

  // 检查余额是否足够支付（投票数量 + 手续费）
  const totalPayment = voteAmount + fee
  const balance = parseFloat(userBK2Balance.value) || 0
  if (balance < totalPayment) {
    showToast(t('vote.insufficientBalance', '余额不足'))
    return
  }

  const voteAmountRaw = BigInt(Math.floor(parseFloat(amount) * 1e8))
  let password = ''
  if (voteAmountRaw > 0n) {
    password = await requestPayPassword()
    if (!password) return
  }

  showLoadingToast({
    message: t('vote.voting', '投票中...'),
    forbidClick: true,
  })

  try {
    const voteActor = await getVoteActor()

    const result = await voteActor.vote({
      yesOrNo: isSupport,
      tokenCid: Principal.fromText(BK2_CANISTER_ID),
      password,
      amount: voteAmountRaw,
      addr: Principal.fromText(topic.voteAddress),
    })

    if ('ok' in result) {
      showToast(t('vote.voteSuccess', '投票成功'))
      fetchActiveTopics()
      voteDialog.value.show = false
    } else {
      throw new Error(formatPasswordResultError(result.err, t) || t('vote.voteFailed', '投票失败'))
    }
  } catch (error) {
    showToast(error.message || t('vote.voteFailed', '投票失败'))
  } finally {
    closeToast()
  }
}

// 一键领取所有可领取投票记录
const claimAllVoteRecords = async () => {
  if (!userStore.isLogin) {
    showToast(t('vote.loginFirst', '请先登录'))
    return
  }

  if (claimableRecords.value.length === 0) {
    showToast(t('vote.noMyVotes', '暂无投票记录'))
    return
  }

  showLoadingToast({
    message: t('vote.claiming', '领取中...'),
    forbidClick: true,
  })

  try {
    const btcAddress = userStore.btcAddress || userStore.userBTCAddress
    if (!btcAddress) {
      throw new Error(t('vote.connectWalletFirst', '请先连接钱包'))
    }

    const result = await executeVoteClaim({
      address: btcAddress,
      icpAddress: userStore.icpAddress,
      getNonceFn: ({ address }) => request.post('/v1/vote/claims/nonce', { address }),
      claimFn: (payload) => request.post('/v1/vote/claims', payload),
    })

    if (result.success) {
      showToast(`${t('vote.claimSuccess', '领取成功')} (${result.claimedCount || 0})`)
      fetchMyVoteRecords()
    } else {
      throw new Error(result.error || 'Claim failed')
    }
  } catch (error) {
    showToast(error.message || t('vote.claimFailed', '领取失败'))
  } finally {
    closeToast()
  }
}

// 获取进行中话题
const fetchActiveTopics = async () => {
  loading.value.active = true
  try {
    const res = await request.get('/v1/vote/active-topics', {
      params: { lang: getVoteLang() },
    })
    activeTopics.value = res.items || []
  } catch {
    showToast(t('vote.fetchFailed', '获取议题列表失败'))
  } finally {
    loading.value.active = false
  }
}

// 获取历史话题
const fetchHistoryTopics = async () => {
  loading.value.history = true
  try {
    const res = await request.get('/v1/vote/topics/history', {
      params: {
        lang: getVoteLang(),
      },
    })
    historyTopics.value = res.items || []
  } catch {
    showToast(t('vote.fetchFailed', '获取历史话题失败'))
  } finally {
    loading.value.history = false
  }
}

// 获取我的投票记录
const fetchMyVoteRecords = async () => {
  if (!userStore.icpAddress) return
  loading.value.myVotes = true
  try {
    const res = await request.get('/v1/vote/records', {
      params: {
        icpAddress: userStore.icpAddress,
        page: 1,
        pageSize: 20,
      },
    })
    myVoteRecords.value = res.items || []
  } catch {
    showToast(t('vote.fetchFailed', '获取投票记录失败'))
  } finally {
    loading.value.myVotes = false
  }
}

// 监听 tab 切换
watch(activeTab, (newTab) => {
  if (newTab === 0) fetchActiveTopics()
  else if (newTab === 1) fetchHistoryTopics()
  else if (newTab === 2) fetchMyVoteRecords()
})

onMounted(async () => {
  // 尝试恢复登录状态（用于页面刷新后）
  if (!userStore.isLogin) {
    await restoreLogin()
  }
  fetchActiveTopics()
})

// 组件卸载时清理倒计时
onUnmounted(() => {
  stopCountdown()
})
</script>

<style scoped lang="scss">
.vote-page {
  min-height: 100vh;
  background-color: #f7faff;
  background-image: radial-gradient(80% 45% at 50% 0%, rgba(54, 89, 223, 0.08), transparent 70%);
}

.header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(16, 24, 40, 0.06);

  .back {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #f2f4f7;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #101828;
    cursor: pointer;
  }

  .title {
    font-size: 17px;
    font-weight: 700;
    color: #101828;
  }

  .placeholder {
    width: 36px;
  }
}

.vote-tabs {
  :deep(.van-tabs__wrap) {
    position: sticky;
    top: 60px;
    z-index: 19;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #eef2f8;
  }

  :deep(.van-tab) {
    color: #98a2b3;
    font-weight: 600;
  }

  :deep(.van-tab--active) {
    color: #3659df;
  }

  :deep(.van-tabs__line) {
    background: #3659df;
    width: 28px !important;
    height: 3px;
    border-radius: 99px;
  }

  :deep(.van-tabs__nav) {
    background: transparent;
  }

  :deep(.van-tabs__content) {
    padding-bottom: 28px;
  }
}

.loading-state {
  display: flex;
  justify-content: center;
  padding: 64px 0;
}

.topics-list,
.records-wrap {
  width: min(100%, 800px);
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}

.empty-state {
  padding: 72px 16px;

  :deep(.van-empty__description) {
    color: #98a2b3;
    font-size: 14px;
  }
}
</style>
