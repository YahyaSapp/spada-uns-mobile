# Product Specification & Information Architecture — SPADA UNS Mobile

**Team 9 · Human-Computer Interaction (IMK) · Universitas Sebelas Maret (UNS)**  
**Status:** Locked Spec (Final Team Alignment — 24 November 2026)  
**Target UAS:** 7 Desember 2026 (Week 16)  
**Final Deliverables:**
1. **Visual Assets & Design System** (exported PNG/PDF from Figma for the report & presentation slides)
2. **Live Interactive HTML Prototype V1** (mobile-first web app, hosted on Vercel) + **V2 Revision** post-testing
3. **Usability Testing V1 Evaluation** (~5 UNS students) + **HCI Final Project Article & Report**

---

## 0. Research & Reference Sources

- **Primary Specification:** `docs/research/product-specification.md` *(this document — consolidates all locked product & UX decisions)*.
- **UX Research & Academic Evidence:**
  - `docs/research/Handoff Riset UX SPADA UNS Mobile.md` (user interview synthesis, 21 SPADA UNS as-is audit screenshots `A01–A11`, 10 Ruangguru benchmark screenshots `RG-01–RG-10`, and literature mapping).
  - `docs/benchmarks/SS Spada/` & `docs/benchmarks/SS Ruang Guru Mobile/` (visual audit & benchmark screenshots).
  - `docs/research/A Systematic Literature Review of Mobile Application Usability.pdf` (Huang & Benyoucef — mobile usability principles).
  - `docs/research/itse-07-2023-0122.pdf` (Kumar & Chand — Mobile Learning UEQ instrument, 1–4 scale, for post-prototype evaluation).

---

## 1. Execution Pipeline (UX Research → Figma → HTML Prototype)

Instead of static click-through noodle prototypes, real interactions are engineered in HTML/CSS/JS so search bars, filters, tabs, simulated file uploads, multiple-choice + essay quizzes, countdown timers, and persistent state work natively on respondents' mobile devices.

```text
[Phase 0] Visual Inspection of As-Is & Benchmark Screenshots
    Review `SS Spada/` and `SS Ruang Guru Mobile/` (RG-01–RG-10 & SP-11–SP-31)
    to lock the SPADA blue accent, retained strengths, and clean mobile interaction patterns.
        │
        ▼
[Phase 1] Figma — Page 1: User Flow & Screen Inventory (IA)
    Lock primary user flows and screen architecture before visual styling.
        │
        ▼
[Phase 2] Figma — Page 2: Design System & Variables (Light)
    Define Light-theme color variables, typography scale, spacing, radii, and core components.
        │
        ▼
[Phase 3] Figma — Page 3: Hi-Fi Mobile Screens (390×844)
    Build all V1 screens bound to Page 2 tokens & components; export PNG previews for documentation.
        │
        ▼
[Phase 4] Figma → Interactive HTML Prototype (`prototype/`)
    Translate Page 2 Variables 1:1 into CSS Custom Properties (:root) and Page 3 screens into
    a 100% client-side mobile-first web app (max-width 430px, 100dvh) with localStorage persistence.
        │
        ▼
[Phase 5] Deploy & Usability Testing V1 (~5 UNS Students)
    Deploy `prototype/` to Vercel (HTTPS + QR Code).
    Run T1–T4 mobile tests → collect UEQ V1 responses (Kumar & Chand) → V2 iteration & UAS Article.
```

---

## 2. Locked Product & Visual Specifications

### A. Concept, Identity & Visual Direction
- **Object:** Mobile Learning Application Prototype based on **SPADA UNS** academic workflows for UNS students, adopting clean mobile interaction patterns benchmarked from **Ruangguru** *(without promotional banners or ads)*.
- **Visual Direction (Clean Light UI):**
  - Retains **SPADA UNS signature blue as the primary accent**, avoiding full-blue screens or raw web-to-mobile shrinking.
  - Modern, clean, airy layout — light neutral canvas (`#F8FAFC` / `#FFFFFF`), high text contrast, clear card hierarchy, and minimum **44×44 px** touch targets.
- **Theme:** Light theme by default across all screens, with an optional **Mode gelap (Dark Mode)** toggle placed exclusively in `S15 · Account & Settings`.

### B. Locked Dummy Dataset
- **Dummy Account:** UNS Informatics Student (*Yahya Saputra*, dummy NIM `L0123089`, Semester 5 — Academic Year 2026/2027).
- **Primary Enrolled Course:** **Interaksi Manusia & Komputer (IMK) — Kelas A** (`TIF305 · Kelas A`, status: *Diikuti*, full content).
  - Accompanied by 7 real Semester 5 Informatics UNS courses (*Etika Profesi*, *Pengolahan Citra Digital*, *Sistem Terdistribusi*, *Riset Operasi*, *Teori Game*, *Machine Learning*, *Data Mining*) initially unenrolled (requiring enrollment keys) plus `IMK — Kelas B` (*Akses dibatasi*).
- **Catalog Comparison Courses (Testing K05 — similar course names & 3 access states):**
  1. `Interaksi Manusia & Komputer (IMK) — Kelas A` → Status: **Diikuti** (*Buka kelas*).
  2. `Interaksi Manusia & Komputer (IMK) — Kelas B` (`TIF305 · Kelas B`) → Status: **Akses dibatasi** (requires lecturer permission or enrollment key; displays reason and next steps).
  3. Semester 5 Informatics courses (e.g., `Machine Learning — Kelas A`, key `ML-2026`) → Status: **Memerlukan key** (*Gabung kelas* opens the enrollment key sheet in the catalog).
  - **Enrollment rules:** Enrolled courses open directly. Unenrolled courses require a valid enrollment key before access is granted. Empty/invalid keys show clear error feedback and retry; Cancel returns to catalog unchanged; valid keys add the course to *Kelas Saya*, persist membership in state, and unlock status.
- **Real Learning Materials (IMK — Kelas A, stored in `prototype/assets/materi/`):**
  - Organized by meeting/topic (Meetings 1–4, *collapsible accordion*) with explicit file-type badges (`PPT`, `PDF`, `Video`):
    - **Target T2 (Video · Meeting 1):** *"Pengenalan Human-Computer Interaction (HCI)"* (`01-pengenalan-hci.mp4`, 16.4 MB) played via real HTML5 `<video>` wrapped in custom SPADA player UI (custom play/pause, scrubber, real duration, chapters).
    - **Target T1 (PPT · Meeting 3):** *"From User Needs to Design"* (`03-from-user-needs-to-design.pptx`, 68 slides) rendered slide-by-slide via **PDF.js** (from exported PDF) with page scrubber + real `.pptx` file download.
    - **Real PDF (Meeting 4):** *"HCI Design Process (Combined & Redesigned)"* (`04-hci-design-process.pdf`, 59 pages) rendered via **PDF.js** + real `.pdf` download.
  - **Cari Materi (`S05`) & Cari Kelas Shortcut:**
    - Real-time search bar, enrolled course filter sheet, type filter chips (`Semua`, `PPT`, `PDF`, `Video`), empty state + reset filter, and direct **`Cari kelas di UNS`** button to browse the campus catalog (`S04`).
- **Dummy Assignments & Statuses (Testing K02 & T3):**
  - 4 activity items with distinct states visible across **Beranda / Tugas / Detail Kelas IMK**:
    1. **Tugas 2 — Audit Usability Aplikasi Mobile** (IMK Kelas A) → Status: **Belum dikumpulkan**, urgent deadline (*Besok, 23:59 WIB*). **Target for Scenario T3.**
       - Rules: `.pdf` format, max 1 file, max `20 MB`.
       - Uses real device file picker (`<input type="file">`) with live validation: rejects non-`.pdf` files and files `> 20 MB` with specific error messages + **Pilih berkas lain / Ganti berkas**.
       - Strict state progression: *Belum dikumpulkan* → *Error berkas* → *Berkas siap dikirim (Ganti & Kirim)* → *Mengunggah (progress bar 0–100%)* → *Terkirim / Submitted* (submission receipt card with status, filename, actual timestamp, and *Batalkan pengumpulan / Unsubmit* before grading).
    2. **Tugas 1 — Laporan Wawancara Pengguna** (IMK Kelas A) → Status: **Dinilai · 92** (includes graded receipt card as visual contrast).
    3. **Tugas 3 — Pengumpulan Draft Artikel UAS** (IMK Kelas A) → Status: **Belum dikumpulkan**, deadline: **"Tenggat belum ditetapkan"** (explicit label per K02).
    4. **Kuis 1 — Dasar HCI, Kebutuhan Pengguna & Proses Desain** (IMK Kelas A) → Status: **Belum dikerjakan** (**target for Scenario T4**).
- **Real IMK Quiz Content (Target T4 — 10 Questions: 8 Multiple Choice + 2 Essay):**
  - **Quiz Metadata:** 10 questions, `20:00` countdown timer, current-question/progress indicator & 1–10 drawer for free navigation before submission.
  - **Question Composition (Meetings 1–4):**
    - **Q1–Q8 (Multiple Choice):** Core HCI purpose, long upload feedback case study, User Needs vs Features, 44×44 px touch target, Nielsen Error Prevention/Recovery heuristics, True/False progress vs receipt, iterative HCI Design Process, and formative usability evaluation.
    - **Q9–Q10 (Essay):** Translating interview findings to design decisions, and highest-impact mobile SPADA improvement reflection (with character counter & auto-save).

---

## 3. Information Architecture, Navigation & V1 Screen Inventory

### Primary Navigation
- **Top Header (Main Tabs):** Greeting/page title + **Account** avatar/button (confirms active SSO session; opens **Account / Settings**).
- **Bottom Navigation Bar (4 Tabs):**
  1. **Beranda** — Semester info, *Perlu Dikerjakan* summary (nearest deadlines + status), *Kelas Saya* shortcuts.
  2. **Kelas** — *Kelas Saya* list + **Cari Kelas (Katalog)** entry point.
  3. **Cari Materi** — Material discovery with course & `PPT`/`PDF`/`Video` filters + direct **`Cari kelas di UNS`** shortcut (`S04`).
  4. **Tugas** — Unified Assignments & Quizzes list across courses with course filter & status filters (`Semua`, `Belum`, `Terkirim`, `Dinilai`).
- **Focus Screens (No Bottom Nav):** PPT/PDF Preview, Video Player, Assignment Detail & Upload, entire Quiz flow, and Account/Settings → use a **Contextual Header** with a clear **Back** button.

### Complete V1 Screen List (Figma Page 3 & HTML Prototype Views)

| ID | Screen Name | Navigation Mode | Key Elements / States |
|---|---|---|---|
| `S01` | **Masuk SSO UNS** | Standalone | Brand identity, standard *Masuk dengan SSO UNS* button. |
| `S02` | **Beranda** | Bottom Nav (`Beranda`) | SSO header + semester, *Perlu Dikerjakan* section (deadlines + status + *Tenggat belum ditetapkan*), *Kelas Saya* shortcuts. |
| `S03` | **Kelas Saya** | Bottom Nav (`Kelas`) | Enrolled course cards (`IMK — Kelas A`, etc.) + **Cari Kelas** shortcut. |
| `S04` | **Cari Kelas (Katalog)** | Contextual Header | Search bar, filter chips, three access states (*Sudah diikuti*, *Daftar dengan enrollment key*, *Akses dibatasi*), empty state, enrollment key form, error & success states. |
| `S05` | **Cari Materi** | Bottom Nav (`Cari Materi`) | Real-time search bar, course filter sheet, filter chips (`Semua`, `PPT`, `PDF`, `Video`), material cards, empty state + reset filter, and **`Cari kelas di UNS`** shortcut (`S04`). |
| `S06` | **Tugas** | Bottom Nav (`Tugas`) | Unified Assignments & Quizzes summary, course filter + status filters (`Semua`, `Belum`, `Terkirim`, `Dinilai`), visual separation for pending/submitted/graded cards. |
| `S07` | **Detail Kelas (IMK — Kelas A)** | Contextual Header | Course identity + progress header, tabs (`Materi`, `Tugas`, `Kuis`), collapsible meeting accordions to prevent long scrolling. |
| `S08` | **Pratinjau Materi PPT/PDF** | Contextual Header | PPT/PDF badges, real PDF.js preview, PPT slide navigation, scrolling PDF fullscreen reader with lazy rendering, actual downloads when a file exists; otherwise an explicit unavailable label. |
| `S09` | **Pemutar Video** | Contextual Header | Title & meeting context, real HTML5 video with play/pause, seek bar, duration and fullscreen; T2 succeeds only after playback starts. |
| `S10` | **Detail Tugas & Pengumpulan** | Contextual Header | Instructions, deadline, file rules upfront, **Pilih Berkas** button, error + replace file state, selected file state, upload progress bar, & **Submitted Receipt Card** (status, filename, timestamp). |
| `S11` | **Petunjuk Kuis** | Contextual Header | Title, question count (`10 Soal: 8 Pilgan & 2 Esai`), duration (`20 menit`), navigation rules, **Mulai Kuis** button. |
| `S12` | **Layar Soal Kuis (+ Drawer Nomor Soal)** | Contextual Header | Live timer, `Soal X/10` indicator, **Nomor Soal** drawer (1–10 grid with answered/unanswered/active states), MCQ view (including long case study, ≥44px touch targets), **Essay** textarea view, Prev/Next buttons. |
| `S13` | **Tinjauan Jawaban Kuis** | Contextual Header | Question 1–10 status list (*Terjawab* / *Belum dijawab*), tap to edit, **Kirim Semua Jawaban** button + confirmation dialog. |
| `S14` | **Konfirmasi Kuis Terkirim** | Contextual Header | **Selesai / Terkirim** status, submission timestamp, answered count, return to Course Detail / Activity. |
| `S15` | **Account / Settings** | Contextual Header | SSO profile (name, NIM, department, active session status), deadline reminder toggle, **Mode gelap (Dark Mode)** toggle, *Panduan uji T1–T4*, reset prototype, *Keluar SSO*. |

---

## 4. Research → Design → Usability Test Scenario Mapping (`T1–T4`)

| User Need | Literature Basis (`Huang & Benyoucef`) | Mobile Test Scenario (~5 UNS Students) | Evaluation Items (`Kumar & Chand`, 1–4 scale) |
|---|---|---|---|
| **K01 · Material Access** & **K05 · Course Recognition** | Short navigation paths (`UA18F1`), meaningful titles (`UA21F9`), educational menu hierarchy (`UA20F4`, `UA20F9`) | **T1 (PPT):** Locate IMK Kelas A & open the requested topic PPT.<br>**T2 (Video):** Locate & play the IMK discussion video. | `CO3`, `CO5` (+ exploring *Cari Materi*) |
| **K02 · Tasks & Deadlines** & **K03 · File Upload** | Scannable status info (`UA11F1`), clear system feedback (`UA7F2`) | **T3 (Assignment):** Open IMK assignment, handle 1 invalid-file error, switch to valid file, submit, & verify receipt. | `NV1`, `FB1`, `FB3`, `FB4`, `FB6` |
| **K04 · Mobile Quiz** | Small-screen readability & navigation | **T4 (Quiz):** Complete 10 questions (8 MCQ + 2 essay), jump via Question Number drawer, review, submit, & confirm completion. | `CO1`, `CL1`, `CL3`, `NV2`, `FB4` |

---

## 5. Design System & Prototype Architecture

### A. Figma File Structure (3 Pages)
1. **Page 1 — `01 · User Flow & IA`:** End-to-end flows (`S01` → `S02–S06` → `S07–S15`) separating `T1`–`T4`, *Cari Kelas*, *Cari Materi*, and *Account/Settings*.
2. **Page 2 — `02 · Design System` (Light Variables & Components):**
   - **Color Variables (`Light`):** `bg/canvas` `#F8FAFC`, `bg/surface` `#FFFFFF`, `bg/surface-subtle` `#F1F5F9`, `text/primary` `#0F172A`, `text/secondary` `#475569`, `border/subtle` `#E2E8F0`, `brand/spada-blue` `#0B63CE`, `brand/spada-soft` `#EFF6FF`, `status/success` `#15803D` (`#DCFCE7`), `status/warning` `#92400E` (`#FEF3C7`), `status/danger` `#B91C1C` (`#FEE2E2`).
   - **Typography:** Plus Jakarta Sans — `H1 24px`, `H2 18px`, `H3 15.5px`, `Body 14px` (line-height 1.5), `Caption/Badge 12px`.
   - **Spacing & Radius:** 4/8px grid, card radius `14–16px`, button/input radius `12px`, pill `999px`, minimum touch target `44×44px`.
   - **Component Library:** Top Header, Contextual Header, 4-Tab Bottom Nav, Course Card, Status Pill, Collapsible Meeting Accordion, Material Row (PPT/PDF/Video), Upload Picker + Error/Progress/Receipt Cards, Quiz Option Card, Question Number Bottom Sheet, Essay Input Card, Empty State.
3. **Page 3 — `03 · Hi-Fi Screens (390×844)`:** Screens `S01`–`S15` + supporting interactive states (25 frames total) organized by flow rows, ready for PNG export.

### B. Interactive HTML Prototype (`prototype/`)
- `index.html` — mobile-first shell (`max-width: 430px; min-height: 100dvh`).
- `styles/tokens.css` — 1:1 CSS Variables (`:root`) mapped from Figma Page 2 Design System.
- `styles/app.css` — responsive component & layout styles.
- `js/data.js` — locked dataset (courses, local learning materials, assignments, 10-question quiz).
- `js/state.js` — client-side `localStorage` persistence + reset helper.
- `js/app.js` — client-side router & interactive T1–T4 flows; *"Panduan Uji T1–T4"* is accessed from Account/Settings.

---

## 6. Visual Benchmark Inspection Reference (Phase 0)

- **Ruangguru Mobile UI Benchmarks (`docs/benchmarks/SS Ruang Guru Mobile/`):**
  - `RG-01`–`RG-07`: Clean profile menus, scannable session/status cards, bottom navigation, search with content-type filter chips, empty states, and progress summaries *(excluding promotional banners like `RG-08`)*.
- **SPADA UNS Mobile As-Is Audit (`docs/benchmarks/SS Spada/`):**
  - `SP-11`–`SP-31`: Signature SPADA blue accent, course header/category patterns, retained `Submitted for grading` receipt clarity, and key pain points resolved in V1 (simplified file upload, cleaner quiz navigation, and separated *Kelas Saya* vs *Cari Kelas* catalog).


## 7. Interaction Reliability Contract (29 November 2026)

This revision implements the local audit fixes; it does not add a backend or change the research questionnaire's 33 scored items.

- **PDF/PPT (`S08`):** Keep the PDF scrolling reader and PPT slide reader. PDF pages retain their own aspect ratios and cannot shrink to fit the viewport. Render nearby PDF pages and release distant canvas buffers. The current page follows visible content and survives close/reopen and viewport changes. Cancel obsolete page renders before reusing a canvas; ignore stale asynchronous results after navigation.
- **Fullscreen:** The viewer wrapper requests native fullscreen from a user action. A viewport-sized native dialog remains usable when the request is unavailable or rejected. Orientation locking is best effort. Closing or Esc releases rendering work and exits owned native fullscreen; it must not exit another element's fullscreen.
- **Downloads:** Only `downloadUrl` assets are offered as downloads. The two text-only introductory PDF summaries state that the file is unavailable; they do not display a fake download toast.
- **Assignment recovery (`S10`):** File picking and extension/20 MB checks are real; transfer and receipts are client-side simulations. Leaving during progress cancels the simulated upload and restores the selected filename/size to the ready state with retry guidance. Selection is retained only in the current tab session and may be replaced when opening a different assignment; reload requires picking the file again.
- **Quiz (`S11–S14`):** Ten questions (8 MCQ, 2 essay), twenty minutes. Save an absolute `endsAt` timestamp. Time continues across navigation, reload, background tabs and device sleep. Reconcile on return/resume and submit when the deadline has passed. Expiry while on an unrelated screen or logged out records completion without changing that screen or interrupting another upload. A legacy active attempt without `endsAt` migrates once using its saved remaining time. This local timer is for a prototype, not a secure exam timer.
- **Dialogs:** Sheets and confirmations use a persistent native `dialog.showModal()` container. Background content is inert; initial focus uses the first field or safe action; Esc closes and the browser returns focus to the invoking control when it still exists. Replacing sheet content moves focus to a valid control inside it.
- **Persistence and timestamps:** Load only recognized course/material IDs, valid receipts, expected booleans and bounded quiz values/answers. Recover invalid fields to safe defaults. Receipt timestamps always use `Asia/Jakarta`, even on a device configured for another timezone. Storage remains device-local and may be unavailable or cleared by the browser.
- **Evaluation telemetry:** T1 records opening the target slides. T2 records the target video's first `playing` event, not merely entering its page. These markers help a facilitator and do not replace observing task completion.
- **Prototype boundary:** SSO, enrollment, uploads and reminder preferences remain demonstrations. No real authentication, file transmission or scheduled notification is provided.

### Regression verification

Run `node --test tests/prototype.test.cjs` and syntax-check `prototype/js/app.js`, `state.js` and `data.js` with `node --check`. Follow `tests/README.md` for browser checks, including PDF/PPT fullscreen, rapid navigation, dialog focus, upload retry and mobile viewport behavior. Static screenshots in `design/previews/` are historical exports, not proof of this revision's behavior.
