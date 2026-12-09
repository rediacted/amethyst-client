# AMETHYST Client

Purple-themed Eaglercraft 26.2 client project.

## Current status

This first commit provides a browser-based **interface prototype**: a searchable module menu, category filters, module toggles, keybind editor, and a preview HUD. It is not yet connected to the Eaglercraft game runtime, so the preview values do not read real in-game FPS, coordinates, inventory, or player state.

## Project direction

- Keep the client name and branding **AMETHYST**.
- Target Eaglercraft 26.2.
- Build game integration as a Fabric client mod for the user's Eaglercraft 26.2 mod-loader workflow.
- Keep the original compiled Eaglercraft HTML out of ordinary Git commits (the existing file is larger than GitHub's 100 MB single-file limit).
- Do not claim that a UI toggle works in-game until it is connected to and tested against the game runtime.

## Run the preview

Open `index.html` in a browser, or enable GitHub Pages for the repository using **Settings → Pages → Deploy from a branch → main → / (root)**.

## Planned integration

The next engineering step is to add the client-side Fabric mod source and connect supported HUD / quality-of-life modules to the Eaglercraft 26.2 build pipeline. Modules that automate combat actions will require a separate implementation and testing pass; this browser preview does not implement them.

## License

Project UI code: MIT. This does not license Minecraft, Eaglercraft, or third-party mods.
