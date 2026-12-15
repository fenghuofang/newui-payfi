import { V as VNavBack } from "./index-BURa4bvL.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useI18n, r as ref, j as createElementBlock, c as createBlock, g as createBaseVNode, i as unref, k as createCommentVNode, s as createVNode, p as useRouter, e as resolveComponent, t as toDisplayString, d as withCtx, E as ElMessage, f as openBlock, F as Fragment } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _hoisted_1 = {
  class: "create-page"
};
const _hoisted_2 = {
  class: "create-container"
};
const _hoisted_3 = {
  key: 0,
  class: "page-header"
};
const _hoisted_4 = {
  class: "form-card"
};
const _hoisted_5 = {
  class: "form-group"
};
const _hoisted_6 = {
  class: "field-label"
};
const _hoisted_7 = {
  class: "input-box"
};
const _hoisted_8 = {
  class: "form-group"
};
const _hoisted_9 = {
  class: "field-label"
};
const _hoisted_10 = {
  class: "input-box"
};
const _hoisted_11 = {
  class: "form-group"
};
const _hoisted_12 = {
  class: "field-label"
};
const _hoisted_13 = {
  class: "input-box"
};
const _hoisted_14 = {
  class: "form-group"
};
const _hoisted_15 = {
  class: "field-label"
};
const _hoisted_16 = {
  class: "modern-upload"
};
const _hoisted_17 = {
  class: "upload-content"
};
const _hoisted_18 = ["src"];
const _hoisted_19 = {
  class: "form-group"
};
const _hoisted_20 = {
  class: "field-label"
};
const _hoisted_21 = {
  class: "textarea-box"
};
const _hoisted_22 = {
  class: "form-group"
};
const _hoisted_23 = {
  class: "input-box"
};
const _hoisted_24 = {
  class: "form-group"
};
const _hoisted_25 = {
  class: "input-box"
};
const _hoisted_26 = {
  class: "form-group"
};
const _hoisted_27 = {
  class: "input-box"
};
const _hoisted_28 = {
  class: "info-card"
};
const _hoisted_29 = {
  class: "info-header"
};
const _hoisted_30 = {
  class: "info-content"
};
const _hoisted_31 = {
  class: "info-text"
};
const _hoisted_32 = {
  class: "info-text"
};
const _sfc_main = {
  __name: "createLaunch",
  setup(__props) {
    const {
      BTCCharge,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract
    } = useWeb3();
    const {
      t,
      locale
    } = useI18n();
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const inputValue = ref(21e5);
    const imageUrl = ref("");
    const XTwitter = ref("");
    const Website = ref("");
    const Telegram = ref("");
    const DepositAddress = ref({
      name: "",
      symbol: "",
      singleMintAmount: "",
      iconUrl: "",
      description: ""
    });
    const handleAvatarSuccess = (response, uploadFile) => {
      DepositAddress.value.iconUrl = response.url;
      imageUrl.value = response.url;
    };
    const beforeAvatarUpload = (rawFile) => {
      if (rawFile.size / 1024 / 1024 > 2) {
        ElMessage.error("Avatar picture size can not exceed 2MB!");
        return false;
      }
      return true;
    };
    const deploy = async () => {
      if (!DepositAddress.value.name) {
        return ElMessage({
          message: _t18("coinIssuance_31", {
            t
          }),
          type: "warning"
        });
      }
      if (!DepositAddress.value.symbol) {
        return ElMessage({
          message: _t18("coinIssuance_32", {
            t
          }),
          type: "warning"
        });
      }
      if (!DepositAddress.value.description) {
        return ElMessage({
          message: _t18("coinIssuance_34", {
            t
          }),
          type: "warning"
        });
      }
      let textValue = `${DepositAddress.value.description}###${XTwitter.value}###${Website.value}###${Telegram.value}`;
      let obj = {
        name: DepositAddress.value.name,
        symbol: DepositAddress.value.symbol,
        singleMintAmount: [],
        iconUrl: [imageUrl.value],
        // 如果没有值，传递 null 或者省略该字段
        description: [textValue]
      };
      let ModelContractActor = await ModelContract();
      let setcreateToken = await ModelContractActor.validateCreateParams(obj);
      if (setcreateToken.ok) {
        DepositAddress.value.cityFee = satoshiToBTC(Number(setcreateToken.ok.cityFee));
        DepositAddress.value.launchFee = satoshiToBTC(Number(setcreateToken.ok.launchFee));
        router.push({
          path: "/deploy",
          // 路由地址
          query: {
            item: JSON.stringify(DepositAddress.value),
            type: 2
          }
          // 查询参数
        });
      } else {
        ElMessage({
          message: setcreateToken.err,
          type: "warning"
        });
      }
    };
    return (_ctx, _cache) => {
      const _component_el_page_header = resolveComponent("el-page-header");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_upload = resolveComponent("el-upload");
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBack, {
        key: 0,
        title: unref(_t18)("coinIssuance_36")
      }, null, 8, ["title"])) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [!unref(isMobile) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(_component_el_page_header, {
        onBack: _cache[0] || (_cache[0] = ($event) => unref(router).back()),
        title: unref(_t18)("trade_34")
      }, null, 8, ["title"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("label", _hoisted_6, toDisplayString(unref(_t18)("trade_1")), 1), createBaseVNode("div", _hoisted_7, [createVNode(_component_el_input, {
        modelValue: DepositAddress.value.name,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => DepositAddress.value.name = $event),
        placeholder: unref(_t18)("coinIssuance_31")
      }, null, 8, ["modelValue", "placeholder"])])]), createBaseVNode("div", _hoisted_8, [createBaseVNode("label", _hoisted_9, toDisplayString(unref(_t18)("coinIssuance_24")), 1), createBaseVNode("div", _hoisted_10, [createVNode(_component_el_input, {
        modelValue: DepositAddress.value.symbol,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => DepositAddress.value.symbol = $event),
        placeholder: unref(_t18)("coinIssuance_32")
      }, null, 8, ["modelValue", "placeholder"])])]), createBaseVNode("div", _hoisted_11, [createBaseVNode("label", _hoisted_12, toDisplayString(unref(_t18)("coinIssuance_25")), 1), createBaseVNode("div", _hoisted_13, [createVNode(_component_el_input, {
        modelValue: inputValue.value,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => inputValue.value = $event),
        placeholder: unref(_t18)("coinIssuance_26")
      }, null, 8, ["modelValue", "placeholder"])])]), createBaseVNode("div", _hoisted_14, [createBaseVNode("label", _hoisted_15, toDisplayString(unref(_t18)("coinIssuance_27")), 1), createBaseVNode("div", _hoisted_16, [createVNode(_component_el_upload, {
        class: "upload-area",
        action: "https://file.btcfirwa.fun/upload",
        "show-file-list": false,
        "on-success": handleAvatarSuccess,
        "before-upload": beforeAvatarUpload,
        drag: ""
      }, {
        default: withCtx(() => [createBaseVNode("div", _hoisted_17, [imageUrl.value ? (openBlock(), createElementBlock("img", {
          key: 0,
          src: imageUrl.value,
          class: "uploaded-image"
        }, null, 8, _hoisted_18)) : (openBlock(), createElementBlock(Fragment, {
          key: 1
        }, [_cache[8] || (_cache[8] = createBaseVNode("div", {
          class: "upload-icon"
        }, [createBaseVNode("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: "48",
          height: "48",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "#9CA3AF",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        }, [createBaseVNode("path", {
          d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
        }), createBaseVNode("polyline", {
          points: "17 8 12 3 7 8"
        }), createBaseVNode("line", {
          x1: "12",
          y1: "3",
          x2: "12",
          y2: "15"
        })])], -1)), _cache[9] || (_cache[9] = createBaseVNode("div", {
          class: "upload-text"
        }, " Drag image here or click here to select. ", -1)), _cache[10] || (_cache[10] = createBaseVNode("div", {
          class: "upload-hint"
        }, " (png, webp, jpg, jpeg, .svg, .gif) ", -1))], 64))])]),
        _: 1
      })])]), createBaseVNode("div", _hoisted_19, [createBaseVNode("label", _hoisted_20, toDisplayString(unref(_t18)("coinIssuance_28")), 1), createBaseVNode("div", _hoisted_21, [createVNode(_component_el_input, {
        type: "textarea",
        modelValue: DepositAddress.value.description,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => DepositAddress.value.description = $event),
        placeholder: unref(_t18)("coinIssuance_34"),
        rows: 4
      }, null, 8, ["modelValue", "placeholder"])])]), createBaseVNode("div", _hoisted_22, [_cache[11] || (_cache[11] = createBaseVNode("label", {
        class: "field-label"
      }, "X(Twitter)", -1)), createBaseVNode("div", _hoisted_23, [createVNode(_component_el_input, {
        modelValue: XTwitter.value,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => XTwitter.value = $event),
        placeholder: "Twitter"
      }, null, 8, ["modelValue"])])]), createBaseVNode("div", _hoisted_24, [_cache[12] || (_cache[12] = createBaseVNode("label", {
        class: "field-label"
      }, "Website", -1)), createBaseVNode("div", _hoisted_25, [createVNode(_component_el_input, {
        modelValue: Website.value,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => Website.value = $event),
        placeholder: "Website"
      }, null, 8, ["modelValue"])])]), createBaseVNode("div", _hoisted_26, [_cache[13] || (_cache[13] = createBaseVNode("label", {
        class: "field-label"
      }, "Telegram", -1)), createBaseVNode("div", _hoisted_27, [createVNode(_component_el_input, {
        modelValue: Telegram.value,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => Telegram.value = $event),
        placeholder: "Telegram"
      }, null, 8, ["modelValue"])])])]), createBaseVNode("div", _hoisted_28, [createBaseVNode("div", _hoisted_29, toDisplayString(unref(_t18)("coinIssuance_37")), 1), createBaseVNode("div", _hoisted_30, [createBaseVNode("div", _hoisted_31, toDisplayString(unref(_t18)("coinIssuance_38")), 1), createBaseVNode("div", _hoisted_32, toDisplayString(unref(_t18)("coinIssuance_39")), 1)])]), createBaseVNode("div", {
        class: "deploy-btn",
        onClick: deploy
      }, toDisplayString(unref(_t18)("coinIssuance_40")), 1)])]);
    };
  }
};
const createLaunch = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3352984a"]]);
export {
  createLaunch as default
};
