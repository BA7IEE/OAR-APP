import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyEntry } from '../contracts/entry.ts'
import { bookmarkNotice } from '../src/bookmark.ts'

test('switching records never carries an identifier or search into the sign-in action', () => {
  const reference = bookmarkNotice(classifyEntry('#/members'), 'web')
  assert.equal(reference.action.href, '/admin/#/login')
  assert.equal(reference.action.rel, 'noreferrer')
  for (const n of [8, 24, 80]) {
    const path = '#/members/' + 'X'.repeat(n) + '/history?filter=SAME&unit=fixture'
    assert.deepEqual(bookmarkNotice(classifyEntry(path), 'web'), reference)
    assert.equal(bookmarkNotice(classifyEntry(path), 'demo').action, null)
  }
  for (const n of [7,81]) {
    assert.equal(classifyEntry('#/members/' + 'X'.repeat(n) + '/history'), 'unmatched')
  }
  assert.equal(bookmarkNotice(classifyEntry('#/self-fill?filter=SAME'), 'web'), null)
})
