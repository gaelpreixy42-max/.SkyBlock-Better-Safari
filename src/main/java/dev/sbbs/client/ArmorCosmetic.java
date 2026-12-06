package dev.sbbs.client;

import net.minecraft.client.Minecraft;
import net.minecraft.core.component.DataComponents;
import net.minecraft.world.item.component.DyedItemColor;
import net.minecraft.world.entity.Avatar;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ItemStack;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/**
 * Draws the armor you were wearing on your own character inside the Safari, where the
 * server takes it off you.
 *
 * <p>Purely a picture. Nothing is sent, nothing is put in your inventory or equipped, and
 * nobody else sees it: the pieces are copies of what the game itself told this client
 * you were wearing, kept in memory, and handed to the renderer for your own character
 * only, in the slots that are empty. Dyes and skins come with the copies because they
 * are part of the item. An animated dye is the server changing the colour over time, so
 * the colours seen outside are recorded for one cycle and played back in a loop.
 */
public final class ArmorCosmetic {

	private static final EquipmentSlot[] SLOTS = {
		EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET};

	/**
	 * Left after joining a world before anything is recorded: the server may already
	 * have emptied the slots on arrival, before the mod knows it is in the Safari.
	 */
	private static final long SETTLE_MILLIS = 6000;
	private static final int MAX_FRAMES = 2000;
	private static final long MAX_CYCLE_MILLIS = 120_000;
	/** A colour this close to the first one, after straying far, is the cycle coming round. */
	private static final int NEAR = 24;
	private static final int FAR = 90;

	private static final Track[] tracks = new Track[SLOTS.length];
	private static long joinedAt = System.currentTimeMillis();
	/** Slots lent to the character during the picture being worked out, one bit each. */
	private static int lent;
	private static Avatar lentTo;
	/** When the character arrived in the Safari: every animation starts from its first look then. */
	private static long insideSince;

	private ArmorCosmetic() {
	}

	/** One piece worn in one slot: the first look at it, and how its look changed. */
	private static final class Track {
		final List<ItemStack> frames = new ArrayList<>();
		final List<Long> offsets = new ArrayList<>();
		final long started;
		long cycle;
		boolean closed;

		Track(ItemStack first, long now) {
			frames.add(first.copy());
			offsets.add(0L);
			started = now;
		}

		boolean strayed;

		ItemStack last() {
			return frames.get(frames.size() - 1);
		}

		/**
		 * The look {@code elapsed} milliseconds into the loop. Between two looks that differ
		 * only by the dye, the colour is blended, so a dye that the server changed every few
		 * ticks moves smoothly instead of stepping.
		 */
		ItemStack now(long elapsed) {
			if (frames.size() == 1) return frames.get(0);
			long length = Math.max(closed ? cycle : offsets.get(offsets.size() - 1) + 50, 1);
			long at = elapsed % length;
			int i = frames.size() - 1;
			while (i > 0 && offsets.get(i) > at) i--;

			int next = (i + 1) % frames.size();
			long from = offsets.get(i);
			long to = i + 1 < frames.size() ? offsets.get(i + 1) : length;
			ItemStack a = frames.get(i);
			ItemStack b = frames.get(next);
			DyedItemColor ca = a.get(DataComponents.DYED_COLOR);
			DyedItemColor cb = b.get(DataComponents.DYED_COLOR);
			if (ca == null || cb == null || to <= from || ca.rgb() == cb.rgb() || !samePiece(a, b)) return a;

			float f = Math.min(1f, (at - from) / (float) (to - from));
			ItemStack blended = a.copy();
			blended.set(DataComponents.DYED_COLOR, new DyedItemColor(mix(ca.rgb(), cb.rgb(), f)));
			return blended;
		}
	}

	private static int mix(int a, int b, float f) {
		int r = (int) (((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * f);
		int g = (int) (((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * f);
		int bl = (int) ((a & 255) + ((b & 255) - (a & 255)) * f);
		return (r << 16) | (g << 8) | bl;
	}

	private static int distance(int a, int b) {
		return Math.abs(((a >> 16) & 255) - ((b >> 16) & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255))
			+ Math.abs((a & 255) - (b & 255));
	}

	/** A new world: what the slots hold for the next few seconds is not to be trusted. */
	public static void onWorldChange() {
		joinedAt = System.currentTimeMillis();
	}

	public static void tick() {
		if (!ConfigManager.get().cosmetic.showArmor) return;
		Minecraft client = Minecraft.getInstance();
		// Safety net: nothing is ever left lent between two frames.
		release();
		if (client.player == null || SafariLocation.inside()) return;
		insideSince = 0;
		long now = System.currentTimeMillis();
		if (now - joinedAt < SETTLE_MILLIS) return;

		for (int i = 0; i < SLOTS.length; i++) {
			record(i, client.player.getItemBySlot(SLOTS[i]), now);
		}
	}

	private static void record(int slot, ItemStack worn, long now) {
		Track track = tracks[slot];
		if (track == null || !samePiece(track.frames.get(0), worn)) {
			tracks[slot] = new Track(worn, now);
			return;
		}
		if (track.closed || ItemStack.isSameItemSameComponents(track.last(), worn)) return;

		long offset = now - track.started;
		DyedItemColor first = track.frames.get(0).get(DataComponents.DYED_COLOR);
		DyedItemColor current = worn.get(DataComponents.DYED_COLOR);
		boolean coming = false;
		if (first != null && current != null) {
			int away = distance(first.rgb(), current.rgb());
			if (away >= FAR) track.strayed = true;
			// The colour is never exactly the first again if the cycle is not a whole number
			// of the server's steps, so near enough counts once it has gone far enough away.
			coming = track.strayed && away <= NEAR;
		}
		if (track.frames.size() > 1 && (coming || ItemStack.isSameItemSameComponents(track.frames.get(0), worn))) {
			// Back to where it began: one whole cycle has been seen.
			track.closed = true;
			track.cycle = offset;
		} else if (track.frames.size() >= MAX_FRAMES || offset > MAX_CYCLE_MILLIS) {
			track.closed = true;
			track.cycle = offset + 50;
		} else {
			track.frames.add(worn.copy());
			track.offsets.add(offset);
		}
	}

	/** The same item, not the same colour: a dye changing is a piece changing its look. */
	private static boolean samePiece(ItemStack a, ItemStack b) {
		if (a.isEmpty() || b.isEmpty()) return a.isEmpty() == b.isEmpty();
		return a.getItem() == b.getItem()
			&& Objects.equals(a.get(DataComponents.CUSTOM_DATA), b.get(DataComponents.CUSTOM_DATA));
	}

	/**
	 * Lends the pieces to your own character for the moment its picture is being worked
	 * out, so the game and any resource pack mod see them exactly as if they were worn:
	 * the armor layer, player heads and custom head models, dyes, skins and the packs
	 * that pick a texture from the item's data. Only the empty slots are lent, and
	 * {@link #end} takes them back before anything else runs. Client side only: an
	 * equipment change on the client is never sent, and plays nothing there.
	 */
	public static void begin(Avatar avatar) {
		release();
		if (!ConfigManager.get().cosmetic.showArmor || !SafariLocation.inside()) return;
		long now = System.currentTimeMillis();
		if (insideSince == 0) insideSince = now;
		for (int i = 0; i < SLOTS.length; i++) {
			Track track = tracks[i];
			if (track == null || !avatar.getItemBySlot(SLOTS[i]).isEmpty()) continue;
			ItemStack piece = track.now(now - insideSince);
			if (piece.isEmpty()) continue;
			lentTo = avatar;
			lent |= 1 << i;
			avatar.setItemSlot(SLOTS[i], piece);
		}
	}

	/**
	 * Takes back whatever is still lent, wherever it was left. Called before every tick of
	 * the game, so the game's own logic, which looks at the equipment, never sees a piece.
	 */
	public static void release() {
		if (lent != 0 && lentTo != null) end(lentTo);
		lent = 0;
		lentTo = null;
	}

	/** Takes back what {@link #begin} lent. */
	public static void end(Avatar avatar) {
		if (lent == 0) return;
		for (int i = 0; i < SLOTS.length; i++) {
			if ((lent & (1 << i)) != 0) avatar.setItemSlot(SLOTS[i], ItemStack.EMPTY);
		}
		lent = 0;
		lentTo = null;
	}
}
