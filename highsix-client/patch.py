#!/usr/bin/env python3
"""Apply HighSix's original client layer to a clean Eaglercraft 26.2 workspace."""

from pathlib import Path
import sys

if len(sys.argv) != 2:
    raise SystemExit("usage: python3 patch.py <eaglercraft-workspace>")

workspace = Path(sys.argv[1]).resolve()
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


# The title-screen button is added to the actual Minecraft screen, not to an outer webpage.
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

# The game tick hook registers and polls HighSix's real key mappings.
minecraft = game / "net/minecraft/client/Minecraft.java"
insert_once(
    minecraft,
    "      this.gui.handleKeybinds();",
    "      highsix.HighSixClient.tick(this);\n",
    "client key/tick hook",
)

# Draw our widgets through the game's own GUI render-state pipeline.
gui = game / "net/minecraft/client/gui/Gui.java"
insert_once(
    gui,
    "      net.lax1dude.eaglercraft.v1_8.touch_gui.TouchControls26.extractRenderState(this.minecraft, graphics);",
    "      highsix.HighSixClient.renderHud(this.minecraft, graphics);\n",
    "HUD render hook",
)

# All HighSix-owned Java source lives in its own package.
package_dir = game / "highsix"
package_dir.mkdir(parents=True, exist_ok=True)

(package_dir / "HighSixClient.java").write_text(HIGH_SIX_CLIENT, encoding="utf-8")
(package_dir / "HighSixScreen.java").write_text(HIGH_SIX_SCREEN, encoding="utf-8")
print("HighSix: wrote original Java client classes")


HIGH_SIX_CLIENT = r'''// Source template copied into the Eaglercraft workspace by patch.py.
package highsix;

import net.minecraft.client.KeyMapping;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.resources.Identifier;

/** HighSix's original in-game settings, keybinds, and HUD. */
public final class HighSixClient {
    public static boolean showFps = true;
    public static boolean showCoordinates = false;
    public static boolean showKeystrokes = true;
    public static boolean sprintAssist = false;
    public static boolean zoomEnabled = false;

    private static KeyMapping menuKey;
    private static KeyMapping zoomKey;
    private static boolean zoomApplied;
    private static int previousFov = 70;

    private HighSixClient() {
    }

    private static void registerKeys() {
        if (menuKey != null) return;
        KeyMapping.Category category = KeyMapping.Category.eaglerFindOrRegister(
            Identifier.withDefaultNamespace("highsix")
        );
        menuKey = new KeyMapping("key.highsix.menu", 344, category); // Right Shift
        zoomKey = new KeyMapping("key.highsix.zoom", 67, category);  // C
    }

    /** Called from Minecraft.handleKeybinds() once per client tick. */
    public static void tick(Minecraft minecraft) {
        registerKeys();

        while (menuKey.consumeClick()) {
            Screen current = minecraft.gui.screen();
            if (current instanceof HighSixScreen) {
                minecraft.gui.setScreen(null);
            } else if (minecraft.player != null && current == null) {
                minecraft.gui.setScreen(new HighSixScreen(null));
            }
        }

        if (minecraft.player != null && sprintAssist) {
            minecraft.player.setSprinting(true);
        }

        if (minecraft.player != null && zoomEnabled && zoomKey.isDown()) {
            if (!zoomApplied) {
                previousFov = minecraft.options.fov().get();
                zoomApplied = true;
            }
            minecraft.options.fov().set(30);
        } else if (zoomApplied) {
            minecraft.options.fov().set(previousFov);
            zoomApplied = false;
        }
    }

    /** Called by the game's real GUI renderer, not by an HTML overlay. */
    public static void renderHud(Minecraft minecraft, GuiGraphicsExtractor graphics) {
        if (minecraft.player == null || minecraft.gui.screen() != null) return;

        final int left = 10;
        int top = 10;

        if (showFps) {
            String value = "FPS  " + minecraft.getFps();
            drawPanel(graphics, minecraft, value, left, top, Math.max(84, minecraft.font.width(value) + 16));
            top += 24;
        }

        if (showCoordinates) {
            String value = "XYZ  " + minecraft.player.getBlockX() + " / "
                + minecraft.player.getBlockY() + " / " + minecraft.player.getBlockZ();
            drawPanel(graphics, minecraft, value, left, top, Math.max(150, minecraft.font.width(value) + 16));
            top += 24;
        }

        if (showKeystrokes) {
            drawKey(graphics, minecraft, "W", minecraft.options.keyUp.isDown(), left + 22, top);
            drawKey(graphics, minecraft, "A", minecraft.options.keyLeft.isDown(), left, top + 22);
            drawKey(graphics, minecraft, "S", minecraft.options.keyDown.isDown(), left + 22, top + 22);
            drawKey(graphics, minecraft, "D", minecraft.options.keyRight.isDown(), left + 44, top + 22);
            drawKey(graphics, minecraft, "LMB", minecraft.options.keyAttack.isDown(), left, top + 44);
            drawKey(graphics, minecraft, "RMB", minecraft.options.keyUse.isDown(), left + 44, top + 44);
        }
    }

    private static void drawPanel(
        GuiGraphicsExtractor graphics,
        Minecraft minecraft,
        String label,
        int x,
        int y,
        int width
    ) {
        graphics.fill(x, y, x + width, y + 19, 0xB510080B);
        graphics.fill(x, y, x + 2, y + 19, 0xFFE43B4F);
        graphics.outline(x, y, width, 19, 0xFF8F2635);
        graphics.text(minecraft.font, label, x + 8, y + 5, 0xFFFFE5E8);
    }

    private static void drawKey(
        GuiGraphicsExtractor graphics,
        Minecraft minecraft,
        String label,
        boolean pressed,
        int x,
        int y
    ) {
        int background = pressed ? 0xFFE43B4F : 0xB510080B;
        int foreground = pressed ? 0xFFFFFFFF : 0xFFFFE5E8;
        graphics.fill(x, y, x + 20, y + 19, background);
        graphics.outline(x, y, 20, 19, 0xFF8F2635);
        graphics.centeredText(minecraft.font, label, x + 10, y + 5, foreground);
    }
}
'''

HIGH_SIX_SCREEN = r'''// Source template copied into the Eaglercraft workspace by patch.py.
package highsix;

import java.util.function.BooleanSupplier;
import java.util.function.Consumer;

import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

/** HighSix's original in-game ClickGUI. */
public final class HighSixScreen extends Screen {
    private final Screen parent;

    public HighSixScreen(Screen parent) {
        super(Component.literal("HighSix Client"));
        this.parent = parent;
    }

    @Override
    public boolean isPauseScreen() {
        return false;
    }

    @Override
    protected void init() {
        int left = this.width / 2 - 165;
        int right = left + 170;
        int firstRow = this.height / 2 - 42;

        addToggle("FPS HUD", () -> HighSixClient.showFps, value -> HighSixClient.showFps = value, left, firstRow);
        addToggle("Coordinates HUD", () -> HighSixClient.showCoordinates,
            value -> HighSixClient.showCoordinates = value, right, firstRow);
        addToggle("Keystrokes HUD", () -> HighSixClient.showKeystrokes,
            value -> HighSixClient.showKeystrokes = value, left, firstRow + 30);
        addToggle("Toggle Sprint", () -> HighSixClient.sprintAssist,
            value -> HighSixClient.sprintAssist = value, right, firstRow + 30);
        addToggle("Zoom (hold C)", () -> HighSixClient.zoomEnabled,
            value -> HighSixClient.zoomEnabled = value, left, firstRow + 60);

        this.addRenderableWidget(
            Button.builder(Component.literal("Done"), button -> this.minecraft.gui.setScreen(this.parent))
                .bounds(this.width / 2 - 75, firstRow + 101, 150, 20)
                .build()
        );
    }

    private void addToggle(
        String name,
        BooleanSupplier getter,
        Consumer<Boolean> setter,
        int x,
        int y
    ) {
        Button[] self = new Button[1];
        self[0] = this.addRenderableWidget(
            Button.builder(toggleLabel(name, getter.getAsBoolean()), button -> {
                boolean enabled = !getter.getAsBoolean();
                setter.accept(enabled);
                self[0].setMessage(toggleLabel(name, enabled));
            }).bounds(x, y, 160, 22).build()
        );
    }

    private static Component toggleLabel(String name, boolean enabled) {
        return Component.literal(name + "  [" + (enabled ? "ON" : "OFF") + "]");
    }

    @Override
    public void extractRenderState(
        final GuiGraphicsExtractor graphics,
        final int mouseX,
        final int mouseY,
        final float partialTick
    ) {
        graphics.fill(0, 0, this.width, this.height, 0xA5000000);

        int panelWidth = 360;
        int panelHeight = 190;
        int x = (this.width - panelWidth) / 2;
        int y = (this.height - panelHeight) / 2;

        graphics.fill(x, y, x + panelWidth, y + panelHeight, 0xF210080B);
        graphics.outline(x, y, panelWidth, panelHeight, 0xFF8F2635);
        graphics.fill(x, y, x + panelWidth, y + 3, 0xFFE43B4F);
        graphics.centeredText(this.font, "HIGHSIX CLIENT", this.width / 2, y + 14, 0xFFFFE5E8);
        graphics.centeredText(this.font, "RIGHT SHIFT  /  CLIENT MENU", this.width / 2, y + 29, 0xFFD5A1A7);

        super.extractRenderState(graphics, mouseX, mouseY, partialTick);
    }

    @Override
    public void onClose() {
        this.minecraft.gui.setScreen(this.parent);
    }
}
'''
