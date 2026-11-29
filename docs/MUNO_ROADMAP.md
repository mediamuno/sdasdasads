# Muno VideoEditor — product roadmap

Muno is an independent desktop video editor derived from FilmCraft. The goal is a polished, Premiere-familiar editing workflow with Muno's own visual identity.

## Non-negotiable compatibility rule

Do not remove, stub, hide permanently, or replace a working FilmCraft action merely to simplify the redesign. Keep existing command IDs, engine commands, undo/redo semantics, project serialization, shortcuts, media handling, playback, effects, audio, color, captions, graphics and export paths unless a documented bug fix requires a change.

When changing a panel, preserve its existing actions and add regression coverage for the affected interaction.

## Existing functionality inventory to preserve

The current upstream UI already contains:
- 29 dockable panel kinds in `crates/ui-egui/src/dock.rs`.
- 11 built-in workspaces: Editing, Assembly, Color, Effects, Audio, Captions and Graphics, Vertical, Script, Learning, Review and All Panels.
- Resizable/dockable/floating panel layouts and user-saved workspaces.
- Import, Edit and Export modes.
- Project/media browser, Source and Program monitors, Properties, Effects and Effect Controls.
- Timeline tools, multitrack clips, sequence tabs, markers, thumbnails, audio waveforms and snapping.
- Color grading and scopes, audio mixer/meters, captions/graphics, text, metadata and project notes.

These are inherited capabilities, not a claim that Muno has independently QA-certified every feature yet. The first goal is to preserve them intact.

## Visual direction

- Native Rust/egui/wgpu desktop app; no Electron, HTML shell or external player.
- Graphite surfaces, restrained violet accent, compact typography and subtle separators.
- Premiere-familiar panel hierarchy and editing conventions, with Muno-specific branding.
- Keep dense professional controls discoverable; avoid oversized cards, excessive rounding and decorative empty space.
- Maintain keyboard access, tooltips, shortcuts, dock/resize/floating behavior and saved workspace layouts.

## Delivery phases and acceptance gates

### 0.1 — branded foundation
- [x] Muno app identity, icon and Windows executable name.
- [x] Graphite/violet theme tokens.
- [x] Separate Windows app-data/autosave directory.
- [x] Disable upstream FilmCraft self-updater for the derivative.
- [ ] Windows x64 build succeeds and the artifact launches.
- [ ] Smoke-test open/save project, import media, playback, timeline edit, undo/redo and export.

### 0.2 — workspace and panel polish
- [ ] Review every built-in workspace at common desktop resolutions.
- [ ] Verify all 29 panel kinds remain reachable from Window > Panels.
- [ ] Verify dock, split resize, tab reorder, float, maximize, close and restore.
- [ ] Improve panel headers, tab active/hover/focus states and context menus without changing commands.
- [ ] Save/reopen workspace and project regression tests.

### 0.3 — editing workflow polish
- [ ] Verify selection, razor, trim, ripple, rolling, slip/slide, snapping and keyboard shortcuts.
- [ ] Verify source/program monitors, playback resolution, timecode and transport.
- [ ] Verify thumbnails, audio waveforms, markers and sequence tabs.
- [ ] Profile timeline interaction and playback on Windows.

### 0.4 — color, audio, graphics and export
- [ ] Verify every existing effect and transition, keyframes and interpolation.
- [ ] Verify color grading, scopes, LUT and color-management workflows.
- [ ] Verify audio clip/track mixer, meters and processing.
- [ ] Verify captions, titles, graphics, fonts and text workflows.
- [ ] Verify export presets, codecs, queue, cancellation and output integrity.

### 1.0 — stable release gate
- [ ] No known data-loss bugs in project save/recovery.
- [ ] Regression suite passes on Windows x64.
- [ ] Install/portable packaging and clean-machine smoke test.
- [ ] Document supported formats, known limitations, licenses and third-party notices.

## Build status

The Windows workflow is `.github/workflows/muno-windows.yml`. A successful CI job is required before calling a build downloadable or usable. A successful compile alone is not equivalent to end-to-end editor QA.
