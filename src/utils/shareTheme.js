// Palette + typography for the shareable canvas cards (month summary, bill
// split). Pure/data-only so it can be unit-tested without a canvas. Keyed by the
// UI theme id (see constants/themes.js) and light/dark mode.
//
// The 'default' theme returns the ORIGINAL hard-coded colors exactly, so existing
// share images render byte-for-byte unchanged. Other themes repaint the card to
// match their in-app look. `fontLoad` lists the font faces to preload before
// drawing (so a bundled display/serif face renders instead of a fallback).
// Accent stays independent of the theme; the caller's accent is layered on top.

export const SHARE_SANS =
  '-apple-system, system-ui, "Segoe UI", Roboto, "Noto Sans Thai", sans-serif'
// Silkscreen first (Latin glyphs → pixel); the sans stack keeps Thai legible.
export const SHARE_PIXEL_FONT =
  '"Silkscreen", -apple-system, system-ui, "Segoe UI", Roboto, "Noto Sans Thai", sans-serif'
// Roboto Slab serif for the Paper theme; serif Thai fallback after it.
export const SHARE_SERIF =
  '"Roboto Slab", Georgia, "Noto Serif Thai", serif'
// Geometric sans for the Mono/Swiss theme (Inter if present, else system sans).
export const SHARE_SWISS =
  '"Inter", system-ui, -apple-system, "Helvetica Neue", Arial, "Noto Sans Thai", sans-serif'

// Return the drawing palette for a share card.
//   uiTheme: 'default' | 'pixel' | 'paper' | 'swiss' (unknown → 'default')
//   dark:    boolean (dark mode)
// Fields:
//   pixel    – true for the Pixel theme (square corners + hard outline/shadow)
//   font     – font stack for all text
//   fontLoad – [] or font-shorthand strings to document.fonts.load() first
//   ink/muted/green/red – text colors
//   cardBg   – the floating card fill
//   panelBg  – subtle inset panels (stocks block, charges block)
//   track    – progress-bar background
//   divider  – thin separator lines
//   border   – card outline color: thick hard border for pixel; a thin border
//              (soft shadow kept) for non-pixel themes that set it; null = none
//   bg0/bg1  – full-bleed background gradient stops; null = use the accent gradient
export function shareTheme(uiTheme, dark) {
  if (uiTheme === 'pixel') {
    return dark
      ? {
          pixel: true, font: SHARE_PIXEL_FONT, fontLoad: ["400 32px 'Silkscreen'", "700 32px 'Silkscreen'"],
          ink: '#f3ecff', muted: '#9b8fb5', green: '#4ade80', red: '#f87171',
          cardBg: '#2a2036', panelBg: '#352a44', track: 'rgba(255,255,255,0.10)',
          divider: 'rgba(255,255,255,0.10)', border: '#0f0a18', bg0: '#1c1526', bg1: '#120d1a',
        }
      : {
          pixel: true, font: SHARE_PIXEL_FONT, fontLoad: ["400 32px 'Silkscreen'", "700 32px 'Silkscreen'"],
          ink: '#241a2e', muted: '#7a6e86', green: '#2f9e44', red: '#e03131',
          cardBg: '#fffdf6', panelBg: '#e9e1cf', track: '#ddd3bb',
          divider: '#d6ccb6', border: '#241a2e', bg0: '#efe6d2', bg1: '#ddd0b0',
        }
  }
  if (uiTheme === 'paper') {
    return dark
      ? {
          pixel: false, font: SHARE_SERIF, fontLoad: ["400 32px 'Roboto Slab'", "700 32px 'Roboto Slab'"],
          ink: '#eae2d2', muted: '#9c9078', green: '#6bbf7a', red: '#d98a86',
          cardBg: '#322c20', panelBg: '#3c3526', track: '#4a4231',
          divider: '#4a4231', border: '#0f0d08', bg0: '#1c180f', bg1: '#120f09',
        }
      : {
          pixel: false, font: SHARE_SERIF, fontLoad: ["400 32px 'Roboto Slab'", "700 32px 'Roboto Slab'"],
          ink: '#211d16', muted: '#7a7260', green: '#2f7a3f', red: '#a52a2a',
          cardBg: '#faf6ec', panelBg: '#efe7d6', track: '#ddd3bb',
          divider: '#d8cfb8', border: '#211d16', bg0: '#f1ece0', bg1: '#e4dcc9',
        }
  }
  if (uiTheme === 'swiss') {
    return dark
      ? {
          pixel: false, font: SHARE_SWISS, fontLoad: [],
          ink: '#fafafa', muted: '#a1a1aa', green: '#4ade80', red: '#f87171',
          cardBg: '#18181b', panelBg: '#27272a', track: '#3f3f46',
          divider: '#3f3f46', border: '#3f3f46', bg0: '#0a0a0a', bg1: '#000000',
        }
      : {
          pixel: false, font: SHARE_SWISS, fontLoad: [],
          ink: '#0a0a0a', muted: '#737373', green: '#16a34a', red: '#dc2626',
          cardBg: '#ffffff', panelBg: '#f5f5f5', track: '#e5e5e5',
          divider: '#e5e5e5', border: '#e5e5e5', bg0: '#fafafa', bg1: '#ededed',
        }
  }
  // 'default' theme — exact original values (share output unchanged).
  return dark
    ? {
        pixel: false, font: SHARE_SANS, fontLoad: [],
        ink: '#f1f5f9', muted: '#94a3b8', green: '#34d399', red: '#f87171',
        cardBg: '#161a23', panelBg: 'rgba(255,255,255,0.05)', track: 'rgba(255,255,255,0.08)',
        divider: 'rgba(255,255,255,0.09)', border: null, bg0: null, bg1: null,
      }
    : {
        pixel: false, font: SHARE_SANS, fontLoad: [],
        ink: '#0f172a', muted: '#64748b', green: '#059669', red: '#dc2626',
        cardBg: '#ffffff', panelBg: '#f6f7fb', track: '#eef1f5',
        divider: '#e7e9f0', border: null, bg0: null, bg1: null,
      }
}

// Preload the theme's font faces before drawing to a canvas, so a bundled
// display/serif face renders instead of a fallback. No-op when the theme needs
// no special font, or when the Font Loading API is unavailable.
export async function ensureShareFont(pal) {
  const faces = pal && Array.isArray(pal.fontLoad) ? pal.fontLoad : []
  if (faces.length === 0 || typeof document === 'undefined' || !document.fonts) return
  try {
    await Promise.all(faces.map((f) => document.fonts.load(f)))
  } catch {
    /* fallback font is acceptable */
  }
}
