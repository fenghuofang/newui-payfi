import { u as useI18n, a as useAddressCounterStore, r as ref, o as onMounted, b as onBeforeUnmount, c as createBlock, d as withCtx, e as resolveComponent, f as openBlock, g as createBaseVNode, h as withDirectives, t as toDisplayString, i as unref, l as withKeys, v as vModelText, E as ElMessage, P as Principal } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { a as registerPayPasswordPrompt, b as requestPayPasswordSetup, i as isValidPayPassword } from "./payPassword--kVGc0RT.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKB5sXEr.js";
const _hoisted_1 = {
  class: "pay-password"
};
const _hoisted_2 = {
  class: "pay-password__title"
};
const _hoisted_3 = {
  class: "pay-password__desc"
};
const _hoisted_4 = {
  class: "pay-password__label"
};
const _hoisted_5 = ["placeholder"];
const _hoisted_6 = {
  class: "pay-password__actions"
};
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const {
      t
    } = useI18n();
    const {
      ModelContract
    } = useWeb3();
    const userStore = useAddressCounterStore();
    const show = ref(false);
    const password = ref("");
    let resolver = null;
    const settle = (value) => {
      const done = resolver;
      resolver = null;
      show.value = false;
      password.value = "";
      done == null ? void 0 : done(value);
    };
    const needsSetup = async () => {
      const principal = userStore.userPrincipal;
      if (!principal) return false;
      try {
        const actor = await ModelContract();
        const hasPassword = await actor.hasUserPassword(Principal.fromText(principal));
        return hasPassword !== true;
      } catch {
        return false;
      }
    };
    const open = async () => {
      if (await needsSetup()) {
        return requestPayPasswordSetup();
      }
      if (resolver) settle(null);
      return new Promise((resolve) => {
        resolver = resolve;
        password.value = "";
        show.value = true;
      });
    };
    const cancel = () => settle(null);
    const confirm = () => {
      if (!isValidPayPassword(password.value)) {
        ElMessage.warning(t("pwd_4"));
        return;
      }
      settle(password.value);
    };
    onMounted(() => registerPayPasswordPrompt(open));
    onBeforeUnmount(() => registerPayPasswordPrompt(null));
    return (_ctx, _cache) => {
      const _component_van_popup = resolveComponent("van-popup");
      return openBlock(), createBlock(_component_van_popup, {
        show: show.value,
        "onUpdate:show": _cache[1] || (_cache[1] = ($event) => show.value = $event),
        round: "",
        "z-index": 4e3,
        "close-on-click-overlay": false,
        closeable: false
      }, {
        default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, toDisplayString(unref(t)("pwd_10")), 1), createBaseVNode("p", _hoisted_3, toDisplayString(unref(t)("pwd_12")), 1), createBaseVNode("label", _hoisted_4, toDisplayString(unref(t)("pwd_9")), 1), withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => password.value = $event),
          class: "pay-password__input",
          type: "password",
          autocomplete: "off",
          placeholder: unref(t)("pwd_4"),
          onKeyup: withKeys(confirm, ["enter"])
        }, null, 40, _hoisted_5), [[vModelText, password.value]]), createBaseVNode("div", _hoisted_6, [createBaseVNode("button", {
          class: "pay-password__cancel",
          type: "button",
          onClick: cancel
        }, toDisplayString(unref(t)("pwd_11")), 1), createBaseVNode("button", {
          class: "pay-password__submit",
          type: "button",
          onClick: confirm
        }, toDisplayString(unref(t)("pwd_13")), 1)])])]),
        _: 1
      }, 8, ["show"]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7dbd5244"]]);
export {
  index as default
};
