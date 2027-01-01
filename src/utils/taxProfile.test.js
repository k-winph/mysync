import { describe, it, expect } from 'vitest'
import { sumTaxableIncome, incomeByCategory } from './taxProfile'

// amounts are in satang; helper returns whole baht
const txs = [
  { type: 'income', amount: 4500000, categoryId: 'salary', tags: ['work'], date: '2026-01-25' }, // 45,000
  { type: 'income', amount: 650000, categoryId: 'tutor', tags: ['work'], date: '2026-02-12' }, //  6,500
  { type: 'income', amount: 2000000, categoryId: 'gift', tags: ['family'], date: '2026-03-01' }, // 20,000 (parents)
  { type: 'income', amount: 1000000, categoryId: 'salary', tags: ['work'], date: '2025-12-31' }, // other year
  { type: 'expense', amount: 9900, categoryId: 'food', tags: ['work'], date: '2026-01-02' }, // not income
]

describe('sumTaxableIncome', () => {
  it('sums only ticked categories within the year (baht)', () => {
    expect(sumTaxableIncome(txs, 2026, { categoryIds: ['salary', 'tutor'] })).toBe(51500)
  })

  it('excludes unticked categories (e.g. gift from parents)', () => {
    expect(sumTaxableIncome(txs, 2026, { categoryIds: ['salary'] })).toBe(45000)
  })

  it('matches by tag name too', () => {
    // 'work' tag hits salary + tutor (both 2026); gift has 'family'
    expect(sumTaxableIncome(txs, 2026, { tagNames: ['work'] })).toBe(51500)
  })

  it('union of category and tag counts a transaction once (no double count)', () => {
    // salary matches both its category and its 'work' tag -> counted once
    expect(sumTaxableIncome(txs, 2026, { categoryIds: ['salary'], tagNames: ['work'] })).toBe(51500)
  })

  it('respects the year filter', () => {
    expect(sumTaxableIncome(txs, 2025, { categoryIds: ['salary'] })).toBe(10000)
  })

  it('ignores expenses', () => {
    expect(sumTaxableIncome(txs, 2026, { tagNames: ['work'] })).toBe(51500) // expense with 'work' not added
  })

  it('returns 0 when nothing is selected', () => {
    expect(sumTaxableIncome(txs, 2026, {})).toBe(0)
    expect(sumTaxableIncome(txs, 2026, { categoryIds: [], tagNames: [] })).toBe(0)
  })

  it('handles missing/empty input safely', () => {
    expect(sumTaxableIncome(undefined, 2026, { categoryIds: ['salary'] })).toBe(0)
    expect(sumTaxableIncome([], 2026, { categoryIds: ['salary'] })).toBe(0)
  })
})

describe('incomeByCategory', () => {
  it('totals income per category for the year (baht)', () => {
    const m = incomeByCategory(txs, 2026)
    expect(m.get('salary')).toBe(45000)
    expect(m.get('tutor')).toBe(6500)
    expect(m.get('gift')).toBe(20000)
    expect(m.has('food')).toBe(false) // expense excluded
  })
})
