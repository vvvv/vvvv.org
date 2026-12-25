---
name: vvvv-packs
description: Discover, search, and choose official and community VL packages (packs) and HDE editor extensions for vvvv gamma using the canonical JSON API at https://io.vvvv.org/v1/packs and NuGet. Use when looking for a library, hardware driver, protocol, shader toolkit, UI framework, or editor extension for vvvv gamma.
metadata:
  author: vvvv
  version: "1.0.0"
  homepage: https://vvvv.org/packs/
---

# vvvv Packs & Editor Extensions (`vvvv.org/packs`)

## Canonical machine-readable API

Query the JSON API instead of scraping the interactive HTML browser:

- VL Packages API: `https://io.vvvv.org/v1/packs`
  - Returns JSON with `packs[]`, `categories[]`, and `updatedAt`.
  - Each pack includes `id`, `version`, `title`, `summary`, `description`, `projectUrl` (source repository URL), `tags`, `authors`, `owners`, `totalDownloads`, and `vvvv` (`categories`, `links`, `firstPublished`, `lastPublished`).
  - Human-browsable pages: `https://vvvv.org/packs/` (VL packages) and `https://vvvv.org/extensions/` (HDE editor extensions such as `VL.MCP.HDE`, `VL.Snippets.HDE`, `VL.TUIO.HDE`, `VL.SpoutMonitor.HDE`).

## Key pack categories

- 3D Graphics & GPU: `VL.Stride`, `VL.Fuse` (GPU shaders, particles, compute, SDFs), `VL.Nvidia.PathTracing`
- 2D Graphics & UI: `VL.Skia`, `VL.ImGui.Skia`, `VL.ImGui.Stride`, `VL.Avalonia`, `VL.Qt`, `VL.Rive`
- Devices & Hardware: Depth Cameras (`VL.Devices.ZED`, `VL.Devices.Orbbec`), LiDARs, Motion Capture, DMX/ArtNet Lighting, Lasers, Cameras, Capture Cards, Robots (`VL.Bunraku`, `VL.PRC`)
- IO & Networking: `VL.IO.OSC`, `VL.IO.OSCQuery`, `VL.IO.MQTT`, `VL.IO.TUIO`, `VL.IO.Midi`, `VL.IO.Redis`, `VL.IO.WebServer`
- Audio, Video, CV & ML: `VL.Audio`, `VL.Video`, `VL.FFmpeg`, `VL.MediaPipe`, OpenCV
- Animation & Projection Mapping: `VL.Kairos`, `VL.Interpole`, `VL.ProjectionMapping`

## Plain .NET NuGets & documentation

- VL packs are distributed via NuGet (`https://www.nuget.org/`). In addition to `VL.*` packs, vvvv gamma can directly reference almost any standard `.NET` NuGet package.
- Avoid packages categorized under `Deprecated` in `vvvv.categories` when recommending packs.
- Managing and installing packs in vvvv gamma 8.x (Packman): see `https://thegraybook.vvvv.org/llms.txt` and `https://thegraybook.vvvv.org/docs-index.json`.
- Publishing and categorizing your own pack: `https://thegraybook.vvvv.org/reference/extending/publishing.md`
- Creating editor extensions: `https://thegraybook.vvvv.org/reference/extending/editor-extensions.md`
