# HighSix Client

A dark red and black gradient interface project targeting Eaglercraft 26.2.

## Current build

The GitHub Pages site is an interactive **interface prototype** inspired by the menu screenshots supplied for this project. It includes:

- Horizontal categories: Combat, Visual, Movement, Player, Misc, HUD, Config, Cloud and ClickGUI.
- Two-column module cards with on/off switches.
- Search, per-module settings panels and local preferences.
- HighSix purple theme and crystal branding.
- Preview entries for AutoCrystal and AutoTotem.

**Important:** The module switches and settings currently change only the website preview. They do not control a running Minecraft game, read live inventory/player data or perform in-game actions.

## Run the interface

Open `index.html` in a browser, or enable GitHub Pages from **Settings → Pages → Deploy from a branch → main → / (root)**.

The public preview URL is:

`https://rediacted.github.io/amethyst-client/`

## Next engineering step

Connect compatible client-side modules to the Eaglercraft 26.2 source/build pipeline and test each module in-game. Keep the large compiled game HTML outside ordinary Git commits; GitHub blocks individual files larger than 100 MB.

## Credits and compatibility

HighSix is an independent project and is not affiliated with Mojang or Microsoft. Eaglercraft and third-party mod components retain their own licences.


## Play screen

The **Play** tab currently embeds the earlier Eaglercraft 26.2 U1 web client endpoint used during prototyping. This is an external host and may be blocked by some school networks or may change availability. The address can be changed in the Play screen. The **Open separately** link is a fallback if the host blocks embedding.

The 26.2 mod-loader repository also has a successful standalone build artifact/release, but its HTML is about 141.5 MB. It is not included in this Pages repository because it exceeds GitHub's ordinary single-file limit. Hosting that custom build inside HighSix requires a separate large-file host (for example, an R2 bucket or equivalent) and a stable URL.

HighSix's module menu is still a UI prototype and does not inject into or control the game iframe.


## HighSix HUD foundation (browser overlay)

The Play screen now includes a draggable HighSix overlay with browser-page frame-rate sampling, page-side click-rate sampling, and WASD key highlighting. HUD widgets follow their existing HUD module switches.

**Important limitation:** these are measurements from the HighSix page, not from Minecraft. The game is loaded in a cross-origin iframe, so browser security prevents this page from reading its live FPS, coordinates, inventory, ping, or keyboard/mouse events inside the game frame. The overlay labels this limitation rather than pretending those values are live game data. A genuine in-game HUD still requires a permitted game runtime integration.
