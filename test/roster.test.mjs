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

test('encoded filters stay out of the login action at the hash length limit', () => {
  const filter = '?filter=' + encodeURIComponent('演练分组') + '&page=1'
  const reference = bookmarkNotice(classifyEntry('#/members'), 'web')
  for (const prefix of ['#/members/sample_1', '#/members/sample_1/history', '#/self-fill']) {
    const hash = prefix + filter
    const limit = (hash + '&tag=').padEnd(2048, 'x')
    for (const input of [hash, limit]) {
      const entry = classifyEntry(input)
      if (prefix === '#/self-fill') {
        assert.equal(entry, 'self-fill')
        assert.equal(bookmarkNotice(entry, 'web'), null)
      } else {
        assert.equal(entry, 'management')
        const notice = bookmarkNotice(entry, 'web')
        assert.equal(notice.action.href, '/admin/#/login')
        assert.deepEqual(notice, reference)
      }
    }
    assert.equal(classifyEntry(limit + 'x'), 'unmatched')
  }
})
