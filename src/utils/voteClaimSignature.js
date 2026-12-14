/**
 * 投票领取签名文案（必须与后端 voteClaimMessage 保持一致）
 */
export const VOTE_CLAIM_MESSAGE_PREFIX = 'Claim BK2 vote rewards: '

/**
 * 构建投票领取签名消息。
 */
export const buildVoteClaimMessage = (nonce) => `${VOTE_CLAIM_MESSAGE_PREFIX}${nonce}`

/**
 * 归一化钱包返回的签名。
 */
export const normalizeVoteClaimSignature = (signature) => {
  return String(signature ?? '').trim()
}

/**
 * 解析投票领取 nonce 接口响应，兼容不同字段。
 */
export const parseVoteClaimNoncePayload = (payload) => {
  const data = payload?.data || payload || {}
  const nonce = data.nonce ?? data.data?.nonce ?? ''
  const message = data.message ?? data.signMessage ?? data.data?.message ?? data.data?.signMessage ?? ''

  return {
    nonce,
    message,
  }
}

/**
 * 构建 /v1/vote/claims 请求体。
 */
export const buildVoteClaimRequestPayload = ({ address, signature, icpAddress }) => {
  return {
    address,
    signature,
    icpAddress,
  }
}

/**
 * 使用钱包对消息签名。
 */
export const signMessageWithWallet = async (message, address, wallet = null) => {
  const w = wallet || window.unisat || window.okxwallet || window.tokenpocket

  if (!w) {
    throw new Error('No wallet found. Please connect your wallet first.')
  }

  if (w.signMessage) {
    return w.signMessage(message)
  }

  if (w.bitcoin?.signMessage) {
    return w.bitcoin.signMessage(message, address)
  }

  throw new Error('Wallet does not support message signing')
}

/**
 * 完整投票一键领取流程。
 */
export const executeVoteClaim = async ({ address, icpAddress, getNonceFn, claimFn, wallet = null }) => {
  const noncePayload = await getNonceFn({ address })
  const { nonce, message } = parseVoteClaimNoncePayload(noncePayload)

  if (!nonce) {
    throw new Error('Failed to get vote claim nonce')
  }

  const signMessage = message || buildVoteClaimMessage(nonce)
  const signature = await signMessageWithWallet(signMessage, address, wallet)
  const normalizedSignature = normalizeVoteClaimSignature(signature)

  const payload = buildVoteClaimRequestPayload({
    address,
    signature: normalizedSignature,
    icpAddress,
  })

  return claimFn(payload)
}
