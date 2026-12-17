// src/core/types.ts
var e = class extends Error {
	code;
	constructor(e, t, n) {
		super(t, n), this.name = "NedoError", this.code = e;
	}
}, t = class extends e {
	constructor(e = "WebGPU is unavailable in this environment. Provide a GPUDevice or use backend: \"cpu-ref\" for small test meshes.") {
		super("WEBGPU_UNAVAILABLE", e), this.name = "WebGPUUnavailableError";
	}
}, n = class extends e {
	reason;
	constructor(e, t) {
		super("DEVICE_LOST", t), this.name = "DeviceLostError", this.reason = e;
	}
}, r = class extends e {
	constructor(e) {
		super("INVALID_CONFIG", e), this.name = "ConfigValidationError";
	}
}, i = class extends e {
	constructor(e) {
		super("INVALID_WEIGHTS", e), this.name = "WeightsFormatError";
	}
}, a = class extends e {
	issues;
	constructor(e, t) {
		super("INVALID_MESH", e), this.name = "MeshValidationError", this.issues = t;
	}
}, o = {
	silk: {
		density: .12,
		triKe: 8,
		triKa: 16,
		edgeKe: 1e-4,
		friction: .35,
		clothFriction: .3,
		dampingRate: .2
	},
	cotton: {
		density: .2,
		triKe: 10,
		triKa: 20,
		edgeKe: 3e-4,
		friction: .6,
		clothFriction: .6,
		dampingRate: .2
	},
	denim: {
		density: .4,
		triKe: 25,
		triKa: 50,
		edgeKe: .0015,
		friction: .75,
		clothFriction: .8,
		dampingRate: .4
	},
	canvas: {
		density: .5,
		triKe: 40,
		triKa: 80,
		edgeKe: .003,
		friction: .7,
		clothFriction: .7,
		dampingRate: .5
	}
}, s = {
	jelly: {
		density: 1e3,
		youngModulus: 3e4,
		poissonRatio: .44,
		friction: .5,
		clothFriction: .5,
		lameShift: !0,
		dampingRate: .5
	},
	rubber: {
		density: 1100,
		youngModulus: 1e5,
		poissonRatio: .4,
		friction: .6,
		clothFriction: .6,
		lameShift: !0,
		dampingRate: .3
	},
	foam: {
		density: 250,
		youngModulus: 15e3,
		poissonRatio: .25,
		friction: .8,
		clothFriction: .8,
		lameShift: !0,
		dampingRate: 1.5
	},
	firmGel: {
		density: 1050,
		youngModulus: 3e5,
		poissonRatio: .42,
		friction: .6,
		clothFriction: .6,
		lameShift: !0,
		dampingRate: .4
	}
}, c = 0x5744454e, l = 96, u = 1, d = 113574, f = 42, p = 192, m = 1, h = 6, g = 2, _ = 3, v = 455048, y = 113380, b = 1e-5;
function x(e, t, n, r) {
	let i = 0, a = (e) => {
		let t = i;
		return i += e, t;
	};
	return {
		inputEnc0W: a(t * e),
		inputEnc0B: a(t),
		inputEnc2W: a(t * t),
		inputEnc2B: a(t),
		norm1W: a(t),
		norm1B: a(t),
		projW: a(t * t),
		projB: a(t),
		norm2W: a(t),
		norm2B: a(t),
		mlp0W: a(4 * t * t),
		mlp0B: a(4 * t),
		mlp2W: a(t * 4 * t),
		mlp2B: a(t),
		outNormW: a(t),
		outNormB: a(t),
		dir0W: a(t * t),
		dir0B: a(t),
		dir2W: a(n * t),
		dir2B: a(n),
		scale0W: a(t * t),
		scale0B: a(t),
		scale2W: a(r * t),
		scale2B: a(r),
		totalParams: i
	};
}
var S = {
	inputEnc0W: 0,
	inputEnc0B: 864,
	inputEnc2W: 960,
	inputEnc2B: 10176,
	norm1W: 10272,
	norm1B: 10368,
	projW: 10464,
	projB: 19680,
	norm2W: 19776,
	norm2B: 19872,
	mlp0W: 19968,
	mlp0B: 56832,
	mlp2W: 57216,
	mlp2B: 94080,
	outNormW: 94176,
	outNormB: 94272,
	dir0W: 94368,
	dir0B: 103584,
	dir2W: 103680,
	dir2B: 103968,
	scale0W: 103971,
	scale0B: 113187,
	scale2W: 113283,
	scale2B: 113571,
	totalParams: 113574
}, C = x(42, 192, 6, 2), w = /* @__PURE__ */ new Uint32Array(256);
for (let e = 0; e < 256; e++) {
	let t = e;
	for (let e = 0; e < 8; e++) t = t & 1 ? 0xedb88320 ^ t >>> 1 : t >>> 1;
	w[e] = t >>> 0;
}
function T(e) {
	let t = 0xffffffff;
	for (let n = 0; n < e.length; n++) t = w[(t ^ e[n]) & 255] ^ t >>> 8;
	return (t ^ 0xffffffff) >>> 0;
}
var E = /* @__PURE__ */ new Float32Array(1), D = new Uint32Array(E.buffer);
function O(e) {
	let t = (e & 32768) << 16, n = e >>> 10 & 31, r = e & 1023;
	if (n === 0) {
		if (r === 0) D[0] = t;
		else {
			let e = r, n = -14;
			for (; !(e & 1024);) e <<= 1, n--;
			D[0] = t | n + 127 << 23 | (e & 1023) << 13;
		}
	} else D[0] = n === 31 ? t | 0x7f800000 | r << 13 : t | n + 112 << 23 | r << 13;
	return E[0];
}
function k(e) {
	E[0] = e;
	let t = D[0], n = t >>> 16 & 32768, r = (t >>> 23 & 255) - 127, i = t & 8388607;
	if (r === 128) return n | 31744 | (i === 0 ? 0 : 512);
	if (r > 15) return n | 31744;
	if (r >= -14) {
		let e = i >>> 13 & 1, t = i + 4095 + e;
		return t >= 8388608 && (r += 1, t = 0, r > 15) ? n | 31744 : n | r + 15 << 10 | t >>> 13;
	}
	if (r >= -24) {
		let e = -14 - r, t = 8388608 | i, a = 1 << e + 12, o = t >>> e + 13 & 1;
		return n | t + (a - 1) + o >>> e + 13;
	}
	return n;
}
function A(e) {
	let t = new Uint16Array(e.length);
	for (let n = 0; n < e.length; n++) t[n] = k(e[n]);
	return t;
}
function j(e) {
	let t = e instanceof Uint8Array ? e : new Uint8Array(e);
	if (t.byteLength < 32) throw new i(`NEDW buffer too small (${t.byteLength} bytes; expected at least 32).`);
	let n = new DataView(t.buffer, t.byteOffset, t.byteLength), r = n.getUint32(0, !0);
	if (r !== 0x5744454e) throw new i(`Invalid NEDW header magic: 0x${r.toString(16)} (expected 0x${c.toString(16)} 'NEDW').`);
	let a = n.getUint32(4, !0);
	if (a !== 1 && a !== 2) throw new i(`Unsupported NEDW version ${a} (expected 1 or 2).`);
	let o = n.getUint32(8, !0);
	if (o !== 0 && o !== 1) throw new i(`Unsupported NEDW dtype code ${o} (expected 0=fp32 or 1=fp16).`);
	let s = o === 0 ? "fp32" : "fp16", l = n.getUint32(12, !0), u = n.getUint32(16, !0), f = n.getUint32(20, !0), p = n.getFloat32(24, !0), m = n.getUint32(28, !0), h = 32, g = "deformable-v1", _ = 9, v = 3, y = 3, b = 1, S = "original", C = 0, w = 0;
	if (a === 1) {
		if (l !== 96 || u !== 1 || f !== 113574) throw new i(`Unsupported NEDW v1 architecture: width=${l}, depth=${u}, params=${f} (expected width=96, depth=1, params=${d}).`);
	} else {
		if (h = 64, t.byteLength < 64) throw new i(`NEDW v2 buffer too small (${t.byteLength} bytes; expected at least 64).`);
		let e = n.getUint32(32, !0);
		if (e === 0) g = "deformable-v1";
		else if (e === 1) g = "rigid";
		else if (e === 2) g = "deformable-local";
		else throw new i(`Unsupported NEDW v2 modelKind code ${e}.`);
		_ = n.getUint32(36, !0), v = n.getUint32(40, !0), y = n.getUint32(44, !0), b = n.getUint32(48, !0);
		let r = n.getUint32(52, !0);
		if (r === 0) S = "original";
		else if (r === 1) S = "log_reciprocal";
		else throw new i(`Unsupported NEDW v2 scaleResponse code ${r}.`);
		if (C = n.getFloat32(56, !0), w = n.getFloat32(60, !0), u !== 1) throw new i(`Unsupported NEDW v2 depth=${u} (only depth=1 is supported).`);
		if (g === "rigid") {
			if (l !== 192 || v !== 6 || y !== 2 || b < 1 || _ !== 6 + 12 * b) throw new i(`Unsupported NeDORigid architecture: input=${_}, width=${l}, vec=${v}, scale=${y}, historyWindow=${b}.`);
			if (!(Number.isFinite(C) && C > 0)) throw new i(`Invalid NeDORigid initialRotationalScale=${C}.`);
			if (!(Number.isFinite(w) && w >= 1)) throw new i(`Invalid NeDORigid scaleCarryRatio=${w}.`);
		} else if (g === "deformable-local") {
			if (l !== 96 || _ !== 9 || v !== 3 || y !== 1 || b !== 1) throw new i(`Unsupported NeDODeformable local architecture: input=${_}, width=${l}, vec=${v}, scale=${y}.`);
		} else if (l !== 96 || _ !== 9 || v !== 3 || y !== 3 || b !== 1) throw new i(`Unsupported NeDODeformable v1 architecture: input=${_}, width=${l}, vec=${v}, scale=${y}.`);
	}
	let E = x(_, l, v, y);
	if (f !== E.totalParams) throw new i(`NEDW paramCount mismatch: header says ${f}, architecture requires ${E.totalParams}.`);
	if (!(Number.isFinite(p) && p > 0)) throw new i(`Invalid NEDW initialScale=${p}.`);
	let D = h + f * (s === "fp32" ? 4 : 2);
	if (t.byteLength !== D) throw new i(`NEDW payload size mismatch: got ${t.byteLength} bytes, expected ${D}.`);
	let k = t.subarray(h), A = T(k);
	if (A !== m) throw new i(`NEDW CRC32 checksum mismatch: got 0x${A.toString(16)}, expected 0x${m.toString(16)}.`);
	if (s === "fp32") {
		let e = new Float32Array(f), t = new DataView(k.buffer, k.byteOffset, k.byteLength);
		for (let n = 0; n < f; n++) {
			let r = t.getFloat32(n * 4, !0);
			if (!Number.isFinite(r)) throw new i(`Non-finite fp32 weight at index ${n}.`);
			e[n] = r;
		}
		return {
			version: a,
			dtype: s,
			modelKind: g,
			inputSize: _,
			width: l,
			depth: u,
			vectorSize: v,
			scaleSize: y,
			historyWindow: b,
			scaleResponse: S,
			paramCount: f,
			initialScale: p,
			initialRotationalScale: C,
			scaleCarryRatio: w,
			payloadCrc32: A,
			offsets: E,
			fp32: e
		};
	}
	let j = new Uint16Array(f), M = new Float32Array(f), N = new DataView(k.buffer, k.byteOffset, k.byteLength);
	for (let e = 0; e < f; e++) {
		let t = N.getUint16(e * 2, !0);
		j[e] = t;
		let n = O(t);
		if (!Number.isFinite(n)) throw new i(`Non-finite fp16 weight at index ${e}.`);
		M[e] = n;
	}
	return {
		version: a,
		dtype: s,
		modelKind: g,
		inputSize: _,
		width: l,
		depth: u,
		vectorSize: v,
		scaleSize: y,
		historyWindow: b,
		scaleResponse: S,
		paramCount: f,
		initialScale: p,
		initialRotationalScale: C,
		scaleCarryRatio: w,
		payloadCrc32: A,
		offsets: E,
		fp32: M,
		fp16Bits: j
	};
}
async function M(e) {
	if (e instanceof ArrayBuffer || e instanceof Uint8Array) return j(e);
	let t = e instanceof URL ? e.href : e, n = await fetch(t);
	if (!n.ok) throw new i(`Failed to fetch weights from ${t}: HTTP ${n.status}`);
	return j(await n.arrayBuffer());
}
export { e as C, i as E, a as S, t as T, j as _, m as a, r as b, v as c, p as d, l as f, A as g, x as h, d as i, g as l, S as m, u as n, _ as o, C as p, b as r, f as s, y as t, h as u, M as v, s as w, n as x, o as y };

//# sourceMappingURL=weights-wyclCIpH.js.map