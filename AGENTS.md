# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 规则

- 总是用中文回复我
- 创建新内容时，全部使用中文

## 快捷命令

当我输入 `daily report` 时，执行 `git log` 获取今天的提交记录，帮我生成日报，不超过10句话，每行以序号开头。

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器 (端口 9001)

# 构建
npm run build        # 生产环境构建

# 代码检查
npm run lint         # ESLint 检查并自动修复
npm run format       # Prettier 格式化 src/ 目录

# 国际化
npm run lang         # 运行 i18n 脚本并格式化语言文件
npm run lintlang     # 仅格式化语言文件

# 部署
make deploy          # 构建 + 上传 + 发布 + 验证
make caddy           # 上传并重载 Caddy 配置
```

## 项目架构

### 技术栈
- **框架**: Vue 3 + Vite
- **状态管理**: Pinia (带持久化插件)
- **UI 组件**: Element Plus + Vant (移动端)
- **样式**: UnoCSS + Sass
- **区块链**: ICP (Internet Computer) + Bitcoin 钱包集成

### 核心目录结构

```
src/
├── hooks/           # 核心业务逻辑
│   ├── useWeb3.js   # 钱包连接和ICP合约交互
│   ├── ModelContract.js  # 主合约 IDL 定义
│   ├── TokenIDR.js  # 通用代币合约 IDL
│   └── idl.js       # SIWB 登录合约 IDL
├── stores/          # Pinia 状态管理
│   ├── user.js      # 用户钱包状态
│   └── setting.js   # 应用设置
├── views/           # 页面组件
│   ├── trade/       # 交易相关页面
│   ├── coinIssuance/# 发币功能
│   ├── fluidity/    # 流动性
│   └── shineUpon/   # 铸造功能
├── i18n/locales/    # 国际化文件 (14种语言)
└── utils/
    └── request.js   # Axios 封装 (baseURL: api.btcfirwa.fun)
```

### ICP 合约交互

项目使用 SIWB (Sign In With Bitcoin) 进行钱包登录：

1. **登录流程** (`useWeb3.js`):
   - 支持 UniSat、TokenPocket、OKX 钱包
   - 通过 `siwb_prepare_login` 获取签名挑战
   - 使用 `Ed25519KeyIdentity` 创建会话
   - 委托链存储在 localStorage

2. **主要 Canister ID**:
   - SIWB 登录: `gknke-niaaa-aaaah-arioa-cai`
   - ckBTC 转换器: `533td-baaaa-aaaar-qbsya-cai`
   - 主模式合约: `542vx-myaaa-aaaar-qbsyq-cai`
   - ckBTC Ledger: `mxzaz-hqaaa-aaaar-qaada-cai`

3. **合约方法** (`ModelContract.js` 中定义):
   - 代币创建/交易: `createToken`, `buyToken`, `swapBtcToToken`, `swapTokenToBtc`
   - 流动性: `addLiquidity`, `removeLiquidity`, `previewAddLiquidity`
   - 查询: `getTokenList`, `getTokenTradeHistory`, `getAmmPoolInfo`, `getKlineData`

### 路由结构

使用 Hash 模式 (`createWebHashHistory`):
- `/` - 首页
- `/trade` - 交易列表
- `/tradeDetail` - 交易详情
- `/coinIssuance` - 发币
- `/fluidity` - 流动性
- `/my` - 个人中心

### API 配置

后端 API: `https://api.btcfirwa.fun`
ICP 代理: `/api` 代理到 `https://ic0.app/`

## 部署

### 服务器

- SSH 别名: `web`（`ubuntu@13.250.96.244`，经 `jumpserver` 跳板）
- Web 根目录: `/usr/share/caddy`（Caddy 静态站点）
- 上传暂存目录: `~/lv-payfi-swap-deploy`
- 部署命令: `make deploy`（构建 + 上传 + 同步 + 验证），全部命令见 `Makefile`

### 域名（A 记录 → `13.250.96.244`，DNS only / 灰云）

- `btcfi1.fun`
- `btcfi2.fun`
- `btcfi3.fun`
- `btcfifive.fun`
- `btcfifour.fun`
- `btcfinew.fun`
- `btcfithree.fun`
- `btcfitwo.fun`
- `bridge.btcfirwa.fun`

> 关闭 Cloudflare 代理是因为用户集中在中国，橙云会绕行境外边缘节点。
> DNS 记录通过 `~/cloudflare/cfdns.py` 管理。

### Caddy

- 配置模板: `deploy/Caddyfile`，更新配置用 `make caddy`
- HTTPS: Caddy 自动申请并续期 Let's Encrypt 证书（HTTP-01 / TLS-ALPN）
- 安全头: 同源策略（`X-Frame-Options`、`Cross-Origin-Resource-Policy` 等）
- 访问日志: `/var/log/caddy/access.log`（JSON，50MiB 轮转，保留 10 份）

## 文档

- [tradeDetail 页面 API 文档](./docs/tradeDetail-api.md) - 交易详情页数据查询说明
- [获取 Canister 数据流程](./docs/fetch_canister.md) - /trade 页面获取代币列表的完整流程
