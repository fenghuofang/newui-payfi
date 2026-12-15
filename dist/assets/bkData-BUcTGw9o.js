import { a as useAddressCounterStore, u as useI18n, A as computed, r as ref, Q as useRoute, P as Principal, w as watch, o as onMounted, j as createElementBlock, s as createVNode, g as createBaseVNode, i as unref, t as toDisplayString, U as formatNumber, k as createCommentVNode, p as useRouter, e as resolveComponent, S as createTextVNode, F as Fragment, q as renderList, a3 as getTemp, E as ElMessage, f as openBlock, n as normalizeClass } from "./index-Di77-UUG.js";
import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { V as VNavBack } from "./index-BURa4bvL.js";
import { u as useWeb3 } from "./useWeb3-BxU7nV_4.js";
import { g as getData, p as postData } from "./request-DKB5sXEr.js";
import { p as parseRewardClaimNoncePayload, b as buildRewardClaimMessage, n as normalizeRewardClaimSignature, a as buildRewardClaimRequestPayload } from "./rewardClaimSignature-DSisCHXG.js";
import { c as requestPayPassword } from "./payPassword--kVGc0RT.js";
import { f as formatPasswordResultError } from "./passwordResult-hhHnnRn4.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./fanhui-iVhNtNul.js";
const _imports_0 = "data:image/png;base64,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";
const _imports_1 = "data:image/png;base64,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";
const _imports_2 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAkCAYAAADhAJiYAAAFI0lEQVR4AcxWX2gcZRD/zeb2moIBH6SpsULFtHs1lTYPRYSALVao4EMKBR+CNEVF0RfB5C5KHiI+9Da22IIIhYgp5EVEaulDEISrVCEPFVNsMZeIVmxrAj4UKm1ud28/Z7693fuTy17vLoUu33zfzPfNzPfbubnZMfCQPRsCaCmdHMqnzaMb8W5tA8pnzHd9wgyIpoVvF1RbgHLD6FSKxkMQCjSSm0AilFtZ2wL0RLf5FhG2hhcTsL2nYA6Fcitry4ByHB1f0diaS30az7URpZYBVUZHActCJXC97USpJUC5mugYUFkiOlECBLQRpZYAPb7FHCIKckcic3PFPXN3tfAFlLpdAtVylJoGJNEhopHSxZDoHJjGav8pMBg6hfBpMUpNA+rZYr7Kd6aYoIBliY7wQncd53S7UaoLKMf/kqU0tuXTiRel2C1mzE/z6eRsPpNcUoQpuVwojI7wQrVRUj6mxIZtL2gfXETF529jndtFvx5pQDlOUi7/GTY8x/RLzz3zjk/Jv0HG9wB9pkDvgXAIQC+BgsLH+VIZHT7TozJKJd1etn1F+2Bf4tNQ/p/8ovcW0slfFzPJr5k+FgziQAPiv/BRLv9ZNhxk2gtQJ+KfG2TQG5I7tWoSJUU0zPvXmWIGdRJhtwKOMI33dJuvi7IGxA44IUUsEystA+pHzokpRf4Yy4Oer/pvrTibLdt5cmfW+aasXc2lbOc86zzl3XG6ikU8yxcfAfkj7G9aQV3k9d9qC5aI9J4GZGWdrzhDJ3g7GqQwf2vFfcmadN9MZT1bLun7xJ2vF5XIqIbp+xz/PXPCuSrgrax30rLdY/+suC9D0eUqVYUJjYE3NSBeYU06H4EPhNfEOcNhvHDtHTyi5Q2YxJf45LSQfAw88p367kDiMlJiZNEHrCB8QHQw0bVpVhwFcuuz+Eh0mbMAHUT48F36zlDmNYoQ83qIgiKMaUFPakBA5d/HY1psYRLbEpiByJyLq9wVySVmDSDZT2UdW8lfXQRNagCJ5KU/PkS3FpuYtA3bAhSBEd9WtnASdZ66gEQvZRdOE9TbCvBEZkq5RfNbXpsaJZuwsnvEPsX3ek7WBSQGO233TIeC1BTIw+B2y9okcV0LLMSX+Ayk+nMsIDHxfP+mrEIEWpC1KVJlG5/8vxrZNgRkdFBfhZOrFfz9saTmy4q0p8zX5xoC4tqkf39tTn7TgJRS5agSyr60w7VTQ0BcAqK88Ysd+VoXS6OJF/iDzJ2AeUn42nPfx8/RnkKUT1jnaQiIFCJA6KAoQosfmM9xS5HzDeNiUHlpQHgGd46/5NFP4xpeOUKVvloBdG0UW0EUFERuN3ZlV68vjW56eoFbBuXTnALtX+OXMAjQfAhszyRu8Ac6+HgTPXoljW2IeYyYMySNTfKmWkUR3c5nzC+Lhr9A3DLoTZ4UIHVqmi+Vxm2Vt4KhgWFObPiluHMItjuRsAKu/hwLSMGPkpBBcJdHwxQ2aIG/mSLRLst2jlncFXCrsY+3K4oncV9FUsciP/xi5RRg5drRABDVTUIV9DR7GchrfdnC76FTaTV477DHfRPvVQBjqTSqcrK0V7nEAiIojkpZXYAYhr8/ZbsHLNu9Uj6p5vq4b7Js53CH4cv3a67qlFDlEzVPLCClMA1gVQGXDdAhAbLjuPcD793X6D3u/cTAnmf7Qa5n87x6vM7EGRtxh5wXZ9nh5pTt7NthF76L0407Y/vz1qTTz6tpTbpn43RjAcUZPqizhw7Q/wAAAP//g2rm9QAAAAZJREFUAwDSu/VY/0/HswAAAABJRU5ErkJggg==";
const _imports_3 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAADvElEQVR4AbRUXWgcVRT+zt3NTpAqpD/Big+JSQvarCBV8A8aNY3dlD40an1QnyKJEndBKuhLIZAXBUHdrdCU1vdWmxYkmRQLrvgD/iJNrH8pVEHEGmOhvzO7O6fn3OxsZzJLyEuHOfee853vzHfn3jNjcJOvVQl8N7y1xdv/5JZKcWefmvfOzrs/HetNr2ZtKwpUirltXmngaDbbvghOzQXEn6ghzWceXnvLolccOFIp5R5ZSaipAE/sWu+VcpMBUVmKnwFoDZZfhFtB2BOAvhChY1qznKJxQoCLuS7Pq34L0G4kLuYEpABhUGu0VsOoxQR0FR5wiog6oqSIP8gcHBKZKTCfjuDQGq3VZ0TxmIDv1SaUGCUAfIKZ35X5h0z1qmwZbTLgfQz6Js6DFfH96kFEroaAPSx51UjOuvLwBQR8wMm7W+nV8gUQ3jrxuSur505LSAy0W5sjhBsCAVMhBKMzkXkRhl5STDoqK3P3rm0Dd7656PYT8xAYvmCxW5pjNASsgPa5ADmxpjcxlW2C+WkCFQ3zL2+0be/KFNwPCDhgc7GBc/Vnwgpke9o3QdsuRqoHjMCrXPnSRkR3yVmw9dPGzgy+YOPYQGuy967frJAVMAju0KC58dxtr5UXNOfkp1/IpGu3Zwx1to6enPfe6+9hopc1t9xMgI2KGR1WMlmh3Z7K/h0PyRn86lVT45Ua2zZmSg3JFm1Yqd4KBAZ/J0iMq4JdIYYVCGqmF8BmAg3L13tEfJxd/ON1OeQmWwQEqfRfyjE6zJ5e+A3gS+o3jHBs/r9zbfP//zmlGJngvMxfC68CBB+Jjy1jZ3x5w6QA4+JX/17+XTlW4P6D30sRuQqEJoX93es6Dne3ddjuyuRnDssZPOjk3UxrYWav8vxi7r7kh6kZuI+NlavqWQHrML+vc2iyFe3iP88UPM6l/s5rpdyE/Gs2+KUdQ3IeT1wr5vYGhBnhJG5DXAzBhkBLwf0M4ONh4sZsHJ/Tz0lT/uiD+hjmUMBG/1dv1xdxg6oeY7Il7y61tcQNAfGRyaSH5ddwTv3QiDAi38h4AOyTBYyHeLNZazNOaiSaiwnQyMfa731KjJLUJ6KNIOpSv5nVa/rqz2hQYgKKthbcs46TfkDab1Lj1Rkf1xqtXc5PCChBV+EUpp8y4EdF6KjYRcXjZtv6Q/kv9UpnDWpNPL8UNRVYSgF6WCL07OzcP+tg6B7DtF0NVOuZnT2/1slP71lqjrAiOZsklET0O3FGp35uKUydUnNeOfmTYklmErkOAAD//59Dt5UAAAAGSURBVAMAPxB0QD+D3YsAAAAASUVORK5CYII=";
const _imports_4 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEeUlEQVR4AaxUW0xcVRRd5zBTXoOpSGGGh60CDfLQYttA8VEjTVqtREJ8tIA20Q81MeHHROlHNX5QY+xHP0zqh8Y0Vqy1Bq3EKApaaoMpllqoVF6FBpgZXtOBGWZghnvc+zJzGQqStHpy9z3nrLP3Wmf23nMl1hjWGGyyJaDWZhFNVouwWy0yuGhi1EZYSgLeSonBPWtQYFUBWww2EuEpmGQ/IOsgxC4hhFUIRC2asDEmIQ8Lk+yzWmT9vwmtELDFo0qZRZcQ4hkhVr8AIgb7kO0TZnE5JR6VEUf6cplASoKshZSfCQiLfnoLL46RUp7QOSLiDAFWp01dxNltLZkjOR5V4WDaA5w/IcVHYfC/zlKKYzaqI/PoAlSoOv6JDLDlZybh5fJCvPPaLhx5swKHXi/Dk6Vb+WiF7XgwG48W5y3DmUuZxAcMSr49LZ4j05/NGeuxNTsJvYNOHP/2Ao7Vt6Cjsw8P59tQvnu77hN+FT+wCQcqivTzMLY0iwpucwkznqcukAiNLVl3YXhiFmcvjWJgxI3e6y6c+bUbbZf7UZRrC3kBBdlWvFC+DbXvn8aMd87AwwvmFGbsl1KJ0jC4ziQRaxYYc/vCkDFfH51CfDRgkgKZ6evx4tOFePtoI1zTK32NICUelwowEkiFxnxQAzRCDS8ijRIo3JyC7p5hpCVbULknD0c+OYuJG2uQUzyx5EtAJCM0BM3zAQ3bclNx4KkCvESFrqkuQU1lCZIT49H4Wx/Kd2ah7a9xOKa85A3cm34n3q3Zi6OHKvHYjlwdW3qJDSSwtOVVIBBEV68dv1wYQHNbLxpbunDuYj+8s0GUluTgVFM3iu5LRkFOOnhUPZGL46fP470PG1C9Nw+xMWaGDSMBNW7saBFc0DDh9mPI6cWgw4O+kWn8fsWB78//DesdUZgNAB83/IGyhzYiN9OKMy1X0TfswjilyzV5Q/9YEU3oUWNUMnSFdlCUNE4T/eXDkDG7pufgcE4iNtoE+6QPn37TgT3FGZiek+CYfbvz0XpxCB7fvBFD+BU6Vc1hZC6wgICKQtbdG8KQMWfQt4RFxkK5H6VWPvlDF6LFPMoeycSUa4baucfw54Um1M9SBVBPN6fWYQjoHJhA3DoTSouysCUnjSwVJQWpSEuMw6WBSSxEdNjIhI+KH6f7/3ltBjZrEqKk1Il0zgBOSocfg4D6GqFhn/Khub0PbvcMEswaLGQ+/xzausf0moTc9MlE7UsZg8frxfbsBOwsSETMukUBcvjS6cc1fSeC6g0F5SFQf9zeINqvOtHaace5Tgc6eicxNbOUW92JXsEFhR/b7fiubRgNrYOob+qB1x8Ec6mgdpBcoAvY/RgSmnqVgf/DlKZe4dszly7AC7sXJzQNuirvb9eYgzr883C8IcCA06sd1jStin8i72/F9BhNq2aOyLhlAnzA6iqg7qcu+ILM6C4+W83YRyn1lQiofM7CzT4rBNiB8+fwaPupUFkatFoo9ROR2IlsYdGUgzE6O4iglunwqGe5jhx7s/0DAAD//+p7lB4AAAAGSURBVAMAF5S6FmtI5wcAAAAASUVORK5CYII=";
const _hoisted_1 = {
  class: "bk-page"
};
const _hoisted_2 = {
  class: "bk-content pt-[86px] px-[16px] pb-[24px] max-w-[800px] mx-auto"
};
const _hoisted_3 = {
  class: "bk-lp"
};
const _hoisted_4 = {
  class: "flex items-center gap-[35px] mb-[20px]"
};
const _hoisted_5 = {
  class: "stat-card"
};
const _hoisted_6 = {
  class: "stat-label"
};
const _hoisted_7 = {
  class: "stat-value"
};
const _hoisted_8 = {
  class: "stat-card"
};
const _hoisted_9 = {
  class: "stat-label"
};
const _hoisted_10 = {
  class: "stat-value token-detail-value--green"
};
const _hoisted_11 = {
  class: "bk-lp__row"
};
const _hoisted_12 = {
  class: "bk-lp__col"
};
const _hoisted_13 = {
  class: "bk-lp__sublabel"
};
const _hoisted_14 = {
  class: "bk-lp__subvalue"
};
const _hoisted_15 = {
  class: "bk-lp__col"
};
const _hoisted_16 = {
  class: "bk-lp__sublabel"
};
const _hoisted_17 = {
  class: "bk-lp__subvalue bk-lp__subvalue--green"
};
const _hoisted_18 = {
  class: "bk-lp__col"
};
const _hoisted_19 = {
  class: "bk-lp__sublabel"
};
const _hoisted_20 = {
  class: "bk-lp__subvalue"
};
const _hoisted_21 = {
  class: "bk-section-title"
};
const _hoisted_22 = {
  class: "bk-economic"
};
const _hoisted_23 = {
  class: "bk-economic__card"
};
const _hoisted_24 = {
  class: "bk-economic__header"
};
const _hoisted_25 = {
  class: "bk-economic__sublabel"
};
const _hoisted_26 = {
  class: "bk-economic__value"
};
const _hoisted_27 = {
  class: "bk-economic__daily"
};
const _hoisted_28 = {
  class: "bk-economic__daily-item"
};
const _hoisted_29 = {
  class: "bk-economic__daily-label"
};
const _hoisted_30 = {
  class: "bk-economic__daily-val bk-economic__daily-val--red"
};
const _hoisted_31 = {
  class: "bk-economic__card"
};
const _hoisted_32 = {
  class: "bk-economic__header"
};
const _hoisted_33 = {
  class: "bk-economic__sublabel"
};
const _hoisted_34 = {
  class: "bk-economic__value"
};
const _hoisted_35 = {
  class: "bk-economic__daily"
};
const _hoisted_36 = {
  class: "bk-economic__daily-item"
};
const _hoisted_37 = {
  class: "bk-economic__daily-label"
};
const _hoisted_38 = {
  class: "bk-economic__daily-val bk-economic__daily-val--green"
};
const _hoisted_39 = {
  class: "bk-community mt-20px"
};
const _hoisted_40 = {
  class: "bk-community__identity"
};
const _hoisted_41 = {
  class: "bk-community__top"
};
const _hoisted_42 = {
  class: "bk-community__cell"
};
const _hoisted_43 = {
  class: "bk-community__label"
};
const _hoisted_44 = {
  class: "bk-community__identity-wrap"
};
const _hoisted_45 = {
  key: 0,
  class: "bk-community__badge"
};
const _hoisted_46 = {
  class: "bk-community__gen"
};
const _hoisted_47 = {
  class: "bk-community__cell"
};
const _hoisted_48 = {
  class: "bk-community__label text-right"
};
const _hoisted_49 = {
  class: "bk-community__value text-right"
};
const _hoisted_50 = {
  class: "bk-community__subcards"
};
const _hoisted_51 = {
  class: "bk-community__subcard"
};
const _hoisted_52 = {
  class: "bk-community__label"
};
const _hoisted_53 = {
  class: "bk-community__value"
};
const _hoisted_54 = {
  class: "bk-community__subcard"
};
const _hoisted_55 = {
  class: "bk-community__label"
};
const _hoisted_56 = {
  class: "bk-community__value"
};
const _hoisted_57 = {
  class: "bk-rewards-section"
};
const _hoisted_58 = {
  class: "bk-reward-unified-card"
};
const _hoisted_59 = {
  class: "bk-reward-unified__header"
};
const _hoisted_60 = {
  class: "flex items-center gap-12px"
};
const _hoisted_61 = {
  class: "bk-reward-unified__title"
};
const _hoisted_62 = {
  class: "flex justify-between mt-10px"
};
const _hoisted_63 = {
  class: "text-#000"
};
const _hoisted_64 = {
  class: "bk-reward-unified__list"
};
const _hoisted_65 = {
  class: "bk-reward-bk2-row"
};
const _hoisted_66 = {
  class: "bk-reward-bk2-card"
};
const _hoisted_67 = {
  class: "bk-reward-bk2__header"
};
const _hoisted_68 = {
  class: "bk-reward-bk2__name"
};
const _hoisted_69 = {
  class: "bk-reward-bk2__value"
};
const _hoisted_70 = {
  class: "bk-reward-bk2__amount bk-reward-bk2__amount--highlight"
};
const _hoisted_71 = {
  class: "bk-reward-bk2__header"
};
const _hoisted_72 = {
  class: "bk-reward-bk2__name"
};
const _hoisted_73 = {
  class: "bk-reward-bk2__value"
};
const _hoisted_74 = {
  class: "bk-reward-bk2__amount bk-reward-bk2__amount--highlight"
};
const _hoisted_75 = ["disabled"];
const _hoisted_76 = {
  class: "bk-reward-unified__item"
};
const _hoisted_77 = {
  class: "bk-reward-unified__item-header"
};
const _hoisted_78 = {
  class: "bk-reward-unified__name"
};
const _hoisted_79 = {
  class: "bk-reward-unified__stats bk-reward-unified__stats--single"
};
const _hoisted_80 = {
  class: "bk-reward-unified__stat"
};
const _hoisted_81 = {
  class: "bk-reward-unified__stat-value bk-reward-unified__stat-value--highlight"
};
const _hoisted_82 = {
  class: "bk-reward-unified__item-header"
};
const _hoisted_83 = {
  class: "bk-reward-unified__name"
};
const _hoisted_84 = {
  class: "bk-reward-unified__stats bk-reward-unified__stats--single"
};
const _hoisted_85 = {
  class: "bk-reward-unified__stat"
};
const _hoisted_86 = {
  class: "bk-reward-unified__stat-value bk-reward-unified__stat-value--highlight"
};
const _hoisted_87 = ["disabled"];
const _hoisted_88 = {
  class: "bk-reward-bk2-card mt-10px"
};
const _hoisted_89 = {
  class: "bk-reward-bk2__header"
};
const _hoisted_90 = {
  class: "bk-reward-bk2__name"
};
const _hoisted_91 = {
  class: "bk-reward-bk2__value"
};
const _hoisted_92 = {
  class: "bk-reward-bk2__amount bk-reward-bk2__amount--highlight"
};
const _hoisted_93 = ["disabled"];
const _hoisted_94 = {
  class: "bk-section-title"
};
const _hoisted_95 = {
  class: "bk-earnings"
};
const _hoisted_96 = {
  class: "bk-earnings__card"
};
const _hoisted_97 = {
  class: "bk-earnings__label"
};
const _hoisted_98 = {
  class: "bk-earnings__value bk-earnings__value--orange"
};
const _hoisted_99 = {
  class: "bk-earnings__card"
};
const _hoisted_100 = {
  class: "bk-earnings__label"
};
const _hoisted_101 = {
  class: "bk-earnings__value"
};
const _hoisted_102 = {
  class: "bk-claim"
};
const _hoisted_103 = {
  class: "bk-claim__card"
};
const _hoisted_104 = {
  class: "bk-claim__label"
};
const _hoisted_105 = {
  class: "bk-claim__amount"
};
const _hoisted_106 = {
  class: "bk-claim__value"
};
const _hoisted_107 = ["disabled"];
const _hoisted_108 = {
  class: "bk-claim__tip"
};
const _hoisted_109 = {
  class: "bk-claim__tip-text text-#64748b text-12px"
};
const _hoisted_110 = {
  class: "bk-claim__card"
};
const _hoisted_111 = {
  class: "bk-claim__label"
};
const _hoisted_112 = {
  class: "bk-claim__amount"
};
const _hoisted_113 = {
  class: "bk-claim__value bk-claim__value--orange"
};
const _hoisted_114 = ["disabled"];
const _hoisted_115 = {
  class: "bk-claim__tip"
};
const _hoisted_116 = {
  class: "bk-claim__tip-text text-#64748b text-12px"
};
const _hoisted_117 = {
  class: "bk-vote-card mt-10px"
};
const _hoisted_118 = {
  class: "bk-vote-card__icon"
};
const _hoisted_119 = {
  class: "bk-vote-card__info"
};
const _hoisted_120 = {
  class: "bk-vote-card__title"
};
const _hoisted_121 = {
  class: "bk-vote-card__desc"
};
const _hoisted_122 = {
  class: "bk-vote-card__arrow"
};
const _hoisted_123 = {
  class: "bk-reward-bk2-row mt-10px"
};
const _hoisted_124 = {
  class: "bk-reward-bk2-card"
};
const _hoisted_125 = {
  class: "bk-reward-bk2__header"
};
const _hoisted_126 = {
  class: "bk-reward-bk2__name"
};
const _hoisted_127 = {
  key: 0
};
const _hoisted_128 = {
  class: "bk-reward-bk2__value"
};
const _hoisted_129 = {
  class: "bk-reward-bk2__amount bk-reward-bk2__amount--highlight"
};
const _hoisted_130 = ["disabled"];
const _hoisted_131 = {
  class: "bk-reward-bk2-card"
};
const _hoisted_132 = {
  class: "bk-reward-bk2__header"
};
const _hoisted_133 = {
  class: "bk-reward-bk2__name"
};
const _hoisted_134 = {
  class: "bk-reward-bk2__value"
};
const _hoisted_135 = {
  class: "bk-reward-bk2__amount bk-reward-bk2__amount--highlight"
};
const _hoisted_136 = ["disabled"];
const _hoisted_137 = {
  class: "bk-rewards-header"
};
const _hoisted_138 = {
  class: "bk-section-title"
};
const _hoisted_139 = {
  class: "bk-rewards__filters"
};
const _hoisted_140 = ["onClick"];
const _hoisted_141 = {
  class: "bk-rewards__list"
};
const _hoisted_142 = {
  class: "bk-rewards__badge"
};
const _hoisted_143 = {
  key: 0,
  src: _imports_3,
  alt: "BTC",
  class: "w-24px h-24px"
};
const _hoisted_144 = {
  key: 1,
  src: _imports_4,
  alt: "BK2",
  class: "w-24px h-24px"
};
const _hoisted_145 = {
  class: "bk-rewards__info"
};
const _hoisted_146 = {
  class: "bk-rewards__type"
};
const _hoisted_147 = {
  class: "bk-rewards__time"
};
const _hoisted_148 = {
  key: 0,
  class: "bk-rewards__footer text-center text-#000 text-12px mt-10px"
};
const _hoisted_149 = {
  key: 0
};
const _hoisted_150 = {
  key: 1
};
const CLAIM_THROTTLE_MS = 2e3;
const REWARD_FILTER_NODE = "NODE";
const REWARD_FILTER_BTC = "BTC";
const REWARD_FILTER_BK2 = "BK2";
const REWARD_FILTER_S1_S2 = "S1_S2";
const REWARD_FILTER_TREASURE = "TREASURE";
const _sfc_main = {
  __name: "bkData",
  setup(__props) {
    const router = useRouter();
    const useAddressCounter = useAddressCounterStore();
    const {
      t
    } = useI18n();
    const {
      formatStringWithPlaceholder,
      satoshiToBTC,
      btcToSatoshi,
      BTCCharge,
      ModelContract,
      getSixDecimalPlaces
    } = useWeb3();
    const FROMATNUMBER = formatNumber;
    computed(() => {
      const addr = useAddressCounter.userPrincipal || "0x8A1234567890abcdef1234567890abcdef9b3F";
      if (addr.length <= 10) return addr;
      return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
    });
    const loading = ref(false);
    const gettokenInfo = ref({});
    const lpData = ref({
      totalValue: "0",
      addressCount: "0",
      myRatio: "0",
      myAmount: "0"
    });
    const liquidityInfo = ref({
      addBtcAmount: 0,
      removeBtcAmount: 0,
      highestPrice: 0,
      lowestPrice: 0,
      openingPrice: 0
    });
    const getLiquidity = async () => {
      loading.value = true;
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getLiquidityPoolsStatistics(canisterId);
      if (Result) {
        const toBtcDisplay = (val) => {
          if (val === void 0 || val === null) return "0";
          const n = typeof val === "bigint" ? Number(val) : Number(val);
          if (!Number.isFinite(n)) return "0";
          const fixed = satoshiToBTC(n, 8);
          return fixed.replace(/\.?0+$/, "") || "0";
        };
        liquidityInfo.value.addBtcAmount = toBtcDisplay(Result.addBtcAmount);
        liquidityInfo.value.removeBtcAmount = toBtcDisplay(Result.removeBtcAmount);
        liquidityInfo.value.highestPrice = Result.highestPrice;
        liquidityInfo.value.lowestPrice = Result.lowestPrice;
        liquidityInfo.value.openingPrice = Result.openingPrice;
        loading.value = false;
      } else {
        loading.value = false;
        ElMessage({
          message: Result.err,
          type: "warning"
        });
      }
    };
    const myLpAmountRaw = ref(0);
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
    const economicData = ref({
      burnTotal: "0",
      burnToday: "0",
      burnYesterday: "0",
      releaseTotal: "0",
      releaseToday: "0",
      releaseYesterday: "0"
    });
    const formatSatoshiStat = (value) => {
      const raw = Number(value ?? 0);
      if (!Number.isFinite(raw) || raw <= 0) return "0";
      return FROMATNUMBER(satoshiToBTC(raw));
    };
    const communityData = ref({
      teamCount: "1,245",
      // bigArea: '5,200,000.00',
      // smallArea: '2,450,000.00',
      bigArea: "0",
      smallArea: "0",
      nodeReward: "0"
    });
    const createEmptyRewardSummary = () => ({
      claimedAmount: "0",
      claimedCount: 0,
      failedAmount: "0",
      pendingAmount: "0",
      totalAmount: "0",
      displayAmount: "0",
      totalDisplayAmount: "0",
      claimedDisplayAmount: "0",
      failedDisplayAmount: "0"
    });
    const createDefaultRewardsState = () => ({
      node: createEmptyRewardSummary(),
      nodeBk2: createEmptyRewardSummary(),
      lpAll: createEmptyRewardSummary(),
      prizePool: createEmptyRewardSummary(),
      milestone: createEmptyRewardSummary(),
      treasure: createEmptyRewardSummary()
    });
    const rewardsData = ref(createDefaultRewardsState());
    const zoneIdentity = ref({
      principal: "",
      btcAddress: "",
      is1: false,
      is2: false,
      parentPrincipal: "",
      bigZone: "0",
      smallZone: "0",
      profitLevel: 0
    });
    const isSuperNode = ref(false);
    const nodeRewardsClaimLoading = ref({
      node: false,
      nodeBk2: false,
      lpAll: false,
      prizePool: false,
      milestone: false,
      treasure: false
    });
    const earningsData = ref({
      btcTotal: "0",
      dividendBtc: "0"
    });
    const route = useRoute();
    const myObject = route.query.id || "";
    const canisterId = Principal.fromText(myObject);
    const getDetails = async () => {
      loading.value = true;
      let ModelContractActor = await ModelContract();
      let Result = await ModelContractActor.getTokenInfoExtendedByCID({
        cid: canisterId
      });
      gettokenInfo.value = Result[0];
    };
    const fetchZoneIdentity = async () => {
      try {
        const principal = useAddressCounter.userPrincipal;
        if (!principal) return;
        const res = await getData(`/v1/zone-performance/identity?principal=${encodeURIComponent(principal)}`);
        if (!res) return;
        zoneIdentity.value = {
          principal: res.principal ?? principal,
          btcAddress: res.btcAddress ?? "",
          is1: Boolean(res.is1),
          is2: Boolean(res.is2),
          bigZone: res.bigZone ?? "0",
          smallZone: res.smallZone ?? "0",
          profitLevel: Number(res.profitLevel ?? 0),
          parentPrincipal: res.parentPrincipal ?? "",
          teamTotalUsers: res.teamTotalUsers ?? "0"
        };
      } catch (e) {
      }
    };
    const userPrincipal = ref("");
    const getValidDynamicDividendGenerations = async () => {
      try {
        if (!useAddressCounter.userPrincipal) return;
        const principal = Principal.fromText(useAddressCounter.userPrincipal);
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.getValidDynamicDividendGenerations({
          user: [principal]
        });
        userPrincipal.value = result.ok;
      } catch (e) {
      }
    };
    const claimableBk2Lp = ref("0");
    const claimableDividendBtc = ref("0");
    const claimLoading = ref({
      bk2: false,
      btc: false
    });
    const claimCooldown = ref({
      bk2: false,
      btc: false
    });
    const decimalDisplayToSatoshi = (value) => {
      const normalized = String(value ?? "0").trim();
      if (!normalized) return 0;
      const negative = normalized.startsWith("-");
      const unsignedValue = negative ? normalized.slice(1) : normalized;
      const [integerPart = "0", decimalPart = ""] = unsignedValue.split(".");
      const safeIntegerPart = integerPart.replace(/\D/g, "") || "0";
      const safeDecimalPart = decimalPart.replace(/\D/g, "");
      const satoshi = Number(safeIntegerPart) * 1e8 + Number((safeDecimalPart + "00000000").slice(0, 8));
      return negative ? -satoshi : satoshi;
    };
    const combinedClaimableBk2Lp = computed(() => {
      var _a;
      const contractAmount = decimalDisplayToSatoshi(claimableBk2Lp.value);
      const lpAllPendingAmount = decimalDisplayToSatoshi((_a = rewardsData.value.lpAll) == null ? void 0 : _a.displayAmount);
      const total = contractAmount + lpAllPendingAmount;
      return formatBk2Claimable(total);
    });
    const combinedClaimableBk2AllLp = computed(() => {
      var _a;
      const contractAmount = decimalDisplayToSatoshi(earningsData.value.btcTotal);
      const lpAllAmount = decimalDisplayToSatoshi((_a = rewardsData.value.lpAll) == null ? void 0 : _a.totalDisplayAmount);
      const total = contractAmount + lpAllAmount;
      return formatBk2Claimable(total);
    });
    const hasClaimableBk2Lp = computed(() => Number(combinedClaimableBk2Lp.value) > 0);
    const hasClaimableDividendBtc = computed(() => Number(claimableDividendBtc.value) > 0);
    const startClaimCooldown = (key) => {
      claimCooldown.value = {
        ...claimCooldown.value,
        [key]: true
      };
      setTimeout(() => {
        claimCooldown.value = {
          ...claimCooldown.value,
          [key]: false
        };
      }, CLAIM_THROTTLE_MS);
    };
    const onClaimBk2Lp = async () => {
      if (!hasClaimableBk2Lp.value) {
        ElMessage.warning(_t18("bk_39", {
          t
        }));
        return;
      }
      if (claimLoading.value.bk2) return;
      const contractClaimableAmount = Number(claimableBk2Lp.value);
      if (contractClaimableAmount > 0) {
        if (!useAddressCounter.userPrincipal) {
          ElMessage.warning(_t18("bk_38", {
            t
          }));
          return;
        }
        const password = await requestPayPassword();
        if (!password) return;
        claimLoading.value.bk2 = true;
        try {
          const ModelContractActor = await ModelContract();
          const result = await ModelContractActor.claimBk2LpReward({
            password
          });
          if (result && typeof result === "object" && "ok" in result) {
            const amount = formatBk2Claimable(result.ok);
            ElMessage.success(`${_t18("bk_36", {
              t
            })} ${amount} BK2`);
            claimableBk2Lp.value = "0";
            getBk2List();
            fetchRewardStatistics();
          } else if (result && typeof result === "object" && "err" in result) {
            ElMessage.warning(formatPasswordResultError(result.err, t) || _t18("bk_40", {
              t
            }));
          } else {
            ElMessage.warning(_t18("bk_40", {
              t
            }));
          }
        } catch (e) {
          ElMessage.warning((e == null ? void 0 : e.message) || _t18("bk_40", {
            t
          }));
        } finally {
          claimLoading.value.bk2 = false;
        }
        return;
      }
      claimLoading.value.bk2 = true;
      try {
        await onClaimReward("lpAll");
      } finally {
        claimLoading.value.bk2 = false;
      }
    };
    const onClaimDividendBtc = async () => {
      if (!useAddressCounter.userPrincipal) {
        ElMessage.warning(_t18("bk_38", {
          t
        }));
        return;
      }
      if (!hasClaimableDividendBtc.value) {
        ElMessage.warning(_t18("bk_41", {
          t
        }));
        return;
      }
      if (claimLoading.value.btc || claimCooldown.value.btc) return;
      const password = await requestPayPassword();
      if (!password) return;
      claimLoading.value.btc = true;
      startClaimCooldown("btc");
      try {
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.claimBk2DynamicDividendBtc({
          password
        });
        if (result && typeof result === "object" && "ok" in result) {
          const amount = formatBtcClaimable(result.ok);
          ElMessage.success(`${_t18("bk_36", {
            t
          })} ${amount} ckBTC`);
          claimableDividendBtc.value = "0";
          getBk2List();
          fetchRewardStatistics();
        } else if (result && typeof result === "object" && "err" in result) {
          ElMessage.warning(formatPasswordResultError(result.err, t) || _t18("bk_40", {
            t
          }));
        } else {
          ElMessage.warning(_t18("bk_40", {
            t
          }));
        }
      } catch (e) {
        ElMessage.warning((e == null ? void 0 : e.message) || _t18("bk_40", {
          t
        }));
      } finally {
        claimLoading.value.btc = false;
      }
    };
    const rewardFilters = [{
      labelKey: "reward_type_treasure",
      value: REWARD_FILTER_TREASURE
    }, {
      labelKey: "bk_55",
      value: REWARD_FILTER_BK2
    }, {
      labelKey: "bk_56",
      value: REWARD_FILTER_BTC
    }, {
      labelKey: "bk_57",
      value: REWARD_FILTER_NODE
    }, {
      labelKey: "bk_66",
      value: REWARD_FILTER_S1_S2
    }];
    const activeFilter = ref(REWARD_FILTER_BK2);
    const rewardList = ref([]);
    const rewardPageSize = ref(20);
    const rewardOffset = ref(0);
    const rewardHasMore = ref(true);
    const rewardLoading = ref(false);
    const rewardTypeLabelMap = {
      DynamicDividend: _t18("reward_type_dynamic_dividend"),
      LpReward: _t18("reward_type_lp"),
      NewLpReward: _t18("reward_type_new_lp"),
      lp_all: _t18("reward_type_lp"),
      node_reward_pool: _t18("reward_type_node"),
      NodeReward: _t18("reward_type_node"),
      "节点奖励": _t18("reward_type_node"),
      node_bk2: _t18("bk_64"),
      nodeBk2: _t18("bk_64"),
      prize_pool: _t18("reward_type_prize_pool"),
      prizePool: _t18("reward_type_prize_pool"),
      milestone: _t18("reward_type_milestone"),
      treasure: _t18("reward_type_treasure"),
      node: _t18("reward_type_node_dividend"),
      lp: _t18("reward_type_lp"),
      lp_dynamic: _t18("reward_type_dynamic_dividend")
    };
    const rewardStatusLabelMap = {
      pending: _t18("reward_status_pending"),
      failed: _t18("reward_status_failed"),
      success: _t18("reward_status_success")
    };
    const getVariantKey = (variant) => {
      if (!variant || typeof variant !== "object") return "";
      return Object.keys(variant)[0] || "";
    };
    const getRewardTypeLabel = (rewardTypeKey) => {
      return rewardTypeLabelMap[rewardTypeKey] || rewardTypeKey || "--";
    };
    const getRewardStatusLabel = (status) => {
      return rewardStatusLabelMap[status] || status || " ";
    };
    const parseNodeRewardTime = (value) => {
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
    const normalizeTimestampToMs = (timestamp) => {
      const value = Number(timestamp || 0);
      if (!Number.isFinite(value) || value <= 0) return 0;
      if (value > 1e15) return Math.floor(value / 1e6);
      if (value > 1e12) return value;
      if (value > 1e9) return value * 1e3;
      return value;
    };
    const formatRewardAmount = (amount, rewardTokenType) => {
      const tokenType = getVariantKey(rewardTokenType);
      const raw = typeof amount === "bigint" ? Number(amount) : Number(amount || 0);
      if (!Number.isFinite(raw) || raw <= 0) return "0";
      const normalizedAmount = raw / 1e8;
      const trimZeros = (num, decimals = 8) => {
        const fixed = num.toFixed(decimals);
        return fixed.replace(/\.?0+$/, "") || "0";
      };
      if (tokenType === "BTC") {
        return trimZeros(normalizedAmount, 8);
      }
      if (normalizedAmount >= 1) {
        return trimZeros(normalizedAmount, 2);
      }
      return trimZeros(normalizedAmount, 8);
    };
    const getRewardTokenTypeParam = () => {
      if (activeFilter.value === REWARD_FILTER_BTC) return [{
        BTC: null
      }];
      if (activeFilter.value === REWARD_FILTER_BK2) return [{
        BK2: null
      }];
      return [];
    };
    const filteredRewards = computed(() => {
      if (activeFilter.value === REWARD_FILTER_BTC) {
        return rewardList.value.filter((item) => item.type === "BTC");
      }
      if (activeFilter.value === REWARD_FILTER_BK2) {
        return rewardList.value.filter((item) => item.type === "BK2");
      }
      if (activeFilter.value === REWARD_FILTER_S1_S2) {
        return rewardList.value.filter((item) => item.rewardTypeKey === "prize_pool" || item.rewardTypeKey === "prizePool" || item.rewardTypeKey === "milestone");
      }
      if (activeFilter.value === REWARD_FILTER_TREASURE) {
        return rewardList.value.filter((item) => item.rewardTypeKey === "treasure");
      }
      return rewardList.value;
    });
    const loadNodeRewardRecords = async (isLoadMore = false) => {
      try {
        const address = useAddressCounter.userBTCAddress;
        if (!address) {
          rewardList.value = [];
          rewardHasMore.value = false;
          return;
        }
        const page = Math.floor(rewardOffset.value / rewardPageSize.value) + 1;
        const params = new URLSearchParams({
          address,
          page: String(page),
          pageSize: String(rewardPageSize.value)
        });
        if (activeFilter.value === REWARD_FILTER_BK2) {
          params.set("rewardType", "lp_all");
        } else if (activeFilter.value === REWARD_FILTER_S1_S2) {
          params.set("rewardType", "prize_pool");
        } else if (activeFilter.value === REWARD_FILTER_TREASURE) {
          params.set("rewardType", "treasure");
        }
        const url = `/v1/rewards/user?${params.toString()}`;
        const res = await getData(url);
        const data = res || {};
        const records = data.records || [];
        const total = Number(data.total ?? 0);
        const getTokenTypeByRewardType = (rewardType) => {
          if (rewardType === "node") return "BTC";
          if (rewardType === "prize_pool" || rewardType === "prizePool" || rewardType === "milestone" || rewardType === "treasure" || rewardType === "node_bk2" || rewardType === "nodeBk2") return "BK2";
          return "BK2";
        };
        const formatAmountByTokenType = (amount, tokenType) => {
          const raw = Number(amount ?? 0);
          if (!Number.isFinite(raw) || raw <= 0) return "0";
          const normalized = raw / 1e8;
          const fixed = normalized.toFixed(8);
          return fixed.replace(/\.?0+$/, "") || "0";
        };
        const mapped = records.map((item) => {
          const tokenType = getTokenTypeByRewardType(item.rewardType);
          return {
            type: tokenType,
            rewardTypeKey: item.rewardType,
            status: item.status,
            time: parseNodeRewardTime(item.createdAt || item.updatedAt || item.createTime || item.time),
            amount: formatAmountByTokenType(item.amount, tokenType)
          };
        });
        if (isLoadMore) {
          rewardList.value = [...rewardList.value, ...mapped];
        } else {
          rewardList.value = mapped;
        }
        rewardOffset.value += mapped.length;
        rewardHasMore.value = total > 0 ? rewardOffset.value < total : mapped.length >= rewardPageSize.value;
      } catch (error) {
        rewardList.value = [];
        rewardHasMore.value = false;
        throw error;
      }
    };
    const formatBk2Claimable = (nat) => {
      const raw = typeof nat === "bigint" ? Number(nat) : Number(nat ?? 0);
      if (!Number.isFinite(raw) || raw <= 0) return "0";
      const normalized = raw / 1e8;
      if (normalized >= 1) return normalized.toFixed(2);
      return normalized.toFixed(4).replace(/\.?0+$/, "") || "0";
    };
    const formatBtcClaimable = (nat) => {
      const raw = typeof nat === "bigint" ? Number(nat) : Number(nat ?? 0);
      if (!Number.isFinite(raw) || raw <= 0) return "0";
      const btc = raw / 1e8;
      const fixed = btc.toFixed(8);
      return fixed.replace(/\.?0+$/, "") || "0";
    };
    const fetchRewardStatistics = async () => {
      try {
        if (!useAddressCounter.userPrincipal) {
          earningsData.value.btcTotal = "0";
          earningsData.value.dividendBtc = "0";
          claimableBk2Lp.value = "0";
          claimableDividendBtc.value = "0";
          return;
        }
        const principal = Principal.fromText(useAddressCounter.userPrincipal);
        const ModelContractActor = await ModelContract();
        const stats = await ModelContractActor.getRewardStatistics({
          user: [principal]
        });
        const safeNat = (val) => typeof val === "bigint" ? Number(val) : Number(val ?? 0);
        const toBtcDisplaySmart = (nat) => {
          const raw = safeNat(nat);
          if (!Number.isFinite(raw) || raw <= 0) return "0";
          const btc = raw / 1e8;
          if (btc >= 1) return btc.toFixed(4);
          const fixed = btc.toFixed(8);
          return fixed.replace(/\.?0+$/, "") || "0";
        };
        earningsData.value.btcTotal = formatBk2Claimable(stats.bk2All);
        earningsData.value.dividendBtc = toBtcDisplaySmart(stats.btcAll);
        claimableBk2Lp.value = formatBk2Claimable(stats.bk2Claimable);
        claimableDividendBtc.value = formatBtcClaimable(stats.btcClaimable);
      } catch (error) {
        earningsData.value.btcTotal = "0";
        earningsData.value.dividendBtc = "0";
        claimableBk2Lp.value = "0";
        claimableDividendBtc.value = "0";
        ElMessage.warning(_t18("bk_42", {
          t
        }));
      }
    };
    const getBk2List = async (isLoadMore = false) => {
      var _a;
      try {
        if (rewardLoading.value) return;
        rewardLoading.value = true;
        if (!isLoadMore) {
          rewardOffset.value = 0;
          rewardHasMore.value = true;
        }
        if (activeFilter.value === REWARD_FILTER_BK2 || activeFilter.value === REWARD_FILTER_NODE || activeFilter.value === REWARD_FILTER_S1_S2 || activeFilter.value === REWARD_FILTER_TREASURE) {
          await loadNodeRewardRecords(isLoadMore);
          return;
        }
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.getBk2RewardRecords({
          user: [],
          limit: [rewardPageSize.value],
          offset: [rewardOffset.value],
          rewardType: [],
          rewardTokenType: getRewardTokenTypeParam()
        });
        const mapped = ((result == null ? void 0 : result.items) || []).map((item) => {
          const rewardType = getVariantKey(item.rewardType);
          const rewardTokenType = getVariantKey(item.rewardTokenType);
          return {
            type: rewardTokenType || "BK2",
            rewardTypeKey: rewardType,
            time: getTemp(normalizeTimestampToMs(item.timestamp)),
            amount: formatRewardAmount(item.amount, item.rewardTokenType)
          };
        });
        if (isLoadMore) {
          rewardList.value = [...rewardList.value, ...mapped];
        } else {
          rewardList.value = mapped;
        }
        const total = Number((result == null ? void 0 : result.total) ?? 0);
        rewardOffset.value += mapped.length;
        rewardHasMore.value = rewardOffset.value < total;
      } catch (error) {
        const isApiRewardFilter = activeFilter.value === REWARD_FILTER_NODE || activeFilter.value === REWARD_FILTER_S1_S2 || activeFilter.value === REWARD_FILTER_TREASURE;
        const isNetworkError = !error.response && ((_a = error.message) == null ? void 0 : _a.includes("Network"));
        const errorMsg = isNetworkError ? isApiRewardFilter ? "网络错误，请检查连接" : "Network error, please check connection" : _t18(isApiRewardFilter ? "bk_58" : "bk_43", {
          t
        });
        ElMessage.warning(errorMsg);
      } finally {
        rewardLoading.value = false;
      }
    };
    watch(activeFilter, () => {
      getBk2List(false);
    });
    onMounted(() => {
      getBk2List();
      getDetails();
      getLpTokenHolders();
      getLpTokenBalance();
      computeMyLpRatio();
      fetchRewardStatistics();
      loadBurnSummary();
      checkSuperNode();
      loadSuperNodeClaimSummary();
      loadReleaseSummary();
      fetchZoneIdentity();
      getValidDynamicDividendGenerations();
      getLiquidity();
    });
    const loadBurnSummary = async () => {
      const toNumber = (v) => {
        const n = typeof v === "bigint" ? Number(v) : Number(v ?? 0);
        return Number.isFinite(n) ? n : 0;
      };
      try {
        const ModelContractActor = await ModelContract();
        const burnAll = await ModelContractActor.getBk2BurnTotals();
        economicData.value.burnTotal = toNumber(burnAll);
      } catch (e) {
      }
      try {
        const res = await getData("/v1/burn/summary");
        const data = (res == null ? void 0 : res.data) || res || {};
        economicData.value.burnToday = toNumber(data.todayBurn ?? data.todayBurnAmount ?? data.todayDestroy);
        economicData.value.burnYesterday = toNumber(data.yesterdayBurn ?? data.yesterdayBurnAmount ?? data.yesterdayDestroy);
      } catch (e) {
      }
    };
    const checkSuperNode = async () => {
      try {
        const address = useAddressCounter.userBTCAddress;
        if (!address) {
          isSuperNode.value = false;
          communityData.value.nodeReward = "0";
          return;
        }
        const res = await getData(`/v1/rewards/super-node/check?address=${encodeURIComponent(address)}`);
        const data = (res == null ? void 0 : res.data) || res || {};
        const flag = data.isSuperNode ?? data.superNode ?? data.super_node;
        isSuperNode.value = flag === "Y" || flag === true;
      } catch (e) {
        isSuperNode.value = false;
        communityData.value.nodeReward = "0";
      }
    };
    const formatSatoshiToBtcDisplay = (satoshi) => {
      const n = Number(satoshi ?? 0);
      if (!Number.isFinite(n) || n <= 0) return "0";
      const btc = n / 1e8;
      const fixed = btc.toFixed(8);
      return fixed.replace(/\.?0+$/, "") || "0";
    };
    const CLAIM_REQUEST_CONFIG = {
      skipAuth: true
    };
    const CLAIM_SUBMIT_REQUEST_CONFIG = {
      skipAuth: true,
      timeout: 9e4
    };
    const CLAIM_REWARD_TYPE_MAP = {
      node: {
        dataKey: "node",
        requestType: "node",
        loadingKey: "node"
      },
      nodeBk2: {
        dataKey: "nodeBk2",
        requestType: "node_bk2",
        loadingKey: "nodeBk2"
      },
      lpAll: {
        dataKey: "lpAll",
        requestType: "lp_all",
        loadingKey: "lpAll"
      },
      prizePool: {
        dataKey: "prizePool",
        requestType: "prize_pool",
        loadingKey: "prizePool"
      },
      milestone: {
        dataKey: "milestone",
        requestType: "milestone",
        loadingKey: "milestone"
      },
      treasure: {
        dataKey: "treasure",
        requestType: "treasure",
        loadingKey: "treasure"
      }
    };
    const getClaimRewardConfig = (rewardType) => {
      const config = CLAIM_REWARD_TYPE_MAP[rewardType];
      if (!config) return null;
      return {
        ...config,
        data: rewardsData.value[config.dataKey]
      };
    };
    const parseClaimResponse = (payload) => {
      const data = (payload == null ? void 0 : payload.data) || payload || {};
      const success = data.success;
      return {
        success: typeof success === "boolean" ? success : true,
        address: data.address ?? "",
        rewardType: data.rewardType ?? "",
        amount: data.amount ?? "",
        txId: data.txId ?? data.txid ?? "",
        claimedAt: data.claimedAt ?? "",
        message: data.message ?? data.msg ?? ""
      };
    };
    const parseRewardSummary = (rewardData) => {
      const toSafeNumber = (value) => {
        const num = Number(value ?? 0);
        return Number.isFinite(num) ? num : 0;
      };
      const claimedAmount = String((rewardData == null ? void 0 : rewardData.claimedAmount) ?? "0");
      const failedAmount = String((rewardData == null ? void 0 : rewardData.failedAmount) ?? "0");
      const pendingAmount = String((rewardData == null ? void 0 : rewardData.pendingAmount) ?? "0");
      const totalAmount = String(toSafeNumber(claimedAmount) + toSafeNumber(pendingAmount));
      return {
        claimedAmount,
        claimedCount: toSafeNumber(rewardData == null ? void 0 : rewardData.claimedCount),
        failedAmount,
        pendingAmount,
        totalAmount,
        displayAmount: formatSatoshiToBtcDisplay(pendingAmount),
        totalDisplayAmount: formatSatoshiToBtcDisplay(totalAmount),
        claimedDisplayAmount: formatSatoshiToBtcDisplay(claimedAmount),
        failedDisplayAmount: formatSatoshiToBtcDisplay(failedAmount)
      };
    };
    const resetRewardSummary = () => {
      rewardsData.value = createDefaultRewardsState();
      communityData.value.nodeReward = "0";
    };
    const nodeSharePercentage = ref("0");
    const nodeShareRatio = ref("0%");
    const loadSuperNodeClaimSummary = async () => {
      try {
        const address = useAddressCounter.userBTCAddress;
        if (!address) {
          resetRewardSummary();
          return;
        }
        const res = await getData(`/v1/rewards/claims/summary?address=${encodeURIComponent(address)}`);
        const data = (res == null ? void 0 : res.data) || res || {};
        nodeSharePercentage.value = data == null ? void 0 : data.balance;
        nodeShareRatio.value = `${data == null ? void 0 : data.balanceRatio}%`;
        rewardsData.value = {
          node: parseRewardSummary(data == null ? void 0 : data.node),
          nodeBk2: parseRewardSummary((data == null ? void 0 : data.nodeBk2) ?? (data == null ? void 0 : data.node_bk2) ?? (data == null ? void 0 : data.bk2)),
          lpAll: parseRewardSummary((data == null ? void 0 : data.lpAll) ?? (data == null ? void 0 : data.lp_all)),
          prizePool: parseRewardSummary((data == null ? void 0 : data.prizePool) ?? (data == null ? void 0 : data.prize_pool)),
          milestone: parseRewardSummary(data == null ? void 0 : data.milestone),
          treasure: parseRewardSummary(data == null ? void 0 : data.treasure)
        };
        communityData.value.nodeReward = rewardsData.value.node.displayAmount;
      } catch (e) {
        resetRewardSummary();
      }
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
    const onClaimReward = async (rewardType) => {
      const config = getClaimRewardConfig(rewardType);
      if (!config) {
        ElMessage.warning(_t18("bk_invalid_reward_type", {
          t
        }));
        return;
      }
      const pendingAmount = config.data.displayAmount;
      if (!pendingAmount || pendingAmount === "0") {
        ElMessage.warning(_t18("bk_51", {
          t
        }));
        return;
      }
      if (Number(pendingAmount) < 1e-6) {
        ElMessage.warning(_t18("bk_59", {
          t
        }));
        return;
      }
      try {
        const address = useAddressCounter.userBTCAddress;
        if (!address) {
          ElMessage.warning(_t18("bk_47", {
            t
          }));
          return;
        }
        nodeRewardsClaimLoading.value[config.loadingKey] = true;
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
          rewardType: config.requestType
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
        await checkSuperNode();
        await loadSuperNodeClaimSummary();
      } catch (e) {
        ElMessage.warning((e == null ? void 0 : e.message) || _t18("bk_40", {
          t
        }));
      } finally {
        nodeRewardsClaimLoading.value[config.loadingKey] = false;
      }
    };
    const loadReleaseSummary = async () => {
      try {
        const res = await getData("/v1/burn/release/summary");
        const data = (res == null ? void 0 : res.data) || res || {};
        const toNumber = (v) => {
          const n = Number(v ?? 0);
          return Number.isFinite(n) ? n : 0;
        };
        economicData.value.releaseTotal = toNumber(data.totalRelease);
        economicData.value.releaseToday = toNumber(data.todayRelease);
        economicData.value.releaseYesterday = toNumber(data.yesterdayRelease);
      } catch (e) {
      }
    };
    const getLpTokenHolders = async () => {
      var _a;
      try {
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.getLpTokenHolders({
          tokenCid: canisterId,
          offset: [0],
          limit: [1]
        });
        if (result && typeof result === "object" && "ok" in result) {
          const total = Number(((_a = result.ok) == null ? void 0 : _a.total) ?? 0);
          lpData.value.addressCount = Number.isFinite(total) ? total.toLocaleString("en-US") : "0";
        } else if (result && typeof result === "object" && "err" in result) {
          lpData.value.addressCount = "0";
        } else {
          lpData.value.addressCount = "0";
        }
      } catch (error) {
        lpData.value.addressCount = "0";
      }
    };
    const getLpTokenBalance = async () => {
      try {
        if (!useAddressCounter.userPrincipal) {
          lpData.value.myAmount = "0";
          myLpAmountRaw.value = 0;
          return;
        }
        const principal = Principal.fromText(useAddressCounter.userPrincipal);
        const ModelContractActor = await ModelContract();
        const result = await ModelContractActor.getLpTokenBalance({
          tokenCid: canisterId,
          user: principal
        });
        const rawAmount = result && typeof result === "object" && "ok" in result ? result.ok : result;
        const amountNumber = typeof rawAmount === "bigint" ? Number(rawAmount) : Number(rawAmount ?? 0);
        if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
          lpData.value.myAmount = "0";
          myLpAmountRaw.value = 0;
          return;
        }
        myLpAmountRaw.value = amountNumber;
        const fixed = amountNumber.toFixed(6);
        lpData.value.myAmount = fixed.replace(/\.?0+$/, "") || "0";
      } catch (error) {
        lpData.value.myAmount = "0";
        myLpAmountRaw.value = 0;
      }
    };
    const btcReserve = ref(0);
    const computeMyLpRatio = async () => {
      var _a;
      try {
        const ModelContractActor = await ModelContract();
        const poolOpt = await ModelContractActor.getAmmPoolInfo(canisterId);
        btcReserve.value = ((_a = poolOpt[0]) == null ? void 0 : _a.btcReserve) ?? 0;
        const pool = Array.isArray(poolOpt) ? poolOpt[0] : null;
        const totalLPTokens = pool && typeof pool.totalLPTokens !== "undefined" ? typeof pool.totalLPTokens === "bigint" ? Number(pool.totalLPTokens) : Number(pool.totalLPTokens) : 0;
        if (!Number.isFinite(totalLPTokens) || totalLPTokens <= 0) {
          lpData.value.myRatio = "0";
          return;
        }
        const my = myLpAmountRaw.value;
        if (!Number.isFinite(my) || my <= 0) {
          lpData.value.myRatio = "0";
          return;
        }
        const ratio = my / totalLPTokens;
        if (!Number.isFinite(ratio) || ratio <= 0) {
          lpData.value.myRatio = "0";
          return;
        }
        if (ratio < 1e-4) {
          lpData.value.myRatio = "<0.0001";
          return;
        }
        const fixed = ratio.toFixed(6);
        lpData.value.myRatio = fixed.replace(/\.?0+$/, "") || "0";
      } catch (error) {
        lpData.value.myRatio = "0";
      }
    };
    const onRewardScroll = (e) => {
      const el = e.target;
      if (!el || rewardLoading.value || !rewardHasMore.value) return;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
      if (nearBottom) {
        getBk2List(true);
      }
    };
    return (_ctx, _cache) => {
      const _component_van_icon = resolveComponent("van-icon");
      return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(VNavBack, {
        title: unref(_t18)("bk_1")
      }, null, 8, ["title"]), createBaseVNode("main", _hoisted_2, [createBaseVNode("section", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, toDisplayString(unref(_t18)("trade_3")), 1), createBaseVNode("div", _hoisted_7, toDisplayString(unref(FROMATNUMBER)(unref(satoshiToBTC)(Number(gettokenInfo.value.marketcap), 2))) + " BTC", 1)]), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, toDisplayString(unref(_t18)("trade_59")), 1), createBaseVNode("div", _hoisted_10, toDisplayString(liquidityInfo.value.addBtcAmount) + " BTC", 1)])]), createBaseVNode("div", _hoisted_11, [createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, toDisplayString(unref(_t18)("bk_3")), 1), createBaseVNode("div", _hoisted_14, toDisplayString(lpData.value.addressCount), 1)]), createBaseVNode("div", _hoisted_15, [createBaseVNode("div", _hoisted_16, toDisplayString(unref(_t18)("bk_4")), 1), createBaseVNode("div", _hoisted_17, toDisplayString((lpData.value.myRatio * 100).toFixed(4)) + "%", 1)]), createBaseVNode("div", _hoisted_18, [createBaseVNode("div", _hoisted_19, toDisplayString(unref(_t18)("bk_5")), 1), createBaseVNode("div", _hoisted_20, toDisplayString(formatLP(lpData.value.myAmount)), 1)])])]), createBaseVNode("h3", _hoisted_21, toDisplayString(unref(_t18)("bk_6")), 1), createBaseVNode("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, [createBaseVNode("div", _hoisted_24, [_cache[6] || (_cache[6] = createBaseVNode("img", {
        src: _imports_0,
        class: "bk-economic__icon",
        alt: ""
      }, null, -1)), createBaseVNode("span", null, toDisplayString(unref(_t18)("bk_7")), 1)]), createBaseVNode("div", _hoisted_25, toDisplayString(unref(_t18)("bk_8")), 1), createBaseVNode("div", _hoisted_26, toDisplayString(formatSatoshiStat(economicData.value.burnTotal)), 1), createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [createBaseVNode("span", _hoisted_29, toDisplayString(unref(_t18)("bk_9")), 1), createBaseVNode("span", _hoisted_30, "+ " + toDisplayString(formatSatoshiStat(economicData.value.burnToday)), 1)])])]), createBaseVNode("div", _hoisted_31, [createBaseVNode("div", _hoisted_32, [_cache[7] || (_cache[7] = createBaseVNode("img", {
        src: _imports_1,
        class: "bk-economic__icon",
        alt: ""
      }, null, -1)), createBaseVNode("span", null, toDisplayString(unref(_t18)("bk_11")), 1)]), createBaseVNode("div", _hoisted_33, toDisplayString(unref(_t18)("bk_12")), 1), createBaseVNode("div", _hoisted_34, toDisplayString(formatSatoshiStat(economicData.value.releaseTotal)), 1), createBaseVNode("div", _hoisted_35, [createBaseVNode("div", _hoisted_36, [createBaseVNode("span", _hoisted_37, toDisplayString(unref(_t18)("bk_13")), 1), createBaseVNode("span", _hoisted_38, "+ " + toDisplayString(formatSatoshiStat(economicData.value.releaseToday)), 1)])])])]), createBaseVNode("div", _hoisted_39, [createBaseVNode("div", _hoisted_40, [createBaseVNode("div", _hoisted_41, [createBaseVNode("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, toDisplayString(unref(_t18)("bk_16")), 1), createBaseVNode("div", _hoisted_44, [zoneIdentity.value.is1 || zoneIdentity.value.is2 ? (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(zoneIdentity.value.is2 ? "S2" : "S1"), 1)) : createCommentVNode("", true), createBaseVNode("span", _hoisted_46, toDisplayString(unref(_t18)("bk_17")) + " " + toDisplayString(userPrincipal.value), 1)])]), createBaseVNode("div", _hoisted_47, [createBaseVNode("div", _hoisted_48, toDisplayString(unref(_t18)("bk_18")), 1), createBaseVNode("div", _hoisted_49, toDisplayString(zoneIdentity.value.teamTotalUsers), 1)])]), createBaseVNode("div", _hoisted_50, [createBaseVNode("div", _hoisted_51, [createBaseVNode("div", _hoisted_52, toDisplayString(unref(_t18)("bk_19")), 1), createBaseVNode("div", _hoisted_53, toDisplayString(unref(FROMATNUMBER)(zoneIdentity.value.bigZone)), 1)]), createBaseVNode("div", _hoisted_54, [createBaseVNode("div", _hoisted_55, toDisplayString(unref(_t18)("bk_20")), 1), createBaseVNode("div", _hoisted_56, toDisplayString(unref(FROMATNUMBER)(zoneIdentity.value.smallZone)), 1)])])]), createBaseVNode("div", _hoisted_57, [createBaseVNode("div", _hoisted_58, [createBaseVNode("div", _hoisted_59, [createBaseVNode("div", _hoisted_60, [_cache[8] || (_cache[8] = createBaseVNode("span", {
        class: "bk-reward-unified__icon"
      }, [createBaseVNode("img", {
        src: _imports_2,
        alt: ""
      })], -1)), createBaseVNode("div", _hoisted_61, toDisplayString(unref(_t18)("bk_68")), 1)]), createBaseVNode("div", _hoisted_62, [createBaseVNode("div", _hoisted_63, toDisplayString(unref(_t18)("bk_67")) + toDisplayString(nodeSharePercentage.value), 1)])]), createBaseVNode("div", _hoisted_64, [createBaseVNode("div", _hoisted_65, [createBaseVNode("div", _hoisted_66, [createBaseVNode("div", _hoisted_67, [createBaseVNode("span", _hoisted_68, toDisplayString(unref(_t18)("bk_64")), 1)]), createBaseVNode("div", _hoisted_69, [createBaseVNode("span", _hoisted_70, toDisplayString(rewardsData.value.nodeBk2.totalDisplayAmount), 1)]), createBaseVNode("div", _hoisted_71, [createBaseVNode("span", _hoisted_72, toDisplayString(unref(_t18)("bk_63")), 1)]), createBaseVNode("div", _hoisted_73, [createBaseVNode("span", _hoisted_74, toDisplayString(rewardsData.value.nodeBk2.displayAmount), 1)]), createBaseVNode("button", {
        class: "bk-reward-bk2__btn",
        disabled: nodeRewardsClaimLoading.value.nodeBk2 || rewardsData.value.nodeBk2.displayAmount === "0",
        onClick: _cache[0] || (_cache[0] = ($event) => onClaimReward("nodeBk2"))
      }, toDisplayString(nodeRewardsClaimLoading.value.nodeBk2 ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_75)]), createBaseVNode("div", _hoisted_76, [createBaseVNode("div", _hoisted_77, [createBaseVNode("span", _hoisted_78, toDisplayString(unref(_t18)("bk_22")), 1)]), createBaseVNode("div", _hoisted_79, [createBaseVNode("div", _hoisted_80, [createBaseVNode("span", _hoisted_81, toDisplayString(rewardsData.value.node.totalDisplayAmount), 1)])]), createBaseVNode("div", _hoisted_82, [createBaseVNode("span", _hoisted_83, toDisplayString(unref(_t18)("bk_63")), 1)]), createBaseVNode("div", _hoisted_84, [createBaseVNode("div", _hoisted_85, [createBaseVNode("span", _hoisted_86, toDisplayString(rewardsData.value.node.displayAmount), 1)])]), createBaseVNode("button", {
        class: "bk-reward-unified__btn",
        disabled: nodeRewardsClaimLoading.value.node || rewardsData.value.node.displayAmount === "0",
        onClick: _cache[1] || (_cache[1] = ($event) => onClaimReward("node"))
      }, toDisplayString(nodeRewardsClaimLoading.value.node ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_87)])])]), createBaseVNode("div", _hoisted_88, [createBaseVNode("div", _hoisted_89, [createBaseVNode("span", _hoisted_90, toDisplayString(unref(_t18)("bk_65")), 1), _cache[9] || (_cache[9] = createBaseVNode("span", {
        class: "bk-reward-bk2__unit"
      }, "BK2", -1))]), createBaseVNode("div", _hoisted_91, [createBaseVNode("span", _hoisted_92, toDisplayString(rewardsData.value.milestone.displayAmount), 1)]), createBaseVNode("button", {
        class: "bk-reward-bk2__btn",
        disabled: nodeRewardsClaimLoading.value.milestone || rewardsData.value.milestone.displayAmount === "0",
        onClick: _cache[2] || (_cache[2] = ($event) => onClaimReward("milestone"))
      }, toDisplayString(nodeRewardsClaimLoading.value.milestone ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_93)])])])]), createBaseVNode("h3", _hoisted_94, toDisplayString(unref(_t18)("bk_24")), 1), createBaseVNode("div", _hoisted_95, [createBaseVNode("div", _hoisted_96, [createBaseVNode("div", _hoisted_97, toDisplayString(unref(_t18)("bk_25")), 1), createBaseVNode("div", _hoisted_98, toDisplayString(unref(FROMATNUMBER)(combinedClaimableBk2AllLp.value)), 1)]), createBaseVNode("div", _hoisted_99, [createBaseVNode("div", _hoisted_100, toDisplayString(unref(_t18)("bk_26")), 1), createBaseVNode("div", _hoisted_101, toDisplayString(earningsData.value.dividendBtc), 1)])]), createBaseVNode("div", _hoisted_102, [createBaseVNode("div", _hoisted_103, [createBaseVNode("div", _hoisted_104, toDisplayString(unref(_t18)("bk_32")), 1), createBaseVNode("div", _hoisted_105, [createBaseVNode("span", _hoisted_106, toDisplayString(unref(FROMATNUMBER)(combinedClaimableBk2Lp.value)), 1)]), createBaseVNode("button", {
        class: "bk-claim__btn bk-claim__btn--primary",
        disabled: !hasClaimableBk2Lp.value || claimLoading.value.bk2,
        onClick: onClaimBk2Lp
      }, toDisplayString(claimLoading.value.bk2 ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_107), createBaseVNode("div", _hoisted_108, [createBaseVNode("span", _hoisted_109, toDisplayString(unref(_t18)("bk_72")) + " 0 SATS", 1)])]), createBaseVNode("div", _hoisted_110, [createBaseVNode("div", _hoisted_111, toDisplayString(unref(_t18)("bk_33")), 1), createBaseVNode("div", _hoisted_112, [createBaseVNode("span", _hoisted_113, toDisplayString(unref(FROMATNUMBER)(claimableDividendBtc.value)), 1)]), createBaseVNode("button", {
        class: "bk-claim__btn bk-claim__btn--primary",
        disabled: !hasClaimableDividendBtc.value || claimLoading.value.btc || claimCooldown.value.btc,
        onClick: onClaimDividendBtc
      }, toDisplayString(claimLoading.value.btc ? unref(_t18)("bk_35") : claimCooldown.value.btc ? unref(_t18)("bk_37") : unref(_t18)("bk_34")), 9, _hoisted_114), createBaseVNode("div", _hoisted_115, [createBaseVNode("span", _hoisted_116, toDisplayString(unref(_t18)("bk_72")) + " 100 SATS", 1)])])]), createBaseVNode("div", _hoisted_117, [createBaseVNode("div", {
        class: "bk-vote-card__content",
        onClick: _cache[3] || (_cache[3] = ($event) => unref(router).push("/bk2/vote"))
      }, [createBaseVNode("div", _hoisted_118, [createVNode(_component_van_icon, {
        name: "vote",
        size: "24",
        color: "#1890ff"
      })]), createBaseVNode("div", _hoisted_119, [createBaseVNode("div", _hoisted_120, toDisplayString(unref(_t18)("bk_vote_title", "社区投票")), 1), createBaseVNode("div", _hoisted_121, toDisplayString(unref(_t18)("bk_vote_desc", "参与BK2社区治理投票")), 1)]), createBaseVNode("div", _hoisted_122, [createVNode(_component_van_icon, {
        name: "arrow",
        size: "18",
        color: "#999"
      })])])]), createBaseVNode("div", _hoisted_123, [createBaseVNode("div", _hoisted_124, [createBaseVNode("div", _hoisted_125, [createBaseVNode("span", _hoisted_126, [createTextVNode(toDisplayString(unref(_t18)("reward_type_prize_pool")) + " ", 1), zoneIdentity.value.is1 || zoneIdentity.value.is2 ? (openBlock(), createElementBlock("span", _hoisted_127, toDisplayString(zoneIdentity.value.is2 ? "S2" : "S1"), 1)) : createCommentVNode("", true)]), _cache[10] || (_cache[10] = createBaseVNode("span", {
        class: "bk-reward-bk2__unit"
      }, "BK2", -1))]), createBaseVNode("div", _hoisted_128, [createBaseVNode("span", _hoisted_129, toDisplayString(rewardsData.value.prizePool.displayAmount), 1)]), createBaseVNode("button", {
        class: "bk-reward-bk2__btn",
        disabled: nodeRewardsClaimLoading.value.prizePool || rewardsData.value.prizePool.displayAmount === "0",
        onClick: _cache[4] || (_cache[4] = ($event) => onClaimReward("prizePool"))
      }, toDisplayString(nodeRewardsClaimLoading.value.prizePool ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_130)]), createBaseVNode("div", _hoisted_131, [createBaseVNode("div", _hoisted_132, [createBaseVNode("span", _hoisted_133, toDisplayString(unref(_t18)("reward_type_treasure")), 1), _cache[11] || (_cache[11] = createBaseVNode("span", {
        class: "bk-reward-bk2__unit"
      }, "BK2", -1))]), createBaseVNode("div", _hoisted_134, [createBaseVNode("span", _hoisted_135, toDisplayString(rewardsData.value.treasure.displayAmount), 1)]), createBaseVNode("button", {
        class: "bk-reward-bk2__btn",
        disabled: nodeRewardsClaimLoading.value.treasure || rewardsData.value.treasure.displayAmount === "0",
        onClick: _cache[5] || (_cache[5] = ($event) => onClaimReward("treasure"))
      }, toDisplayString(nodeRewardsClaimLoading.value.treasure ? unref(_t18)("bk_35") : unref(_t18)("bk_34")), 9, _hoisted_136)])]), createBaseVNode("div", _hoisted_137, [createBaseVNode("h3", _hoisted_138, toDisplayString(unref(_t18)("bk_27")), 1), createBaseVNode("div", _hoisted_139, [(openBlock(), createElementBlock(Fragment, null, renderList(rewardFilters, (f) => {
        return createBaseVNode("span", {
          key: f.value,
          class: normalizeClass(["bk-rewards__filter", {
            "is-active": activeFilter.value === f.value
          }]),
          onClick: ($event) => activeFilter.value = f.value
        }, toDisplayString(unref(_t18)(f.labelKey)), 11, _hoisted_140);
      }), 64))])]), createBaseVNode("div", {
        class: "bk-rewards",
        style: {
          "max-height": "300px",
          "overflow-y": "auto"
        },
        onScrollPassive: onRewardScroll
      }, [createBaseVNode("div", _hoisted_141, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredRewards.value, (item, i) => {
        return openBlock(), createElementBlock("div", {
          key: i,
          class: "bk-rewards__item"
        }, [createBaseVNode("div", _hoisted_142, [item.type === "BTC" ? (openBlock(), createElementBlock("img", _hoisted_143)) : (openBlock(), createElementBlock("img", _hoisted_144))]), createBaseVNode("div", _hoisted_145, [createBaseVNode("div", _hoisted_146, [createTextVNode(toDisplayString(getRewardTypeLabel(item.rewardTypeKey)) + " ", 1), createBaseVNode("span", {
          class: normalizeClass(["bk-rewards__status", "is-" + item.status])
        }, toDisplayString(getRewardStatusLabel(item.status)), 3)]), createBaseVNode("div", _hoisted_147, toDisplayString(item.time), 1)]), createBaseVNode("div", {
          class: normalizeClass(["bk-rewards__amount", item.type === "BTC" ? "cbtc" : "cbk2"])
        }, " + " + toDisplayString(item.amount), 3)]);
      }), 128))]), rewardLoading.value || !rewardHasMore.value ? (openBlock(), createElementBlock("div", _hoisted_148, [rewardLoading.value ? (openBlock(), createElementBlock("span", _hoisted_149, toDisplayString(unref(_t18)("trade_loading")), 1)) : (openBlock(), createElementBlock("span", _hoisted_150, toDisplayString(unref(_t18)("trade_no_more")), 1))])) : createCommentVNode("", true)], 32)])]);
    };
  }
};
const bkData = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bfb4f8e8"]]);
export {
  bkData as default
};
