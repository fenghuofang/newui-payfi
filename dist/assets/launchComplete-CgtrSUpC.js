import { _ as _imports_1, a as _imports_2 } from "./launching2-BkbvdkXU.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useI18n, Q as useRoute, P as Principal, r as ref, o as onMounted, j as createElementBlock, c as createBlock, g as createBaseVNode, i as unref, k as createCommentVNode, s as createVNode, p as useRouter, e as resolveComponent, t as toDisplayString, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _imports_0 = "" + new URL("huojian-BB2k5PZL.png", import.meta.url).href;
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
  class: "p-[16px] rounded-[12px] flex flex-col items-center"
};
const _hoisted_5 = {
  class: "text-18px font-bold c-[#111111]"
};
const _hoisted_6 = {
  class: "text-13px c-#60646E"
};
const _hoisted_7 = {
  class: "ceragb bg-white p-[16px] h-[113px] rounded-[12px] w-full p-[16px] flex flex-col mt-[41px]"
};
const _hoisted_8 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_9 = {
  class: "c-#111827 bg-#F7F9FA px-24px py-10px rounded-[99px] mt-8px"
};
const _hoisted_10 = {
  class: "ceragb bg-white p-[16px] rounded-[12px] mt-[16px]"
};
const _hoisted_11 = {
  class: "flex items-center justify-between"
};
const _hoisted_12 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_13 = {
  class: "flex justify-between mt-11px"
};
const _hoisted_14 = {
  class: "text-12px c-[#111827]"
};
const _hoisted_15 = {
  class: "text-12px c-#111827 mt-14px bg-#F7F9FA px-12px py-10px rounded-[99px]"
};
const _hoisted_16 = {
  class: "mt-24px flex"
};
const _hoisted_17 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE pl-8px"
};
const _hoisted_18 = {
  class: "ml-8px flex flex-col"
};
const _hoisted_19 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_20 = {
  class: "text-12px c-#111827"
};
const _hoisted_21 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] ml-[15px] bg-#F6F8FE pl-8px"
};
const _hoisted_22 = {
  class: "ml-8px flex flex-col"
};
const _hoisted_23 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_24 = {
  class: "text-12px c-#111827"
};
const _hoisted_25 = {
  class: "mt-19px flex"
};
const _hoisted_26 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] bg-#F6F8FE pl-8px"
};
const _hoisted_27 = {
  class: "ml-8px flex flex-col"
};
const _hoisted_28 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_29 = {
  class: "text-12px c-#111827"
};
const _hoisted_30 = {
  class: "flex-1 flex items-center h-[84px] rounded-[24px] ml-[15px] bg-#F6F8FE pl-8px"
};
const _hoisted_31 = {
  class: "ml-8px flex flex-col"
};
const _hoisted_32 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_33 = {
  class: "text-12px c-#111827"
};
const _hoisted_34 = {
  class: "ceragb bg-white p-[16px] rounded-[12px] mt-[16px]"
};
const _hoisted_35 = {
  class: "flex items-center justify-between"
};
const _hoisted_36 = {
  class: "text-14px font-bold c-[#111827]"
};
const _hoisted_37 = {
  class: "text-12px c-#777777 mt-25px"
};
const _sfc_main = {
  __name: "launchComplete",
  setup(__props) {
    const {
      formatStringWithPlaceholder,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract,
      getSixDecimalPlaces
    } = useWeb3();
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const route = useRoute();
    const {
      t,
      locale
    } = useI18n();
    const myObject = route.query.id || {};
    const canisterId = Principal.fromText(myObject);
    const icrc1_total = route.query.icrc1_total || 0;
    const gettokenInfo = ref({
      price: 0,
      tokenInfo: {
        name: "",
        collateral: "",
        marketcap: ""
      }
    });
    const getDetails = async () => {
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getTokenInfoExtendedByCID({
        cid: canisterId
      });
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
      const _component_van_divider = resolveComponent("van-divider");
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBack, {
        key: 0,
        title: gettokenInfo.value.tokenInfo.name
      }, null, 8, ["title"])) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [!unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(_component_el_page_header, {
        onBack: _cache[0] || (_cache[0] = ($event) => unref(router).back()),
        title: unref(_t18)("trade_34")
      }, null, 8, ["title"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [createBaseVNode("span", _hoisted_5, toDisplayString(unref(_t18)("coinIssuance_49")), 1), _cache[1] || (_cache[1] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[188px] h-[188px] my-[16px]"
      }, null, -1)), createBaseVNode("span", _hoisted_6, toDisplayString(unref(_t18)("coinIssuance_50")), 1), createBaseVNode("div", _hoisted_7, [createBaseVNode("span", _hoisted_8, toDisplayString(unref(_t18)("coinIssuance_51")), 1), createBaseVNode("span", _hoisted_9, toDisplayString(unref(myObject)), 1)])]), createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("span", _hoisted_12, toDisplayString(unref(_t18)("coinIssuance_52")), 1)]), createBaseVNode("div", _hoisted_13, [createBaseVNode("span", _hoisted_14, toDisplayString(unref(_t18)("coinIssuance_53")), 1), _cache[2] || (_cache[2] = createBaseVNode("span", {
        class: "text-14px c-[#111827]"
      }, "100%", -1))]), createBaseVNode("p", _hoisted_15, toDisplayString(unref(satoshiToBTC)(0.8 * Number(gettokenInfo.value.tokenInfo.max_supply))) + " " + toDisplayString(gettokenInfo.value.tokenInfo.name) + "已分发给" + toDisplayString(Number(gettokenInfo.value.holderCount)) + "位参与者", 1), createVNode(_component_van_divider, {
        style: {
          borderColor: "#F3F3F3"
        },
        class: "mt-24px"
      }), createBaseVNode("div", _hoisted_16, [createBaseVNode("div", _hoisted_17, [_cache[3] || (_cache[3] = createBaseVNode("img", {
        src: _imports_1,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_18, [createBaseVNode("span", _hoisted_19, toDisplayString(unref(icrc1_total)), 1), createBaseVNode("span", _hoisted_20, toDisplayString(unref(_t18)("coinIssuance_54")), 1)])]), createBaseVNode("div", _hoisted_21, [_cache[4] || (_cache[4] = createBaseVNode("img", {
        src: _imports_2,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_22, [createBaseVNode("span", _hoisted_23, toDisplayString(Number(gettokenInfo.value.holderCount)), 1), createBaseVNode("span", _hoisted_24, toDisplayString(unref(_t18)("coinIssuance_57")), 1)])])]), createBaseVNode("div", _hoisted_25, [createBaseVNode("div", _hoisted_26, [_cache[5] || (_cache[5] = createBaseVNode("img", {
        src: _imports_1,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_27, [createBaseVNode("span", _hoisted_28, toDisplayString(unref(getSixDecimalPlaces)(gettokenInfo.value.price)) + " SATS", 1), createBaseVNode("span", _hoisted_29, toDisplayString(unref(_t18)("coinIssuance_58")), 1)])]), createBaseVNode("div", _hoisted_30, [_cache[6] || (_cache[6] = createBaseVNode("img", {
        src: _imports_2,
        class: "w-[48px] h-[48px]",
        alt: ""
      }, null, -1)), createBaseVNode("div", _hoisted_31, [createBaseVNode("span", _hoisted_32, toDisplayString(unref(satoshiToBTC)(Number(gettokenInfo.value.marketcap))), 1), createBaseVNode("span", _hoisted_33, toDisplayString(unref(_t18)("trade_3")), 1)])])])]), createBaseVNode("div", _hoisted_34, [createBaseVNode("div", _hoisted_35, [createBaseVNode("span", _hoisted_36, toDisplayString(unref(_t18)("coinIssuance_59")), 1)]), createBaseVNode("p", _hoisted_37, toDisplayString(unref(_t18)("coinIssuance_60")), 1)])])]);
    };
  }
};
const launchComplete = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-299edf45"]]);
export {
  launchComplete as default
};
