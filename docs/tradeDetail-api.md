# PayFi Swap - tradeDetail 页面数据查询文档

本文档说明 `tradeDetail.vue` 页面如何从 ICP 合约查询数据。

**Canister ID**: `542vx-myaaa-aaaar-qbsyq-cai`

---

## 1. Total Transaction Amount（总交易金额）

### 调用链路

```
tradeDetail.vue → getDetails() → ModelContract() → getTokenInfoExtendedByCID()
```

### 调用代码 (`tradeDetail.vue:265-293`)

```javascript
const getDetails = async () => {
  let ModelContractActor = await ModelContract()
  let Result = await ModelContractActor.getTokenInfoExtendedByCID({ cid: canisterId })
  gettokenInfo.value = Result[0]
}
```

### 合约接口定义 (`ModelContract.js:455-459`)

```javascript
'getTokenInfoExtendedByCID' : IDL.Func(
    [IDL.Record({ 'cid' : IDL.Principal })],
    [IDL.Opt(TokenInfoExtended)],
    ['query'],
  ),
```

### 返回数据结构 (`ModelContract.js:168-182`)

```javascript
const TokenInfoExtended = IDL.Record({
  'tradingVolume' : IDL.Nat,      // 总交易金额 (Satoshi)
  'marketcap' : IDL.Nat,          // 市值
  'kline7d' : IDL.Opt(IDL.Vec(Candle)),  // 7天K线
  'sellTxCount' : IDL.Nat,        // 卖出交易次数
  'price1h' : IDL.Float64,        // 1小时价格变化
  'price5m' : IDL.Float64,        // 5分钟价格变化
  'price6h' : IDL.Float64,        // 6小时价格变化
  'buyTxCount' : IDL.Nat,         // 买入交易次数
  'tokenInfo' : TokenInfo,        // 代币基本信息
  'price' : IDL.Float64,          // 当前价格
  'price24h' : IDL.Float64,       // 24小时价格变化
  'fundingPercent' : IDL.Float64, // 募资进度
  'holderCount' : IDL.Nat,        // 持有人数
});
```

### 页面展示 (`tradeDetail.vue:100-101`)

```vue
<div class="stat-label">{{ _t18('trade_23') }}</div>
<div class="stat-value">{{ satoshiToBTC(Number(gettokenInfo.tradingVolume)) }} BTC</div>
```

### 汇总

| 项目 | 值 |
|------|-----|
| **数据字段** | `tradingVolume` |
| **合约方法** | `getTokenInfoExtendedByCID` |
| **单位** | Satoshi（显示时转换为 BTC） |
| **查询类型** | `query`（只读） |

---

## 2. Latest Transaction（最新交易记录）

### 调用链路

```
tradeDetail.vue → TradeHistory() → ModelContract() → getSwapTradeHistory()
```

### 调用代码 (`tradeDetail.vue:309-355`)

```javascript
const TradeHistory = async (isLoadMore = false) => {
  let ModelContractActor = await ModelContract()

  let obj = {
    limit: [historyPageSize.value],    // 每页条数，默认10
    offset: [historyOffset.value],      // 偏移量，用于分页
    tokenCid: canisterId,               // 代币的 Canister ID
  }
  let Result = await ModelContractActor.getSwapTradeHistory(obj)

  if (isLoadMore) {
    HistoryList.value = [...HistoryList.value, ...Result.items]
  } else {
    HistoryList.value = Result.items
  }

  historyTotal.value = Number(Result.total)
  historyOffset.value = Number(Result.offset) + Result.items.length
  historyHasMore.value = HistoryList.value.length < historyTotal.value
}
```

### 合约接口定义 (`ModelContract.js:412-422`)

```javascript
'getSwapTradeHistory' : IDL.Func(
    [
      IDL.Record({
        'tokenCid' : IDL.Principal,
        'offset' : IDL.Opt(IDL.Nat),
        'limit' : IDL.Opt(IDL.Nat),
      }),
    ],
    [PaginationResult_3],
    ['query'],
  ),
```

### 返回数据结构 (`ModelContract.js:58-79`)

```javascript
// 交易类型枚举
const AmmTransactionType = IDL.Variant({
  'AddLiquidity' : IDL.Null,      // 添加流动性
  'SwapTokenToBtc' : IDL.Null,    // 卖出（Token → BTC）
  'SwapBtcToToken' : IDL.Null,    // 买入（BTC → Token）
  'RemoveLiquidity' : IDL.Null,   // 移除流动性
});

// 交易记录
const AmmTradeRecord = IDL.Record({
  'id' : IDL.Nat,                  // 交易ID
  'lpTokens' : IDL.Opt(IDL.Nat),   // LP代币数量（流动性操作时）
  'tradeType' : AmmTransactionType, // 交易类型
  'tokenCid' : IDL.Principal,      // 代币 Canister ID
  'trader' : IDL.Principal,        // 交易者 Principal
  'tokenAmount' : IDL.Nat,         // 代币数量 (Satoshi)
  'timestamp' : Time,              // 时间戳 (纳秒)
  'price' : IDL.Float64,           // 成交价格
  'btcAmount' : IDL.Nat,           // BTC数量 (Satoshi)
});

// 分页结果
const PaginationResult_3 = IDL.Record({
  'total' : IDL.Nat,               // 总条数
  'offset' : IDL.Nat,              // 当前偏移量
  'limit' : IDL.Nat,               // 每页条数
  'items' : IDL.Vec(AmmTradeRecord), // 交易记录列表
});
```

### 页面展示 (`tradeDetail.vue:143-152`)

```vue
<div v-for="(v, index) in HistoryList" :key="`${v.timestamp}-${index}`" class="history-row">
  <!-- 交易类型：买入/卖出 -->
  <span :class="getFirstKey(v.tradeType) == 'SwapBtcToToken' ? 'trade-buy' : 'trade-sell'">
    {{ getFirstKey(v.tradeType) == 'SwapBtcToToken' ? '买入' : '卖出' }}
  </span>
  <!-- 代币数量 -->
  <span>{{ satoshiToBTC(Number(v.tokenAmount), 2) }}</span>
  <!-- 成交价格 -->
  <span>{{ getSixDecimalPlaces(v.price) }}</span>
  <!-- 交易者地址（脱敏显示） -->
  <span>{{ formatStringWithPlaceholder(v.trader.toString(), 3, 3) }}</span>
  <!-- 交易时间 -->
  <span>{{ getTempHourMinuteSechond(Number(v.timestamp) / 1000000) }}</span>
</div>
```

### 分页加载逻辑

页面支持滚动加载更多：

```javascript
// 处理滚动事件
const handleHistoryScroll = (e) => {
  const target = e.target
  const scrollBottom = target.scrollHeight - target.scrollTop - target.clientHeight
  if (scrollBottom < 50 && historyHasMore.value && !historyLoading.value) {
    loadMoreHistory()
  }
}

// 加载更多
const loadMoreHistory = async () => {
  if (!historyHasMore.value || historyLoading.value) return
  await TradeHistory(true)  // isLoadMore = true
}
```

### 汇总

| 项目 | 值 |
|------|-----|
| **数据字段** | `items` (AmmTradeRecord 数组) |
| **合约方法** | `getSwapTradeHistory` |
| **分页参数** | `limit`, `offset`, `tokenCid` |
| **时间戳单位** | 纳秒（显示时除以 1000000） |
| **查询类型** | `query`（只读） |

---

## 3. 其他相关查询方法

### K线数据

```javascript
'getKlineData' : IDL.Func(
    [
      IDL.Record({
        'resolutionMinutes' : IDL.Nat,  // 时间粒度（分钟）
        'tokenCid' : IDL.Principal,
        'last' : IDL.Nat,               // 获取最近N条
      }),
    ],
    [Result_13],  // Vec<Candle>
    ['query'],
  ),
```

### 收藏状态

```javascript
'hasUserFavoritedToken' : IDL.Func(
    [
      IDL.Record({
        'tokenCid' : IDL.Principal,
        'user' : IDL.Opt(IDL.Principal),
      }),
    ],
    [IDL.Bool],
    ['query'],
  ),
```

### 用户交易历史

```javascript
'getUserAmmTradeHistory' : IDL.Func(
    [
      IDL.Record({
        'user' : IDL.Principal,
        'offset' : IDL.Opt(IDL.Nat),
        'limit' : IDL.Opt(IDL.Nat),
      }),
    ],
    [PaginationResult_3],
    ['query'],
  ),
```

---

## 4. 合约创建流程

```javascript
// 1. 恢复身份
const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)

// 2. 恢复委托链
const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
const getdelegationChain = DelegationChain.fromJSON(chainObj)

// 3. 创建最终身份
const finalIdentity = DelegationIdentity.fromDelegation(identityRestored, getdelegationChain)

// 4. 创建 HttpAgent
const agent = new HttpAgent({
  identity: finalIdentity,
  host: 'https://ic0.app',
})

// 5. 创建 Actor
const ModelContractActor = Actor.createActor(ModelContractidlFactory, {
  agent,
  canisterId: '542vx-myaaa-aaaar-qbsyq-cai',
})
```
