import { useEffect, useState } from 'react'
import { CircleHelp, RotateCcw } from 'lucide-react'
import { useStore } from '../store/useStore'
import { computeMethodBalances } from '../utils/methodBalances'
import { parseMoney, formatMoney } from '../utils/money'
import { strings } from '../constants/strings'
import Modal from './ui/Modal'
import Card from './ui/Card'
import MoneyInput from './ui/MoneyInput'
import MoneyText from './MoneyText'
import CategoryIcon from './CategoryIcon'

// Settings → "Adjust balances". Two manual corrections so a method's shown
// balance can match reality without touching any transaction (see
// utils/methodBalances): ① type the real balance (stored as an opening offset),
// ② choose which method absorbs untagged ("Unspecified") activity.
//
// Each balance field starts blank with the current balance as its placeholder;
// typing overrides it, clearing it returns to the computed amount.
export default function MethodBalanceEditor({ open, onClose }) {
  const transactions = useStore((s) => s.transactions)
  const methods = useStore((s) => s.paymentMethods)
  const currency = useStore((s) => s.settings.primaryCurrency)
  const unspecifiedMethodId = useStore((s) => s.settings.unspecifiedMethodId) || ''
  const updatePaymentMethod = useStore((s) => s.updatePaymentMethod)
  const updateSettings = useStore((s) => s.updateSettings)
  const t = strings.methodBalanceEdit

  const { rows, unknown } = computeMethodBalances(transactions, methods, unspecifiedMethodId || null)
  const flowById = Object.fromEntries(rows.map((r) => [r.method.id, r.flow]))
  const netById = Object.fromEntries(rows.map((r) => [r.method.id, r.net]))

  // What the user is currently typing per method (blank = not overriding now).
  const [vals, setVals] = useState({})
  useEffect(() => {
    if (open) setVals({})
  }, [open])

  // Store the opening as (target − flow) so the shown balance equals what the
  // user typed, and still moves as new transactions change the flow. A blank
  // field clears the override (back to the computed amount).
  const onBalanceChange = (id, str) => {
    setVals((v) => ({ ...v, [id]: str }))
    const opening = (str || '').trim() === '' ? 0 : parseMoney(str) - (flowById[id] || 0)
    updatePaymentMethod(id, { openingBalance: opening })
  }
  const resetMethod = (id) => {
    updatePaymentMethod(id, { openingBalance: 0 })
    setVals((v) => ({ ...v, [id]: '' }))
  }
  // Clear the target's opening when it starts absorbing untagged activity, so ①
  // and ② never stack into a double count.
  const setUnspecifiedTarget = (id) => {
    updateSettings({ unspecifiedMethodId: id || null })
    if (id) updatePaymentMethod(id, { openingBalance: 0 })
  }

  return (
    <Modal open={open} onClose={onClose} title={t.title}>
      {methods.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">{t.empty}</p>
      ) : (
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-muted">{t.intro}</p>

          {/* ② untagged target */}
          <Card className="flex items-center gap-3">
            <CircleHelp size={20} className="shrink-0 text-muted" />
            <span className="min-w-0 flex-1 text-sm font-medium">{t.countUnder}</span>
            <select
              value={unspecifiedMethodId}
              onChange={(e) => setUnspecifiedTarget(e.target.value)}
              className="min-w-0 shrink rounded-lg border border-line-3 bg-surface px-2 py-1.5 text-sm
                dark:border-line dark:bg-surface"
            >
              <option value="">{t.none}</option>
              {methods.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </Card>
          {!unspecifiedMethodId && (unknown.income !== 0 || unknown.expense !== 0) && (
            <p className="-mt-2 px-1 text-xs text-faint">
              {strings.balance.methodUnknown}:{' '}
              <MoneyText satang={unknown.net} currency={currency} className="font-medium" />
            </p>
          )}

          {/* ① per-method actual balance */}
          <Card className="divide-y divide-line-2 dark:divide-line-2">
            {methods.map((m) => {
              const hasOpening = typeof m.openingBalance === 'number' && m.openingBalance !== 0
              return (
                <div key={m.id} className="flex items-center gap-3 py-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ink-2 dark:bg-surface-2 dark:text-ink-2">
                    <CategoryIcon name={m.icon} size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{m.name}</p>
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-faint">
                      <span>
                        {t.fromTx}:{' '}
                        <MoneyText satang={flowById[m.id] || 0} currency={currency} className="font-medium" />
                      </span>
                      {hasOpening && (
                        <button
                          type="button"
                          onClick={() => resetMethod(m.id)}
                          className="inline-flex items-center gap-0.5 text-brand-600 hover:underline dark:text-brand-400"
                        >
                          <RotateCcw size={11} /> {t.reset}
                        </button>
                      )}
                    </p>
                  </div>
                  <div className="w-28 shrink-0">
                    <MoneyInput
                      value={vals[m.id] ?? ''}
                      onChange={(v) => onBalanceChange(m.id, v)}
                      placeholder={formatMoney(netById[m.id] || 0, currency)}
                      aria-label={`${m.name} ${t.balance}`}
                      className="w-full rounded-lg border border-line-3 bg-surface px-2 py-1.5 text-right text-sm
                        dark:border-line dark:bg-surface"
                    />
                  </div>
                </div>
              )
            })}
          </Card>
        </div>
      )}
    </Modal>
  )
}
