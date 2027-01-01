import { useEffect, useRef, useState } from 'react'

// Briefly highlights a region whenever `watch` changes — a change-blindness aid
// for values that update in place (e.g. an edited transaction row) where the
// change would otherwise be easy to miss. It renders a `relative` wrapper plus a
// non-interactive overlay that flashes, so it never affects the layout of its
// children. The very first render does not flash (only real changes do). The
// flash itself is gated by reduce-motion / animations-off in index.css.
export default function ChangeFlash({ watch, className = '', overlayClassName = 'rounded-xl', children }) {
  const prev = useRef(watch)
  const [runs, setRuns] = useState(0)

  useEffect(() => {
    if (!Object.is(prev.current, watch)) {
      prev.current = watch
      setRuns((n) => n + 1) // bump key to restart the CSS animation
    }
  }, [watch])

  return (
    <div className={`relative ${className}`}>
      {children}
      {runs > 0 && (
        <span
          key={runs}
          aria-hidden
          className={`flash-change pointer-events-none absolute inset-0 ${overlayClassName}`}
        />
      )}
    </div>
  )
}
