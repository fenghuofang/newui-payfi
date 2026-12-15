import { A as computed, c as createBlock, f as openBlock, d as withCtx, j as createElementBlock, k as createCommentVNode, g as createBaseVNode, F as Fragment, q as renderList, D as normalizeStyle, G as Transition, t as toDisplayString } from "./index-Di77-UUG.js";
/* empty css                                                               */
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = {
  class: "lv-loading"
};
const _hoisted_2 = {
  class: "lv-loading__text"
};
const _sfc_main = {
  __name: "index",
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      default: "Loading"
    },
    caption: {
      type: String,
      default: "Syncing Data"
    },
    background: {
      type: String,
      default: "linear-gradient(170deg, rgba(8, 14, 32, 0.9), rgba(6, 24, 52, 0.74))"
    }
  },
  setup(__props) {
    const props = __props;
    const displayText = computed(() => {
      const text = props.caption ? `${props.label} ${props.caption}` : props.label;
      return text.split("");
    });
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Transition, {
        name: "app-loading-fade"
      }, {
        default: withCtx(() => [__props.visible ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "app-loading-overlay",
          style: normalizeStyle({
            background: __props.background
          })
        }, [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(displayText.value, (char, index) => {
          return openBlock(), createElementBlock("span", {
            key: index,
            class: "lv-loading__char",
            style: normalizeStyle({
              animationDelay: `${index * 0.1}s`
            })
          }, toDisplayString(char === " " ? " " : char), 5);
        }), 128))])])], 4)) : createCommentVNode("", true)]),
        _: 1
      });
    };
  }
};
const LoadingOverlay = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0d707b6e"]]);
export {
  LoadingOverlay as L
};
