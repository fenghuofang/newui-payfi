import { r as ref, o as onMounted, R as onUnmounted } from "./index-Di77-UUG.js";
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}
function useScreen(threshold = 992) {
  const isMobile = ref(window.innerWidth <= threshold);
  const debouncedCheckWindowSize = debounce(() => {
    isMobile.value = window.innerWidth <= threshold;
  }, 100);
  onMounted(() => {
    window.addEventListener("resize", debouncedCheckWindowSize);
  });
  onUnmounted(() => {
    window.removeEventListener("resize", debouncedCheckWindowSize);
  });
  return {
    isMobile
  };
}
export {
  useScreen as u
};
