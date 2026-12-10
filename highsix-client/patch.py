#!/usr/bin/env python3
"""Apply the original HighSix client layer to a clean Eaglercraft 26.2 workspace."""

from pathlib import Path
import sys

if len(sys.argv) != 2:
    raise SystemExit("usage: python3 patch.py <eaglercraft-workspace>")

workspace = Path(sys.argv[1]).resolve()
project = Path(__file__).resolve().parent
game = workspace / "game/src/main/java"
if not (game / "net/minecraft/client/Minecraft.java").is_file():
    raise SystemExit(f"Not an Eaglercraft 26.2 workspace: {workspace}")


def insert_once(path: Path, marker: str, addition: str, label: str) -> None:
    source = path.read_text(encoding="utf-8")
    if addition.strip() in source:
        print(f"HighSix: {label} already installed")
        return
    if marker not in source:
        raise SystemExit(f"HighSix: cannot find {label} insertion point in {path}")
    path.write_text(source.replace(marker, addition + marker, 1), encoding="utf-8")
    print(f"HighSix: installed {label}")


title = game / "net/minecraft/client/gui/screens/TitleScreen.java"
insert_once(
    title,
    "      // Keep the title screen cold.",
    """      this.addRenderableWidget(
         Button.builder(Component.literal("HIGHSIX CLIENT"), button ->
            this.minecraft.gui.setScreen(new highsix.HighSixScreen(this))
         ).bounds(this.width / 2 - 100, this.height - 38, 200, 20).build()
      );
""",
    "title-screen entry",
)

minecraft = game / "net/minecraft/client/Minecraft.java"
insert_once(
    minecraft,
    "      this.gui.handleKeybinds();",
    "      highsix.HighSixClient.tick(this);\\n",
    "client key/tick hook",
)

gui = game / "net/minecraft/client/gui/Gui.java"
insert_once(
    gui,
    "      net.lax1dude.eaglercraft.v1_8.touch_gui.TouchControls26.extractRenderState(this.minecraft, graphics);",
    "      highsix.HighSixClient.renderHud(this.minecraft, graphics);\\n",
    "HUD render hook",
)

package_dir = game / "highsix"
package_dir.mkdir(parents=True, exist_ok=True)
for filename in ("HighSixClient.java", "HighSixScreen.java"):
    source_file = project / "src" / filename
    if not source_file.is_file():
        raise SystemExit(f"Missing HighSix source file: {source_file}")
    (package_dir / filename).write_text(source_file.read_text(encoding="utf-8"), encoding="utf-8")
    print(f"HighSix: installed original {filename}")
