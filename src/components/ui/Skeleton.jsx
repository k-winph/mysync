// A shimmering placeholder block shown while content loads (skeleton screen).
// Sized by the caller via `className` (e.g. "h-[200px]") so it reserves the
// same space as the real content and avoids a layout jump on load. The pulse
// respects reduce-motion / animations-off via the global gate in index.css.
export default function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-xl bg-surface-3/70 dark:bg-surface-2 ${className}`}
    />
  )
}
