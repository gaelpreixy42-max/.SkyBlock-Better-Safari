package dev.sbbs.compat;

import net.minecraft.client.Camera;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.inventory.AbstractContainerScreen;
import net.minecraft.network.chat.Component;
import net.minecraft.world.entity.EntityType;

/** The few game calls that are named differently between versions: this is the 26.1 one. */
public final class Mc {

	public static final EntityType<?> ARMOR_STAND = EntityType.ARMOR_STAND;
	public static final EntityType<?> INTERACTION = EntityType.INTERACTION;
	public static final EntityType<?> ITEM_DISPLAY = EntityType.ITEM_DISPLAY;
	public static final EntityType<?> BLOCK_DISPLAY = EntityType.BLOCK_DISPLAY;
	public static final EntityType<?> TEXT_DISPLAY = EntityType.TEXT_DISPLAY;
	public static final EntityType<?> PLAYER = EntityType.PLAYER;
	public static final EntityType<?> ITEM = EntityType.ITEM;

	private Mc() {
	}

	/** Shows a message in chat, to this player only. */
	public static void chat(Component message) {
		Minecraft.getInstance().gui.getChat().addClientSystemMessage(message);
	}

	/** Whether the HUD has been hidden with F1. */
	public static boolean hudHidden() {
		return Minecraft.getInstance().options.hideGui;
	}

	/** The screen on show, or null while playing. */
	public static Screen screen() {
		return Minecraft.getInstance().screen;
	}

	public static void setScreen(Screen screen) {
		Minecraft.getInstance().setScreen(screen);
	}

	/** Whether an inventory or other container is open, with its preview of the player. */
	public static boolean inContainer() {
		return Minecraft.getInstance().screen instanceof AbstractContainerScreen<?>;
	}

	public static Camera camera() {
		return Minecraft.getInstance().gameRenderer.getMainCamera();
	}
}
