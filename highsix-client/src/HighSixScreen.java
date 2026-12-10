// Source template copied into the Eaglercraft workspace by patch.py.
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
