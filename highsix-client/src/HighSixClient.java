// Source template copied into the Eaglercraft workspace by patch.py.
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
