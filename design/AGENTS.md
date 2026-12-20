# SecureSend

A spool project: designs kept as plain files. Agents write them, and a person changes them by hand in spool.

- `pages/<page>/` is a page, shown as one canvas. A folder inside a page is a page inside it.
- An item is one file in a page. Its name is the file's name without the ending, unique in its page, and the ending says its kind: `.tsx` is a code frame.
- A take of `pricing.tsx` is a file beside it: `pricing--bold.tsx`.
- A code frame says its size in its file: `export const size = { w: 1440, h: 900 }`. `h` alone may be `'fit'`.
- `page.json` says where a page's items sit. Spool writes it.
- Shared parts go in `kit/`, helpers and stand-in data in `lib/`, tokens in `tokens.css`, pictures and fonts in `assets/`.
- Nothing else lives here: no caches, no `node_modules`.

## Where frames live

Three pages under `pages/`, nothing else:

- `app/` is the product as decided: one frame per screen, grouped by surface (`app/web/`, `app/mac/`), plain names, linked so it clicks through. A screen's states are its `export const states`. It matches the shipped code, except the frames listed under To build in `Questions` below, which are decided and not built yet. A new proposal starts from the `app/` frame it changes.
- `system/` is the design system, live: `tokens` and one sheet per component family. `DESIGN.md` at the repo root is its document.
- `explore/<question>/` holds the takes on one open question, and only while it is open: takes of the screen it changes, one section per round. Takes are temporary: when one wins it is redrawn into `app/` and the question's page is removed, losers included. The ticket keeps the record.

Notes and records live in this file; images and fonts in `assets/`; screenshots and scratch files outside the project.

## Names and placement

- A take is `<subject>--<idea>`, where `<idea>` says it in a word or two (`settings--ledger`), planned with `spool turn plan --take`.
- Spool places items: plan every new frame with `spool turn plan` and never write positions in `page.json`. Each round of a question is a section, `Round <n>`.
- A frame says its size in its file (`export const size = { w: 1440, h: 900 }`); heights are measured or `'fit'`, never guessed.

## Shared

| Path | What lives there |
| --- | --- |
| `tokens.css` | Every value. Written by the product's `design:sync` once the product has UI code; edit it in the product then. |
| `kit/system/` | The primitives, vendored from shadcn and restyled. Synced from the product once it has them. |
| `kit/<product>/` | The product's own components, reached from `app/` or from more than one question. |
| `kit/explore/<question>/` | Code shared by takes of one question. Deleted with the question. |
| `lib/` | Helpers and stand-in data (`lib/utils` holds `cn`). |

Import by the project-root path from anywhere: `import { cn } from "lib/utils"`, `import { Button } from "kit/system/button"`.

## Brief

SecureSend lets you give a person or an agent a secret in one link that opens once.

### The core screen

The homepage is the tool. Paste text or add a file, create a link and copy it without leaving the first screen. Free, no account. A preview never uses a link. Below the fold, answer what happens when someone opens it, who can read it and what to do if it went to the wrong person.

- Size: 1440x900 first viewport, then 390x844.
- Base palette: dark. Start near black with teal. Explore depth through light, type and motion. Respect reduced motion.
- Languages: English.

### Design system

Derive from the first winner. The shipped web system is a reference, not a constraint. Use fictional data only.

### Copy

Paste a secret. Add files. Create link. Copy link. Copied. Open once. Anyone with the full link can open it. Describe what actually happens. Do not promise deletion from chat or a recipient's device.

### References

The current homepage in apps/web/src/routes/index.tsx puts the tool first. Compare the full handoff, not just the first impression.

### Not here

"without being glowy or like too much, just be creative" (Cata, 2026-12-20).

No eyebrow labels, shadow cards, em dashes or marketing filler.

## Questions

Audited at: none

### Open

| Question | Ticket | Round | Where it stands |
| --- | --- | --- | --- |
| Identity and home | Task 2011 | 4 | Ten new identities on the centred product. No glow. |
| Mac to agent chat | Task 2012 | 0 | Explore link handling before drawing |
| Send and open | Task 2011 | 0 | Next: paste, .env, files, expiry, copy, revoke and reveal. Test 1 GB and seven days before promising either. |

### To build

| App frames | Ticket | Decided | What changed |
| --- | --- | --- | --- |
