import { _ as _imports_1, a as _imports_2 } from "./launching2-BkbvdkXU.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { a as useAddressCounterStore, Q as useRoute, P as Principal, u as useI18n, r as ref, o as onMounted, j as createElementBlock, s as createVNode, c as createBlock, g as createBaseVNode, i as unref, k as createCommentVNode, p as useRouter, e as resolveComponent, t as toDisplayString, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { L as LoadingOverlay } from "./index-CePaEoKP.js";
import { c as requestPayPassword } from "./payPassword--kVGc0RT.js";
import { f as formatPasswordResultError } from "./passwordResult-hhHnnRn4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
/* empty css                                                               */
const _hoisted_1 = {
  class: "overflow-auto loading-overlay-wrapper"
};
const _hoisted_2 = {
  class: "w-[92%] md:w-[75%] md:max-w-[1200px] mt-[100px] mx-auto pb-[30px]"
};
const _hoisted_3 = {
  key: 0,
  class: "flex items-center mb-5"
};
const _hoisted_4 = {
  class: "flex justify-center"
};
const _hoisted_5 = {
  class: "bgshow h-152px p-16px mt-31px"
};
const _hoisted_6 = {
  class: "text-[#111827] text-14px fw-600"
};
const _hoisted_7 = {
  class: "flex items-center justify-between mt-16px"
};
const _hoisted_8 = {
  class: "flex items-center bg-#F6F8FE px-8px py-16px rounded-16px w-148px"
};
const _hoisted_9 = {
  class: "flex flex-col ml-7px"
};
const _hoisted_10 = {
  class: "text-[14px] fw-bold text-[#111111]"
};
const _hoisted_11 = {
  class: "text-10px c-#9CA4AB mt-2"
};
const _hoisted_12 = {
  class: "flex items-center bg-#F6F8FE px-8px py-16px rounded-16px w-148px"
};
const _hoisted_13 = {
  class: "flex flex-col ml-7px"
};
const _hoisted_14 = {
  class: "text-[14px] fw-bold text-[#111111]"
};
const _hoisted_15 = {
  class: "text-10px c-#9CA4AB mt-2"
};
const _hoisted_16 = {
  class: "h-199px bgshow rounded-12px mt-16px p-16px"
};
const _hoisted_17 = {
  class: "text-[#111827] text-14px fw-600"
};
const _hoisted_18 = {
  class: "rounded-[24px] w-full px-[16px] h-[56px] flex items-center mt-16px border border-solid border-#0354EA"
};
const _hoisted_19 = {
  class: "mt-19px flex c-#60646E items-center justify-between text-12px"
};
const _hoisted_20 = {
  class: "c-[#111827] text-14px fw-bold"
};
const _hoisted_21 = {
  class: "mt-2 flex c-#60646E items-center justify-between text-12px"
};
const _sfc_main = {
  __name: "mintDetail",
  setup(__props) {
    const {
      formatStringWithPlaceholder,
      satoshiToBTC,
      btcToSatoshi,
      BTCCharge,
      ModelContract,
      getSixDecimalPlaces
    } = useWeb3();
    const router = useRouter();
    const route = useRoute();
    const useAddressCounter = useAddressCounterStore();
    const myObject = route.query.id || "";
    const canisterId = Principal.fromText(myObject);
    const {
      isMobile
    } = useScreen();
    const {
      t,
      locale
    } = useI18n();
    const loading = ref(false);
    const MINTValue = ref("");
    const TokenBalance = ref(0);
    const BTCBalance = ref(0);
    const gettokenInfo = ref({
      price: 0,
      fundingPercent: 0,
      tokenInfo: {
        name: "",
        collateral: "",
        marketcap: ""
      }
    });
    const BTCMint = async () => {
      const password = await requestPayPassword();
      if (!password) return;
      loading.value = true;
      try {
        let ModelContractActor = await ModelContract();
        let Result = await ModelContractActor.buyToken({
          tokenCid: canisterId,
          password,
          btcAmount: btcToSatoshi(MINTValue.value)
        });
        if (Result.ok) {
          return ElMessage({
            message: _t18("trade_20", {
              t
            }),
            type: "success"
          });
        }
        return ElMessage({
          message: formatPasswordResultError(Result.err, t) || t("pwd_17"),
          type: "warning"
        });
      } catch (error) {
        ElMessage({
          message: formatPasswordResultError(error == null ? void 0 : error.message, t) || (error == null ? void 0 : error.message) || "买入失败，请重试",
          type: "warning"
        });
      } finally {
        loading.value = false;
      }
    };
    const getDetails = async () => {
      loading.value = true;
      let getBTCCharge = await BTCCharge();
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getTokenInfoExtendedByCID({
        cid: canisterId
      });
      let Result2 = await ModelContractActor.getUserTokenBalance({
        tokenCid: canisterId,
        user: []
      });
      const principal = Principal.fromText(useAddressCounter.userPrincipal);
      let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal]);
      BTCBalance.value = satoshiToBTC(Number(ckbtcbalance.ok));
      gettokenInfo.value = Result[0];
      TokenBalance.value = getSixDecimalPlaces(satoshiToBTC(Number(Result2)));
      if (Result) {
        loading.value = false;
      } else {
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
      const _component_van_circle = resolveComponent("van-circle");
      const _component_el_input = resolveComponent("el-input");
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(LoadingOverlay, {
        visible: loading.value,
        label: unref(_t18)("trade_49"),
        caption: unref(_t18)("trade_50")
      }, null, 8, ["visible", "label", "caption"]), unref(isMobile) ? (openBlock(), createBlock(VNavBack, {
        key: 0,
        title: unref(_t18)("trade_7")
      }, null, 8, ["title"])) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [!unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(_component_el_page_header, {
        onBack: _cache[0] || (_cache[0] = ($event) => unref(router).back()),
        title: unref(_t18)("trade_34")
      }, null, 8, ["title"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [createVNode(_component_van_circle, {
        "current-rate": _ctx.currentRate,
        "onUpdate:currentRate": _cache[1] || (_cache[1] = ($event) => _ctx.currentRate = $event),
        rate: unref(getSixDecimalPlaces)(gettokenInfo.value.fundingPercent),
        "layer-color": "#C8E3FD",
        "text-color": "#04CEE9",
        speed: 100,
        size: "187px",
        text: unref(getSixDecimalPlaces)(gettokenInfo.value.fundingPercent)
      }, null, 8, ["current-rate", "rate", "text"])]), createBaseVNode("div", _hoisted_5, [createBaseVNode("p", _hoisted_6, toDisplayString(unref(_t18)("trade_48")), 1), createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [_cache[4] || (_cache[4] = createBaseVNode("img", {
        src: _imports_1,
        alt: "",
        class: "w-48px h-48px"
      }, null, -1)), createBaseVNode("div", _hoisted_9, [createBaseVNode("p", _hoisted_10, toDisplayString(TokenBalance.value), 1), createBaseVNode("p", _hoisted_11, toDisplayString(unref(_t18)("trade_11")), 1)])]), createBaseVNode("div", _hoisted_12, [_cache[5] || (_cache[5] = createBaseVNode("img", {
        src: _imports_2,
        alt: "",
        class: "w-48px h-48px"
      }, null, -1)), createBaseVNode("div", _hoisted_13, [createBaseVNode("p", _hoisted_14, toDisplayString(gettokenInfo.value.holderCount), 1), createBaseVNode("p", _hoisted_15, toDisplayString(unref(_t18)("trade_12")), 1)])])])]), createBaseVNode("div", _hoisted_16, [createBaseVNode("p", _hoisted_17, toDisplayString(unref(_t18)("trade_14")), 1), createBaseVNode("div", _hoisted_18, [createVNode(_component_el_input, {
        modelValue: MINTValue.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => MINTValue.value = $event),
        placeholder: unref(_t18)("trade_15")
      }, null, 8, ["modelValue", "placeholder"]), createBaseVNode("span", {
        class: "c-[#0B50EA] cursor-pointer whitespace-nowrap",
        onClick: _cache[3] || (_cache[3] = ($event) => MINTValue.value = BTCBalance.value)
      }, toDisplayString(unref(_t18)("trade_16")), 1)]), createBaseVNode("div", _hoisted_19, [createBaseVNode("span", null, toDisplayString(unref(_t18)("trade_17")) + "：", 1), createBaseVNode("span", _hoisted_20, toDisplayString(unref(getSixDecimalPlaces)(gettokenInfo.value.price)) + " SATS", 1)]), createBaseVNode("div", _hoisted_21, [createBaseVNode("span", null, toDisplayString(unref(_t18)("trade_18")) + "：", 1), _cache[6] || (_cache[6] = createBaseVNode("span", {
        class: "c-[#111827] text-14px fw-bold"
      }, "1%", -1))])]), createBaseVNode("div", {
        class: "h-[48px] mt-[30px] text-center text-16px fw-bold lh-[48px] rounded-[24px] bg-#7D41FF cursor-pointer",
        onClick: BTCMint
      }, toDisplayString(unref(_t18)("trade_19")), 1)])]);
    };
  }
};
const mintDetail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-13c18ef6"]]);
export {
  mintDetail as default
};
