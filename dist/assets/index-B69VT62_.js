import { u as useI18n, a as useAddressCounterStore, r as ref, w as watch, o as onMounted, b as onBeforeUnmount, c as createBlock, d as withCtx, e as resolveComponent, f as openBlock, g as createBaseVNode, h as withDirectives, t as toDisplayString, i as unref, v as vModelText, j as createElementBlock, k as createCommentVNode, E as ElMessage } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { r as registerPayPasswordSetup, i as isValidPayPassword } from "./payPassword--kVGc0RT.js";
import { f as formatPasswordResultError } from "./passwordResult-hhHnnRn4.js";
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
  class: "pay-password__label"
};
const _hoisted_7 = ["placeholder"];
const _hoisted_8 = {
  class: "pay-password__actions"
};
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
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
    const confirmPassword = ref("");
    const loading = ref(false);
    ref(false);
    let checkedPrincipal = "";
    let setupResolver = null;
    let openedForAction = false;
    const canCancel = ref(false);
    const resetForm = () => {
      password.value = "";
      confirmPassword.value = "";
    };
    watch(() => userStore.userPrincipal, (principal) => {
      {
        if (!openedForAction) show.value = false;
        return;
      }
    }, {
      immediate: true
    });
    const finishSetup = (value) => {
      const done = setupResolver;
      setupResolver = null;
      openedForAction = false;
      canCancel.value = false;
      done == null ? void 0 : done(value);
    };
    const openForSetup = () => {
      if (setupResolver) finishSetup(null);
      openedForAction = true;
      canCancel.value = true;
      resetForm();
      show.value = true;
      return new Promise((resolve) => {
        setupResolver = resolve;
      });
    };
    const cancelSetup = () => {
      show.value = false;
      resetForm();
      finishSetup(null);
    };
    onMounted(() => registerPayPasswordSetup(openForSetup));
    onBeforeUnmount(() => registerPayPasswordSetup(null));
    const submit = async () => {
      if (!openedForAction) return;
      if (!isValidPayPassword(password.value)) {
        ElMessage.warning(t("pwd_4"));
        return;
      }
      if (password.value !== confirmPassword.value) {
        ElMessage.warning(t("pwd_5"));
        return;
      }
      if (loading.value) return;
      loading.value = true;
      try {
        const actor = await ModelContract();
        const result = await actor.setUserPassword({
          password: password.value
        });
        if (result && Object.prototype.hasOwnProperty.call(result, "err")) {
          const errMsg = formatPasswordResultError(result.err, t) || t("pwd_7");
          ElMessage.warning(errMsg);
          return;
        }
        const saved = password.value;
        checkedPrincipal = userStore.userPrincipal;
        show.value = false;
        resetForm();
        finishSetup(saved);
        ElMessage.success(t("pwd_6"));
      } catch (error) {
        ElMessage.error((error == null ? void 0 : error.message) || t("pwd_7"));
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_van_popup = resolveComponent("van-popup");
      return openBlock(), createBlock(_component_van_popup, {
        show: show.value,
        "onUpdate:show": _cache[2] || (_cache[2] = ($event) => show.value = $event),
        round: "",
        "close-on-click-overlay": false,
        closeable: false
      }, {
        default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, toDisplayString(unref(t)("pwd_1")), 1), createBaseVNode("p", _hoisted_3, toDisplayString(unref(t)("pwd_2")), 1), createBaseVNode("label", _hoisted_4, toDisplayString(unref(t)("pwd_9")), 1), withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => password.value = $event),
          class: "pay-password__input",
          type: "password",
          autocomplete: "new-password",
          placeholder: unref(t)("pwd_4")
        }, null, 8, _hoisted_5), [[vModelText, password.value]]), createBaseVNode("label", _hoisted_6, toDisplayString(unref(t)("pwd_3")), 1), withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => confirmPassword.value = $event),
          class: "pay-password__input",
          type: "password",
          autocomplete: "new-password",
          placeholder: unref(t)("pwd_3")
        }, null, 8, _hoisted_7), [[vModelText, confirmPassword.value]]), createBaseVNode("div", _hoisted_8, [canCancel.value ? (openBlock(), createElementBlock("button", {
          key: 0,
          class: "pay-password__cancel",
          type: "button",
          disabled: loading.value,
          onClick: cancelSetup
        }, toDisplayString(unref(t)("pwd_11")), 9, _hoisted_9)) : createCommentVNode("", true), createBaseVNode("button", {
          class: "pay-password__submit",
          disabled: loading.value,
          onClick: submit
        }, toDisplayString(loading.value ? unref(t)("my_55") : unref(t)("pwd_8")), 9, _hoisted_10)])])]),
        _: 1
      }, 8, ["show"]);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-020304f2"]]);
export {
  index as default
};
