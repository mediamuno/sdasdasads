<p align="center">
  <img src="assets/app-icon/muno-videoeditor.png" width="112" alt="Muno VideoEditor logo" />
</p>

<h1 align="center">Muno VideoEditor</h1>

<p align="center"><b>Native video editing for Windows, built with Rust.</b></p>

> **0.1 Experimental** — a community derivative of [FilmCraft 0.21.0](https://github.com/storytold/filmcraft). This project is independent and is **not** an official FilmCraft release. The engine and existing editor features come from FilmCraft, and the current Muno work focuses on branding and visual direction.

## Windows executable

Open [GitHub Actions](https://github.com/mediamuno/sdasdasads/actions/workflows/muno-windows.yml), select a completed successful **Muno VideoEditor - Windows x64** build, and download its `MunoVideoEditor-0.1-Windows-x64` artifact. Unzip and launch `MunoVideoEditor.exe`.

The workflow builds the actual Rust application for Windows x64. **Builds are not guaranteed to succeed** until verified by the workflow. Fork owners may need to enable GitHub Actions under the Actions tab.

## Muno 0.1 changes

- Independent Windows executable name and native window identity.
- Original Muno logo used for the window and Windows icon.
- Dark graphite UI with violet accent, redesigned timeline colors and selection treatments.
- Separate settings and autosave directory under `%APPDATA%/MunoVideoEditor` on Windows.
- FilmCraft's original update channel disabled, to avoid installing an unrelated upstream version.

Editing, playback, compositing, export and most workflow code are still based on FilmCraft. The initial interface is not yet a complete custom redesign.

## Build from source on Windows

Requires Rust 1.95, MSVC build tools, Python 3 and Pillow. From the repository root:

```powershell
python -m pip install pillow
python -c "from PIL import Image; im=Image.open('assets/app-icon/muno-videoeditor.png'); im.save('assets/app-icon/muno-videoeditor.ico', format='ICO')"
cargo build --release --locked -p filmcraft
Copy-Item target/release/filmcraft.exe MunoVideoEditor.exe
```

The artifact workflow runs these steps automatically. The internal Cargo package is still named `filmcraft` for compatibility with the original workspace; the distributable exe is renamed.

## Credits and licensing

Muno VideoEditor derives from [FilmCraft](https://github.com/storytold/filmcraft), copyright its respective contributors, licensed under **MIT OR Apache-2.0**. See [LICENSE-MIT](LICENSE-MIT), [LICENSE-APACHE](LICENSE-APACHE), and [NOTICE](NOTICE). Retain notices and third-party licensing when distributing modified builds.

The brand and Muno icon were added specifically for this derivative and do not imply affiliation with the upstream developers.
