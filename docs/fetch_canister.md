# 获取 Canister 数据流程

本文档描述 `/trade` 页面如何获取所有代币（Canisters）数据。

## 核心调用链

```
trade.vue → getLsit() → ModelContract() → getTokenList() → ICP Canister
```

## 1. 页面入口

**文件**: `src/views/trade/trade.vue`

页面在 `onMounted()` 时调用 `getLsit()` 函数获取代币列表（第 320-355 行）：

```javascript
const getLsit = async () => {
  loading.value = true
  let ModelContractActor = await ModelContract()
  const principal = Principal.fromText(useAddressCounter.userPrincipal)

  let obj = [
    {
      limit: [pageSize.value * pageNum.value],     // 分页：每页条数
      offset: [pageNum.value - 1],                 // 分页：当前页
      sortBy: [],                                   // 排序字段（可选）
      sortDirection: [{ desc: null }],              // 排序方向（降序）
    },
  ]

  let userLsit = await ModelContractActor.getTokenList(obj)
  if (userLsit) {
    total.value = Number(userLsit.total)
    tableData.value = userLsit.items
    // LV 币特殊排序，排在最前面
    tableData.value.sort((a, b) => {
      if (a.tokenInfo.symbol === 'LV') return -1
      if (b.tokenInfo.symbol === 'LV') return 1
    })
    loading.value = false
  }
}
```

## 2. 合约连接

**文件**: `src/hooks/useWeb3.js`

`ModelContract()` 函数（第 216-247 行）负责创建与 ICP 主合约的连接：

```javascript
const ModelContract = async () => {
  // 1. 恢复身份（从 localStorage）
  const arrsdf = JSON.parse(localStorage.getItem('edIdentity'))
  const identityRestored = Ed25519KeyIdentity.fromParsedJson(arrsdf)

  // 2. 恢复委托链
  const chainObj = JSON.parse(localStorage.getItem('delegationChain'))
  const getdelegationChain = DelegationChain.fromJSON(chainObj)

  // 3. 创建最终身份（合成身份）
  const finalIdentity = DelegationIdentity.fromDelegation(
    identityRestored,
    getdelegationChain
  )

  // 4. 设置用户 Principal
  useAddressCounter.setUserPrincipal(finalIdentity.getPrincipal().toString())

  // 5. 创建带身份的 HTTP Agent
  const agent = new HttpAgent({
    identity: finalIdentity,
    host: 'https://ic0.app',  // ICP 主网
  })

  // 6. 创建合约 Actor
  const ModelContractActor = Actor.createActor(ModelContractidlFactory, {
    agent,
    canisterId: '542vx-myaaa-aaaar-qbsyq-cai',  // 主模式合约
  })

  return ModelContractActor
}
```

## 3. 合约 IDL 定义

**文件**: `src/hooks/ModelContract.js`

### getTokenList 方法（第 460-486 行）

```javascript
'getTokenList' : IDL.Func(
    [
      IDL.Opt(
        IDL.Record({
          'sortDirection' : IDL.Opt(
            IDL.Variant({ 'asc' : IDL.Null, 'desc' : IDL.Null })
          ),
          'sortBy' : IDL.Opt(
            IDL.Variant({
              'marketcap' : IDL.Null,
              'volume' : IDL.Null,
              'createdTime' : IDL.Null,
              'price1h' : IDL.Null,
              'price5m' : IDL.Null,
              'price6h' : IDL.Null,
              'txCount' : IDL.Null,
              'price24h' : IDL.Null,
            })
          ),
          'offset' : IDL.Opt(IDL.Nat),
          'limit' : IDL.Opt(IDL.Nat),
        })
      ),
    ],
    [PaginationResult],  // 返回分页结果
    ['query'],           // 只读操作
  ),
```

### searchTokens 方法（第 667-677 行）

```javascript
'searchTokens' : IDL.Func(
    [
      IDL.Record({
        'offset' : IDL.Opt(IDL.Nat),
        'limit' : IDL.Opt(IDL.Nat),
        'searchQuery' : IDL.Text,
      }),
    ],
    [PaginationResult],
    ['query'],
  ),
```

## 4. 返回数据结构

### PaginationResult

```javascript
const PaginationResult = IDL.Record({
  'total' : IDL.Nat,                      // 总数
  'offset' : IDL.Nat,                     // 偏移量
  'limit' : IDL.Nat,                      // 每页条数
  'items' : IDL.Vec(TokenInfoExtended),   // 代币列表
});
```

### TokenInfoExtended

```javascript
const TokenInfoExtended = IDL.Record({
  'tradingVolume' : IDL.Nat,      // 交易量
  'marketcap' : IDL.Nat,          // 市值
  'kline7d' : IDL.Opt(IDL.Vec(Candle)),  // 7 天 K 线
  'sellTxCount' : IDL.Nat,        // 卖出交易次数
  'price1h' : IDL.Float64,        // 1 小时价格变化
  'price5m' : IDL.Float64,        // 5 分钟价格变化
  'price6h' : IDL.Float64,        // 6 小时价格变化
  'buyTxCount' : IDL.Nat,         // 买入交易次数
  'tokenInfo' : TokenInfo,        // 代币基本信息
  'price' : IDL.Float64,          // 当前价格
  'price24h' : IDL.Float64,       // 24 小时价格变化
  'fundingPercent' : IDL.Float64, // 募资进度
  'holderCount' : IDL.Nat,        // 持有人数
});
```

### TokenInfo

```javascript
const TokenInfo = IDL.Record({
  'id' : IDL.Nat,
  'fee' : IDL.Nat,
  'creator' : IDL.Principal,
  'decimals' : IDL.Nat8,
  'name' : IDL.Text,              // 代币名称
  'description' : IDL.Opt(IDL.Text),
  'max_supply' : IDL.Nat,         // 最大供应量
  'iconUrl' : IDL.Opt(IDL.Text),  // 代币图标 URL
  'created_time' : Time,
  'symbol' : IDL.Text,            // 代币符号
  'canisterId' : IDL.Principal,   // 代币 Canister ID
  'tokenState' : TokenState,      // 状态：Trading、Funding、Disabled
});
```

## 5. 搜索功能

**文件**: `src/views/trade/trade.vue`（第 297-318 行）

```javascript
const getsearchTokens = async (searchValue) => {
  if (searchValue) {
    loading.value = true
    let ModelContractActor = await ModelContract()

    let obj = {
      offset: [],
      limit: [],
      searchQuery: searchValue,
    }

    let searchLsit = await ModelContractActor.searchTokens(obj)
    if (searchLsit) {
      total.value = Number(searchLsit.total)
      tableData.value = searchLsit.items
      loading.value = false
    }
  } else {
    getLsit()  // 如果搜索词为空，调用默认获取列表
  }
}
```

## 6. 完整调用链路图

```
/trade 页面
    │
    ├─→ onMounted()
    │       │
    │       └─→ getLsit()
    │           │
    │           └─→ ModelContract() (useWeb3.js)
    │               │
    │               ├─ 恢复 edIdentity (localStorage)
    │               ├─ 恢复 delegationChain (localStorage)
    │               ├─ 创建 finalIdentity (合成身份)
    │               ├─ 创建 HttpAgent (identity + host)
    │               └─ 创建 Actor (ModelContractidlFactory)
    │
    │── 分页获取代币列表 ──→ ModelContractActor.getTokenList()
    │                       │
    │                       └─→ ICP Canister (542vx-myaaa-aaaar-qbsyq-cai)
    │                           │
    │                           └─→ PaginationResult { total, items }
    │
    ├─→ handleSearch() (搜索框输入)
    │       │
    │       └─→ getsearchTokens(searchValue)
    │           │
    │           └─→ ModelContractActor.searchTokens()
    │
    └─→ rowClick(item) (点击代币)
            │
            ├─ 检查 tokenState
            └─ 路由跳转
                ├─ Trading → /tradeDetail
                └─ Funding → /mintDetail
```

## 7. 主要 Canister IDs

| 用途 | Canister ID |
|------|------------|
| 主模式合约 | `542vx-myaaa-aaaar-qbsyq-cai` |
| SIWB 登录 | `gknke-niaaa-aaaah-arioa-cai` |
| ckBTC 转换器 | `533td-baaaa-aaaar-qbsya-cai` |
| ckBTC Ledger | `mxzaz-hqaaa-aaaar-qaada-cai` |

## 8. 关键代码文件

| 文件 | 功能 | 关键行号 |
|------|------|---------|
| `src/views/trade/trade.vue` | 交易列表页面 | 320-355, 297-318 |
| `src/hooks/useWeb3.js` | 钱包连接和合约初始化 | 216-247 |
| `src/hooks/ModelContract.js` | 合约 IDL 定义 | 460-486, 667-677 |
| `src/stores/user.js` | 用户状态管理 | - |
