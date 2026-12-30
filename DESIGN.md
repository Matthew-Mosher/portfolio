# DESIGN.md — Computer Engineering Portfolio (Field Station / Botanical Lab Aesthetic)

## 1. Core Concept & Visual Direction
- **Theme:** *Hardware in the Wild* — a high-contrast blend of **computer engineering precision** (circuit traces, schematics, terminal indices, tabular telemetry) and **natural history field guides** (warm parchment surfaces, deep forest ink, herbarium specimen framing, organic grain).
- **Host / Target Stack:** Deployed on **Vercel** (Next.js App Router or Astro recommended; static-first with zero heavy runtime overhead).
- **Source of Truth for Content:**
  - Read `CVAgenticContext.txt`, `resume.pdf`, and any `.tex` resume/CV files in the repository root **before** replacing filler content.
  - While prototyping layout and typography, use realistic computer engineering placeholder copy (clearly marked with `TODO: replace from CVAgenticContext.txt` comments in code).

## 2. Explicit Anti-Patterns (Strictly Forbidden)
Do **not** use any of the following "generic AI portfolio" defaults:
- Purple/indigo/blue hero gradients, glowing dark-mode neon cards, or "Matrix" green terminal aesthetics.
- Glassmorphism pills, frosted navbars, or floating rounded drop-shadow cards.
- Generic 3-column icon-feature grids or stock SaaS hero layouts ("Hi, I'm X, I build scalable solutions").
- Default `Inter`-only typography with flat hierarchy.
- Decorative leaf/tree SVGs slapped randomly in corners; nature should show up through **color, texture, layout rhythm, and typography**.

## 3. Color Palette & Surface System
Use a light-first "Archival Field Paper" theme with high WCAG AA/AAA contrast (optional warm dusk/night-forest dark mode later):
- **Primary Canvas (Linen / Field Paper):** `#F4F1EA` (soft warm off-white, subtle 2–3% SVG noise grain optional).
- **Secondary Surface (Pressed Moss Tint):** `#E9E6DC` (for section bands, ledger tables, callout strips).
- **Primary Ink (Deep Pine Charcoal):** `#1B241E` (headings, body text, strong borders).
- **Secondary Ink (Bark / Slate Olive):** `#4A564D` (metadata, timestamps, captions).
- **Primary Accent (Forest Canopy):** `#2E4A36` (active links, primary buttons, index markers).
- **Secondary Accent (Terracotta / Copper Trace):** `#B35C3E` (like oxidized copper PCB traces—used sparingly for hover states, hardware tags, and active indicators).
- **Hairline Rules (Dry Reed):** `#CBC6B8` (`1px solid` structural dividers instead of shadows).

## 4. Typography Pairing
Load via `next/font` or Google Fonts:
- **Display / Headings (Editorial Serif):** `Fraunces` or `Newsreader` (tight tracking `-0.02em`, variable optical sizing—feels like a classic naturalist journal).
- **Body Prose (Clean Humanist Sans):** `Plus Jakarta Sans` or `DM Sans` (comfortable `1.65` line-height, max `65ch` measure).
- **Engineering Data / Specs / Indices (Monospace):** `JetBrains Mono` or `IBM Plex Mono` (used for dates, PCB/Verilog/C++ tags, figure numbers like `FIG. 01`, coordinates, and table values).

## 5. Layout & Signature Structural Elements
- **Hairline Grid Structure:** Exposed `1px` vertical and horizontal dividers separating sections like a technical blueprint layered over a field notebook.
- **Persistent Specimen / Index Rail:** Desktop uses a subtle sticky top or left index bar with mono section numbering (`01. HOME`, `02. PROJECTS`, etc.).
- **Zero Card Soup:** Present items as **indexed ledger rows**, **split editorial plates**, or **timeline entries** rather than identical rounded boxes.
- **Signature Micro-Interactions (GPU-only, 150–250ms, respect `prefers-reduced-motion`):**
  - Project rows expand or reveal a framed preview plate on hover with a subtle copper (`#B35C3E`) hairline underline.
  - Smooth scroll-linked reading progress ruler styled like a topographic elevation tick bar.

## 6. Section Blueprint (7 Required Sections)

### 01. Home (Hero & Live Index)
- Asymmetric 2-column split:
  - **Left:** Large serif headline with name + concise Computer Engineering focus (e.g., *Embedded Systems, Silicon & Software*), short 2-sentence bio, and two quiet actions (`View Resume` / `Selected Work`).
  - **Right:** A minimalist "Field Log" summary block in monospace showing location, current status, focus areas, and quick links (GitHub, LinkedIn, Email).
- Keep above-the-fold calm, breathable, and immediately readable.

### 02. Resume
- Clean interactive summary matching the structure of `resume.pdf` and `.tex` source files.
- Include a crisp **Download PDF** button (linking to `/resume.pdf` in `public/`) and an optional **View TeX Source** or copy-link utility.
- Render key skills grouped by engineering domain (Hardware/HDL, Embedded/Firmware, Software/Systems, Lab Tools) as clean hairline-separated rows—not colored pill clouds.

### 03. Projects ("Selected Specimens")
- Styled as an indexed archive (`PRJ-01`, `PRJ-02`, ...), filterable by tag (e.g., `All`, `Hardware`, `Embedded`, `Systems`, `Web`).
- Each entry displays title, year, stack tags (mono), 1-line technical summary, and opens a detailed view or modal/route showing: **Problem → Constraints/Architecture → Implementation → Outcome/Metrics**.
- Include placeholders for schematic diagrams, PCB renders, or photos framed with archival captions (`FIG. 01 — ...`).

### 04. Experience ("Field Work & Roles")
- Vertical ledger timeline anchored by a `1px` hairline stem with small copper/pine node markers.
- Each entry lists: Role, Organization, Date Range (mono, right-aligned on desktop), Location, and 2–4 impact-driven bullet points.

### 05. Education
- Compact editorial block showing Degree, University, Graduation Date, Relevant Coursework (formatted as a clean comma/pipe-separated mono index), and Honors/Labs/Research groups.

### 06. Interests ("Off the Bench")
- Gives the site real personality and ties directly into the nature contrast.
- Present as a simple 2-column editorial list or mini "Field Notes" cards (e.g., hiking trails, photography, hardware tinkering, outdoors, reading) with short 1–2 line notes and optional photo plates.

### 07. Contact
- Direct, uncluttered footer-style section with `mailto:` link, copy-to-clipboard email button with subtle confirmation state, GitHub/LinkedIn links, and a lightweight contact form (only if wired to a free Vercel-friendly handler like Formspree/Resend, otherwise keep direct links clean).

## 7. Responsive & Quality Bar
- **Breakpoints:** Verify cleanly at `390px` (mobile), `768px` (tablet), and `1440px` (desktop). Zero horizontal overflow.
- **Accessibility:** Semantic HTML (`<header>`, `<main>`, `<section>`, `<nav>`), visible focus rings using `#B35C3E`, descriptive `alt` text, and `>= 4.5:1` text contrast.
- **Performance (Vercel):** Optimized static images, minimal client-side JS, fast first paint.