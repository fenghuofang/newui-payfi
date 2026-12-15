import { u as useLoadingOverlay, _ as _imports_0 } from "./logo-icon-DmECx1OY.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { a as useAddressCounterStore, u as useI18n, r as ref, B as useSettingStore, A as computed, w as watch, o as onMounted, C as ElLoading, j as createElementBlock, f as openBlock, s as createVNode, d as withCtx, g as createBaseVNode, i as unref, p as useRouter, e as resolveComponent, F as Fragment, q as renderList, k as createCommentVNode, t as toDisplayString, H as ElMessageBox, c as createBlock } from "./index-Di77-UUG.js";
import { _ as _sfc_main$1 } from "./index-eiZ8XkQw.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import "./index-B5Cs5CP1.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = {
  class: "flex items-center justify-between"
};
const _hoisted_2 = {
  class: "flex items-center justify-between"
};
const _hoisted_3 = {
  class: "bg-black bg-opacity-40 w-[20px] h-[20px] flex justify-center items-center rounded-full mx-4 cursor-pointer"
};
const _hoisted_4 = ["src"];
const _hoisted_5 = {
  class: "flex items-center"
};
const _hoisted_6 = ["src"];
const _hoisted_7 = {
  class: "ml-2"
};
const _hoisted_8 = {
  key: 0,
  class: "c-white tracking-[2px] text-xs"
};
const _hoisted_9 = {
  key: 1,
  class: "c-white tracking-[2px] text-xs"
};
const _sfc_main = /* @__PURE__ */ Object.assign({
  name: "VNavBar"
}, {
  __name: "index",
  emits: ["searchTokens"],
  setup(__props, {
    emit: __emit
  }) {
    const {
      formatStringWithPlaceholder,
      contractLogin
    } = useWeb3();
    const useAddressCounter = useAddressCounterStore();
    const {
      t,
      locale
    } = useI18n();
    const router = useRouter();
    const walletDialogRef = ref();
    ref("");
    const {
      createLoadingOptions
    } = useLoadingOverlay();
    const settingStore = useSettingStore();
    const langIcon = computed(() => {
      return settingStore.languageList.find((v) => v.key === settingStore.language).icon;
    });
    const changeLanguage = (lang) => {
      settingStore.setLanguage(lang);
      window.location.reload();
    };
    const walletAddres = computed(() => {
      return useAddressCounter.userPrincipal;
    });
    watch(walletAddres, (newValue, oldValue) => {
      if (!newValue || newValue === oldValue) return;
      location.reload();
    });
    const LOGOOUT = async () => {
      const $t = _t18("header_6", {
        t
      });
      ElMessageBox.confirm($t, "", {
        confirmButtonText: _t18("header_7", {
          t
        }),
        // 自定义确定按钮文字
        cancelButtonText: _t18("header_8", {
          t
        }),
        // 自定义取消按钮文字
        type: "warning"
        // 提示框类型，可选（如 warning、success、info、error）
      }).then(() => {
        useAddressCounter.setLogoout();
      }).catch(() => {
      });
    };
    const LOGO = async () => {
      contractLogin();
    };
    const onWalletClick = () => {
      if (useAddressCounter.userPrincipal) {
        LOGOOUT();
        return;
      }
      LOGO();
    };
    onMounted(async () => {
      if (!useAddressCounter.userPrincipal) {
        const loadingInstance = ElLoading.service(createLoadingOptions({
          fullscreen: true
        }));
        try {
          await contractLogin();
        } finally {
          loadingInstance.close();
        }
      }
    });
    return (_ctx, _cache) => {
      const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
      const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
      const _component_el_dropdown = resolveComponent("el-dropdown");
      const _component_van_nav_bar = resolveComponent("van-nav-bar");
      return openBlock(), createElementBlock(Fragment, null, [createVNode(_component_van_nav_bar, {
        border: false,
        fixed: "",
        placeholder: ""
      }, {
        title: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("img", {
          src: _imports_0,
          alt: "",
          class: "w-[32px] h-[32px] mr-3",
          onClick: _cache[0] || (_cache[0] = ($event) => unref(router).push("/"))
        }), createBaseVNode("div", _hoisted_2, [createVNode(_component_el_dropdown, {
          trigger: "click"
        }, {
          dropdown: withCtx(() => [createVNode(_component_el_dropdown_menu, null, {
            default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(settingStore).languageList, (v) => {
              return openBlock(), createBlock(_component_el_dropdown_item, {
                key: v.key,
                onClick: ($event) => changeLanguage(v.key)
              }, {
                default: withCtx(() => [createBaseVNode("div", _hoisted_5, [createBaseVNode("img", {
                  src: v.icon,
                  alt: "",
                  class: "w-[25px] h-[25px]"
                }, null, 8, _hoisted_6), createBaseVNode("span", _hoisted_7, toDisplayString(v.name), 1)])]),
                _: 2
              }, 1032, ["onClick"]);
            }), 128))]),
            _: 1
          })]),
          default: withCtx(() => [createBaseVNode("div", _hoisted_3, [createBaseVNode("img", {
            src: langIcon.value,
            alt: "",
            class: "w-[20px] h-[20px]"
          }, null, 8, _hoisted_4)])]),
          _: 1
        }), createBaseVNode("div", {
          class: "btn-bg flex justify-center items-center h-[33px] cursor-pointer px-[10px] rounded-[100px]",
          onClick: onWalletClick
        }, [!unref(useAddressCounter).userPrincipal ? (openBlock(), createElementBlock("span", _hoisted_8, "连接钱包")) : createCommentVNode("", true), unref(useAddressCounter).userPrincipal ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(unref(formatStringWithPlaceholder)(walletAddres.value)), 1)) : createCommentVNode("", true)])])])]),
        _: 1
      }), createVNode(_sfc_main$1, {
        ref_key: "walletDialogRef",
        ref: walletDialogRef
      }, null, 512)], 64);
    };
  }
});
const VNavBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f12453b3"]]);
export {
  VNavBar as V
};
