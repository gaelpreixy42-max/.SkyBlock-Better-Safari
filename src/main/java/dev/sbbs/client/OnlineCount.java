package dev.sbbs.client;

import com.google.gson.JsonParser;
import dev.sbbs.SBBS;
import net.minecraft.client.Minecraft;
import net.minecraft.client.multiplayer.ServerData;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Locale;
import java.util.UUID;

/**
 * How many players are online with the mod, for the options screen.
 *
 * <p>While on Hypixel, every five minutes, sends this mod's own server (see
 * {@code server/worker.js}) a random identifier made at launch and nothing else: no
 * name, no account, nothing that lasts past closing the game. Does nothing while no
 * address is set, or with the option off.
 */
public final class OnlineCount {

	/** The server's {@code /ping} address; empty turns the counter off. */
	private static final String ENDPOINT = "https://sbbs-online.gaelpreixy.workers.dev/ping";

	private static final long BEAT_MILLIS = 5 * 60 * 1000;
	private static final String ID = UUID.randomUUID().toString();

	private static final HttpClient HTTP = HttpClient.newBuilder()
		.connectTimeout(Duration.ofSeconds(10))
		.build();

	private static long sentAt;
	private static volatile int online;
	private static volatile long heardAt;

	private OnlineCount() {
	}

	/** Players online with the mod, or 0 when it is not known. */
	public static int online() {
		return System.currentTimeMillis() - heardAt > 2 * BEAT_MILLIS ? 0 : online;
	}

	public static void tick() {
		if (ENDPOINT.isBlank() || !ConfigManager.get().display.onlineCount) return;
		long now = System.currentTimeMillis();
		if (now - sentAt < BEAT_MILLIS) return;

		Minecraft client = Minecraft.getInstance();
		ServerData server = client.getCurrentServer();
		if (client.player == null || server == null
			|| !server.ip.toLowerCase(Locale.ROOT).contains("hypixel.net")) return;
		sentAt = now;

		HttpRequest request = HttpRequest.newBuilder(URI.create(ENDPOINT))
			.timeout(Duration.ofSeconds(15))
			.header("User-Agent", SBBS.MOD_ID)
			.header("Content-Type", "text/plain")
			.POST(HttpRequest.BodyPublishers.ofString(ID))
			.build();
		HTTP.sendAsync(request, HttpResponse.BodyHandlers.ofString()).thenAccept(response -> {
			if (response.statusCode() != 200) return;
			online = JsonParser.parseString(response.body()).getAsJsonObject().get("online").getAsInt();
			heardAt = System.currentTimeMillis();
		}).exceptionally(failed -> {
			// A counter is not worth a message.
			SBBS.LOGGER.debug("Online count failed: {}", failed.toString());
			return null;
		});
	}
}
