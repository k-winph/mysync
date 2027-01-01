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

// --- Deductions (part 2) ----------------------------------------------------
// A curated set of commonly-used deductions with stable caps. The personal
// allowance (60,000) is NOT here — calcTax() already applies it — so this sum is
// passed to calcTax as `extra` (additional deductions beyond personal+expense).
//
// `donation` is special: Thai rules cap a general donation at 10% of income after
// expenses and all OTHER allowances, so its cap is computed from a caller-supplied
// base and passed in, not fixed here. `other` is a free catch-all (no cap) for
// things outside this curated set (RMF / Thai ESG / spouse / children / parents…).
export const DEDUCTION_LIMITS = {
  socialSecurity: 9000, // ประกันสังคม (ม.33)
  lifeHealth: 100000, // ประกันชีวิต + สุขภาพตนเอง (สุขภาพตนเองส่วนนี้ ≤25,000 รวมในก้อน 100,000)
  easyReceipt: 50000, // Easy E-Receipt — changes yearly; verify the period & cap
}

function clampTo(v, cap) {
  const n = Math.round(Number(v) || 0)
  if (n <= 0) return 0
  return cap == null ? n : Math.min(n, cap)
}

/**
 * Clamp each curated deduction to its cap and total them (whole baht).
 * @param {object} ded  { socialSecurity, lifeHealth, donation, easyReceipt, other } (baht)
 * @param {number} donationBase  income after expense & other allowances, for the 10% donation cap
 * @returns {{ socialSecurity, lifeHealth, donation, easyReceipt, other, donationCap, total }}
 */
export function computeDeductions(ded = {}, donationBase = 0) {
  const socialSecurity = clampTo(ded.socialSecurity, DEDUCTION_LIMITS.socialSecurity)
  const lifeHealth = clampTo(ded.lifeHealth, DEDUCTION_LIMITS.lifeHealth)
  const easyReceipt = clampTo(ded.easyReceipt, DEDUCTION_LIMITS.easyReceipt)
  const other = clampTo(ded.other, null)
  const donationCap = Math.max(0, Math.round((Number(donationBase) || 0) * 0.1))
  const donation = clampTo(ded.donation, donationCap)
  const total = socialSecurity + lifeHealth + easyReceipt + other + donation
  return { socialSecurity, lifeHealth, easyReceipt, other, donation, donationCap, total }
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
