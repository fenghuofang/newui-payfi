import { Ed25519KeyIdentity, DelegationChain, DelegationIdentity } from '@dfinity/identity'

const IDENTITY_KEY = 'edIdentity'
const DELEGATION_KEY = 'delegationChain'
const EXPIRES_KEY = 'sessionExpiresAt'
const PINIA_USER_KEY = 'user'
const SENSITIVE_FIELDS = ['edIdentity', 'sessionKey', 'signature', 'walletPubKeyHex', 'finalIdentity', 'agent', 'Uintdata']

let sessionIdentity = null
let sessionDelegation = null
let expiryHandler = null
let reloginQueued = false

export function onSessionExpired(handler) {
  expiryHandler = handler
}

function writeTabSession() {
  if (!sessionIdentity || !sessionDelegation) return
  sessionStorage.setItem(IDENTITY_KEY, JSON.stringify(sessionIdentity.toJSON()))
  sessionStorage.setItem(DELEGATION_KEY, JSON.stringify(sessionDelegation.toJSON()))
}

function readStoredSession(rawIdentity, rawDelegation) {
  sessionIdentity = Ed25519KeyIdentity.fromParsedJson(JSON.parse(rawIdentity))
  sessionDelegation = DelegationChain.fromJSON(JSON.parse(rawDelegation))
}

export function saveSession(identity, delegationChain) {
  sessionIdentity = identity
  sessionDelegation = delegationChain
  localStorage.removeItem(IDENTITY_KEY)
  localStorage.removeItem(DELEGATION_KEY)
  sessionStorage.removeItem(EXPIRES_KEY)
  writeTabSession()
}

export function invalidateSessionAndRelogin() {
  clearSession()
  if (reloginQueued) return
  reloginQueued = true
  try {
    const pending = expiryHandler?.()
    Promise.resolve(pending).finally(() => {
      reloginQueued = false
    })
  } catch (error) {
    reloginQueued = false
  }
}

export function clearSession() {
  sessionIdentity = null
  sessionDelegation = null
  localStorage.removeItem(IDENTITY_KEY)
  localStorage.removeItem(DELEGATION_KEY)
  sessionStorage.removeItem(IDENTITY_KEY)
  sessionStorage.removeItem(DELEGATION_KEY)
  sessionStorage.removeItem(EXPIRES_KEY)
}

export function hasSession() {
  return sessionIdentity != null && sessionDelegation != null
}

export function getFinalIdentity() {
  if (!hasSession()) {
    throw new Error('登录已失效，请重新连接钱包')
  }
  return DelegationIdentity.fromDelegation(sessionIdentity, sessionDelegation)
}

function absorbLegacySession() {
  localStorage.removeItem(IDENTITY_KEY)
  localStorage.removeItem(DELEGATION_KEY)
}

function restoreTabSession() {
  sessionStorage.removeItem(EXPIRES_KEY)
  const rawIdentity = sessionStorage.getItem(IDENTITY_KEY)
  const rawDelegation = sessionStorage.getItem(DELEGATION_KEY)
  if (!rawIdentity || !rawDelegation) {
    if (rawIdentity || rawDelegation) clearSession()
    return
  }
  try {
    readStoredSession(rawIdentity, rawDelegation)
  } catch (error) {
    clearSession()
  }
}

function purgePersistedSecrets() {
  const raw = localStorage.getItem(PINIA_USER_KEY)
  if (!raw) return
  try {
    const data = JSON.parse(raw)
    let changed = false
    for (const field of SENSITIVE_FIELDS) {
      if (!(field in data) || data[field] == null || data[field] === '' || (Array.isArray(data[field]) && data[field].length === 0)) {
        continue
      }
      data[field] = field === 'Uintdata' ? [] : field === 'agent' || field === 'finalIdentity' ? null : ''
      changed = true
    }
    if (changed) localStorage.setItem(PINIA_USER_KEY, JSON.stringify(data))
  } catch (error) {
    localStorage.removeItem(PINIA_USER_KEY)
  }
}

export function initSessionVault() {
  absorbLegacySession()
  restoreTabSession()
  if (sessionIdentity && sessionDelegation) writeTabSession()
  purgePersistedSecrets()
}
