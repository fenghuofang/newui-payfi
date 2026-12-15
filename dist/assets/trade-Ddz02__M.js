import { a as useAddressCounterStore, u as useI18n, r as ref, o as onMounted, J as onActivated, K as onDeactivated, j as createElementBlock, s as createVNode, c as createBlock, g as createBaseVNode, k as createCommentVNode, i as unref, h as withDirectives, v as vModelText, d as withCtx, e as resolveComponent, F as Fragment, q as renderList, t as toDisplayString, P as Principal, E as ElMessage, p as useRouter, f as openBlock, n as normalizeClass } from "./index-Di77-UUG.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { V as VNavBar } from "./index-BuiK0ZUO.js";
import { V as VTabBar } from "./index-B5Cs5CP1.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { g as getData } from "./request-DKB5sXEr.js";
import { L as LoadingOverlay } from "./index-CePaEoKP.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
/* empty css                                                               */
const _imports_0 = "" + new URL("lb1-DImU6U6h.png", import.meta.url).href;
const _imports_1 = "" + new URL("lb2-B77dDD8f.png", import.meta.url).href;
const _imports_2 = "" + new URL("lb3-CysL8YD4.png", import.meta.url).href;
const _hoisted_1 = {
  class: "trade-page"
};
const _hoisted_2 = {
  class: "trade-container loading-overlay-wrapper"
};
const _hoisted_3 = {
  class: "search-container mb-6 flex items-center"
};
const _hoisted_4 = ["placeholder"];
const _hoisted_5 = {
  class: "mb-16px"
};
const _hoisted_6 = {
  class: "textClass"
};
const _hoisted_7 = {
  class: "textClass textClass2"
};
const _hoisted_8 = {
  class: "textClass3"
};
const _hoisted_9 = {
  key: 0
};
const _hoisted_10 = {
  class: "crypto-list"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = {
  class: "crypto-info",
  style: {
    "width": "33%"
  }
};
const _hoisted_13 = {
  class: "crypto-icon"
};
const _hoisted_14 = ["src"];
const _hoisted_15 = {
  key: 1,
  class: "crypto-icon-placeholder"
};
const _hoisted_16 = {
  class: "crypto-name"
};
const _hoisted_17 = {
  class: "name-text"
};
const _hoisted_18 = {
  class: "ticker-text"
};
const _hoisted_19 = {
  class: "crypto-chart",
  style: {
    "width": "33%"
  }
};
const _hoisted_20 = {
  width: "66",
  height: "33",
  viewBox: "0 0 66 33",
  fill: "none"
};
const _hoisted_21 = ["d", "stroke"];
const _hoisted_22 = {
  class: "crypto-price",
  style: {
    "width": "33%"
  }
};
const _hoisted_23 = {
  class: "price-text"
};
const _hoisted_24 = {
  class: "change-info"
};
const _hoisted_25 = {
  class: "flex items-center justify-center mt-8"
};
const _hoisted_26 = {
  key: 1,
  class: "desktop-trade"
};
const _hoisted_27 = {
  class: "desktop-table"
};
const _hoisted_28 = {
  class: "desktop-table-header"
};
const _hoisted_29 = {
  class: "desktop-cell desktop-cell--token"
};
const _hoisted_30 = {
  class: "desktop-cell desktop-cell--price"
};
const _hoisted_31 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_32 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_33 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_34 = {
  class: "desktop-cell desktop-cell--marketcap"
};
const _hoisted_35 = {
  class: "desktop-cell desktop-cell--volume"
};
const _hoisted_36 = {
  class: "desktop-cell desktop-cell--supply"
};
const _hoisted_37 = {
  class: "desktop-cell desktop-cell--supply"
};
const _hoisted_38 = {
  class: "desktop-table-body"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = {
  class: "desktop-cell desktop-cell--rank"
};
const _hoisted_41 = {
  class: "desktop-cell desktop-cell--token"
};
const _hoisted_42 = {
  class: "token-info"
};
const _hoisted_43 = {
  class: "token-icon"
};
const _hoisted_44 = ["src"];
const _hoisted_45 = {
  key: 1,
  class: "crypto-icon-placeholder desktop"
};
const _hoisted_46 = {
  class: "token-meta"
};
const _hoisted_47 = {
  class: "token-name"
};
const _hoisted_48 = {
  class: "token-symbol"
};
const _hoisted_49 = {
  class: "desktop-cell desktop-cell--price"
};
const _hoisted_50 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_51 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_52 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_53 = {
  class: "desktop-cell desktop-cell--change"
};
const _hoisted_54 = {
  class: "desktop-cell desktop-cell--volume"
};
const _hoisted_55 = {
  class: "desktop-cell desktop-cell--supply"
};
const _hoisted_56 = {
  class: "desktop-cell desktop-cell--chart"
};
const _hoisted_57 = {
  width: "100",
  height: "36",
  viewBox: "0 0 66 33",
  fill: "none"
};
const _hoisted_58 = ["d", "stroke"];
const _hoisted_59 = {
  class: "desktop-pagination"
};
const _sfc_main = {
  __name: "trade",
  setup(__props) {
    const {
      BTCCharge,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract,
      getSixDecimalPlaces,
      TokenIDR
    } = useWeb3();
    const useAddressCounter = useAddressCounterStore();
    const {
      t,
      locale
    } = useI18n();
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const total = ref(10);
    const pageSize = ref(100);
    const pageNum = ref(1);
    const tableData = ref([]);
    const loading = ref(false);
    const searchValue = ref("");
    let searchTimeout = null;
    const prevClick = async () => {
      getLsit();
    };
    const nextClick = async () => {
      getLsit();
    };
    const transformFirstChar = (input) => {
      if (!input || input.length === 0) {
        return _t18("trade_6");
      }
      const firstChar = input.charAt(0);
      if (firstChar >= "a" && firstChar <= "z") {
        return firstChar.toUpperCase();
      } else {
        return firstChar;
      }
    };
    const rowClick = async (item) => {
      if (item.tokenInfo.canisterId instanceof Principal) ;
      else {
        item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfo.canisterId._arr);
      }
      const canisterIdText = item.tokenInfo.canisterId.toText();
      if (Object.keys(item.tokenInfo.tokenState)[0] == "Trading") {
        router.push({
          path: "/tradeDetail",
          // 路由地址
          query: {
            id: canisterIdText
          }
          // 查询参数
        });
      } else {
        router.push({
          path: "/mintDetail",
          // 路由地址
          query: {
            id: canisterIdText
          }
          // 查询参数
        });
      }
    };
    const getsearchTokens = async (searchValue2) => {
      if (searchValue2) {
        loading.value = true;
        let ModelContractActor = await ModelContract();
        let obj = {
          offset: [],
          limit: [],
          searchQuery: searchValue2
        };
        let searchLsit = await ModelContractActor.searchTokens(obj);
        if (searchLsit) {
          total.value = Number(searchLsit.total);
          tableData.value = searchLsit.items;
          await applyMarketTokenData(tableData.value);
          loading.value = false;
        }
      } else {
        getLsit();
      }
    };
    const getLsit = async () => {
      loading.value = true;
      let ModelContractActor = await ModelContract();
      Principal.fromText(useAddressCounter.userPrincipal);
      let obj = [{
        limit: [pageSize.value * pageNum.value],
        // ?Nat, Some(100)
        offset: [pageNum.value - 1],
        // ?Nat, Some(0)
        sortBy: [],
        // ?variant, Some(#price24h)
        sortDirection: [{
          desc: null
        }]
        // ?variant, Some(#desc)
      }];
      let userLsit = await ModelContractActor.getTokenList(obj);
      if (userLsit) {
        total.value = Number(userLsit.total);
        tableData.value = userLsit.items;
        await applyMarketTokenData(tableData.value);
        const tokenRank = (symbol) => {
          if (symbol === "LV") return 0;
          if (symbol === "BK2") return 1;
          return 2;
        };
        tableData.value.sort((a, b) => {
          var _a, _b;
          return tokenRank((_a = a.tokenInfo) == null ? void 0 : _a.symbol) - tokenRank((_b = b.tokenInfo) == null ? void 0 : _b.symbol);
        });
        loading.value = false;
      } else {
        loading.value = false;
        ElMessage({
          message: userLsit.err,
          type: "warning"
        });
      }
    };
    const handleSearch = () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        getsearchTokens(searchValue.value);
      }, 500);
    };
    const generateChartPath = (kline7d) => {
      if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
        return "M 0,16.5 L 66,16.5";
      }
      let dataArray = kline7d;
      if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
        dataArray = kline7d[0];
      }
      if (!dataArray || dataArray.length === 0) {
        return "M 0,16.5 L 66,16.5";
      }
      const width = 66;
      const height = 33;
      const padding = 2;
      const getCloseValue = (item) => {
        if (!item) return null;
        if (Array.isArray(item)) {
          const close = item[4];
          const n = Number(close);
          return Number.isFinite(n) ? n : null;
        }
        if (typeof item === "object" && "close" in item) {
          const value = item.close;
          const n = typeof value === "bigint" ? Number(value) : Number(value);
          return Number.isFinite(n) ? n : null;
        }
        return null;
      };
      const closes = dataArray.map(getCloseValue).filter((val) => val !== null);
      if (closes.length === 0) {
        return "M 0,16.5 L 66,16.5";
      }
      const minPrice = Math.min(...closes);
      const maxPrice = Math.max(...closes);
      const priceRange = maxPrice - minPrice || 1;
      const points = closes.map((close, index) => {
        const x = closes.length === 1 ? width / 2 : index / (closes.length - 1) * width;
        const normalizedPrice = (close - minPrice) / priceRange;
        const y = height - padding - normalizedPrice * (height - padding * 2);
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          return null;
        }
        return {
          x,
          y
        };
      }).filter(Boolean);
      if (points.length === 0) {
        return "M 0,16.5 L 66,16.5";
      }
      if (points.length === 1) {
        return `M ${points[0].x},${points[0].y}`;
      }
      let path = `M ${points[0].x},${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        path += ` L ${points[i].x},${points[i].y}`;
      }
      return path;
    };
    const getChangeColor = (kline7d) => {
      if (!kline7d || !Array.isArray(kline7d) || kline7d.length === 0) {
        return "#6b7280";
      }
      let dataArray = kline7d;
      if (kline7d.length > 0 && Array.isArray(kline7d[0])) {
        dataArray = kline7d[0];
      }
      if (!dataArray || dataArray.length === 0) {
        return "#6b7280";
      }
      const getCloseValue = (item) => {
        if (!item) return null;
        if (Array.isArray(item)) {
          const close = item[4];
          const n = Number(close);
          return Number.isFinite(n) ? n : null;
        }
        if (typeof item === "object" && "close" in item) {
          const value = item.close;
          const n = typeof value === "bigint" ? Number(value) : Number(value);
          return Number.isFinite(n) ? n : null;
        }
        return null;
      };
      const firstClose = getCloseValue(dataArray[0]);
      const lastClose = getCloseValue(dataArray[dataArray.length - 1]);
      if (firstClose === null || lastClose === null) {
        return "#6b7280";
      }
      return lastClose >= firstClose ? "#22c55e" : "#ef4444";
    };
    const getRank = (index) => {
      return (pageNum.value - 1) * pageSize.value + index + 1;
    };
    const isMarketToken = (tokenName) => ["BK2"].includes(String(tokenName || "").toUpperCase());
    const fetchMarketPriceChange = async (tokenName) => {
      if (!isMarketToken(tokenName)) return null;
      try {
        const symbol = String(tokenName).toUpperCase();
        const response = await getData(`/v1/market/price/change?symbol=${encodeURIComponent(symbol)}`);
        if (response) {
          const currentPrice = Number(response.currentPrice);
          const changePercent = Number(response.changePercent);
          return {
            currentPrice: Number.isFinite(currentPrice) ? currentPrice : null,
            changePercent: Number.isFinite(changePercent) ? changePercent : null
          };
        }
      } catch (error) {
      }
      return null;
    };
    const fetchMarketKline7d = async (tokenName) => {
      var _a;
      if (!isMarketToken(tokenName)) return null;
      try {
        const symbol = String(tokenName).toUpperCase();
        const response = await getData(`/v1/market/kline?symbol=${encodeURIComponent(symbol)}&interval=1h&limit=168`);
        if (Array.isArray(response)) return response;
        if (Array.isArray(response == null ? void 0 : response.candles)) return response.candles;
        if (Array.isArray(response == null ? void 0 : response.data)) return response.data;
        if (Array.isArray((_a = response == null ? void 0 : response.data) == null ? void 0 : _a.candles)) return response.data.candles;
      } catch (error) {
      }
      return null;
    };
    const applyMarketTokenData = async (list) => {
      var _a, _b;
      if (!Array.isArray(list) || list.length === 0) return;
      for (const item of list) {
        const tokenName = ((_a = item == null ? void 0 : item.tokenInfo) == null ? void 0 : _a.symbol) || ((_b = item == null ? void 0 : item.tokenInfo) == null ? void 0 : _b.name);
        if (!isMarketToken(tokenName)) continue;
        const [marketData, kline7d] = await Promise.all([fetchMarketPriceChange(tokenName), fetchMarketKline7d(tokenName)]);
        if ((marketData == null ? void 0 : marketData.currentPrice) !== null) {
          item.price = marketData.currentPrice;
        }
        if ((marketData == null ? void 0 : marketData.changePercent) !== null) {
          item.price24h = marketData.changePercent;
        }
        if (kline7d !== null) {
          item.kline7d = kline7d;
        }
      }
    };
    const formatPercentWithToken = (value, tokenName) => {
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue)) return "--";
      const isBk2Token = ["BK2"].includes(String(tokenName || "").toUpperCase());
      const decimals = isBk2Token ? 4 : 2;
      if (numericValue === 0) return `0.${"0".repeat(decimals)}%`;
      const sign = numericValue > 0 ? "+" : "";
      return `${sign}${numericValue.toFixed(decimals)}%`;
    };
    const getChangeClass = (value) => {
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue) || numericValue === 0) return "neutral";
      return numericValue > 0 ? "positive" : "negative";
    };
    const formatPrice = (value) => {
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue)) return "--";
      if (numericValue === 0) return "$0.00";
      if (Math.abs(numericValue) >= 1) {
        return `$${numericValue.toLocaleString(void 0, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}`;
      }
      return `$${numericValue.toFixed(6)}`;
    };
    onMounted(() => {
      getLsit();
    });
    let refreshInterval = null;
    onActivated(() => {
      getLsit();
      refreshInterval = setInterval(() => {
        getLsit();
      }, 1e4);
    });
    onDeactivated(() => {
      if (refreshInterval) {
        clearInterval(refreshInterval);
        refreshInterval = null;
      }
    });
    return (_ctx, _cache) => {
      const _component_el_carousel_item = resolveComponent("el-carousel-item");
      const _component_el_carousel = resolveComponent("el-carousel");
      const _component_el_pagination = resolveComponent("el-pagination");
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(LoadingOverlay, {
        visible: loading.value,
        label: unref(_t18)("trade_77"),
        caption: unref(_t18)("trade_78")
      }, null, 8, ["visible", "label", "caption"]), unref(isMobile) ? (openBlock(), createBlock(VNavBar, {
        key: 0,
        onSearchTokens: getsearchTokens
      })) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[3] || (_cache[3] = createBaseVNode("div", {
        class: "search-icon"
      }, [createBaseVNode("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      }, [createBaseVNode("circle", {
        cx: "11",
        cy: "11",
        r: "8"
      }), createBaseVNode("path", {
        d: "m21 21-4.35-4.35"
      })])], -1)), withDirectives(createBaseVNode("input", {
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchValue.value = $event),
        onInput: handleSearch,
        type: "text",
        placeholder: unref(_t18)("trade_51"),
        class: "search-input"
      }, null, 40, _hoisted_4), [[vModelText, searchValue.value]])]), createBaseVNode("div", _hoisted_5, [createVNode(_component_el_carousel, {
        height: "140px",
        "motion-blur": "",
        "indicator-position": "none"
      }, {
        default: withCtx(() => [createVNode(_component_el_carousel_item, null, {
          default: withCtx(() => [_cache[4] || (_cache[4] = createBaseVNode("img", {
            class: "w-100% h-100% rounded-12px",
            src: _imports_0,
            alt: "",
            srcset: ""
          }, null, -1)), createBaseVNode("div", _hoisted_6, toDisplayString(unref(_t18)("trade_79")), 1)]),
          _: 1
        }), createVNode(_component_el_carousel_item, null, {
          default: withCtx(() => [_cache[5] || (_cache[5] = createBaseVNode("img", {
            class: "w-100% h-100% rounded-12px",
            src: _imports_1,
            alt: "",
            srcset: ""
          }, null, -1)), createBaseVNode("div", _hoisted_7, toDisplayString(unref(_t18)("trade_80")), 1)]),
          _: 1
        }), createVNode(_component_el_carousel_item, null, {
          default: withCtx(() => [_cache[6] || (_cache[6] = createBaseVNode("img", {
            class: "w-100% h-100% rounded-12px",
            src: _imports_2,
            alt: "",
            srcset: ""
          }, null, -1)), createBaseVNode("div", _hoisted_8, toDisplayString(unref(_t18)("trade_81")), 1)]),
          _: 1
        })]),
        _: 1
      })]), unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [(openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (item, index) => {
        var _a;
        return openBlock(), createElementBlock("div", {
          key: index,
          onClick: ($event) => rowClick(item),
          class: "crypto-card"
        }, [createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [item.tokenInfo.iconUrl && item.tokenInfo.iconUrl.length > 0 ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: item.tokenInfo.iconUrl[0],
          alt: ""
        }, null, 8, _hoisted_14)) : (openBlock(), createElementBlock("div", _hoisted_15, toDisplayString(transformFirstChar(item.tokenInfo.name)), 1))]), createBaseVNode("div", _hoisted_16, [createBaseVNode("div", _hoisted_17, toDisplayString(item.tokenInfo.name), 1), createBaseVNode("div", _hoisted_18, "(" + toDisplayString(item.tokenInfo.symbol || item.tokenInfo.name.substring(0, 3).toUpperCase()) + ")", 1)])]), createBaseVNode("div", _hoisted_19, [(openBlock(), createElementBlock("svg", _hoisted_20, [createBaseVNode("path", {
          d: generateChartPath(item.kline7d),
          stroke: getChangeColor(item.kline7d),
          "stroke-width": "2",
          fill: "none",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }, null, 8, _hoisted_21)]))]), createBaseVNode("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, toDisplayString(_ctx.FROMATNUMBER(Number(item.price).toFixed(1))) + "SATS", 1), createBaseVNode("div", _hoisted_24, [createBaseVNode("span", {
          class: normalizeClass(["change-percent", getChangeClass(item.price24h)])
        }, toDisplayString(formatPercentWithToken(item.price24h, (_a = item.tokenInfo) == null ? void 0 : _a.name)), 3)])])], 8, _hoisted_11);
      }), 128))]), createBaseVNode("div", _hoisted_25, [createVNode(_component_el_pagination, {
        "default-page-size": pageSize.value,
        "current-page": pageNum.value,
        "onUpdate:currentPage": _cache[1] || (_cache[1] = ($event) => pageNum.value = $event),
        onPrevClick: prevClick,
        onNextClick: nextClick,
        background: "",
        layout: "prev, pager, next",
        total: total.value
      }, null, 8, ["default-page-size", "current-page", "total"])])])) : (openBlock(), createElementBlock("div", _hoisted_26, [createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [_cache[7] || (_cache[7] = createBaseVNode("div", {
        class: "desktop-cell desktop-cell--rank"
      }, "#", -1)), createBaseVNode("div", _hoisted_29, toDisplayString(unref(_t18)("trade_1")), 1), createBaseVNode("div", _hoisted_30, toDisplayString(unref(_t18)("trade_21")), 1), createBaseVNode("div", _hoisted_31, toDisplayString(unref(_t18)("trade_82")), 1), createBaseVNode("div", _hoisted_32, toDisplayString(unref(_t18)("trade_83")), 1), createBaseVNode("div", _hoisted_33, toDisplayString(unref(_t18)("trade_84")), 1), createBaseVNode("div", _hoisted_34, toDisplayString(unref(_t18)("trade_85")), 1), createBaseVNode("div", _hoisted_35, toDisplayString(unref(_t18)("trade_4")), 1), createBaseVNode("div", _hoisted_36, toDisplayString(unref(_t18)("trade_5")), 1), createBaseVNode("div", _hoisted_37, toDisplayString(unref(_t18)("trade_52")), 1)]), createBaseVNode("div", _hoisted_38, [(openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (item, index) => {
        var _a, _b, _c, _d;
        return openBlock(), createElementBlock("div", {
          key: index,
          class: "desktop-row",
          onClick: ($event) => rowClick(item)
        }, [createBaseVNode("div", _hoisted_40, toDisplayString(getRank(index)), 1), createBaseVNode("div", _hoisted_41, [createBaseVNode("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, [item.tokenInfo.iconUrl && item.tokenInfo.iconUrl.length > 0 ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: item.tokenInfo.iconUrl[0],
          alt: ""
        }, null, 8, _hoisted_44)) : (openBlock(), createElementBlock("div", _hoisted_45, toDisplayString(transformFirstChar(item.tokenInfo.name)), 1))]), createBaseVNode("div", _hoisted_46, [createBaseVNode("div", _hoisted_47, toDisplayString(item.tokenInfo.name), 1), createBaseVNode("div", _hoisted_48, toDisplayString(item.tokenInfo.symbol || item.tokenInfo.name.substring(0, 3).toUpperCase()), 1)])])]), createBaseVNode("div", _hoisted_49, toDisplayString(formatPrice(item.price)) + "SATS ", 1), createBaseVNode("div", _hoisted_50, [createBaseVNode("span", {
          class: normalizeClass(["change-badge", getChangeClass(item.price5m)])
        }, toDisplayString(formatPercentWithToken(item.price5m, (_a = item.tokenInfo) == null ? void 0 : _a.name)), 3)]), createBaseVNode("div", _hoisted_51, [createBaseVNode("span", {
          class: normalizeClass(["change-badge", getChangeClass(item.price1h)])
        }, toDisplayString(formatPercentWithToken(item.price1h, (_b = item.tokenInfo) == null ? void 0 : _b.name)), 3)]), createBaseVNode("div", _hoisted_52, [createBaseVNode("span", {
          class: normalizeClass(["change-badge", getChangeClass(item.price6h)])
        }, toDisplayString(formatPercentWithToken(item.price6h, (_c = item.tokenInfo) == null ? void 0 : _c.name)), 3)]), createBaseVNode("div", _hoisted_53, [createBaseVNode("span", {
          class: normalizeClass(["change-badge", getChangeClass(item.price24h)])
        }, toDisplayString(formatPercentWithToken(item.price24h, (_d = item.tokenInfo) == null ? void 0 : _d.name)), 3)]), createBaseVNode("div", _hoisted_54, toDisplayString(unref(satoshiToBTC)(Number(item.tradingVolume))), 1), createBaseVNode("div", _hoisted_55, toDisplayString(Number(item.buyTxCount) + Number(item.buyTxCount)), 1), createBaseVNode("div", _hoisted_56, [(openBlock(), createElementBlock("svg", _hoisted_57, [createBaseVNode("path", {
          d: generateChartPath(item.kline7d),
          stroke: getChangeColor(item.kline7d),
          "stroke-width": "2",
          fill: "none",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }, null, 8, _hoisted_58)]))])], 8, _hoisted_39);
      }), 128))])]), createBaseVNode("div", _hoisted_59, [createVNode(_component_el_pagination, {
        "default-page-size": pageSize.value,
        "current-page": pageNum.value,
        "onUpdate:currentPage": _cache[2] || (_cache[2] = ($event) => pageNum.value = $event),
        onPrevClick: prevClick,
        onNextClick: nextClick,
        background: "",
        layout: "prev, pager, next",
        total: total.value
      }, null, 8, ["default-page-size", "current-page", "total"])])]))]), unref(isMobile) ? (openBlock(), createBlock(VTabBar, {
        key: 2
      })) : createCommentVNode("", true)]);
    };
  }
};
const trade = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a71aaca7"]]);
export {
  trade as default
};
