import { _ as _imports_0 } from "./fanhui-iVhNtNul.js";
import { j as createElementBlock, f as openBlock, g as createBaseVNode, t as toDisplayString, p as useRouter } from "./index-Di77-UUG.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = {
  class: "nav-back-wrapper"
};
const _hoisted_2 = {
  class: "nav-back-container"
};
const _hoisted_3 = {
  class: "nav-title"
};
const _sfc_main = /* @__PURE__ */ Object.assign({
  name: "VNavBack"
}, {
  __name: "index",
  props: {
    title: {
      type: String,
      default: ""
    },
    showBack: {
      type: Boolean,
      default: true
    }
  },
  emits: ["back"],
  setup(__props, {
    emit: __emit
  }) {
    const emit = __emit;
    const router = useRouter();
    const handleBack = () => {
      emit("back");
      router.back();
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", {
        class: "back-button",
        onClick: handleBack
      }, _cache[0] || (_cache[0] = [createBaseVNode("img", {
        src: _imports_0,
        class: "back-icon"
      }, null, -1)])), createBaseVNode("div", _hoisted_3, toDisplayString(__props.title), 1), _cache[1] || (_cache[1] = createBaseVNode("div", {
        class: "nav-right"
      }, null, -1))])]);
    };
  }
});
const VNavBack = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a757a6a3"]]);
export {
  VNavBack as V
};
