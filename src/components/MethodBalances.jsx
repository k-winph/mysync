import { useMemo } from 'react'
import { Wallet, ArrowUpRight, ArrowDownRight, CircleHelp } from 'lucide-react'
import { useStore } from '../store/useStore'
import { computeMethodBalances } from '../utils/methodBalances'
import { strings } from '../constants/strings'
import Card from './ui/Card'
import MoneyText from './MoneyText'
import CategoryIcon from './CategoryIcon'

// All-time balance per payment method (see utils/methodBalances for the model).
// Shown at the top of the Balance page: each method's net flow + a compact
// in/out breakdown, plus an "Unspecified" bucket for untagged transactions.
function Row({ icon, name, income, expense, net, currency }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ink-2 dark:bg-surface-2 dark:text-ink-2">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        {/* Name + net balance share the top line (net is the headline and gets
            its own space; the name truncates if long). Keeps the wide Pixel-font
            amounts from colliding with the in/out line below. */}
        <div className="flex items-baseline justify-between gap-2">
          <p className="min-w-0 truncate font-medium">{name}</p>
          <MoneyText
            satang={net}
            currency={currency}
            className={`shrink-0 font-bold ${net >= 0 ? 'text-ink dark:text-white' : 'text-red-600'}`}
          />
        </div>
        {/* Compact in / out sub-line (↑ income, ↓ expense) */}
        <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted">
          <span className="inline-flex items-center gap-0.5">
            <ArrowUpRight size={12} className="shrink-0 text-emerald-500" />
            <MoneyText satang={income} currency={currency} className="font-medium" />
          </span>
          <span className="inline-flex items-center gap-0.5">
            <ArrowDownRight size={12} className="shrink-0 text-rose-500" />
            <MoneyText satang={expense} currency={currency} className="font-medium" />
          </span>
        </p>
      </div>
    </div>
  )
}

export default function MethodBalances({ transactions, methods, currency }) {
  const unspecifiedMethodId = useStore((s) => s.settings.unspecifiedMethodId) || null
  const { rows, unknown } = useMemo(
    () => computeMethodBalances(transactions, methods, unspecifiedMethodId),
    [transactions, methods, unspecifiedMethodId],
  )
  // List methods that have movement OR a manual opening balance set.
  const active = rows.filter((r) => r.income !== 0 || r.expense !== 0 || r.opening !== 0)
  const showUnknown = unknown.income !== 0 || unknown.expense !== 0
  // No transaction has a method tagged yet — nudge the user instead of a wall of zeros.
  const nothingTagged = active.length === 0

  return (
    <div>
      <h2 className="mb-0.5 flex items-center gap-1.5 text-sm font-semibold text-muted">
        <Wallet size={15} /> {strings.balance.byMethod}
      </h2>
      <p className="mb-2 px-0.5 text-[11px] text-faint">{strings.balance.byMethodHint}</p>
      <Card className="divide-y divide-line-2 dark:divide-line-2">
        {active.map((r) => (
          <Row
            key={r.method.id}
            icon={<CategoryIcon name={r.method.icon} size={18} />}
            name={r.method.name}
            income={r.income}
            expense={r.expense}
            net={r.net}
            currency={currency}
          />
        ))}
        {showUnknown && (
          <Row
            icon={<CircleHelp size={18} />}
            name={strings.balance.methodUnknown}
            income={unknown.income}
            expense={unknown.expense}
            net={unknown.net}
            currency={currency}
          />
        )}
      </Card>
      {nothingTagged && (
        <p className="mt-1.5 px-1 text-xs text-faint">{strings.balance.byMethodEmptyHint}</p>
      )}
    </div>
  )
}
