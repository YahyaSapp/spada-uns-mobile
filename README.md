# SPADA UNS Mobile

> Clean, thumb-friendly mobile learning redesign and interactive HTML prototype for **Universitas Sebelas Maret (UNS)** students — **Human-Computer Interaction (IMK)** Final Project, Team 9.

[![Live Prototype](https://img.shields.io/badge/Live%20Prototype%20V2-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://spada-uns-mobile-prototype.vercel.app/)
[![Screens](https://img.shields.io/badge/Hi--Fi%20Screens-25%20Frames%20(390×844)-0B63CE?style=flat-square)](design/README.md)
[![Evaluation](https://img.shields.io/badge/UEQ%20V1→V2-1.09→1.00%20(n%3D6)-15803D?style=flat-square)](docs/article/README.md)
[![Manuscript](https://img.shields.io/badge/Paper-JTIIK%20(SINTA%202)-F4C62F?style=flat-square&logoColor=1E293B)](docs/article/SPADA_UNS_Mobile_JTIIK_Manuscript.docx)

**[Try Live Prototype V2](https://spada-uns-mobile-prototype.vercel.app/)** · **[JTIIK Research Manuscript](docs/article/README.md)** · **[Design System & 25-Screen Spec](design/README.md)** · **[Product Specification](docs/research/product-specification.md)** · **[UX Research & Audit](docs/research/Handoff%20Riset%20UX%20SPADA%20UNS%20Mobile.md)**

![SPADA UNS Mobile — Core Navigation & Home Screens](design/previews/row1_navigasi_utama.png)

---

## 1. Problem Statement & UX Audit

Students accessing the existing **SPADA UNS** web LMS on smartphones frequently run into deep navigation hierarchies, hard-to-scan assignment deadlines, multi-step file upload friction, cramped quiz interfaces, and ambiguous course catalog enrollment states.

Through **user interviews**, a **21-screen as-is audit** (`docs/benchmarks/SS Spada/`), and a **10-screen interaction benchmark** against **Ruangguru Mobile** (`docs/benchmarks/SS Ruang Guru Mobile/`), Team 9 distilled **five core user needs (`K01–K05`)**:

- **`K01` Fast Material Access:** Reduce taps to reach lecture slides (`PPT`/`PDF`) and discussion videos via collapsible meeting accordions and cross-course material search.
- **`K02` Scannable Deadlines & Status:** Surface upcoming tasks upfront with explicit badges—including `"Tenggat belum ditetapkan"` when no deadline is set.
- **`K03` Resilient File Upload & Recovery:** Show file rules upfront (`.pdf`, max 20 MB), provide immediate validation feedback on wrong files, show upload progress, and render a clear submission receipt card.
- **`K04` Comfortable Mobile Quiz Experience:** Support long case-study stems, `≥ 44×44 px` touch targets, a live timer, a question-number bottom sheet drawer, and spacious essay inputs.
- **`K05` Clear Course Identity & Access States:** Distinguish similar course classes (`IMK Kelas A` vs `Kelas B`) across three explicit catalog states (*Enrolled*, *Enrollment Key Required*, and *Restricted Access*).

---

## 2. Design System & Visual Direction

Built end-to-end with a **Light-default Figma Design System** mapped **1:1** into CSS Custom Properties ([`prototype/styles/tokens.css`](prototype/styles/tokens.css)):

- **Color Identity:** Calm neutral canvas (`#F8FAFC`) and elevated white cards (`#FFFFFF`), anchored by signature **SPADA UNS Blue** (`#0B63CE`) and subtle **UNS Gold** (`#F4C62F`) accents, plus muted semantic status pills (Success `#15803D`, Warning `#92400E`, Danger `#B91C1C`).
- **Typography & Accessibility:** `Plus Jakarta Sans` scale (`H1 24px` down to `Eyebrow 11px`), mandatory **`44×44 px`** minimum touch targets, non-color-dependent status cues, and an optional **Mode gelap (Dark Mode)** toggle placed in `S15 · Account & Settings`.

Explore the complete token tables and component guidelines in **[`design/README.md`](design/README.md)**.

![Design System — Interactive Component States](design/previews/page2_interactive_states.png)

---

## 3. Hi-Fi Screen Showcase (25 Frames · `390×844`)

### Course Catalog, Course Detail & Material Viewers (`S04`, `S07`, `S08`, `S09`)
![Catalog, Course Detail & Materials](design/previews/row2_katalog_kelas_materi.png)

### Assignment Upload, Error Recovery & Submission Receipt (`S10 · Scenario T3`)
![Assignment Upload T3 States](design/previews/row3_tugas_t3.png)

### Mobile Quiz Flow (MCQ + Long Case + Essay) & Account Settings (`S11–S15 · Scenario T4`)
![Mobile Quiz T4 & Account](design/previews/row4_kuis_akun.png)

### Supporting Empty, Enrollment Key & Confirmation States
![Supporting Interactive States](design/previews/row5_supporting_states.png)

---

## 4. Interactive Prototype & Usability Test Scenarios (`T1–T4`)

The **[Live Prototype](https://spada-uns-mobile-prototype.vercel.app/)** is a zero-dependency, 100% client-side mobile-first web app (`max-width: 430px; min-height: 100dvh`) with **`localStorage` state persistence**, instant state reset, and a built-in **"Panduan uji T1–T4"** checklist accessible from **Akun & pengaturan** (`YS · Akun ▾`).

| Scenario | User Goal Verified in Prototype | Key Interactive Capabilities |
| --- | --- | --- |
| **T1 · Lecture Slides** | Locate `IMK — Kelas A` and open Meeting 3 PPT (`From User Needs to Design`) | Collapsible meeting accordion, real PDF.js slide viewer (68 slides + page scrubber), real `.pptx` download |
| **T2 · Lecture Video** | Locate and play Meeting 1 HCI introduction video (`MP4`) | Real HTML5 `<video>` inside custom SPADA player UI (play/pause, seek bar, real duration, chapters) |
| **T3 · Assignment Upload** | Trigger invalid file error, recover with valid PDF, submit & verify receipt | Real `<input type="file">` validation (`.pdf`, max 20 MB), error banner, simulated 0–100% upload bar, retry after interrupted navigation, WIB receipt card & unsubmit |
| **T4 · Mobile Quiz** | Complete 10-question IMK quiz (8 MCQ + 2 Essay), jump via the question drawer, review & submit | Deadline-based `20:00` timer that continues across reload/navigation, current-question/progress indicator & 1–10 question-number drawer, essay textarea counter, review & confirmation screen |
| **Supporting Flows** | Enroll via catalog key & discover materials / UNS courses | 3 catalog access states, hierarchical UNS filter, enrollment key validation, real-time search + `PPT`/`PDF`/`Video` filter chips + direct `Cari kelas di UNS` access from `S05` |

### Run Locally
No build step is required—serve the `prototype/` directory with any static server:
```bash
npx serve prototype
# Open the server URL in a mobile viewport (390×844); PDF.js needs HTTP(S).
```

---

### Reliability revision · 29 November 2026

PDF fullscreen preserves page sizes and reading position, renders nearby pages only, and releases distant canvas buffers. Sheets and confirmations use native modal dialogs with keyboard focus containment. Only real assets offer downloads; T2 is recorded after the video starts playing. Saved state is validated before use, and receipt times use Asia/Jakarta.

SSO, enrollment, assignment transfer, receipts and reminder preferences remain client-side demonstrations. The quiz uses a device-local deadline; this is not a secure examination system. Preview PNGs are earlier design exports and may differ from the current interactive prototype.

### Verify locally

```bash
node --check prototype/js/data.js
node --check prototype/js/state.js
node --check prototype/js/app.js
```

See [current interaction contract](docs/research/product-specification.md#7-interaction-reliability-contract-29-november-2026).

---

## 5. Iterative Usability Evaluation (V1 → V2) & UX Revisions (`P1–P4`)

A two-round within-subject formative evaluation with **6 UNS students (`P1–P6`)** combined 6 task scenarios (`T1–T4`, `K05` Catalog & Enrollment Key, Material Search) with an adapted **33-item Mobile Learning UEQ** (**Kumar & Chand, 2024**; **Nielsen, 1995** 1–4 severity scale, where `1.00` = no issue):

- **Round 1 (`V1`, 27–30 November 2026):** `100%` task completion across all 6 scenarios (`T1`, `T2`, `T4` = `100%` smooth; `T3`, Material Search = `83.3%` smooth; `K05` Catalog & Enrollment Key = `50.0%` smooth, `0%` failed) with an overall UEQ severity of **`1.09 / 4.00`** (`187 / 198 = 94.4%` rated `1 · No issue`).
- **Four Implemented V2 Revisions (`P1–P4`):**
  1. **`P1 (CO6 · Mean 2.50)`** — Added a 3-way scope switcher (`Semua`, `Kelas diikuti`, `Materi terbuka`) and cross-course open Semester 5 resources in `Cari Materi` (`S05`).
  2. **`P2 (K05 · 50.0% smooth)`** — Added a 1-tap quick filter preset, high-contrast active filter cue, inline example enrollment key hints on locked course cards, and 1-tap demo key autofill in `Gabung kelas` (`S04`).
  3. **`P3 (HP1 · Mean 1.50)`** — Added a dedicated 5-topic accordion **Bantuan & FAQ** sheet in `S15 · Akun & pengaturan` separate from the evaluator test guide.
  4. **`P4 (CL · Mean 1.10)`** — Activated persistent **Ukuran teks besar** (`data-text-scale="large"`) in `S15` and added concise visible labels (`Suara`, `Layar penuh`) on media player controls.
- **Round 2 (`V2`, 8 December 2026):** Within-subject re-evaluation raised smooth task completion to **`100.0%` (`6/6`)** across all six scenarios and reduced overall UEQ severity to **`1.00 / 4.00`** (`198 / 198 = 100.0%` issue-free ratings), while distilling five essential design aspects for university mobile learning platforms.

![Prototype V2 Implemented UX Revisions P1-P4](docs/article/figures/fig3_prototype_v2.png)

- **Research Manuscript (JTIIK · SINTA 2, `SK No. 2/C/C3/KPT/2026`):** [`docs/article/SPADA_UNS_Mobile_JTIIK_Manuscript.docx`](docs/article/SPADA_UNS_Mobile_JTIIK_Manuscript.docx) ([Summary & Figures](docs/article/README.md))
- **Evaluation Questionnaire Spec:** [`docs/research/Daftar_Pertanyaan_UEQ_Evaluasi_V1.md`](docs/research/Daftar_Pertanyaan_UEQ_Evaluasi_V1.md)
- **Reference Papers:** [`docs/research/`](docs/research/)

---

## 6. Repository Structure

```text
spada-uns-mobile/
├── docs/
│   ├── research/        # UX research handoff, locked product spec, UEQ instrument & papers
│   ├── benchmarks/      # 21 as-is SPADA UNS screenshots & 10 Ruangguru UI benchmarks
│   └── article/         # JTIIK (SINTA 2) manuscript, 300 DPI figures & Team 9 workspace
├── design/
│   ├── previews/        # 6 high-res exported sheets covering all 25 Hi-Fi screens & states
│   └── README.md        # Light-theme Figma Design System tokens, typography & component spec
├── prototype/
│   ├── assets/          # Custom academic SVG icons & UNS mascot illustrations
│   ├── styles/          # 1:1 design tokens (tokens.css) & mobile-first layout (app.css)
│   ├── js/              # Locked dataset (data.js), localStorage state (state.js) & router (app.js)
│   └── index.html       # Mobile-first prototype entry point
├── .gitignore
└── README.md
```

---

## 7. Team & Academic Attribution

Developed by **Team 9 — Informatics, Universitas Sebelas Maret (UNS)** for the **Human-Computer Interaction (IMK)** Final Project (2026). All student profiles (`Yahya Saputra`, `L0123089`), course rosters, assignments, and quiz items in the prototype are synthetic dummy data created strictly for usability testing.
