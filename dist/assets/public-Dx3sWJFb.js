import { u as useI18n } from "./index-Di77-UUG.js";
const _t18 = (key, params = {}) => {
  if (params && typeof params.t === "function") {
    const { t: t2, ...values } = params;
    return Object.keys(values).length ? t2(key, values) : t2(key);
  }
  const { t } = useI18n();
  return params && Object.keys(params).length ? t(key, params) : t(key);
};
export {
  _t18 as _
};
