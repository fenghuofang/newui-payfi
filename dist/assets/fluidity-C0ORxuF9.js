import { a as useAddressCounterStore, u as useI18n, r as ref, A as computed, R as onUnmounted, o as onMounted, j as createElementBlock, c as createBlock, g as createBaseVNode, s as createVNode, k as createCommentVNode, i as unref, n as normalizeClass, t as toDisplayString, m as createStaticVNode, e as resolveComponent, S as createTextVNode, d as withCtx, P as Principal, E as ElMessage, p as useRouter, f as openBlock, h as withDirectives, v as vModelText, F as Fragment, q as renderList } from "./index-Di77-UUG.js";
import { _ as _imports_8 } from "./BTC-JBD3DT7y.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { V as VTabBar } from "./index-B5Cs5CP1.js";
import { V as VNavBar } from "./index-BuiK0ZUO.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { c as requestPayPassword } from "./payPassword--kVGc0RT.js";
import { f as formatPasswordResultError } from "./passwordResult-hhHnnRn4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
/* empty css                                                               */
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _imports_1 = "" + new URL("Button@3x-CoWDSe6Q.png", import.meta.url).href;
const _imports_2 = "" + new URL("mytx-lvGqEikJ.png", import.meta.url).href;
const _hoisted_1 = {
  class: "min-h-[100vh] overflow-auto bg-[#FFF] loading-overlay-wrapper"
};
const _hoisted_2 = {
  class: "w-[92%] md:w-[75%] md:max-w-[1200px] mt-[20px] mx-auto pb-[20px] md:pb-0"
};
const _hoisted_3 = {
  class: "flex rounded-[16px] bg-[#F8FAFC] p-[4px] hesdbg"
};
const _hoisted_4 = {
  key: 0,
  class: "card rounded-[24px] py-[20px] mt-[24px]"
};
const _hoisted_5 = {
  class: "h-[120px] card-time pt-[15px] pl-[16px]"
};
const _hoisted_6 = {
  class: "rounded-[16px] flex items-center justify-between"
};
const _hoisted_7 = {
  class: "w-[250px] flex"
};
const _hoisted_8 = {
  class: "h-[120px] card-time2 pt-[15px] pl-[16px] mt-[-20px]"
};
const _hoisted_9 = {
  class: "rounded-[16px] flex items-center justify-between"
};
const _hoisted_10 = {
  class: "w-[60%]"
};
const _hoisted_11 = {
  class: "w-[40px] h-[40px]"
};
const _hoisted_12 = {
  key: 0,
  src: _imports_2,
  class: "w-[40px] h-[40px] rounded-full",
  alt: ""
};
const _hoisted_13 = ["src"];
const _hoisted_14 = {
  class: "flex items-center text-16px mt-8px text-#121212"
};
const _hoisted_15 = {
  class: "w-[40%] fromInputCick"
};
const _hoisted_16 = {
  class: "mt-[16px] mb-[10px] ml-[10px] flex items-center justify-end text-14px text-[#8B8B8B]"
};
const _hoisted_17 = {
  class: "text-14px text-[#8B8B8B]"
};
const _hoisted_18 = {
  class: "flex items-center justify-between text-xs bg-#F5F5F5 h-[46px] rounded-tl-[18px] rounded-tr-[18px] px-16px"
};
const _hoisted_19 = {
  class: "text-#8B8B8B text-12px"
};
const _hoisted_20 = {
  class: "flex items-center justify-between text-xs mt-[2px] bg-#F5F5F5 h-[46px] rounded-bl-[18px] rounded-br-[18px] px-16px"
};
const _hoisted_21 = {
  class: "text-#8B8B8B text-12px"
};
const _hoisted_22 = {
  class: "flex items-center"
};
const _hoisted_23 = {
  class: "ml-2 text-#121212 text-16px"
};
const _hoisted_24 = {
  key: 1,
  class: "card rounded-[24px] py-[20px] mt-[24px]"
};
const _hoisted_25 = {
  class: "h-[120px] bg-[#000] rounded-[15px] card-time pt-[15px] pl-[16px] mt-[-20px]"
};
const _hoisted_26 = {
  class: "rounded-[16px] flex items-center justify-between"
};
const _hoisted_27 = {
  class: "w-[40%]"
};
const _hoisted_28 = {
  class: "w-[40px] h-[40px]"
};
const _hoisted_29 = {
  key: 0,
  src: _imports_2,
  class: "w-[40px] h-[40px] rounded-full",
  alt: ""
};
const _hoisted_30 = ["src"];
const _hoisted_31 = {
  class: "flex items-center text-16px mt-8px text-#FFF curIdx1Cick"
};
const _hoisted_32 = {
  class: "w-[250px]",
  style: {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "center"
  }
};
const _hoisted_33 = {
  class: "w-full flex"
};
const _hoisted_34 = {
  class: "mt-[15px]"
};
const _hoisted_35 = {
  class: "flex items-center justify-between text-xs mt-[16px] bg-#F5F5F5 h-[46px] rounded-tl-[18px] rounded-tr-[18px] px-16px"
};
const _hoisted_36 = {
  class: "text-#8B8B8B text-12px"
};
const _hoisted_37 = {
  class: "text-#121212 text-16px"
};
const _hoisted_38 = {
  class: "flex items-center justify-between text-xs mt-[2px] bg-#F5F5F5 h-[46px] rounded-bl-[18px] rounded-br-[18px] px-16px"
};
const _hoisted_39 = {
  class: "text-#8B8B8B text-12px"
};
const _hoisted_40 = {
  class: "flex items-center"
};
const _hoisted_41 = {
  class: "ml-2 text-#121212 text-16px"
};
const _hoisted_42 = {
  class: "token-popup__header"
};
const _hoisted_43 = {
  class: "token-popup__search"
};
const _hoisted_44 = ["placeholder"];
const _hoisted_45 = {
  class: "token-popup__body"
};
const _hoisted_46 = ["onClick"];
const _hoisted_47 = {
  class: "flex items-center w-120px"
};
const _hoisted_48 = ["src"];
const _hoisted_49 = {
  class: "token-popup__info"
};
const _hoisted_50 = {
  class: "token-popup__name"
};
const _hoisted_51 = {
  key: 0,
  class: "token-popup__empty"
};
const _hoisted_52 = {
  class: "token-popup__header"
};
const _hoisted_53 = {
  class: "token-popup__search"
};
const _hoisted_54 = ["placeholder"];
const _hoisted_55 = {
  class: "token-popup__body"
};
const _hoisted_56 = ["onClick"];
const _hoisted_57 = {
  class: "flex items-center justify-between w-full"
};
const _hoisted_58 = {
  class: "flex items-center"
};
const _hoisted_59 = ["src"];
const _hoisted_60 = {
  class: "token-popup__info"
};
const _hoisted_61 = {
  class: "token-popup__name"
};
const _hoisted_62 = {
  class: "token-popup__lp-amount"
};
const _hoisted_63 = {
  key: 0,
  class: "token-popup__empty"
};
const ADD_LIQUIDITY_DEBOUNCE_MS = 300;
const ADD_LIQUIDITY_THROTTLE_MS = 2e3;
const REMOVE_LIQUIDITY_DEBOUNCE_MS = 600;
const _sfc_main = {
  __name: "fluidity",
  setup(__props) {
    const {
      BTCCharge,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract,
      getSixDecimalPlaces,
      TokenIDR
    } = useWeb3();
    const useAddressCounter = useAddressCounterStore();
    const {
      t,
      locale
    } = useI18n();
    const router = useRouter();
    const loading = ref(false);
    const addLiquidityPending = ref(false);
    const addLiquiditySubmitting = ref(false);
    const addLiquidityCooldown = ref(false);
    let addLiquidityDebounceTimer = null;
    let addLiquidityCooldownTimer = null;
    let removeLiquidityPreviewTimer = null;
    let removeLiquidityPreviewRequestId = 0;
    const {
      isMobile
    } = useScreen();
    const show = ref(false);
    const show2 = ref(false);
    const curIdx = ref(0);
    const ISAmmPoolInfo = ref(true);
    const fromInput = ref("0");
    const toInput = ref("");
    const valueSelect = ref("");
    const valueSelect2 = ref("");
    const canisterId = ref("");
    const canisterId2 = ref("");
    const popupSearch2 = ref("");
    const fromInput3 = ref("");
    const takeover = ref({});
    ref("");
    const balanceAddres = ref("");
    const BTCbalanceAddres = ref("");
    const lpTokens = ref(0);
    ref("0");
    const canischedulesterId = ref("0");
    const canischedulesterId2 = ref("0");
    const canischedulesterId3 = ref("0");
    const isAddLiquidityBusy = computed(() => {
      return loading.value || addLiquidityPending.value || addLiquiditySubmitting.value || addLiquidityCooldown.value;
    });
    const startAddLiquidityCooldown = () => {
      addLiquidityCooldown.value = true;
      if (addLiquidityCooldownTimer) {
        clearTimeout(addLiquidityCooldownTimer);
      }
      addLiquidityCooldownTimer = setTimeout(() => {
        addLiquidityCooldown.value = false;
        addLiquidityCooldownTimer = null;
      }, ADD_LIQUIDITY_THROTTLE_MS);
    };
    const handleAddLiquidityClick = () => {
      if (isAddLiquidityBusy.value) return;
      addLiquidityPending.value = true;
      if (addLiquidityDebounceTimer) {
        clearTimeout(addLiquidityDebounceTimer);
      }
      addLiquidityDebounceTimer = setTimeout(async () => {
        addLiquidityPending.value = false;
        addLiquidityDebounceTimer = null;
        await addLiquidity();
      }, ADD_LIQUIDITY_DEBOUNCE_MS);
    };
    const addLiquidity = async () => {
      if (Number(toInput.value) > Number(balanceBTC.value)) {
        return ElMessage({
          message: _t18("fluidity_14", {
            t
          }),
          type: "warning"
        });
      }
      if (valueSelect.value === "BK2" && Number(toInput.value) < 1e-3) {
        return ElMessage({
          message: _t18("fluidity_15"),
          type: "warning"
        });
      }
      if (!fromInput.value) {
        return ElMessage({
          message: _t18("trade_42", {
            t
          }),
          type: "warning"
        });
      }
      if (addLiquiditySubmitting.value || addLiquidityCooldown.value) return;
      const password = await requestPayPassword();
      if (!password) return;
      addLiquiditySubmitting.value = true;
      startAddLiquidityCooldown();
      loading.value = true;
      try {
        let ModelContractActor = await ModelContract();
        let obj = {
          tokenCid: canisterId.value,
          password,
          minLpTokens: 0,
          maxTokenAmount: ISAmmPoolInfo.value == false ? btcToSatoshi(fromInput.value) : btcToSatoshi(fromInput.value * 2),
          //最大滑点
          btcAmount: btcToSatoshi(toInput.value)
        };
        let getAmmPoolInfo = await ModelContractActor.addLiquidity(obj);
        if (getAmmPoolInfo.ok) {
          return ElMessage({
            message: _t18("fluidity_10", {
              t
            }),
            type: "success"
          });
        } else {
          return ElMessage({
            message: formatPasswordResultError(getAmmPoolInfo.err, t) || t("pwd_17"),
            type: "warning"
          });
        }
      } catch (error) {
        return ElMessage({
          message: (error == null ? void 0 : error.message) || _t18("bk_40", {
            t
          }),
          type: "warning"
        });
      } finally {
        loading.value = false;
        addLiquiditySubmitting.value = false;
      }
    };
    onUnmounted(() => {
      if (addLiquidityDebounceTimer) {
        clearTimeout(addLiquidityDebounceTimer);
      }
      if (addLiquidityCooldownTimer) {
        clearTimeout(addLiquidityCooldownTimer);
      }
      if (removeLiquidityPreviewTimer) {
        clearTimeout(removeLiquidityPreviewTimer);
      }
    });
    const formatLP = (value) => {
      if (!value || value === 0) return "0";
      const num = Number(value);
      if (num >= 1e4) {
        return `${(num / 1e4).toFixed(0)}W`;
      } else if (num >= 1e3) {
        return `${(num / 1e3).toFixed(1)}K`;
      } else {
        return num.toFixed(0);
      }
    };
    const parseLP = (value) => {
      if (!value) {
        return 0;
      }
      if (value._arr && Array.isArray(value._arr)) {
        try {
          const joined = value._arr.join("");
          const num = Number(joined);
          return num;
        } catch (e) {
          return 0;
        }
      }
      const match = value.toString().match(/^(\d+(\.\d+)?)\s*(W|K)$/);
      if (match) {
        const num = Number(match[1]);
        const unit = match[3];
        if (unit === "W") {
          const result2 = num * 1e4;
          return result2;
        } else if (unit === "K") {
          const result2 = num * 1e3;
          return result2;
        }
      }
      const directNum = Number(value);
      const result = directNum || 0;
      return result;
    };
    const balanceBTC = ref("0");
    const getcontractActor = async () => {
      let getBTCCharge = await BTCCharge();
      const principal = Principal.fromText(useAddressCounter.userPrincipal);
      let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal]);
      if (ckbtcbalance.ok) {
        balanceBTC.value = satoshiToBTC(Number(ckbtcbalance.ok));
      }
    };
    const removeLiquidity = async (item) => {
      if (loading.value) {
        return;
      }
      const password = await requestPayPassword();
      if (!password) return;
      loading.value = true;
      try {
        let ModelContractActor = await ModelContract();
        let obj = {
          tokenCid: canisterId2.value,
          password,
          lpTokens: parseInt(fromInput3.value),
          minBtcOut: 0,
          //最大滑点
          minTokensOut: 0
        };
        let getAmmPoolInfo = await ModelContractActor.removeLiquidity(obj);
        if (getAmmPoolInfo.ok) {
          return ElMessage({
            message: _t18("fluidity_11", {
              t
            }),
            type: "success"
          });
        } else {
          return ElMessage({
            message: formatPasswordResultError(getAmmPoolInfo.err, t) || t("pwd_17"),
            type: "warning"
          });
        }
      } catch (error) {
        return ElMessage({
          message: (error == null ? void 0 : error.message) || _t18("bk_40", {
            t
          }),
          type: "warning"
        });
      } finally {
        loading.value = false;
      }
    };
    const inputCick = async (item) => {
      fromInput.value = fromInput.value.replace(/[^0-9.]/g, "");
      const parts = fromInput.value.split(".");
      if (parts.length > 2) {
        fromInput.value = parts[0] + "." + parts.slice(1).join("");
      }
      canischedulesterId.value = (fromInput.value / balanceAddres.value * 100).toFixed(2);
    };
    const inputCick2 = async (item) => {
      toInput.value = toInput.value.replace(/[^0-9.]/g, "");
      const parts = toInput.value.split(".");
      if (parts.length > 2) {
        toInput.value = parts[0] + "." + parts.slice(1).join("");
      }
      if (toInput.value <= 0 && toInput.value == "") return;
      const inputValue = Number(toInput.value);
      if (valueSelect.value === "BK2" && inputValue > 0 && inputValue < 1e-3) {
        toInput.value = "0.001";
        ElMessage({
          message: _t18("fluidity_15"),
          type: "warning"
        });
      }
      canischedulesterId2.value = (toInput.value / BTCbalanceAddres.value * 100).toFixed(2);
      if (ISAmmPoolInfo.value) {
        if (canisterId.value) {
          if (toInput.value > 0 && toInput.value != "") {
            let ModelContractActor = await ModelContract();
            let Result = await ModelContractActor.previewAddLiquidity({
              tokenCid: canisterId.value,
              tokenAmount: [],
              btcAmount: [btcToSatoshi(Number(toInput.value))]
            });
            fromInput.value = Number(satoshiToBTC(Number(Result.ok.tokensRequired)));
          }
        }
      }
    };
    const resetRemoveLiquidityPreview = () => {
      removeLiquidityPreviewRequestId += 1;
      takeover.value = {};
      canischedulesterId3.value = "0";
    };
    const sanitizeRemoveLiquidityInput = () => {
      fromInput3.value = fromInput3.value.replace(/[^0-9.]/g, "");
      const parts = fromInput3.value.split(".");
      if (parts.length > 2) {
        fromInput3.value = parts[0] + "." + parts.slice(1).join("");
      }
    };
    const scheduleRemoveLiquidityPreview = () => {
      if (removeLiquidityPreviewTimer) {
        clearTimeout(removeLiquidityPreviewTimer);
      }
      removeLiquidityPreviewTimer = setTimeout(() => {
        removeLiquidityPreviewTimer = null;
        previewRemoveLiquidity();
      }, REMOVE_LIQUIDITY_DEBOUNCE_MS);
    };
    const inputCick3 = () => {
      sanitizeRemoveLiquidityInput();
      if (!fromInput3.value || Number(fromInput3.value) <= 0) {
        resetRemoveLiquidityPreview();
        return;
      }
      canischedulesterId3.value = lpTokens.value ? (fromInput3.value / lpTokens.value * 100).toFixed(2) : "0";
      if (!valueSelect2.value) {
        return;
      }
      scheduleRemoveLiquidityPreview();
    };
    const handleRemoveLiquidityInput = () => {
      inputCick3();
    };
    const handleRemoveLiquidityBlur = async () => {
      sanitizeRemoveLiquidityInput();
      if (removeLiquidityPreviewTimer) {
        clearTimeout(removeLiquidityPreviewTimer);
        removeLiquidityPreviewTimer = null;
      }
      if (!fromInput3.value || Number(fromInput3.value) <= 0) {
        resetRemoveLiquidityPreview();
        return;
      }
      canischedulesterId3.value = lpTokens.value ? (fromInput3.value / lpTokens.value * 100).toFixed(2) : "0";
      await previewRemoveLiquidity();
    };
    const setToMax = () => {
      toInput.value = balanceBTC.value;
    };
    const setFromInput3Max = () => {
      fromInput3.value = lpTokens.value;
      inputCick3();
    };
    const handleKeyDown = (e) => {
      const allowedKeys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
      if (!allowedKeys.includes(e.key) && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
      }
      if (e.key === "." && e.target.value.includes(".")) {
        e.preventDefault();
      }
      if (e.key === "." && e.target.value === "") {
        e.preventDefault();
      }
    };
    const iconUrl = ref("");
    const changeSelect = async (e) => {
      const findElementById = options.value.find((item) => item.tokenInfo.name === valueSelect.value);
      iconUrl.value = findElementById.tokenInfo.iconUrl;
      canisterId.value = findElementById.tokenInfo.canisterId;
      loading.value = true;
      getUserTokenBalance();
      let ModelContractActor = await ModelContract();
      let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId.value);
      if (Number(getAmmPoolInfo[0].totalLPTokens) == 0) {
        ISAmmPoolInfo.value = false;
      } else {
        ISAmmPoolInfo.value = true;
      }
      loading.value = false;
    };
    const iconUrl2 = ref("");
    const isShowInput = ref(true);
    const changeSelectBK2BK2 = async (e) => {
      const findElementById = options.value.find((item) => item.tokenInfo.name === valueSelect.value);
      iconUrl.value = findElementById.tokenInfo.iconUrl;
      canisterId.value = findElementById.tokenInfo.canisterId;
      loading.value = true;
      getUserTokenBalance();
      let ModelContractActor = await ModelContract();
      let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId.value);
      if (Number(getAmmPoolInfo[0].tokenReserve) == 0 && Number(getAmmPoolInfo[0].btcReserve) == 0) {
        isShowInput.value = true;
      } else {
        isShowInput.value = false;
      }
      loading.value = false;
    };
    const parentIsBound = ref(false);
    const checkParentIsBound = async () => {
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getInviteby();
      if (Result) {
        parentIsBound.value = true;
      } else {
        parentIsBound.value = false;
      }
    };
    const requiresParentBind = (tokenName) => tokenName === "BK2" || tokenName === "BK2";
    const previewRemoveLiquidity = async () => {
      const currentValue = Number(fromInput3.value);
      if (!currentValue || currentValue <= 0) {
        resetRemoveLiquidityPreview();
        return;
      }
      if (valueSelect2.value == "") {
        return ElMessage({
          message: _t18("fluidity_9", {
            t
          }),
          type: "warning"
        });
      }
      const requestId = ++removeLiquidityPreviewRequestId;
      let ModelContractActor = await ModelContract();
      let getAmmPoolInfo = await ModelContractActor.getAmmPoolInfo(canisterId2.value);
      if (requestId !== removeLiquidityPreviewRequestId) return;
      if (currentValue / Number(getAmmPoolInfo[0].totalLPTokens) * Number(getAmmPoolInfo[0].btcReserve) < 1e3) {
        let minLpTokens = 1e3 / Number(getAmmPoolInfo[0].btcReserve) * Number(getAmmPoolInfo[0].totalLPTokens);
        resetRemoveLiquidityPreview();
        return ElMessage({
          message: `输入的最小LP数量不能小于${minLpTokens}`,
          type: "warning"
        });
      }
      let Result = await ModelContractActor.previewRemoveLiquidity({
        lpTokens: parseInt(currentValue),
        tokenCid: canisterId2.value
      });
      if (requestId !== removeLiquidityPreviewRequestId) return;
      if (Result.ok) {
        takeover.value = Result.ok;
      }
    };
    const options = ref([]);
    const options2 = ref([]);
    const popupSearch = ref("");
    const popupSelected = ref(null);
    const popupSelected2 = ref(null);
    const filteredOptions = computed(() => {
      const keyword = popupSearch.value.trim().toLowerCase();
      if (!keyword) return options.value;
      return options.value.filter((item) => {
        var _a, _b;
        const name = ((_a = item.tokenInfo.name) == null ? void 0 : _a.toLowerCase()) || "";
        const symbol = ((_b = item.tokenInfo.symbol) == null ? void 0 : _b.toLowerCase()) || "";
        return name.includes(keyword) || symbol.includes(keyword);
      });
    });
    const filteredOptions2 = computed(() => {
      const keyword = popupSearch2.value.trim().toLowerCase();
      if (!keyword) return options2.value || [];
      return (options2.value || []).filter((item) => {
        var _a, _b, _c;
        if (!((_a = item.tokenInfoExtended) == null ? void 0 : _a.tokenInfo)) return false;
        const name = ((_b = item.tokenInfoExtended.tokenInfo.name) == null ? void 0 : _b.toLowerCase()) || "";
        const symbol = ((_c = item.tokenInfoExtended.tokenInfo.symbol) == null ? void 0 : _c.toLowerCase()) || "";
        return name.includes(keyword) || symbol.includes(keyword);
      });
    });
    const getTradingTokenList = async () => {
      loading.value = true;
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getTradingTokenList();
      options.value = Result;
      loading.value = false;
    };
    const getUserLiquidityPositions = async () => {
      loading.value = true;
      let ModelContractActor = await ModelContract();
      const principal = Principal.fromText(useAddressCounter.userPrincipal);
      let Result = await ModelContractActor.getUserLiquidityPositions({
        user: principal,
        offset: [0],
        limit: [100]
      });
      options2.value = Result.ok.items;
      loading.value = false;
    };
    const getUserTokenBalance = async () => {
      let ModelContractActor = await ModelContract();
      let getBTCCharge = await BTCCharge();
      let Result = await ModelContractActor.getUserTokenBalance({
        tokenCid: canisterId.value,
        user: []
      });
      const principal = Principal.fromText(useAddressCounter.userPrincipal);
      let ckbtcbalance = await getBTCCharge.check_ckbtc_balance([principal]);
      balanceAddres.value = satoshiToBTC(Number(Result));
      BTCbalanceAddres.value = satoshiToBTC(Number(ckbtcbalance.ok));
    };
    onMounted(() => {
      getTradingTokenList();
      getUserLiquidityPositions();
      getcontractActor();
      checkParentIsBound();
    });
    const handlePopupCancel = () => {
      show.value = false;
      popupSearch.value = "";
      popupSelected.value = null;
    };
    const handlePopupCancel2 = () => {
      show2.value = false;
      popupSearch2.value = "";
      popupSelected2.value = null;
    };
    const handleTokenSelect = (item) => {
      popupSelected.value = item;
    };
    const handleTokenSelect2 = (item) => {
      popupSelected2.value = item;
    };
    const handlePopupConfirm2 = async () => {
      var _a, _b, _c, _d;
      if (popupSelected2.value) {
        let lpTokensValue = 0;
        if (popupSelected2.value.lpTokens) {
          lpTokensValue = parseLP(popupSelected2.value.lpTokens);
        } else if ((_a = popupSelected2.value.tokenInfoExtended) == null ? void 0 : _a.lpTokens) {
          lpTokensValue = parseLP(popupSelected2.value.tokenInfoExtended.lpTokens);
        }
        lpTokens.value = lpTokensValue;
        if ((_c = (_b = popupSelected2.value.tokenInfoExtended) == null ? void 0 : _b.tokenInfo) == null ? void 0 : _c.name) {
          valueSelect2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.name;
          if ((_d = popupSelected2.value.tokenInfoExtended) == null ? void 0 : _d.tokenInfo) {
            iconUrl2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.iconUrl;
            canisterId2.value = popupSelected2.value.tokenInfoExtended.tokenInfo.canisterId;
          }
        }
      }
      show2.value = false;
      setTimeout(() => {
      }, 1e3);
    };
    const handlePopupConfirm = async () => {
      if (popupSelected.value) {
        const selectedTokenName = popupSelected.value.tokenInfo.name;
        if (requiresParentBind(selectedTokenName)) {
          if (!parentIsBound.value) {
            show.value = false;
            popupSearch.value = "";
            popupSelected.value = null;
            ElMessage({
              message: "请先绑定上级邀请人",
              type: "warning"
            });
            router.push({
              path: "/my",
              query: {
                bindParent: "1"
              }
            });
            return;
          }
        }
        valueSelect.value = selectedTokenName;
        await changeSelect();
        if (selectedTokenName == "BK2" || selectedTokenName == "BK2") {
          await changeSelectBK2BK2();
        }
      }
      show.value = false;
    };
    return (_ctx, _cache) => {
      const _component_el_input = resolveComponent("el-input");
      const _component_van_icon = resolveComponent("van-icon");
      const _component_van_popup = resolveComponent("van-popup");
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBar, {
        key: 0
      })) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", {
        class: normalizeClass(["h-[44px] lh-[46px] flex-1 text-#8E9BAE text-center cursor-pointer rounded-[16px]", {
          "btn-bgcs": curIdx.value === 0
        }]),
        onClick: _cache[0] || (_cache[0] = ($event) => curIdx.value = 0)
      }, toDisplayString(unref(_t18)("fluidity_1")), 3), createBaseVNode("div", {
        class: normalizeClass(["h-[44px] lh-[46px] flex-1 text-#8E9BAE text-center cursor-pointer rounded-[16px]", {
          "btn-bgcs": curIdx.value === 1
        }]),
        onClick: _cache[1] || (_cache[1] = ($event) => curIdx.value = 1)
      }, toDisplayString(unref(_t18)("fluidity_2")), 3)]), curIdx.value === 0 ? (openBlock(), createElementBlock("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [_cache[11] || (_cache[11] = createStaticVNode('<div class="w-[60%]" data-v-e377c07c><div class="w-[40px] h-[40px]" data-v-e377c07c><img src="' + _imports_8 + '" class="w-[40px] h-[40px] rounded-full" alt="" data-v-e377c07c></div><div class="flex items-center text-16px mt-8px" data-v-e377c07c><span class="font-bold" data-v-e377c07c>BTC</span></div></div>', 1)), createBaseVNode("div", _hoisted_7, [createVNode(_component_el_input, {
        class: "w-[160px] text-#FFFFFF flex-1",
        type: "number",
        inputmode: "decimal",
        pattern: "[0-9]*",
        modelValue: toInput.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => toInput.value = $event),
        onInput: inputCick2,
        onKeydown: handleKeyDown,
        placeholder: unref(_t18)("trade_42")
      }, null, 8, ["modelValue", "placeholder"]), createBaseVNode("span", {
        class: "ml-2 px-3 py-1 pt-[6px] rounded text-sm",
        style: {
          "color": "#F7931A",
          "text-shadow": "0px 0px 10px #F7931A"
        },
        onClick: setToMax
      }, toDisplayString(unref(_t18)("trade_16")), 1)])])]), _cache[14] || (_cache[14] = createBaseVNode("div", {
        class: "flex justify-center mt-[-20px]"
      }, [createBaseVNode("img", {
        src: _imports_1,
        class: "w-[64px] h-[64px] cursor-pointer",
        alt: ""
      })], -1)), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [iconUrl.value == "" ? (openBlock(), createElementBlock("img", _hoisted_12)) : (openBlock(), createElementBlock("img", {
        key: 1,
        src: iconUrl.value,
        class: "w-[40px] h-[40px] rounded-full",
        alt: ""
      }, null, 8, _hoisted_13))]), createBaseVNode("div", _hoisted_14, [createBaseVNode("div", {
        class: "c-black mr-1 w-[100%] c-pointer p-10px",
        onClick: _cache[3] || (_cache[3] = ($event) => show.value = true)
      }, [createTextVNode(toDisplayString(valueSelect.value == "" ? unref(_t18)("fluidity_3") : valueSelect.value) + " ", 1), createVNode(_component_van_icon, {
        name: "arrow-down"
      })])])]), createBaseVNode("div", _hoisted_15, [(valueSelect.value === "BK2" || valueSelect.value === "BK2" ? isShowInput.value : true) ? (openBlock(), createBlock(_component_el_input, {
        key: 0,
        modelValue: fromInput.value,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => fromInput.value = $event),
        type: "number",
        inputmode: "decimal",
        pattern: "[0-9]*",
        onInput: inputCick,
        onKeydown: handleKeyDown,
        class: "text-#121212",
        placeholder: unref(_t18)("trade_42")
      }, null, 8, ["modelValue", "placeholder"])) : createCommentVNode("", true)])])]), createBaseVNode("div", _hoisted_16, [createTextVNode(toDisplayString(unref(_t18)("fluidity_13")) + " : ", 1), createBaseVNode("span", _hoisted_17, toDisplayString(_ctx.FROMATNUMBER(balanceBTC.value)) + " BTC ", 1)]), createBaseVNode("div", _hoisted_18, [createBaseVNode("span", _hoisted_19, toDisplayString(unref(_t18)("fluidity_4")), 1), _cache[12] || (_cache[12] = createBaseVNode("span", {
        class: "text-#121212 text-16px"
      }, "1:1", -1))]), createBaseVNode("div", _hoisted_20, [createBaseVNode("span", _hoisted_21, toDisplayString(unref(_t18)("fluidity_5")), 1), createBaseVNode("div", _hoisted_22, [_cache[13] || (_cache[13] = createBaseVNode("img", {
        src: _imports_8,
        class: "w-[20px] h-[20px] cursor-pointer",
        alt: ""
      }, null, -1)), createBaseVNode("span", _hoisted_23, toDisplayString(toInput.value), 1)])])])) : createCommentVNode("", true), curIdx.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_24, [createBaseVNode("div", _hoisted_25, [createBaseVNode("div", _hoisted_26, [createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [iconUrl2.value == "" ? (openBlock(), createElementBlock("img", _hoisted_29)) : (openBlock(), createElementBlock("img", {
        key: 1,
        src: iconUrl2.value,
        class: "w-[40px] h-[40px] rounded-full",
        alt: ""
      }, null, 8, _hoisted_30))]), createBaseVNode("div", _hoisted_31, [createBaseVNode("div", {
        class: "c-#FFF mr-1 w-[100%] c-pointer p-10px flex items-center",
        onClick: _cache[5] || (_cache[5] = ($event) => show2.value = true)
      }, [createTextVNode(toDisplayString(valueSelect2.value == "" ? unref(_t18)("fluidity_3") : valueSelect2.value) + " ", 1), createVNode(_component_van_icon, {
        name: "arrow-down"
      })])])]), createBaseVNode("div", _hoisted_32, [createBaseVNode("div", _hoisted_33, [createVNode(_component_el_input, {
        modelValue: fromInput3.value,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => fromInput3.value = $event),
        type: "number",
        inputmode: "decimal",
        pattern: "[0-9]*",
        onInput: handleRemoveLiquidityInput,
        onBlur: handleRemoveLiquidityBlur,
        onKeydown: handleKeyDown,
        class: "text-#FFF flex-1",
        placeholder: unref(_t18)("trade_42")
      }, null, 8, ["modelValue", "placeholder"]), createBaseVNode("span", {
        class: "ml-2 px-3 py-1 pt-[6px] rounded text-sm",
        style: {
          "color": "#F7931A",
          "text-shadow": "0px 0px 10px #F7931A"
        },
        onClick: setFromInput3Max
      }, toDisplayString(unref(_t18)("trade_16")), 1)]), createBaseVNode("div", _hoisted_34, toDisplayString(formatLP(lpTokens.value || 0)) + " LP", 1)])])]), createBaseVNode("div", _hoisted_35, [createBaseVNode("span", _hoisted_36, toDisplayString(unref(_t18)("fluidity_7")), 1), createBaseVNode("span", _hoisted_37, toDisplayString(takeover.value.btcOut ? unref(satoshiToBTC)(Number(takeover.value.btcOut)) : 0) + " BTC", 1)]), createBaseVNode("div", _hoisted_38, [createBaseVNode("span", _hoisted_39, toDisplayString(unref(_t18)("fluidity_8")) + toDisplayString(valueSelect2.value), 1), createBaseVNode("div", _hoisted_40, [_cache[15] || (_cache[15] = createBaseVNode("img", {
        src: _imports_8,
        class: "w-[20px] h-[20px] cursor-pointer",
        alt: ""
      }, null, -1)), createBaseVNode("span", _hoisted_41, toDisplayString(takeover.value.tokensOut ? unref(satoshiToBTC)(Number(takeover.value.tokensOut)) : 0) + " " + toDisplayString(valueSelect2.value), 1)])])])) : createCommentVNode("", true), curIdx.value === 1 ? (openBlock(), createElementBlock("div", {
        key: 2,
        class: normalizeClass(["h-[46px] mt-[24px] text-center lh-[46px] text-[16px] btn-bg rounded-[16px]", {
          "cursor-pointer": !loading.value,
          "opacity-60": loading.value
        }]),
        onClick: removeLiquidity,
        style: {
          "font-weight": "600"
        }
      }, toDisplayString(loading.value ? unref(_t18)("trade_loading") : unref(_t18)("fluidity_8")), 3)) : createCommentVNode("", true), curIdx.value === 0 ? (openBlock(), createElementBlock("div", {
        key: 3,
        class: normalizeClass(["h-[46px] mt-[24px] text-center lh-[46px] text-[16px] btn-bg rounded-[16px]", {
          "cursor-pointer": !isAddLiquidityBusy.value,
          "opacity-60": isAddLiquidityBusy.value
        }]),
        onClick: handleAddLiquidityClick,
        style: {
          "font-weight": "600"
        }
      }, toDisplayString(isAddLiquidityBusy.value ? unref(_t18)("trade_loading") : unref(_t18)("home_32")), 3)) : createCommentVNode("", true)]), createVNode(_component_van_popup, {
        show: show.value,
        "onUpdate:show": _cache[8] || (_cache[8] = ($event) => show.value = $event),
        style: {
          height: "65%"
        },
        position: "bottom",
        class: "token-popup",
        round: ""
      }, {
        default: withCtx(() => [createBaseVNode("div", _hoisted_42, [createBaseVNode("button", {
          class: "token-popup__action token-popup__action--cancel",
          onClick: handlePopupCancel
        }, toDisplayString(unref(_t18)("header_8")), 1), createBaseVNode("div", _hoisted_43, [withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => popupSearch.value = $event),
          type: "text",
          class: "token-popup__search-input",
          placeholder: unref(_t18)("header_11")
        }, null, 8, _hoisted_44), [[vModelText, popupSearch.value]])]), createBaseVNode("button", {
          class: "token-popup__action token-popup__action--confirm",
          onClick: handlePopupConfirm
        }, toDisplayString(unref(_t18)("fluidity_8")), 1)]), createBaseVNode("div", _hoisted_45, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredOptions.value, (item) => {
          return openBlock(), createElementBlock("div", {
            key: item.tokenInfo.name,
            class: normalizeClass(["token-popup__item", {
              active: popupSelected.value && popupSelected.value.tokenInfo.name === item.tokenInfo.name
            }]),
            onClick: ($event) => handleTokenSelect(item)
          }, [createBaseVNode("div", _hoisted_47, [createBaseVNode("img", {
            src: Array.isArray(item.tokenInfo.iconUrl) ? item.tokenInfo.iconUrl[0] : item.tokenInfo.iconUrl,
            class: "token-popup__avatar mr-10px",
            alt: ""
          }, null, 8, _hoisted_48), createBaseVNode("div", _hoisted_49, [createBaseVNode("span", _hoisted_50, toDisplayString(item.tokenInfo.name), 1)])])], 10, _hoisted_46);
        }), 128)), filteredOptions.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_51, toDisplayString(unref(_t18)("fluidity_12")), 1)) : createCommentVNode("", true)])]),
        _: 1
      }, 8, ["show"]), createVNode(_component_van_popup, {
        show: show2.value,
        "onUpdate:show": _cache[10] || (_cache[10] = ($event) => show2.value = $event),
        style: {
          height: "65%"
        },
        position: "bottom",
        class: "token-popup",
        round: ""
      }, {
        default: withCtx(() => [createBaseVNode("div", _hoisted_52, [createBaseVNode("button", {
          class: "token-popup__action token-popup__action--cancel",
          onClick: handlePopupCancel2
        }, toDisplayString(unref(_t18)("header_8")), 1), createBaseVNode("div", _hoisted_53, [withDirectives(createBaseVNode("input", {
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => popupSearch2.value = $event),
          type: "text",
          class: "token-popup__search-input",
          placeholder: unref(_t18)("header_11")
        }, null, 8, _hoisted_54), [[vModelText, popupSearch2.value]])]), createBaseVNode("button", {
          class: "token-popup__action token-popup__action--confirm",
          onClick: handlePopupConfirm2
        }, toDisplayString(unref(_t18)("fluidity_8")), 1)]), createBaseVNode("div", _hoisted_55, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredOptions2.value, (item) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
          return openBlock(), createElementBlock("div", {
            key: ((_b = (_a = item.tokenInfoExtended) == null ? void 0 : _a.tokenInfo) == null ? void 0 : _b.name) || Math.random(),
            class: normalizeClass(["token-popup__item", {
              active: popupSelected2.value && ((_d = (_c = popupSelected2.value.tokenInfoExtended) == null ? void 0 : _c.tokenInfo) == null ? void 0 : _d.name) === ((_f = (_e = item.tokenInfoExtended) == null ? void 0 : _e.tokenInfo) == null ? void 0 : _f.name)
            }]),
            onClick: ($event) => handleTokenSelect2(item)
          }, [createBaseVNode("div", _hoisted_57, [createBaseVNode("div", _hoisted_58, [createBaseVNode("img", {
            src: Array.isArray((_h = (_g = item.tokenInfoExtended) == null ? void 0 : _g.tokenInfo) == null ? void 0 : _h.iconUrl) ? item.tokenInfoExtended.tokenInfo.iconUrl[0] : ((_j = (_i = item.tokenInfoExtended) == null ? void 0 : _i.tokenInfo) == null ? void 0 : _j.iconUrl) || "",
            class: "token-popup__avatar mr-10px",
            alt: ""
          }, null, 8, _hoisted_59), createBaseVNode("div", _hoisted_60, [createBaseVNode("span", _hoisted_61, toDisplayString(((_l = (_k = item.tokenInfoExtended) == null ? void 0 : _k.tokenInfo) == null ? void 0 : _l.name) || ""), 1)])]), createBaseVNode("div", _hoisted_62, toDisplayString(formatLP(Number(item.lpTokens || 0))) + " LP ", 1)])], 10, _hoisted_56);
        }), 128)), filteredOptions2.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_63, toDisplayString(unref(_t18)("fluidity_12")), 1)) : createCommentVNode("", true)])]),
        _: 1
      }, 8, ["show"]), unref(isMobile) ? (openBlock(), createBlock(VTabBar, {
        key: 2
      })) : createCommentVNode("", true)]);
    };
  }
};
const fluidity = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-e377c07c"]]);
export {
  fluidity as default
};
