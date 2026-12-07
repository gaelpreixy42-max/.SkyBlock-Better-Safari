// SkyBlock Better Safari: the mod's own small server.
//
// /ping       how many players are online. The mod posts a random identifier, made
//             once per installation, and its version, every two minutes.
// /leave      the same identifier, when its player leaves: no longer counted.
// /admin      how many are online on each version, for the creator of the mod.
// /auth       proves who a player is without asking anyone: Mojang gives every game a
//             signed key for chat, and the mod signs a line with it. Checked here against
//             Mojang's public keys. Neither the private key nor the account's token ever
//             comes here. (Asking Mojang directly is refused to servers like this one.)
// /armor      what a proven player wears, for the cosmetic they chose to share.
// /armor/get  what some players share, for a proven player.
//
// Everything is forgotten after a while: nothing is kept for longer than it is of use.

import { DurableObject } from "cloudflare:workers";

const MINUTE = 60 * 1000;
/**
 * Who leaves says so. This is for who could not (a crash, a lost connection): a beat may
 * be missed before they are no longer counted.
 */
const FORGET_PING = 5 * MINUTE;
/** 1.2.1 sends no version, beats every five minutes and says nothing on leaving. */
const OLD_BEAT_EXTRA = 6 * MINUTE;
/** The mod posts its armor again every five minutes. */
const FORGET_ARMOR = 15 * MINUTE;
const SESSION = 6 * 60 * MINUTE;
/** Ceilings, so made-up requests cannot fill the storage. */
const MOST_PINGS = 50000;
const MOST_ARMOR = 20000;
/** Largest body accepted on each path. */
const LIMITS = { "/admin": 10, "/ping": 200, "/leave": 36, "/auth": 3000, "/armor": 300000, "/armor/get": 600 };

const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** A player's identifier without its dashes. */
const PLAYER = /^[0-9a-f]{32}$/;
const VERSION = /^[\w.+-]{1,40}$/;
/** The one player /admin answers to: GaelPreixy. A sign-in proves it, not a name. */
const CREATOR = "c2f28a5fe8ea45f2840374606644d190";
/** How far the clock of someone signing in may be off. */
const CLOCK = 5 * MINUTE;
/**
 * Mojang's keys for player certificates, as published at
 * https://api.minecraftservices.com/publickeys (playerCertificateKeys). Should Mojang
 * change them, sign-ins fail until these are replaced.
 */
const MOJANG_KEYS = [
	"MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAylB4B6m5lz7jwrcFz6Fd/fnfUhcvlxsTSn5kIK/2aGG1C3kMy4VjhwlxF6BFUSnfxhNswPjh3ZitkBxEAFY25uzkJFRwHwVA9mdwjashXILtR6OqdLXXFVyUPIURLOSWqGNBtb08EN5fMnG8iFLgEJIBMxs9BvF3s3/FhuHyPKiVTZmXY0WY4ZyYqvoKR+XjaTRPPvBsDa4WI2u1zxXMeHlodT3lnCzVvyOYBLXL6CJgByuOxccJ8hnXfF9yY4F0aeL080Jz/3+EBNG8RO4ByhtBf4Ny8NQ6stWsjfeUIvH7bU/4zCYcYOq4WrInXHqS8qruDmIl7P5XXGcabuzQstPf/h2CRAUpP/PlHXcMlvewjmGU6MfDK+lifScNYwjPxRo4nKTGFZf/0aqHCh/EAsQyLKrOIYRE0lDG3bzBh8ogIMLAugsAfBb6M3mqCqKaTMAf/VAjh5FFJnjS+7bE+bZEV0qwax1CEoPPJL1fIQjOS8zj086gjpGRCtSy9+bTPTfTR/SJ+VUB5G2IeCItkNHpJX2ygojFZ9n5Fnj7R9ZnOM+L8nyIjPu3aePvtcrXlyLhH/hvOfIOjPxOlqW+O5QwSFP4OEcyLAUgDdUgyW36Z5mB285uKW/ighzZsOTevVUG2QwDItObIV6i8RCxFbN2oDHyPaO5j1tTaBNyVt8CAwEAAQ==",
	"MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAt4t9NPuu7cktclnaH7eZj0omkLcJHeLz5MKsyJEntHZ0INtuBjSSul3Pp3pBeJN8k3ADdcdBLUN90bcAi7WsQqTx3Ft363q3W7TbM8j2iTEdp/0uVspoRt/DP1tkaWFs/w2WwUv9jbVoBUzfUc4pSTIxRwdjmqjZQfvjwKNDbOx3IhP2H0WXodbISejPi1wBZqNW4m1rnZAXp/EpUguxA8mobCa4vUCBkyFDyXdl69/wUSJHyCPmgcMJ364OlAhIqtwVPShBZObvrK/f0BYk6ShJD3N7TFDatSYsIIdcTKRknaIm91s+EsMrdB9U4Yw+ZJ/pyCB4S3vk8zfDCnb0DWIxYH3/EMzaxl77djmTmMzi/JDITup5z3jfWtRZmrAhU2/+W5IO5hEpo3/bCS9PXIY5xb41Lmp2ZO8dXKtyD66Chchy0W129n8vPl2GIruOdrxsjZAHnneyAb9jm0uaGaphwnEnuecX/qgHY6ZMtayvLLsPst8PO6R1vufMy8WqjK+j7LnC1krL7CPDg0NEhyQTmw5l+NCNjSlvB1juM9V4PARg0bYCOkGXm7ydRCjSSH8CJXZpwnd5cBB5WKAX3KPzutRgMi/LFwNSMZzFuUyXaYOZPpD259yqph1LmGqegEdDriACVU+dVEONFMm8eIuBofe7ljmsAFKW9BINwK0CAwEAAQ==",
];

const text = (body, status) => new Response(body, { status });

const bytes = (base64) => Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

async function signed(key, hash, signature, data) {
	const algorithm = { name: "RSASSA-PKCS1-v1_5", hash };
	const imported = await crypto.subtle.importKey("spki", bytes(key), algorithm, false, ["verify"]);
	return crypto.subtle.verify(algorithm, imported, bytes(signature), data);
}

/** What Mojang signs: the player, when the key stops being valid, and the key. */
function certificate(player, expiresAt, key) {
	const encoded = bytes(key);
	const data = new Uint8Array(24 + encoded.length);
	const view = new DataView(data.buffer);
	view.setBigUint64(0, BigInt("0x" + player.slice(0, 16)));
	view.setBigUint64(8, BigInt("0x" + player.slice(16)));
	view.setBigUint64(16, BigInt(expiresAt));
	data.set(encoded, 24);
	return data;
}

async function proven({ player, expiresAt, key, keySignature, time, proof }, now) {
	if (!PLAYER.test(player) || !Number.isSafeInteger(expiresAt) || expiresAt < now
		|| !Number.isSafeInteger(time) || Math.abs(now - time) > CLOCK) return false;
	// The line is signed first: it is cheap to refuse, and shows the key is held.
	const line = new TextEncoder().encode(`SBBS sign-in\n${player}\n${time}`);
	if (!await signed(key, "SHA-256", proof, line)) return false;
	const data = certificate(player, expiresAt, key);
	for (const mojang of MOJANG_KEYS) {
		if (await signed(mojang, "SHA-1", keySignature, data)) return true;
	}
	return false;
}

function parse(body) {
	try {
		return JSON.parse(body);
	} catch {
		return null;
	}
}

export class Counter extends DurableObject {
	// Kept in the object's own database: its memory is dropped whenever nobody has
	// asked anything for a minute or two, which would lose everyone between two beats.
	constructor(ctx, env) {
		super(ctx, env);
		this.sql = ctx.storage.sql;
		this.sql.exec("DROP TABLE IF EXISTS pings");
		this.sql.exec("CREATE TABLE IF NOT EXISTS presence (id TEXT PRIMARY KEY, version TEXT, seen INTEGER)");
		this.sql.exec("CREATE TABLE IF NOT EXISTS logins (token TEXT PRIMARY KEY, uuid TEXT, expires INTEGER)");
		this.sql.exec("CREATE TABLE IF NOT EXISTS outfits (uuid TEXT PRIMARY KEY, data TEXT, seen INTEGER)");
		this.sweptAt = 0;
	}

	rows(query, ...values) {
		return this.sql.exec(query, ...values).toArray();
	}

	sweep(now) {
		if (now - this.sweptAt < MINUTE) return;
		this.sweptAt = now;
		this.sql.exec("DELETE FROM presence WHERE seen < ?", now - FORGET_PING);
		this.sql.exec("DELETE FROM outfits WHERE seen < ?", now - FORGET_ARMOR);
		this.sql.exec("DELETE FROM logins WHERE expires < ?", now);
	}

	async fetch(request) {
		const path = new URL(request.url).pathname;
		const body = (await request.text()).trim();
		if (body.length > LIMITS[path]) return text("Too long", 413);
		const now = Date.now();
		this.sweep(now);

		// Counting is open to all, and says nothing of who is counted.
		if (path === "/ping") return this.ping(body, now);
		if (path === "/leave") return this.leave(body);
		if (path === "/auth") return this.auth(parse(body), now);

		const token = (request.headers.get("authorization") ?? "").replace(/^Bearer /, "");
		const [session] = this.rows("SELECT uuid FROM logins WHERE token = ? AND expires >= ?", token, now);
		if (!session) return text("Not signed in", 401);
		if (path === "/admin") return this.admin(session, now);
		return path === "/armor" ? this.wear(session, body, now) : this.look(parse(body), now);
	}

	/** The body is the identifier alone (1.2.1), or it and the mod's version. */
	ping(body, now) {
		const said = body.startsWith("{") ? parse(body) : { id: body };
		const id = said?.id;
		if (!ID.test(id)) return text("Bad request", 400);
		const version = VERSION.test(said.version) ? said.version : null;
		const since = now - FORGET_PING;
		const count = () => this.rows("SELECT COUNT(*) AS n FROM presence WHERE seen >= ?", since)[0].n;
		const known = this.rows("SELECT id FROM presence WHERE id = ?", id).length > 0;
		if (known || count() < MOST_PINGS) {
			this.sql.exec("INSERT OR REPLACE INTO presence (id, version, seen) VALUES (?, ?, ?)",
				id, version, version ? now : now + OLD_BEAT_EXTRA);
		}
		return Response.json({ online: count() });
	}

	/** Only whoever holds an identifier can remove it: they are never given out. */
	leave(id) {
		if (!ID.test(id)) return text("Bad request", 400);
		this.sql.exec("DELETE FROM presence WHERE id = ?", id);
		return Response.json({});
	}

	admin(session, now) {
		if (session.uuid !== CREATOR) return text("Not for you", 403);
		const versions = this.rows(
			"SELECT version, COUNT(*) AS count FROM presence WHERE seen >= ? GROUP BY version ORDER BY version DESC LIMIT 100",
			now - FORGET_PING);
		return Response.json({ versions });
	}

	async auth(asked, now) {
		let ok = false;
		try {
			ok = await proven(asked ?? {}, now);
		} catch {
			// Not base64, or not a key.
		}
		if (!ok) return text("Not proven", 403);

		const token = crypto.randomUUID();
		this.sql.exec("DELETE FROM logins WHERE uuid = ?", asked.player);
		this.sql.exec("INSERT INTO logins (token, uuid, expires) VALUES (?, ?, ?)",
			token, asked.player, now + SESSION);
		return Response.json({ token });
	}

	/** An empty body takes the armor back. */
	wear(session, body, now) {
		if (body === "") {
			this.sql.exec("DELETE FROM outfits WHERE uuid = ?", session.uuid);
			return Response.json({});
		}
		const armor = parse(body);
		if (!Array.isArray(armor?.slots) || armor.slots.length !== 4) return text("Bad request", 400);
		const [{ n }] = this.rows("SELECT COUNT(*) AS n FROM outfits WHERE uuid != ?", session.uuid);
		if (n >= MOST_ARMOR) return text("Full", 503);
		this.sql.exec("INSERT OR REPLACE INTO outfits (uuid, data, seen) VALUES (?, ?, ?)",
			session.uuid, body, now);
		return Response.json({});
	}

	look(asked, now) {
		const wanted = asked?.players;
		if (!Array.isArray(wanted) || wanted.length > 8 || !wanted.every((player) => PLAYER.test(player))) {
			return text("Bad request", 400);
		}
		const players = wanted.flatMap((player) =>
			this.rows("SELECT uuid, data FROM outfits WHERE uuid = ? AND seen >= ?", player, now - FORGET_ARMOR)
				.map((row) => ({ uuid: row.uuid, armor: JSON.parse(row.data) })));
		return Response.json({ players });
	}
}

export default {
	async fetch(request, env) {
		const path = new URL(request.url).pathname;
		if (request.method !== "POST" || !Object.hasOwn(LIMITS, path)) return text("Not found", 404);
		const length = Number(request.headers.get("content-length") ?? 0);
		if (length > LIMITS[path]) return text("Too long", 413);
		return env.COUNTER.get(env.COUNTER.idFromName("all")).fetch(request);
	},
};
