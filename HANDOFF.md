# Helvetia Bank — Handoff for Claude

## Goal & Direction
- **Client project**: Interactive **US Digital Bank Demo** in **USD**, styled like a **Big Bank / Swiss Private Bank** (**Helvetia Bank** — Zurich · New York).
- Keep the authoritative aesthetic (obsidian navy, Swiss crimson crest, gold accents, serif display type, clean motion, Light & Dark modes) while keeping **USD**, **US Routing/ACH**, and **Zelle®**.
- Keep the **DEMO MODE** notice clearly visible; no real money moves.

## Owner Preferences (Emmanuel)
- Graphic designer & web developer; delegates all coding.
- Prefers **clean, advanced, motion-rich** design (no cyberpunk).
- Keep explanations short and plain.

## Files (zero external dependencies)
- `index.html` — shell, crest, top bar, mobile bottom nav (with icons), dialog
- `style.css` — mobile-first dark/light themes, gold accents, bottom-sheet modals on phones, debit card, `@media (min-width: 781px)` desktop layout
- `app.js` — LocalStorage state (key `helvetia-bank-demo-v2`)

## v2 changes
- Fixed: card-limit slider no longer resets mid-drag; payments/transfers/bills/deposits show inline errors instead of failing silently; theme and Hide $ persist across reloads; full card number no longer saved to storage (auto-hides after 15s); money math rounded to cents; Zelle requests show as "Pending" instead of $0.00; bills have their own category/filter; real timestamps ("Today", "Yesterday") instead of frozen text.
- Added: Zelle review-and-confirm step, recipient validation, hero total with 30-day in/out, card control switches, backdrop-click to close dialogs, keyboard-accessible transaction rows, Reset demo button, count-up balances.
