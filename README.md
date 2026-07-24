# DocForge
A privacy-first offline document processing toolkit for converting, transforming, and automating documents across multiple formats.

Tauri (Rust) + React + TypeScript + Tailwind CSS.

## Status

This is a fresh scaffold, built from the `README_DocForge.md` brief and the
"DocPrecise" Stitch UI mockups (`precision_document_logic/DESIGN.md` + the
per-screen `code.html`/`screen.png` files).

Done so far:
- Full Tauri v2 + Vite + React + TS project structure.
- Tailwind theme (`tailwind.config.js`) mapped 1:1 from the mockups'
  `DESIGN.md` design tokens (colors, type scale, spacing, radii).
- Shared app shell (`src/layout/AppShell.tsx`): top nav, trust badges, footer.
- Reusable components: `DropZone`, `StatusChip`, `ToolCard`.
- **Home** screen fully built out (`src/pages/Home.tsx`), matching
  `docprecise_home_refreshed`.
- Placeholder routes for every other planned screen (Batch Processing,
  Merge PDF, Metadata Inspector, Folder Watcher, Workflow Builder, Plugin
  Center) so navigation is already wired end-to-end.
- Rust commands scaffolded in `src-tauri/src/commands.rs`:
  `pdf_to_markdown`, `docx_to_markdown`, `inspect_metadata`, `merge_pdfs`
  (using `pdf-extract`, `docx-rs`, and `lopdf`). These are working starting
  points, not hardened implementations — treat them as the first pass.

Not done yet: OCR command (roadmap says "planned"), the folder-watcher
background process (the `notify` crate is already in `Cargo.toml`), and the
remaining screens' UI.

## Prerequisites (install these locally — not needed to read/edit the code)

This was scaffolded in a sandboxed container without a display and without
`libwebkit2gtk` available, so the Tauri binary itself has **not** been
compiled or run here — only the frontend (`npm run build`) has been
verified. To actually run the app you'll need, on your own machine:

1. **Rust** via [rustup](https://rustup.rs) — Tauri 2 needs a recent
   stable toolchain (1.77+); the Ubuntu `apt` package (1.75) is too old.
2. **Node.js** 18+ and npm.
3. **Tauri's OS-level prerequisites** — see the
   [official prerequisites guide](https://v2.tauri.app/start/prerequisites/)
   for your platform (on Linux: `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`,
   `librsvg2-dev`, `build-essential`, etc.).

## Getting started

```bash
npm install
npm run tauri dev     # launches the desktop app with hot reload
```

Frontend-only preview (no Rust/Tauri needed, useful for fast UI iteration):

```bash
npm run dev            # http://localhost:1420
```

Production build:

```bash
npm run tauri build
```

## Project layout

```
src/                  React frontend
  layout/AppShell.tsx shared nav/footer shell
  components/         DropZone, StatusChip, ToolCard, ...
  pages/               one file per screen
src-tauri/            Rust backend
  src/commands.rs     document-processing commands exposed to the frontend
  src/lib.rs          plugin + command registration
  tauri.conf.json      window, bundle, dev-server config
```

## Next steps

See the design task list in chat, or ask to build out the next screen
(Batch Processing is the natural next one — it reuses `DropZone` and adds
the file-queue + settings panel from `docprecise_batch_processing`).
