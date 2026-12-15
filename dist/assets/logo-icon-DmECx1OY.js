const loadingSpinner = `
<div class="lv-loading">
  <svg class="lv-loading__svg" viewBox="0 0 120 120">
    <circle class="lv-loading__track" cx="60" cy="60" r="52" />
    <circle class="lv-loading__stroke lv-loading__stroke--primary" cx="60" cy="60" r="52" />
    <circle class="lv-loading__stroke lv-loading__stroke--secondary" cx="60" cy="60" r="52" />
  </svg>
  <div class="lv-loading__center">
    <span class="lv-loading__label">Loading</span>
    <span class="lv-loading__caption">Syncing Markets</span>
  </div>
</div>
`;
const loadingText = "";
const loadingBackground = "linear-gradient(170deg, rgba(8, 14, 32, 0.9), rgba(6, 24, 52, 0.74))";
const loadingCustomClass = "lv-loading-mask";
const baseOptions = {
  text: loadingText,
  background: loadingBackground,
  customClass: loadingCustomClass,
  spinner: loadingSpinner
};
const useLoadingOverlay = () => {
  const createLoadingOptions = (options = {}) => ({
    ...baseOptions,
    ...options
  });
  return {
    loadingSpinner,
    loadingBackground,
    loadingText,
    loadingCustomClass,
    createLoadingOptions
  };
};
const _imports_0 = "" + new URL("mytx-lvGqEikJ.png", import.meta.url).href;
export {
  _imports_0 as _,
  useLoadingOverlay as u
};
