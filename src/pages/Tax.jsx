import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Info, Calculator, Download, Check } from 'lucide-react'
import dayjs from 'dayjs'
import { strings } from '../constants/strings'
import { calcTax, expenseDeduction } from '../utils/tax'
import { TAX_BRACKETS, PERSONAL_ALLOWANCE } from '../constants/taxBrackets'
import { sumTaxableIncome, incomeByCategory, computeDeductions, DEDUCTION_LIMITS } from '../utils/taxProfile'
import { useStore } from '../store/useStore'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import Button from '../components/ui/Button'
import CategoryIcon from '../components/CategoryIcon'
import PageHeader from '../components/PageHeader'

// Format a whole-unit number for display (tax figures are whole, not minor).
function baht(n, currency = 'THB') {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: 0,
    }).format(Math.round(n || 0))
  } catch {
    return `${Math.round(n || 0).toLocaleString('en-US')} ${currency}`
  }
}

// Parse a user-typed money string into a number (baht).
function parseNum(text) {
  if (!text) return 0
  const v = parseFloat(String(text).replace(/[^0-9.]/g, ''))
  return Number.isNaN(v) ? 0 : v
}

// Format a raw input value with thousands separators as the user types,
// e.g. "500000" -> "500,000". Keeps only digits (whole baht).
function formatThousands(text) {
  const digits = String(text).replace(/[^0-9]/g, '')
  if (digits === '') return ''
  return Number(digits).toLocaleString('en-US')
}

function Line({ label, value, strong }) {
  return (
    <div className="flex items-center justify-between py-1 text-sm">
      <span className={strong ? 'font-semibold' : 'text-ink-2 dark:text-ink-2'}>
        {label}
      </span>
      <span className={strong ? 'font-bold' : 'font-medium'}>{value}</span>
    </div>
  )
}

// A single editable deduction row (label + optional cap/hint + whole-baht input).
function DeductionField({ label, hint, value, onChange }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label className="text-sm font-medium">{label}</label>
        {hint && <span className="shrink-0 text-xs text-faint">{hint}</span>}
      </div>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0"
        className="input-base"
      />
    </div>
  )
}

export default function Tax() {
  const navigate = useNavigate()
  const currency = useStore((s) => s.settings.primaryCurrency)

  const [income, setIncome] = useState('')
  const [infoOpen, setInfoOpen] = useState(false)

  // --- "Pull income from records" (part 1) ---------------------------------
  const categories = useStore((s) => s.categories)
  const tags = useStore((s) => s.tags)
  const transactions = useStore((s) => s.transactions)
  const updateSettings = useStore((s) => s.updateSettings)
  // Optional + backward-compat: old users have no taxProfile yet.
  const taxProfile = useStore((s) => s.settings.taxProfile)
  const savedCats = taxProfile?.taxableCategoryIds ?? []
  const savedTags = taxProfile?.taxableTagNames ?? []

  const nowYear = dayjs().year()
  const [pullOpen, setPullOpen] = useState(false)
  const [year, setYear] = useState(nowYear)
  const [pickCats, setPickCats] = useState(savedCats)
  const [pickTags, setPickTags] = useState(savedTags)
  const [pulledYear, setPulledYear] = useState(null)

  const incomeCategories = useMemo(
    () => categories.filter((c) => c.type === 'income' && !c.archived),
    [categories]
  )
  const catTotals = useMemo(() => incomeByCategory(transactions, year), [transactions, year])
  const previewSum = sumTaxableIncome(transactions, year, {
    categoryIds: pickCats,
    tagNames: pickTags,
  })

  const openPull = () => {
    setPickCats(savedCats)
    setPickTags(savedTags)
    setPullOpen(true)
  }
  const toggleCat = (id) =>
    setPickCats((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]))
  const toggleTag = (name) =>
    setPickTags((a) => (a.includes(name) ? a.filter((x) => x !== name) : [...a, name]))
  // --- Itemized deductions (part 2) ----------------------------------------
  const savedDed = taxProfile?.deductions ?? {}
  const [ded, setDed] = useState(() => ({
    socialSecurity: savedDed.socialSecurity ? formatThousands(String(savedDed.socialSecurity)) : '',
    lifeHealth: savedDed.lifeHealth ? formatThousands(String(savedDed.lifeHealth)) : '',
    donation: savedDed.donation ? formatThousands(String(savedDed.donation)) : '',
    easyReceipt: savedDed.easyReceipt ? formatThousands(String(savedDed.easyReceipt)) : '',
    other: savedDed.other ? formatThousands(String(savedDed.other)) : '',
  }))

  const parseDed = (d) => ({
    socialSecurity: parseNum(d.socialSecurity),
    lifeHealth: parseNum(d.lifeHealth),
    donation: parseNum(d.donation),
    easyReceipt: parseNum(d.easyReceipt),
    other: parseNum(d.other),
  })

  // Persist the whole taxProfile (income picks + deductions) so nothing is lost.
  const persistProfile = (patch) =>
    updateSettings({
      taxProfile: {
        taxableCategoryIds: savedCats,
        taxableTagNames: savedTags,
        deductions: parseDed(ded),
        ...patch,
      },
    })

  const setDedField = (key, raw) => {
    const next = { ...ded, [key]: formatThousands(raw) }
    setDed(next)
    persistProfile({ deductions: parseDed(next) })
  }

  const applyPull = () => {
    updateSettings({
      taxProfile: {
        taxableCategoryIds: pickCats,
        taxableTagNames: pickTags,
        deductions: parseDed(ded),
      },
    })
    setIncome(formatThousands(String(previewSum)))
    setPulledYear(year)
    setPullOpen(false)
  }

  // Compute deductions, then tax. The general-donation cap is 10% of income after
  // expenses and all other allowances (personal + the clamped non-donation items).
  const incomeNum = parseNum(income)
  const dedParsed = parseDed(ded)
  const preDed = computeDeductions({ ...dedParsed, donation: 0 }, 0)
  const donationBase = Math.max(
    0,
    incomeNum - expenseDeduction(incomeNum) - PERSONAL_ALLOWANCE -
      (preDed.socialSecurity + preDed.lifeHealth + preDed.easyReceipt + preDed.other)
  )
  const dedR = computeDeductions(dedParsed, donationBase)

  const r = useMemo(
    () => calcTax({ income: incomeNum, extra: dedR.total }),
    [incomeNum, dedR.total]
  )

  return (
    <div className="space-y-5">
      <PageHeader
        icon={Calculator}
        title={strings.tax.title}
        subtitle={strings.tax.subtitle}
        onBack={() => navigate('/')}
        right={
          <button
            onClick={() => setInfoOpen(true)}
            className="rounded-full p-2 text-muted hover:bg-surface-2 dark:hover:bg-surface-2"
            aria-label={strings.tax.infoAria}
          >
            <Info size={22} />
          </button>
        }
      />

      {/* Inputs */}
      <Card className="space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label className="block text-sm font-medium">
              {strings.tax.annualIncome}{' '}
              <span className="font-normal text-faint">({strings.tax.perYear})</span>
            </label>
            <button
              type="button"
              onClick={openPull}
              className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium
                text-brand-600 transition hover:bg-brand-50 active:scale-95
                dark:text-brand-500 dark:hover:bg-brand-600/20"
            >
              <Download size={14} /> {strings.tax.pullFromApp}
            </button>
          </div>
          <input
            type="text"
            inputMode="numeric"
            value={income}
            onChange={(e) => setIncome(formatThousands(e.target.value))}
            placeholder="0"
            className="input-base text-lg font-semibold"
          />
          {pulledYear && (
            <p className="mt-1 text-xs text-faint">{strings.tax.pulledNote(pulledYear)}</p>
          )}
        </div>
        <div className="space-y-3 border-t border-line-2 pt-3 dark:border-line-2">
          <h3 className="text-sm font-semibold text-muted">{strings.tax.dedTitle}</h3>

          {/* Personal allowance — always applied by calcTax; shown for clarity */}
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {strings.tax.personalFixed}{' '}
              <span className="font-normal text-faint">({strings.tax.autoTag})</span>
            </span>
            <span className="text-muted">{baht(PERSONAL_ALLOWANCE, currency)}</span>
          </div>

          <DeductionField
            label={strings.tax.socialSecurity}
            hint={strings.tax.capMax(DEDUCTION_LIMITS.socialSecurity)}
            value={ded.socialSecurity}
            onChange={(v) => setDedField('socialSecurity', v)}
          />
          <DeductionField
            label={strings.tax.lifeHealth}
            hint={strings.tax.capMax(DEDUCTION_LIMITS.lifeHealth)}
            value={ded.lifeHealth}
            onChange={(v) => setDedField('lifeHealth', v)}
          />
          <DeductionField
            label={strings.tax.donation}
            hint={`${strings.tax.capPct} (${baht(dedR.donationCap, currency)})`}
            value={ded.donation}
            onChange={(v) => setDedField('donation', v)}
          />
          <DeductionField
            label={strings.tax.easyReceipt}
            hint={`${strings.tax.capMax(DEDUCTION_LIMITS.easyReceipt)} · ${strings.tax.easyReceiptNote}`}
            value={ded.easyReceipt}
            onChange={(v) => setDedField('easyReceipt', v)}
          />
          <DeductionField
            label={strings.tax.dedOther}
            hint={strings.tax.dedOtherHint}
            value={ded.other}
            onChange={(v) => setDedField('other', v)}
          />

          <div className="flex items-center justify-between border-t border-line-2 pt-2 text-sm font-semibold dark:border-line-2">
            <span>{strings.tax.dedTotal}</span>
            <span>{baht(dedR.total, currency)}</span>
          </div>
        </div>
      </Card>

      {/* Result */}
      <Card className="bg-gradient-to-br from-brand-600 to-brand-700 text-white">
        <p className="text-sm opacity-80">{strings.tax.result}</p>
        <p className="text-3xl font-bold">{baht(r.tax, currency)}</p>
        <div className="mt-2 flex gap-4 text-sm opacity-90">
          <span>
            {strings.tax.effectiveRate}: {r.effectiveRate.toFixed(1)}%
          </span>
          <span>
            {strings.tax.afterTax}: {baht(r.income - r.tax, currency)}
          </span>
        </div>
      </Card>

      {/* Deductions breakdown */}
      <div>
        <h2 className="mb-2 text-sm font-semibold text-muted">{strings.tax.breakdownTitle}</h2>
        <Card>
          <Line label={strings.tax.personal} value={baht(r.personal, currency)} />
          <Line label={strings.tax.expense} value={baht(r.expense, currency)} />
          <Line label={strings.tax.extra} value={baht(r.extra, currency)} />
          <div className="my-1 border-t border-line-2 dark:border-line-2" />
          <Line label={strings.tax.totalDeductions} value={baht(r.deductions, currency)} strong />
          <Line label={strings.tax.taxableIncome} value={baht(r.taxable, currency)} strong />
        </Card>
      </div>

      {/* Per-bracket breakdown */}
      <div>
        <h2 className="mb-2 text-sm font-semibold text-muted">{strings.tax.bracketsTitle}</h2>
        <Card>
          {r.breakdown.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted">{strings.tax.noTax}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-faint">
                    <th className="pb-2 font-medium">{strings.tax.band}</th>
                    <th className="pb-2 text-center font-medium">{strings.tax.rate}</th>
                    <th className="pb-2 text-right font-medium">{strings.tax.taxedAmount}</th>
                    <th className="pb-2 text-right font-medium">{strings.tax.taxAmount}</th>
                  </tr>
                </thead>
                <tbody>
                  {r.breakdown.map((b, i) => (
                    <tr key={i} className="border-t border-line-2 dark:border-line-2">
                      <td className="py-1.5 text-xs text-muted">
                        {b.from.toLocaleString()}–
                        {b.to === Infinity ? '∞' : b.to.toLocaleString()}
                      </td>
                      <td className="py-1.5 text-center">{Math.round(b.rate * 100)}%</td>
                      <td className="py-1.5 text-right">{baht(b.taxable, currency)}</td>
                      <td className="py-1.5 text-right font-semibold">{baht(b.tax, currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Disclaimer */}
      <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800
        dark:bg-amber-900/20 dark:text-amber-300">
        <Info size={16} className="mt-0.5 shrink-0" />
        <p>{strings.tax.disclaimer}</p>
      </div>

      {/* Pull-income picker — choose which recorded income counts as assessable */}
      <Modal open={pullOpen} onClose={() => setPullOpen(false)} title={strings.tax.pullTitle}>
        <div className="space-y-4">
          <p className="text-xs text-faint">{strings.tax.pullHint}</p>

          {/* Year */}
          <div className="flex gap-2">
            {[
              { y: nowYear, label: strings.tax.yearThis },
              { y: nowYear - 1, label: strings.tax.yearLast },
            ].map((o) => (
              <button
                key={o.y}
                type="button"
                onClick={() => setYear(o.y)}
                className={`flex-1 rounded-lg border px-3 py-1.5 text-sm font-medium transition active:scale-95 ${
                  year === o.y
                    ? 'border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-400'
                    : 'border-line text-ink-2 dark:border-line dark:text-ink-2'
                }`}
              >
                {o.label} <span className="text-faint">({o.y})</span>
              </button>
            ))}
          </div>

          {/* Income categories */}
          <div>
            <h3 className="mb-1.5 text-sm font-semibold">{strings.tax.catsLabel}</h3>
            {incomeCategories.length === 0 ? (
              <p className="py-2 text-sm text-muted">{strings.tax.noIncomeCats}</p>
            ) : (
              <div className="space-y-1">
                {incomeCategories.map((c) => {
                  const on = pickCats.includes(c.id)
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCat(c.id)}
                      className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left
                        transition hover:bg-surface-2 active:scale-[0.99] dark:hover:bg-surface-2"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                          on
                            ? 'border-brand-500 bg-brand-500 text-white'
                            : 'border-line-3 dark:border-line-strong'
                        }`}
                      >
                        {on && <Check size={15} strokeWidth={3} />}
                      </span>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: c.color || '#64748b' }}
                      >
                        <CategoryIcon name={c.icon} size={16} />
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">{c.name}</span>
                      <span className="shrink-0 text-sm text-muted">
                        {baht(catTotals.get(c.id) || 0, currency)}
                      </span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Tags (optional) */}
          {tags.length > 0 && (
            <div>
              <h3 className="mb-1.5 text-sm font-semibold">{strings.tax.tagsLabel}</h3>
              <div className="no-scrollbar snap-row flex flex-wrap gap-2">
                {tags.map((t) => {
                  const on = pickTags.includes(t.name)
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTag(t.name)}
                      className={`shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium transition active:scale-95 ${
                        on
                          ? 'border-transparent bg-brand-500 text-white'
                          : 'border-line-3 text-ink-2 dark:border-line-strong dark:text-ink-2'
                      }`}
                    >
                      #{t.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Live total + apply */}
          <div className="flex items-center justify-between border-t border-line-2 pt-3 dark:border-line-2">
            <span className="text-sm text-muted">{strings.tax.pulledNote(year)}</span>
            <span className="text-lg font-bold">{baht(previewSum, currency)}</span>
          </div>
          <Button onClick={applyPull} className="w-full">
            {strings.tax.useTotal}
          </Button>
        </div>
      </Modal>

      {/* Info modal — quick primer on Thai personal income tax */}
      <Modal open={infoOpen} onClose={() => setInfoOpen(false)} title={strings.taxInfo.title}>
        <div className="space-y-4 text-sm leading-relaxed">
          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.formulaTitle}</h3>
            <p className="text-ink-2 dark:text-ink-2">{strings.taxInfo.formula}</p>
            <p className="mt-1 rounded-lg bg-surface-2 px-3 py-2 text-center text-xs font-medium
              dark:bg-surface-2">
              {strings.taxInfo.formulaLine}
            </p>
          </section>

          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.bracketsTitle}</h3>
            <div className="overflow-hidden rounded-lg border border-line dark:border-line">
              <table className="w-full text-xs">
                <tbody>
                  {TAX_BRACKETS.map((b, i) => {
                    const prev = i === 0 ? 0 : TAX_BRACKETS[i - 1].limit
                    const range =
                      b.limit === Infinity
                        ? `${prev.toLocaleString()}+`
                        : `${prev.toLocaleString()}–${b.limit.toLocaleString()}`
                    return (
                      <tr key={i} className="border-b border-line-2 last:border-0 dark:border-line-2">
                        <td className="px-3 py-1.5 text-ink-2 dark:text-ink-2">{range}</td>
                        <td className="px-3 py-1.5 text-right font-semibold">
                          {b.rate === 0 ? 'ยกเว้น' : `${Math.round(b.rate * 100)}%`}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.thresholdTitle}</h3>
            <p className="text-ink-2 dark:text-ink-2">{strings.taxInfo.threshold}</p>
          </section>

          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.deductionsTitle}</h3>
            <p className="text-ink-2 dark:text-ink-2">{strings.taxInfo.deductions}</p>
          </section>

          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.otherIncomeTitle}</h3>
            <p className="text-ink-2 dark:text-ink-2">{strings.taxInfo.otherIncome}</p>
          </section>

          <section>
            <h3 className="mb-1 font-semibold">{strings.taxInfo.usageTitle}</h3>
            <p className="text-ink-2 dark:text-ink-2">{strings.taxInfo.usage}</p>
          </section>

          <div className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800
            dark:bg-amber-900/20 dark:text-amber-300">
            <Info size={16} className="mt-0.5 shrink-0" />
            <p>{strings.taxInfo.disclaimer}</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
