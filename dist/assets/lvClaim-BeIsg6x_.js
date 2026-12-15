import { u as useI18n, a as useAddressCounterStore, r as ref, A as computed, o as onMounted, j as createElementBlock, s as createVNode, g as createBaseVNode, i as unref, t as toDisplayString, k as createCommentVNode, F as Fragment, q as renderList, E as ElMessage, a3 as getTemp, f as openBlock, S as createTextVNode, n as normalizeClass } from "./index-Di77-UUG.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { g as getData, p as postData } from "./request-DKB5sXEr.js";
import { p as parseRewardClaimNoncePayload, b as buildRewardClaimMessage, n as normalizeRewardClaimSignature, a as buildRewardClaimRequestPayload } from "./rewardClaimSignature-DSisCHXG.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
const _hoisted_1 = {
  class: "lv-page"
};
const _hoisted_2 = {
  class: "lv-content pt-[86px] px-[16px] pb-[24px] max-w-[800px] mx-auto"
};
const _hoisted_3 = {
  class: "lv-card"
};
const _hoisted_4 = {
  class: "lv-card__label"
};
const _hoisted_5 = {
  class: "lv-card__value"
};
const _hoisted_6 = ["disabled"];
const _hoisted_7 = {
  class: "lv-section-title"
};
const _hoisted_8 = {
  class: "lv-records__left"
};
const _hoisted_9 = {
  class: "lv-records__title"
};
const _hoisted_10 = {
  class: "lv-records__time"
};
const _hoisted_11 = {
  class: "lv-records__amount"
};
const _hoisted_12 = {
  key: 0,
  class: "lv-records__footer"
};
const _sfc_main = {
  __name: "lvClaim",
  setup(__props) {
    const {
      t
    } = useI18n();
    const useAddressCounter = useAddressCounterStore();
    const pendingDisplayAmount = ref("0");
    const claimLoading = ref(false);
    const rewardRecords = ref([]);
    const recordPageSize = ref(20);
    const recordOffset = ref(0);
    const recordHasMore = ref(true);
    const recordLoading = ref(false);
    const CLAIM_REQUEST_CONFIG = {
      skipAuth: true
    };
    const CLAIM_SUBMIT_REQUEST_CONFIG = {
      skipAuth: true,
      timeout: 9e4
    };
    const hasClaimable = computed(() => Number(pendingDisplayAmount.value) > 0);
    const formatSatoshiToDisplay = (value) => {
      const raw = Number(value ?? 0);
      if (!Number.isFinite(raw) || raw <= 0) return "0";
      const amount = raw / 1e8;
      const fixed = amount.toFixed(8);
      return fixed.replace(/\.?0+$/, "") || "0";
    };
    const normalizeTimestampToMs = (timestamp) => {
      const value = Number(timestamp || 0);
      if (!Number.isFinite(value) || value <= 0) return 0;
      if (value > 1e15) return Math.floor(value / 1e6);
      if (value > 1e12) return value;
      if (value > 1e9) return value * 1e3;
      return value;
    };
    const parseRewardTime = (value) => {
      if (!value) return getTemp(Date.now());
      const numeric = Number(value);
      if (Number.isFinite(numeric) && numeric > 0) {
        return getTemp(normalizeTimestampToMs(numeric));
      }
      const timestamp = new Date(value).getTime();
      if (Number.isFinite(timestamp) && timestamp > 0) {
        return getTemp(timestamp);
      }
      return getTemp(Date.now());
    };
    const getRewardStatusLabel = (status) => {
      if (status === "pending") return _t18("reward_status_pending");
      if (status === "failed") return _t18("reward_status_failed");
      if (status === "success") return _t18("reward_status_success");
      return status || "--";
    };
    const getWalletForSignature = async () => {
      var _a;
      let wallet = null;
      let accounts = [];
      if (window.unisat) {
        wallet = window.unisat;
        accounts = await wallet.requestAccounts() || [];
        return {
          wallet,
          account: accounts[0] || ""
        };
      }
      if (window.TokenPocketProvider) {
        wallet = window.TokenPocketProvider;
        if ((_a = wallet == null ? void 0 : wallet.bitcoin) == null ? void 0 : _a.requestAccounts) {
          accounts = await wallet.bitcoin.requestAccounts() || [];
        }
        return {
          wallet,
          account: accounts[0] || ""
        };
      }
      if (window.okxwallet) {
        wallet = window.okxwallet;
        accounts = await wallet.bitcoin.requestAccounts() || [];
        return {
          wallet,
          account: accounts[0] || ""
        };
      }
      throw new Error(_t18("bk_54", {
        t
      }));
    };
    const signClaimMessageWithWallet = async (message, expectedAddress) => {
      var _a;
      const {
        wallet,
        account
      } = await getWalletForSignature();
      if (account && expectedAddress && account.toLowerCase() !== expectedAddress.toLowerCase()) {
        throw new Error(_t18("bk_53", {
          t,
          current: account,
          expected: expectedAddress
        }));
      }
      if (wallet == null ? void 0 : wallet.signMessage) {
        return wallet.signMessage(message);
      }
      if ((_a = wallet == null ? void 0 : wallet.bitcoin) == null ? void 0 : _a.signMessage) {
        return wallet.bitcoin.signMessage(message);
      }
      throw new Error(_t18("bk_52", {
        t
      }));
    };
    const parseClaimResponse = (payload) => {
      const data = (payload == null ? void 0 : payload.data) || payload || {};
      const success = data.success;
      return {
        success: typeof success === "boolean" ? success : true,
        message: data.message ?? data.msg ?? ""
      };
    };
    const loadLvSummary = async () => {
      try {
        const address = useAddressCounter.userPrincipal;
        if (!address) {
          pendingDisplayAmount.value = "0";
          return;
        }
        const res = await getData(`/v1/rewards/claims/summary?address=${encodeURIComponent(address)}&rewardType=lv`);
        const data = (res == null ? void 0 : res.data) || res || {};
        const lvSummary = (data == null ? void 0 : data.lv) || (data == null ? void 0 : data.summary) || {};
        pendingDisplayAmount.value = formatSatoshiToDisplay(lvSummary.pendingAmount);
      } catch (error) {
        pendingDisplayAmount.value = "0";
        ElMessage.warning(_t18("bk_42", {
          t
        }));
      }
    };
    const loadLvRewardRecords = async (isLoadMore = false) => {
      try {
        if (recordLoading.value) return;
        recordLoading.value = true;
        if (!isLoadMore) {
          recordOffset.value = 0;
          recordHasMore.value = true;
        }
        const address = useAddressCounter.userPrincipal;
        if (!address) {
          rewardRecords.value = [];
          recordHasMore.value = false;
          return;
        }
        const page = Math.floor(recordOffset.value / recordPageSize.value) + 1;
        const params = new URLSearchParams({
          address,
          rewardType: "lv",
          page: String(page),
          pageSize: String(recordPageSize.value)
        });
        const res = await getData(`/v1/rewards/user?${params.toString()}`);
        const data = (res == null ? void 0 : res.data) || res || {};
        const records = data.records || [];
        const total = Number(data.total ?? 0);
        const mapped = records.map((item) => ({
          status: item.status || "success",
          time: parseRewardTime(item.createdAt || item.updatedAt || item.createTime || item.time),
          amount: formatSatoshiToDisplay(item.amount)
        }));
        if (isLoadMore) {
          rewardRecords.value = [...rewardRecords.value, ...mapped];
        } else {
          rewardRecords.value = mapped;
        }
        recordOffset.value += mapped.length;
        recordHasMore.value = total > 0 ? recordOffset.value < total : mapped.length >= recordPageSize.value;
      } catch (error) {
        rewardRecords.value = [];
        recordHasMore.value = false;
      } finally {
        recordLoading.value = false;
      }
    };
    const onClaimLvReward = async () => {
      if (!hasClaimable.value || claimLoading.value) return;
      try {
        const address = useAddressCounter.userBTCAddress;
        if (!address) {
          ElMessage.warning(_t18("bk_47", {
            t
          }));
          return;
        }
        claimLoading.value = true;
        const nonceRes = await postData("/v1/rewards/claims/nonce", {
          address
        }, CLAIM_REQUEST_CONFIG);
        const noncePayload = parseRewardClaimNoncePayload(nonceRes);
        const nonce = noncePayload.nonce;
        if (!nonce) {
          throw new Error(_t18("bk_48", {
            t
          }));
        }
        const signMessage = noncePayload.message || buildRewardClaimMessage(nonce);
        const walletSignature = await signClaimMessageWithWallet(signMessage, address);
        const signature = normalizeRewardClaimSignature(walletSignature);
        if (!signature) {
          throw new Error(_t18("bk_49", {
            t
          }));
        }
        const claimReq = buildRewardClaimRequestPayload({
          address,
          signature,
          rewardType: "lv",
          icpAddress: useAddressCounter.userPrincipal
        });
        const claimRes = await postData("/v1/rewards/claims", claimReq, CLAIM_SUBMIT_REQUEST_CONFIG);
        const claimResult = parseClaimResponse(claimRes);
        if (!claimResult.success) {
          throw new Error(claimResult.message || _t18("bk_40", {
            t
          }));
        }
        ElMessage.success(_t18("bk_50", {
          t
        }));
        await loadLvSummary();
        await loadLvRewardRecords(false);
      } catch (error) {
        ElMessage.warning((error == null ? void 0 : error.message) || _t18("bk_40", {
          t
        }));
      } finally {
        claimLoading.value = false;
      }
    };
    const onRecordScroll = (event) => {
      const el = event.target;
      if (!el || recordLoading.value || !recordHasMore.value) return;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      if (nearBottom) {
        loadLvRewardRecords(true);
      }
    };
    onMounted(() => {
      loadLvSummary();
      loadLvRewardRecords(false);
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(VNavBack, {
        title: `${unref(_t18)("my_33")} LV`
      }, null, 8, ["title"]), createBaseVNode("main", _hoisted_2, [createBaseVNode("section", _hoisted_3, [createBaseVNode("div", _hoisted_4, toDisplayString(unref(_t18)("bk_63")), 1), createBaseVNode("div", _hoisted_5, toDisplayString(pendingDisplayAmount.value), 1), createBaseVNode("button", {
        class: "lv-card__btn",
        disabled: claimLoading.value || !hasClaimable.value,
        onClick: onClaimLvReward
      }, toDisplayString(claimLoading.value ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_6)]), createBaseVNode("h3", _hoisted_7, toDisplayString(unref(_t18)("bk_27")), 1), createBaseVNode("div", {
        class: "lv-records",
        onScrollPassive: onRecordScroll
      }, [(openBlock(true), createElementBlock(Fragment, null, renderList(rewardRecords.value, (item, index) => {
        return openBlock(), createElementBlock("div", {
          key: `${item.time}-${index}`,
          class: "lv-records__item"
        }, [createBaseVNode("div", _hoisted_8, [createBaseVNode("p", _hoisted_9, [_cache[0] || (_cache[0] = createTextVNode(" LV ")), createBaseVNode("span", {
          class: normalizeClass(["lv-records__status", `is-${item.status}`])
        }, toDisplayString(getRewardStatusLabel(item.status)), 3)]), createBaseVNode("p", _hoisted_10, toDisplayString(item.time), 1)]), createBaseVNode("div", _hoisted_11, "+ " + toDisplayString(item.amount), 1)]);
      }), 128)), recordLoading.value || !recordHasMore.value ? (openBlock(), createElementBlock("p", _hoisted_12, toDisplayString(recordLoading.value ? unref(_t18)("trade_loading") : unref(_t18)("trade_no_more")), 1)) : createCommentVNode("", true)], 32)])]);
    };
  }
};
const lvClaim = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f9d07925"]]);
export {
  lvClaim as default
};
