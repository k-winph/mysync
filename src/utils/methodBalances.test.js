import { describe, it, expect } from 'vitest'
import { computeMethodBalances } from './methodBalances'

const methods = [
  { id: 'm1', name: 'Cash', icon: 'banknote' },
  { id: 'm2', name: 'Transfer', icon: 'arrow-left-right' },
]

describe('computeMethodBalances', () => {
  it('nets income minus expense per method', () => {
    const txs = [
      { type: 'income', amount: 10000, methodId: 'm1' },
      { type: 'expense', amount: 3000, methodId: 'm1' },
      { type: 'income', amount: 5000, methodId: 'm2' },
    ]
    const { rows } = computeMethodBalances(txs, methods)
    expect(rows[0]).toMatchObject({ income: 10000, expense: 3000, net: 7000 })
    expect(rows[1]).toMatchObject({ income: 5000, expense: 0, net: 5000 })
  })

  it('keeps rows in the managed-list order, even with no activity', () => {
    const { rows } = computeMethodBalances([], methods)
    expect(rows.map((r) => r.method.id)).toEqual(['m1', 'm2'])
    expect(rows.every((r) => r.net === 0)).toBe(true)
  })

  it('groups missing and unknown methodIds into the unknown bucket', () => {
    const txs = [
      { type: 'expense', amount: 1200 }, // no methodId
      { type: 'income', amount: 800, methodId: 'gone' }, // method not in list
      { type: 'expense', amount: 500, methodId: 'm1' },
    ]
    const { rows, unknown } = computeMethodBalances(txs, methods)
    expect(rows[0].net).toBe(-500)
    expect(unknown).toMatchObject({ income: 800, expense: 1200, net: -400 })
  })

  it('totalNet equals the all-time running balance (Σincome − Σexpense)', () => {
    const txs = [
      { type: 'income', amount: 10000, methodId: 'm1' },
      { type: 'expense', amount: 3000, methodId: 'm2' },
      { type: 'expense', amount: 2000 }, // unassigned
    ]
    const { totalNet } = computeMethodBalances(txs, methods)
    const running = txs.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0)
    expect(totalNet).toBe(running)
    expect(totalNet).toBe(5000)
  })

  it('is safe with empty / missing inputs', () => {
    expect(computeMethodBalances(undefined, undefined)).toEqual({ rows: [], unknown: { income: 0, expense: 0, net: 0 }, totalNet: 0 })
  })
})
