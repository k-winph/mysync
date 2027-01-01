import { useMemo, useState, useEffect, lazy, Suspense } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import {
  Eye, EyeOff, ArrowUpRight, ArrowDownRight, Plus,
  ChevronRight, LineChart, PiggyBank, Calculator, Inbox, PieChart,
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { strings } from '../constants/strings'
import { getMonthRange, isWithin, todayLong } from '../utils/date'
import { haptic } from '../utils/haptics'
import { totalsByCurrency, sumValue, combineToPrimary, sumField } from '../utils/portfolio'
import { useFx } from '../hooks/useFx'
import Card from '../components/ui/Card'
import MoneyText from '../components/MoneyText'
import AnimatedMoney from '../components/AnimatedMoney'
import DualMoney from '../components/DualMoney'
import FxChange from '../components/FxChange'
import TransactionItem from '../components/TransactionItem'
// Lazy so Recharts (its only heavy dependency) loads after the dashboard
// paints, instead of blocking the initial bundle.
const ExpenseDonut = lazy(() => import('../components/ExpenseDonut'))
const MonthlyTrend = lazy(() => import('../components/MonthlyTrend'))
import TransactionModal from '../components/TransactionModal'
import NotificationBell from '../components/NotificationBell'
import EmptyState from '../components/ui/EmptyState'

// Sum income/expense/balance for a set of transactions.
function totals(txs) {
  let income = 0
  let expense = 0
  for (const t of txs) {
    if (t.type === 'income') income += t.amount
    else expense += t.amount
  }
  return { income, expense, balance: income - expense }
}

export default function Dashboard() {
  const transactions = useStore((s) => s.transactions)
  const categories = useStore((s) => s.categories)
  const holdings = useStore((s) => s.holdings)
  const portfolios = useStore((s) => s.portfolios)
  const savingsGoals = useStore((s) => s.savingsGoals)
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)

  const navigate = useNavigate()
  const [addOpen, setAddOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [searchParams, setSearchParams] = useSearchParams()

  // PWA quick-add shortcut lands on /?quickadd=1 — open the add form once.
  useEffect(() => {
    if (searchParams.get('quickadd') !== null) {
      setEditing(null)
      setAddOpen(true)
      searchParams.delete('quickadd')
      setSearchParams(searchParams, { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const month = useMemo(() => getMonthRange(), [])

  const monthTx = useMemo(
    () => transactions.filter((t) => isWithin(t.date, month.start, month.end)),
    [transactions, month]
  )

  const cur = useMemo(() => totals(monthTx), [monthTx])

  // Running balance = all income − all expenses across every month, so last
  // month's leftover carries forward automatically (your real cumulative total).
  const runningBalance = useMemo(
    () => transactions.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0),
    [transactions]
  )

  // Expenses grouped by category -> donut data. Top 6 + "Other".
  const donutData = useMemo(() => {
    const byCat = {}
    for (const t of monthTx) {
      if (t.type !== 'expense') continue
      byCat[t.categoryId] = (byCat[t.categoryId] || 0) + t.amount
    }
    const rows = Object.entries(byCat)
      .map(([id, value]) => {
        const c = categories.find((x) => x.id === id)
        return { id, name: c?.name || 'Uncategorized', color: c?.color || '#64748b', icon: c?.icon, value }
      })
      .sort((a, b) => b.value - a.value)

    if (rows.length <= 7) return rows
    const top = rows.slice(0, 6)
    const otherValue = rows.slice(6).reduce((s, r) => s + r.value, 0)
    return [...top, { id: '__other', name: 'Other', color: '#94a3b8', icon: 'ellipsis', value: otherValue }]
  }, [monthTx, categories])

  // Newest first: by date, then by creation time so same-day items keep order.
  const recent = useMemo(
    () =>
      [...transactions]
        .sort((a, b) =>
          a.date !== b.date
            ? a.date < b.date ? 1 : -1
            : (a.createdAt || '') < (b.createdAt || '') ? 1 : -1
        )
        .slice(0, 10),
    [transactions]
  )

  return (
    <div className="space-y-5">
      {/* Header — app logo + today's date */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={`${import.meta.env.BASE_URL}icon-192.png`}
            alt="MySync"
            className="h-12 w-12 rounded-2xl shadow-sm"
          />
          <div>
            <h1 className="text-2xl font-bold leading-tight">{strings.appName}</h1>
            <p className="text-sm text-muted">{todayLong()}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => updateSettings({ hideBalances: !settings.hideBalances })}
            className="rounded-full p-2 text-muted hover:bg-surface-2 dark:hover:bg-surface-2"
            aria-label={strings.settings.hideBalances}
          >
            {settings.hideBalances ? <EyeOff size={22} /> : <Eye size={22} />}
          </button>
          <NotificationBell />
        </div>
      </div>

      {/* Balance + income/expense in one solid card — tap to open the yearly breakdown.
          Whole card is one gradient; sections are split by faint white dividers. */}
      <button onClick={() => navigate('/balance')} className="block w-full text-left">
        <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-700 p-4 text-white shadow-sm">
          {/* Balance */}
          <div className="flex items-center justify-between">
            <p className="text-sm opacity-80">{strings.dashboard.balance}</p>
            <ChevronRight size={18} className="opacity-80" />
          </div>
          <AnimatedMoney satang={runningBalance} trackKey="balance" className="text-3xl font-bold" />

          {/* Horizontal divider — inset from the card edges */}
          <div className="my-3 border-t border-white/20" />

          {/* This month's income/expense (the balance above is the running total) */}
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide opacity-70">
            {strings.dashboard.title}
          </p>
          {/* Income | Expense — split by a short floating vertical line */}
          {/* flex-wrap + min-w-0 lets a wide amount (e.g. the Pixel theme's font)
              drop below its label instead of spilling past the card edge; with
              the default font everything still fits on one line unchanged. */}
          <div className="flex items-stretch">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1">
              <ArrowUpRight size={16} className="shrink-0 text-emerald-300" />
              <span className="text-xs font-medium text-emerald-300">{strings.dashboard.income}</span>
              <AnimatedMoney satang={cur.income} trackKey="income" className="ml-auto text-sm font-bold" />
            </div>
            <div className="mx-3 my-0.5 w-px bg-surface/20" />
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1">
              <ArrowDownRight size={16} className="shrink-0 text-rose-300" />
              <span className="text-xs font-medium text-rose-300">{strings.dashboard.expense}</span>
              <AnimatedMoney satang={cur.expense} trackKey="expense" className="ml-auto text-sm font-bold" />
            </div>
          </div>
        </div>
      </button>

      {/* Investments (Dime-style: value + today's change + portfolio shares).
          `!== false` so existing users (whose saved settings predate this flag)
          still see the card by default. */}
      {settings.showInvestments !== false && (
        <InvestmentsCard portfolios={portfolios} holdings={holdings} onOpen={() => navigate('/stocks')} />
      )}

      {/* Savings goals */}
      {settings.showSavings !== false && (
        <SavingsCard goals={savingsGoals} onOpen={() => navigate('/savings')} />
      )}

      {/* Spending by category (donut) */}
      <div>
        <h2 className="mb-2 text-sm font-semibold text-muted">
          {strings.dashboard.spendingByCategory}
        </h2>
        <Card>
          {donutData.length === 0 ? (
            <EmptyState icon={PieChart} message={strings.dashboard.noExpenseData} />
          ) : (
            <Suspense fallback={<div className="flex h-[200px] items-center justify-center">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-brand-500/30 border-t-brand-600" />
            </div>}>
              <ExpenseDonut
                data={donutData}
                currency={settings.primaryCurrency}
                onSelect={(id) => navigate(`/transactions?category=${id}&type=expense`)}
              />
            </Suspense>
          )}
        </Card>
      </div>

      {/* Monthly trend (rolling last 6 months + a one-line insight) */}
      {settings.showTrend !== false && (
        <div>
          <h2 className="mb-2 text-sm font-semibold text-muted">
            {strings.dashboard.trend}
          </h2>
          <Card>
            <Suspense fallback={<div className="flex h-[190px] items-center justify-center">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-brand-500/30 border-t-brand-600" />
            </div>}>
              <MonthlyTrend transactions={transactions} currency={settings.primaryCurrency} />
            </Suspense>
          </Card>
        </div>
      )}

      {/* Recent */}
      <div>
        <h2 className="mb-2 text-sm font-semibold text-muted">
          {strings.dashboard.recent}
        </h2>
        {recent.length === 0 ? (
          <Card>
            <EmptyState icon={Inbox} message={strings.dashboard.empty} />
          </Card>
        ) : (
          <Card className="stagger space-y-0.5">
            {recent.map((tx) => (
              <TransactionItem
                key={tx.id}
                tx={tx}
                onEdit={(t) => {
                  setEditing(t)
                  setAddOpen(true)
                }}
              />
            ))}
          </Card>
        )}
      </div>

      {/* Tax calculator entry — low-key tool link (swapped off the bottom nav) */}
      <button
        onClick={() => navigate('/tax')}
        className="flex w-full items-center justify-center gap-1.5 py-1 text-sm font-medium
          text-faint hover:text-brand-600"
      >
        <Calculator size={15} /> {strings.tax.cta}
      </button>

      {/* Floating add (frosted/translucent so content shows through) */}
      <button
        onClick={() => {
          haptic()
          setEditing(null)
          setAddOpen(true)
        }}
        className="fixed bottom-20 right-4 z-30 flex h-14 w-14 items-center justify-center
          rounded-full bg-brand-600/70 text-white shadow-lg shadow-brand-600/30 backdrop-blur-md
          transition hover:bg-brand-600/90 active:scale-95"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        aria-label={strings.dashboard.quickAdd}
      >
        <Plus size={26} />
      </button>

      <TransactionModal
        open={addOpen}
        editing={editing}
        onClose={() => {
          setAddOpen(false)
          setEditing(null)
        }}
      />
    </div>
  )
}

// Colors assigned to portfolios in the proportion donut (by index, stable order).
const PF_COLORS = ['#22c55e', '#0ea5e9', '#f97316', '#a855f7', '#eab308', '#ec4899', '#14b8a6', '#94a3b8']

// A conic-gradient donut ring. `segments`: [{ pct, color }]. Hole matches the card.
function Ring({ segments, size = 68 }) {
  let acc = 0
  const stops = segments.map((s) => {
    const start = acc
    acc += s.pct
    return `${s.color} ${start}% ${acc}%`
  })
  if (acc < 100) stops.push(`#e2e8f0 ${acc}% 100%`)
  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size, borderRadius: '9999px', background: `conic-gradient(${stops.join(',')})` }}
    >
      <div className="absolute inset-[26%] rounded-full bg-white dark:bg-surface" />
    </div>
  )
}

// Savings goals summary: overall progress across all goals, or a simple entry
// point to set the first one. Taps through to the /savings page.
function SavingsCard({ goals, onOpen }) {
  // Empty state — a simple call to action.
  if (goals.length === 0) {
    return (
      <button onClick={onOpen} className="block w-full text-left">
        <Card className="flex items-center gap-3">
          <PiggyBank size={22} className="text-brand-600" />
          <div className="flex-1">
            <div className="font-semibold">{strings.savings.title}</div>
            <div className="text-sm text-muted">{strings.savings.trackSavings}</div>
          </div>
          <ChevronRight size={18} className="text-faint" />
        </Card>
      </button>
    )
  }

  const totalSaved = goals.reduce((s, g) => s + g.currentAmount, 0)
  const totalTarget = goals.reduce((s, g) => s + g.targetAmount, 0)
  const pct = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0

  return (
    <button onClick={onOpen} className="block w-full text-left">
      <Card className="space-y-2">
        <div className="flex items-center gap-2">
          <PiggyBank size={18} className="text-brand-600" />
          <span className="flex-1 text-sm font-semibold text-muted">{strings.savings.title}</span>
          <ChevronRight size={16} className="text-faint" />
        </div>
        <div className="flex items-baseline justify-between">
          <MoneyText satang={totalSaved} className="text-xl font-bold" />
          <span className="text-sm font-bold tabular-nums text-brand-600">{pct.toFixed(0)}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-surface-3 dark:bg-surface-2">
          <div
            className={`h-full rounded-full transition-all duration-500 ${pct >= 100 ? 'bg-emerald-500' : 'bg-brand-600'}`}
            style={{ width: `${Math.min(100, pct)}%` }}
          />
        </div>
      </Card>
    </button>
  )
}

// Dime-style investments summary: gradient value hero + today's change, with a
// separate card showing each portfolio's share of the total. Uses CACHED prices
// (last fetched), so it never calls the API from the dashboard.
function InvestmentsCard({ portfolios, holdings, onOpen }) {
  const primary = useStore((s) => s.settings.primaryCurrency)
  const { convert } = useFx(holdings.map((h) => h.currency), primary)
  const grand = totalsByCurrency(holdings, {})

  // Empty state — a simple entry point.
  if (holdings.length === 0) {
    return (
      <button onClick={onOpen} className="block w-full text-left">
        <Card className="flex items-center gap-3 bg-gradient-to-br from-brand-600 to-brand-700 text-white">
          <LineChart size={22} className="opacity-90" />
          <div className="flex-1">
            <div className="font-semibold">{strings.stock.title}</div>
            <div className="text-sm text-white/80">{strings.dashboard.trackStocks}</div>
          </div>
          <ChevronRight size={18} className="text-white/80" />
        </Card>
      </button>
    )
  }

  // Portfolio shares of the (numeric) total, for the proportion donut.
  const total = sumValue(holdings, {})
  const shares = portfolios
    .map((pf, i) => {
      const v = sumValue(holdings.filter((h) => h.portfolioId === pf.id), {})
      return { id: pf.id, name: pf.name, value: v, color: PF_COLORS[i % PF_COLORS.length] }
    })
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value)
  const segments = total > 0 ? shares.map((s) => ({ pct: (s.value / total) * 100, color: s.color })) : []

  // Combine to the primary currency (converted) with native amounts shown small.
  const valueC = combineToPrimary(grand, 'value', convert, primary)
  const gainC = combineToPrimary(grand, 'gain', convert, primary)
  const todayC = combineToPrimary(grand, 'todayChange', convert, primary)
  const hasToday = grand.some((g) => g.hasTodayChange)
  const priced = grand.some((g) => g.priced > 0)
  // % from native sums (currency-agnostic) — correct even without FX rates.
  const rawCost = sumField(grand, 'cost')
  const rawToday = sumField(grand, 'todayChange')
  const rawValue = sumField(grand, 'value')
  const gainPct = rawCost > 0 ? (sumField(grand, 'gain') / rawCost) * 100 : 0
  const todayPct = rawValue - rawToday > 0 ? (rawToday / (rawValue - rawToday)) * 100 : 0
  const changeC = hasToday ? todayC : gainC
  const changePct = hasToday ? todayPct : gainPct
  const changeLabel = hasToday ? strings.stock.today : strings.stock.allGainLoss

  return (
    <button onClick={onOpen} className="block w-full text-left">
      <div className="overflow-hidden rounded-2xl border border-line shadow-sm dark:border-line-2">
        {/* Top: value + today's change */}
        <div className="bg-gradient-to-br from-brand-600 to-brand-700 p-4 text-white">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-sm opacity-80">{strings.stock.title}</span>
            <ChevronRight size={18} className="opacity-80" />
          </div>
          <DualMoney combined={valueC} primary={primary} className="text-3xl font-bold" nativeClassName="text-white/70" stacked />
          {(hasToday || priced) && (
            <div className="mt-1">
              <FxChange combined={changeC} pct={changePct} primary={primary} onGradient label={changeLabel} />
            </div>
          )}
        </div>

        {/* Bottom: donut on the far left, portfolio shares flowing right (scrolls) */}
        {shares.length > 0 && (
          <div className="flex items-center gap-3 bg-surface px-4 py-2.5 dark:bg-surface">
            <Ring segments={segments} size={40} />
            <div className="no-scrollbar flex flex-1 items-center gap-6 overflow-x-auto">
              {shares.map((s) => (
                <div key={s.id} className="shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-sm font-bold">
                      {total > 0 ? ((s.value / total) * 100).toFixed(1) : '0'}%
                    </span>
                  </div>
                  <div className="mt-0.5 max-w-[140px] truncate text-[11px] text-muted">{s.name}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </button>
  )
}
