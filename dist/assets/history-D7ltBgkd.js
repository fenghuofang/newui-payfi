import { a as useAddressCounterStore, r as ref, A as computed, w as watch, o as onMounted, j as createElementBlock, s as createVNode, g as createBaseVNode, i as unref, n as normalizeClass, t as toDisplayString, F as Fragment, q as renderList, a3 as getTemp, Q as useRoute, f as openBlock, k as createCommentVNode } from "./index-Di77-UUG.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { b as bkbtcApi } from "./bkbtcApi-C7lX_Xrw.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
import "./request-DKB5sXEr.js";
const _hoisted_1 = {
  class: "history-page min-h-[100vh] bg-white"
};
const _hoisted_2 = {
  class: "history-content pt-[56px] px-[16px] pb-[24px] max-w-[800px] mx-auto"
};
const _hoisted_3 = {
  class: "flex rounded-[16px] bg-[#F8FAFC] p-[4px] w-full max-w-[400px] mx-auto mt-[16px]"
};
const _hoisted_4 = {
  class: "mt-[24px]"
};
const _hoisted_5 = {
  key: 0,
  class: "flex flex-col items-center justify-center py-[60px]"
};
const _hoisted_6 = {
  class: "text-14px c-#8B8B8B"
};
const _hoisted_7 = {
  class: "flex items-center flex-1 min-w-0"
};
const _hoisted_8 = {
  class: "ml-[12px] min-w-0 flex-1"
};
const _hoisted_9 = {
  class: "text-14px font-bold c-#111827 font-medium"
};
const _hoisted_10 = {
  class: "text-12px c-#8B8B8B mt-[4px]"
};
const _hoisted_11 = ["title"];
const _hoisted_12 = {
  class: "flex flex-col items-end flex-shrink-0 ml-[12px]"
};
const _hoisted_13 = {
  class: "text-14px font-bold c-#111827"
};
const _hoisted_14 = {
  key: 0,
  class: "text-12px c-#8B8B8B mt-[2px]"
};
const ICP_TOKEN_ID = "mxzaz-hqaaa-aaaar-qaada-cai";
const PAGE_SIZE = 20;
const _sfc_main = {
  __name: "history",
  setup(__props) {
    const route = useRoute();
    const useAddressCounter = useAddressCounterStore();
    const activeTab = ref("recharge");
    const listRef = ref(null);
    const {
      BTCCharge,
      satoshiToBTC,
      btcToSatoshi,
      ModelContract,
      getSixDecimalPlaces,
      TokenIDR,
      formatStringWithPlaceholder,
      getCkBTCBalance
    } = useWeb3();
    const rechargeList = ref([]);
    const rechargeOffset = ref(0);
    const rechargeTotal = ref(0);
    const rechargeLoading = ref(false);
    const withdrawalList = ref([]);
    const withdrawalOffset = ref(0);
    const withdrawalTotal = ref(0);
    const withdrawalLoading = ref(false);
    const hasMoreRecharge = computed(() => rechargeList.value.length < rechargeTotal.value);
    const hasMoreWithdrawal = computed(() => withdrawalList.value.length < withdrawalTotal.value);
    const filteredTransactions = computed(() => {
      if (activeTab.value === "recharge") {
        return rechargeList.value;
      }
      return withdrawalList.value;
    });
    const resetListScroll = () => {
      if (listRef.value) {
        listRef.value.scrollTop = 0;
      }
    };
    const formatTxTime = (timestamp) => {
      if (!timestamp) return "-";
      const date = new Date(timestamp);
      if (Number.isNaN(date.getTime())) return "-";
      return getTemp(date.getTime());
    };
    const formatSatoshiToBTC = (value) => {
      const num = Number(value || 0);
      if (!Number.isFinite(num)) return "0";
      const btc = num / 1e8;
      return btc.toFixed(8).replace(/\.?0+$/, "");
    };
    const normalizeTransactionRecord = (item) => ({
      ...item,
      amount: formatSatoshiToBTC(item == null ? void 0 : item.amount),
      fee: formatSatoshiToBTC(item == null ? void 0 : item.fee),
      tx_time: formatTxTime((item == null ? void 0 : item.txTimestamp) || (item == null ? void 0 : item.createdAt))
    });
    const fetchICPTransactionHistory = async (kind, reset = false) => {
      const isRecharge = kind === "mint";
      const targetList = isRecharge ? rechargeList : withdrawalList;
      const targetOffset = isRecharge ? rechargeOffset : withdrawalOffset;
      const targetTotal = isRecharge ? rechargeTotal : withdrawalTotal;
      const targetLoading = isRecharge ? rechargeLoading : withdrawalLoading;
      try {
        const addr = useAddressCounter.userPrincipal;
        if (!addr) {
          targetList.value = [];
          targetOffset.value = 0;
          targetTotal.value = 0;
          return;
        }
        if (targetLoading.value) return;
        targetLoading.value = true;
        if (reset) {
          targetList.value = [];
          targetOffset.value = 0;
          targetTotal.value = 0;
        }
        const params = {
          tokenId: ICP_TOKEN_ID,
          kind,
          addr,
          limit: PAGE_SIZE,
          offset: targetOffset.value
        };
        const res = await bkbtcApi.getICPTransactionRecords(params);
        const data = (res == null ? void 0 : res.data) || res || {};
        const list = Array.isArray(data.items) ? data.items : [];
        const normalizedList = list.map(normalizeTransactionRecord);
        targetList.value = [...targetList.value, ...normalizedList];
        targetOffset.value = Number(data.offset ?? targetOffset.value) + list.length;
        targetTotal.value = Number(data.total ?? targetList.value.length);
      } catch (e) {
        if (reset) {
          targetList.value = [];
          targetOffset.value = 0;
          targetTotal.value = 0;
        }
      } finally {
        targetLoading.value = false;
      }
    };
    const fetchRechargeHistory = (reset = false) => fetchICPTransactionHistory("mint", reset);
    const fetchWithdrawalHistory = (reset = false) => fetchICPTransactionHistory("burn", reset);
    const formatFee = (tx) => {
      return tx.fee == null ? "0" : tx.fee;
    };
    const getStatusText = (tx) => {
      const status = String(tx.status || "").toLowerCase();
      if (!status) return _t18("my_70");
      if (status === "pending") return "Pending";
      if (status === "processing") return "Confirming";
      if (status === "completed") return "Credited";
      if (status === "rejected") return "Rejected";
      if (tx.status) return tx.status;
      return _t18("my_70");
    };
    const getStatusClass = (tx) => {
      const status = (tx.status || "").toLowerCase();
      if (status.includes("pending") || status.includes("processing") || status.includes("confirming")) return "c-[#FF9500]";
      if (status.includes("rejected")) return "c-[#ef4444]";
      return "c-#22c55e";
    };
    const getDisplayAddress = (tx) => {
      if (!tx) return "-";
      const isReceive = activeTab.value === "recharge" || tx.kind === "mint";
      const address = isReceive ? tx.from || tx.fromSub : tx.to || tx.toSub;
      return address || "-";
    };
    const handleScroll = (e) => {
      const el = e.target;
      if (!el) return;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 20;
      if (!nearBottom) return;
      if (activeTab.value === "recharge") {
        if (!hasMoreRecharge.value || rechargeLoading.value) return;
        fetchRechargeHistory();
        return;
      }
      if (activeTab.value === "withdrawal") {
        if (!hasMoreWithdrawal.value || withdrawalLoading.value) return;
        fetchWithdrawalHistory();
      }
    };
    watch(() => route.query.tab, (tab) => {
      if (tab === "recharge" || tab === "withdrawal") {
        activeTab.value = tab;
      }
    }, {
      immediate: true
    });
    watch(activeTab, (tab) => {
      resetListScroll();
      if (tab === "recharge") {
        fetchRechargeHistory(true);
        return;
      }
      if (tab === "withdrawal") {
        fetchWithdrawalHistory(true);
      }
    }, {
      immediate: true
    });
    onMounted(() => {
      resetListScroll();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(VNavBack, {
        title: unref(_t18)("my_69")
      }, null, 8, ["title"]), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", {
        class: normalizeClass(["h-[44px] flex-1 text-center cursor-pointer rounded-[12px] flex items-center justify-center text-14px transition-all", activeTab.value === "recharge" ? "bg-white text-#121212 font-bold shadow-sm" : "text-#8E9BAE"]),
        onClick: _cache[0] || (_cache[0] = ($event) => activeTab.value = "recharge")
      }, toDisplayString(unref(_t18)("my_2")), 3), createBaseVNode("div", {
        class: normalizeClass(["h-[44px] flex-1 text-center cursor-pointer rounded-[12px] flex items-center justify-center text-14px transition-all", activeTab.value === "withdrawal" ? "bg-white text-#121212 font-bold shadow-sm" : "text-#8E9BAE"]),
        onClick: _cache[1] || (_cache[1] = ($event) => activeTab.value = "withdrawal")
      }, toDisplayString(unref(_t18)("my_3")), 3)]), createBaseVNode("div", _hoisted_4, [filteredTransactions.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_5, [createBaseVNode("span", _hoisted_6, toDisplayString(unref(_t18)("my_56")), 1)])) : (openBlock(), createElementBlock("div", {
        key: 1,
        class: "transaction-list",
        ref_key: "listRef",
        ref: listRef,
        onScrollPassive: handleScroll
      }, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredTransactions.value, (tx, index) => {
        return openBlock(), createElementBlock("div", {
          key: tx.id || index,
          class: "transaction-item flex items-center py-[16px] border-b border-[#F0F0F0]"
        }, [createBaseVNode("div", _hoisted_7, [_cache[2] || (_cache[2] = createBaseVNode("div", {
          class: "flex items-center justify-center w-[40px] h-[40px] rounded-[50%] bg-[#FF9500] flex-shrink-0"
        }, [createBaseVNode("span", {
          class: "text-white font-bold text-16px"
        }, "B")], -1)), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, toDisplayString(activeTab.value === "recharge" ? "BTC " + unref(_t18)("my_2") : "BTC " + unref(_t18)("my_3")), 1), createBaseVNode("div", _hoisted_10, toDisplayString(tx.tx_time || "-"), 1), createBaseVNode("div", {
          class: "text-12px c-#8B8B8B mt-[2px] truncate",
          title: getDisplayAddress(tx)
        }, toDisplayString(getDisplayAddress(tx)), 9, _hoisted_11)])]), createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, toDisplayString(activeTab.value === "recharge" ? "+" : "-") + toDisplayString(_ctx.FROMATNUMBER(tx.amount)) + " BTC", 1), createBaseVNode("div", {
          class: normalizeClass(["text-12px mt-[4px]", getStatusClass(tx)])
        }, toDisplayString(getStatusText(tx)), 3), activeTab.value === "withdrawal" ? (openBlock(), createElementBlock("div", _hoisted_14, toDisplayString(unref(_t18)("my_15")) + " " + toDisplayString(formatFee(tx)) + " BTC ", 1)) : createCommentVNode("", true)])]);
      }), 128))], 544))])])]);
    };
  }
};
const history = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-01b28912"]]);
export {
  history as default
};
