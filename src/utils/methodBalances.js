// Pure helper: all-time balance (net flow) per payment method, derived straight
// from transactions. There is no stored opening balance and no transfers between
// methods, so a method's "balance" is simply what has flowed through it:
//   net = income routed to it − expense routed to it.
//
// Transactions with no methodId, or a methodId that is not in `methods` (e.g. a
// deleted method, or data created before payment methods existed), fall into the
// `unknown` bucket. `totalNet` === the all-time running balance (Σincome−Σexpense),
// so the view can reconcile against the dashboard balance. All amounts are satang.
export function computeMethodBalances(transactions, methods) {
  const list = Array.isArray(methods) ? methods : []
  const known = new Map(list.map((m) => [m.id, { income: 0, expense: 0 }]))
  let unIncome = 0
  let unExpense = 0

  for (const t of transactions || []) {
    const bucket = t && t.methodId && known.has(t.methodId) ? known.get(t.methodId) : null
    const amt = t && typeof t.amount === 'number' ? t.amount : 0
    if (bucket) {
      if (t.type === 'income') bucket.income += amt
      else bucket.expense += amt
    } else if (t && t.type === 'income') {
      unIncome += amt
    } else {
      unExpense += amt
    }
  }

  const rows = list.map((m) => {
    const b = known.get(m.id)
    return { method: m, income: b.income, expense: b.expense, net: b.income - b.expense }
  })
  const unknown = { income: unIncome, expense: unExpense, net: unIncome - unExpense }
  const totalNet = rows.reduce((s, r) => s + r.net, 0) + unknown.net
  return { rows, unknown, totalNet }
}
