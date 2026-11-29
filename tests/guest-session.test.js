import assert from 'node:assert/strict'
import test from 'node:test'
import { endGuestSession, isGuestSession, startGuestSession } from '../src/lib/guestSession.js'

test('guest mode is disabled in a fresh app runtime', async () => {
  endGuestSession()
  assert.equal(isGuestSession(), false)

  startGuestSession()
  assert.equal(isGuestSession(), true)

  const refreshedRuntime = await import('../src/lib/guestSession.js?fresh-runtime')
  assert.equal(refreshedRuntime.isGuestSession(), false)
})

test('guest mode can be cleared before navigating to login or sign up', () => {
  startGuestSession()
  assert.equal(isGuestSession(), true)

  endGuestSession()
  assert.equal(isGuestSession(), false)
})
