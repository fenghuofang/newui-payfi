const PAY_PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;
function isValidPayPassword(value) {
  return PAY_PASSWORD_PATTERN.test(String(value || ""));
}
let openPrompt = null;
let openSetup = null;
function registerPayPasswordPrompt(opener) {
  openPrompt = opener;
}
function registerPayPasswordSetup(opener) {
  openSetup = opener;
}
function requestPayPassword() {
  if (!openPrompt) {
    return Promise.resolve(null);
  }
  return openPrompt();
}
function requestPayPasswordSetup() {
  if (!openSetup) {
    return Promise.resolve(null);
  }
  return openSetup();
}
export {
  registerPayPasswordPrompt as a,
  requestPayPasswordSetup as b,
  requestPayPassword as c,
  isValidPayPassword as i,
  registerPayPasswordSetup as r
};
