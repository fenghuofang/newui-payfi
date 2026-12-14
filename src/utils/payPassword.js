const PAY_PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/

export function isValidPayPassword(value) {
  return PAY_PASSWORD_PATTERN.test(String(value || ''))
}

let openPrompt = null
let openSetup = null

export function registerPayPasswordPrompt(opener) {
  openPrompt = opener
}

export function registerPayPasswordSetup(opener) {
  openSetup = opener
}

export function requestPayPassword() {
  if (!openPrompt) {
    return Promise.resolve(null)
  }
  return openPrompt()
}

export function requestPayPasswordSetup() {
  if (!openSetup) {
    return Promise.resolve(null)
  }
  return openSetup()
}
