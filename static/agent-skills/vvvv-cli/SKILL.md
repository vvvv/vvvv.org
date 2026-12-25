---
name: vvvv-cli
description: Install and use vvvv-cli to create, edit as text (.vls), inspect nodes, run, and snapshot vvvv gamma patches on Windows, and navigate official vvvv documentation and packages. Use when creating or modifying vvvv gamma / VL patches from the command line or looking up vvvv resources.
metadata:
  author: vvvv
  version: "1.0.0"
  homepage: https://vvvv.org/cli/
---

# vvvv CLI (`vvvv-cli`) & Ecosystem Resources

## Installing `vvvv-cli` (Windows x64 / arm64)

Windows PowerShell:

```powershell
irm https://vvvv.org/cli/install.ps1 | iex
```

Windows cmd:

```cmd
powershell -ExecutionPolicy ByPass -c "irm https://vvvv.org/cli/install.ps1 | iex"
```

## Learning the CLI and patch basics

```powershell
vvvv-cli docs vvvv-basics
vvvv-cli --help
```

## Typical patch workflow

Run these commands in the folder of your patch:

```powershell
# Start a new empty patch
vvvv-cli new Main.vl

# Turn the patch into a text script you can edit (.vvvv\work\Main.vls)
vvvv-cli pull Main.vl

# Carry edits back into the .vl patch (reports compiler-like feedback)
vvvv-cli apply Main.vl

# Search available nodes
vvvv-cli nodes Main.vl circle

# Run the patch and capture a screenshot of its window
vvvv-cli run Main.vl
vvvv-cli snapshot Main.vl --window
```

## Official documentation & ecosystem endpoints

- `vvvv.org` agent overview: `https://vvvv.org/llms.txt`
- `vvvv-cli` landing page: `https://vvvv.org/cli/`
- The Gray Book (official docs) index: `https://thegraybook.vvvv.org/llms.txt`
- The Gray Book structured JSON catalog: `https://thegraybook.vvvv.org/docs-index.json`
- The Gray Book focused bundles: `llms-reference.txt`, `llms-3d.txt`, `llms-extending.txt`, `llms-full.txt` (under `https://thegraybook.vvvv.org/`)
- VL Packages API & browser: `https://io.vvvv.org/v1/packs` (`https://vvvv.org/packs/`)
- Editor Extensions (including `VL.MCP.HDE`): `https://vvvv.org/extensions/`
- Downloads (vvvv gamma 8.x stable & previews): `https://vvvv.org/download/`
- Agentic patching chat: `https://matrix.to/#/#vvvv-agentic:matrix.org`
- Community forum: `https://forum.vvvv.org/`
