import { S as e, T as t, b as n, c as r, g as i, i as a, m as o, p as s } from "./weights-wyclCIpH.js";
// src/core/mesh/validate.ts
function c(e) {
	if (!Number.isFinite(e.density) || e.density <= 0) throw new n(`Cloth material density must be finite and > 0 (got ${e.density}).`);
	if (!Number.isFinite(e.triKe) || e.triKe < 0) throw new n(`Cloth material triKe must be finite and >= 0 (got ${e.triKe}).`);
	if (!Number.isFinite(e.triKa) || e.triKa < 0) throw new n(`Cloth material triKa must be finite and >= 0 (got ${e.triKa}).`);
	if (!Number.isFinite(e.edgeKe) || e.edgeKe < 0) throw new n(`Cloth material edgeKe must be finite and >= 0 (got ${e.edgeKe}).`);
	if (!Number.isFinite(e.friction) || e.friction < 0) throw new n(`Cloth material friction must be finite and >= 0 (got ${e.friction}).`);
	if (e.clothFriction !== void 0 && (!Number.isFinite(e.clothFriction) || e.clothFriction < 0)) throw new n(`Cloth material clothFriction must be >= 0 (got ${e.clothFriction}).`);
	if (e.dampingRate !== void 0 && (!Number.isFinite(e.dampingRate) || e.dampingRate < 0)) throw new n(`Cloth material dampingRate must be >= 0 (got ${e.dampingRate}).`);
	if (e.strainDamping !== void 0 && (!Number.isFinite(e.strainDamping) || e.strainDamping < 0)) throw new n(`Cloth material strainDamping must be >= 0 (got ${e.strainDamping}).`);
	if (e.contactRadius !== void 0 && (!Number.isFinite(e.contactRadius) || e.contactRadius < 0)) throw new n(`Cloth material contactRadius must be >= 0 (got ${e.contactRadius}).`);
}
function l(e) {
	if (!Number.isFinite(e.density) || e.density <= 0) throw new n(`SoftBody density must be finite and > 0 (got ${e.density}).`);
	if (!Number.isFinite(e.youngModulus) || e.youngModulus <= 0) throw new n(`SoftBody youngModulus must be finite and > 0 (got ${e.youngModulus}).`);
	if (!Number.isFinite(e.poissonRatio) || e.poissonRatio <= -1 || e.poissonRatio >= .4999) throw new n(`SoftBody poissonRatio must lie in (-1, 0.4999) (got ${e.poissonRatio}).`);
	if (!Number.isFinite(e.friction) || e.friction < 0) throw new n(`SoftBody friction must be finite and >= 0 (got ${e.friction}).`);
	if (e.clothFriction !== void 0 && (!Number.isFinite(e.clothFriction) || e.clothFriction < 0)) throw new n(`SoftBody clothFriction must be >= 0 (got ${e.clothFriction}).`);
	if (e.dampingRate !== void 0 && (!Number.isFinite(e.dampingRate) || e.dampingRate < 0)) throw new n(`SoftBody dampingRate must be >= 0 (got ${e.dampingRate}).`);
	if (e.strainDamping !== void 0 && (!Number.isFinite(e.strainDamping) || e.strainDamping < 0)) throw new n(`SoftBody strainDamping must be >= 0 (got ${e.strainDamping}).`);
	if (e.contactRadius !== void 0 && (!Number.isFinite(e.contactRadius) || e.contactRadius < 0)) throw new n(`SoftBody contactRadius must be >= 0 (got ${e.contactRadius}).`);
}
function u(e, t) {
	let n = [];
	(e.length % 3 != 0 || e.length === 0) && n.push({
		kind: "non_finite",
		elementIndex: 0,
		message: `positions length (${e.length}) must be a positive multiple of 3.`
	}), (t.length % 3 != 0 || t.length === 0) && n.push({
		kind: "degenerate_triangle",
		elementIndex: 0,
		message: `triangles length (${t.length}) must be a positive multiple of 3.`
	});
	let r = Math.floor(e.length / 3), i = Math.floor(t.length / 3);
	for (let t = 0; t < e.length && !(!Number.isFinite(e[t]) && (n.push({
		kind: "non_finite",
		elementIndex: Math.floor(t / 3),
		message: `Vertex ${Math.floor(t / 3)} has non-finite coordinate at component ${t % 3}.`
	}), n.length >= 32)); t++);
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = new Uint8Array(r);
	for (let c = 0; c < i; c++) {
		let i = t[c * 3], l = t[c * 3 + 1], u = t[c * 3 + 2];
		if (i >= r || l >= r || u >= r) {
			n.push({
				kind: "index_out_of_bounds",
				elementIndex: c,
				message: `Triangle ${c} references vertex index >= ${r} (${i}, ${l}, ${u}).`
			});
			continue;
		}
		if (i === l || l === u || u === i) {
			n.push({
				kind: "duplicate_vertex_index",
				elementIndex: c,
				message: `Triangle ${c} has duplicate vertex indices (${i}, ${l}, ${u}).`
			});
			continue;
		}
		let d = Math.min(i, l, u), f = Math.max(i, l, u), p = `${d},${i + l + u - d - f},${f}`, m = o.get(p);
		if (m !== void 0) {
			if (n.push({
				kind: "duplicate_triangle",
				elementIndex: c,
				message: `Triangle ${m} is repeated at index ${c}. Remove the duplicate face.`
			}), n.length >= 64) break;
			continue;
		}
		o.set(p, c), s[i] = 1, s[l] = 1, s[u] = 1;
		let h = e[l * 3] - e[i * 3], g = e[l * 3 + 1] - e[i * 3 + 1], _ = e[l * 3 + 2] - e[i * 3 + 2], v = e[u * 3] - e[i * 3], y = e[u * 3 + 1] - e[i * 3 + 1], b = e[u * 3 + 2] - e[i * 3 + 2], x = g * b - _ * y, S = _ * v - h * b, C = h * y - g * v, w = .5 * Math.hypot(x, S, C);
		w > 1e-12 || n.push({
			kind: "degenerate_triangle",
			elementIndex: c,
			message: `Triangle ${c} has degenerate rest area (${w}). Remove zero-area faces or weld duplicate vertices.`
		});
		let T = [
			[i, l],
			[l, u],
			[u, i]
		];
		for (let [e, t] of T) {
			let i = e < t ? e : t, o = e < t ? t : e, s = i * r + o, l = (a.get(s) ?? 0) + 1;
			a.set(s, l), l === 3 && n.push({
				kind: "non_manifold_edge",
				elementIndex: c,
				message: `Edge (${i}, ${o}) belongs to > 2 triangles (non-manifold cloth topology).`
			});
		}
		if (n.length >= 64) break;
	}
	if (n.length < 64) for (let e = 0; e < r && !(s[e] === 0 && (n.push({
		kind: "unreferenced_vertex",
		elementIndex: e,
		message: `Vertex ${e} is not referenced by any triangle (zero mass).`
	}), n.length >= 64)); e++);
	return {
		valid: n.length === 0,
		vertexCount: r,
		elementCount: i,
		issues: n
	};
}
function d(e, t) {
	let n = [];
	(e.length % 3 != 0 || e.length === 0) && n.push({
		kind: "non_finite",
		elementIndex: 0,
		message: `positions length (${e.length}) must be a positive multiple of 3.`
	}), (t.length % 4 != 0 || t.length === 0) && n.push({
		kind: "degenerate_tetrahedron",
		elementIndex: 0,
		message: `tetrahedra length (${t.length}) must be a positive multiple of 4.`
	});
	let r = Math.floor(e.length / 3), i = Math.floor(t.length / 4);
	for (let t = 0; t < e.length && !(!Number.isFinite(e[t]) && (n.push({
		kind: "non_finite",
		elementIndex: Math.floor(t / 3),
		message: `Vertex ${Math.floor(t / 3)} has non-finite coordinate at component ${t % 3}.`
	}), n.length >= 32)); t++);
	let a = new Uint8Array(r), o = /* @__PURE__ */ new Map();
	for (let s = 0; s < i; s++) {
		let i = t[s * 4], c = t[s * 4 + 1], l = t[s * 4 + 2], u = t[s * 4 + 3];
		if (i >= r || c >= r || l >= r || u >= r) {
			n.push({
				kind: "index_out_of_bounds",
				elementIndex: s,
				message: `Tetrahedron ${s} references vertex index >= ${r} (${i}, ${c}, ${l}, ${u}).`
			});
			continue;
		}
		if (i === c || i === l || i === u || c === l || c === u || l === u) {
			n.push({
				kind: "duplicate_vertex_index",
				elementIndex: s,
				message: `Tetrahedron ${s} has duplicate vertex indices (${i}, ${c}, ${l}, ${u}).`
			});
			continue;
		}
		let d = [
			i,
			c,
			l,
			u
		].sort((e, t) => e - t).join(","), f = o.get(d);
		if (f !== void 0) {
			if (n.push({
				kind: "duplicate_tetrahedron",
				elementIndex: s,
				message: `Tetrahedron ${s} duplicates tetrahedron ${f}. Remove the repeated volume element.`
			}), n.length >= 64) break;
			continue;
		}
		o.set(d, s), a[i] = 1, a[c] = 1, a[l] = 1, a[u] = 1;
		let p = e[c * 3] - e[i * 3], m = e[c * 3 + 1] - e[i * 3 + 1], h = e[c * 3 + 2] - e[i * 3 + 2], g = e[l * 3] - e[i * 3], _ = e[l * 3 + 1] - e[i * 3 + 1], v = e[l * 3 + 2] - e[i * 3 + 2], y = e[u * 3] - e[i * 3], b = e[u * 3 + 1] - e[i * 3 + 1], x = e[u * 3 + 2] - e[i * 3 + 2], S = _ * x - v * b, C = v * y - g * x, w = g * b - _ * y, T = (p * S + m * C + h * w) / 6;
		if (T < -1e-14 ? n.push({
			kind: "inverted_tetrahedron",
			elementIndex: s,
			message: `Tetrahedron ${s} has negative signed rest volume (${T.toExponential(3)}). Fix winding or set fixInvertedRestTets: true.`
		}) : T > 1e-14 || n.push({
			kind: "degenerate_tetrahedron",
			elementIndex: s,
			message: `Tetrahedron ${s} has near-zero rest volume (${T.toExponential(3)}).`
		}), n.length >= 64) break;
	}
	if (n.length < 64) for (let e = 0; e < r && !(a[e] === 0 && (n.push({
		kind: "unreferenced_vertex",
		elementIndex: e,
		message: `Vertex ${e} does not belong to any tetrahedron (zero mass).`
	}), n.length >= 64)); e++);
	return {
		valid: n.length === 0,
		vertexCount: r,
		elementCount: i,
		issues: n
	};
}
function f(t, n = "mesh") {
	if (!t.valid) {
		let r = t.issues.slice(0, 5).map((e) => `  - [${e.kind}] elem ${e.elementIndex}: ${e.message}`).join("\n");
		throw new e(`Invalid ${n} (${t.issues.length} issue${t.issues.length === 1 ? "" : "s"}):\n${r}`, t.issues);
	}
}
// src/core/mesh/topology.ts
function p(e, t) {
	let n = e.length / 2, r = new Uint32Array(t);
	r.fill(1);
	for (let t = 0; t < n; t++) {
		let n = e[t * 2], i = e[t * 2 + 1];
		r[n]++, r[i]++;
	}
	let i = new Uint32Array(t + 1);
	for (let e = 0; e < t; e++) i[e + 1] = i[e] + r[e];
	let a = new Uint32Array(i[t]), o = i.slice(0, t);
	for (let t = 0; t < n; t++) {
		let n = e[t * 2], r = e[t * 2 + 1];
		a[o[r]++] = n, a[o[n]++] = r;
	}
	for (let e = 0; e < t; e++) a[o[e]++] = e;
	for (let e = 0; e < t; e++) a.subarray(i[e], i[e + 1]).sort();
	return {
		rowPtr: i,
		colIndices: a
	};
}
function m(e, t, n) {
	let r = e.length / t, i = new Uint32Array(n);
	for (let t = 0; t < e.length; t++) i[e[t]]++;
	let a = new Uint32Array(n + 1);
	for (let e = 0; e < n; e++) a[e + 1] = a[e] + i[e];
	let o = new Uint32Array(a[n]), s = a.slice(0, n);
	for (let n = 0; n < r; n++) {
		let r = n * t;
		for (let n = 0; n < t; n++) {
			let t = e[r + n];
			o[s[t]++] = r + n;
		}
	}
	return {
		rowPtr: a,
		colIndices: o
	};
}
function h(e, t, n, r, i) {
	let a = e[t * 3], o = e[t * 3 + 1], s = e[t * 3 + 2], c = e[n * 3], l = e[n * 3 + 1], u = e[n * 3 + 2], d = e[r * 3], f = e[r * 3 + 1], p = e[r * 3 + 2], m = e[i * 3], h = e[i * 3 + 1], g = e[i * 3 + 2], _ = d - a, v = f - o, y = p - s, b = m - a, x = h - o, S = g - s, C = m - c, w = h - l, T = g - u, E = d - c, D = f - l, O = p - u, k = v * S - y * x, A = y * b - _ * S, j = _ * x - v * b, M = w * O - T * D, N = T * E - C * O, P = C * D - w * E, F = m - d, I = h - f, L = g - p, R = Math.hypot(k, A, j), z = Math.hypot(M, N, P), B = Math.hypot(F, I, L);
	if (R < 1e-6 || z < 1e-6 || B < 1e-6) return 0;
	let V = k / R, H = A / R, U = j / R, W = M / z, G = N / z, K = P / z, q = F / B, J = I / B, Y = L / B, X = H * K - U * G, Z = U * W - V * K, Q = V * G - H * W, $ = V * W + H * G + U * K, ee = q * X + J * Z + Y * Q;
	return Math.atan2(ee, $);
}
function g(e, t, n = !1) {
	let r = u(e, t);
	f(r, "cloth mesh");
	let i = r.vertexCount, a = r.elementCount, o = new Uint32Array(t), s = new Float32Array(a * 4), c = new Float32Array(a), l = new Float32Array(i), d = /* @__PURE__ */ new Map();
	for (let t = 0; t < a; t++) {
		let n = o[t * 3], r = o[t * 3 + 1], a = o[t * 3 + 2], u = e[r * 3] - e[n * 3], f = e[r * 3 + 1] - e[n * 3 + 1], p = e[r * 3 + 2] - e[n * 3 + 2], m = e[a * 3] - e[n * 3], h = e[a * 3 + 1] - e[n * 3 + 1], g = e[a * 3 + 2] - e[n * 3 + 2], _ = f * g - p * h, v = p * m - u * g, y = u * h - f * m, b = Math.hypot(_, v, y), x = .5 * b;
		c[t] = x;
		let S = x / 3;
		l[n] += S, l[r] += S, l[a] += S;
		let C = Math.hypot(u, f, p), w = u / C, T = f / C, E = p / C, D = _ / b, O = v / b, k = y / b, A = O * E - k * T, j = k * w - D * E, M = D * T - O * w, N = Math.hypot(A, j, M);
		A /= N, j /= N, M /= N;
		let P = w * u + T * f + E * p, F = w * m + T * h + E * g, I = A * u + j * f + M * p, L = A * m + j * h + M * g, R = 1 / (P * L - F * I);
		s[t * 4] = L * R, s[t * 4 + 1] = -F * R, s[t * 4 + 2] = -I * R, s[t * 4 + 3] = P * R;
		let z = [
			[n, r],
			[r, a],
			[a, n]
		];
		for (let [e, n] of z) {
			let r = e < n ? e : n, a = e < n ? n : e, o = r * i + a, s = d.get(o);
			s === void 0 ? d.set(o, [
				r,
				a,
				t,
				-1
			]) : s[3] = t;
		}
	}
	let p = Array.from(d.values()).sort((e, t) => e[0] === t[0] ? e[1] - t[1] : e[0] - t[0]), m = p.length, g = new Uint32Array(m * 2), _ = new Float32Array(m), v = [];
	for (let t = 0; t < m; t++) {
		let [n, r, i, a] = p[t];
		g[t * 2] = n, g[t * 2 + 1] = r;
		let s = Math.hypot(e[r * 3] - e[n * 3], e[r * 3 + 1] - e[n * 3 + 1], e[r * 3 + 2] - e[n * 3 + 2]);
		if (_[t] = s, a >= 0) {
			let e = (e) => {
				let t = o[e * 3], i = o[e * 3 + 1], a = o[e * 3 + 2];
				return t !== n && t !== r ? t : i !== n && i !== r ? i : a;
			}, t = e(i), c = e(a);
			v.push([
				t,
				c,
				n,
				r,
				s
			]);
		}
	}
	let y = v.length, b = new Uint32Array(y * 4), x = new Float32Array(y), S = new Float32Array(y);
	for (let t = 0; t < y; t++) {
		let [r, i, a, o, s] = v[t];
		b[t * 4] = r, b[t * 4 + 1] = i, b[t * 4 + 2] = a, b[t * 4 + 3] = o, x[t] = s, S[t] = n ? h(e, r, i, a, o) : 0;
	}
	return {
		numVertices: i,
		numFaces: a,
		numEdges: m,
		numHinges: y,
		faces: o,
		edges: g,
		restEdgeLength: _,
		hinges: b,
		hingeRestLength: x,
		hingeRestAngle: S,
		dmInv: s,
		faceArea: c,
		vertexArea: l,
		graphEdges: g
	};
}
function _(e, t, n, r, i, a, o, s, c) {
	let l = i * c - a * s, u = -(r * c - a * o), d = r * s - i * o, f = e * l + t * u + n * d, p = 1 / f, m = -(t * c - n * s), h = e * c - n * o, g = -(e * s - t * o), _ = t * a - n * i, v = -(e * a - n * r), y = e * i - t * r;
	return [
		f,
		l * p,
		m * p,
		_ * p,
		u * p,
		h * p,
		v * p,
		d * p,
		g * p,
		y * p
	];
}
function v(e, t, n = !1) {
	let r = new Uint32Array(t), i = Math.floor(r.length / 4), a = Math.floor(e.length / 3);
	if (n) for (let t = 0; t < i; t++) {
		let n = r[t * 4], i = r[t * 4 + 1], o = r[t * 4 + 2], s = r[t * 4 + 3];
		if (n >= a || i >= a || o >= a || s >= a) continue;
		let c = e[i * 3] - e[n * 3], l = e[i * 3 + 1] - e[n * 3 + 1], u = e[i * 3 + 2] - e[n * 3 + 2], d = e[o * 3] - e[n * 3], f = e[o * 3 + 1] - e[n * 3 + 1], p = e[o * 3 + 2] - e[n * 3 + 2], m = e[s * 3] - e[n * 3], h = e[s * 3 + 1] - e[n * 3 + 1], g = e[s * 3 + 2] - e[n * 3 + 2];
		c * (f * g - p * h) + l * (p * m - d * g) + u * (d * h - f * m) < 0 && (r[t * 4 + 1] = o, r[t * 4 + 2] = i);
	}
	f(d(e, r), "tetrahedral mesh");
	let o = new Float32Array(i * 9), s = new Float32Array(i), c = new Float32Array(a), l = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), p = [
		[
			0,
			2,
			1
		],
		[
			0,
			3,
			2
		],
		[
			0,
			1,
			3
		],
		[
			1,
			2,
			3
		]
	], m = [
		[0, 1],
		[0, 2],
		[0, 3],
		[1, 2],
		[1, 3],
		[2, 3]
	];
	for (let t = 0; t < i; t++) {
		let n = [
			r[t * 4],
			r[t * 4 + 1],
			r[t * 4 + 2],
			r[t * 4 + 3]
		], i = n[0], d = n[1], f = n[2], h = n[3], g = e[d * 3] - e[i * 3], v = e[d * 3 + 1] - e[i * 3 + 1], y = e[d * 3 + 2] - e[i * 3 + 2], b = e[f * 3] - e[i * 3], x = e[f * 3 + 1] - e[i * 3 + 1], S = e[f * 3 + 2] - e[i * 3 + 2], [C, w, T, E, D, O, k, A, j, M] = _(g, b, e[h * 3] - e[i * 3], v, x, e[h * 3 + 1] - e[i * 3 + 1], y, S, e[h * 3 + 2] - e[i * 3 + 2]), N = C / 6;
		s[t] = N;
		let P = N * .25;
		c[i] += P, c[d] += P, c[f] += P, c[h] += P;
		let F = t * 9;
		o[F] = w, o[F + 1] = T, o[F + 2] = E, o[F + 3] = D, o[F + 4] = O, o[F + 5] = k, o[F + 6] = A, o[F + 7] = j, o[F + 8] = M;
		for (let [e, t, r] of p) {
			let i = n[e], a = n[t], o = n[r], s = [
				i,
				a,
				o
			].sort((e, t) => e - t), c = `${s[0]}_${s[1]}_${s[2]}`, u = l.get(c);
			u === void 0 ? l.set(c, {
				tri: [
					i,
					a,
					o
				],
				count: 1
			}) : u.count++;
		}
		for (let [e, t] of m) {
			let r = n[e], i = n[t], o = r < i ? r : i, s = r < i ? i : r, c = o * a + s;
			u.has(c) || u.set(c, [o, s]);
		}
	}
	let h = [], g = new Uint8Array(a), v = /* @__PURE__ */ new Map();
	for (let e of l.values()) if (e.count === 1) {
		let [t, n, r] = e.tri;
		h.push(e.tri), g[t] = 1, g[n] = 1, g[r] = 1;
		let i = [
			[t, n],
			[n, r],
			[r, t]
		];
		for (let [e, t] of i) {
			let n = e < t ? e : t, r = e < t ? t : e, i = n * a + r;
			v.has(i) || v.set(i, [n, r]);
		}
	}
	let y = new Uint32Array(h.length * 3);
	for (let e = 0; e < h.length; e++) y[e * 3] = h[e][0], y[e * 3 + 1] = h[e][1], y[e * 3 + 2] = h[e][2];
	let b = Array.from(v.values()).sort((e, t) => e[0] === t[0] ? e[1] - t[1] : e[0] - t[0]), x = new Uint32Array(b.length * 2);
	for (let e = 0; e < b.length; e++) x[e * 2] = b[e][0], x[e * 2 + 1] = b[e][1];
	let S = [];
	for (let e = 0; e < a; e++) g[e] && S.push(e);
	let C = Array.from(u.values()).sort((e, t) => e[0] === t[0] ? e[1] - t[1] : e[0] - t[0]), w = new Uint32Array(C.length * 2);
	for (let e = 0; e < C.length; e++) w[e * 2] = C[e][0], w[e * 2 + 1] = C[e][1];
	return {
		numVertices: a,
		numTets: i,
		numSurfaceFaces: h.length,
		numSurfaceEdges: b.length,
		tets: r,
		tetDmInv: o,
		tetVolume: s,
		vertexVolume: c,
		surfaceFaces: y,
		surfaceEdges: x,
		surfaceVertexIds: new Uint32Array(S),
		graphEdges: w
	};
}
// src/core/stepCount.ts
function y(e) {
	if (!Number.isSafeInteger(e)) throw new n(`Substep count must be a safe integer (got ${e}).`);
}
// src/core/gpu/deviceUtils.ts
async function b() {
	let e = (typeof navigator < "u" ? navigator : void 0)?.gpu;
	if (!e) return {
		webgpu: !1,
		shaderF16: !1,
		maxStorageBuffersPerShaderStage: 0,
		maxBufferSize: 0,
		maxComputeWorkgroupStorageSize: 0
	};
	try {
		let t = await e.requestAdapter({ powerPreference: "high-performance" });
		if (!t) return {
			webgpu: !1,
			shaderF16: !1,
			maxStorageBuffersPerShaderStage: 0,
			maxBufferSize: 0,
			maxComputeWorkgroupStorageSize: 0
		};
		let n = t.info;
		return {
			webgpu: !0,
			shaderF16: t.features.has("shader-f16"),
			maxStorageBuffersPerShaderStage: t.limits.maxStorageBuffersPerShaderStage,
			maxBufferSize: t.limits.maxBufferSize,
			maxComputeWorkgroupStorageSize: t.limits.maxComputeWorkgroupStorageSize,
			adapterInfo: n ? {
				vendor: n.vendor ?? "",
				architecture: n.architecture ?? "",
				device: n.device ?? "",
				description: n.description ?? ""
			} : void 0
		};
	} catch {
		return {
			webgpu: !1,
			shaderF16: !1,
			maxStorageBuffersPerShaderStage: 0,
			maxBufferSize: 0,
			maxComputeWorkgroupStorageSize: 0
		};
	}
}
async function x(e) {
	let n = (typeof navigator < "u" ? navigator : void 0)?.gpu;
	if (!n) throw new t("navigator.gpu is not available in this browser/runtime.");
	let r = await n.requestAdapter({ powerPreference: "high-performance" });
	if (!r) throw new t("No WebGPU GPUAdapter could be acquired.");
	let i = r.features.has("shader-f16"), a = [];
	e && i && a.push("shader-f16");
	let o = await r.requestDevice({ requiredFeatures: a });
	return {
		device: o,
		supportsF16: o.features.has("shader-f16")
	};
}
var S = 113672;
function C(e) {
	if (e.length !== 113574) throw Error(`packWeightsForGpu expected deformable-v1 weights of length ${a}, got ${e.length}.`);
	let t = new Float32Array(S);
	t.set(e.subarray(0, o.dir2W), 0);
	let n = [
		[
			o.inputEnc0W,
			96,
			9
		],
		[
			o.inputEnc2W,
			96,
			96
		],
		[
			o.projW,
			96,
			96
		],
		[
			o.mlp2W,
			96,
			384
		],
		[
			o.dir0W,
			96,
			96
		]
	];
	for (let [r, i, a] of n) for (let n = 0; n < i; n++) for (let o = 0; o < a; o++) t[r + o * i + n] = e[r + n * a + o];
	let r = o.mlp0W;
	for (let n = 0; n < 4; n++) for (let i = 0; i < 96; i++) for (let a = 0; a < 96; a++) {
		let o = n * 96 + a;
		t[r + n * 9216 + i * 96 + a] = e[r + o * 96 + i];
	}
	let i = o.dir2W;
	for (let n = 0; n < 96; n++) t[i + n * 4 + 0] = e[i + 0 + n], t[i + n * 4 + 1] = e[i + 96 + n], t[i + n * 4 + 2] = e[i + 192 + n], t[i + n * 4 + 3] = 0;
	t[104064] = e[o.dir2B + 0], t[104065] = e[o.dir2B + 1], t[104066] = e[o.dir2B + 2], t[104067] = 0;
	for (let n = 0; n < 96; n++) for (let r = 0; r < 96; r++) t[104068 + r * 96 + n] = e[o.scale0W + n * 96 + r];
	t.set(e.subarray(o.scale0B, o.scale0B + 96), 113284);
	for (let n = 0; n < 3; n++) for (let r = 0; r < 96; r++) t[113380 + r * 3 + n] = e[o.scale2W + n * 96 + r];
	return t[113668] = e[o.scale2B + 0], t[113669] = e[o.scale2B + 1], t[113670] = e[o.scale2B + 2], t[113671] = 0, t;
}
function w(e) {
	let t = C(e);
	return i(t);
}
function T(e) {
	let t = new Float32Array(r);
	t.set(e);
	let n = s, i = [
		[
			n.inputEnc0W,
			192,
			42
		],
		[
			n.inputEnc2W,
			192,
			192
		],
		[
			n.projW,
			192,
			192
		],
		[
			n.mlp0W,
			768,
			192
		],
		[
			n.mlp2W,
			192,
			768
		],
		[
			n.dir0W,
			192,
			192
		],
		[
			n.scale0W,
			192,
			192
		]
	];
	for (let [n, r, a] of i) for (let i = 0; i < r; i++) {
		let o = n + i * a;
		for (let s = 0; s < a; s++) t[n + s * r + i] = e[o + s];
	}
	return t;
}
var E = 114051;
function D(e) {
	let t = new Float32Array(E * 4), n = s, r = (n, r, i, a) => {
		let o = Math.ceil(a / 4);
		for (let s = 0; s < o; s++) {
			let o = s * 4;
			for (let c = 0; c < i; c++) {
				let l = (n + s * i + c) * 4, u = r + c * a;
				for (let n = 0; n < 4; n++) {
					let r = o + n;
					t[l + n] = r < a ? e[u + r] : 0;
				}
			}
		}
	}, a = (n, r, i) => {
		t.set(e.subarray(r, r + i), n * 4);
	};
	r(0, n.inputEnc0W, 192, 42), a(2112, n.inputEnc0B, 192), r(2160, n.inputEnc2W, 192, 192), a(11376, n.inputEnc2B, 192), a(11424, n.norm1W, 192), a(11472, n.norm1B, 192), r(11520, n.projW, 192, 192), a(20736, n.projB, 192), a(20784, n.norm2W, 192), a(20832, n.norm2B, 192);
	for (let r = 0; r < 48; r++) {
		let i = r * 4;
		for (let a = 0; a < 4; a++) for (let o = 0; o < 192; o++) {
			let s = o * 4 + a, c = (20880 + (r * 4 + a) * 192 + o) * 4, l = n.mlp0W + s * 192 + i;
			t[c + 0] = e[l + 0], t[c + 1] = e[l + 1], t[c + 2] = e[l + 2], t[c + 3] = e[l + 3];
		}
	}
	a(57744, n.mlp0B, 768), r(57936, n.mlp2W, 192, 768), a(94800, n.mlp2B, 192), a(94848, n.outNormW, 192), a(94896, n.outNormB, 192), r(94944, n.dir0W, 192, 192), a(104160, n.dir0B, 192);
	for (let r = 0; r < 192; r++) {
		let i = (104208 + r) * 4;
		t[i + 0] = e[n.dir2W + 0 + r], t[i + 1] = e[n.dir2W + 192 + r], t[i + 2] = e[n.dir2W + 384 + r], t[i + 3] = e[n.dir2W + 576 + r];
		let a = (104400 + r) * 4;
		t[a + 0] = e[n.dir2W + 768 + r], t[a + 1] = e[n.dir2W + 960 + r];
	}
	a(104592, n.dir2B, 6), r(104594, n.scale0W, 192, 192), a(113810, n.scale0B, 192);
	for (let r = 0; r < 192; r++) {
		let i = (113858 + r) * 4;
		t[i + 0] = e[n.scale2W + 0 + r], t[i + 1] = e[n.scale2W + 192 + r];
	}
	return a(114050, n.scale2B, 2), i(t);
}
function O(e) {
	let t = e + 3 & -4;
	return Math.max(16, t);
}
function k(e, t, n, r = 0) {
	return e.createBuffer({
		label: t,
		size: O(n),
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC | r
	});
}
function A(e, t, n, r = 0) {
	let i = O(n.byteLength), a = e.createBuffer({
		label: t,
		size: i,
		usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC | r,
		mappedAtCreation: !0
	});
	return new Uint8Array(a.getMappedRange()).set(new Uint8Array(n.buffer, n.byteOffset, n.byteLength)), a.unmap(), a;
}
export { l as _, D as a, b as c, g as d, p as f, u as g, c as h, T as i, x as l, m, k as n, C as o, v as p, A as r, w as s, O as t, y as u, d as v };

//# sourceMappingURL=deviceUtils-BSPCwQ36.js.map