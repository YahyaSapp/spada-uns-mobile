# SPADA UNS Mobile — Design System & Hi-Fi Screens

**Theme:** Light Default (Optional Dark Mode in `S15`) · **Viewport:** Mobile-First (`390×844`, responsive up to `430px`) · **Typography:** Plus Jakarta Sans
**Workflow:** UX Research → Figma Design System (Variables & Components) → 25 Hi-Fi Screens → 1:1 CSS Custom Properties (`prototype/styles/tokens.css`)

---

## 1. Visual Direction

- **Clean Light UI:** Calm neutral light surfaces (`#F8FAFC` canvas, `#FFFFFF` cards) to maximize readability for long quiz prompts, academic materials, and assignment instructions on small screens.
- **SPADA UNS Brand Identity:** Uses SPADA signature blue (`#0B63CE`) as the primary action accent paired with subtle UNS gold highlights (`#F4C62F`), avoiding dense full-blue legacy screens.
- **Ergonomics & Accessibility:**
  - Minimum interactive touch target: **`44×44 px`** (`--touch-min`).
  - Optional **Mode gelap (`[data-theme="dark"]`)** controllable exclusively from `S15 · Account & Settings` (Light theme remains the default).
  - Status cues combine icon, text label, and calm tinted pills (never color alone).

---

## 2. Design Tokens (Light Theme)

### Color Palette

| Category | Token | Hex | Role |
| --- | --- | --- | --- |
| **Canvas & Surface** | `--bg-canvas` | `#F8FAFC` | App background canvas |
| | `--bg-surface` | `#FFFFFF` | Primary cards, headers, sheets |
| | `--bg-surface-subtle` | `#F1F5F9` | Recessed containers & inputs |
| **Text Hierarchy** | `--text-primary` | `#0F172A` | Headings & primary copy |
| | `--text-secondary` | `#475569` | Body & supporting copy |
| | `--text-muted` | `#64748B` | Captions, metadata, timestamps |
| | `--text-placeholder` | `#94A3B8` | Input placeholders |
| **Borders** | `--border-subtle` | `#E2E8F0` | Default card & divider strokes |
| | `--border-strong` | `#CBD5E1` | Interactive control borders |
| | `--border-brand` | `#BFDBFE` | Highlighted brand containers |
| **Brand (SPADA UNS)** | `--brand-spada-blue` | `#0B63CE` | Primary CTA, active tab, links |
| | `--brand-spada-dark` | `#0A56B8` | Pressed/hover primary state |
| | `--brand-spada-cyan` | `#1799DC` | Secondary accent highlight |
| | `--brand-spada-soft` | `#EFF6FF` | Soft brand surface tint |
| | `--brand-uns-gold` | `#F4C62F` | Academic badge / mascot accent |
| **Semantic Status** | `--status-success` / soft | `#15803D` / `#DCFCE7` | Submitted, enrolled, completed |
| | `--status-warning` / soft | `#92400E` / `#FEF3C7` | Upcoming deadlines, pending |
| | `--status-danger` / soft | `#B91C1C` / `#FEE2E2` | Validation errors, restricted access |

### Typography Scale (`Plus Jakarta Sans`)

| Token | Default Size | Large Reading Scale | Usage |
| --- | --- | --- | --- |
| `--text-h1` | `24px` | `24px` | Primary screen greeting / hero title |
| `--text-h2` | `18px` | `18px` | Section & contextual header title |
| `--text-h3` | `15.5px` | `15.5px` | Card titles & quiz headers |
| `--text-body` | `14px` | `15.5px` | Body copy, instructions, quiz stems |
| `--text-caption` | `12px` | `13px` | Metadata, deadlines, badges |
| `--text-eyebrow` | `11px` | `11px` | Course codes & section eyebrows |

### Spacing, Radii & Elevation

- **Spacing Grid (4 / 8 px):** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`).
- **Corner Radii:** Small `10px`, Medium `12px` (buttons/inputs), Large `16px` (cards), XL `20px` (modals/sheets), Hero `26px`, Pill `999px`.
- **Elevation:** Soft neutral shadows (`--shadow-xs` through `--shadow-sheet`) tuned for crisp separation on Light surfaces without visual heaviness.

---

## 3. Hi-Fi Screen Previews (25 Frames · `390×844`)

These static Figma exports document the earlier visual baseline and cover the full `S01–S15` inventory plus interactive error, loading, empty, and confirmation states.

### Interactive Component States (Page 2)
![Interactive Component States](previews/page2_interactive_states.png)

### Row 1 — Core Navigation & Auth (`S01`, `S02`, `S03`, `S05`, `S06`)
![Row 1 — Core Navigation](previews/row1_navigasi_utama.png)

### Row 2 — Course Catalog, Detail & Materials (`S04`, `S07`, `S08`, `S09`)
![Row 2 — Catalog, Course & Materials](previews/row2_katalog_kelas_materi.png)

### Row 3 — Assignment Upload & Error Recovery Flow (`S10 · T3`)
![Row 3 — Assignment T3 States](previews/row3_tugas_t3.png)

### Row 4 — Mobile Quiz Flow & Account Settings (`S11–S15 · T4`)
![Row 4 — Quiz T4 & Account](previews/row4_kuis_akun.png)

### Row 5 — Supporting Empty, Enrollment & Confirmation States
![Row 5 — Supporting States](previews/row5_supporting_states.png)


## 4. Current Interaction Specification · 29 November 2026

The HTML prototype and [product specification](../docs/research/product-specification.md#7-interaction-reliability-contract-29-november-2026) define current behavior. PNG exports above are historical; they have not been regenerated, and no remote Figma file was edited in this revision.

| Surface | Required behavior / states |
| --- | --- |
| `S08` PDF | Vertically scrolling pages with stable aspect ratios and no flex shrink. Keep the page counter tied to visible content; preserve the reading page after closing, reopening or resizing. Render nearby pages and release distant canvases. |
| `S08` PPT | One slide fitted to the viewport, cancellable previous/next and scrubber rendering, no stale slide after fast navigation. |
| Fullscreen | Native fullscreen on the viewer wrapper when available; viewport-sized native dialog fallback. Visible 44×44 px close control; Esc exits; orientation lock is optional. |
| Material errors / downloads | Loading, recoverable error and direct-file fallback states. Download only real assets; text-only summaries show **Berkas belum tersedia**. |
| `S10` interrupted upload | Return to **Berkas siap dikirim**, retain the selection within the session, explain the cancellation and offer **Kirim tugas** again. Do not leave a frozen progress bar. |
| `S11–S14` quiz | **10 questions, 8 MCQ + 2 essay, 20 minutes**. Show that time continues outside the page; resume against the same deadline and submit on expiry. |
| Sheets / confirmations | Native modal semantics, focus within the modal, initial focus on a field or safe action, Esc dismissal and focus return when the invoker still exists. |
| Receipt / testing guide | Asia/Jakarta timestamps; T2 succeeds only after actual video playback begins. |

For a future Figma refresh, update the relevant material, upload-recovery, quiz-instruction and confirmation frames against this table before exporting new previews. Keep the existing palette, type scale and spacing tokens.
