import dayjs from 'dayjs'

// Helpers for the Tax page's "pull income from the app" feature.
//
// Which recorded income counts as assessable income (เงินได้พึงประเมิน) is the
// user's choice: they tick income categories and/or tags. A transaction counts
// when it is income, dated within the target calendar year, and matches at least
// one ticked category OR tag (union — a transaction matching both is counted
// once). Amounts are stored in satang; tax figures are whole baht, so the sum is
// converted and rounded to baht.

/**
 * Sum assessable income (in whole baht) for one calendar year.
 * @param {Array} transactions  all transactions ({ type, amount(satang), categoryId, tags[], date })
 * @param {number} year         calendar year, e.g. 2026
 * @param {object} sel          { categoryIds?: string[], tagNames?: string[] }
 * @returns {number} whole baht
 */
export function sumTaxableIncome(transactions, year, sel = {}) {
  const cats = new Set(sel.categoryIds || [])
  const tags = new Set(sel.tagNames || [])
  if (cats.size === 0 && tags.size === 0) return 0

  let satang = 0
  for (const t of transactions || []) {
    if (!t || t.type !== 'income') continue
    if (!t.date || dayjs(t.date).year() !== year) continue
    const byCat = t.categoryId && cats.has(t.categoryId)
    const byTag = Array.isArray(t.tags) && t.tags.some((name) => tags.has(name))
    if (byCat || byTag) satang += t.amount || 0
  }
  return Math.round(satang / 100)
}

/**
 * Per-category income totals (whole baht) for one year, income categories only —
 * used to show the user how much each category would contribute while they pick.
 * @returns {Map<string, number>} categoryId -> baht
 */
export function incomeByCategory(transactions, year) {
  const map = new Map()
  for (const t of transactions || []) {
    if (!t || t.type !== 'income') continue
    if (!t.date || dayjs(t.date).year() !== year || !t.categoryId) continue
    map.set(t.categoryId, (map.get(t.categoryId) || 0) + (t.amount || 0))
  }
  for (const [id, satang] of map) map.set(id, Math.round(satang / 100))
  return map
}
