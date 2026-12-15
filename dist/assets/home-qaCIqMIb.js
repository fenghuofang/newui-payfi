import { u as useScreen } from "./useScreen-DIp55wMM.js";
import { u as useI18n, j as createElementBlock, f as openBlock, g as createBaseVNode, m as createStaticVNode, t as toDisplayString, i as unref, n as normalizeClass, p as useRouter, F as Fragment, q as renderList, r as ref, e as resolveComponent, h as withDirectives, s as createVNode, d as withCtx, c as createBlock, x as minus_default, y as plus_default, z as vShow, a as useAddressCounterStore, A as computed, w as watch, B as useSettingStore, o as onMounted, C as ElLoading, k as createCommentVNode, T as TransitionGroup, D as normalizeStyle, _ as _sfc_main$7, G as Transition, H as ElMessageBox, I as nextTick } from "./index-Di77-UUG.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { u as useLoadingOverlay, _ as _imports_0$6 } from "./logo-icon-DmECx1OY.js";
import "./request-DKB5sXEr.js";
const _imports_0$5 = "data:image/png;base64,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";
const _imports_1$1 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='343'%20height='224'%20viewBox='0%200%20343%20224'%20preserveAspectRatio='xMidYMid%20slice'%20fill='none'%3e%3ctitle%3e首屏轨道光点%3c/title%3e%3cdefs%3e%3cradialGradient%20id='v2-ho-glow'%20cx='172'%20cy='112'%20r='156'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%234e77ff'%20stop-opacity='0.22'/%3e%3cstop%20offset='55%25'%20stop-color='%235ecbff'%20stop-opacity='0.1'/%3e%3cstop%20offset='100%25'%20stop-color='%23f2f6ff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3clinearGradient%20id='v2-ho-ring'%20x1='20'%20y1='30'%20x2='320'%20y2='190'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%233659df'%20stop-opacity='0.45'/%3e%3cstop%20offset='50%25'%20stop-color='%235cc8ff'%20stop-opacity='0.6'/%3e%3cstop%20offset='100%25'%20stop-color='%233659df'%20stop-opacity='0.15'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='343'%20height='224'%20fill='url(%23v2-ho-glow)'/%3e%3cellipse%20cx='172'%20cy='114'%20rx='154'%20ry='54'%20transform='rotate(-10%20172%20114)'%20stroke='url(%23v2-ho-ring)'%20stroke-width='1'%20stroke-dasharray='4%205'/%3e%3cellipse%20cx='172'%20cy='114'%20rx='134'%20ry='42'%20transform='rotate(8%20172%20114)'%20stroke='%234e77ff'%20stroke-width='1'%20opacity='0.22'/%3e%3ccircle%20cx='38'%20cy='128'%20r='4'%20fill='%234e77ff'%20opacity='0.75'%3e%3canimate%20attributeName='opacity'%20values='0.35;1;0.35'%20dur='2.8s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3ccircle%20cx='308'%20cy='86'%20r='4'%20fill='%233ab7ff'%20opacity='0.85'%3e%3canimate%20attributeName='opacity'%20values='0.9;0.3;0.9'%20dur='3.2s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3c/svg%3e";
const _imports_0$4 = "" + new URL("icon-payfi-DWJ0AIpr.png", import.meta.url).href;
const _imports_3$1 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='283'%20height='76'%20viewBox='0%200%20283%2076'%20fill='none'%3e%3ctitle%3ePF%20行情曲线光点%3c/title%3e%3cdefs%3e%3clinearGradient%20id='v2-hp-area'%20x1='0'%20y1='8'%20x2='0'%20y2='74'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%233659df'%20stop-opacity='0.28'/%3e%3cstop%20offset='65%25'%20stop-color='%235cc8ff'%20stop-opacity='0.08'/%3e%3cstop%20offset='100%25'%20stop-color='%23ffffff'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='v2-hp-line'%20x1='2'%20y1='62'%20x2='270'%20y2='10'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%236b93ff'/%3e%3cstop%20offset='55%25'%20stop-color='%233659df'/%3e%3cstop%20offset='100%25'%20stop-color='%2328b8ff'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M2%2022H281M2%2046H281M2%2070H281'%20stroke='%23e4ecf8'%20stroke-width='1'%20stroke-dasharray='3%204'/%3e%3cpath%20d='M2%2060C44%2058%2068%2038%20106%2042C144%2046%20172%2022%20212%2024C240%2026%20254%2014%20270%2010V72H2V60Z'%20fill='url(%23v2-hp-area)'/%3e%3cpath%20d='M2%2060C44%2058%2068%2038%20106%2042C144%2046%20172%2022%20212%2024C240%2026%20254%2014%20270%2010'%20stroke='url(%23v2-hp-line)'%20stroke-width='2'%20stroke-linecap='round'/%3e%3cpath%20d='M270%2010V72'%20stroke='%233659df'%20stroke-width='1'%20stroke-dasharray='2%203'%20opacity='0.35'/%3e%3ccircle%20cx='270'%20cy='10'%20r='9'%20fill='%233659df'%20opacity='0.18'%3e%3canimate%20attributeName='r'%20values='6;11;6'%20dur='2.4s'%20repeatCount='indefinite'/%3e%3canimate%20attributeName='opacity'%20values='0.3;0.06;0.3'%20dur='2.4s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3ccircle%20cx='270'%20cy='10'%20r='4'%20fill='%233659df'%20stroke='%23ffffff'%20stroke-width='2'/%3e%3c/svg%3e";
const _imports_4$1 = "data:image/png;base64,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";
const _imports_5$1 = "" + new URL("icon-chain-2-CpD1gdbF.png", import.meta.url).href;
const _imports_6$1 = "" + new URL("icon-chain-3-C2RLqaWI.png", import.meta.url).href;
const _imports_7$1 = "" + new URL("icon-chain-4-Bor3ZlI8.png", import.meta.url).href;
const _hoisted_1$6 = {
  class: "hero__badge"
};
const _hoisted_2$4 = {
  class: "hero__badge-tag"
};
const _hoisted_3$4 = {
  class: "hero__badge-text"
};
const _hoisted_4$4 = {
  class: "hero__title"
};
const _hoisted_5$4 = {
  class: "hero__desc"
};
const _hoisted_6$4 = {
  class: "hero__actions"
};
const _sfc_main$6 = {
  __name: "TopIntro",
  setup(__props) {
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const {
      t,
      locale
    } = useI18n();
    const onClick = (path) => {
      router.push(path);
    };
    const scrollToFeatures = () => {
      var _a;
      (_a = document.getElementById("home-features")) == null ? void 0 : _a.scrollIntoView({
        behavior: "smooth"
      });
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        class: normalizeClass(["hero", unref(isMobile) ? "hero--mobile" : "hero--pc"])
      }, [createBaseVNode("div", _hoisted_1$6, [createBaseVNode("span", _hoisted_2$4, toDisplayString(unref(_t18)("home_34")), 1), createBaseVNode("span", _hoisted_3$4, toDisplayString(unref(_t18)("home_35")), 1), _cache[1] || (_cache[1] = createBaseVNode("img", {
        src: _imports_0$5,
        alt: "",
        class: "hero__badge-arrow"
      }, null, -1))]), createBaseVNode("h1", _hoisted_4$4, [createBaseVNode("span", null, toDisplayString(unref(_t18)("home_22")), 1), createBaseVNode("span", null, toDisplayString(unref(_t18)("home_23")), 1)]), createBaseVNode("p", _hoisted_5$4, toDisplayString(unref(_t18)("home_41")), 1), createBaseVNode("div", _hoisted_6$4, [createBaseVNode("button", {
        class: "btn btn--primary",
        type: "button",
        onClick: _cache[0] || (_cache[0] = ($event) => onClick("/trade"))
      }, toDisplayString(unref(_t18)("home_52")), 1), createBaseVNode("button", {
        class: "btn btn--ghost",
        type: "button",
        onClick: scrollToFeatures
      }, toDisplayString(unref(_t18)("home_53")), 1)]), _cache[2] || (_cache[2] = createStaticVNode('<div class="hero__visual" data-v-1f2fcc5c><img src="' + _imports_1$1 + '" alt="" class="hero__orbit" data-v-1f2fcc5c><div class="hero__price-card" data-v-1f2fcc5c><div class="hero__price-head" data-v-1f2fcc5c><img src="' + _imports_0$4 + '" alt="" class="hero__price-logo" data-v-1f2fcc5c><div class="hero__price-meta" data-v-1f2fcc5c><span class="hero__price-name" data-v-1f2fcc5c>PayFi</span><span class="hero__price-pair" data-v-1f2fcc5c>BTC / ICP</span></div></div><img src="' + _imports_3$1 + '" alt="" class="hero__price-chart" data-v-1f2fcc5c><div class="hero__chains" data-v-1f2fcc5c><img src="' + _imports_4$1 + '" alt="" data-v-1f2fcc5c><img src="' + _imports_5$1 + '" alt="" data-v-1f2fcc5c><img src="' + _imports_6$1 + '" alt="" data-v-1f2fcc5c><img src="' + _imports_7$1 + '" alt="" data-v-1f2fcc5c></div></div></div>', 1))], 2);
    };
  }
};
const TopIntro = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["__scopeId", "data-v-1f2fcc5c"]]);
const _imports_0$3 = "" + new URL("icon-token-a-Cr1eFSaZ.png", import.meta.url).href;
const _imports_1 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%3e%3ctitle%3eSwap%20旋转箭头%3c/title%3e%3cpath%20d='M5%203V13M2%206L5%203L8%206M11%2013V3M8%2010L11%2013L14%2010'%20stroke='%233659df'%20stroke-width='1'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3canimateTransform%20attributeName='transform'%20type='rotate'%20values='0%208%208;180%208%208;180%208%208;360%208%208;360%208%208'%20keyTimes='0;0.15;0.5;0.65;1'%20dur='4.5s'%20repeatCount='indefinite'/%3e%3c/path%3e%3c/svg%3e";
const _imports_2 = "" + new URL("icon-token-b-CGafO7fp.png", import.meta.url).href;
const _imports_3 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='343'%20height='192'%20viewBox='0%200%20343%20192'%20fill='none'%3e%3ctitle%3e公平发射曲线%3c/title%3e%3cdefs%3e%3clinearGradient%20id='v2-bl-area'%20x1='0'%20y1='36'%20x2='0'%20y2='162'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%235893ff'%20stop-opacity='0.42'/%3e%3cstop%20offset='70%25'%20stop-color='%233659df'%20stop-opacity='0.1'/%3e%3cstop%20offset='100%25'%20stop-color='%23111728'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='v2-bl-stroke'%20x1='24'%20y1='158'%20x2='294'%20y2='40'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%236b96ff'/%3e%3cstop%20offset='60%25'%20stop-color='%23a8c9ff'/%3e%3cstop%20offset='100%25'%20stop-color='%23ffffff'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M24%20158C124%20154%20206%20118%20294%2040V160H24V158Z'%20fill='url(%23v2-bl-area)'/%3e%3cpath%20d='M24%20158C124%20154%20206%20118%20294%2040'%20stroke='%235cc8ff'%20stroke-width='6'%20stroke-linecap='round'%20opacity='0.22'/%3e%3cpath%20d='M24%20158C124%20154%20206%20118%20294%2040'%20stroke='url(%23v2-bl-stroke)'%20stroke-width='2'%20stroke-linecap='round'/%3e%3ccircle%20cx='176'%20cy='124'%20r='5'%20fill='%23162140'%20stroke='%238db4ff'%20stroke-width='2'/%3e%3ccircle%20cx='294'%20cy='40'%20r='14'%20fill='%235cc8ff'%20opacity='0.18'%3e%3canimate%20attributeName='r'%20values='10;16;10'%20dur='2.6s'%20repeatCount='indefinite'/%3e%3canimate%20attributeName='opacity'%20values='0.28;0.08;0.28'%20dur='2.6s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3ccircle%20cx='294'%20cy='40'%20r='6'%20fill='%23ffffff'%20stroke='%235893ff'%20stroke-width='2'/%3e%3ccircle%20cx='24'%20cy='158'%20r='4'%20fill='%23ffffff'%3e%3canimateMotion%20dur='3.4s'%20repeatCount='indefinite'%20path='M0%200%20C100%20-4%20182%20-40%20270%20-118'/%3e%3c/circle%3e%3c/svg%3e";
const _imports_4 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='343'%20height='176'%20viewBox='0%200%20343%20176'%20fill='none'%3e%3ctitle%3e流动性旋转轨道%3c/title%3e%3cdefs%3e%3cradialGradient%20id='v2-pv-glow'%20cx='172'%20cy='88'%20r='110'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%234e77ff'%20stop-opacity='0.24'/%3e%3cstop%20offset='65%25'%20stop-color='%2358c7ff'%20stop-opacity='0.08'/%3e%3cstop%20offset='100%25'%20stop-color='%23edf3ff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3clinearGradient%20id='v2-pv-ring'%20x1='44'%20y1='40'%20x2='300'%20y2='136'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%233659df'%20stop-opacity='0.5'/%3e%3cstop%20offset='50%25'%20stop-color='%235cc8ff'%20stop-opacity='0.65'/%3e%3cstop%20offset='100%25'%20stop-color='%233659df'%20stop-opacity='0.2'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='343'%20height='176'%20fill='url(%23v2-pv-glow)'/%3e%3cellipse%20cx='172'%20cy='88'%20rx='124'%20ry='44'%20transform='rotate(-14%20172%2088)'%20stroke='url(%23v2-pv-ring)'%20stroke-width='2'%20stroke-dasharray='5%206'%3e%3canimateTransform%20attributeName='transform'%20type='rotate'%20values='-14%20172%2088;-22%20172%2088;-14%20172%2088;-6%20172%2088;-14%20172%2088'%20dur='28s'%20repeatCount='indefinite'/%3e%3c/ellipse%3e%3cellipse%20cx='172'%20cy='88'%20rx='108'%20ry='38'%20transform='rotate(16%20172%2088)'%20stroke='%234e77ff'%20stroke-width='1'%20opacity='0.32'/%3e%3ccircle%20cx='62'%20cy='64'%20r='4'%20fill='%234e77ff'%20opacity='0.7'/%3e%3ccircle%20cx='282'%20cy='112'%20r='4'%20fill='%232db6ff'%20opacity='0.8'/%3e%3c/svg%3e";
const _imports_5 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='311'%20height='96'%20viewBox='0%200%20311%2096'%20fill='none'%3e%3ctitle%3eBTC%20Market%20行情光点%3c/title%3e%3cdefs%3e%3clinearGradient%20id='bm-mist'%20x1='0'%20y1='12'%20x2='0'%20y2='92'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%233659df'%20stop-opacity='0.18'/%3e%3cstop%20offset='65%25'%20stop-color='%2358c7ff'%20stop-opacity='0.05'/%3e%3cstop%20offset='100%25'%20stop-color='%23ffffff'%20stop-opacity='0'/%3e%3c/linearGradient%3e%3clinearGradient%20id='bm-stroke'%20x1='2'%20y1='74'%20x2='298'%20y2='16'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%236e96ff'/%3e%3cstop%20offset='55%25'%20stop-color='%233659df'/%3e%3cstop%20offset='100%25'%20stop-color='%2317a86b'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M0%2024H311M0%2054H311M0%2084H311'%20stroke='%23e6eef9'%20stroke-width='1'%20stroke-dasharray='3%205'/%3e%3cpath%20d='M2%2074C32%2072%2052%2058%2084%2062C116%2066%20140%2040%20174%2044C208%2048%20232%2024%20264%2026C280%2027%20290%2020%20298%2016V90H2V74Z'%20fill='url(%23bm-mist)'/%3e%3cpath%20d='M2%2074C32%2072%2052%2058%2084%2062C116%2066%20140%2040%20174%2044C208%2048%20232%2024%20264%2026C280%2027%20290%2020%20298%2016'%20stroke='url(%23bm-stroke)'%20stroke-width='2'%20stroke-linecap='round'/%3e%3cpath%20d='M298%2016V90'%20stroke='%2317a86b'%20stroke-width='1'%20stroke-dasharray='2%203'%20opacity='0.4'/%3e%3ccircle%20cx='298'%20cy='16'%20r='8'%20fill='%2317a86b'%20opacity='0.18'%3e%3canimate%20attributeName='r'%20values='5;10;5'%20dur='2.6s'%20repeatCount='indefinite'/%3e%3canimate%20attributeName='opacity'%20values='0.28;0.06;0.28'%20dur='2.6s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3ccircle%20cx='298'%20cy='16'%20r='4'%20fill='%2317a86b'%20stroke='%23ffffff'%20stroke-width='2'/%3e%3c/svg%3e";
const _imports_6 = "" + new URL("icon-token-c-twepYEud.png", import.meta.url).href;
const _imports_7 = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='92'%20height='24'%20viewBox='0%200%2092%2024'%20fill='none'%3e%3ctitle%3e钱包连接能量线%3c/title%3e%3cdefs%3e%3clinearGradient%20id='wb-line'%20x1='4'%20y1='12'%20x2='88'%20y2='12'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0%25'%20stop-color='%233659df'/%3e%3cstop%20offset='50%25'%20stop-color='%2338bdf8'/%3e%3cstop%20offset='100%25'%20stop-color='%233659df'/%3e%3c/linearGradient%3e%3c/defs%3e%3cpath%20d='M4%2012H88'%20stroke='url(%23wb-line)'%20stroke-width='2'%20stroke-dasharray='4%204'%20stroke-linecap='round'/%3e%3ccircle%20cx='46'%20cy='12'%20r='8'%20fill='%23edf4ff'%20stroke='%233659df'%20stroke-width='1'/%3e%3ccircle%20cx='46'%20cy='12'%20r='3'%20fill='%233659df'/%3e%3ccircle%20cx='12'%20cy='12'%20r='3'%20fill='%2338bdf8'%3e%3canimate%20attributeName='cx'%20values='12;80;12'%20dur='3s'%20repeatCount='indefinite'/%3e%3c/circle%3e%3c/svg%3e";
const _imports_8 = "" + new URL("icon-token-d-iPx_5C_V.png", import.meta.url).href;
const _imports_9 = "" + new URL("bg-stats-bar-BtUCKDKA.png", import.meta.url).href;
const _hoisted_1$5 = {
  class: "features__header"
};
const _hoisted_2$3 = {
  class: "features__title"
};
const _hoisted_3$3 = {
  class: "features__subtitle"
};
const _hoisted_4$3 = {
  class: "swap-card__row"
};
const _hoisted_5$3 = {
  class: "swap-card__side"
};
const _hoisted_6$3 = {
  class: "swap-card__label"
};
const _hoisted_7$3 = {
  class: "swap-card__row"
};
const _hoisted_8$1 = {
  class: "swap-card__side"
};
const _hoisted_9$1 = {
  class: "swap-card__label"
};
const _hoisted_10$1 = {
  class: "swap-card__cta",
  type: "button"
};
const _hoisted_11$1 = {
  class: "feature-grid"
};
const _hoisted_12$1 = ["onClick"];
const _hoisted_13$1 = {
  class: "feature-card__visual"
};
const _hoisted_14$1 = {
  key: 0,
  src: _imports_3,
  alt: ""
};
const _hoisted_15$1 = {
  key: 1,
  src: _imports_4,
  alt: ""
};
const _hoisted_16$1 = {
  key: 2,
  src: _imports_5,
  alt: ""
};
const _hoisted_17$1 = {
  key: 3,
  class: "feature-card__swap-visual"
};
const _hoisted_18$1 = {
  class: "feature-card__body"
};
const _hoisted_19$1 = {
  class: "feature-card__link"
};
const _hoisted_20$1 = {
  class: "benefit-bar"
};
const _hoisted_21$1 = {
  class: "benefit-bar__items"
};
const _hoisted_22$1 = {
  class: "benefit-bar__item"
};
const _hoisted_23$1 = {
  class: "benefit-bar__item"
};
const _hoisted_24 = {
  class: "benefit-bar__item"
};
const _sfc_main$5 = {
  __name: "Choose",
  setup(__props) {
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const {
      t,
      locale
    } = useI18n();
    const onClick = (path) => {
      if (!path) return;
      router.push(path);
    };
    const featureCards = [{
      key: "swap",
      title: "home_5",
      desc: "home_6",
      path: "/trade",
      visual: "swap"
    }, {
      key: "launch",
      title: "home_54",
      desc: "home_55",
      path: "/coinIssuance",
      visual: "launch"
    }, {
      key: "liquidity",
      title: "home_56",
      desc: "home_57",
      path: "/fluidity",
      visual: "liquidity"
    }, {
      key: "map",
      title: "home_3",
      desc: "home_4",
      path: "/shineUpon",
      visual: "map"
    }];
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        id: "home-features",
        class: normalizeClass(["features", unref(isMobile) ? "features--mobile" : "features--pc"])
      }, [createBaseVNode("div", _hoisted_1$5, [createBaseVNode("h2", _hoisted_2$3, toDisplayString(unref(_t18)("home_10")), 1), createBaseVNode("p", _hoisted_3$3, toDisplayString(unref(_t18)("home_11")), 1)]), createBaseVNode("div", {
        class: "swap-card",
        onClick: _cache[0] || (_cache[0] = ($event) => onClick("/trade"))
      }, [createBaseVNode("div", _hoisted_4$3, [createBaseVNode("div", _hoisted_5$3, [createBaseVNode("span", _hoisted_6$3, toDisplayString(unref(_t18)("home_58")), 1), _cache[1] || (_cache[1] = createBaseVNode("div", {
        class: "swap-card__token"
      }, [createBaseVNode("img", {
        src: _imports_0$3,
        alt: ""
      }), createBaseVNode("span", null, "BTC")], -1))]), _cache[2] || (_cache[2] = createBaseVNode("div", {
        class: "swap-card__amount"
      }, "1.0", -1))]), _cache[5] || (_cache[5] = createBaseVNode("div", {
        class: "swap-card__switch"
      }, [createBaseVNode("img", {
        src: _imports_1,
        alt: ""
      })], -1)), createBaseVNode("div", _hoisted_7$3, [createBaseVNode("div", _hoisted_8$1, [createBaseVNode("span", _hoisted_9$1, toDisplayString(unref(_t18)("home_59")), 1), _cache[3] || (_cache[3] = createBaseVNode("div", {
        class: "swap-card__token"
      }, [createBaseVNode("img", {
        src: _imports_2,
        alt: ""
      }), createBaseVNode("span", null, "ckBTC")], -1))]), _cache[4] || (_cache[4] = createBaseVNode("div", {
        class: "swap-card__amount"
      }, "1.0", -1))]), createBaseVNode("button", _hoisted_10$1, toDisplayString(unref(_t18)("home_40")), 1)]), createBaseVNode("div", _hoisted_11$1, [(openBlock(), createElementBlock(Fragment, null, renderList(featureCards, (item) => {
        return createBaseVNode("article", {
          key: item.key,
          class: normalizeClass(["feature-card", `feature-card--${item.visual}`]),
          onClick: ($event) => onClick(item.path)
        }, [createBaseVNode("div", _hoisted_13$1, [item.visual === "launch" ? (openBlock(), createElementBlock("img", _hoisted_14$1)) : item.visual === "liquidity" ? (openBlock(), createElementBlock("img", _hoisted_15$1)) : item.visual === "map" ? (openBlock(), createElementBlock("img", _hoisted_16$1)) : (openBlock(), createElementBlock("div", _hoisted_17$1, _cache[6] || (_cache[6] = [createBaseVNode("img", {
          src: _imports_6,
          alt: ""
        }, null, -1), createBaseVNode("img", {
          src: _imports_7,
          alt: "",
          class: "bridge"
        }, null, -1), createBaseVNode("img", {
          src: _imports_8,
          alt: ""
        }, null, -1)])))]), createBaseVNode("div", _hoisted_18$1, [createBaseVNode("h3", null, toDisplayString(unref(_t18)(item.title)), 1), createBaseVNode("p", null, toDisplayString(unref(_t18)(item.desc)), 1), createBaseVNode("span", _hoisted_19$1, toDisplayString(unref(_t18)("home_53")) + " →", 1)])], 10, _hoisted_12$1);
      }), 64))]), createBaseVNode("div", _hoisted_20$1, [_cache[7] || (_cache[7] = createBaseVNode("img", {
        src: _imports_9,
        alt: "",
        class: "benefit-bar__bg"
      }, null, -1)), createBaseVNode("div", _hoisted_21$1, [createBaseVNode("div", _hoisted_22$1, [createBaseVNode("strong", null, toDisplayString(unref(_t18)("home_12")), 1), createBaseVNode("span", null, toDisplayString(unref(_t18)("home_13")), 1)]), createBaseVNode("div", _hoisted_23$1, [createBaseVNode("strong", null, toDisplayString(unref(_t18)("home_14")), 1), createBaseVNode("span", null, toDisplayString(unref(_t18)("home_16")), 1)]), createBaseVNode("div", _hoisted_24, [createBaseVNode("strong", null, toDisplayString(unref(_t18)("home_17")), 1), createBaseVNode("span", null, toDisplayString(unref(_t18)("home_18")), 1)])])])], 2);
    };
  }
};
const Choose = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["__scopeId", "data-v-3dc569e7"]]);
const _imports_0$2 = "" + new URL("bg-feature-alt-DIXMNJ6R.png", import.meta.url).href;
const _hoisted_1$4 = {
  class: "scene__panel"
};
const _hoisted_2$2 = {
  class: "scene__content"
};
const _hoisted_3$2 = {
  class: "scene__flag"
};
const _hoisted_4$2 = {
  class: "scene__title"
};
const _hoisted_5$2 = {
  class: "scene__desc"
};
const _hoisted_6$2 = {
  class: "scene__cards"
};
const _hoisted_7$2 = ["src"];
const _sfc_main$4 = {
  __name: "Trade",
  setup(__props) {
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const {
      t,
      locale
    } = useI18n();
    const highlights = [{
      key: "speed",
      title: "home_1",
      desc: "home_2",
      icon: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEZUlEQVR4AeyYz0tUURTH/YlPNGih+KvFuJtFi4KCAoWCogIFXfgHRAYJtjMwSioKDCRaKNSiqBZBgWCQCyGhAVsIGgUJuhCawJ/YQjCZUUenzxlmYObN3Df3/ZixYIZ75r53733nfL/nnnvufa+k6D//FQgc9gQWZqAwAy498E+EkM/nMxobG1vq6+t7GxoaXlBPID+QDSSERFU8D40AgP0A6wPwVDgc3jo4OJgC5HA0Gr1GfQk5jtQgBhJGMpa8EsDTRwHeC/AZAM+DaAjALdRliFXZVHXmhYAAB/T9nZ2dnwAfBswpxE45HAIANwiRuwIctPfw9lFqJ+WX6qGczUBdXd0ZgH8D9EPEKfAE7sXEhbnOCQG8fqe4uHgK4H6zQYf3C6rnPCUgIUOsfwT4IwxmW5gM0SulpaWzqpGeESC71BAynzDUhnhZwru7u3MqhZ4QqK2trSa7fMbzkhJVthy1E4pfNzY2/qgedk1AwqasrGwMA7LxUKUXQCxArt0wjMr9/f0jJSUlndKWPjJjy0TG1nijawKEjeyeF+L60ioBGolETq+vr48Hg8GweHNlZeWDtElf2gOmBuL/nakp5dYRAeLdT5rsJ9tImuxO0Wi6AeRtAW1qLpI2wu6Wud10P7u0tKRMoTJWm0AyaAzPA2yQsDghSqxkb29vUtVfWVmp7JNnsPFWaivJSqCpqemYpEY7oJMNVlVVRZLvk6+3t7eVqRbwmxUVFa+Tx2e6tiQAcB+LTk6JbUVFmR7P3hYKhZTro7y8XNmH5jesGeUZiP5YsSSAF54yyoc4LmScIUmzZgXSRggOmtvj92EW+eP4tWWlJCDex0CH5dManejwk2ZnWEMdAtrHywsJoE3apE+hYoBFvqboS2lWEkC5Mq+naNC4QZefNTRGStzi5SXEzMpxQ3VOmjMMY0RDbWyIkgBGlLtf7Mnc/EUge53YV76Bmc0qCeCFaUhkXURmhW7usfeADW/ajg4lAfEC3hiwo8zl2PHV1VU5xdpSoyQgWtbW1kaQYrPQdxXxrOD5L8x4lxOFlgQyKZTsRPszxKsyB4FOmXEnCm0TwMgrRD51ULkuATbKsxzufjvVZIsAh7cbGDqHuC54/SVhc4V87yrbaRNgE6oHtWrnpMtWWWTBdjsNm2RL2gTYOfvJSm6/LsRs4/33sQsP/rQI4P1qwMsnPyuTEgpa2Ynz0aiVIjt9WgQ4AlxGaTWiKtPM0EnSbdbjLwoWl5eXv1N7UrQIMOUZzy20y0590+/3t2Z7c0qg5RnPwkd0ahEgfFI+LAFCgD/hhaMZr48EAgHlS4sYSRYvw0f0ahEA5Cgk2gEuR4uuOPA+sogQET26MuFl+IhRLQIykENW7KwiZBwAFxVB/noQT4s2AV2rzFIPkjIz3E+SCFohLyR0VWmN85wAG9RzQqwB6+cl7KibabtI6Cxx7XnxnIAgDPIBC28HJOyoPfe62EhITggklOejLhDIh5etbBRmwMo7+ej7CwAA//+2mMCOAAAABklEQVQDALSMqnDIsHUYAAAAAElFTkSuQmCC", import.meta.url).href
    }, {
      key: "map",
      title: "home_3",
      desc: "home_4",
      icon: new URL("" + new URL("icon-chain-2-CpD1gdbF.png", import.meta.url).href, import.meta.url).href
    }, {
      key: "swap",
      title: "home_5",
      desc: "home_6",
      icon: new URL("" + new URL("icon-payfi-DWJ0AIpr.png", import.meta.url).href, import.meta.url).href
    }];
    const onClick = (path) => {
      router.push(path);
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("section", {
        class: normalizeClass(["scene", unref(isMobile) ? "scene--mobile" : "scene--pc"])
      }, [createBaseVNode("div", _hoisted_1$4, [_cache[1] || (_cache[1] = createBaseVNode("div", {
        class: "scene__bg-wrap"
      }, [createBaseVNode("img", {
        src: _imports_0$2,
        alt: "",
        class: "scene__bg"
      })], -1)), createBaseVNode("div", _hoisted_2$2, [createBaseVNode("span", _hoisted_3$2, toDisplayString(unref(_t18)("home_44")), 1), createBaseVNode("h2", _hoisted_4$2, toDisplayString(unref(_t18)("home_36")), 1), createBaseVNode("p", _hoisted_5$2, toDisplayString(unref(_t18)("home_37")) + " " + toDisplayString(unref(_t18)("home_38")) + " " + toDisplayString(unref(_t18)("home_39")), 1), createBaseVNode("div", _hoisted_6$2, [(openBlock(), createElementBlock(Fragment, null, renderList(highlights, (item) => {
        return createBaseVNode("article", {
          key: item.key,
          class: "scene__card"
        }, [createBaseVNode("img", {
          src: item.icon,
          alt: ""
        }, null, 8, _hoisted_7$2), createBaseVNode("h3", null, toDisplayString(unref(_t18)(item.title)), 1), createBaseVNode("p", null, toDisplayString(unref(_t18)(item.desc)), 1)]);
      }), 64))]), createBaseVNode("button", {
        class: "scene__btn",
        type: "button",
        onClick: _cache[0] || (_cache[0] = ($event) => onClick("/trade"))
      }, toDisplayString(unref(_t18)("home_40")), 1)])])], 2);
    };
  }
};
const Trade = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-4d6d8c61"]]);
const _imports_0$1 = "" + new URL("bg-cta-Dez2TGow.png", import.meta.url).href;
const _hoisted_1$3 = {
  class: "faq"
};
const _hoisted_2$1 = {
  class: "faq__title"
};
const _hoisted_3$1 = {
  class: "faq__list"
};
const _hoisted_4$1 = ["onClick"];
const _hoisted_5$1 = {
  class: "faq__head"
};
const _hoisted_6$1 = {
  class: "cta"
};
const _hoisted_7$1 = {
  class: "cta__content"
};
const _sfc_main$3 = {
  __name: "Join",
  setup(__props) {
    const {
      isMobile
    } = useScreen();
    const router = useRouter();
    const {
      t,
      locale
    } = useI18n();
    const activeIndex = ref(0);
    const faqList = [{
      q: "home_60",
      a: "home_61"
    }, {
      q: "home_62",
      a: "home_63"
    }, {
      q: "home_64",
      a: "home_65"
    }, {
      q: "home_66",
      a: "home_67"
    }];
    const onClick = (path) => {
      router.push(path);
    };
    const toggleFaq = (index) => {
      activeIndex.value = activeIndex.value === index ? -1 : index;
    };
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      return openBlock(), createElementBlock("section", {
        class: normalizeClass(["join", unref(isMobile) ? "join--mobile" : "join--pc"])
      }, [createBaseVNode("div", _hoisted_1$3, [createBaseVNode("h2", _hoisted_2$1, toDisplayString(unref(_t18)("home_68")), 1), createBaseVNode("div", _hoisted_3$1, [(openBlock(), createElementBlock(Fragment, null, renderList(faqList, (item, index) => {
        return createBaseVNode("div", {
          key: item.q,
          class: normalizeClass(["faq__item", {
            "is-open": activeIndex.value === index
          }]),
          onClick: ($event) => toggleFaq(index)
        }, [createBaseVNode("div", _hoisted_5$1, [createBaseVNode("span", null, toDisplayString(unref(_t18)(item.q)), 1), createVNode(_component_el_icon, null, {
          default: withCtx(() => [activeIndex.value === index ? (openBlock(), createBlock(unref(minus_default), {
            key: 0
          })) : (openBlock(), createBlock(unref(plus_default), {
            key: 1
          }))]),
          _: 2
        }, 1024)]), withDirectives(createBaseVNode("p", {
          class: "faq__body"
        }, toDisplayString(unref(_t18)(item.a)), 513), [[vShow, activeIndex.value === index]])], 10, _hoisted_4$1);
      }), 64))])]), createBaseVNode("div", _hoisted_6$1, [_cache[1] || (_cache[1] = createBaseVNode("img", {
        src: _imports_0$1,
        alt: "",
        class: "cta__bg"
      }, null, -1)), createBaseVNode("div", _hoisted_7$1, [createBaseVNode("h3", null, toDisplayString(unref(_t18)("home_69")), 1), createBaseVNode("p", null, toDisplayString(unref(_t18)("home_70")), 1), createBaseVNode("button", {
        type: "button",
        onClick: _cache[0] || (_cache[0] = ($event) => onClick("/trade"))
      }, toDisplayString(unref(_t18)("home_71")), 1)])])], 2);
    };
  }
};
const Join = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-f8da90b7"]]);
const _hoisted_1$2 = {
  class: "footer__copy"
};
const _sfc_main$2 = {
  __name: "Footer",
  setup(__props) {
    const {
      isMobile
    } = useScreen();
    const {
      t,
      locale
    } = useI18n();
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("footer", {
        class: normalizeClass(["footer", unref(isMobile) ? "footer--mobile" : "footer--pc"])
      }, [_cache[0] || (_cache[0] = createBaseVNode("div", {
        class: "footer__brand"
      }, [createBaseVNode("img", {
        src: _imports_0$4,
        alt: "PayFi",
        class: "footer__logo"
      }), createBaseVNode("span", null, "PayFi.Fun")], -1)), createBaseVNode("div", _hoisted_1$2, toDisplayString(unref(_t18)("home_51")), 1)], 2);
    };
  }
};
const Footer = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-80a028bf"]]);
const _imports_0 = "data:image/png;base64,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";
const closeIcon = "data:image/png;base64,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";
const menuIcon = "data:image/png;base64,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";
const tabIcon1 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEcElEQVR4AexWTWhcVRT+zptkmGoXQdv0vZpFwC4sWsyQzkuimZ9iihVbCKhY0IWCoi5EF0oVEV0oVFDQlRULdqHoomCliBULfZkEOpmJJmLALAINKJ03TdEsivRn5h2/O828zGQmTUCmLvRy7nvv3nPm3O+c+91zx8K/3P4H8N/IQFdfpsuJZ3Y7idQTzsBwfz3t2pqBbYnkA46b/m1TVP9EpxYg8jk0cvSmAbAUXQBi7KEoMB8O+NHWDFztLOdWLyiqE1w3lA0DuH1o6A4nkZ5mSs/ZiWQ69LDGh0l/ZyU6JcAgTY6zn2BHYFmT5l3rGwJgiBOtRHMQ9AHoFbFOOW7qDazRjM7YUL0lUH25mB97jJHPQzFXKmEGdW1dAM7u5CMkzgRTaSv0NUWwn44uAfKOk0j/sDWRsbHcuvrIdjf9Nahj5D4iwUipkP0IbOcL2VeLhbGdWPAucxjKDQHYbuotWNZxLl4GglE/n33Pz49/q9ckQQ8TEIx0iBZMuu3E/XfHolrg/CgBeldEhvyz42Mc31BaA+jNxOxE+kuBvM3FFzSgMy5c8+TPeAvFC7JXVd/nXI8l1mlIx4wAO6B6uHir7P1j0vuduhXJZDoY0CHbTf/iuMkHa4omAN0DA9ucrfqdCA6aSCoqQ6Upb7b2g/DNVPpMKzOzjyB9UVwKJBgtFrKvw/OYsdASVQL/pWcEcliAewDr0Zq2AYBJY0RjhmwZFRwrLspDiwXPrxm3ehfz499bFdlVhuwsTY5/s9rGcChajpoAhms6+u6ofa8AYNqZxhwVvUqy+ZNjT4NRclwVA8520yfJ8OeqE3WP8z96F5uA0p/jpj81HCJXumhuyNe4LZxcAbCAMqDHgGCfT7JRF4rtJh824ATYD8gRw/7bBjI9WKN1u8P3chunqX6GHdzKuSCoEneqOq57rACAV+bCL5qU1umx3U0dAqwTAmzmPI8fn2R/VA37U49z1CBOIvVSBJEco77LKJjNI9zKeEse0cBiby1Moe2mPtbrxOlQ1vByWeJk+ZOMaImAbEvkK56Wz0Db7f2ZLTa3CCIf0mGMNheVNYNBvVC/ldQ1SEsAxhlTeFIgz1etBacvX5XE4k/ePFn+hV6TuCo8sIngKadbf9WITkt1izgJnLpiSdyvO7rV2RaPJgDd/ffdGUT0LAQjy/ZHiyU5sDTjLS2PYeqAXxjbw801AA25eqnrYZbKrA2vFG+RA011gAatpAGAqWgRq9NcIDuqzngaWMefXSuFxXz2E6lInI6nVDGrljXsF7IfYFUdoH5NCQE4rE7CSwaC5SNzvfRincYjOEeQCWZkVyl3puGmW+enVXUIQMQ6yD3sMOSpoDK4kf2reviHjxBAnZ/ZC/mJn+vGbf1sAsAyGbMHM73t6Mzu5tXRNAHgNgxKoOfa0bFyskIcIQAen4Y/i6FFGz4EGl5wIQAeqXcD/ong3b+nnZ3HNlncZL1ZiysEYCZKk17On/K8dnYe24n6OtEAwIC42b3tANYL6G8AAAD//+XcvqEAAAAGSURBVAMALQt4X/RdTPcAAAAASUVORK5CYII=";
const tabIcon2 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADOElEQVR4AexWPWgUQRR+b3KKRYoI+bkNAa9QBBE8MXtJNLm7YIoUljZiREFBQQSLFBYKphAjpNBCUEgREUEL0dJGsndGvJ9IUghaCEkh7F4sclVMMLfPN0bXYW/2br0QtMgwH/vmzfe9+W7u9nEC/vHYNvD/3UDUHEgZZuqjkUhRDcy1J/oPqT+fDnPgeAhdsbP72H5VV3UDiGKKEPYyaQYILD8IIAcA8SZomuKnN0UdHRNnGN0kIpP89Kbwoj9BjMNPdiEzYBczg344hUwf739hY5LHoTe7OArUyXqsKTMOMs+bOgOAAOseQx9o90PoqqppDVSx/AkUoy7gJTVNQDcB6IGaCxM3ZMDOTz8vFa1n6gFOITtmF7IP1VyYuCEDYQqH5WzKgJFIXjTM5G2IpXeFPdDPq2tg4/1Onm4z01G/GACHAPGa0UYvGjVR04Bhph4jileAOBlBWujo7e8BZdhLeIaXvA/DfhPRnuTlaCJlM94Zh4/uYZ52BhqIxtMxQBgR6J7kg3YTwLxwm3KG2iHb6RtXHWYAcz0TnUfSrUg4gQBRRi9FdoxDwAg08JtfkUEM1rnQOptwuJFYKjj3WVIkCCkHi9bqSgUkNyJzElIrnzoEGnDmrUUieCpIvDRWaJkPiiOKE2pnBFEZ5aLNDJ50Xb6KHEB53ioD0lXWOFzDou94Q+Z1CDQgyU4xc8olMeQSXqgQ7uP3/73Me3Cbfl6zy4dxD7jl5Tlw8tn73LYNrjEoPwyntLOmAakoFadfy6bztWg5cq2CjV2puKK/lM/eU/N/E9c1UKtYadb6sDQ7/bYWp97epgzUKx5mvyEDsXi6RQKUEeNc24H0rx8khB4NGVjbSXNrO2hBPYVzy5FmeqPmwsQNGQhTOCxHZ2CVxV3RRPKsDh2J5HluRC38t03ymOrNVX7vozqNzEkda5oZZU/BQZUBAhrnfCsCTqEGAnASEFr4z8ddUIbUIcjWi4E6BIhwg5pQZCDUhYw3uhmaBHhOByAcAUCTeXdAGbwecxH7dBqZ83TcoBRZtQG5aResWadgPdLBLlpP5L7k+VHKWzmdRuaCdFU34C+61ettA1t+A/W+wh8AAAD//1H9xJsAAAAGSURBVAMA+pWrUIL502AAAAAASUVORK5CYII=";
const tabIcon3 = "data:image/png;base64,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";
const tabIcon4 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFNElEQVR4AdRWTWhcVRQ+5840qBtFm3beaKFiRUUKrc00xppkggsLCi20YIIR4splU0zBQouCiwpJMS5dWbHSCCmk0EVdiC+JIMlEjdhFwIABS9/Lj1IXlgYz93i++2YmbyZvJkM34uOee88959xzvnvuz7uG/uPv/wmgNZfPZHI93dn2zmOODuVfzh7K77yfZDadgV2HXnoqm+sazhzu/jXNEjBbX8RMOErJtKRk1Tvc/ZuX67qQyR15vlkw2wJ4rKPj8Wyu+zOT2rEgzENMtK+B873E/B5z+mYm130FmWpg61QNAezOdb7SstEyL0wDGjhN0bdGQpdFZMgK95JwP4kMksqU1iITUhzUm2L5yTvc+So1+OoC8No6TzCbG8Tk1laIFoVkIHiIvaAw+VZYmLq4XPC/Cgr+l0Fh6pNAZcEq77Fsj2u8eSUdShkhc91r7zyBfhIlAgBqMWasMmuR0XCF94ezU5+T728kOXKyJf/e8sz0tWCFOzRDI5DBh4gZQzbRr6UtALBuivoSBsJYHQ3pDE+TOke/KVLbsDB1BmNhz0RpQ2b80fb8E+jHycQ74NMkwzogA14djKiji+CTKNt25BlQkg4yN1azB17X45EWkg8dH6uqAGRwfJj6odc1vxmumvPgkwiBrUn7IPBJNpAFq+asbs4F8Nr2t76QrzpFVQCYUi446Sdsz9VLOwIiMDIFAg+ZDttadDksyQdQqG06lbLvgC9TFQBhPllSrC0vp74u8VUNAiGgOnPLBCV4yKBDv5aWC+aqyqIjyoxTot2oVADgKuXyJcN0I2n2CIBAaueCC9O4ugHpElMGOtiorKb4GyJ0HUIduy++GSsAVPmskivWypxjYhUcI4A6qAQPH+S+YJb71GxbEEzi7ga1pZYiVfbBJoAUuQsHBnpkonSho1QvOLk7wd9oCoRJ3VJXrphU8WHHaLUJQDvlYslWXzayQyde1morSvGSJ93gcQHRes0Ya4vlq7zKsALAWrpDpU+jVV0Yt3/wF0yRezRuCBPVn8zclSuUz6dB4CGDDjb/qO0fOgb9MrHZzLAtpv4qyysAikzRWVUNEx/QpqrUA9FMcDhiyy+iBcVjVQCsFvxQ0S/CQLf0UczM8bEqCQQTuaOrY8OkmUfDNVNMRyOelhCrxFMFgBOITLiWaGfmrn2zxFc1tSCgFKIGwYmybcXX1M5tcr3e3YnRvitVAIpF86k6K21APkd78w84q5oqDkLtGwaHD2HjbkK40d/1ZbRlMmUG7eqP/qIRcgaa2n1eq70AeRKVQdRPezRKfbyvS+r2lF5GYyuz3/0caaK6CgBE9wyf1zMV3QPMg5lc17uQJxFA1O72uJ3X3nWK9InmZEJrReLTjo9VJsY79s8Z/5beA72aWrcUzDyiIIaRSmfQTKXHUx+nH5PwKMydL7b98c0HOWgLAAiXC9PfsLVxEENeq3yfbes81hAIAutTzvtbftGZD8IXgsNXMDud+HNLBICBwdz0VSb7ujpwlw8xHdBn2oS3S373ct1feLmuU7tzXW/gvQc+qy9nDRyQMeNqG/1XhO7AB3xRna8uANgDdVH4IDYP+iXaqQH6iXnUMI+RICCP6p9xgDYfsBvav7RueD98UIOvIQCMw7qFhck+9XiQWD5S2ZJSYtFsLeo5Hylu8HPhzOTb2E+JhjHhtgDKtgpkPpiZOhvMTj6pYDyx3MNsjoPArzPvCWcnn9Z34Bkc5/K47VqznUGSXsGE4Zzv35759hoIfDOzTfJ1XwCSHNWTbSf/FwAA//+A4TpKAAAABklEQVQDALtxUF9oTbGjAAAAAElFTkSuQmCC";
const tabIcon5 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFBUlEQVR4AexWTWhcVRQ+576phK6yqMlMCNiuVCw0pZmk2kw6wUKFBAyoqFhowC66UHBRsKJiihQiRHDhIguFFFpsoUKEFCxU5uUPkjejRIriotAsSubNZJNFjUHn3eM597158ybzfElBcdPHPfd+95xz7z333nPueQr+5++xAXs7gXw+lekfOtaZHXw93Td4Noky2cG3Oo8P9e/1Znc1oPP4QH/md7oLpEsK8ToCTmMCAeJVpfVyOnvybkdv7sRuhiQakM4OPae0ZQPCM7tNtFOOCIctpe509A0c2SmL9hMNQNTTrNzGBERwHbR6FVGNJpHoGF0ZBNBmgfWlD+NrFc8GkPtmWS8TAMEdtzj3ZrlU+HZ9pfBdEomO6MoYMxZgQPwiwC1NvAEH822I+EWgve2hdyHAe25Q47sEUDMDECeA5zR4RxVrQOZJ/SECpI0u0VTVWfzZ4Eeo1n+0f+OjmwqGdKc79PsBbmpaDMgcfeEpQDQ75h24NVCfNY2QDodlV3/uZQ7HT3zKDcftcPtP9TFfxaYMQcCL6Z78QcFRUtGOYErtm+DWOB4CjW8UbZf7Ycn05U5ntug+kZrhScd9UrPpDrovslCRweaqvQlIFxlKacN99KmAKKlop4vjFhHeCHir5aq6EmDTyAIEapY73UxNBfnKRNaZzb0YFZQd9TWfAl8HcxHOpLO5k4zC0mQAoQpDRpO+AGv2dqjJTsQL8CMEKeFJqGnE59HDHF/VTeGxESmFahr4iqTvk10j0Od9DHy7ajIqVxB8sjtA6AH/m6kUF37woV9nDnjDvIBxTF5w1uWwrKzYy+xsi64z9xprfc8kpbvrD29YQJ3c4sIc4xkmKb3pLe+0AKHQAAD0Yx4AtPLEDxhFCmLdOOBdfhWR+FDrkEeEh31mo9Y1DJ0ZARtzNVQiiFIY6RlIGMQ09whq5hoYhgWthjxkRoClWCPSr8PwBAhoNWQStcSswoacI2CsrltvNalzdUxghXOFPMU+Ve+AVarD0ADXsW4zsy4Y3emt6yvWLZY/YGJXgRHOdt9I1EjqFcxHNiIyAnDdKjX5TxAZoyJnWi07BVmLIUBoAAB7q3i+YQMvoqai3ipyAH2OFzDPq4QrKbUoqVcw8CcyBD0Ga83Ro0BNstgUT6t3DAiqiAFsungrwVUj4xSc2dJvGxxUZWfhNi8wwgs1PU6B+IHIRCfomybToc/ybozTEWfUaqmwZARB1WSA8GoeXuLWj3/CifaefDv3wyILuFU8RKD4yOkj9p1xzSm6vB8PiSxUZNB1LH+AAMcZStmGv/ADAVFqMWDjJ/seAflhiNDe9oRueT7liF2ncKvszF92nflLFU7RYNvmaqKTk2okNY006a7aa1G54BYDhOk9VJ9zaxwOAM939Z54Gh7x6+gbOgKI5gUkvt1KRV2OmyLWgI1f7Yf8C2SSCAKkyEqFT3TcJHE8C/QE801SI0XvQdQxofGpBmxG5eL8NeYsMgEnk1MSapn+3CuShpNIdESXx73EJKVUWZ6/ISCO/tEAUfbAk5AxDomSJUndJE7DSQSsY3RlAoBtotqYD+PrRAOq/CeEWp/ioS0vG/MSCwHc00rl3eLSL0mKiQbIwPXSwlLZmTsqqRcIzxDgWBJpQv6fwKy7H5+tLBdWZI4k2tWA+mBJveWifc117CtJVCnaN8qOXYKYsKzPFW33bEB00L+J/3MDdjP2bwAAAP//8n0nkgAAAAZJREFUAwCY/x9fRoDUMwAAAABJRU5ErkJggg==";
const _hoisted_1$1 = {
  class: "header-container"
};
const _hoisted_2 = {
  class: "logo-block"
};
const _hoisted_3 = ["src"];
const _hoisted_4 = {
  key: 0,
  class: "nav-block"
};
const _hoisted_5 = {
  class: "nav-list"
};
const _hoisted_6 = ["onClick"];
const _hoisted_7 = ["src"];
const _hoisted_8 = {
  class: "nav-text"
};
const _hoisted_9 = {
  class: "nav-text"
};
const _hoisted_10 = {
  class: "action-block"
};
const _hoisted_11 = {
  class: "lang-switch"
};
const _hoisted_12 = ["src"];
const _hoisted_13 = {
  class: "lang-option"
};
const _hoisted_14 = ["src"];
const _hoisted_15 = {
  key: 0
};
const _hoisted_16 = {
  key: 1
};
const _hoisted_17 = ["src"];
const _hoisted_18 = {
  key: 0,
  class: "fixed inset-0 z-90"
};
const _hoisted_19 = ["onClick"];
const _hoisted_20 = ["src"];
const _hoisted_21 = {
  class: "text-#19363f menu-txte"
};
const _hoisted_22 = {
  class: "text-white menu-txte"
};
const _hoisted_23 = {
  class: "c-white",
  href: "https://bkbtc.btcfirwa.fun/#/"
};
const _sfc_main$1 = /* @__PURE__ */ Object.assign({
  name: "VHeader"
}, {
  __name: "index",
  setup(__props) {
    const useAddressCounter = useAddressCounterStore();
    const router = useRouter();
    const {
      isMobile
    } = useScreen();
    const {
      createLoadingOptions
    } = useLoadingOverlay();
    const {
      captionAccount,
      contractLogin,
      formatStringWithPlaceholder
    } = useWeb3();
    const walletAddres = computed(() => {
      return useAddressCounter.userPrincipal;
    });
    watch(walletAddres, (newValue, oldValue) => {
      if (!newValue || newValue === oldValue) return;
      location.reload();
    });
    const {
      t,
      locale
    } = useI18n();
    const navKey = ref("1");
    const navList = computed(() => {
      return [{
        key: "1",
        name: "header_1",
        //交易
        iconSvg: "menu-1",
        iconImg: tabIcon1,
        path: "/trade"
      }, {
        key: "2",
        name: "header_2",
        //划转
        iconSvg: "menu-2",
        iconImg: tabIcon2,
        path: "/shineUpon"
      }, {
        key: "3",
        name: "header_3",
        //流动性
        iconSvg: "menu-3",
        iconImg: tabIcon3,
        path: "/fluidity"
      }, {
        key: "4",
        name: "my_20",
        //创建
        iconSvg: "menu-4",
        iconImg: tabIcon4,
        path: "/coinIssuance"
      }, {
        key: "5",
        name: "my_19",
        //我的
        iconSvg: "menu-5",
        iconImg: tabIcon5,
        path: "/my"
      }];
    });
    computed(() => isMobile.value ? "#FFFFFF" : "#1D4E63");
    const onClick = (item) => {
      drawerVisible.value = false;
      if (!item.path) return;
      navKey.value = item.key;
      router.push(item.path);
    };
    const openLink = () => {
      window.open("https://bkbtc.btcfirwa.fun/#/", "_blank");
    };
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
    const drawerVisible = ref(false);
    const dropdownVisible = ref(false);
    const settingStore = useSettingStore();
    const langIcon = computed(() => {
      return settingStore.languageList.find((v) => v.key === settingStore.language).icon;
    });
    const changeLanguage = (lang) => {
      settingStore.setLanguage(lang);
      window.location.reload();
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
    const getAccordionDelay = (index) => {
      const base = 70;
      return {
        transitionDelay: `${index * base}ms`,
        "--menu-item-delay": `${index * base}ms`
      };
    };
    const handleDropdownVisible = async (visible) => {
      if (visible) {
        dropdownVisible.value = false;
        await nextTick();
        requestAnimationFrame(() => {
          dropdownVisible.value = true;
        });
      } else {
        dropdownVisible.value = false;
      }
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
      return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", {
        class: normalizeClass(["header-wrap", unref(isMobile) ? "header-wrap--mobile" : "header-wrap--pc"])
      }, [createBaseVNode("div", _hoisted_1$1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("img", {
        src: unref(_imports_0$6),
        alt: "logo",
        class: "logo-icon"
      }, null, 8, _hoisted_3), _cache[2] || (_cache[2] = createBaseVNode("span", {
        class: "logo-text"
      }, "PayFi.Fun", -1))]), !unref(isMobile) ? (openBlock(), createElementBlock("nav", _hoisted_4, [createBaseVNode("ul", _hoisted_5, [(openBlock(true), createElementBlock(Fragment, null, renderList(navList.value, (v) => {
        return openBlock(), createElementBlock("li", {
          key: v.key,
          class: normalizeClass(["nav-item", {
            "nav-item--active": navKey.value === v.key
          }]),
          onClick: ($event) => onClick(v)
        }, [createBaseVNode("img", {
          src: v.iconImg,
          alt: "",
          class: "nav-icon"
        }, null, 8, _hoisted_7), createBaseVNode("span", _hoisted_8, toDisplayString(unref(_t18)(v.name)), 1)], 10, _hoisted_6);
      }), 128)), createBaseVNode("li", {
        class: "nav-item",
        onClick: openLink
      }, [_cache[3] || (_cache[3] = createBaseVNode("img", {
        src: _imports_0,
        alt: "",
        class: "nav-icon"
      }, null, -1)), createBaseVNode("span", _hoisted_9, toDisplayString(unref(_t18)("my_32")), 1)])])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_10, [!unref(isMobile) ? (openBlock(), createElementBlock(Fragment, {
        key: 0
      }, [createVNode(_component_el_dropdown, {
        trigger: "click",
        "popper-class": "lang-dropdown",
        onVisibleChange: handleDropdownVisible
      }, {
        dropdown: withCtx(() => [createVNode(_component_el_dropdown_menu, {
          class: normalizeClass(["lang-dropdown-menu", {
            "is-open": dropdownVisible.value
          }])
        }, {
          default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(settingStore).languageList, (v) => {
            return openBlock(), createBlock(_component_el_dropdown_item, {
              key: v.key,
              onClick: ($event) => changeLanguage(v.key)
            }, {
              default: withCtx(() => [createBaseVNode("div", _hoisted_13, [createBaseVNode("img", {
                src: v.icon,
                alt: ""
              }, null, 8, _hoisted_14), createBaseVNode("span", null, toDisplayString(v.name), 1)])]),
              _: 2
            }, 1032, ["onClick"]);
          }), 128))]),
          _: 1
        }, 8, ["class"])]),
        default: withCtx(() => [createBaseVNode("div", _hoisted_11, [createBaseVNode("img", {
          src: langIcon.value,
          alt: "lang"
        }, null, 8, _hoisted_12)])]),
        _: 1
      }), createBaseVNode("div", {
        class: "wallet-btn",
        onClick: onWalletClick
      }, [!unref(useAddressCounter).userPrincipal ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(unref(_t18)("header_connect") || "Connect Wallet"), 1)) : (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(unref(formatStringWithPlaceholder)(walletAddres.value)), 1))])], 64)) : (openBlock(), createElementBlock("button", {
        key: 1,
        class: "menu-toggle menu-toggle--mobile",
        onClick: _cache[0] || (_cache[0] = ($event) => drawerVisible.value = !drawerVisible.value)
      }, [createBaseVNode("img", {
        src: drawerVisible.value ? unref(closeIcon) : unref(menuIcon),
        alt: "menu"
      }, null, 8, _hoisted_17)]))])])], 2), createVNode(Transition, {
        name: "fade"
      }, {
        default: withCtx(() => [drawerVisible.value ? (openBlock(), createElementBlock("div", _hoisted_18, [createBaseVNode("div", {
          class: "absolute inset-0 bg-black bg-opacity-0.2",
          onClick: _cache[1] || (_cache[1] = ($event) => drawerVisible.value = false)
        }), createBaseVNode("div", {
          class: normalizeClass(["absolute right-0 top-[76px] menu-list", {
            "menu-list--open": drawerVisible.value
          }])
        }, [createVNode(TransitionGroup, {
          tag: "ul",
          class: "flex flex-col",
          name: "accordion",
          appear: ""
        }, {
          default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(navList.value, (v, index) => {
            return openBlock(), createElementBlock("li", {
              key: v.key,
              class: "cursor-pointer py-2 hover:bg-white/10",
              style: normalizeStyle(getAccordionDelay(index)),
              onClick: ($event) => onClick(v)
            }, [createBaseVNode("img", {
              src: v.iconImg,
              alt: "",
              class: "menu-icon w-20px h-20px"
            }, null, 8, _hoisted_20), createBaseVNode("span", _hoisted_21, toDisplayString(unref(_t18)(v.name)), 1)], 12, _hoisted_19);
          }), 128)), createBaseVNode("li", {
            key: "extra-link",
            class: "cursor-pointer py-2 hover:bg-white/10",
            style: normalizeStyle(getAccordionDelay(navList.value.length))
          }, [createVNode(_sfc_main$7, {
            name: "menu-1",
            width: "18",
            height: "18",
            fill: "white",
            class: "menu-icon"
          }), createBaseVNode("span", _hoisted_22, [createBaseVNode("a", _hoisted_23, toDisplayString(unref(_t18)("my_32")), 1)])], 4)]),
          _: 1
        })], 2)])) : createCommentVNode("", true)]),
        _: 1
      })], 64);
    };
  }
});
const VHeader = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-63fa54f5"]]);
const _hoisted_1 = {
  class: "home-page"
};
const _sfc_main = {
  __name: "home",
  setup(__props) {
    onMounted(() => {
      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.split("?")[1] || "");
      const inviteCode = searchParams.get("InviteCode") || hashParams.get("InviteCode");
      if (inviteCode) {
        localStorage.setItem("InviteCode", inviteCode);
      }
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(VHeader), createVNode(TopIntro), createVNode(Choose), createVNode(Trade), createVNode(Join), createVNode(Footer)]);
    };
  }
};
const home = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f33778c4"]]);
export {
  home as default
};
