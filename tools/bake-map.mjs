// Draws the Safari's paths, seen from above, into assets/sbbs/textures/gui/safari_map.png.
// Run with: node tools/bake-map.mjs   (the origin and scale printed here are copied into MapScreen)
import { readFileSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const graph = JSON.parse(readFileSync("src/main/resources/assets/sbbs/safari_graph.json", "utf8"));
const areas = new Map();
for (const line of readFileSync("src/main/resources/assets/sbbs/safari_areas.txt", "utf8").split("\n")) {
	const p = line.trim().split(" ");
	if (p.length === 4) areas.set(p.slice(0, 3).join(":"), Number(p[3]));
}
const BIOME = [0xAAAAAA, 0x55FF55, 0xFFAA00, 0x55FFFF, 0xAA00AA];

const nodes = new Map();
let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9, minY = 1e9, maxY = -1e9;
for (const [id, n] of Object.entries(graph)) {
	const [x, y, z] = n.Position.split(":").map(Number);
	nodes.set(id, { id, x: x + 0.5, y, z: z + 0.5, next: Object.keys(n.Neighbours), biome: areas.get(`${x}:${y}:${z}`) ?? 0 });
	minX = Math.min(minX, x); maxX = Math.max(maxX, x);
	minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
	minY = Math.min(minY, y); maxY = Math.max(maxY, y);
}
const S = 4, PAD = 10;
const ox = minX - PAD, oz = minZ - PAD;
const W = Math.ceil((maxX - minX + 2 * PAD + 1) * S), H = Math.ceil((maxZ - minZ + 2 * PAD + 1) * S);
const px = new Float32Array(W * H * 3);
for (let i = 0; i < W * H; i++) { px[i * 3] = 11; px[i * 3 + 1] = 15; px[i * 3 + 2] = 20; }

function segment(a, b, halfWidth, colour, strength) {
	const ax = (a.x - ox) * S, az = (a.z - oz) * S, bx = (b.x - ox) * S, bz = (b.z - oz) * S;
	const r = halfWidth * S + 1;
	const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - r)), x1 = Math.min(W - 1, Math.ceil(Math.max(ax, bx) + r));
	const z0 = Math.max(0, Math.floor(Math.min(az, bz) - r)), z1 = Math.min(H - 1, Math.ceil(Math.max(az, bz) + r));
	const dx = bx - ax, dz = bz - az, len2 = dx * dx + dz * dz || 1;
	for (let y = z0; y <= z1; y++) for (let x = x0; x <= x1; x++) {
		let t = ((x + 0.5 - ax) * dx + (y + 0.5 - az) * dz) / len2;
		t = Math.max(0, Math.min(1, t));
		const d = Math.hypot(x + 0.5 - (ax + t * dx), y + 0.5 - (az + t * dz));
		const cover = Math.max(0, Math.min(1, halfWidth * S - d + 0.5)) * strength;
		if (cover <= 0) continue;
		const i = (y * W + x) * 3;
		px[i] += (colour[0] - px[i]) * cover;
		px[i + 1] += (colour[1] - px[i + 1]) * cover;
		px[i + 2] += (colour[2] - px[i + 2]) * cover;
	}
}

const list = [...nodes.values()];
const edges = [];
for (const a of list) for (const id of a.next) {
	const b = nodes.get(id);
	if (b && Number(id) > Number(a.id)) edges.push([a, b]);
}
edges.sort((p, q) => (p[0].y + p[1].y) - (q[0].y + q[1].y)); // higher paths on top
const rgb = (c) => [(c >> 16) & 255, (c >> 8) & 255, c & 255];
const shade = (c, y) => { const k = 0.6 + 0.4 * (y - minY) / (maxY - minY || 1); return rgb(c).map((v) => v * k); };

for (const [a, b] of edges) segment(a, b, 5, shade(BIOME[a.biome], (a.y + b.y) / 2), 0.13); // soft glow
for (const [a, b] of edges) segment(a, b, 1.9, [4, 6, 8], 0.9); // dark edge
for (const [a, b] of edges) segment(a, b, 1.35, shade(BIOME[a.biome], (a.y + b.y) / 2), 1);

// PNG
const raw = Buffer.alloc((W * 3 + 1) * H);
for (let y = 0; y < H; y++) {
	raw[y * (W * 3 + 1)] = 0;
	for (let x = 0; x < W * 3; x++) raw[y * (W * 3 + 1) + 1 + x] = Math.max(0, Math.min(255, Math.round(px[y * W * 3 + x])));
}
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (buf) => { let c = 0xFFFFFFFF; for (const b of buf) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (type, data) => {
	const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
	const body = Buffer.concat([Buffer.from(type), data]);
	const c = Buffer.alloc(4); c.writeUInt32BE(crc(body));
	return Buffer.concat([len, body, c]);
};
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
writeFileSync("src/main/resources/assets/sbbs/textures/gui/safari_map.png", Buffer.concat([
	Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0)),
]));
console.log(`origin ${ox} ${oz}, scale ${S}, size ${W}x${H}`);
