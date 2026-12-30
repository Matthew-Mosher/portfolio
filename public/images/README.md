# Photo Plate & Media Guide

Drop real photos, PCB renders, GDSII plots, oscilloscope captures, or trail photography directly into `public/images/` (e.g., `.jpg`, `.png`, or `.webp`), then update the matching `src` field in `src/data/portfolio.ts`.

All current plates live in `public/images/placeholders/` as archival SVG blueprints so the site deploys cleanly on Vercel right away.

## Recommended Image Specs

| Plate ID | Current Placeholder | Suggested Replacement | Aspect Ratio | Suggested Size |
| :--- | :--- | :--- | :--- | :--- |
| `FIG. 00` | `placeholders/portrait.svg` | Clean outdoor or lab headshot | `4:5` | `800×1000 px` |
| `FIG. 01` | `placeholders/prj-01-poseidon2.svg` | Poseidon2 GDSII layout / datapath diagram | `16:10` | `1280×800 px` |
| `FIG. 02` | `placeholders/prj-02-cordic.svg` | CORDIC architecture / vector rotation diagram | `16:10` | `1280×800 px` |
| `FIG. 03` | `placeholders/prj-03-slugmarine.svg` | Slugmarine ROV hardware / pool test photo | `16:10` | `1280×800 px` |
| `FIG. 04` | `placeholders/prj-04-ground-bounce.svg` | Ground bounce PCB photo / oscilloscope trace | `16:10` | `1280×800 px` |
| `FIG. 05` | `placeholders/prj-05-mlop.svg` | MLOP IPC & miss coverage chart | `16:10` | `1280×800 px` |
| `FIG. 06` | `placeholders/prj-06-ddr3.svg` | Altium 6-layer FPGA–DDR3 routing capture | `16:10` | `1280×800 px` |
| `NOTE 01` | `placeholders/interest-backpacking.svg` | Backpacking / trail photo | `4:3` | `960×720 px` |
| `NOTE 02` | `placeholders/interest-machining.svg` | CNC mill, lathe, or bench prototyping photo | `4:3` | `960×720 px` |
| `NOTE 03` | `placeholders/interest-tbp.svg` | Tau Beta Pi / campus engineering photo | `4:3` | `960×720 px` |
| `NOTE 04` | `placeholders/interest-field-note.svg` | Personal hobby / field photo | `4:3` | `960×720 px` |

## Adding Extra Gallery Photos to a Project
Each project entry in `src/data/portfolio.ts` has a `gallery` array. Add additional `{ figure, src, alt, caption, isPlaceholder }` objects to show multiple photos inside the specimen detail modal (e.g., schematic + fabricated PCB + oscilloscope capture).
