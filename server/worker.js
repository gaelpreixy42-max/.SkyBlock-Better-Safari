// SkyBlock Better Safari: how many players are online with the mod.
//
// The mod posts a random identifier, made anew at each game launch, every five
// minutes. The answer is how many different identifiers were heard from lately.
// Nothing is stored on disk and nothing else is read from the request.

import { DurableObject } from "cloudflare:workers";

/** Two beats may be missed before someone is no longer counted. */
const FORGET_AFTER = 11 * 60 * 1000;
/** A ceiling, so made-up identifiers cannot fill the memory. */
const MOST = 50000;
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export class Counter extends DurableObject {
	/** identifier -> when it was last heard from */
	seen = new Map();

	beat(id) {
		const now = Date.now();
		// Re-inserted, so the map stays in the order of last contact.
		this.seen.delete(id);
		this.seen.set(id, now);
		for (const [other, at] of this.seen) {
			if (now - at <= FORGET_AFTER && this.seen.size <= MOST) break;
			this.seen.delete(other);
		}
		return this.seen.size;
	}
}

export default {
	async fetch(request, env) {
		if (request.method !== "POST" || new URL(request.url).pathname !== "/ping") {
			return new Response("Not found", { status: 404 });
		}
		if (Number(request.headers.get("content-length") ?? 0) > 64) {
			return new Response("Too long", { status: 413 });
		}
		const id = (await request.text()).trim();
		if (!ID.test(id)) return new Response("Bad request", { status: 400 });

		const counter = env.COUNTER.get(env.COUNTER.idFromName("all"));
		return Response.json({ online: await counter.beat(id) });
	},
};
