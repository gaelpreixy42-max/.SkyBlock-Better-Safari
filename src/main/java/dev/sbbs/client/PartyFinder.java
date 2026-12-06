package dev.sbbs.client;

import dev.sbbs.compat.Mc;
import net.minecraft.ChatFormatting;
import net.minecraft.client.Minecraft;
import net.minecraft.network.chat.ClickEvent;
import net.minecraft.network.chat.Component;
import net.minecraft.network.chat.HoverEvent;
import net.minecraft.network.chat.MutableComponent;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Picks Safari party adverts out of the lobby's chat and offers to signal their author.
 *
 * <p>Only the lobby you are in can be heard: Hypixel does not send a client the chat of
 * any other. "Joining" is the usual way of putting your hand up: invite them, which they
 * see. The click sends that one command and nothing else; leaving is left to you.
 *
 * <p>Nothing is sent without a click.
 */
public final class PartyFinder {

	/** A line a player said in open chat: optional level, emblem, rank, then the name. */
	private static final Pattern SAID = Pattern.compile(
		"^(?:\\[\\d+] )?(?:[^\\w\\[\\]\\s]+ )?(?:\\[(?!NPC]|MOB])[A-Z+]+] )?(\\w{3,16})(?: [^\\w\\s:]+)?: (.+)$");
	private static final Pattern SAFARI = Pattern.compile("\\b(?:safari|saf)\\b", Pattern.CASE_INSENSITIVE);
	private static final Pattern SEATS = Pattern.compile("(?<![\\d/])([1-3]) ?/ ?4(?![\\d/])");
	/** An advert may name who to invite, who is not always the one posting it. */
	private static final Pattern NAMED = Pattern.compile("/(?:p|party|boop) (\\w{3,16})", Pattern.CASE_INSENSITIVE);
	private static final Set<String> NOT_NAMES = Set.of("join", "invite", "for", "pls", "plz");

	/** How long before the same advert is worth showing again. */
	private static final long REPEAT_MILLIS = 60_000;
	private static final long CLICK_GAP_MILLIS = 5000;

	private record Seen(int count, long at) {
	}

	private static final Map<String, Seen> seen = new HashMap<>();
	private static long lastJoin;

	private PartyFinder() {
	}

	public static void onChatMessage(String line) {
		if (!ConfigManager.get().party.partyFinder || SafariLocation.inside()) return;

		Matcher said = SAID.matcher(line);
		if (!said.matches()) return;
		String message = said.group(2);
		Matcher seats = SEATS.matcher(message);
		if (!SAFARI.matcher(message).find() || !seats.find()) return;

		String name = said.group(1);
		Matcher named = NAMED.matcher(message);
		if (named.find() && named.group(1).length() > 2
			&& !NOT_NAMES.contains(named.group(1).toLowerCase(Locale.ROOT))) {
			name = named.group(1);
		}
		Minecraft client = Minecraft.getInstance();
		if (client.player == null) return;
		String self = client.player.getScoreboardName();
		if (name.equalsIgnoreCase(self) || said.group(1).equalsIgnoreCase(self)) return;

		int count = Integer.parseInt(seats.group(1));
		long now = System.currentTimeMillis();
		Seen before = seen.get(name);
		if (before != null && before.count() == count && now - before.at() < REPEAT_MILLIS) return;
		seen.put(name, new Seen(count, now));

		Mc.chat(Chat.prefix()
			.append(Component.literal("Party finder: ").withStyle(ChatFormatting.GRAY))
			.append(Component.literal(name).withStyle(ChatFormatting.AQUA))
			.append(Component.literal(" " + count + "/4 ").withStyle(ChatFormatting.YELLOW))
			.append(button("[Click to join]", "/sbbs pf join " + name,
				"Sends /p " + name)));
	}

	/** Invites {@code name} so they see you want in. Only ever called from a click or a command. */
	public static void join(String name) {
		Minecraft client = Minecraft.getInstance();
		if (client.player == null || !name.matches("\\w{3,16}")) return;
		long now = System.currentTimeMillis();
		if (now - lastJoin < CLICK_GAP_MILLIS) {
			Chat.say("Wait a few seconds before asking again.");
			return;
		}
		lastJoin = now;
		client.player.connection.sendCommand("p " + name);
	}

	private static MutableComponent button(String label, String command, String hover) {
		return Component.literal(label).withStyle(style -> style
			.withColor(ChatFormatting.GREEN)
			.withUnderlined(true)
			.withClickEvent(new ClickEvent.RunCommand(command))
			.withHoverEvent(new HoverEvent.ShowText(Component.literal(hover))));
	}
}
