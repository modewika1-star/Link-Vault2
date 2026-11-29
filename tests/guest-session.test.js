import assert from 'node:assert/strict'
import test from 'node:test'
import { endGuestSession, isGuestSession, startGuestSession } from '../src/lib/guestSession.js'

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial))
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  }
}

test('guest mode is off until the visitor chooses to continue as a guest', () => {
  const storage = createStorage()
  assert.equal(isGuestSession(storage), false)
  assert.equal(startGuestSession(storage), true)
  assert.equal(isGuestSession(storage), true)
})

test('guest mode can be cleared when the visitor chooses login or sign up', () => {
  const storage = createStorage()
  startGuestSession(storage)
  assert.equal(endGuestSession(storage), true)
  assert.equal(isGuestSession(storage), false)
})

test('storage errors do not break the auth or workspace flow', () => {
  const storage = {
    getItem() { throw new Error('Storage unavailable') },
    setItem() { throw new Error('Storage unavailable') },
    removeItem() { throw new Error('Storage unavailable') },
  }
  assert.equal(isGuestSession(storage), false)
  assert.equal(startGuestSession(storage), false)
  assert.equal(endGuestSession(storage), false)
})

test('guest mode helpers safely handle a missing browser storage API', () => {
  assert.equal(isGuestSession(null), false)
  assert.equal(startGuestSession(null), false)
  assert.equal(endGuestSession(null), false)
})
