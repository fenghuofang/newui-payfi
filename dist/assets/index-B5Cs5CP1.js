import { _ as _t18 } from "./public-Dx3sWJFb.js";
import { u as useI18n, r as ref, Q as useRoute, A as computed, c as createBlock, f as openBlock, d as withCtx, j as createElementBlock, q as renderList, e as resolveComponent, g as createBaseVNode, t as toDisplayString, i as unref, D as normalizeStyle, F as Fragment, p as useRouter } from "./index-Di77-UUG.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = ["src"];
const _hoisted_2 = ["src"];
const _sfc_main = /* @__PURE__ */ Object.assign({
  name: "VTabBar"
}, {
  __name: "index",
  setup(__props) {
    const {
      t,
      locale
    } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const active = ref(route.path);
    const navList = computed(() => {
      return [{
        key: "1",
        names: "交易",
        name: "header_1",
        icon: "menu-1",
        path: "/trade",
        img: new URL("data:image/png;base64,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", import.meta.url).href,
        imgAtv: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAEzklEQVR4AeyZT4hNURzHzTSLkVm8+ZsFoSiKjJhMUVIksXgySiEUpWzIKEqhWMgoCxshIxaEjFAUNQtFIVNGFMXCjpl5RbGYZny+b+55c+ee8+579819857M9Pu9c87vnPv7fb/n/M69596pnPKP/00SKPUC/j8rkEgkZtfV1R2qra19gH6i/hsdjkl/yyd6D3+HFGtKnn85VwBns+rr669XVFR8wmcH5UZ0LvVqNC6plk80icOOysrKLyKj2LRDJZQATjbgrHd4eHg7zqtCPcXcSbwksT8KQ5jrrAS8C7u4uAYtlWiVuzwsTgxOAlo6ZuAOOqGz7kIoDOhNMM129TsJcMF5Bos9RVlIDel03IXEIiCmENBmco0fr+380NDQkiy6GucvUadoHwpbsNMiANPNwUExtVP9/f0HU6lUT8qt3cQ5iTqFSa1yYbMIwHSl08M4jfitaWpqWhzmhpX5E9ZPXys6RiwC9C5EYxfN4ODg4EseVO+4q7zl2bKzgCAWNosAgWYU4DjfS3RjWEiMp319fdfyvcg3brqvnq5aBLAqCEVxhFQ6xl44bLw3NjZaoEyfo0wEbS4CwTFxtX/hqG1gYOA0ZVpIpRWk1aV0o8CfiSLQS9q0MPN3DU72wjpsT9HMrLI6kR+cRSUAoEEAdwC8hZz/SD0tzPx++h7SULo2NzQ0LKWu22TkjV00AgDsZnabAa98N7fHamb+KvYLqJntGm6fr7H/xLYdIpEkdgIA7wFQklxfDfj3Bg23zeWAfEt7F+oSrYbLHmqLQCC7H0ArVZTPawC+hCftfd9ozfpZSD3HNh+NVcZL4DXgj6DzmO215PkzH7oqZn0n+f4BWzvpYVKGpiWX8bEP/Wr15DBEJuAF2YPfmYBuYcbPMOP+wFWkymaAv2JsJ8Cdx2CuTwtjevCzFz8XGdueNkb4KYTAAQJeQb/54yT4A7jemTXjepdo9veH1FOmjzTrM/V8y8gEmKXMUQPMCWZ6G3oP+3eC6p1Z78tUJ0YKIdDBTN9GXwg0egNNolaOkx43oNGJFk0iEwCJbndtlK0u0NiNdJLXO0i13R4RY4+1LIRAvgAyGxuin/O9KOq4YhKIiqWg8ZEJkA56aD0mWi9acolMgHQ4Ql6vR1sgk0mTUjGJTIB79RsPrA5oZUlAwDyMZVdkHnoGmbUCpMWYJ6wZWA4l2H4EcVgEGFAWmxMclrD/eoJGiwCDdOwNjsu06Z9mGtT1UDPNYJn5KMzMZR3n90E94zvozGtbX+4sAmzSuwTUrdK7xipOcQZaxVF5Pz3WhyZsacHHLo4bOpVuwKDTK4VTWhmnQ+AKCJxwjhgxam/eGqmO/loEdDTGkc4wo6N8Nfqa+cTXDcALPrNVZVwDRp1KH3p1mllFh0Ct/LJsI4jXxa3b2p8WATlgFfSNUp9B1CwH/QWBoy4gTgJaBS7Yioalkstf7DYPQ5swuZw7CWggJ8lHlPrMrtyjWhLRfT9J6jzJFj0rAV0gEqTTAmZB/2qSKT8d5yjiaeX1HrFIGMLchRLQhVo6nGyCyBza7TjvQnU8jnNl/ng+73gx9JFgNzNvbVr6x0hOAma0iODwnMigCjCVdkVMOtXzuQV/5xTLxM1V5k0gl6NS9U8SKNXMm7h/AQAA//803NhIAAAABklEQVQDAGIvMn85lm3nAAAAAElFTkSuQmCC", import.meta.url).href,
        iconStyle: {
          width: "24px",
          height: "24px"
        }
      }, {
        key: "2",
        names: "映射",
        name: "header_2",
        icon: "menu-2",
        path: "/shineUpon",
        img: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFK0lEQVR4AeyZTWhcVRTH3yQjTJIJjKDoRpxgFhYitKCLgkJdiBWURCyo0EKgggqKgXyRoDCLQCQJaQSLLSgqVKyL0BYLVqSQRaEuhBQUGujCLLoYMNDATL7IkPj7v8wd5n3N3GlmGlom3P+775577rnnf+597507aXEe8r8mgYNewOYKNFdgnxEIbKHp6eneqampReptsGuJHGMuzczMPBvlTyaTSdH/Pfb+A7Z2pXcH/Q+j7HoI4MQ7KF6OxWKHqePAtiQZ07ezs7MgR/2DkCXa29v/2N3d7afvCVBL6Ub5HL59Rh0oHgI4MWE0mGyZ+1uWyKPnMD6dTCZP674cnZ2dvfS9WJQVqG3t/oOuWxhPHDKBoHoIoPk8UMmvr68fGh4ePmKDlpaWDzRIYBWMDTVd+GQTNjaLOi9gYAmopNra2p7WTTn8BExfAbqbplGtLhQKW0YHMoEomT7VRHJVdQ0o+UEgArajCNRg/2BVmwQU/42Njatra2uPC/l8/lPJysEL4Tw4IiD/CdSt1GUFeF70zKxSC+4bqdzDkZGRLLglDA0NrZT37fe+LgT268R+xjcJhEWPrRTny3mYOhHWX09ZQ1aAr/El3veLHR0dv0EiWU+H/basCeBIYnJyMk0d+Jj4jfK2MWnDMUjcnJube8qvU692VQI4nFQWiSO5eDz+L0lZjuzwDPLI7cHX+CQOmrdRz/b29g1sRGaqCgw2T7Pt3q1kF5uBUpUAjv9KRPsdx3Ejz9aQ4wMQ+TlgrSgYHBy8zpjjNLNApZs0YCGMxOzsbG9ra+ttlL7F9kXs3obIc7StSkUCTPg6Vo7hzCbGj5NgxWj30S7Q7iNq96JA/1X0Uui7hXbaT4JopwqFwkX6FJSSHu1zbsPiUpEADpi9fI0P0O+yB4krTGDSXDkYCfRKjmks7TQ2L+heSCQSPcg8OpKj87JqG1Qj4GaOTNJDtNyJirVJa7P0LUcBB8xzwK3j4NgyET/lNriwIqFfZezdpduqVCTAw/gLVkSim2fhJtvlDPXfyEQgS+5ziJXpCgM6H+Gw+9xwr7LE5ejY2JgOStw6zvj4+BI6l92G9/KltxndqkgAx1aIxntMopxcx8wBTOmIt0r0TrIaIofIW/Ts0K+jqbtq9N7AxqvkQuahRrRXODi9zxwT9P+FZIH6BNv0O+6tSkUCsgAJ7f0uJhnA+Ayr8gmR7xodHb2u/jCg9wP6xvkF9N8Ic15jCcImc3xB/0s4LpLzktuiKgEZwniWSb6iHuYVeZZJQyMvXQECf6oG1+Q8+p5nAXndihWBWmeD6NtsoWdw/i2c1/ar1YS1fkMIaHa22F2c1y8QajYMDSPQMI99hpsEfAF54M26rAB7PQ5SRZjXZ4kM8gSI7C8p3sdNXQjwi9mbfKHvCRxmvvH7gXwUmP7IH2r942zadSFgM1GjdB5ZAtrT5YlYxQByIOmoqFDWyVc68IyUdQdu0Ve6HpAbgX8FTJ6f5GSkfywskoFWBZN8bQxSGxvc7hXyp5IM3YyNzaLOHXKq9J4VZ3VrayuQZnsIyHhR2f2tn3tloDZwo8T4ZX5aPM84T8nlclcQ6H8CsqsVsLEpHWW+DHXPEp/zJgt82T0EyGHmceIEUDIWUHYthVzQV75zgfoVJgkkbsh0BH2Nfh0VQw8xIWaNaIlV6Me3s0ZQXnsIqAPFeXCU1PYxELMB+m3onVL+IxtOyIVsdgW9j9F7EljZLerp0PRjiElXFCDgSh+iS5PAQS9WcwUOegX+BwAA//95cSzGAAAABklEQVQDAAglzn/Yk1HnAAAAAElFTkSuQmCC", import.meta.url).href,
        imgAtv: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAACkElEQVR4AeyZQUsbQRTHm2QPPUiySa4t9NBDBQuWVnqx0ILQQw/1g3jwIHgSBC8Kfhg9CooBPQgKCgoKCh70FshuiAchJvE3S3YJy052Z8OYREfmObNv3/u/9583ywyT7Lsx/zMEhl1AU4GRrkCpVPpg2/a0rSDFYnEKUu+RcLN4NwvWbxUpl8tfwkC9z9IlRLBlDO+y2eypimQymXOIH5Okjb/XxBi8S94dgLWvIp1O5xK8NQ8o4p+UAMFWI+yTqqZI8q9vDNY/5LP/nKJfkvlICeAQtQxQJ2skHPhDxkrmJbUKsMIW/QiEbUfy2RAYdllMBUwFBpwBs4QGnMCB3ZUqwLb+1Gq15trt9jdf0B2mzQLfCngzPhb9PLonFTwlAuyuD/V6fc913TO3K+h2VQL22uJbAe/Ex6LfRvfQaxM3ViIQBzaM92+JgNr8sp5/cIz+L4R1Pa3mndxaWwVYywucQreEkM4ioqVpI6Al2whQQyBiUl5Upa0CfLjrfMh/hIixLlbaCPDxXrExVYSI8dgR0JVwGFdbBcKBdD0rEWAtT3DR9JPN6ZOQfD4vrkpm0yYHnrg087AEXqFQ+I5uQgVPiQCbk0WAI9b0rRDLsq4JNoekauDNCxxfcrncCTqlKxglAqmy1OxkCGie4Fh4U4HYKdJsYCqgeYJj4V91BR5j6fcx4BQaXI+w+Q2ERRipf78KbOKYqpHwDbv0tu8MmR3GF0iqBp701yIpgVqtttJsNicJ7p3pk/YE++U4zmS1Wg3udzhSu+DN8O4rOMGlWJIxjD86jrNBH9mkBIR1o9EIzvQk4Z3t43qCiZu6YPkInK488u4C/+BSLMkY4vdd/8iuL4FIjxFTGgLDLsjYV+AZAAD//98jtVEAAAAGSURBVAMAZyGTcCN1IOYAAAAASUVORK5CYII=", import.meta.url).href,
        iconStyle: {
          width: "24px",
          height: "24px"
        }
      }, {
        key: "3",
        names: "",
        name: "",
        icon: "menu-3",
        path: "/fluidity",
        img: new URL("" + new URL("menu-3-BnTAoQjP.png", import.meta.url).href, import.meta.url).href,
        imgAtv: new URL("" + new URL("menu-3-BnTAoQjP.png", import.meta.url).href, import.meta.url).href,
        iconStyle: {
          width: "48px",
          height: "48px"
        }
      }, {
        key: "4",
        // names: '发币',
        names: "创建",
        name: "my_20",
        //创建
        icon: "menu-4",
        path: "/coinIssuance",
        img: new URL("data:image/png;base64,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", import.meta.url).href,
        imgAtv: new URL("data:image/png;base64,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", import.meta.url).href,
        iconStyle: {
          width: "24px",
          height: "24px"
        }
      }, {
        key: "5",
        names: "我的",
        name: "my_19",
        icon: "menu-5",
        path: "/my",
        img: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAAAwCAYAAAC4wJK5AAAAAXNSR0IArs4c6QAAA5ZJREFUaEPtmVloE1EUhv9zk6hQt4Io1A2XF1EU8UFBcEFQFEQE+yoiaqLVTjQTtwoOoqBNQmZMtWZUEARfig/ub4IL+iJiKeqDRSvuIC5FrK3JHJ2kKaWm7SQTklhmHjPn3vN/9z+Te+YOYQhcNAQY4ECUi4uOE/+NE9XV1a6xE6esdLFYAeJxxRZuGHjlFnTltBp60l/uActpy055msuFJgALii2+bz4CLv2iRM0FVf2W5V52eZJ0cEIHuh4TUFVqgEx+YtzxcOeqWCzW2VtTv054JVkHsDUdzG0gcdAFPC8mkJFMDDOEZynBOARgdEoJIOla+OSgED5ZHs+/8ak78Jvock9vbDz+tZgAvXNt9wdWG0w3u397FtfCsweF2L5rzyJDiIdmIAG3zmjhNaUCyOT1SnIrgBkpNypHVuiK8rOnzLKJ80qBJQDd6bbvsq6FN5Qcwi8/AWOeqWOY0TkmFou1OxClcMXrOAH8/88EgEdEdMpWCRn8SwjRfFqtz3ufsVVOtsT/M5haIERdPHriWq7zlhFEj/RQXAvvS2/A1i57EIRmBi5YS9VPlIExRFgHYH4mQgha0hgN3bM6ry0ILuCD7fXLB8A4lm4E0M4d7eN0Xf9tBaQkEJv37h3l6TLumbssg65WVVasVxTF8Eqy2ZONT7U0IjnpTDT6rmwhvLXBBhDXZAQyJap0Vf3g88tHmVGXammIFuhq6HHZQvh2B8NscKAvRO8Wv+whFEVxf/j64zoICxmk62pov7n4Xkn+nnk38CTFxIaG+vdl60Q2YdskuZ6AYPe9Yj7Y3EqEG1ZWa8AYFmsBnt5TXsnkXL0h2mJ1Xlv/TlaT5BJnEG88q0Yu5jKmnCDuA1wX1yJ3cwEwY+1C3CXC4VyT9o2nEe7mxuP5v6fbgijkjm1nIRwIxwk79dNnbM7l5PMHFzPz/VR/A76qaxGzjS7ptU2SnxEwK6XJyrlTTSAwNZGgtpRqwpsv70bObGpSukpFsWP3/plJI/HUPHIC8DauhSf31jLAWWzg9t8DtOVpDjxgpk3xk6EXxQbx+eVlzDA3xknp3HQ4roWOWILw1cpzmGC2yZ5iC+8/H71kt7FQj0Q+W4Iwg7buCi4Vgs2+qaL0INyScGPt+Ujk9T8b6WDiNvn9Y4ezpxbAMhBXDhZf8PtMHwXh5mdKnGuKRjuyze98eCz4quc5oeNEngtX8GGOEwVf0jwnHBJO/AFZpT5P3UJqBgAAAABJRU5ErkJggg==", import.meta.url).href,
        imgAtv: new URL("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFbElEQVR4AeyYTWgdVRTHJ18kJQ2Z5KUQQTBiQbsQFQQrWGyxYBdCW9rSdlGaYqUKkcZVBRUrKLhQrLSigpIILiItGMFFBAVFpZEufLtWVMwioKD5ziKQl8Tff3iTvjdzZ96986ZfkMc578y995xzz//eM/djGr07/LcB4FZP4MYMhDNQKBSOd3V1/djd3b2AXEb+Bb8ett8omccMtBHwl2tra8MNDQ1PEOhmZDOyb3V1dRbpAeRZ6SCfVjlPrhsAQQ0R8D5DULP8PlY94AbKOmPoX4VP+/zUVi/XBYBADhPAEdhEw1QuFQqFpwj+YZ5DeoCHc42NjX9j/15PT8/9lDNTPQDa6PUcbCTS5301IAckDSz7QdqLABlqb2/vNejUrMoMgE5P4d3YKSkzSvpM+L7fx+ib0sur+AlIf2tr66/4dH5HMgMggEHYSAT9kRpIk9OSltyL3qhSDmlNmQCUR6rP1AujX5yenv6GtmBkkS7Uhv2wz8/WKBMAOnk+qQPa9PJq6VSK+Ul6KfV3M3PWqeQMgMFJy2tSfzZcOvtTgkxtYhB2pipUNDoDIL81shUuqh41+ktKMfQql84qJYvCZgudQMUVQDOBKfcvYa1go/wu9R46vchoW63yCCP/PfwftsEOjqxJrgBKvKBH4UPwCQNPqsepqanPDG0m/cq6ozMzM7vgLYB4TX5s2BWAjc+6dfQi2TpxBdBMfm+HD7BeH8+T8Xm4s7PzUQLX8ouwIysAOL6PDobgf3F7Gb7ENA/nyfgcaWpquqI+4CHf9x+iribVBMAx+Azr8jU8aVnMsq5j6kRagfrpc5wZfqWWZRoApctFVpS34WbPq+Uq93btym8yGxfxrPsFIk6JADDUbepg3OSm1xwsx2Ls2AignH+vGi3cKvWufO1mEtfmXXuZdHos3uJ5RgCkzFmTsmPdEnvBMdb1/dgtwZmJeJRCxgGNAejo6Oihp2fgrDS2vLy8jeA34UCBa/PrIIjdlLUYINyJi8+ecmxVxjEALS0tT9KZEFcp2hSYah2l9y8sLEQDLbE7fwewHfgJdmukEykmxRY1igEgCN1Zo3pWZTq5gKIOcwd48a7yHBDPV5TDANM5J/EaGiin/BHb1mhzDABBZBp9OWaaFaAe9/DXC4e0lc6DOwTyt7DSVRJbbJeOAXB1WqnP5hOMEEDeol6zgVinfWyKpwjC5Zq5bpz0kCsAOhn0ff8eDmMTvMTrJ0pGfYQ2HbN1V9bLrGIunDcAXQevMdLnlfNhhCylLwDoLsp5LM+4uU55A1jEdZE0GWDUx3gOqPzxSvvCG1ToYoPIh0wAFERW74OM9OMYrwfPs8c7Mc6snNEzXNVG2ZoYlFJU2QQg0zotx3SgjctDmo4PwUkWMIGO9F2Zmf0nahMDsLKy8mdUyaF8Urrk/AeAqNzNdV1U+nisVNZfHOSrkgEfiy0GYG5urohRplFihHayaekU6wHiZ/wERFopbfShdy8VwX6AdCIGROmj2KrsYgBoLaH8LTIrnSXff2cV+jB0QPk8wC7jd5S62GZEnQ2NszzHvlaYACiH37HxmKTDTAQ7L0Hr7ryXsr5Qb0/St6kHvDEmIwCQ/oDTemYB84B0HxgNnur4I/giMX1lcmEEUFY8gcy8ImGbFy2ysBxKcpYIgBdvslQq7QL9RJLxTaifJP12z8/P/5HUVyIAGciQ1WQbzzoC229wGNRDDJpWnE9YNh/kHvFLmq9UAGVDHQFeYkZ0ljmC8wvwT7RpZjItt9hGaRafRfhzGk4it9Dfc+R9bNWhvYpsAIQGizj9ghl5Ed7B873wJrghB+7C5yPwMXx9ahN4GJQLgNDmtpIbAG71dPwPAAD//4okXJgAAAAGSURBVAMArWC1fxi8V8YAAAAASUVORK5CYII=", import.meta.url).href,
        iconStyle: {
          width: "24px",
          height: "24px"
        }
      }];
    });
    const onClick = (path) => {
      if (!path) return;
      router.push(path);
    };
    return (_ctx, _cache) => {
      const _component_van_tabbar_item = resolveComponent("van-tabbar-item");
      const _component_van_tabbar = resolveComponent("van-tabbar");
      return openBlock(), createBlock(_component_van_tabbar, {
        modelValue: active.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => active.value = $event),
        border: false,
        placeholder: "",
        style: {
          "height": "100px"
        },
        "inactive-color": "#8B8B8B",
        "active-color": "#121212",
        onChange: onClick
      }, {
        default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(navList.value, (v) => {
          return openBlock(), createBlock(_component_van_tabbar_item, {
            key: v.key,
            name: v.path
          }, {
            icon: withCtx((props) => [props.active ? (openBlock(), createElementBlock("img", {
              key: 0,
              src: v.imgAtv,
              alt: "",
              style: normalizeStyle(v.iconStyle)
            }, null, 12, _hoisted_1)) : (openBlock(), createElementBlock("img", {
              key: 1,
              src: v.img,
              alt: "",
              style: normalizeStyle(v.iconStyle)
            }, null, 12, _hoisted_2))]),
            default: withCtx(() => [createBaseVNode("span", null, toDisplayString(unref(_t18)(v.name)), 1)]),
            _: 2
          }, 1032, ["name"]);
        }), 128))]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
const VTabBar = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d53882c3"]]);
export {
  VTabBar as V
};
