import test from 'node:test'
import assert from 'node:assert/strict'
import { getBirthdayStats } from '../src/lib/utils.ts'

const birthDate = '2006-05-26'

test('level is age out of 200 and XP follows the birthday year', () => {
  const stats = getBirthdayStats(birthDate, new Date('2026-12-03T10:00:00Z'))
  assert.equal(stats.age, 20)
  assert.equal(stats.ageProgress, 10)
  assert.equal(stats.daysElapsed, 191)
  assert.equal(stats.daysInYear, 365)
  assert.equal(stats.daysUntilBirthday, 174)
  assert.equal(stats.xpProgress, 191 / 365 * 100)
})

test('XP is nearly full the day before a birthday', () => {
  const stats = getBirthdayStats(birthDate, new Date('2027-05-25T10:00:00Z'))
  assert.equal(stats.age, 20)
  assert.equal(stats.daysElapsed, 364)
  assert.ok(stats.xpProgress > 99 && stats.xpProgress < 100)
  assert.equal(stats.daysUntilBirthday, 1)
})

test('the birthday raises the level and resets XP for the next year', () => {
  const stats = getBirthdayStats(birthDate, new Date('2027-05-26T10:00:00Z'))
  assert.equal(stats.age, 21)
  assert.equal(stats.isBirthday, true)
  assert.equal(stats.daysElapsed, 0)
  assert.equal(stats.xpProgress, 0)
  assert.equal(stats.daysUntilBirthday, 366)
})

test('a birthday year containing February 29 has 366 days', () => {
  const stats = getBirthdayStats(birthDate, new Date('2028-05-25T10:00:00Z'))
  assert.equal(stats.daysElapsed, 365)
  assert.equal(stats.daysInYear, 366)
  assert.equal(stats.daysUntilBirthday, 1)
})

test('the rollover uses Johannesburg midnight, not the visitor timezone', () => {
  const before = getBirthdayStats(birthDate, new Date('2026-05-25T21:59:59Z'))
  const after = getBirthdayStats(birthDate, new Date('2026-05-25T22:00:00Z'))
  assert.equal(before.age, 19)
  assert.equal(after.age, 20)
  assert.equal(after.xpProgress, 0)
})

test('the level bar never exceeds its maximum', () => {
  const stats = getBirthdayStats(birthDate, new Date('2207-05-26T10:00:00Z'))
  assert.equal(stats.ageProgress, 100)
})
