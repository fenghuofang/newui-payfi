import { _ as _imports_1, a as _imports_2$1 } from "./launching2-BkbvdkXU.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useI18n, Q as useRoute, r as ref, P as Principal, o as onMounted, j as createElementBlock, c as createBlock, g as createBaseVNode, i as unref, k as createCommentVNode, s as createVNode, p as useRouter, e as resolveComponent, t as toDisplayString, F as Fragment, q as renderList, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _imports_2 = "" + new URL("launching3-C9Zi7bsz.png", import.meta.url).href;
const _imports_3 = "" + new URL("launching4-CR2xnwf3.png", import.meta.url).href;
const _hoisted_1 = {
  class: "h-[100vh] overflow-auto bg-#FFF"
};
const _hoisted_2 = {
  class: "w-[92%] md:w-[75%] md:max-w-[1200px] mt-[20px] mx-auto pb-[30px] pt-70px"
};
const _hoisted_3 = {
  key: 0,
  class: "flex items-center mb-5"
};
const _hoisted_4 = {
  class: "ceragb bg-white p-[16px] rounded-[12px] h-[279px]"
};
const _hoisted_5 = {
  class: "flex items-center justify-between text-14px font-bold c-#111827"
};
const _hoisted_6 = {
  class: "mt-24px flex"
};
const _hoisted_7 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE"
};
const _hoisted_8 = {
  class: "flex flex-col ml-8px"
};
const _hoisted_9 = {
  class: "text-24px font-bold text-#111111"
};
const _hoisted_10 = {
  class: "text-12px c-#9CA4AB mt-4px"
};
const _hoisted_11 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE ml-[15px]"
};
const _hoisted_12 = {
  class: "flex flex-col ml-8px"
};
const _hoisted_13 = {
  class: "text-24px font-bold text-#111111"
};
const _hoisted_14 = {
  class: "text-12px c-#9CA4AB mt-4px"
};
const _hoisted_15 = {
  class: "mt-24px flex"
};
const _hoisted_16 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE"
};
const _hoisted_17 = {
  class: "flex flex-col ml-8px"
};
const _hoisted_18 = {
  class: "text-24px font-bold text-#111111"
};
const _hoisted_19 = {
  class: "text-12px c-#9CA4AB mt-4px"
};
const _hoisted_20 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE ml-[15px]"
};
const _hoisted_21 = {
  class: "flex flex-col ml-8px"
};
const _hoisted_22 = {
  class: "text-24px font-bold text-#111111"
};
const _hoisted_23 = {
  class: "text-12px c-#9CA4AB mt-4px"
};
const _hoisted_24 = {
  class: "bg-white p-[16px] rounded-[12px] h-[279px] ceragb mt-24px"
};
const _hoisted_25 = {
  class: "flex items-center justify-between text-14px font-bold c-#111827"
};
const _hoisted_26 = {
  class: "text-12px c-#60646E"
};
const _hoisted_27 = {
  class: "flex justify-between text-14px c-#111827 font-bold"
};
const _hoisted_28 = {
  class: "c-[#1AF834]"
};
const _hoisted_29 = {
  class: "bg-white p-[16px] rounded-[12px] h-[134px] ceragb mt-24px"
};
const _hoisted_30 = {
  class: "flex items-center justify-between"
};
const _hoisted_31 = {
  class: "text-14px font-bold c-#111827"
};
const _hoisted_32 = {
  class: "mt-24px text-12px c-#60646E"
};
const _sfc_main = {
  __name: "launching",
  setup(__props) {
    const {
      formatStringWithPlaceholder,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract,
      getSixDecimalPlaces
    } = useWeb3();
    const {
      t,
      locale
    } = useI18n();
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const route = useRoute();
    const myObject = route.query.id || {};
    const icrc1_total = route.query.icrc1_total || 0;
    const gettokenInfo = ref({
      price: 0,
      tokenInfo: {
        name: "",
        collateral: "",
        marketcap: ""
      }
    });
    const TradeHistory = ref([]);
    const canisterId = Principal.fromText(myObject);
    const getDetails = async () => {
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getTokenInfoExtendedByCID({
        cid: canisterId
      });
      let obj = {
        tokenCid: canisterId,
        offset: [0],
        limit: [3]
      };
      let getTradeHistory = await ModelContractActor.getTokenTradeHistory(obj);
      TradeHistory.value = getTradeHistory.items;
      gettokenInfo.value = Result[0];
      if (Result) ;
      else {
        ElMessage({
          message: Result.err,
          type: "warning"
        });
      }
    };
    onMounted(() => {
      getDetails();
    });
    return (_ctx, _cache) => {
      const _component_el_page_header = resolveComponent("el-page-header");
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBack, {
        key: 0,
        title: gettokenInfo.value.tokenInfo.name
      }, null, 8, ["title"])) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [!unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(_component_el_page_header, {
        onBack: _cache[0] || (_cache[0] = ($event) => unref(router).back()),
        title: unref(_t18)("trade_34")
      }, null, 8, ["title"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("span", null, toDisplayString(unref(_t18)("coinIssuance_15")), 1)]), createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [_cache[1] || (_cache[1] = createBaseVNode("img", {
        src: _imports_1,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_8, [createBaseVNode("span", _hoisted_9, toDisplayString(unref(getSixDecimalPlaces)(Number(unref(icrc1_total)))), 1), createBaseVNode("span", _hoisted_10, toDisplayString(unref(_t18)("coinIssuance_61")), 1)])]), createBaseVNode("div", _hoisted_11, [_cache[2] || (_cache[2] = createBaseVNode("img", {
        src: _imports_2$1,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_12, [createBaseVNode("span", _hoisted_13, toDisplayString(unref(getSixDecimalPlaces)(Number(gettokenInfo.value.holderCount))), 1), createBaseVNode("span", _hoisted_14, toDisplayString(unref(_t18)("coinIssuance_62")), 1)])])]), createBaseVNode("div", _hoisted_15, [createBaseVNode("div", _hoisted_16, [_cache[3] || (_cache[3] = createBaseVNode("img", {
        src: _imports_2,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_17, [createBaseVNode("span", _hoisted_18, toDisplayString(unref(getSixDecimalPlaces)(Number(gettokenInfo.value.marketcap))), 1), createBaseVNode("span", _hoisted_19, toDisplayString(unref(_t18)("coinIssuance_63")), 1)])]), createBaseVNode("div", _hoisted_20, [_cache[4] || (_cache[4] = createBaseVNode("img", {
        src: _imports_3,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_21, [createBaseVNode("span", _hoisted_22, toDisplayString(unref(getSixDecimalPlaces)(gettokenInfo.value.price)) + " SATS", 1), createBaseVNode("span", _hoisted_23, toDisplayString(unref(_t18)("coinIssuance_58")), 1)])])])]), createBaseVNode("div", _hoisted_24, [createBaseVNode("div", _hoisted_25, [createBaseVNode("span", null, toDisplayString(unref(_t18)("coinIssuance_64")), 1)]), (openBlock(true), createElementBlock(Fragment, null, renderList(TradeHistory.value, (v) => {
        return openBlock(), createElementBlock("div", {
          key: v,
          class: "mt-[20px]"
        }, [createBaseVNode("span", _hoisted_26, toDisplayString(unref(formatStringWithPlaceholder)(v.trader.toString())), 1), createBaseVNode("p", _hoisted_27, [createBaseVNode("span", null, toDisplayString(unref(_t18)("coinIssuance_65")) + " " + toDisplayString(unref(satoshiToBTC)(Number(v.btcAmount))) + " BTC", 1), createBaseVNode("span", _hoisted_28, toDisplayString(unref(_t18)("coinIssuance_66")) + " " + toDisplayString(unref(satoshiToBTC)(Number(v.tokenAmount))) + " " + toDisplayString(gettokenInfo.value.tokenInfo.name), 1)])]);
      }), 128))]), createBaseVNode("div", _hoisted_29, [createBaseVNode("div", _hoisted_30, [createBaseVNode("span", _hoisted_31, toDisplayString(unref(_t18)("coinIssuance_59")), 1)]), createBaseVNode("p", _hoisted_32, toDisplayString(unref(_t18)("coinIssuance_60")), 1)])])]);
    };
  }
};
const launching = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-48b876fc"]]);
export {
  launching as default
};
