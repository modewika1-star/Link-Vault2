const GUEST_SESSION_KEY = 'link-vault:guest-session'

function getSessionStorage() {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage
  } catch {
    return null
  }
}

export function isGuestSession(storage = getSessionStorage()) {
  try {
    return storage?.getItem(GUEST_SESSION_KEY) === 'true'
  } catch {
    return false
  }
}

export function startGuestSession(storage = getSessionStorage()) {
  if (!storage) return false
  try {
    storage.setItem(GUEST_SESSION_KEY, 'true')
    return true
  } catch {
    return false
  }
}

export function endGuestSession(storage = getSessionStorage()) {
  if (!storage) return false
  try {
    storage.removeItem(GUEST_SESSION_KEY)
    return true
  } catch {
    return false
  }
}
