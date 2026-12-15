import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { V as VTabBar } from "./index-B5Cs5CP1.js";
import { V as VNavBar } from "./index-BuiK0ZUO.js";
import { p as postData, g as getData } from "./request-DKB5sXEr.js";
import { u as useI18n, a as useAddressCounterStore, r as ref, A as computed, o as onMounted, j as createElementBlock, c as createBlock, g as createBaseVNode, k as createCommentVNode, i as unref, t as toDisplayString, F as Fragment, q as renderList, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { u as useClipboard } from "./index-Ao4oglY-.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./logo-icon-DmECx1OY.js";
import "./useWeb3-BxU7nV_4.js";
/* empty css                                                               */
const _hoisted_1 = {
  class: "shine-wrapper"
};
const _hoisted_2 = {
  class: "shine-content"
};
const _hoisted_3 = {
  class: "shine-card"
};
const _hoisted_4 = {
  class: "address-section"
};
const _hoisted_5 = {
  class: "section-label"
};
const _hoisted_6 = {
  class: "address-field"
};
const _hoisted_7 = {
  class: "address-text"
};
const _hoisted_8 = {
  class: "token-section"
};
const _hoisted_9 = {
  class: "token-title"
};
const _hoisted_10 = {
  class: "token-card"
};
const _hoisted_11 = {
  class: "col-index"
};
const _hoisted_12 = {
  class: "token-cell"
};
const _hoisted_13 = {
  class: "token-avatar"
};
const _hoisted_14 = ["src"];
const _hoisted_15 = {
  key: 1
};
const _hoisted_16 = {
  class: "token-info"
};
const _hoisted_17 = {
  class: "token-name"
};
const _hoisted_18 = {
  class: "token-symbol"
};
const _hoisted_19 = {
  class: "token-cell"
};
const _hoisted_20 = {
  class: "token-avatar"
};
const _hoisted_21 = ["src"];
const _hoisted_22 = {
  key: 1
};
const _hoisted_23 = {
  class: "token-info"
};
const _hoisted_24 = {
  class: "token-name"
};
const _hoisted_25 = {
  class: "token-symbol"
};
const _sfc_main = {
  __name: "shineUpon",
  setup(__props) {
    const {
      t,
      locale
    } = useI18n();
    const {
      toClipboard
    } = useClipboard();
    const useAddressCounter = useAddressCounterStore();
    const {
      isMobile
    } = useScreen();
    const btcbaddress = ref({});
    ref({});
    const brc20Array = ref([]);
    const src20Array = ref([]);
    const tokenPairs = computed(() => {
      const maxLen = Math.max(brc20Array.value.length, src20Array.value.length);
      const pairs = Array.from({
        length: maxLen
      }, (_, index) => ({
        brc: brc20Array.value[index] || null,
        src: src20Array.value[index] || null
      }));
      return pairs.slice(0, 30);
    });
    const formatName = (token, fallback = "--") => {
      if (!token) return fallback;
      const name = token.name || token.ticker || fallback;
      return name.charAt(0).toUpperCase() + name.slice(1);
    };
    const formatSymbol = (token, fallback = "--") => {
      if (!token) return fallback;
      const symbol = token.symbol || token.ticker || fallback;
      return symbol.toUpperCase();
    };
    const getTokenInitial = (token, fallback = "-") => {
      if (!token) return fallback;
      const name = token.name || token.ticker || fallback;
      return name.charAt(0).toUpperCase();
    };
    const loadData = async () => {
      let res = await postData("/api/btc/address", {
        principalId: useAddressCounter.userPrincipal
      });
      let res2 = await getData("/api/tokens/supported", {
        principalId: useAddressCounter.userPrincipal
      });
      btcbaddress.value = res.data;
      res2.data.forEach((item) => {
        if (item.type === "brc20") {
          brc20Array.value.push(item);
        } else if (item.type === "src20") {
          src20Array.value.push(item);
        }
      });
    };
    const CopyClick = async () => {
      try {
        await toClipboard(btcbaddress.value.btcAddress);
        ElMessage.success(_t18("shineUpon_3", {
          t
        }));
      } catch (e) {
        ElMessage.warning(_t18("shineUpon_4", {
          t
        }));
      }
    };
    onMounted(() => {
      loadData();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBar, {
        key: 0
      })) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("label", _hoisted_5, "BTC " + toDisplayString(unref(_t18)("shineUpon_1")) + ":", 1), createBaseVNode("div", _hoisted_6, [createBaseVNode("span", _hoisted_7, toDisplayString(btcbaddress.value.btcAddress), 1)])]), createBaseVNode("div", _hoisted_8, [createBaseVNode("h3", _hoisted_9, toDisplayString(unref(_t18)("shineUpon_2")), 1), createBaseVNode("div", _hoisted_10, [_cache[0] || (_cache[0] = createBaseVNode("div", {
        class: "token-header"
      }, [createBaseVNode("span", {
        class: "col-index"
      }, "#"), createBaseVNode("span", {
        class: "col-title"
      }, "BRC20"), createBaseVNode("span", {
        class: "col-title"
      }, "SRC20")], -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(tokenPairs.value, (pair, index) => {
        return openBlock(), createElementBlock("div", {
          class: "token-row",
          key: `token-row-${index}`
        }, [createBaseVNode("span", _hoisted_11, toDisplayString(index + 1), 1), createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [pair.brc && pair.brc.iconUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: pair.brc.iconUrl,
          alt: ""
        }, null, 8, _hoisted_14)) : (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(getTokenInitial(pair.brc)), 1))]), createBaseVNode("div", _hoisted_16, [createBaseVNode("span", _hoisted_17, toDisplayString(formatName(pair.brc)), 1), createBaseVNode("span", _hoisted_18, toDisplayString(formatSymbol(pair.brc, "BRC")), 1)])]), createBaseVNode("div", _hoisted_19, [createBaseVNode("div", _hoisted_20, [pair.src && pair.src.iconUrl ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: pair.src.iconUrl,
          alt: ""
        }, null, 8, _hoisted_21)) : (openBlock(), createElementBlock("span", _hoisted_22, toDisplayString(getTokenInitial(pair.src)), 1))]), createBaseVNode("div", _hoisted_23, [createBaseVNode("span", _hoisted_24, toDisplayString(formatName(pair.src)), 1), createBaseVNode("span", _hoisted_25, toDisplayString(formatSymbol(pair.src, "SRC")), 1)])])]);
      }), 128))])])]), createBaseVNode("button", {
        class: "copy-button",
        onClick: CopyClick
      }, toDisplayString(unref(_t18)("my_24")), 1)]), unref(isMobile) ? (openBlock(), createBlock(VTabBar, {
        key: 2
      })) : createCommentVNode("", true)]);
    };
  }
};
const shineUpon = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bffeef4e"]]);
export {
  shineUpon as default
};
