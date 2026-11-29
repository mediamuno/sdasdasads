# Muno UI Rewrite — architecture and compatibility contract

## Goal

Replace the inherited FilmCraft presentation with a cohesive Muno interface inspired by the spatial organization and visual restraint of DaVinci Resolve, while retaining the editing engine and every working editing capability inherited from FilmCraft.

This is a UI rewrite, **not** an engine rewrite. Do not replace the Rust media, timeline, project, render, effects, audio, color, graphics or export systems just to change their presentation.

## Architecture boundary

### Keep stable: editing engine and project behavior
- `crates/engine` command registry and `Session::execute` contract.
- `filmcraft_project` project/sequence/clip data model and serialization.
- Media import, decode, playback, proxies, cache and media relinking.
- Timeline edit operations, trim/ripple/roll/slip/slide, snapping, markers, undo/redo.
- Effects, transitions, parameters, keyframes, masks and interpolation.
- Color processing, scopes, LUTs and color management.
- Audio processing, mixer, meters and automation.
- Graphics, titles, captions, text, fonts and templates.
- Render/export jobs, codecs, presets, queues and cancellation.
- Autosave, recovery and project compatibility.

The engine command IDs are the public internal contract between controls and editing behavior. Existing UI actions must continue dispatching the same IDs with the same parameters. Do not rename, remove, stub, or silently disable commands during the visual rewrite.

### Rewrite: Muno presentation layer
The main work belongs in `crates/ui-egui`:
- app shell, header, navigation and workspace chrome;
- panel frames, tabs, dividers, docking and floating-window appearance;
- typography, spacing, icons, colors, hover/focus/disabled states;
- timeline visual presentation and tool chrome;
- monitor chrome and transport controls;
- project/media browser presentation;
- inspector and effect-stack presentation;
- workspace presets and layout persistence UX.

Existing panel modules in `crates/ui-egui/src/panels` are valuable working implementations. Keep them and their behavior initially; adapt their visual components and shared widgets to the new Muno design system. Rebuild a panel's internals only when required, and preserve its command dispatch and state.

## Muno visual direction

- Dark graphite base, layered charcoal panels, subtle separators.
- Restrained violet accent for selection, focus and key actions.
- Compact, professional density; avoid large decorative cards and excess empty space.
- DaVinci-inspired spatial hierarchy: media pool left, viewer center, inspector right, timeline across bottom.
- Clear separation between source/program viewers and inspector controls.
- Consistent icon family, typography, tooltips, keyboard focus and disabled states.
- No copying of DaVinci assets or proprietary UI artwork; create Muno's own identity.

## Workspaces and persistence

- Keep docking, resizing, tab groups, floating windows and panel visibility.
- Provide built-in Edit, Color, Audio, Effects and Export workspaces.
- Provide user-created named workspaces.
- Save the active layout and restore it on next launch.
- Persist layouts independently of project files in the Muno app-data directory.
- Provide Reset Workspace and Restore Default Workspaces actions.
- Do not overwrite a user's saved custom layouts during upgrades or default-layout changes.

## Non-negotiable acceptance tests

Every phase must verify that:
1. Existing project files open and save without schema/data loss.
2. Importing common video/audio/image formats still works.
3. Viewer playback, scrubbing and transport still work.
4. Timeline selection, move, cut, trim, ripple, roll, slip, slide and snapping still work.
5. Undo/redo and keyboard shortcuts still work.
6. Effects, transitions, parameters, keyframes, masks and animation still work.
7. Color tools, scopes and LUT workflows still work.
8. Audio mixer, meters, automation and audio effects still work.
9. Titles, graphics, captions and text editing still work.
10. Export presets, codecs, queue, progress, cancellation and resulting media still work.
11. Docking, floating, resizing, saved workspaces and layout restore work.
12. A clean launch with no recent project opens an empty Muno project state, never the upstream demo project.

A passing compile is not proof of functional parity. Record each test as pass/fail/not yet tested and retain screenshots or logs for failures.

## Delivery strategy

### Phase A — shell and design system
- Establish Muno design tokens, typography, iconography, spacing and panel primitives.
- Replace inherited window chrome, header, menu styling, tab strips and dock dividers.
- Preserve all panel bodies and command wiring.
- Validate docking, focus, shortcuts and workspace persistence.

### Phase B — core editing surfaces
- Restyle media pool, source/program viewers, inspector, timeline, track headers, clip surfaces and transport.
- Keep every existing timeline gesture and editing command.
- Add interaction regression tests around selection, drag/drop, trim and playback.

### Phase C — specialist workspaces
- Restyle Color, Audio, Effects, Graphics/Captions and Export.
- Reuse existing processors and controls; do not reimplement DSP, compositing or rendering in the UI.
- Verify specialist workflows end-to-end.

### Phase D — release hardening
- Windows x64 smoke tests and clean-machine launch.
- Project save/reopen and autosave/recovery tests.
- Import/edit/export round-trip tests.
- Performance and high-DPI/resizing checks.
- Publish known limitations; do not claim full Premiere parity until acceptance tests pass.

## Current repository structure

- UI shell and panels: `crates/ui-egui/src`
- Panel bodies: `crates/ui-egui/src/panels`
- Dock/workspace model: `crates/ui-egui/src/dock.rs`, `dock_ui.rs`
- Command registry and editing behavior: `crates/engine/src/commands.rs`
- Project model: `crates/project` and related crates

The current implementation already contains extensive panel and engine functionality. The rewrite should progressively replace the visual system while preserving those working paths, rather than throwing them away and rebuilding the editor's capabilities.
