import { V as VNavBack } from "./index-BURa4bvL.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useI18n, Q as useRoute, j as createElementBlock, c as createBlock, g as createBaseVNode, i as unref, k as createCommentVNode, s as createVNode, p as useRouter, e as resolveComponent, t as toDisplayString, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _imports_0 = "" + new URL("Button-JJkbK9Kq.png", import.meta.url).href;
const _hoisted_1 = {
  class: "deploy-page"
};
const _hoisted_2 = {
  class: "deploy-container"
};
const _hoisted_3 = {
  key: 0,
  class: "page-header"
};
const _hoisted_4 = {
  class: "summary-card"
};
const _hoisted_5 = {
  class: "card-header"
};
const _hoisted_6 = {
  class: "info-list"
};
const _hoisted_7 = {
  class: "info-row"
};
const _hoisted_8 = {
  class: "info-label"
};
const _hoisted_9 = {
  class: "info-value"
};
const _hoisted_10 = {
  class: "info-row"
};
const _hoisted_11 = {
  class: "info-label"
};
const _hoisted_12 = {
  class: "info-value"
};
const _hoisted_13 = {
  class: "info-row"
};
const _hoisted_14 = {
  class: "info-label"
};
const _hoisted_15 = {
  class: "info-row"
};
const _hoisted_16 = {
  class: "info-label"
};
const _hoisted_17 = {
  key: 0,
  class: "info-value"
};
const _hoisted_18 = {
  key: 1,
  class: "info-value"
};
const _hoisted_19 = {
  class: "info-row"
};
const _hoisted_20 = {
  class: "info-label"
};
const _hoisted_21 = {
  class: "info-value"
};
const _hoisted_22 = {
  class: "safety-card"
};
const _hoisted_23 = {
  class: "card-header"
};
const _hoisted_24 = {
  class: "safety-content"
};
const _hoisted_25 = {
  class: "safety-text"
};
const _sfc_main = {
  __name: "deploy",
  setup(__props) {
    const {
      t,
      locale
    } = useI18n();
    const {
      btcToSatoshi,
      ModelContract
    } = useWeb3();
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const route = useRoute();
    const myObject = JSON.parse(route.query.item) || {};
    const myType = route.query.type;
    const confirmDeploy = async () => {
      let obj = {};
      if (myType == 1) {
        obj = {
          name: myObject.name,
          symbol: myObject.symbol,
          singleMintAmount: [btcToSatoshi(myObject.singleMintAmount)],
          iconUrl: [myObject.iconUrl],
          // 如果没有值，传递 null 或者省略该字段
          description: [myObject.description]
        };
      } else {
        obj = {
          name: myObject.name,
          symbol: myObject.symbol,
          singleMintAmount: [],
          iconUrl: [myObject.iconUrl],
          // 如果没有值，传递 null 或者省略该字段
          description: [myObject.description]
        };
      }
      let ModelContractActor = await ModelContract();
      let setcreateToken = await ModelContractActor.createToken(obj);
      if (setcreateToken.ok) {
        ElMessage({
          message: _t18("coinIssuance_48", {
            t
          }),
          type: "success"
        });
        router.push("/coinIssuance");
      } else {
        ElMessage({
          message: setcreateToken.err,
          type: "warning"
        });
      }
    };
    return (_ctx, _cache) => {
      const _component_el_page_header = resolveComponent("el-page-header");
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBack, {
        key: 0,
        title: unref(_t18)("coinIssuance_41")
      }, null, 8, ["title"])) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [!unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(_component_el_page_header, {
        onBack: _cache[0] || (_cache[0] = ($event) => unref(router).back()),
        title: unref(_t18)("trade_34")
      }, null, 8, ["title"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, toDisplayString(unref(_t18)("coinIssuance_42")), 1), createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [createBaseVNode("span", _hoisted_8, toDisplayString(unref(_t18)("trade_1")), 1), createBaseVNode("span", _hoisted_9, toDisplayString(unref(myObject).name), 1)]), createBaseVNode("div", _hoisted_10, [createBaseVNode("span", _hoisted_11, toDisplayString(unref(_t18)("coinIssuance_25")), 1), createBaseVNode("span", _hoisted_12, toDisplayString(unref(myObject).singleMintAmount) + toDisplayString(unref(myObject).symbol), 1)]), createBaseVNode("div", _hoisted_13, [createBaseVNode("span", _hoisted_14, toDisplayString(unref(_t18)("coinIssuance_43")), 1), _cache[1] || (_cache[1] = createBaseVNode("span", {
        class: "info-value"
      }, "8", -1))]), createBaseVNode("div", _hoisted_15, [createBaseVNode("span", _hoisted_16, toDisplayString(unref(_t18)("coinIssuance_44")), 1), unref(myObject).singleMintAmount > 0 ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(unref(_t18)("coinIssuance_3")), 1)) : (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(unref(_t18)("coinIssuance_8")), 1))]), createBaseVNode("div", _hoisted_19, [createBaseVNode("span", _hoisted_20, toDisplayString(unref(_t18)("coinIssuance_45")), 1), createBaseVNode("span", _hoisted_21, toDisplayString(unref(myObject).cityFee) + " LV + " + toDisplayString(unref(myObject).launchFee) + " BTC", 1)])])]), createBaseVNode("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, toDisplayString(unref(_t18)("coinIssuance_46")), 1), createBaseVNode("div", _hoisted_24, [_cache[2] || (_cache[2] = createBaseVNode("div", {
        class: "check-icon-wrapper"
      }, [createBaseVNode("div", {
        class: "check-icon-glow"
      }), createBaseVNode("div", {
        class: "check-icon-circle"
      }, [createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        srcset: ""
      })])], -1)), createBaseVNode("div", _hoisted_25, toDisplayString(unref(_t18)("coinIssuance_47")), 1)])]), createBaseVNode("div", {
        class: "deploy-btn",
        onClick: confirmDeploy
      }, toDisplayString(unref(_t18)("coinIssuance_41")), 1)])]);
    };
  }
};
const deploy = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4187d9b0"]]);
export {
  deploy as default
};
