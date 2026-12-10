# HighSix Client — Eaglercraft 26.2

HighSix is an original client layer written for the Eaglercraft 26.2 game workspace.

## What is original here

- HighSix title-screen entry and in-game ClickGUI.
- Right Shift opens the ClickGUI while in a world.
- C zoom while the Zoom setting is enabled.
- FPS, coordinates and keystrokes HUD widgets.
- Toggle Sprint setting.
- Dark red / black colors, layout, labels and branding.

No third-party client, modpack, Lua script, or other client's menu is copied into this project. The only external foundation is the Eaglercraft 26.2 game workspace used to compile the actual browser game: https://github.com/kingjoeishere/Eaglercraft-26.2-Workspace

The workspace is pinned in the build workflow so that a build does not silently change when its upstream branch moves.

## Build

The GitHub Actions workflow fetches the pinned Eaglercraft 26.2 workspace, runs `patch.py` to add HighSix's original Java files and hooks, then compiles a standalone HTML game with TeaVM.

- GitHub Actions workflow: `.github/workflows/highsix-client.yml`
- Output: `highsix-client-26.2.html`
- A multi-file browser build is also staged for GitHub Pages.

The build runs on GitHub Actions, so no Linux setup, extensions, Lua, or local Java installation are required on the Chromebook.

## Current feature scope

The first implementation includes working FPS / coordinate / keystroke HUD toggles, sprint assist, and hold-C zoom. The ClickGUI is opened using Right Shift. Each feature is implemented in the game source; it is not a web-page-only toggle.

This is an early build. It must pass the GitHub Actions compile and browser playtest before it should be called fully tested.
