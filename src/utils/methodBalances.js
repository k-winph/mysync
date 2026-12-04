// Pure helper: all-time balance per payment method, derived from transactions
// plus two optional manual corrections (so the shown balance can match reality
// without editing any transaction):
//
//   ① openingBalance (satang) on a method — a fixed offset for money that exists
//      outside the tracked flow (e.g. a starting balance). net = opening + flow.
//   ② unspecifiedMethodId — fold untagged activity (transactions with no/unknown
//      methodId) into one chosen method, so its balance includes that money and
//      the "Unspecified" bucket disappears.
//
// flow = income − expense routed to the method. net = openingBalance + flow.
// `totalNet` = Σ net + unknown.net (== running balance when there are no openings
// and untagged activity is either shown or folded). All amounts are satang.
export function computeMethodBalances(transactions, methods, unspecifiedMethodId = null) {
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

  // ② Fold untagged activity into the chosen method, then empty the bucket.
  const target = unspecifiedMethodId && known.has(unspecifiedMethodId) ? known.get(unspecifiedMethodId) : null
  if (target) {
    target.income += unIncome
    target.expense += unExpense
    unIncome = 0
    unExpense = 0
  }

  const rows = list.map((m) => {
    const b = known.get(m.id)
    const opening = typeof m.openingBalance === 'number' ? m.openingBalance : 0 // ①
    const flow = b.income - b.expense
    return { method: m, income: b.income, expense: b.expense, opening, flow, net: opening + flow }
  })
  const unknown = { income: unIncome, expense: unExpense, net: unIncome - unExpense }
  const totalNet = rows.reduce((s, r) => s + r.net, 0) + unknown.net
  return { rows, unknown, totalNet }
}
