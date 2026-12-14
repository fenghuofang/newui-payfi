import { invalidateSessionAndRelogin } from '@/utils/sessionVault.js'

function errorText(error) {
  const texts = []
  const seen = new Set()
  let current = error
  while (current && typeof current === 'object' && !seen.has(current)) {
    seen.add(current)
    if (typeof current.message === 'string') texts.push(current.message)
    if (typeof current.body === 'string') texts.push(current.body)
    current = current.cause
  }
  if (typeof error === 'string') texts.push(error)
  return texts.join('\n')
}

export function isExpiredDelegationError(error) {
  return /invalid delegation expiry|specified sender delegation has expired/i.test(errorText(error))
}

export function guardDelegationActor(actor) {
  if (!actor || typeof actor !== 'object') return actor
  return new Proxy(actor, {
    get(target, prop, receiver) {
      const value = Reflect.get(target, prop, receiver)
      if (typeof value !== 'function') return value
      return (...args) => {
        try {
          const result = value.apply(target, args)
          if (result && typeof result.then === 'function') {
            return result.catch((error) => {
              if (isExpiredDelegationError(error)) invalidateSessionAndRelogin()
              throw error
            })
          }
          return result
        } catch (error) {
          if (isExpiredDelegationError(error)) invalidateSessionAndRelogin()
          throw error
        }
      }
    },
  })
}
