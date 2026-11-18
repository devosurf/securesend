# DESIGN.md

How SecureSend looks and moves, and where each value lives. The values
themselves are in `apps/web/src/styles`; this file tells and points.

## What it is

One job in ten seconds: paste a secret, get one link, the link opens once. The
interface is a dark, quiet page with one teal accent, built so the composer is
the first thing a stranger sees.

The signature is the link itself: the address in mono, the key after the `#`
picked out in teal, because the part after the `#` is the part the server never
sees (`ui/link-specimen.tsx`).

## Laws

1. One accent. Teal marks the action and the key, and nothing decorative.
2. Amber means time and only time: countdowns and expiry. Gone is neutral.
3. No shadows. A floating surface says so with an edge (`--float-*` in
   `tokens.css`); modality is a near-black scrim.
4. Every state change moves, fast and unshowy, and stills under reduced motion.
5. No inline `style` attribute and nothing from another origin (AGENTS.md,
   rules 6), so a dynamic value is a class.

## Roles

- Surfaces, darkest to lightest: `bg`, `surface-sunken`, `surface`,
  `surface-raised`.
- Lines: `hairline` for a rule, `line-strong` for a control's edge.
- Ink: `ink-strong` for display type, `ink` for text, `ink-muted` for the
  second voice, `ink-faint` for meta, `ink-disabled`.
- `accent` with `accent-ink` on it, never white. `warn` for time.

## Type

- `display` (88px, `display-sm` 40px on a phone): Bricolage Grotesque, the
  headline only.
- `heading`, `body`, `small`: Inter Tight, every heading, paragraph and
  control.
- `meta`: JetBrains Mono, for anything machine-shaped: links, ids, counts.

## Space and radius

Tailwind's spacing scale. Radius is `control` (4px) everywhere and `inner`
(3px) for a control inside a control.

## Motion

Durations in `tokens.css`: `instant` 90ms (hover, press), `quick` 150ms
(focus, borders), `settle` 260ms (arriving or leaving in place), `walk` 320ms
(screen to screen). Curves: `ease-out-quick`, `ease-in-out-soft`.
Screen-to-screen moves are in `transitions.css` and `lib/motion.tsx`
(`PhaseSwap`, with the moves `advance`, `reveal` and `burn`). `e2e/motion.spec.ts`
pins the durations.

## Components

All in `apps/web/src/ui`, all the product's own, all shipped: `button`,
`text-link`, `field` (`SecretArea`, `TextInput`), `expiry-picker`, `menu`,
`segmented`, `password-row`, `options-row`, `file-row`, `copy-row`,
`link-specimen`, `status-row`, `badge`, `panel`, `dialog`, `float-layer`,
`collapse`, `swap-row`, `take-button`, `wordmark`, `site-nav`.

## Voice

Plain, short, true. Say the thing and stop. No em dashes, no eyebrow labels.
"End-to-end" only in sight of the caveat: anyone holding the whole link can
open it.

## Accessibility floor

Text at AA on its ground (teal fails as text on light grounds, which is one
reason there is no light theme), a visible teal focus ring on everything
focusable, 44px targets on a phone (`density.ts`), every action reachable by
keyboard, and reduced motion honoured.

## The canvas

The design canvas is a spool team project in `design/`, kept out of git.
`pnpm design:sync` copies the tokens, fonts and components above into it.
