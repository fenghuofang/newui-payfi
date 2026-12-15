import { u as useI18n, j as createElementBlock, f as openBlock, g as createBaseVNode, t as toDisplayString, i as unref, D as normalizeStyle, r as ref, o as onMounted, e as resolveComponent, k as createCommentVNode, s as createVNode, n as normalizeClass, F as Fragment, d as withCtx, S as createTextVNode, I as nextTick, c as createBlock, q as renderList, a4 as useUserStore, A as computed, w as watch, R as onUnmounted, p as useRouter, a5 as showToast, a6 as showLoadingToast, a7 as closeToast, P as Principal, a8 as HttpAgent, a9 as getFinalIdentity } from "./index-Di77-UUG.js";
import { u as useWeb3, g as guardDelegationActor, A as Actor } from "./useWeb3-BxU7nV_4.js";
import { r as request } from "./request-DKB5sXEr.js";
import { c as requestPayPassword } from "./payPassword--kVGc0RT.js";
import { f as formatPasswordResultError } from "./passwordResult-hhHnnRn4.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const idlFactory = ({ IDL }) => {
  const Result_22 = IDL.Variant({
    "ok": IDL.Record({
      "lpTokens": IDL.Nat,
      "tokensUsed": IDL.Nat,
      "btcUsed": IDL.Nat
    }),
    "err": IDL.Text
  });
  const Result = IDL.Variant({ "ok": IDL.Null, "err": IDL.Text });
  const Result_8 = IDL.Variant({ "ok": IDL.Text, "err": IDL.Text });
  const BurnResult = IDL.Record({
    "releaseAmount": IDL.Nat,
    "burnAmount": IDL.Nat
  });
  const Result_21 = IDL.Variant({ "ok": BurnResult, "err": IDL.Text });
  const BurnResultV2 = IDL.Record({
    "burnAmount": IDL.Nat,
    "prizePoolAmount": IDL.Nat,
    "lpRewardAmount": IDL.Nat,
    "nodeRewardAmount": IDL.Nat
  });
  const Result_20 = IDL.Variant({ "ok": BurnResultV2, "err": IDL.Text });
  const Result_3 = IDL.Variant({ "ok": IDL.Nat, "err": IDL.Text });
  const CreateTokenArgs = IDL.Record({
    "name": IDL.Text,
    "description": IDL.Opt(IDL.Text),
    "singleMintAmount": IDL.Opt(IDL.Nat),
    "iconUrl": IDL.Opt(IDL.Text),
    "symbol": IDL.Text
  });
  const Result_19 = IDL.Variant({ "ok": IDL.Principal, "err": IDL.Text });
  const Result_18 = IDL.Variant({
    "ok": IDL.Vec(
      IDL.Record({ "tokenCid": IDL.Principal, "recoveredCycles": IDL.Nat })
    ),
    "err": IDL.Text
  });
  const Result_17 = IDL.Variant({
    "ok": IDL.Record({
      "tokenCid": IDL.Principal,
      "recoveredCycles": IDL.Nat
    }),
    "err": IDL.Text
  });
  const Result_15 = IDL.Variant({
    "ok": IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Nat)),
    "err": IDL.Text
  });
  const Time = IDL.Int;
  const Release = IDL.Record({
    "tokenCid": IDL.Principal,
    "amount": IDL.Nat,
    "releaseTime": Time
  });
  const LiquidityPool = IDL.Record({
    "tokenReserve": IDL.Nat,
    "totalLPTokens": IDL.Nat,
    "tokenCid": IDL.Principal,
    "createdAt": Time,
    "lastUpdated": Time,
    "tokenFeesPaid": IDL.Nat,
    "sellTxCount": IDL.Nat,
    "volume": IDL.Nat,
    "btcReserve": IDL.Nat,
    "buyTxCount": IDL.Nat,
    "btcFeesPaid": IDL.Nat
  });
  const Result_16 = IDL.Variant({ "ok": IDL.Float64, "err": IDL.Text });
  const AmmTransactionType = IDL.Variant({
    "AddLiquidity": IDL.Null,
    "SwapTokenToBtc": IDL.Null,
    "SwapBtcToToken": IDL.Null,
    "RemoveLiquidity": IDL.Null
  });
  const AmmTradeRecord = IDL.Record({
    "id": IDL.Nat,
    "lpTokens": IDL.Opt(IDL.Nat),
    "tradeType": AmmTransactionType,
    "tokenCid": IDL.Principal,
    "trader": IDL.Principal,
    "tokenAmount": IDL.Nat,
    "timestamp": Time,
    "price": IDL.Float64,
    "btcAmount": IDL.Nat
  });
  const PaginationResult_3 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(AmmTradeRecord)
  });
  const BK2Group1Reward = IDL.Record({
    "user": IDL.Principal,
    "timestamp": IDL.Nat,
    "amount": IDL.Nat
  });
  const PaginationResult_7 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(BK2Group1Reward)
  });
  const LPTokenHolder = IDL.Record({
    "lpTokens": IDL.Nat,
    "user": IDL.Principal
  });
  const BK2RewardTokenType = IDL.Variant({
    "BK2": IDL.Null,
    "BTC": IDL.Null
  });
  const BK2RewardType = IDL.Variant({
    "LpReward": IDL.Null,
    "NewLpReward": IDL.Null,
    "DynamicDividend": IDL.Null
  });
  const BK2Reward = IDL.Record({
    "rewardTokenType": BK2RewardTokenType,
    "rewardType": BK2RewardType,
    "timestamp": IDL.Nat,
    "amount": IDL.Nat
  });
  const PaginationResult_6 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(BK2Reward)
  });
  const Income = IDL.Record({
    "from": IDL.Principal,
    "timestamp": IDL.Nat,
    "amount": IDL.Float64
  });
  const Candle = IDL.Record({
    "low": IDL.Float64,
    "high": IDL.Float64,
    "close": IDL.Float64,
    "open": IDL.Float64,
    "time": IDL.Nat,
    "volume": IDL.Nat
  });
  const Result_14 = IDL.Variant({ "ok": IDL.Vec(Candle), "err": IDL.Text });
  const LiquidityPoolBtcStatisticsExtended = IDL.Record({
    "removeBtcAmount": IDL.Nat,
    "openingPrice": IDL.Float64,
    "highestPrice": IDL.Float64,
    "lowestPrice": IDL.Float64,
    "addBtcAmount": IDL.Nat
  });
  const PaginationResult_5 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(LPTokenHolder)
  });
  const Result_13 = IDL.Variant({
    "ok": PaginationResult_5,
    "err": IDL.Text
  });
  const Result_12 = IDL.Variant({
    "ok": IDL.Record({
      "cityFee": IDL.Nat,
      "feeReceiver": IDL.Principal,
      "bridgeManager": IDL.Principal,
      "platformCoinName": IDL.Text,
      "createTokenCycles": IDL.Nat,
      "ckBtcConverter": IDL.Principal,
      "launchFee": IDL.Nat
    }),
    "err": IDL.Text
  });
  const RewardStatistics = IDL.Record({
    "btcClaimable": IDL.Nat,
    "btcAll": IDL.Nat,
    "bk2Claimable": IDL.Nat,
    "bk2All": IDL.Nat
  });
  const TokenHolder = IDL.Record({
    "balance": IDL.Nat,
    "user": IDL.Principal
  });
  const PaginationResult_4 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(TokenHolder)
  });
  const Result_11 = IDL.Variant({
    "ok": PaginationResult_4,
    "err": IDL.Text
  });
  const Subaccount = IDL.Vec(IDL.Nat8);
  const Account = IDL.Record({
    "owner": IDL.Principal,
    "subaccount": IDL.Opt(Subaccount)
  });
  const TokenType = IDL.Variant({
    "SRC20": IDL.Null,
    "ICRC": IDL.Null,
    "BRC20": IDL.Null
  });
  const TokenState = IDL.Variant({
    "Disabled": IDL.Null,
    "Trading": IDL.Null,
    "Funding": IDL.Null
  });
  const TokenInfo = IDL.Record({
    "id": IDL.Nat,
    "fee": IDL.Nat,
    "creator": IDL.Principal,
    "decimals": IDL.Nat8,
    "minting_account": IDL.Opt(Account),
    "name": IDL.Text,
    "collateral": IDL.Nat,
    "description": IDL.Opt(IDL.Text),
    "min_burn_amount": IDL.Nat,
    "max_supply": IDL.Nat,
    "tokenType": IDL.Opt(TokenType),
    "iconUrl": IDL.Opt(IDL.Text),
    "created_time": Time,
    "symbol": IDL.Text,
    "canisterId": IDL.Principal,
    "tokenState": TokenState
  });
  const TokenInfoExtended = IDL.Record({
    "tradingVolume": IDL.Nat,
    "marketcap": IDL.Nat,
    "kline7d": IDL.Opt(IDL.Vec(Candle)),
    "sellTxCount": IDL.Nat,
    "price1h": IDL.Float64,
    "price5m": IDL.Float64,
    "price6h": IDL.Float64,
    "buyTxCount": IDL.Nat,
    "tokenInfo": TokenInfo,
    "price": IDL.Float64,
    "price24h": IDL.Float64,
    "fundingPercent": IDL.Float64,
    "holderCount": IDL.Nat
  });
  const PaginationResult = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(TokenInfoExtended)
  });
  const TradeType = IDL.Variant({ "Buy": IDL.Null, "Sell": IDL.Null });
  const TradeRecord = IDL.Record({
    "id": IDL.Nat,
    "tradeType": TradeType,
    "tokenCid": IDL.Principal,
    "trader": IDL.Principal,
    "tokenAmount": IDL.Nat,
    "timestamp": Time,
    "price": IDL.Float64,
    "btcAmount": IDL.Nat
  });
  const PaginationResult_1 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(TradeRecord)
  });
  const UserTokenBalance = IDL.Record({
    "balance": IDL.Nat,
    "tokenInfoExtended": TokenInfoExtended
  });
  const LiquidityPosition = IDL.Record({
    "feeEarningsTokens": IDL.Nat,
    "lpTokens": IDL.Nat,
    "providedBtc": IDL.Nat,
    "sharePercent": IDL.Float64,
    "tokenInfoExtended": TokenInfoExtended,
    "feeEarningsBtc": IDL.Nat,
    "providedTokens": IDL.Nat
  });
  const PaginationResult_2 = IDL.Record({
    "total": IDL.Nat,
    "offset": IDL.Nat,
    "limit": IDL.Nat,
    "items": IDL.Vec(LiquidityPosition)
  });
  const Result_10 = IDL.Variant({
    "ok": PaginationResult_2,
    "err": IDL.Text
  });
  const VoteRecord = IDL.Record({
    "tokenCid": IDL.Principal,
    "voter": IDL.Principal,
    "addr": IDL.Principal,
    "yesOrNo": IDL.Bool,
    "timestamp": IDL.Nat,
    "amount": IDL.Nat
  });
  const Result_9 = IDL.Variant({
    "ok": IDL.Vec(VoteRecord),
    "err": IDL.Text
  });
  const Result_7 = IDL.Variant({
    "ok": IDL.Record({
      "lpTokens": IDL.Nat,
      "btcRequired": IDL.Nat,
      "tokensRequired": IDL.Nat
    }),
    "err": IDL.Text
  });
  const Result_6 = IDL.Variant({
    "ok": IDL.Record({
      "usdPrice": IDL.Float64,
      "platformCoinAmount": IDL.Nat,
      "btcPrice": IDL.Float64,
      "platformCoinPrice": IDL.Float64
    }),
    "err": IDL.Text
  });
  const Result_5 = IDL.Variant({
    "ok": IDL.Record({
      "btcOut": IDL.Nat,
      "tokensOut": IDL.Nat,
      "lpTokensBurned": IDL.Nat
    }),
    "err": IDL.Text
  });
  const Result_4 = IDL.Variant({
    "ok": IDL.Record({ "tokenAmount": IDL.Nat, "btcAmount": IDL.Nat }),
    "err": IDL.Text
  });
  const Result_2 = IDL.Variant({ "ok": IDL.Bool, "err": IDL.Text });
  const TokenInfoUpdate = IDL.Record({
    "name": IDL.Opt(IDL.Text),
    "description": IDL.Opt(IDL.Text),
    "max_supply": IDL.Opt(IDL.Nat),
    "tokenType": IDL.Opt(TokenType),
    "iconUrl": IDL.Opt(IDL.Text),
    "symbol": IDL.Opt(IDL.Text)
  });
  const Result_1 = IDL.Variant({
    "ok": IDL.Record({ "cityFee": IDL.Nat, "launchFee": IDL.Nat }),
    "err": IDL.Text
  });
  const TokenRegistry = IDL.Service({
    "addBridgeTxRecord": IDL.Func([IDL.Text], [], []),
    "addLiquidity": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "minLpTokens": IDL.Nat,
          "maxTokenAmount": IDL.Nat,
          "btcAmount": IDL.Nat
        })
      ],
      [Result_22],
      []
    ),
    "addToBlacklist": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "bindInviteCode": IDL.Func([IDL.Text], [Result_8], []),
    "bindInviteCodeByOwner": IDL.Func(
      [
        IDL.Record({
          "inviter": IDL.Opt(IDL.Principal),
          "code": IDL.Text,
          "user": IDL.Principal
        })
      ],
      [Result_8],
      []
    ),
    "bindNewInviteCodeByOwner": IDL.Func(
      [
        IDL.Record({
          "inviter": IDL.Opt(IDL.Principal),
          "code": IDL.Text,
          "user": IDL.Principal
        })
      ],
      [Result_8],
      []
    ),
    "bridgeInscriptionToken": IDL.Func(
      [
        IDL.Record({
          "ticker": IDL.Text,
          "recipient": IDL.Principal,
          "description": IDL.Opt(IDL.Text),
          "tokenName": IDL.Text,
          "tokenType": IDL.Text,
          "btcTx": IDL.Text,
          "amount": IDL.Nat,
          "iconUrl": IDL.Opt(IDL.Text)
        })
      ],
      [IDL.Nat],
      []
    ),
    "burnBk2TokenPool": IDL.Func(
      [IDL.Record({ "amount": IDL.Nat })],
      [Result_21],
      []
    ),
    "burnBk2TokenPoolV2": IDL.Func(
      [IDL.Record({ "amount": IDL.Nat })],
      [Result_20],
      []
    ),
    "burnPlatformCoinTokens": IDL.Func(
      [IDL.Record({ "usdValue": IDL.Float64, "cardID": IDL.Text })],
      [Result_3],
      []
    ),
    "buyToken": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal, "btcAmount": IDL.Nat })],
      [Result_3],
      []
    ),
    "calculateFee": IDL.Func(
      [IDL.Record({ "btcAmount": IDL.Nat })],
      [IDL.Nat],
      ["query"]
    ),
    "claimBk2DynamicDividendBtc": IDL.Func([], [Result_3], []),
    "claimBk2LpReward": IDL.Func([], [Result_3], []),
    "claimRewards": IDL.Func([], [Result_3], []),
    "createBk2ModelToken": IDL.Func([CreateTokenArgs], [Result_19], []),
    "createBkModelToken": IDL.Func([CreateTokenArgs], [Result_19], []),
    "createToken": IDL.Func([CreateTokenArgs], [Result_19], []),
    "deleteAllTokens": IDL.Func([], [Result_18], []),
    "deleteToken": IDL.Func([IDL.Principal], [Result_17], []),
    "depositCyclesToThis": IDL.Func([], [], []),
    "depositCyclesToToken": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal, "cyclesAmount": IDL.Nat })],
      [Result],
      []
    ),
    "enableAutoWithdrawPlatformRewards": IDL.Func(
      [IDL.Record({ "seconds": IDL.Nat, "enable": IDL.Bool })],
      [Result_8],
      []
    ),
    "getAllTokenCyclesBalance": IDL.Func([], [Result_15], []),
    "getAllUserReleaseRecords": IDL.Func([], [IDL.Vec(Release)], ["query"]),
    "getAmmFeeRates": IDL.Func(
      [],
      [
        IDL.Record({
          "lpFeeRate": IDL.Float64,
          "platformFeeRate": IDL.Float64,
          "totalFeeRate": IDL.Float64
        })
      ],
      ["query"]
    ),
    "getAmmPoolInfo": IDL.Func(
      [IDL.Principal],
      [IDL.Opt(LiquidityPool)],
      ["query"]
    ),
    "getAmmPrice": IDL.Func([IDL.Principal], [Result_16], ["query"]),
    "getAmmTradeHistory": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getAvailablePlatformRewards": IDL.Func([], [IDL.Float64], ["query"]),
    "getAvailableRewards": IDL.Func([], [IDL.Float64], ["query"]),
    "getBK2Group1Reward": IDL.Func(
      [
        IDL.Record({
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_7],
      ["query"]
    ),
    "getBK2LpHolders": IDL.Func([], [IDL.Vec(LPTokenHolder)], ["query"]),
    "getBk2AddBtcCache": IDL.Func([], [Result_15], []),
    "getBk2AddLpMinAmount": IDL.Func([], [IDL.Nat], ["query"]),
    "getBk2BtcMilestoneRecords": IDL.Func(
      [],
      [
        IDL.Record({
          "btcReserve3Btc": IDL.Bool,
          "tokenReserve21W": IDL.Bool
        })
      ],
      ["query"]
    ),
    "getBk2BurnTotals": IDL.Func([], [IDL.Nat], ["query"]),
    "getBk2CoFounderAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2CoinName": IDL.Func([], [IDL.Text], ["query"]),
    "getBk2DynamicDividendRates": IDL.Func([], [IDL.Vec(IDL.Nat)], ["query"]),
    "getBk2DynamicDividendRemainingClaim": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2DynamicDividendRemainingReceiver": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2EcosystemConstructionAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2GroupAddress1": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBk2GroupOurFundAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2GroupRewardAddress1": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2InsuranceVaultAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2LpRewardAddress": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBk2LpRewardRecords": IDL.Func(
      [
        IDL.Record({
          "user": IDL.Opt(IDL.Principal),
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_6],
      ["query"]
    ),
    "getBk2LpTotalBtc": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [IDL.Nat],
      ["query"]
    ),
    "getBk2Milestones": IDL.Func(
      [],
      [
        IDL.Record({
          "tokenReserve21W": IDL.Bool,
          "milestone130Btc": IDL.Bool,
          "milestone10Btc": IDL.Bool,
          "milestone100Btc": IDL.Bool,
          "milestone30Btc": IDL.Bool,
          "milestone50Btc": IDL.Bool,
          "milestone3Btc": IDL.Bool,
          "milestone70Btc": IDL.Bool
        })
      ],
      ["query"]
    ),
    "getBk2NodeRewardAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2OperatorFeeReceiver": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2Owner": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBk2PrizePoolAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2ProfitTaxReceiver": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2RewardRecords": IDL.Func(
      [
        IDL.Record({
          "user": IDL.Opt(IDL.Principal),
          "rewardTokenType": IDL.Opt(BK2RewardTokenType),
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat),
          "rewardType": IDL.Opt(BK2RewardType)
        })
      ],
      [PaginationResult_6],
      ["query"]
    ),
    "getBk2RootInviterAddress": IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getBk2SlippageFeeRates": IDL.Func(
      [],
      [
        IDL.Record({
          "profitInsuranceRate": IDL.Nat,
          "operationRate": IDL.Nat,
          "profitNodeRate": IDL.Nat,
          "profitRate": IDL.Nat,
          "nodeRate": IDL.Nat
        })
      ],
      ["query"]
    ),
    "getBk2TempUserLpCache": IDL.Func([], [Result_15], []),
    "getBkBtcFeeReceiver": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBkBtcLpOwner": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBkBtcOwner": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBkBtcPrizePool": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getBkbtcBurnTotalAmount": IDL.Func([], [IDL.Nat], ["query"]),
    "getBlacklist": IDL.Func([], [IDL.Vec(IDL.Principal)], ["query"]),
    "getBridgeTxRecords": IDL.Func([], [IDL.Vec(IDL.Text)], ["query"]),
    "getFeeIncomeHistory": IDL.Func(
      [],
      [IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Vec(Income)))],
      ["query"]
    ),
    "getFeeWithdrawalHistory": IDL.Func(
      [],
      [IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Vec(Income)))],
      ["query"]
    ),
    "getInviteOwner": IDL.Func([], [IDL.Opt(IDL.Principal)], ["query"]),
    "getInviteby": IDL.Func([], [IDL.Text], ["query"]),
    "getInvitedUsers": IDL.Func(
      [IDL.Record({ "inviter": IDL.Opt(IDL.Principal) })],
      [IDL.Vec(IDL.Principal)],
      ["query"]
    ),
    "getInviterAddress": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getKlineData": IDL.Func(
      [
        IDL.Record({
          "resolutionMinutes": IDL.Nat,
          "tokenCid": IDL.Principal,
          "last": IDL.Nat
        })
      ],
      [Result_14],
      ["query"]
    ),
    "getLiquidityPoolsStatistics": IDL.Func(
      [IDL.Principal],
      [LiquidityPoolBtcStatisticsExtended],
      ["query"]
    ),
    "getLiquidityTradeHistory": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getLpTokenBalance": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal, "user": IDL.Principal })],
      [IDL.Nat],
      ["query"]
    ),
    "getLpTokenHolders": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [Result_13],
      ["query"]
    ),
    "getMinSwapAmounts": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal })],
      [
        IDL.Record({
          "minTokenSwapAmount": IDL.Float64,
          "minBtcSwapAmount": IDL.Nat
        })
      ],
      ["query"]
    ),
    "getMyInviteCode": IDL.Func([], [IDL.Text], []),
    "getOwner": IDL.Func([], [IDL.Principal], ["query"]),
    "getParams": IDL.Func([], [Result_12], ["query"]),
    "getRewardStatistics": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [RewardStatistics],
      ["query"]
    ),
    "getSwapTradeHistory": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getThisCyclesBalance": IDL.Func([], [IDL.Nat], ["query"]),
    "getTokenCIDById": IDL.Func(
      [IDL.Record({ "id": IDL.Nat })],
      [IDL.Opt(IDL.Principal)],
      ["query"]
    ),
    "getTokenFundingPercent": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal })],
      [IDL.Float64],
      ["query"]
    ),
    "getTokenHolderCount": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal })],
      [IDL.Nat],
      ["query"]
    ),
    "getTokenHolders": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [Result_11],
      ["query"]
    ),
    "getTokenInfoByCID": IDL.Func(
      [IDL.Record({ "cid": IDL.Principal })],
      [IDL.Opt(TokenInfo)],
      ["query"]
    ),
    "getTokenInfoExtendedByCID": IDL.Func(
      [IDL.Record({ "cid": IDL.Principal })],
      [IDL.Opt(TokenInfoExtended)],
      ["query"]
    ),
    "getTokenList": IDL.Func(
      [
        IDL.Opt(
          IDL.Record({
            "sortDirection": IDL.Opt(
              IDL.Variant({ "asc": IDL.Null, "desc": IDL.Null })
            ),
            "sortBy": IDL.Opt(
              IDL.Variant({
                "marketcap": IDL.Null,
                "volume": IDL.Null,
                "createdTime": IDL.Null,
                "price1h": IDL.Null,
                "price5m": IDL.Null,
                "price6h": IDL.Null,
                "txCount": IDL.Null,
                "price24h": IDL.Null
              })
            ),
            "offset": IDL.Opt(IDL.Nat),
            "limit": IDL.Opt(IDL.Nat)
          })
        )
      ],
      [PaginationResult],
      ["query"]
    ),
    "getTokenTradeHistory": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_1],
      ["query"]
    ),
    "getTotalBtcPlatformFees": IDL.Func([], [IDL.Nat], ["query"]),
    "getTotalMarketCap": IDL.Func([], [IDL.Nat], ["query"]),
    "getTotalTokenCount": IDL.Func([], [IDL.Nat], ["query"]),
    "getTotalTokenPlatformFees": IDL.Func([], [IDL.Nat], ["query"]),
    "getTradingTokenList": IDL.Func(
      [],
      [IDL.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserAllTokenBalances": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [IDL.Vec(UserTokenBalance)],
      ["composite_query"]
    ),
    "getUserAmmTradeHistory": IDL.Func(
      [
        IDL.Record({
          "user": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_3],
      ["query"]
    ),
    "getUserCreatedTokenList": IDL.Func(
      [IDL.Record({ "user": IDL.Principal })],
      [IDL.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserFavoriteTokens": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [IDL.Vec(TokenInfoExtended)],
      ["query"]
    ),
    "getUserLiquidityPositions": IDL.Func(
      [
        IDL.Record({
          "user": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [Result_10],
      ["query"]
    ),
    "getUserReleaseRecords": IDL.Func(
      [IDL.Principal],
      [IDL.Vec(Release)],
      ["query"]
    ),
    "getUserTokenBalance": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "user": IDL.Opt(IDL.Principal)
        })
      ],
      [IDL.Nat],
      ["composite_query"]
    ),
    "getUserTradeHistory": IDL.Func(
      [
        IDL.Record({
          "user": IDL.Principal,
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat)
        })
      ],
      [PaginationResult_1],
      ["query"]
    ),
    "getValidDynamicDividendGenerations": IDL.Func(
      [IDL.Record({ "user": IDL.Opt(IDL.Principal) })],
      [Result_3],
      ["query"]
    ),
    "getVoteCache": IDL.Func([], [Result_9], []),
    "hasProfitTax": IDL.Func([], [IDL.Bool], ["query"]),
    "hasUserFavoritedToken": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "user": IDL.Opt(IDL.Principal)
        })
      ],
      [IDL.Bool],
      ["query"]
    ),
    "internalTransfer": IDL.Func(
      [
        IDL.Record({
          "to": IDL.Principal,
          "tokenCid": IDL.Opt(IDL.Principal),
          "isBtc": IDL.Bool,
          "amount": IDL.Nat
        })
      ],
      [Result_8],
      []
    ),
    "isBlacklisted": IDL.Func([IDL.Principal], [IDL.Bool], ["query"]),
    "isCardActivated": IDL.Func(
      [IDL.Record({ "cardID": IDL.Text })],
      [IDL.Bool],
      ["query"]
    ),
    "isTokenNameExists": IDL.Func([IDL.Text], [IDL.Bool], ["query"]),
    "mintPlatformCoin": IDL.Func(
      [IDL.Record({ "user": IDL.Principal, "amount": IDL.Nat })],
      [Result_3],
      []
    ),
    "previewAddLiquidity": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "tokenAmount": IDL.Opt(IDL.Nat),
          "btcAmount": IDL.Opt(IDL.Nat)
        })
      ],
      [Result_7],
      ["query"]
    ),
    "previewBurnPlatformCoinTokens": IDL.Func(
      [IDL.Record({ "usdValue": IDL.Float64 })],
      [Result_6],
      []
    ),
    "previewBuyTokenOutput": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "totalBtcAmount": IDL.Nat
        })
      ],
      [IDL.Nat],
      ["query"]
    ),
    "previewRemoveLiquidity": IDL.Func(
      [IDL.Record({ "lpTokens": IDL.Nat, "tokenCid": IDL.Principal })],
      [Result_5],
      ["query"]
    ),
    "previewSwapBtcToToken": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal, "btcAmount": IDL.Nat })],
      [Result_3],
      ["query"]
    ),
    "previewSwapTokenToBtc": IDL.Func(
      [IDL.Record({ "tokenCid": IDL.Principal, "tokenAmount": IDL.Nat })],
      [Result_3],
      ["query"]
    ),
    "releaseToken": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "user": IDL.Principal,
          "amount": IDL.Nat
        })
      ],
      [Result_3],
      []
    ),
    "removeFromBlacklist": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "removeLiquidity": IDL.Func(
      [
        IDL.Record({
          "lpTokens": IDL.Nat,
          "tokenCid": IDL.Principal,
          "minBtcOut": IDL.Nat,
          "minTokensOut": IDL.Nat
        })
      ],
      [Result_4],
      []
    ),
    "searchTokens": IDL.Func(
      [
        IDL.Record({
          "offset": IDL.Opt(IDL.Nat),
          "limit": IDL.Opt(IDL.Nat),
          "searchQuery": IDL.Text
        })
      ],
      [PaginationResult],
      ["query"]
    ),
    "setAmmFeeRates": IDL.Func(
      [
        IDL.Record({
          "lpFeeRate": IDL.Opt(IDL.Float64),
          "platformFeeRate": IDL.Opt(IDL.Float64),
          "totalFeeRate": IDL.Opt(IDL.Float64)
        })
      ],
      [Result],
      []
    ),
    "setBk2AddLpMinAmount": IDL.Func(
      [IDL.Record({ "amount": IDL.Nat })],
      [Result],
      []
    ),
    "setBk2BurnAll": IDL.Func(
      [IDL.Record({ "burnAll": IDL.Nat })],
      [Result],
      []
    ),
    "setBk2CoFounderAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2CoinName": IDL.Func(
      [IDL.Record({ "name": IDL.Text })],
      [Result],
      []
    ),
    "setBk2DynamicDividendRates": IDL.Func([IDL.Vec(IDL.Nat)], [Result], []),
    "setBk2DynamicDividendRemainingClaim": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2DynamicDividendRemainingReceiver": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2EcosystemConstructionAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2GroupOurFundAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2GroupRewardAddress1": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2InsuranceVaultAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2LpRewardAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2Milestones": IDL.Func(
      [
        IDL.Record({
          "tokenReserve21W": IDL.Opt(IDL.Bool),
          "milestone130Btc": IDL.Opt(IDL.Bool),
          "milestone10Btc": IDL.Opt(IDL.Bool),
          "milestone100Btc": IDL.Opt(IDL.Bool),
          "milestone30Btc": IDL.Opt(IDL.Bool),
          "milestone50Btc": IDL.Opt(IDL.Bool),
          "milestone3Btc": IDL.Opt(IDL.Bool),
          "milestone70Btc": IDL.Opt(IDL.Bool)
        })
      ],
      [Result],
      []
    ),
    "setBk2NodeRewardAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2OperatorFeeReceiver": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2Owner": IDL.Func(
      [IDL.Record({ "owner": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2PrizePoolAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2ProfitTaxReceiver": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2RootInviterAddress": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setBk2SlippageFeeRates": IDL.Func(
      [
        IDL.Record({
          "profitInsuranceRate": IDL.Opt(IDL.Nat),
          "operationRate": IDL.Opt(IDL.Nat),
          "profitNodeRate": IDL.Opt(IDL.Nat),
          "profitRate": IDL.Opt(IDL.Nat),
          "nodeRate": IDL.Opt(IDL.Nat)
        })
      ],
      [Result],
      []
    ),
    "setBkBtcFeeReceiver": IDL.Func(
      [IDL.Record({ "feeReceiver": IDL.Principal })],
      [Result],
      []
    ),
    "setBkBtcLpOwner": IDL.Func(
      [IDL.Record({ "lpOwner": IDL.Principal })],
      [Result],
      []
    ),
    "setBkBtcOwner": IDL.Func(
      [IDL.Record({ "owner": IDL.Principal })],
      [Result],
      []
    ),
    "setBkBtcPrizePool": IDL.Func(
      [IDL.Record({ "prizePool": IDL.Principal })],
      [Result],
      []
    ),
    "setGroupAddress1": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setInviteOwner": IDL.Func(
      [IDL.Record({ "address": IDL.Principal })],
      [Result],
      []
    ),
    "setParams": IDL.Func(
      [
        IDL.Record({
          "cityFee": IDL.Opt(IDL.Nat),
          "feeReceiver": IDL.Opt(IDL.Principal),
          "bridgeManager": IDL.Opt(IDL.Principal),
          "platformCoinName": IDL.Opt(IDL.Text),
          "createTokenCycles": IDL.Opt(IDL.Nat),
          "ckBtcConverter": IDL.Opt(IDL.Principal),
          "dividendRates": IDL.Opt(IDL.Vec(IDL.Float64)),
          "launchFee": IDL.Opt(IDL.Nat)
        })
      ],
      [Result],
      []
    ),
    "setTokenController": IDL.Func(
      [
        IDL.Record({
          "controller": IDL.Principal,
          "tokenCid": IDL.Principal
        })
      ],
      [Result],
      []
    ),
    "swapBtcToToken": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "btcAmount": IDL.Nat,
          "minTokensOut": IDL.Nat
        })
      ],
      [Result_3],
      []
    ),
    "swapTokenToBtc": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "tokenAmount": IDL.Nat,
          "minBtcOut": IDL.Nat
        })
      ],
      [Result_3],
      []
    ),
    "toggleFavoriteToken": IDL.Func([IDL.Principal], [Result_2], []),
    "transferOwnership": IDL.Func(
      [IDL.Record({ "newOwner": IDL.Principal })],
      [Result],
      []
    ),
    "updateTokenInfo": IDL.Func(
      [IDL.Principal, TokenInfoUpdate],
      [Result],
      []
    ),
    "validateCreateParams": IDL.Func([CreateTokenArgs], [Result_1], ["query"]),
    "vote": IDL.Func(
      [
        IDL.Record({
          "tokenCid": IDL.Principal,
          "addr": IDL.Principal,
          "password": IDL.Text,
          "yesOrNo": IDL.Bool,
          "amount": IDL.Nat
        })
      ],
      [Result],
      []
    )
  });
  return TokenRegistry;
};
const VOTE_CLAIM_MESSAGE_PREFIX = "Claim BK2 vote rewards: ";
const buildVoteClaimMessage = (nonce) => `${VOTE_CLAIM_MESSAGE_PREFIX}${nonce}`;
const normalizeVoteClaimSignature = (signature) => {
  return String(signature ?? "").trim();
};
const parseVoteClaimNoncePayload = (payload) => {
  var _a, _b, _c;
  const data = (payload == null ? void 0 : payload.data) || payload || {};
  const nonce = data.nonce ?? ((_a = data.data) == null ? void 0 : _a.nonce) ?? "";
  const message = data.message ?? data.signMessage ?? ((_b = data.data) == null ? void 0 : _b.message) ?? ((_c = data.data) == null ? void 0 : _c.signMessage) ?? "";
  return {
    nonce,
    message
  };
};
const buildVoteClaimRequestPayload = ({ address, signature, icpAddress }) => {
  return {
    address,
    signature,
    icpAddress
  };
};
const signMessageWithWallet = async (message, address, wallet = null) => {
  var _a;
  const w = wallet || window.unisat || window.okxwallet || window.tokenpocket;
  if (!w) {
    throw new Error("No wallet found. Please connect your wallet first.");
  }
  if (w.signMessage) {
    return w.signMessage(message);
  }
  if ((_a = w.bitcoin) == null ? void 0 : _a.signMessage) {
    return w.bitcoin.signMessage(message, address);
  }
  throw new Error("Wallet does not support message signing");
};
const executeVoteClaim = async ({ address, icpAddress, getNonceFn, claimFn, wallet = null }) => {
  const noncePayload = await getNonceFn({ address });
  const { nonce, message } = parseVoteClaimNoncePayload(noncePayload);
  if (!nonce) {
    throw new Error("Failed to get vote claim nonce");
  }
  const signMessage = message || buildVoteClaimMessage(nonce);
  const signature = await signMessageWithWallet(signMessage, address, wallet);
  const normalizedSignature = normalizeVoteClaimSignature(signature);
  const payload = buildVoteClaimRequestPayload({
    address,
    signature: normalizedSignature,
    icpAddress
  });
  return claimFn(payload);
};
const _hoisted_1$4 = {
  class: "vote-results"
};
const _hoisted_2$4 = {
  class: "result-item support"
};
const _hoisted_3$4 = {
  class: "result-header"
};
const _hoisted_4$4 = {
  class: "label"
};
const _hoisted_5$4 = {
  class: "count"
};
const _hoisted_6$4 = {
  class: "progress-bar"
};
const _hoisted_7$4 = {
  class: "result-item oppose"
};
const _hoisted_8$4 = {
  class: "result-header"
};
const _hoisted_9$4 = {
  class: "label"
};
const _hoisted_10$4 = {
  class: "count"
};
const _hoisted_11$4 = {
  class: "progress-bar"
};
const _sfc_main$4 = {
  __name: "VoteResultBars",
  props: {
    topic: {
      type: Object,
      required: true
    },
    supportPercent: {
      type: Function,
      required: true
    },
    opposePercent: {
      type: Function,
      required: true
    }
  },
  setup(__props) {
    const {
      t
    } = useI18n();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$4, [createBaseVNode("div", _hoisted_2$4, [createBaseVNode("div", _hoisted_3$4, [createBaseVNode("span", _hoisted_4$4, toDisplayString(unref(t)("vote.support", "支持")), 1), createBaseVNode("span", _hoisted_5$4, toDisplayString(__props.supportPercent(__props.topic)) + "%", 1)]), createBaseVNode("div", _hoisted_6$4, [createBaseVNode("div", {
        class: "progress-fill",
        style: normalizeStyle({
          width: __props.supportPercent(__props.topic) + "%"
        })
      }, null, 4)])]), createBaseVNode("div", _hoisted_7$4, [createBaseVNode("div", _hoisted_8$4, [createBaseVNode("span", _hoisted_9$4, toDisplayString(unref(t)("vote.oppose", "反对")), 1), createBaseVNode("span", _hoisted_10$4, toDisplayString(__props.opposePercent(__props.topic)) + "%", 1)]), createBaseVNode("div", _hoisted_11$4, [createBaseVNode("div", {
        class: "progress-fill",
        style: normalizeStyle({
          width: __props.opposePercent(__props.topic) + "%"
        })
      }, null, 4)])])]);
    };
  }
};
const VoteResultBars = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-bb8a8578"]]);
const _hoisted_1$3 = {
  class: "topic-card"
};
const _hoisted_2$3 = {
  class: "topic-header"
};
const _hoisted_3$3 = {
  class: "topic-title"
};
const _hoisted_4$3 = {
  key: 0,
  class: "vote-info"
};
const _hoisted_5$3 = {
  class: "info-item"
};
const _hoisted_6$3 = {
  class: "label"
};
const _hoisted_7$3 = {
  class: "value"
};
const _hoisted_8$3 = {
  class: "info-item"
};
const _hoisted_9$3 = {
  class: "label"
};
const _hoisted_10$3 = {
  class: "value"
};
const _hoisted_11$3 = {
  key: 0,
  class: "info-item countdown-item"
};
const _hoisted_12$3 = {
  class: "label"
};
const _hoisted_13$2 = {
  class: "value countdown"
};
const _hoisted_14$2 = {
  key: 1,
  class: "info-item"
};
const _hoisted_15$2 = {
  class: "label"
};
const _hoisted_16$1 = {
  class: "value"
};
const _hoisted_17$1 = {
  key: 1,
  class: "vote-actions"
};
const _hoisted_18$1 = {
  key: 0,
  class: "ending-soon-hint"
};
const _sfc_main$3 = {
  __name: "VoteTopicCard",
  props: {
    topic: {
      type: Object,
      required: true
    },
    showVoteInfo: {
      type: Boolean,
      default: false
    },
    showActions: {
      type: Boolean,
      default: false
    },
    isEndingSoon: {
      type: Boolean,
      default: false
    },
    formatStatus: {
      type: Function,
      required: true
    },
    formatTime: {
      type: Function,
      required: true
    },
    getTopicCountdown: {
      type: Function,
      required: true
    },
    supportPercent: {
      type: Function,
      required: true
    },
    opposePercent: {
      type: Function,
      required: true
    }
  },
  emits: ["vote"],
  setup(__props, {
    emit: __emit
  }) {
    const descriptionExpanded = ref(false);
    const descriptionOverflow = ref(false);
    const descriptionRef = ref(null);
    const checkOverflow = () => {
      nextTick(() => {
        const el = descriptionRef.value;
        if (el) {
          descriptionOverflow.value = el.scrollHeight > el.clientHeight + 2;
        }
      });
    };
    onMounted(() => {
      checkOverflow();
    });
    const props = __props;
    const emit = __emit;
    const {
      t
    } = useI18n();
    const emitVote = (isSupport) => {
      emit("vote", {
        topic: props.topic,
        isSupport
      });
    };
    return (_ctx, _cache) => {
      const _component_van_icon = resolveComponent("van-icon");
      const _component_van_button = resolveComponent("van-button");
      return openBlock(), createElementBlock("div", _hoisted_1$3, [createBaseVNode("div", _hoisted_2$3, [createBaseVNode("h3", _hoisted_3$3, toDisplayString(__props.topic.title), 1), createBaseVNode("span", {
        class: normalizeClass(["topic-status", __props.topic.status])
      }, toDisplayString(__props.formatStatus(__props.topic.status)), 3)]), createBaseVNode("div", {
        class: normalizeClass(["topic-description", {
          expanded: descriptionExpanded.value
        }])
      }, [createBaseVNode("div", {
        ref_key: "descriptionRef",
        ref: descriptionRef,
        class: "description-text"
      }, toDisplayString(__props.topic.description), 513), descriptionOverflow.value ? (openBlock(), createElementBlock("div", {
        key: 0,
        class: "expand-toggle",
        onClick: _cache[0] || (_cache[0] = ($event) => descriptionExpanded.value = !descriptionExpanded.value)
      }, [createBaseVNode("span", null, toDisplayString(descriptionExpanded.value ? unref(t)("vote.collapse", "收起") : unref(t)("vote.expand", "展开")), 1), createVNode(_component_van_icon, {
        name: descriptionExpanded.value ? "arrow-up" : "arrow-down"
      }, null, 8, ["name"])])) : createCommentVNode("", true)], 2), __props.showVoteInfo ? (openBlock(), createElementBlock("div", _hoisted_4$3, [createBaseVNode("div", _hoisted_5$3, [createBaseVNode("span", _hoisted_6$3, toDisplayString(unref(t)("vote.minVote", "最低票数")) + ":", 1), createBaseVNode("span", _hoisted_7$3, toDisplayString(__props.topic.minVoteAmount) + " BK2", 1)]), createBaseVNode("div", _hoisted_8$3, [createBaseVNode("span", _hoisted_9$3, toDisplayString(unref(t)("vote.fee", "手续费")) + ":", 1), createBaseVNode("span", _hoisted_10$3, toDisplayString(__props.topic.feeAmount) + " BK2", 1)]), __props.topic.status === "active" && __props.topic.endTime ? (openBlock(), createElementBlock("div", _hoisted_11$3, [createBaseVNode("span", _hoisted_12$3, toDisplayString(unref(t)("vote.timeRemaining", "剩余时间")) + ":", 1), createBaseVNode("span", _hoisted_13$2, toDisplayString(__props.getTopicCountdown(__props.topic.endTime)), 1)])) : (openBlock(), createElementBlock("div", _hoisted_14$2, [createBaseVNode("span", _hoisted_15$2, toDisplayString(unref(t)("vote.endTime", "结束时间")) + ":", 1), createBaseVNode("span", _hoisted_16$1, toDisplayString(__props.formatTime(__props.topic.endTime)), 1)]))])) : createCommentVNode("", true), createVNode(VoteResultBars, {
        topic: __props.topic,
        "support-percent": __props.supportPercent,
        "oppose-percent": __props.opposePercent
      }, null, 8, ["topic", "support-percent", "oppose-percent"]), __props.showActions ? (openBlock(), createElementBlock("div", _hoisted_17$1, [__props.isEndingSoon ? (openBlock(), createElementBlock("div", _hoisted_18$1, [createVNode(_component_van_icon, {
        name: "clock-o"
      }), createBaseVNode("span", null, toDisplayString(unref(t)("vote.endingSoon", "即将截止，暂停投票")), 1)])) : (openBlock(), createElementBlock(Fragment, {
        key: 1
      }, [createVNode(_component_van_button, {
        type: "primary",
        class: "vote-btn support-btn",
        onClick: _cache[1] || (_cache[1] = ($event) => emitVote(true))
      }, {
        default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("vote.support", "支持")), 1)]),
        _: 1
      }), createVNode(_component_van_button, {
        type: "danger",
        class: "vote-btn oppose-btn",
        onClick: _cache[2] || (_cache[2] = ($event) => emitVote(false))
      }, {
        default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("vote.oppose", "反对")), 1)]),
        _: 1
      })], 64))])) : createCommentVNode("", true)]);
    };
  }
};
const VoteTopicCard = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-81c85741"]]);
const _hoisted_1$2 = {
  class: "vote-dialog-content"
};
const _hoisted_2$2 = {
  class: "dialog-topic-title"
};
const _hoisted_3$2 = {
  class: "balance-info"
};
const _hoisted_4$2 = {
  class: "balance-label"
};
const _hoisted_5$2 = {
  key: 0,
  class: "balance-loading"
};
const _hoisted_6$2 = {
  key: 1,
  class: "balance-value"
};
const _hoisted_7$2 = {
  class: "input-wrapper"
};
const _hoisted_8$2 = {
  class: "input-label"
};
const _hoisted_9$2 = {
  class: "vote-tips"
};
const _hoisted_10$2 = {
  class: "tip-row"
};
const _hoisted_11$2 = {
  class: "tip-label"
};
const _hoisted_12$2 = {
  class: "tip-value"
};
const _hoisted_13$1 = {
  class: "tip-row"
};
const _hoisted_14$1 = {
  class: "tip-label"
};
const _hoisted_15$1 = {
  class: "tip-value"
};
const _hoisted_16 = {
  class: "tip-row highlight"
};
const _hoisted_17 = {
  class: "tip-label"
};
const _hoisted_18 = {
  class: "tip-value payment"
};
const _hoisted_19 = {
  key: 0,
  class: "countdown-section"
};
const _hoisted_20 = {
  class: "countdown-label"
};
const _hoisted_21 = {
  class: "countdown-timer"
};
const _hoisted_22 = {
  class: "claim-hint"
};
const _sfc_main$2 = {
  __name: "VoteDialog",
  props: {
    show: {
      type: Boolean,
      default: false
    },
    isSupport: {
      type: Boolean,
      default: true
    },
    topic: {
      type: Object,
      default: null
    },
    amount: {
      type: [String, Number],
      default: ""
    },
    balance: {
      type: [String, Number],
      default: "0"
    },
    balanceLoading: {
      type: Boolean,
      default: false
    },
    actualPayment: {
      type: [String, Number],
      default: 0
    },
    countdownText: {
      type: String,
      default: ""
    }
  },
  emits: ["update:show", "update:amount", "confirm", "closed", "set-max"],
  setup(__props, {
    emit: __emit
  }) {
    const emit = __emit;
    const {
      t
    } = useI18n();
    const onShowChange = (value) => {
      emit("update:show", value);
    };
    const onAmountChange = (value) => {
      emit("update:amount", value);
    };
    return (_ctx, _cache) => {
      const _component_van_loading = resolveComponent("van-loading");
      const _component_van_field = resolveComponent("van-field");
      const _component_van_icon = resolveComponent("van-icon");
      const _component_van_dialog = resolveComponent("van-dialog");
      return openBlock(), createBlock(_component_van_dialog, {
        show: __props.show,
        title: __props.isSupport ? unref(t)("vote.supportTitle", "支持投票") : unref(t)("vote.opposeTitle", "反对投票"),
        "show-cancel-button": "",
        "onUpdate:show": onShowChange,
        onConfirm: _cache[1] || (_cache[1] = ($event) => emit("confirm")),
        onClosed: _cache[2] || (_cache[2] = ($event) => emit("closed"))
      }, {
        default: withCtx(() => {
          var _a, _b, _c, _d;
          return [createBaseVNode("div", _hoisted_1$2, [createBaseVNode("div", _hoisted_2$2, toDisplayString((_a = __props.topic) == null ? void 0 : _a.title), 1), createBaseVNode("div", _hoisted_3$2, [createBaseVNode("span", _hoisted_4$2, toDisplayString(unref(t)("vote.myBalance", "我的余额")) + ":", 1), __props.balanceLoading ? (openBlock(), createElementBlock("span", _hoisted_5$2, [createVNode(_component_van_loading, {
            type: "spinner",
            size: "14px"
          })])) : (openBlock(), createElementBlock("span", _hoisted_6$2, toDisplayString(__props.balance) + " BK2", 1))]), createBaseVNode("div", _hoisted_7$2, [createBaseVNode("div", _hoisted_8$2, toDisplayString(unref(t)("vote.voteAmount", "投票数量")) + " (BK2)", 1), createVNode(_component_van_field, {
            "model-value": __props.amount,
            placeholder: unref(t)("vote.inputAmount", "请输入投票数量"),
            type: "number",
            class: "vote-amount-input",
            clearable: "",
            "onUpdate:modelValue": onAmountChange
          }, {
            "right-icon": withCtx(() => [createBaseVNode("span", {
              class: "max-btn",
              onClick: _cache[0] || (_cache[0] = ($event) => emit("set-max"))
            }, "MAX")]),
            _: 1
          }, 8, ["model-value", "placeholder"])]), createBaseVNode("div", _hoisted_9$2, [createBaseVNode("div", _hoisted_10$2, [createBaseVNode("span", _hoisted_11$2, toDisplayString(unref(t)("vote.minVoteTip", "最低票数")) + ":", 1), createBaseVNode("span", _hoisted_12$2, toDisplayString((_b = __props.topic) == null ? void 0 : _b.minVoteAmount) + " BK2", 1)]), createBaseVNode("div", _hoisted_13$1, [createBaseVNode("span", _hoisted_14$1, toDisplayString(unref(t)("vote.feeTip", "手续费")) + ":", 1), createBaseVNode("span", _hoisted_15$1, toDisplayString((_c = __props.topic) == null ? void 0 : _c.feeAmount) + " BK2", 1)]), createBaseVNode("div", _hoisted_16, [createBaseVNode("span", _hoisted_17, toDisplayString(unref(t)("vote.actualPayment", "实际支付")) + ":", 1), createBaseVNode("span", _hoisted_18, toDisplayString(__props.actualPayment) + " BK2", 1)])]), ((_d = __props.topic) == null ? void 0 : _d.endTime) ? (openBlock(), createElementBlock("div", _hoisted_19, [createBaseVNode("div", _hoisted_20, toDisplayString(unref(t)("vote.timeRemaining", "距离投票结束")) + ":", 1), createBaseVNode("div", _hoisted_21, toDisplayString(__props.countdownText), 1)])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_22, [createVNode(_component_van_icon, {
            name: "info-o"
          }), createBaseVNode("span", null, toDisplayString(unref(t)("vote.claimHint", '投票结束后可在"我的投票"中领取回 BK2')), 1)])])];
        }),
        _: 1
      }, 8, ["show", "title"]);
    };
  }
};
const VoteDialog = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-b1548559"]]);
const _hoisted_1$1 = {
  class: "records-wrap"
};
const _hoisted_2$1 = {
  class: "claim-all-bar"
};
const _hoisted_3$1 = {
  key: 0,
  class: "claim-summary"
};
const _hoisted_4$1 = {
  class: "records-list"
};
const _hoisted_5$1 = {
  class: "record-header"
};
const _hoisted_6$1 = {
  class: "record-amount"
};
const _hoisted_7$1 = {
  class: "label"
};
const _hoisted_8$1 = {
  class: "value"
};
const _hoisted_9$1 = {
  class: "record-actual"
};
const _hoisted_10$1 = {
  class: "label"
};
const _hoisted_11$1 = {
  class: "value"
};
const _hoisted_12$1 = {
  class: "record-fee"
};
const _hoisted_13 = {
  class: "label"
};
const _hoisted_14 = {
  class: "value"
};
const _hoisted_15 = {
  class: "record-time"
};
const _sfc_main$1 = {
  __name: "MyVoteRecordList",
  props: {
    records: {
      type: Array,
      default: () => []
    },
    claimableCount: {
      type: Number,
      default: 0
    },
    claimableAmount: {
      type: Number,
      default: 0
    },
    formatOption: {
      type: Function,
      required: true
    },
    formatRecordStatus: {
      type: Function,
      required: true
    },
    formatAmount: {
      type: Function,
      required: true
    },
    formatTime: {
      type: Function,
      required: true
    }
  },
  emits: ["claim-all"],
  setup(__props, {
    emit: __emit
  }) {
    const emit = __emit;
    const {
      t
    } = useI18n();
    return (_ctx, _cache) => {
      const _component_van_button = resolveComponent("van-button");
      return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("div", _hoisted_2$1, [createVNode(_component_van_button, {
        type: "primary",
        block: "",
        disabled: __props.claimableCount === 0,
        onClick: _cache[0] || (_cache[0] = ($event) => emit("claim-all"))
      }, {
        default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("vote.claim", "领取 BK2")) + toDisplayString(__props.claimableCount > 0 ? ` (${__props.formatAmount(__props.claimableAmount)} BK2)` : ""), 1)]),
        _: 1
      }, 8, ["disabled"]), __props.claimableCount > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$1, toDisplayString(unref(t)("vote.claimableSummary", "共{count}笔可领取").replace("{count}", __props.claimableCount)), 1)) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_4$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.records, (record) => {
        return openBlock(), createElementBlock("div", {
          key: record.id,
          class: "record-card"
        }, [createBaseVNode("div", _hoisted_5$1, [createBaseVNode("span", {
          class: normalizeClass(["record-option", record.option])
        }, toDisplayString(__props.formatOption(record.option)), 3), createBaseVNode("span", {
          class: normalizeClass(["record-status", record.status])
        }, toDisplayString(__props.formatRecordStatus(record.status)), 3)]), createBaseVNode("div", _hoisted_6$1, [createBaseVNode("span", _hoisted_7$1, toDisplayString(unref(t)("vote.voteAmount", "投票数量")) + ":", 1), createBaseVNode("span", _hoisted_8$1, toDisplayString(__props.formatAmount(record.voteAmount)) + " BK2", 1)]), createBaseVNode("div", _hoisted_9$1, [createBaseVNode("span", _hoisted_10$1, toDisplayString(unref(t)("vote.actualVotes", "实际计票")) + ":", 1), createBaseVNode("span", _hoisted_11$1, toDisplayString(__props.formatAmount(record.actualVotes)) + " BK2", 1)]), createBaseVNode("div", _hoisted_12$1, [createBaseVNode("span", _hoisted_13, toDisplayString(unref(t)("vote.fee", "手续费")) + ":", 1), createBaseVNode("span", _hoisted_14, toDisplayString(__props.formatAmount(record.feeAmount)) + " BK2", 1)]), createBaseVNode("div", _hoisted_15, toDisplayString(__props.formatTime(record.createdAt)), 1)]);
      }), 128))])]);
    };
  }
};
const MyVoteRecordList = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-b865e67a"]]);
const _hoisted_1 = {
  class: "vote-page"
};
const _hoisted_2 = {
  class: "header"
};
const _hoisted_3 = {
  class: "title"
};
const _hoisted_4 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_5 = {
  key: 1,
  class: "topics-list"
};
const _hoisted_6 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_7 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_8 = {
  key: 1,
  class: "topics-list"
};
const _hoisted_9 = {
  key: 2,
  class: "empty-state"
};
const _hoisted_10 = {
  key: 0,
  class: "loading-state"
};
const _hoisted_11 = {
  key: 1,
  class: "records-wrap"
};
const _hoisted_12 = {
  key: 2,
  class: "empty-state"
};
const VOTE_CANISTER_ID = "542vx-myaaa-aaaar-qbsyq-cai";
const BK2_CANISTER_ID = "d4ytx-myaaa-aaaar-qb4zq-cai";
const VOTE_ENDING_THRESHOLD = 5 * 60;
const _sfc_main = {
  __name: "vote",
  setup(__props) {
    const router = useRouter();
    const {
      restoreLogin,
      ModelContract
    } = useWeb3();
    const {
      t,
      locale
    } = useI18n();
    const userStore = useUserStore();
    const getVoteLang = () => {
      const currentLocale = locale.value;
      if (currentLocale === "zh") return "zh-CN";
      if (currentLocale === "tw") return "zh-TW";
      return currentLocale || "zh-CN";
    };
    const activeTab = ref(0);
    const loading = ref({
      active: false,
      history: false,
      myVotes: false
    });
    const activeTopics = ref([]);
    const historyTopics = ref([]);
    const myVoteRecords = ref([]);
    const claimableRecords = computed(() => myVoteRecords.value.filter((record) => record.status === "claimable" || record.status === "claim_failed"));
    const claimableAmount = computed(() => {
      return claimableRecords.value.reduce((sum, record) => {
        const amount = parseFloat(record.actualVotes ?? record.voteAmount ?? 0) || 0;
        return sum + amount;
      }, 0);
    });
    const voteDialog = ref({
      show: false,
      topic: null,
      isSupport: true,
      amount: ""
    });
    const userBK2Balance = ref("0");
    const balanceLoading = ref(false);
    const fetchUserBK2Balance = async () => {
      if (!userStore.icpAddress) {
        balanceLoading.value = false;
        return;
      }
      balanceLoading.value = true;
      try {
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.getUserTokenBalance({
          tokenCid: Principal.fromText(BK2_CANISTER_ID),
          user: [Principal.fromText(userStore.icpAddress)]
        });
        userBK2Balance.value = formatAmount(Number(result || 0) / 1e8);
      } catch (error) {
        userBK2Balance.value = "0";
      } finally {
        balanceLoading.value = false;
      }
    };
    const actualPayment = computed(() => {
      if (!voteDialog.value.topic || !voteDialog.value.amount) return 0;
      const amount = parseFloat(voteDialog.value.amount) || 0;
      const fee = parseFloat(voteDialog.value.topic.feeAmount) || 0;
      return Math.max(0, amount + fee);
    });
    const setMaxAmount = () => {
      var _a;
      const balance = parseFloat(userBK2Balance.value) || 0;
      const fee = parseFloat((_a = voteDialog.value.topic) == null ? void 0 : _a.feeAmount) || 0;
      const maxVoteAmount = Math.max(0, balance - fee);
      voteDialog.value.amount = maxVoteAmount.toFixed(4);
    };
    const countdownText = ref("");
    let countdownTimer = null;
    const updateCountdown = () => {
      var _a;
      if (!((_a = voteDialog.value.topic) == null ? void 0 : _a.endTime)) {
        countdownText.value = "";
        return;
      }
      const now = Math.floor(Date.now() / 1e3);
      const endTime = voteDialog.value.topic.endTime;
      const diff = endTime - now;
      if (diff <= 0) {
        countdownText.value = t("vote.ended", "已结束");
        return;
      }
      const days = Math.floor(diff / 86400);
      const hours = Math.floor(diff % 86400 / 3600);
      const minutes = Math.floor(diff % 3600 / 60);
      const seconds = diff % 60;
      if (days > 0) {
        countdownText.value = `${days}天 ${hours}时 ${minutes}分`;
      } else if (hours > 0) {
        countdownText.value = `${hours}时 ${minutes}分 ${seconds}秒`;
      } else {
        countdownText.value = `${minutes}分 ${seconds}秒`;
      }
    };
    const startCountdown = () => {
      stopCountdown();
      updateCountdown();
      countdownTimer = setInterval(updateCountdown, 1e3);
    };
    const stopCountdown = () => {
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    };
    const formatStatus = (status) => {
      const statusMap = {
        pending: t("vote.statusPending", "待开始"),
        active: t("vote.statusActive", "进行中"),
        closed: t("vote.statusClosed", "已结束"),
        cancelled: t("vote.statusCancelled", "已取消")
      };
      return statusMap[status] || status;
    };
    const formatOption = (option) => {
      const optionMap = {
        support: t("vote.support", "支持"),
        oppose: t("vote.oppose", "反对")
      };
      return optionMap[option] || option;
    };
    const formatRecordStatus = (status) => {
      const statusMap = {
        pending: t("vote.recordPending", "待确认"),
        confirmed: t("vote.recordConfirmed", "已确认"),
        claimable: t("vote.recordClaimable", "可领取"),
        claimed: t("vote.recordClaimed", "已领取"),
        refunded: t("vote.recordRefunded", "已退款"),
        claim_failed: t("vote.recordClaimFailed", "领取失败")
      };
      return statusMap[status] || status;
    };
    const formatTime = (timestamp) => {
      if (!timestamp) return "-";
      const date = new Date(timestamp * 1e3);
      return date.toLocaleString();
    };
    const getTopicCountdown = (endTime) => {
      const now = Math.floor(Date.now() / 1e3);
      const diff = endTime - now;
      if (diff <= 0) {
        return t("vote.ended", "已结束");
      }
      const days = Math.floor(diff / 86400);
      const hours = Math.floor(diff % 86400 / 3600);
      const minutes = Math.floor(diff % 3600 / 60);
      if (days > 0) {
        return `${days}天 ${hours}时 ${minutes}分`;
      } else if (hours > 0) {
        return `${hours}时 ${minutes}分`;
      } else {
        return `${minutes}分`;
      }
    };
    const isVoteEndingSoon = (endTime) => {
      if (!endTime) return false;
      const now = Math.floor(Date.now() / 1e3);
      const diff = endTime - now;
      return diff > 0 && diff <= VOTE_ENDING_THRESHOLD;
    };
    const formatAmount = (amount) => {
      if (!amount) return "0";
      return parseFloat(amount).toFixed(4);
    };
    const supportPercent = (topic) => {
      const total = parseFloat(topic.supportAmount || 0) + parseFloat(topic.opposeAmount || 0);
      if (total === 0) return 0;
      return (parseFloat(topic.supportAmount || 0) / total * 100).toFixed(2);
    };
    const opposePercent = (topic) => {
      const total = parseFloat(topic.supportAmount || 0) + parseFloat(topic.opposeAmount || 0);
      if (total === 0) return 0;
      return (parseFloat(topic.opposeAmount || 0) / total * 100).toFixed(2);
    };
    const recreateAgent = () => {
      return new HttpAgent({
        identity: getFinalIdentity(),
        host: "https://ic0.app"
      });
    };
    const getVoteActor = async () => {
      const agent = recreateAgent();
      return guardDelegationActor(Actor.createActor(idlFactory, {
        agent,
        canisterId: VOTE_CANISTER_ID
      }));
    };
    const openVoteDialog = async (topic, isSupport) => {
      if (!userStore.isLogin) {
        showToast(t("vote.loginFirst", "请先登录"));
        return;
      }
      if (isVoteEndingSoon(topic.endTime)) {
        showToast(t("vote.voteEndedSoon", "投票即将结束，暂停投票"));
        return;
      }
      voteDialog.value = {
        show: true,
        topic,
        isSupport,
        amount: ""
      };
      await fetchUserBK2Balance();
      startCountdown();
    };
    const openVoteDialogFromCard = ({
      topic,
      isSupport
    }) => {
      openVoteDialog(topic, isSupport);
    };
    const onVoteDialogShowChange = (show) => {
      voteDialog.value.show = show;
    };
    const onVoteDialogAmountChange = (amount) => {
      voteDialog.value.amount = amount;
    };
    const confirmVote = async () => {
      const {
        topic,
        isSupport,
        amount
      } = voteDialog.value;
      if (!amount || parseFloat(amount) <= 0) {
        showToast(t("vote.inputValidAmount", "请输入有效的投票数量"));
        return;
      }
      const minAmount = parseFloat(topic.minVoteAmount) || 1;
      const fee = parseFloat(topic.feeAmount) || 0;
      const voteAmount = parseFloat(amount);
      if (voteAmount < minAmount) {
        showToast(t("vote.amountTooSmall", "投票数量不能低于最低票数"));
        return;
      }
      const totalPayment = voteAmount + fee;
      const balance = parseFloat(userBK2Balance.value) || 0;
      if (balance < totalPayment) {
        showToast(t("vote.insufficientBalance", "余额不足"));
        return;
      }
      const voteAmountRaw = BigInt(Math.floor(parseFloat(amount) * 1e8));
      let password = "";
      if (voteAmountRaw > 0n) {
        password = await requestPayPassword();
        if (!password) return;
      }
      showLoadingToast({
        message: t("vote.voting", "投票中..."),
        forbidClick: true
      });
      try {
        const voteActor = await getVoteActor();
        const result = await voteActor.vote({
          yesOrNo: isSupport,
          tokenCid: Principal.fromText(BK2_CANISTER_ID),
          password,
          amount: voteAmountRaw,
          addr: Principal.fromText(topic.voteAddress)
        });
        if ("ok" in result) {
          showToast(t("vote.voteSuccess", "投票成功"));
          fetchActiveTopics();
          voteDialog.value.show = false;
        } else {
          throw new Error(formatPasswordResultError(result.err, t) || t("vote.voteFailed", "投票失败"));
        }
      } catch (error) {
        showToast(error.message || t("vote.voteFailed", "投票失败"));
      } finally {
        closeToast();
      }
    };
    const claimAllVoteRecords = async () => {
      if (!userStore.isLogin) {
        showToast(t("vote.loginFirst", "请先登录"));
        return;
      }
      if (claimableRecords.value.length === 0) {
        showToast(t("vote.noMyVotes", "暂无投票记录"));
        return;
      }
      showLoadingToast({
        message: t("vote.claiming", "领取中..."),
        forbidClick: true
      });
      try {
        const btcAddress = userStore.btcAddress || userStore.userBTCAddress;
        if (!btcAddress) {
          throw new Error(t("vote.connectWalletFirst", "请先连接钱包"));
        }
        const result = await executeVoteClaim({
          address: btcAddress,
          icpAddress: userStore.icpAddress,
          getNonceFn: ({
            address
          }) => request.post("/v1/vote/claims/nonce", {
            address
          }),
          claimFn: (payload) => request.post("/v1/vote/claims", payload)
        });
        if (result.success) {
          showToast(`${t("vote.claimSuccess", "领取成功")} (${result.claimedCount || 0})`);
          fetchMyVoteRecords();
        } else {
          throw new Error(result.error || "Claim failed");
        }
      } catch (error) {
        showToast(error.message || t("vote.claimFailed", "领取失败"));
      } finally {
        closeToast();
      }
    };
    const fetchActiveTopics = async () => {
      loading.value.active = true;
      try {
        const res = await request.get("/v1/vote/active-topics", {
          params: {
            lang: getVoteLang()
          }
        });
        activeTopics.value = res.items || [];
      } catch {
        showToast(t("vote.fetchFailed", "获取议题列表失败"));
      } finally {
        loading.value.active = false;
      }
    };
    const fetchHistoryTopics = async () => {
      loading.value.history = true;
      try {
        const res = await request.get("/v1/vote/topics/history", {
          params: {
            lang: getVoteLang()
          }
        });
        historyTopics.value = res.items || [];
      } catch {
        showToast(t("vote.fetchFailed", "获取历史话题失败"));
      } finally {
        loading.value.history = false;
      }
    };
    const fetchMyVoteRecords = async () => {
      if (!userStore.icpAddress) return;
      loading.value.myVotes = true;
      try {
        const res = await request.get("/v1/vote/records", {
          params: {
            icpAddress: userStore.icpAddress,
            page: 1,
            pageSize: 20
          }
        });
        myVoteRecords.value = res.items || [];
      } catch {
        showToast(t("vote.fetchFailed", "获取投票记录失败"));
      } finally {
        loading.value.myVotes = false;
      }
    };
    watch(activeTab, (newTab) => {
      if (newTab === 0) fetchActiveTopics();
      else if (newTab === 1) fetchHistoryTopics();
      else if (newTab === 2) fetchMyVoteRecords();
    });
    onMounted(async () => {
      if (!userStore.isLogin) {
        await restoreLogin();
      }
      fetchActiveTopics();
    });
    onUnmounted(() => {
      stopCountdown();
    });
    return (_ctx, _cache) => {
      const _component_van_icon = resolveComponent("van-icon");
      const _component_van_loading = resolveComponent("van-loading");
      const _component_van_empty = resolveComponent("van-empty");
      const _component_van_tab = resolveComponent("van-tab");
      const _component_van_tabs = resolveComponent("van-tabs");
      return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", {
        class: "back",
        onClick: _cache[0] || (_cache[0] = ($event) => unref(router).back())
      }, [createVNode(_component_van_icon, {
        name: "arrow-left"
      })]), createBaseVNode("div", _hoisted_3, toDisplayString(unref(t)("vote.title", "社区投票")), 1), _cache[2] || (_cache[2] = createBaseVNode("div", {
        class: "placeholder"
      }, null, -1))]), createVNode(_component_van_tabs, {
        active: activeTab.value,
        "onUpdate:active": _cache[1] || (_cache[1] = ($event) => activeTab.value = $event),
        class: "vote-tabs"
      }, {
        default: withCtx(() => [createVNode(_component_van_tab, {
          title: unref(t)("vote.activeTopics", "进行中")
        }, {
          default: withCtx(() => [loading.value.active ? (openBlock(), createElementBlock("div", _hoisted_4, [createVNode(_component_van_loading, {
            type: "spinner"
          })])) : activeTopics.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_5, [(openBlock(true), createElementBlock(Fragment, null, renderList(activeTopics.value, (topic) => {
            return openBlock(), createBlock(VoteTopicCard, {
              key: topic.id,
              topic,
              "show-vote-info": true,
              "show-actions": topic.status === "active",
              "is-ending-soon": isVoteEndingSoon(topic.endTime),
              "format-status": formatStatus,
              "format-time": formatTime,
              "get-topic-countdown": getTopicCountdown,
              "support-percent": supportPercent,
              "oppose-percent": opposePercent,
              onVote: openVoteDialogFromCard
            }, null, 8, ["topic", "show-actions", "is-ending-soon"]);
          }), 128))])) : (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(_component_van_empty, {
            description: unref(t)("vote.noActiveTopics", "暂无进行中的投票")
          }, null, 8, ["description"])]))]),
          _: 1
        }, 8, ["title"]), createVNode(_component_van_tab, {
          title: unref(t)("vote.historyTopics", "历史")
        }, {
          default: withCtx(() => [loading.value.history ? (openBlock(), createElementBlock("div", _hoisted_7, [createVNode(_component_van_loading, {
            type: "spinner"
          })])) : historyTopics.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_8, [(openBlock(true), createElementBlock(Fragment, null, renderList(historyTopics.value, (topic) => {
            return openBlock(), createBlock(VoteTopicCard, {
              key: topic.id,
              topic,
              "format-status": formatStatus,
              "format-time": formatTime,
              "get-topic-countdown": getTopicCountdown,
              "support-percent": supportPercent,
              "oppose-percent": opposePercent
            }, null, 8, ["topic"]);
          }), 128))])) : (openBlock(), createElementBlock("div", _hoisted_9, [createVNode(_component_van_empty, {
            description: unref(t)("vote.noHistoryTopics", "暂无历史投票")
          }, null, 8, ["description"])]))]),
          _: 1
        }, 8, ["title"]), createVNode(_component_van_tab, {
          title: unref(t)("vote.myVotes", "我的投票")
        }, {
          default: withCtx(() => [loading.value.myVotes ? (openBlock(), createElementBlock("div", _hoisted_10, [createVNode(_component_van_loading, {
            type: "spinner"
          })])) : myVoteRecords.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_11, [createVNode(MyVoteRecordList, {
            records: myVoteRecords.value,
            "claimable-count": claimableRecords.value.length,
            "claimable-amount": claimableAmount.value,
            "format-option": formatOption,
            "format-record-status": formatRecordStatus,
            "format-amount": formatAmount,
            "format-time": formatTime,
            onClaimAll: claimAllVoteRecords
          }, null, 8, ["records", "claimable-count", "claimable-amount"])])) : (openBlock(), createElementBlock("div", _hoisted_12, [createVNode(_component_van_empty, {
            description: unref(t)("vote.noMyVotes", "暂无投票记录")
          }, null, 8, ["description"])]))]),
          _: 1
        }, 8, ["title"])]),
        _: 1
      }, 8, ["active"]), createVNode(VoteDialog, {
        show: voteDialog.value.show,
        "is-support": voteDialog.value.isSupport,
        topic: voteDialog.value.topic,
        amount: voteDialog.value.amount,
        balance: userBK2Balance.value,
        "balance-loading": balanceLoading.value,
        "actual-payment": actualPayment.value,
        "countdown-text": countdownText.value,
        "onUpdate:show": onVoteDialogShowChange,
        "onUpdate:amount": onVoteDialogAmountChange,
        onSetMax: setMaxAmount,
        onConfirm: confirmVote,
        onClosed: stopCountdown
      }, null, 8, ["show", "is-support", "topic", "amount", "balance", "balance-loading", "actual-payment", "countdown-text"])]);
    };
  }
};
const vote = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3a444e96"]]);
export {
  vote as default
};
