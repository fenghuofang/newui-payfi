/**
 * 奖励领取签名文案（必须与后端 claimMessage 保持一致）
 * 后端当前格式：Claim BK2 node rewards: {nonce}
 */
export const REWARD_CLAIM_MESSAGE_PREFIX = 'Claim BK2 node rewards: '

/**
 * 构建钱包签名消息。
 * 注意：这里的消息文本属于协议字段，不能随意改动，否则后端验签会失败。
 */
export const buildRewardClaimMessage = (nonce) => `${REWARD_CLAIM_MESSAGE_PREFIX}${nonce}`

/**
 * 归一化钱包返回的签名。
 * 后端要求 Base64 字符串，去除首尾空格可避免部分钱包返回异常格式。
 */
export const normalizeRewardClaimSignature = (signature) => {
  return String(signature ?? '').trim()
}

/**
 * 解析 nonce 接口响应，兼容不同字段命名。
 */
export const parseRewardClaimNoncePayload = (payload) => {
  const data = payload?.data || payload || {}
  const nonce =
    data.nonce ??
    data.data?.nonce ??
    data.claimNonce ??
    ''
  const message =
    data.message ??
    data.signMessage ??
    data.data?.message ??
    data.data?.signMessage ??
    ''

  return {
    nonce,
    message,
  }
}

/**
 * 构建 /v1/rewards/claims 请求体。
 * @param {Object} params
 * @param {string} params.address BTC 地址（必须与签名钱包地址一致）
 * @param {string} params.signature 钱包对 claim message 的 Base64 签名
 * @param {string} params.rewardType 奖励类型（node / node_bk2 / prize_pool / milestone）
 * @param {string} params.icpAddress ICP 地址（可选）
 */
export const buildRewardClaimRequestPayload = ({ address, signature, rewardType, icpAddress }) => {
  return {
    address,
    signature,
    rewardType,
    icpAddress,
  }
}
