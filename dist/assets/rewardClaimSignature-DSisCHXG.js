const REWARD_CLAIM_MESSAGE_PREFIX = "Claim BK2 node rewards: ";
const buildRewardClaimMessage = (nonce) => `${REWARD_CLAIM_MESSAGE_PREFIX}${nonce}`;
const normalizeRewardClaimSignature = (signature) => {
  return String(signature ?? "").trim();
};
const parseRewardClaimNoncePayload = (payload) => {
  var _a, _b, _c;
  const data = (payload == null ? void 0 : payload.data) || payload || {};
  const nonce = data.nonce ?? ((_a = data.data) == null ? void 0 : _a.nonce) ?? data.claimNonce ?? "";
  const message = data.message ?? data.signMessage ?? ((_b = data.data) == null ? void 0 : _b.message) ?? ((_c = data.data) == null ? void 0 : _c.signMessage) ?? "";
  return {
    nonce,
    message
  };
};
const buildRewardClaimRequestPayload = ({ address, signature, rewardType, icpAddress }) => {
  return {
    address,
    signature,
    rewardType,
    icpAddress
  };
};
export {
  buildRewardClaimRequestPayload as a,
  buildRewardClaimMessage as b,
  normalizeRewardClaimSignature as n,
  parseRewardClaimNoncePayload as p
};
