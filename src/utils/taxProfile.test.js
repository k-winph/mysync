import { describe, it, expect } from 'vitest'
import { sumTaxableIncome, incomeByCategory, computeDeductions, DEDUCTION_LIMITS } from './taxProfile'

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

describe('computeDeductions', () => {
  it('clamps each item to its cap', () => {
    const d = computeDeductions(
      { socialSecurity: 12000, lifeHealth: 150000, easyReceipt: 99999, other: 50000 },
      0
    )
    expect(d.socialSecurity).toBe(DEDUCTION_LIMITS.socialSecurity) // 9,000
    expect(d.lifeHealth).toBe(DEDUCTION_LIMITS.lifeHealth) // 100,000
    expect(d.easyReceipt).toBe(DEDUCTION_LIMITS.easyReceipt) // 50,000
    expect(d.other).toBe(50000) // no cap
  })

  it('passes values through when under cap', () => {
    const d = computeDeductions({ socialSecurity: 5000, lifeHealth: 20000 }, 0)
    expect(d.socialSecurity).toBe(5000)
    expect(d.lifeHealth).toBe(20000)
    expect(d.total).toBe(25000)
  })

  it('caps donation at 10% of the donation base', () => {
    const d = computeDeductions({ donation: 99999 }, 300000)
    expect(d.donationCap).toBe(30000)
    expect(d.donation).toBe(30000)
  })

  it('allows donation under the 10% cap', () => {
    const d = computeDeductions({ donation: 5000 }, 300000)
    expect(d.donation).toBe(5000)
  })

  it('donation cap is 0 when base is 0 or negative', () => {
    expect(computeDeductions({ donation: 1000 }, 0).donation).toBe(0)
    expect(computeDeductions({ donation: 1000 }, -5000).donation).toBe(0)
  })

  it('totals all items (clamped) including donation', () => {
    const d = computeDeductions(
      { socialSecurity: 9000, lifeHealth: 10000, easyReceipt: 5000, other: 2000, donation: 3000 },
      300000
    )
    expect(d.total).toBe(9000 + 10000 + 5000 + 2000 + 3000)
  })

  it('treats missing/negative as 0', () => {
    const d = computeDeductions({ socialSecurity: -100 }, 0)
    expect(d.socialSecurity).toBe(0)
    expect(d.total).toBe(0)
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
