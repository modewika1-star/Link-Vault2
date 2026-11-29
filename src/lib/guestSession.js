// Guest mode is intentionally kept in memory only.
// A full page refresh creates a fresh app runtime and ends the guest session.
let guestSessionActive = false

export function isGuestSession() {
  return guestSessionActive
}

export function startGuestSession() {
  guestSessionActive = true
  return true
}

export function endGuestSession() {
  guestSessionActive = false
  return true
}
