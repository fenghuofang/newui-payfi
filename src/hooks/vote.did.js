export const idlFactory = ({ IDL }) => {
  const Result_22 = IDL.Variant({
    'ok': IDL.Record({
      'lpTokens': IDL.Nat,
      'tokensUsed': IDL.Nat,
      'btcUsed': IDL.Nat,
    }),
    'err': IDL.Text,
  });
  const Result = IDL.Variant({ 'ok': IDL.Null, 'err': IDL.Text });
  const Result_8 = IDL.Variant({ 'ok': IDL.Text, 'err': IDL.Text });
  const BurnResult = IDL.Record({
    'releaseAmount': IDL.Nat,
    'burnAmount': IDL.Nat,
  });
  const Result_21 = IDL.Variant({ 'ok': BurnResult, 'err': IDL.Text });
  const BurnResultV2 = IDL.Record({
    'burnAmount': IDL.Nat,
    'prizePoolAmount': IDL.Nat,
    'lpRewardAmount': IDL.Nat,
    'nodeRewardAmount': IDL.Nat,
  });
  const Result_20 = IDL.Variant({ 'ok': BurnResultV2, 'err': IDL.Text });
  const Result_3 = IDL.Variant({ 'ok': IDL.Nat, 'err': IDL.Text });
  const CreateTokenArgs = IDL.Record({
    'name': IDL.Text,
    'description': IDL.Opt(IDL.Text),
    'singleMintAmount': IDL.Opt(IDL.Nat),
    'iconUrl': IDL.Opt(IDL.Text),
    'symbol': IDL.Text,
  });
  const Result_19 = IDL.Variant({ 'ok': IDL.Principal, 'err': IDL.Text });
  const Result_18 = IDL.Variant({
    'ok': IDL.Vec(
      IDL.Record({ 'tokenCid': IDL.Principal, 'recoveredCycles': IDL.Nat })
    ),
    'err': IDL.Text,
  });
  const Result_17 = IDL.Variant({
    'ok': IDL.Record({
      'tokenCid': IDL.Principal,
      'recoveredCycles': IDL.Nat,
    }),
    'err': IDL.Text,
  });
  const Result_15 = IDL.Variant({
    'ok': IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Nat)),
    'err': IDL.Text,
  });
  const Time = IDL.Int;
  const Release = IDL.Record({
    'tokenCid': IDL.Principal,
    'amount': IDL.Nat,
    'releaseTime': Time,
  });
  const LiquidityPool = IDL.Record({
    'tokenReserve': IDL.Nat,
    'totalLPTokens': IDL.Nat,
    'tokenCid': IDL.Principal,
    'createdAt': Time,
    'lastUpdated': Time,
    'tokenFeesPaid': IDL.Nat,
    'sellTxCount': IDL.Nat,
    'volume': IDL.Nat,
    'btcReserve': IDL.Nat,
    'buyTxCount': IDL.Nat,
    'btcFeesPaid': IDL.Nat,
  });
  const Result_16 = IDL.Variant({ 'ok': IDL.Float64, 'err': IDL.Text });
  const AmmTransactionType = IDL.Variant({
    'AddLiquidity': IDL.Null,
    'SwapTokenToBtc': IDL.Null,
    'SwapBtcToToken': IDL.Null,
    'RemoveLiquidity': IDL.Null,
  });
  const AmmTradeRecord = IDL.Record({
    'id': IDL.Nat,
    'lpTokens': IDL.Opt(IDL.Nat),
    'tradeType': AmmTransactionType,
    'tokenCid': IDL.Principal,
    'trader': IDL.Principal,
    'tokenAmount': IDL.Nat,
    'timestamp': Time,
    'price': IDL.Float64,
    'btcAmount': IDL.Nat,
  });
  const PaginationResult_3 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(AmmTradeRecord),
  });
  const BK2Group1Reward = IDL.Record({
    'user': IDL.Principal,
    'timestamp': IDL.Nat,
    'amount': IDL.Nat,
  });
  const PaginationResult_7 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(BK2Group1Reward),
  });
  const LPTokenHolder = IDL.Record({
    'lpTokens': IDL.Nat,
    'user': IDL.Principal,
  });
  const BK2RewardTokenType = IDL.Variant({
    'BK2': IDL.Null,
    'BTC': IDL.Null,
  });
  const BK2RewardType = IDL.Variant({
    'LpReward': IDL.Null,
    'NewLpReward': IDL.Null,
    'DynamicDividend': IDL.Null,
  });
  const BK2Reward = IDL.Record({
    'rewardTokenType': BK2RewardTokenType,
    'rewardType': BK2RewardType,
    'timestamp': IDL.Nat,
    'amount': IDL.Nat,
  });
  const PaginationResult_6 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(BK2Reward),
  });
  const Income = IDL.Record({
    'from': IDL.Principal,
    'timestamp': IDL.Nat,
    'amount': IDL.Float64,
  });
  const Candle = IDL.Record({
    'low': IDL.Float64,
    'high': IDL.Float64,
    'close': IDL.Float64,
    'open': IDL.Float64,
    'time': IDL.Nat,
    'volume': IDL.Nat,
  });
  const Result_14 = IDL.Variant({ 'ok': IDL.Vec(Candle), 'err': IDL.Text });
  const LiquidityPoolBtcStatisticsExtended = IDL.Record({
    'removeBtcAmount': IDL.Nat,
    'openingPrice': IDL.Float64,
    'highestPrice': IDL.Float64,
    'lowestPrice': IDL.Float64,
    'addBtcAmount': IDL.Nat,
  });
  const PaginationResult_5 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(LPTokenHolder),
  });
  const Result_13 = IDL.Variant({
    'ok': PaginationResult_5,
    'err': IDL.Text,
  });
  const Result_12 = IDL.Variant({
    'ok': IDL.Record({
      'cityFee': IDL.Nat,
      'feeReceiver': IDL.Principal,
      'bridgeManager': IDL.Principal,
      'platformCoinName': IDL.Text,
      'createTokenCycles': IDL.Nat,
      'ckBtcConverter': IDL.Principal,
      'launchFee': IDL.Nat,
    }),
    'err': IDL.Text,
  });
  const RewardStatistics = IDL.Record({
    'btcClaimable': IDL.Nat,
    'btcAll': IDL.Nat,
    'bk2Claimable': IDL.Nat,
    'bk2All': IDL.Nat,
  });
  const TokenHolder = IDL.Record({
    'balance': IDL.Nat,
    'user': IDL.Principal,
  });
  const PaginationResult_4 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(TokenHolder),
  });
  const Result_11 = IDL.Variant({
    'ok': PaginationResult_4,
    'err': IDL.Text,
  });
  const Subaccount = IDL.Vec(IDL.Nat8);
  const Account = IDL.Record({
    'owner': IDL.Principal,
    'subaccount': IDL.Opt(Subaccount),
  });
  const TokenType = IDL.Variant({
    'SRC20': IDL.Null,
    'ICRC': IDL.Null,
    'BRC20': IDL.Null,
  });
  const TokenState = IDL.Variant({
    'Disabled': IDL.Null,
    'Trading': IDL.Null,
    'Funding': IDL.Null,
  });
  const TokenInfo = IDL.Record({
    'id': IDL.Nat,
    'fee': IDL.Nat,
    'creator': IDL.Principal,
    'decimals': IDL.Nat8,
    'minting_account': IDL.Opt(Account),
    'name': IDL.Text,
    'collateral': IDL.Nat,
    'description': IDL.Opt(IDL.Text),
    'min_burn_amount': IDL.Nat,
    'max_supply': IDL.Nat,
    'tokenType': IDL.Opt(TokenType),
    'iconUrl': IDL.Opt(IDL.Text),
    'created_time': Time,
    'symbol': IDL.Text,
    'canisterId': IDL.Principal,
    'tokenState': TokenState,
  });
  const TokenInfoExtended = IDL.Record({
    'tradingVolume': IDL.Nat,
    'marketcap': IDL.Nat,
    'kline7d': IDL.Opt(IDL.Vec(Candle)),
    'sellTxCount': IDL.Nat,
    'price1h': IDL.Float64,
    'price5m': IDL.Float64,
    'price6h': IDL.Float64,
    'buyTxCount': IDL.Nat,
    'tokenInfo': TokenInfo,
    'price': IDL.Float64,
    'price24h': IDL.Float64,
    'fundingPercent': IDL.Float64,
    'holderCount': IDL.Nat,
  });
  const PaginationResult = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(TokenInfoExtended),
  });
  const TradeType = IDL.Variant({ 'Buy': IDL.Null, 'Sell': IDL.Null });
  const TradeRecord = IDL.Record({
    'id': IDL.Nat,
    'tradeType': TradeType,
    'tokenCid': IDL.Principal,
    'trader': IDL.Principal,
    'tokenAmount': IDL.Nat,
    'timestamp': Time,
    'price': IDL.Float64,
    'btcAmount': IDL.Nat,
  });
  const PaginationResult_1 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(TradeRecord),
  });
  const UserTokenBalance = IDL.Record({
    'balance': IDL.Nat,
    'tokenInfoExtended': TokenInfoExtended,
  });
  const LiquidityPosition = IDL.Record({
    'feeEarningsTokens': IDL.Nat,
    'lpTokens': IDL.Nat,
    'providedBtc': IDL.Nat,
    'sharePercent': IDL.Float64,
    'tokenInfoExtended': TokenInfoExtended,
    'feeEarningsBtc': IDL.Nat,
    'providedTokens': IDL.Nat,
  });
  const PaginationResult_2 = IDL.Record({
    'total': IDL.Nat,
    'offset': IDL.Nat,
    'limit': IDL.Nat,
    'items': IDL.Vec(LiquidityPosition),
  });
  const Result_10 = IDL.Variant({
    'ok': PaginationResult_2,
    'err': IDL.Text,
  });
  const VoteRecord = IDL.Record({
    'tokenCid': IDL.Principal,
    'voter': IDL.Principal,
    'addr': IDL.Principal,
    'yesOrNo': IDL.Bool,
    'timestamp': IDL.Nat,
    'amount': IDL.Nat,
  });
  const Result_9 = IDL.Variant({
    'ok': IDL.Vec(VoteRecord),
    'err': IDL.Text,
  });
  const Result_7 = IDL.Variant({
    'ok': IDL.Record({
      'lpTokens': IDL.Nat,
      'btcRequired': IDL.Nat,
      'tokensRequired': IDL.Nat,
    }),
    'err': IDL.Text,
  });
  const Result_6 = IDL.Variant({
    'ok': IDL.Record({
      'usdPrice': IDL.Float64,
      'platformCoinAmount': IDL.Nat,
      'btcPrice': IDL.Float64,
      'platformCoinPrice': IDL.Float64,
    }),
    'err': IDL.Text,
  });
  const Result_5 = IDL.Variant({
    'ok': IDL.Record({
      'btcOut': IDL.Nat,
      'tokensOut': IDL.Nat,
      'lpTokensBurned': IDL.Nat,
    }),
    'err': IDL.Text,
  });
  const Result_4 = IDL.Variant({
    'ok': IDL.Record({ 'tokenAmount': IDL.Nat, 'btcAmount': IDL.Nat }),
    'err': IDL.Text,
  });
  const Result_2 = IDL.Variant({ 'ok': IDL.Bool, 'err': IDL.Text });
  const TokenInfoUpdate = IDL.Record({
    'name': IDL.Opt(IDL.Text),
    'description': IDL.Opt(IDL.Text),
    'max_supply': IDL.Opt(IDL.Nat),
    'tokenType': IDL.Opt(TokenType),
    'iconUrl': IDL.Opt(IDL.Text),
    'symbol': IDL.Opt(IDL.Text),
  });
  const Result_1 = IDL.Variant({
    'ok': IDL.Record({ 'cityFee': IDL.Nat, 'launchFee': IDL.Nat }),
    'err': IDL.Text,
  });
  const TokenRegistry = IDL.Service({
    'addBridgeTxRecord': IDL.Func([IDL.Text], [], []),
    'addLiquidity': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'minLpTokens': IDL.Nat,
          'maxTokenAmount': IDL.Nat,
          'btcAmount': IDL.Nat,
        }),
      ],
      [Result_22],
      [],
    ),
    'addToBlacklist': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'bindInviteCode': IDL.Func([IDL.Text], [Result_8], []),
    'bindInviteCodeByOwner': IDL.Func(
      [
        IDL.Record({
          'inviter': IDL.Opt(IDL.Principal),
          'code': IDL.Text,
          'user': IDL.Principal,
        }),
      ],
      [Result_8],
      [],
    ),
    'bindNewInviteCodeByOwner': IDL.Func(
      [
        IDL.Record({
          'inviter': IDL.Opt(IDL.Principal),
          'code': IDL.Text,
          'user': IDL.Principal,
        }),
      ],
      [Result_8],
      [],
    ),
    'bridgeInscriptionToken': IDL.Func(
      [
        IDL.Record({
          'ticker': IDL.Text,
          'recipient': IDL.Principal,
          'description': IDL.Opt(IDL.Text),
          'tokenName': IDL.Text,
          'tokenType': IDL.Text,
          'btcTx': IDL.Text,
          'amount': IDL.Nat,
          'iconUrl': IDL.Opt(IDL.Text),
        }),
      ],
      [IDL.Nat],
      [],
    ),
    'burnBk2TokenPool': IDL.Func(
      [IDL.Record({ 'amount': IDL.Nat })],
      [Result_21],
      [],
    ),
    'burnBk2TokenPoolV2': IDL.Func(
      [IDL.Record({ 'amount': IDL.Nat })],
      [Result_20],
      [],
    ),
    'burnPlatformCoinTokens': IDL.Func(
      [IDL.Record({ 'usdValue': IDL.Float64, 'cardID': IDL.Text })],
      [Result_3],
      [],
    ),
    'buyToken': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal, 'btcAmount': IDL.Nat })],
      [Result_3],
      [],
    ),
    'calculateFee': IDL.Func(
      [IDL.Record({ 'btcAmount': IDL.Nat })],
      [IDL.Nat],
      ['query'],
    ),
    'claimBk2DynamicDividendBtc': IDL.Func([], [Result_3], []),
    'claimBk2LpReward': IDL.Func([], [Result_3], []),
    'claimRewards': IDL.Func([], [Result_3], []),
    'createBk2ModelToken': IDL.Func([CreateTokenArgs], [Result_19], []),
    'createBkModelToken': IDL.Func([CreateTokenArgs], [Result_19], []),
    'createToken': IDL.Func([CreateTokenArgs], [Result_19], []),
    'deleteAllTokens': IDL.Func([], [Result_18], []),
    'deleteToken': IDL.Func([IDL.Principal], [Result_17], []),
    'depositCyclesToThis': IDL.Func([], [], []),
    'depositCyclesToToken': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal, 'cyclesAmount': IDL.Nat })],
      [Result],
      [],
    ),
    'enableAutoWithdrawPlatformRewards': IDL.Func(
      [IDL.Record({ 'seconds': IDL.Nat, 'enable': IDL.Bool })],
      [Result_8],
      [],
    ),
    'getAllTokenCyclesBalance': IDL.Func([], [Result_15], []),
    'getAllUserReleaseRecords': IDL.Func([], [IDL.Vec(Release)], ['query']),
    'getAmmFeeRates': IDL.Func(
      [],
      [
        IDL.Record({
          'lpFeeRate': IDL.Float64,
          'platformFeeRate': IDL.Float64,
          'totalFeeRate': IDL.Float64,
        }),
      ],
      ['query'],
    ),
    'getAmmPoolInfo': IDL.Func(
      [IDL.Principal],
      [IDL.Opt(LiquidityPool)],
      ['query'],
    ),
    'getAmmPrice': IDL.Func([IDL.Principal], [Result_16], ['query']),
    'getAmmTradeHistory': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_3],
      ['query'],
    ),
    'getAvailablePlatformRewards': IDL.Func([], [IDL.Float64], ['query']),
    'getAvailableRewards': IDL.Func([], [IDL.Float64], ['query']),
    'getBK2Group1Reward': IDL.Func(
      [
        IDL.Record({
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_7],
      ['query'],
    ),
    'getBK2LpHolders': IDL.Func([], [IDL.Vec(LPTokenHolder)], ['query']),
    'getBk2AddBtcCache': IDL.Func([], [Result_15], []),
    'getBk2AddLpMinAmount': IDL.Func([], [IDL.Nat], ['query']),
    'getBk2BtcMilestoneRecords': IDL.Func(
      [],
      [
        IDL.Record({
          'btcReserve3Btc': IDL.Bool,
          'tokenReserve21W': IDL.Bool,
        }),
      ],
      ['query'],
    ),
    'getBk2BurnTotals': IDL.Func([], [IDL.Nat], ['query']),
    'getBk2CoFounderAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2CoinName': IDL.Func([], [IDL.Text], ['query']),
    'getBk2DynamicDividendRates': IDL.Func([], [IDL.Vec(IDL.Nat)], ['query']),
    'getBk2DynamicDividendRemainingClaim': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2DynamicDividendRemainingReceiver': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2EcosystemConstructionAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2GroupAddress1': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBk2GroupOurFundAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2GroupRewardAddress1': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2InsuranceVaultAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2LpRewardAddress': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBk2LpRewardRecords': IDL.Func(
      [
        IDL.Record({
          'user': IDL.Opt(IDL.Principal),
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_6],
      ['query'],
    ),
    'getBk2LpTotalBtc': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [IDL.Nat],
      ['query'],
    ),
    'getBk2Milestones': IDL.Func(
      [],
      [
        IDL.Record({
          'tokenReserve21W': IDL.Bool,
          'milestone130Btc': IDL.Bool,
          'milestone10Btc': IDL.Bool,
          'milestone100Btc': IDL.Bool,
          'milestone30Btc': IDL.Bool,
          'milestone50Btc': IDL.Bool,
          'milestone3Btc': IDL.Bool,
          'milestone70Btc': IDL.Bool,
        }),
      ],
      ['query'],
    ),
    'getBk2NodeRewardAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2OperatorFeeReceiver': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2Owner': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBk2PrizePoolAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2ProfitTaxReceiver': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2RewardRecords': IDL.Func(
      [
        IDL.Record({
          'user': IDL.Opt(IDL.Principal),
          'rewardTokenType': IDL.Opt(BK2RewardTokenType),
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
          'rewardType': IDL.Opt(BK2RewardType),
        }),
      ],
      [PaginationResult_6],
      ['query'],
    ),
    'getBk2RootInviterAddress': IDL.Func(
      [],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getBk2SlippageFeeRates': IDL.Func(
      [],
      [
        IDL.Record({
          'profitInsuranceRate': IDL.Nat,
          'operationRate': IDL.Nat,
          'profitNodeRate': IDL.Nat,
          'profitRate': IDL.Nat,
          'nodeRate': IDL.Nat,
        }),
      ],
      ['query'],
    ),
    'getBk2TempUserLpCache': IDL.Func([], [Result_15], []),
    'getBkBtcFeeReceiver': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBkBtcLpOwner': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBkBtcOwner': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBkBtcPrizePool': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getBkbtcBurnTotalAmount': IDL.Func([], [IDL.Nat], ['query']),
    'getBlacklist': IDL.Func([], [IDL.Vec(IDL.Principal)], ['query']),
    'getBridgeTxRecords': IDL.Func([], [IDL.Vec(IDL.Text)], ['query']),
    'getFeeIncomeHistory': IDL.Func(
      [],
      [IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Vec(Income)))],
      ['query'],
    ),
    'getFeeWithdrawalHistory': IDL.Func(
      [],
      [IDL.Vec(IDL.Tuple(IDL.Principal, IDL.Vec(Income)))],
      ['query'],
    ),
    'getInviteOwner': IDL.Func([], [IDL.Opt(IDL.Principal)], ['query']),
    'getInviteby': IDL.Func([], [IDL.Text], ['query']),
    'getInvitedUsers': IDL.Func(
      [IDL.Record({ 'inviter': IDL.Opt(IDL.Principal) })],
      [IDL.Vec(IDL.Principal)],
      ['query'],
    ),
    'getInviterAddress': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getKlineData': IDL.Func(
      [
        IDL.Record({
          'resolutionMinutes': IDL.Nat,
          'tokenCid': IDL.Principal,
          'last': IDL.Nat,
        }),
      ],
      [Result_14],
      ['query'],
    ),
    'getLiquidityPoolsStatistics': IDL.Func(
      [IDL.Principal],
      [LiquidityPoolBtcStatisticsExtended],
      ['query'],
    ),
    'getLiquidityTradeHistory': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_3],
      ['query'],
    ),
    'getLpTokenBalance': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal, 'user': IDL.Principal })],
      [IDL.Nat],
      ['query'],
    ),
    'getLpTokenHolders': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result_13],
      ['query'],
    ),
    'getMinSwapAmounts': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal })],
      [
        IDL.Record({
          'minTokenSwapAmount': IDL.Float64,
          'minBtcSwapAmount': IDL.Nat,
        }),
      ],
      ['query'],
    ),
    'getMyInviteCode': IDL.Func([], [IDL.Text], []),
    'getOwner': IDL.Func([], [IDL.Principal], ['query']),
    'getParams': IDL.Func([], [Result_12], ['query']),
    'getRewardStatistics': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [RewardStatistics],
      ['query'],
    ),
    'getSwapTradeHistory': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_3],
      ['query'],
    ),
    'getThisCyclesBalance': IDL.Func([], [IDL.Nat], ['query']),
    'getTokenCIDById': IDL.Func(
      [IDL.Record({ 'id': IDL.Nat })],
      [IDL.Opt(IDL.Principal)],
      ['query'],
    ),
    'getTokenFundingPercent': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal })],
      [IDL.Float64],
      ['query'],
    ),
    'getTokenHolderCount': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal })],
      [IDL.Nat],
      ['query'],
    ),
    'getTokenHolders': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result_11],
      ['query'],
    ),
    'getTokenInfoByCID': IDL.Func(
      [IDL.Record({ 'cid': IDL.Principal })],
      [IDL.Opt(TokenInfo)],
      ['query'],
    ),
    'getTokenInfoExtendedByCID': IDL.Func(
      [IDL.Record({ 'cid': IDL.Principal })],
      [IDL.Opt(TokenInfoExtended)],
      ['query'],
    ),
    'getTokenList': IDL.Func(
      [
        IDL.Opt(
          IDL.Record({
            'sortDirection': IDL.Opt(
              IDL.Variant({ 'asc': IDL.Null, 'desc': IDL.Null })
            ),
            'sortBy': IDL.Opt(
              IDL.Variant({
                'marketcap': IDL.Null,
                'volume': IDL.Null,
                'createdTime': IDL.Null,
                'price1h': IDL.Null,
                'price5m': IDL.Null,
                'price6h': IDL.Null,
                'txCount': IDL.Null,
                'price24h': IDL.Null,
              })
            ),
            'offset': IDL.Opt(IDL.Nat),
            'limit': IDL.Opt(IDL.Nat),
          })
        ),
      ],
      [PaginationResult],
      ['query'],
    ),
    'getTokenTradeHistory': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_1],
      ['query'],
    ),
    'getTotalBtcPlatformFees': IDL.Func([], [IDL.Nat], ['query']),
    'getTotalMarketCap': IDL.Func([], [IDL.Nat], ['query']),
    'getTotalTokenCount': IDL.Func([], [IDL.Nat], ['query']),
    'getTotalTokenPlatformFees': IDL.Func([], [IDL.Nat], ['query']),
    'getTradingTokenList': IDL.Func(
      [],
      [IDL.Vec(TokenInfoExtended)],
      ['query'],
    ),
    'getUserAllTokenBalances': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [IDL.Vec(UserTokenBalance)],
      ['composite_query'],
    ),
    'getUserAmmTradeHistory': IDL.Func(
      [
        IDL.Record({
          'user': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_3],
      ['query'],
    ),
    'getUserCreatedTokenList': IDL.Func(
      [IDL.Record({ 'user': IDL.Principal })],
      [IDL.Vec(TokenInfoExtended)],
      ['query'],
    ),
    'getUserFavoriteTokens': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [IDL.Vec(TokenInfoExtended)],
      ['query'],
    ),
    'getUserLiquidityPositions': IDL.Func(
      [
        IDL.Record({
          'user': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result_10],
      ['query'],
    ),
    'getUserReleaseRecords': IDL.Func(
      [IDL.Principal],
      [IDL.Vec(Release)],
      ['query'],
    ),
    'getUserTokenBalance': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'user': IDL.Opt(IDL.Principal),
        }),
      ],
      [IDL.Nat],
      ['composite_query'],
    ),
    'getUserTradeHistory': IDL.Func(
      [
        IDL.Record({
          'user': IDL.Principal,
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
        }),
      ],
      [PaginationResult_1],
      ['query'],
    ),
    'getValidDynamicDividendGenerations': IDL.Func(
      [IDL.Record({ 'user': IDL.Opt(IDL.Principal) })],
      [Result_3],
      ['query'],
    ),
    'getVoteCache': IDL.Func([], [Result_9], []),
    'hasProfitTax': IDL.Func([], [IDL.Bool], ['query']),
    'hasUserFavoritedToken': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'user': IDL.Opt(IDL.Principal),
        }),
      ],
      [IDL.Bool],
      ['query'],
    ),
    'internalTransfer': IDL.Func(
      [
        IDL.Record({
          'to': IDL.Principal,
          'tokenCid': IDL.Opt(IDL.Principal),
          'isBtc': IDL.Bool,
          'amount': IDL.Nat,
        }),
      ],
      [Result_8],
      [],
    ),
    'isBlacklisted': IDL.Func([IDL.Principal], [IDL.Bool], ['query']),
    'isCardActivated': IDL.Func(
      [IDL.Record({ 'cardID': IDL.Text })],
      [IDL.Bool],
      ['query'],
    ),
    'isTokenNameExists': IDL.Func([IDL.Text], [IDL.Bool], ['query']),
    'mintPlatformCoin': IDL.Func(
      [IDL.Record({ 'user': IDL.Principal, 'amount': IDL.Nat })],
      [Result_3],
      [],
    ),
    'previewAddLiquidity': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'tokenAmount': IDL.Opt(IDL.Nat),
          'btcAmount': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result_7],
      ['query'],
    ),
    'previewBurnPlatformCoinTokens': IDL.Func(
      [IDL.Record({ 'usdValue': IDL.Float64 })],
      [Result_6],
      [],
    ),
    'previewBuyTokenOutput': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'totalBtcAmount': IDL.Nat,
        }),
      ],
      [IDL.Nat],
      ['query'],
    ),
    'previewRemoveLiquidity': IDL.Func(
      [IDL.Record({ 'lpTokens': IDL.Nat, 'tokenCid': IDL.Principal })],
      [Result_5],
      ['query'],
    ),
    'previewSwapBtcToToken': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal, 'btcAmount': IDL.Nat })],
      [Result_3],
      ['query'],
    ),
    'previewSwapTokenToBtc': IDL.Func(
      [IDL.Record({ 'tokenCid': IDL.Principal, 'tokenAmount': IDL.Nat })],
      [Result_3],
      ['query'],
    ),
    'releaseToken': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'user': IDL.Principal,
          'amount': IDL.Nat,
        }),
      ],
      [Result_3],
      [],
    ),
    'removeFromBlacklist': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'removeLiquidity': IDL.Func(
      [
        IDL.Record({
          'lpTokens': IDL.Nat,
          'tokenCid': IDL.Principal,
          'minBtcOut': IDL.Nat,
          'minTokensOut': IDL.Nat,
        }),
      ],
      [Result_4],
      [],
    ),
    'searchTokens': IDL.Func(
      [
        IDL.Record({
          'offset': IDL.Opt(IDL.Nat),
          'limit': IDL.Opt(IDL.Nat),
          'searchQuery': IDL.Text,
        }),
      ],
      [PaginationResult],
      ['query'],
    ),
    'setAmmFeeRates': IDL.Func(
      [
        IDL.Record({
          'lpFeeRate': IDL.Opt(IDL.Float64),
          'platformFeeRate': IDL.Opt(IDL.Float64),
          'totalFeeRate': IDL.Opt(IDL.Float64),
        }),
      ],
      [Result],
      [],
    ),
    'setBk2AddLpMinAmount': IDL.Func(
      [IDL.Record({ 'amount': IDL.Nat })],
      [Result],
      [],
    ),
    'setBk2BurnAll': IDL.Func(
      [IDL.Record({ 'burnAll': IDL.Nat })],
      [Result],
      [],
    ),
    'setBk2CoFounderAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2CoinName': IDL.Func(
      [IDL.Record({ 'name': IDL.Text })],
      [Result],
      [],
    ),
    'setBk2DynamicDividendRates': IDL.Func([IDL.Vec(IDL.Nat)], [Result], []),
    'setBk2DynamicDividendRemainingClaim': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2DynamicDividendRemainingReceiver': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2EcosystemConstructionAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2GroupOurFundAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2GroupRewardAddress1': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2InsuranceVaultAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2LpRewardAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2Milestones': IDL.Func(
      [
        IDL.Record({
          'tokenReserve21W': IDL.Opt(IDL.Bool),
          'milestone130Btc': IDL.Opt(IDL.Bool),
          'milestone10Btc': IDL.Opt(IDL.Bool),
          'milestone100Btc': IDL.Opt(IDL.Bool),
          'milestone30Btc': IDL.Opt(IDL.Bool),
          'milestone50Btc': IDL.Opt(IDL.Bool),
          'milestone3Btc': IDL.Opt(IDL.Bool),
          'milestone70Btc': IDL.Opt(IDL.Bool),
        }),
      ],
      [Result],
      [],
    ),
    'setBk2NodeRewardAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2OperatorFeeReceiver': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2Owner': IDL.Func(
      [IDL.Record({ 'owner': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2PrizePoolAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2ProfitTaxReceiver': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2RootInviterAddress': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setBk2SlippageFeeRates': IDL.Func(
      [
        IDL.Record({
          'profitInsuranceRate': IDL.Opt(IDL.Nat),
          'operationRate': IDL.Opt(IDL.Nat),
          'profitNodeRate': IDL.Opt(IDL.Nat),
          'profitRate': IDL.Opt(IDL.Nat),
          'nodeRate': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result],
      [],
    ),
    'setBkBtcFeeReceiver': IDL.Func(
      [IDL.Record({ 'feeReceiver': IDL.Principal })],
      [Result],
      [],
    ),
    'setBkBtcLpOwner': IDL.Func(
      [IDL.Record({ 'lpOwner': IDL.Principal })],
      [Result],
      [],
    ),
    'setBkBtcOwner': IDL.Func(
      [IDL.Record({ 'owner': IDL.Principal })],
      [Result],
      [],
    ),
    'setBkBtcPrizePool': IDL.Func(
      [IDL.Record({ 'prizePool': IDL.Principal })],
      [Result],
      [],
    ),
    'setGroupAddress1': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setInviteOwner': IDL.Func(
      [IDL.Record({ 'address': IDL.Principal })],
      [Result],
      [],
    ),
    'setParams': IDL.Func(
      [
        IDL.Record({
          'cityFee': IDL.Opt(IDL.Nat),
          'feeReceiver': IDL.Opt(IDL.Principal),
          'bridgeManager': IDL.Opt(IDL.Principal),
          'platformCoinName': IDL.Opt(IDL.Text),
          'createTokenCycles': IDL.Opt(IDL.Nat),
          'ckBtcConverter': IDL.Opt(IDL.Principal),
          'dividendRates': IDL.Opt(IDL.Vec(IDL.Float64)),
          'launchFee': IDL.Opt(IDL.Nat),
        }),
      ],
      [Result],
      [],
    ),
    'setTokenController': IDL.Func(
      [
        IDL.Record({
          'controller': IDL.Principal,
          'tokenCid': IDL.Principal,
        }),
      ],
      [Result],
      [],
    ),
    'swapBtcToToken': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'btcAmount': IDL.Nat,
          'minTokensOut': IDL.Nat,
        }),
      ],
      [Result_3],
      [],
    ),
    'swapTokenToBtc': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'tokenAmount': IDL.Nat,
          'minBtcOut': IDL.Nat,
        }),
      ],
      [Result_3],
      [],
    ),
    'toggleFavoriteToken': IDL.Func([IDL.Principal], [Result_2], []),
    'transferOwnership': IDL.Func(
      [IDL.Record({ 'newOwner': IDL.Principal })],
      [Result],
      [],
    ),
    'updateTokenInfo': IDL.Func(
      [IDL.Principal, TokenInfoUpdate],
      [Result],
      [],
    ),
    'validateCreateParams': IDL.Func([CreateTokenArgs], [Result_1], ['query']),
    'vote': IDL.Func(
      [
        IDL.Record({
          'tokenCid': IDL.Principal,
          'addr': IDL.Principal,
          'password': IDL.Text,
          'yesOrNo': IDL.Bool,
          'amount': IDL.Nat,
        }),
      ],
      [Result],
      [],
    ),
  });
  return TokenRegistry;
};
export const init = ({ IDL }) => {
  return [
    IDL.Record({
      'cityFee': IDL.Nat,
      'feeReceiver': IDL.Principal,
      'owner': IDL.Principal,
      'bridgeManager': IDL.Principal,
      'ckBtcConverter': IDL.Principal,
      'launchFee': IDL.Nat,
    }),
  ];
};
