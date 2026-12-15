import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { V as VMenu } from "./index-eiZ8XkQw.js";
import { V as VTabBar } from "./index-B5Cs5CP1.js";
import { V as VNavBar } from "./index-BuiK0ZUO.js";
import { a as useAddressCounterStore, u as useI18n, r as ref, o as onMounted, j as createElementBlock, c as createBlock, g as createBaseVNode, k as createCommentVNode, i as unref, n as normalizeClass, t as toDisplayString, F as Fragment, p as useRouter, q as renderList, m as createStaticVNode, P as Principal, E as ElMessage, f as openBlock } from "./index-Di77-UUG.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./logo-icon-DmECx1OY.js";
/* empty css                                                               */
import "./request-DKB5sXEr.js";
const _imports_0 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAAe9JREFUSEvtlbFL1VEUxz9faHBo6D9o1SGoXUlRaEkIXIUcDIJyqiFp0KDBIWgxIiwIQhptcJEIGtwKKihwCFRocHBwcHAQvv1O3CdXe7/3e7/new7R3X6/e8/53HPO95wrznjpjHn8W0DbV4FtSVuNTPYkQtsXgZfAGHBF0teeAW1PAK+B8wkyJGm9J0DbD4HHJ4Q4L+lR14G25wqn801UvwdclrQde12pYQtYg/8RGJe0f2qg7TvAYpPIQplRy2VJP7uSUtvXgNWibucyYKTwAfBK0uHJi/wVoe1RYEfSj1ZTKEn/e6bGOP4OuCVpt8z2GND2PWCh6J91SSNlRrb7gC9AfzpzANyX9KxqVP4BJgfPganMYFLScjMHtt8Ak2lvH7gh6UMV7EilCfg2DDOjX8BAKCt3ZPtmEkP83gFGJG20AzvWFraj8E+Bu5nxgqTZxneqWziPlNaGNe1D20vAdFabSyHrdKH3wHBRr4h6UNK3diMrbYvkeAW4ng6tShpPgnpSSD4EEjVbqwsrnTS2Y/B+ylQYaQ5YpPK2pBedwEqBSbkh+ZB+QBprUdJMp7CWwATNB/JnIJ6aSGnHq+UstX0B2ExRRoscvdydEiuHt+1olY3T1C2/XDvA/jqNXRV5JbDKQd39/8C6Gas8/xtVzpwdBsRsIwAAAABJRU5ErkJggg==";
const _imports_1 = "" + new URL("Frame21472235-B3I7fuhr.png", import.meta.url).href;
const _imports_2 = "" + new URL("Frame2147223553-CfV5WlVn.png", import.meta.url).href;
const _hoisted_1 = {
  class: "h-[100vh] overflow-hidden bg-#FFF flex flex-col"
};
const _hoisted_2 = {
  class: "w-[92%] md:w-[75%] md:max-w-[1200px] mt-[8px] md:mt-[20px] mx-auto pb-[16px] md:pb-0 flex-grow flex flex-col"
};
const _hoisted_3 = {
  class: "flex rounded-[12px] bg-[#F8FAFC] py-[4px] px-[4px] tab"
};
const _hoisted_4 = {
  class: "mt-[10px] md:mt-[12px] flex-grow flex flex-col"
};
const _hoisted_5 = {
  class: "flex items-center mb-4px"
};
const _hoisted_6 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_7 = {
  class: "flex items-center mb-4px"
};
const _hoisted_8 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_9 = {
  class: "flex items-center mb-4px"
};
const _hoisted_10 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_11 = {
  class: "flex items-center mb-4px"
};
const _hoisted_12 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_13 = {
  class: "flex items-center mb-4px"
};
const _hoisted_14 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_15 = {
  class: "flex items-center mb-4px"
};
const _hoisted_16 = {
  class: "ml-[6px] text-sm"
};
const _hoisted_17 = {
  class: "text-sm md:text-sm"
};
const _hoisted_18 = {
  class: "text-sm md:text-sm"
};
const _hoisted_19 = {
  key: 1,
  class: "mt-[12px] md:mt-[16px]"
};
const _hoisted_20 = {
  class: "flex justify-between"
};
const _hoisted_21 = {
  class: "text-xs c-#597EF7"
};
const _hoisted_22 = {
  class: "text-10px c-#9CA4AB mt-5px"
};
const _hoisted_23 = {
  class: "text-10px c-#9CA4AB mt-5px"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = {
  key: 1,
  class: "empty-record-card"
};
const _hoisted_26 = {
  class: "empty-record-title"
};
const _hoisted_27 = {
  class: "empty-record-desc"
};
const _hoisted_28 = {
  class: "flex justify-between"
};
const _hoisted_29 = {
  class: "text-xs c-#597EF7"
};
const _hoisted_30 = {
  class: "text-10px c-#9CA4AB mt-5px"
};
const _sfc_main = {
  __name: "coinIssuance",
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
    const {
      isMobile
    } = useScreen();
    const TokenList = ref([]);
    const FairLaunch = ref([]);
    const curIdx = ref(0);
    const TokenCount = ref(0);
    const MarketCap = ref(0);
    const getDetails = async (item) => {
      if (item.tokenInfo.canisterId instanceof Principal) ;
      else {
        item.tokenInfo.canisterId = Principal.fromUint8Array(item.tokenInfo.canisterId._arr);
      }
      const canisterIdText = item.tokenInfo.canisterId.toText();
      if (item.fundingPercent == 100) {
        router.push({
          path: "/launchComplete",
          // 路由地址
          query: {
            id: canisterIdText,
            icrc1_total: item.icrc1_total
          }
          // 查询参数
        });
      } else {
        router.push({
          path: "/launching",
          // 路由地址
          query: {
            id: canisterIdText,
            icrc1_total: item.icrc1_total
          }
          // 查询参数
        });
      }
    };
    const getLsit = async () => {
      let ModelContractActor = await ModelContract();
      const principal = Principal.fromText(useAddressCounter.userPrincipal);
      let userLsit = await ModelContractActor.getUserCreatedTokenList({
        user: principal
      });
      let getTotalTokenCount = await ModelContractActor.getTotalTokenCount();
      let getTotalMarketCap = await ModelContractActor.getTotalMarketCap();
      TokenCount.value = getTotalTokenCount;
      MarketCap.value = satoshiToBTC(Number(getTotalMarketCap));
      if (userLsit) {
        TokenList.value = filterByMaxSupply(userLsit, true);
        FairLaunch.value = filterByMaxSupply(userLsit, false);
        for (let index = 0; index < FairLaunch.value.length; index++) {
          const canisterIdText = FairLaunch.value[index].tokenInfo.canisterId.toText();
          let TokenData = await TokenIDR(canisterIdText);
          let icrc1_total = await TokenData.icrc1_total_supply();
          FairLaunch.value[index].icrc1_total = satoshiToBTC(Number(icrc1_total));
        }
      } else {
        ElMessage({
          message: userLsit.err,
          type: "warning"
        });
      }
    };
    const filterByMaxSupply = (data, isEqual) => {
      return data.filter((item) => {
        var _a, _b;
        const collateral = Number((_a = item.tokenInfo) == null ? void 0 : _a.collateral);
        const tokenState = (_b = item.tokenInfo) == null ? void 0 : _b.tokenState;
        const firstKey = tokenState && typeof tokenState === "object" ? Object.keys(tokenState)[0] : null;
        return isEqual ? firstKey === "Trading" && collateral === 0 : firstKey !== "Trading" || collateral !== 0;
      });
    };
    onMounted(() => {
      getLsit();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [unref(isMobile) ? (openBlock(), createBlock(VNavBar, {
        key: 0
      })) : (openBlock(), createBlock(VMenu, {
        key: 1
      })), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", {
        class: normalizeClass(["h-[32px] md:h-[40px] lh-[32px] md:lh-[40px] flex-1 text-[14px] md:text-16px c-#8E9BAE text-center cursor-pointer rounded-[12px]", {
          "btn-bgcs": curIdx.value === 0
        }]),
        onClick: _cache[0] || (_cache[0] = ($event) => curIdx.value = 0)
      }, toDisplayString(unref(_t18)("coinIssuance_1")), 3), createBaseVNode("div", {
        class: normalizeClass(["h-[32px] md:h-[40px] lh-[32px] md:lh-[40px] flex-1 text-[14px] md:text-16px c-#8E9BAE text-center cursor-pointer rounded-[12px]", {
          "btn-bgcs": curIdx.value === 1
        }]),
        onClick: _cache[1] || (_cache[1] = ($event) => curIdx.value = 1)
      }, toDisplayString(unref(_t18)("my_18")), 3)]), curIdx.value === 0 ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", {
        class: normalizeClass([unref(isMobile) ? "flex-grow px-[20px] py-[20px]" : "h-[233px] px-[28px] py-[28px]", "c-white flex flex-col", unref(isMobile) ? "card-bg9" : "card-bg5"])
      }, [createBaseVNode("span", {
        class: normalizeClass(unref(isMobile) ? "text-[20px]" : "text-24px")
      }, toDisplayString(unref(_t18)("coinIssuance_3")), 3), createBaseVNode("div", {
        class: normalizeClass(unref(isMobile) ? "mt-[12px]" : "mt-15px")
      }, [createBaseVNode("div", _hoisted_5, [_cache[4] || (_cache[4] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_6, toDisplayString(unref(_t18)("coinIssuance_4")), 1)]), createBaseVNode("div", _hoisted_7, [_cache[5] || (_cache[5] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_8, toDisplayString(unref(_t18)("coinIssuance_5")), 1)]), createBaseVNode("div", _hoisted_9, [_cache[6] || (_cache[6] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_10, toDisplayString(unref(_t18)("coinIssuance_6")), 1)])], 2), createBaseVNode("div", {
        class: "h-[36px] md:h-[40px] px-[12px] lh-[36px] md:lh-[40px] rounded-[40px] bg-[#5491F7] c-white text-sm md:text-sm w-fit cursor-pointer mt-8px md:mt-8px",
        onClick: _cache[2] || (_cache[2] = ($event) => unref(router).push("/createCoin"))
      }, toDisplayString(unref(_t18)("coinIssuance_7")), 1)], 2), createBaseVNode("div", {
        class: normalizeClass([unref(isMobile) ? "flex-grow px-[20px] py-[20px] mt-[12px] md:mt-[10px]" : "h-[233px] px-[28px] py-[28px] mt-[16px]", "c-white flex flex-col", unref(isMobile) ? "card-bg10" : "card-bg6"])
      }, [createBaseVNode("span", {
        class: normalizeClass(unref(isMobile) ? "text-[20px]" : "text-24px")
      }, toDisplayString(unref(_t18)("coinIssuance_8")), 3), createBaseVNode("div", {
        class: normalizeClass(unref(isMobile) ? "mt-[12px]" : "mt-15px")
      }, [createBaseVNode("div", _hoisted_11, [_cache[7] || (_cache[7] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_12, toDisplayString(unref(_t18)("coinIssuance_9")), 1)]), createBaseVNode("div", _hoisted_13, [_cache[8] || (_cache[8] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_14, toDisplayString(unref(_t18)("coinIssuance_10")), 1)]), createBaseVNode("div", _hoisted_15, [_cache[9] || (_cache[9] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "w-[14px] h-[14px]"
      }, null, -1)), createBaseVNode("span", _hoisted_16, toDisplayString(unref(_t18)("coinIssuance_11")), 1)])], 2), createBaseVNode("div", {
        class: "h-[36px] md:h-[40px] px-[12px] lh-[36px] md:lh-[40px] rounded-[40px] bg-[#5491F7] c-white text-sm md:text-sm w-fit cursor-pointer mt-8px md:mt-8px",
        onClick: _cache[3] || (_cache[3] = ($event) => unref(router).push("/createLaunch"))
      }, toDisplayString(unref(_t18)("coinIssuance_12")), 1)], 2)]), createBaseVNode("div", {
        class: normalizeClass([unref(isMobile) ? "mt-[12px] flex-grow" : "mt-[16px]", "flex items-center"])
      }, [createBaseVNode("div", {
        class: normalizeClass([unref(isMobile) ? "h-[80px]" : "h-[84px]", "flex-1 flex flex-col items-center justify-center rounded-[24px] card-bg3"])
      }, [createBaseVNode("span", {
        class: normalizeClass([unref(isMobile) ? "text-[18px]" : "text-[22px]", "fw-bold"])
      }, toDisplayString(TokenCount.value || 0), 3), createBaseVNode("span", _hoisted_17, toDisplayString(unref(_t18)("coinIssuance_13")), 1)], 2), createBaseVNode("div", {
        class: normalizeClass([unref(isMobile) ? "h-[80px] ml-[10px]" : "h-[84px] ml-[15px]", "flex-1 flex flex-col items-center justify-center rounded-[24px] card-bg2"])
      }, [createBaseVNode("span", {
        class: normalizeClass([unref(isMobile) ? "text-[18px]" : "text-[22px]", "fw-bold"])
      }, toDisplayString(MarketCap.value), 3), createBaseVNode("span", _hoisted_18, toDisplayString(unref(_t18)("coinIssuance_14")) + " BTC", 1)], 2)], 2)], 64)) : createCommentVNode("", true), curIdx.value === 1 ? (openBlock(), createElementBlock("div", _hoisted_19, [FairLaunch.value.length > 0 ? (openBlock(true), createElementBlock(Fragment, {
        key: 0
      }, renderList(FairLaunch.value, (item, index) => {
        return openBlock(), createElementBlock("div", {
          key: index,
          class: normalizeClass([unref(isMobile) ? "h-[180px] p-[12px]" : "h-[216px] p-[16px]", "rounded-[12px] bg-[#FFFFFF] shadow-[0px_4px_20px_-6px_rgba(0,0,0,0.06),_0px_0px_0px_1px_rgba(0,0,0,0.03)]"])
        }, [createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[150px]" : "h-[186px]", "c-#111827 flex flex-col justify-between"])
        }, [createBaseVNode("div", _hoisted_20, [createBaseVNode("span", {
          class: normalizeClass([unref(isMobile) ? "text-base" : "text-lg", "fw-600"])
        }, toDisplayString(item.tokenInfo.name), 3), createBaseVNode("span", _hoisted_21, toDisplayString(unref(_t18)("coinIssuance_8")), 1)]), createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "gap-x-[10px]" : "gap-x-[20px]", "flex"])
        }, [createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[60px]" : "h-[80px]", "bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#284DDF]"])
        }, [createBaseVNode("img", {
          src: _imports_1,
          class: normalizeClass(unref(isMobile) ? "w-[36px] h-[36px] ml-6px" : "w-[48px] h-[48px] ml-8px"),
          alt: ""
        }, null, 2), createBaseVNode("div", {
          class: normalizeClass(["flex flex-col justify-center items-center", unref(isMobile) ? "ml-6px" : "ml-8px"])
        }, [createBaseVNode("span", {
          class: normalizeClass([unref(isMobile) ? "text-[12px]" : "text-[14px]", "text-#111111 fw-600"])
        }, toDisplayString(unref(getSixDecimalPlaces)(item.fundingPercent)) + "%", 3), createBaseVNode("span", _hoisted_22, toDisplayString(unref(_t18)("coinIssuance_15")), 1)], 2)], 2), createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[60px]" : "h-[80px]", "bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#284DDF]"])
        }, [createBaseVNode("img", {
          src: _imports_2,
          class: normalizeClass(unref(isMobile) ? "w-[36px] h-[36px] ml-6px" : "w-[48px] h-[48px] ml-8px"),
          alt: ""
        }, null, 2), createBaseVNode("div", {
          class: normalizeClass(["flex flex-col justify-center items-center", unref(isMobile) ? "ml-6px" : "ml-8px"])
        }, [createBaseVNode("span", {
          class: normalizeClass([unref(isMobile) ? "text-[12px]" : "text-[14px]", "text-#111111 fw-600"])
        }, toDisplayString(unref(getSixDecimalPlaces)(Number(item.icrc1_total))), 3), createBaseVNode("span", _hoisted_23, toDisplayString(unref(_t18)("coinIssuance_16")), 1)], 2)], 2)], 2), createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[40px] mt-[12px]" : "h-[48px] mt-[20px]", "text-center lh-[40px] md:lh-[48px] btn-bg rounded-[24px] btn-bg cursor-pointer text-#FFFFFF fw-600"]),
          onClick: ($event) => getDetails(item)
        }, toDisplayString(unref(_t18)("coinIssuance_17")), 11, _hoisted_24)], 2)], 2);
      }), 128)) : (openBlock(), createElementBlock("div", _hoisted_25, [_cache[10] || (_cache[10] = createStaticVNode('<div class="empty-record-icon" data-v-2d28923e><svg width="48" height="48" viewBox="0 0 48 48" fill="none" data-v-2d28923e><path d="M34 18V10a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v24a2 2 0 0 0 2 2h6" stroke="#A0AEC0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" data-v-2d28923e></path><path d="M18 30h20M18 22h20M18 14h8" stroke="#C7D2FE" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" data-v-2d28923e></path><rect x="24" y="24" width="18" height="18" rx="4" stroke="#4F46E5" stroke-width="2.5" data-v-2d28923e></rect><path d="M30 33h6" stroke="#4F46E5" stroke-width="2.5" stroke-linecap="round" data-v-2d28923e></path></svg></div>', 1)), createBaseVNode("p", _hoisted_26, toDisplayString(unref(_t18)("coinIssuance_67")), 1), createBaseVNode("p", _hoisted_27, toDisplayString(unref(_t18)("fluidity_12")), 1)])), (openBlock(true), createElementBlock(Fragment, null, renderList(TokenList.value, (vtem, indexa) => {
        return openBlock(), createElementBlock("div", {
          key: indexa,
          class: normalizeClass([unref(isMobile) ? "h-[160px] mt-[10px] p-[12px]" : "h-[216px] mt-[16px] p-[16px]", "rounded-[12px] bg-[#FFFFFF] shadow-[0px_4px_20px_-6px_rgba(0,0,0,0.06),_0px_0px_0px_1px_rgba(0,0,0,0.03)]"])
        }, [createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[130px]" : "h-[166px]", "c-#111827 flex flex-col justify-between"])
        }, [createBaseVNode("div", _hoisted_28, [createBaseVNode("span", {
          class: normalizeClass([unref(isMobile) ? "text-lg" : "text-24px", "fw-600"])
        }, toDisplayString(vtem.tokenInfo.name), 3), createBaseVNode("span", _hoisted_29, toDisplayString(unref(_t18)("coinIssuance_18")), 1)]), createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "gap-x-[10px]" : "gap-x-[20px]", "flex"])
        }, [createBaseVNode("div", {
          class: normalizeClass([unref(isMobile) ? "h-[60px] pl-6px" : "h-[80px] pl-8px", "bg-[#F6F8FE] flex-1 rounded-[16px] flex items-center c-[#B633DE]"])
        }, [createBaseVNode("img", {
          src: _imports_1,
          class: normalizeClass(unref(isMobile) ? "w-[36px] h-[36px]" : "w-[48px] h-[48px]"),
          alt: ""
        }, null, 2), createBaseVNode("div", {
          class: normalizeClass(["flex flex-col justify-center items-center", unref(isMobile) ? "ml-6px" : "ml-8px"])
        }, [createBaseVNode("span", {
          class: normalizeClass([unref(isMobile) ? "text-[12px]" : "text-[14px]", "text-#111111 fw-600"])
        }, toDisplayString(unref(satoshiToBTC)(Number(vtem.tokenInfo.max_supply))), 3), createBaseVNode("span", _hoisted_30, toDisplayString(unref(_t18)("coinIssuance_19")), 1)], 2)], 2)], 2)], 2)], 2);
      }), 128))])) : createCommentVNode("", true)]), unref(isMobile) ? (openBlock(), createBlock(VTabBar, {
        key: 2
      })) : createCommentVNode("", true)]);
    };
  }
};
const coinIssuance = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2d28923e"]]);
export {
  coinIssuance as default
};
