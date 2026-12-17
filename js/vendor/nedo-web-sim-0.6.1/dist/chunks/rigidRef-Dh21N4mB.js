import { m as e, r as t } from "./weights-wyclCIpH.js";
// src/core/cpu/energyRef.ts
function n(e, t) {
	let n = t + e;
	return {
		mu: e,
		bulk: n,
		slope: (n * (1e-10 - 1) - e) / 2e-10
	};
}
function r(e, t, n = !0) {
	let r = e / (2 * (1 + t)), i = e * t / ((1 + t) * (1 - 2 * t));
	return {
		mu: r,
		lam: n ? i + r : i
	};
}
function i(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m = 0, h = 0) {
	let g = e[n * 3] - e[t * 3], _ = e[n * 3 + 1] - e[t * 3 + 1], v = e[n * 3 + 2] - e[t * 3 + 2], y = e[r * 3] - e[t * 3], b = e[r * 3 + 1] - e[t * 3 + 1], x = e[r * 3 + 2] - e[t * 3 + 2], S = g * i + y * o, C = _ * i + b * o, w = v * i + x * o, T = g * a + y * s, E = _ * a + b * s, D = v * a + x * s, O = C * D - w * E, k = w * T - S * D, A = S * E - C * T, j = O * O + k * k + A * A, M = Math.sqrt(Math.max(j, 1e-20)), N = S * S + C * C + w * w + T * T + E * E + D * D, P = .5 * l * (N - 2 * M) + .5 * u * (M - 1) * (M - 1);
	j < 1e-20 && (P += d * (j - 1e-20));
	let F = c * P, I = 0, L = 0, R = 0, z = 1;
	if (p && m > 0 && h > 0) {
		let e = p[n * 3] - p[t * 3], d = p[n * 3 + 1] - p[t * 3 + 1], f = p[n * 3 + 2] - p[t * 3 + 2], g = p[r * 3] - p[t * 3], _ = p[r * 3 + 1] - p[t * 3 + 1], v = p[r * 3 + 2] - p[t * 3 + 2], y = e * i + g * o, b = d * i + _ * o, x = f * i + v * o, O = e * a + g * s, k = d * a + _ * s, A = f * a + v * s, j = .5 * (S * S + C * C + w * w - (y * y + b * b + x * x)), M = .5 * (T * T + E * E + D * D - (O * O + k * k + A * A)), P = .5 * (S * T + C * E + w * D - (y * O + b * k + x * A)), B = Math.sqrt(j * j + M * M + 2 * P * P);
		if (B > 6) {
			let e = 6 / B;
			j *= e, M *= e, P *= e;
		}
		let V = Math.sqrt(N);
		V > 4 && (z = 4 / V);
		let H = j + M, U = c * m * h;
		F += U * (l * (j * j + M * M + 2 * P * P) + .5 * u * H * H), I = U * (2 * l * j + u * H) * z, L = U * (2 * l * M + u * H) * z, R = U * (2 * l * P) * z;
	}
	if (f) {
		let e = j < 1e-20 ? d : (u * (M - 1) - l) / (2 * M), p = E * A - D * k, m = D * O - T * A, h = T * k - E * O, g = k * w - A * C, _ = A * S - O * w, v = O * C - k * S, y = c * (l * S + 2 * e * p) + S * I + T * R, b = c * (l * C + 2 * e * m) + C * I + E * R, x = c * (l * w + 2 * e * h) + w * I + D * R, N = c * (l * T + 2 * e * g) + S * R + T * L, P = c * (l * E + 2 * e * _) + C * R + E * L, F = c * (l * D + 2 * e * v) + w * R + D * L, z = y * i + N * a, B = b * i + P * a, V = x * i + F * a, H = y * o + N * s, U = b * o + P * s, W = x * o + F * s;
		f[t * 3] += -z - H, f[t * 3 + 1] += -B - U, f[t * 3 + 2] += -V - W, f[n * 3] += z, f[n * 3 + 1] += B, f[n * 3 + 2] += V, f[r * 3] += H, f[r * 3 + 1] += U, f[r * 3 + 2] += W;
	}
	return F;
}
function a(e, t, n, r, i, a, o = 0, s) {
	let c = e[t * 3], l = e[t * 3 + 1], u = e[t * 3 + 2], d = e[n * 3], f = e[n * 3 + 1], p = e[n * 3 + 2], m = e[r * 3], h = e[r * 3 + 1], g = e[r * 3 + 2], _ = e[i * 3], v = e[i * 3 + 1], y = e[i * 3 + 2], b = m - c, x = h - l, S = g - u, C = _ - c, w = v - l, T = y - u, E = _ - d, D = v - f, O = y - p, k = m - d, A = h - f, j = g - p, M = x * T - S * w, N = S * C - b * T, P = b * w - x * C, F = D * j - O * A, I = O * k - E * j, L = E * A - D * k, R = _ - m, z = v - h, B = y - g, V = Math.hypot(M, N, P), H = Math.hypot(F, I, L), U = Math.hypot(R, z, B);
	if (V < 1e-6 || H < 1e-6 || U < 1e-6) return 0;
	let W = M / V, G = N / V, K = P / V, q = F / H, J = I / H, Y = L / H, X = R / U, Z = z / U, Q = B / U, $ = G * Y - K * J, ee = K * q - W * Y, te = W * J - G * q, ne = W * q + G * J + K * Y, re = X * $ + Z * ee + Q * te, ie = Math.atan2(re, ne) - o;
	o !== 0 && (ie -= 2 * Math.PI * Math.round(ie / (2 * Math.PI)));
	let ae = .5 * a * ie * ie;
	if (s) {
		let e = a * ie / (ne * ne + re * re), o = -re * e, c = ne * e, l = o * q + c * (J * Q - Y * Z), u = o * J + c * (Y * X - q * Q), d = o * Y + c * (q * Z - J * X), f = W * l + G * u + K * d, p = (l - W * f) / V, m = (u - G * f) / V, h = (d - K * f) / V, g = o * W + c * (Z * K - Q * G), _ = o * G + c * (Q * W - X * K), v = o * K + c * (X * G - Z * W), y = q * g + J * _ + Y * v, M = (g - q * y) / H, N = (_ - J * y) / H, P = (v - Y * y) / H, F = c * $, I = c * ee, L = c * te, R = X * F + Z * I + Q * L, z = (F - X * R) / U, B = (I - Z * R) / U, ae = (L - Q * R) / U, oe = w * h - T * m, se = T * p - C * h, ce = C * m - w * p, le = m * S - h * x, ue = h * b - p * S, de = p * x - m * b, fe = A * P - j * N, pe = j * M - k * P, me = k * N - A * M, he = N * O - P * D, ge = P * E - M * O, _e = M * D - N * E;
		s[t * 3] += -oe - le, s[t * 3 + 1] += -se - ue, s[t * 3 + 2] += -ce - de, s[n * 3] += -fe - he, s[n * 3 + 1] += -pe - ge, s[n * 3 + 2] += -me - _e, s[r * 3] += oe + he - z, s[r * 3 + 1] += se + ge - B, s[r * 3 + 2] += ce + _e - ae, s[i * 3] += le + fe + z, s[i * 3 + 1] += ue + pe + B, s[i * 3 + 2] += de + me + ae;
	}
	return ae;
}
function o(e, t, n, r, i, a, o, s, c, l, u, d, f = 0, p = 0, m = 0) {
	let h = e[n * 3] - e[t * 3], g = e[n * 3 + 1] - e[t * 3 + 1], _ = e[n * 3 + 2] - e[t * 3 + 2], v = e[r * 3] - e[t * 3], y = e[r * 3 + 1] - e[t * 3 + 1], b = e[r * 3 + 2] - e[t * 3 + 2], x = e[i * 3] - e[t * 3], S = e[i * 3 + 1] - e[t * 3 + 1], C = e[i * 3 + 2] - e[t * 3 + 2], w = a[o], T = a[o + 1], E = a[o + 2], D = a[o + 3], O = a[o + 4], k = a[o + 5], A = a[o + 6], j = a[o + 7], M = a[o + 8], N = h * w + v * D + x * A, P = g * w + y * D + S * A, F = _ * w + b * D + C * A, I = h * T + v * O + x * j, L = g * T + y * O + S * j, R = _ * T + b * O + C * j, z = h * E + v * k + x * M, B = g * E + y * k + S * M, V = _ * E + b * k + C * M, H = L * V - R * B, U = R * z - I * V, W = I * B - L * z, G = B * F - V * P, K = V * N - z * F, q = z * P - B * N, J = P * R - F * L, Y = F * I - N * R, X = N * L - P * I, Z = N * H + P * U + F * W, Q = Z - 1 - c / l, $ = N * N + P * P + F * F + I * I + L * L + R * R + z * z + B * B + V * V, ee = .5 * c * ($ - 3) + .5 * l * Q * Q - .5 * c * c / l, te = l * Q;
	if (m > 0 && Z < m) {
		let e = 4 * Math.max(l, c), t = Z - m;
		ee += .5 * e * t * t, te += e * t;
	}
	let ne = 0, re = 0, ie = 0, ae = 0, oe = 0, se = 0;
	if (d && f > 0 && p > 0) {
		let e = d[n * 3] - d[t * 3], a = d[n * 3 + 1] - d[t * 3 + 1], o = d[n * 3 + 2] - d[t * 3 + 2], s = d[r * 3] - d[t * 3], u = d[r * 3 + 1] - d[t * 3 + 1], m = d[r * 3 + 2] - d[t * 3 + 2], h = d[i * 3] - d[t * 3], g = d[i * 3 + 1] - d[t * 3 + 1], _ = d[i * 3 + 2] - d[t * 3 + 2], v = e * w + s * D + h * A, y = a * w + u * D + g * A, b = o * w + m * D + _ * A, x = e * T + s * O + h * j, S = a * T + u * O + g * j, C = o * T + m * O + _ * j, H = e * E + s * k + h * M, U = a * E + u * k + g * M, W = o * E + m * k + _ * M, G = .5 * (N * N + P * P + F * F - (v * v + y * y + b * b)), K = .5 * (I * I + L * L + R * R - (x * x + S * S + C * C)), q = .5 * (z * z + B * B + V * V - (H * H + U * U + W * W)), J = .5 * (N * I + P * L + F * R - (v * x + y * S + b * C)), Y = .5 * (N * z + P * B + F * V - (v * H + y * U + b * W)), X = .5 * (I * z + L * B + R * V - (x * H + S * U + C * W)), Z = G * G + K * K + q * q + 2 * (J * J + Y * Y + X * X), Q = Math.sqrt(Z);
		if (Q > 6) {
			let e = 6 / Q;
			G *= e, K *= e, q *= e, J *= e, Y *= e, X *= e, Z = 36;
		}
		let $ = Math.sqrt(N * N + P * P + F * F + I * I + L * L + R * R + z * z + B * B + V * V), te = $ > 5 ? 5 / $ : 1, ce = G + K + q, le = f * p;
		ee += le * (c * Z + .5 * l * ce * ce);
		let ue = 2 * c, de = le * te;
		ne = de * (ue * G + l * ce), re = de * (ue * K + l * ce), ie = de * (ue * q + l * ce), ae = ue * J * de, oe = ue * Y * de, se = ue * X * de;
	}
	let ce = s * ee;
	if (u) {
		let e = c * N + te * H + N * ne + I * ae + z * oe, a = c * P + te * U + P * ne + L * ae + B * oe, o = c * F + te * W + F * ne + R * ae + V * oe, l = c * I + te * G + N * ae + I * re + z * se, d = c * L + te * K + P * ae + L * re + B * se, f = c * R + te * q + F * ae + R * re + V * se, p = c * z + te * J + N * oe + I * se + z * ie, m = c * B + te * Y + P * oe + L * se + B * ie, h = c * V + te * X + F * oe + R * se + V * ie, g = s * (e * w + l * T + p * E), _ = s * (a * w + d * T + m * E), v = s * (o * w + f * T + h * E), y = s * (e * D + l * O + p * k), b = s * (a * D + d * O + m * k), x = s * (o * D + f * O + h * k), S = s * (e * A + l * j + p * M), C = s * (a * A + d * j + m * M), Z = s * (o * A + f * j + h * M);
		u[t * 3] += -g - y - S, u[t * 3 + 1] += -_ - b - C, u[t * 3 + 2] += -v - x - Z, u[n * 3] += g, u[n * 3 + 1] += _, u[n * 3 + 2] += v, u[r * 3] += y, u[r * 3 + 1] += b, u[r * 3 + 2] += x, u[i * 3] += S, u[i * 3 + 1] += C, u[i * 3 + 2] += Z;
	}
	return ce;
}
function s(e, t, n) {
	let r = t - e;
	if (!(r > 0)) return {
		energy: 0,
		load: 0
	};
	let i = 2 * t;
	if (r <= i) {
		let e = r / t * n * r;
		return {
			energy: e * r / 3,
			load: e
		};
	}
	let a = r - i, o = 2 * t, s = a / o, c = Math.tanh(s), l = s + Math.log(.5 * (1 + Math.exp(-2 * s))), u = 4 * n * t, d = 8 * n * t * t / 3, f = u + 4 * n * o * c;
	return {
		energy: d + u * a + 4 * n * o * o * l,
		load: f
	};
}
function c(e, t, n, r, i, a, o, s) {
	let c = e * r + t * i + n * a, l = e - c * r, u = t - c * i, d = n - c * a, f = Math.hypot(l, u, d);
	if (f <= 0 || o <= 0) return {
		energy: 0,
		gx: 0,
		gy: 0,
		gz: 0
	};
	let p, m;
	if (f < s) {
		let e = f / s;
		p = o * f * e * (1 - e / 3), m = o * e * (2 - e);
	} else p = o * (f - s / 3), m = o;
	let h = m / f, g = l * h, _ = u * h, v = d * h, y = g * r + _ * i + v * a;
	return g -= y * r, _ -= y * i, v -= y * a, {
		energy: p,
		gx: g,
		gy: _,
		gz: v
	};
}
function l(e, t, n, r, i, a, o) {
	let s = e[t * 3] - n, c = e[t * 3 + 1] - r, l = e[t * 3 + 2] - i;
	return o && (o[t * 3] += a * s, o[t * 3 + 1] += a * c, o[t * 3 + 2] += a * l), .5 * a * (s * s + c * c + l * l);
}
function u(e, t, n, r, i, a, o, s, c = 0, l = 0, u = 0, d) {
	let f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0;
	for (let i = 0; i < 4; i++) {
		let a = r[i];
		if (a <= 0) continue;
		let o = n[i] * 3;
		f += a * e[o], p += a * e[o + 1], m += a * e[o + 2], t && l > 0 && (h += a * t[o], g += a * t[o + 1], _ += a * t[o + 2]);
	}
	let v = f - i, y = p - a, b = m - o, x = s * v, S = s * y, C = s * b;
	if (t && l > 0 && u > 0) {
		let e = l * u;
		x += e * (f - h), S += e * (p - g), C += e * (m - _);
	}
	if (c > 0) {
		let e = Math.hypot(x, S, C);
		if (e > c) {
			let t = c / e;
			x *= t, S *= t, C *= t;
		}
	}
	if (d) for (let e = 0; e < 4; e++) {
		let t = r[e];
		if (t <= 0) continue;
		let i = n[e] * 3;
		d[i] += t * x, d[i + 1] += t * S, d[i + 2] += t * C;
	}
	return .5 * s * (v * v + y * y + b * b);
}
function d(e, t, n, r, i, a, o) {
	let s = e[t * 3] - e[n * 3] - i * (e[r * 3] - e[n * 3]), c = e[t * 3 + 1] - e[n * 3 + 1] - i * (e[r * 3 + 1] - e[n * 3 + 1]), l = e[t * 3 + 2] - e[n * 3 + 2] - i * (e[r * 3 + 2] - e[n * 3 + 2]);
	if (o) {
		let e = a * s, u = a * c, d = a * l;
		o[t * 3] += e, o[t * 3 + 1] += u, o[t * 3 + 2] += d;
		let f = -(1 - i);
		o[n * 3] += f * e, o[n * 3 + 1] += f * u, o[n * 3 + 2] += f * d;
		let p = -i;
		o[r * 3] += p * e, o[r * 3 + 1] += p * u, o[r * 3 + 2] += p * d;
	}
	return .5 * a * (s * s + c * c + l * l);
}
// src/core/cpu/nnRef.ts
var f = 11754943508222875e-54, p = .7071067811865475;
function m(e) {
	let t = e < 0 ? -1 : 1, n = Math.abs(e), r = 1 / (1 + .3275911 * n);
	return t * (1 - ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r - .284496736) * r + .254829592) * r * Math.exp(-n * n));
}
function h(e) {
	return e / (1 + Math.exp(-e));
}
function g(e) {
	return .5 * e * (1 + m(e * p));
}
function _(e) {
	return 10 * Math.tanh(e * .1);
}
function v(e, t = 1e-4, n = 1) {
	let r = Math.log(t), i = new Float32Array(n * 3);
	return i.fill(r), {
		lastGradient: new Float32Array(e * 3),
		lastUpdate: new Float32Array(e * 3),
		logScale: i
	};
}
function y(e, n, r, i, a, o, s, c = 96) {
	let l = 0;
	for (let t = 0; t < c; t++) l += e[n + t];
	let u = l / c, d = 0;
	for (let t = 0; t < c; t++) {
		let r = e[n + t] - u;
		d += r * r;
	}
	let f = 1 / Math.sqrt(d / c + t);
	for (let t = 0; t < c; t++) r[i + t] = (e[n + t] - u) * f * a[o + t] + a[s + t];
}
function b(e, t, n, r, i, a, o, s, c, l = "none", u, d = 0) {
	for (let f = 0; f < c; f++) {
		let c = i[o + f], p = a + f * s;
		for (let n = 0; n < s; n++) c += i[p + n] * e[t + n];
		l === "silu" ? c = h(c) : l === "gelu" ? c = g(c) : l === "tanh" && (c = Math.tanh(c)), u !== void 0 && (c += u[d + f]), n[r + f] = c;
	}
}
function x(t, n, r, i, a, o, s = 1, c, l = 2) {
	let u = i.length, d = new Float32Array(u * 3), p = new Float32Array(s), m = new Uint32Array(s), h = new Uint32Array(s);
	for (let e = 0; e < u; e++) {
		if (c && c[e] !== 0) continue;
		let t = o ? o[e] : 0;
		if (h[t]++, i[e] === 0) {
			let r = n[e * 3], i = n[e * 3 + 1], a = n[e * 3 + 2];
			if (Number.isFinite(r) && Number.isFinite(i) && Number.isFinite(a) && Math.abs(r) < 1e30 && Math.abs(i) < 1e30 && Math.abs(a) < 1e30) {
				m[t]++, d[e * 3] = r, d[e * 3 + 1] = i, d[e * 3 + 2] = a;
				let n = Math.max(Math.abs(r), Math.abs(i), Math.abs(a));
				n > p[t] && (p[t] = n);
			}
		}
	}
	let g = new Float64Array(s);
	for (let e = 0; e < u; e++) {
		if (i[e] !== 0 || c && c[e] !== 0) continue;
		let t = o ? o[e] : 0, n = p[t] > 0 ? p[t] : 1, r = d[e * 3] / n, a = d[e * 3 + 1] / n, s = d[e * 3 + 2] / n;
		g[t] += r * r + a * a + s * s;
	}
	let v = new Float32Array(s);
	for (let e = 0; e < s; e++) {
		let t = Math.max(m[e] * 3, 1), n = Math.max(g[e] / t, f);
		v[e] = Math.max(p[e] * Math.sqrt(n), f);
	}
	let x = new Float32Array(u * 9), S = new Float32Array(u * 96), C = new Float32Array(u * 96), w = /* @__PURE__ */ new Float32Array(96);
	for (let n = 0; n < u; n++) {
		if (c && c[n] !== 0) continue;
		let a = o ? o[n] : 0, s = v[a], l = i[n] !== 0, u = n * 9, p = n * 3, m = a * 3;
		for (let e = 0; e < 3; e++) {
			let t = Math.max(Math.exp(r.logScale[m + e]), f), n = d[p + e], i = l ? 0 : r.lastGradient[p + e], a = l ? 0 : r.lastUpdate[p + e];
			x[u + e] = _(n / s), x[u + 3 + e] = _(i / s), x[u + 6 + e] = _(a / t);
		}
		b(x, u, w, 0, t, e.inputEnc0W, e.inputEnc0B, 9, 96, "silu"), b(w, 0, S, n * 96, t, e.inputEnc2W, e.inputEnc2B, 96, 96, "none"), y(S, n * 96, C, n * 96, t, e.norm1W, e.norm1B, 96);
	}
	let T = new Float32Array(u * 96), E = new Float32Array(u * 96), D = new Float32Array(u * 3), O = new Float64Array(s * 96), k = /* @__PURE__ */ new Float32Array(96), A = /* @__PURE__ */ new Float32Array(96), j = /* @__PURE__ */ new Float32Array(384), M = /* @__PURE__ */ new Float32Array(96), N = /* @__PURE__ */ new Float32Array(96);
	for (let n = 0; n < u; n++) {
		if (c && c[n] !== 0) continue;
		let r = a.rowPtr[n], i = a.rowPtr[n + 1], s = 1 / Math.max(i - r, 1), l = n * 96;
		for (let e = r; e < i; e++) {
			let t = a.colIndices[e] * 96;
			for (let e = 0; e < 96; e++) T[l + e] += C[t + e];
		}
		for (let e = 0; e < 96; e++) T[l + e] *= s;
		b(T, l, k, 0, t, e.projW, e.projB, 96, 96, "none", S, l), y(k, 0, A, 0, t, e.norm2W, e.norm2B, 96), b(A, 0, j, 0, t, e.mlp0W, e.mlp0B, 96, 384, "gelu"), b(j, 0, M, 0, t, e.mlp2W, e.mlp2B, 384, 96, "none", k, 0), y(M, 0, E, l, t, e.outNormW, e.outNormB, 96);
		let u = (o ? o[n] : 0) * 96;
		for (let e = 0; e < 96; e++) O[u + e] += E[l + e];
		b(E, l, N, 0, t, e.dir0W, e.dir0B, 96, 96, "silu"), b(N, 0, D, n * 3, t, e.dir2W, e.dir2B, 96, 3, "tanh");
	}
	let P = new Float32Array(s * 96), F = new Float32Array(s * 3), I = /* @__PURE__ */ new Float32Array(96), L = /* @__PURE__ */ new Float32Array(3);
	for (let n = 0; n < s; n++) {
		if (h[n] === 0) {
			F[n * 3] = r.logScale[n * 3], F[n * 3 + 1] = r.logScale[n * 3 + 1], F[n * 3 + 2] = r.logScale[n * 3 + 2];
			continue;
		}
		let i = 1 / Math.max(h[n], 1), a = n * 96;
		for (let e = 0; e < 96; e++) P[a + e] = O[a + e] * i;
		b(P, a, I, 0, t, e.scale0W, e.scale0B, 96, 96, "silu"), b(I, 0, L, 0, t, e.scale2W, e.scale2B, 96, 3, "none");
		let o = Math.max(-20, Math.min(2, l));
		for (let e = 0; e < 3; e++) {
			let t = L[e], i = r.logScale[n * 3 + e];
			if (!Number.isFinite(t) || !Number.isFinite(i)) {
				let t = Number.isFinite(i) ? i : -9;
				F[n * 3 + e] = Math.min(o, Math.max(t, -20));
			} else {
				let r = 2 * Math.tanh(t * .5) - 1;
				F[n * 3 + e] = Math.min(o, Math.max(i + r, -20));
			}
		}
	}
	let R = new Float32Array(u * 3);
	for (let e = 0; e < u; e++) {
		if (c && c[e] !== 0) continue;
		let t = (o ? o[e] : 0) * 3;
		R[e * 3] = Math.exp(F[t]) * D[e * 3], R[e * 3 + 1] = Math.exp(F[t + 1]) * D[e * 3 + 1], R[e * 3 + 2] = Math.exp(F[t + 2]) * D[e * 3 + 2];
	}
	return {
		features: x,
		h0: S,
		v: C,
		mean: T,
		normalized: E,
		pooled: P,
		direction: D,
		nextLogScale: F,
		update: R,
		rawGradient: d,
		groupGradRms: v
	};
}
// src/core/cpu/rigidContacts.ts
function S(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function C(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function w(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function T(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function E(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function D(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
function O(e) {
	return Math.hypot(e[0], e[1], e[2]);
}
function k(e, t) {
	let n = Math.hypot(e[0], e[1], e[2]);
	if (n > 1e-7) {
		let t = 1 / n;
		return [
			e[0] * t,
			e[1] * t,
			e[2] * t
		];
	}
	return [
		t[0],
		t[1],
		t[2]
	];
}
function A(e) {
	return k(C(e, Math.abs(e[0]) < .8 ? [
		1,
		0,
		0
	] : [
		0,
		1,
		0
	]), [
		0,
		1,
		0
	]);
}
function j(e, t, n) {
	let r = He(t, n);
	return [
		e[0] + r[0],
		e[1] + r[1],
		e[2] + r[2]
	];
}
function M(e, t, n) {
	return Ue(t, [
		n[0] - e[0],
		n[1] - e[1],
		n[2] - e[2]
	]);
}
function N(e) {
	let t = e[1];
	if (t > 1 - 1e-6) return [
		0,
		0,
		0,
		1
	];
	if (t < -1 + 1e-6) return [
		1,
		0,
		0,
		0
	];
	let n = e[2], r = -e[0], i = 1 + t, a = 1 / Math.hypot(n, 0, r, i);
	return [
		n * a,
		0 * a,
		r * a,
		i * a
	];
}
function P(e, t, n, r, i) {
	if (e === 0) {
		let e = r[0] + i;
		return {
			min: [
				t[0] - e,
				t[1] - e,
				t[2] - e
			],
			max: [
				t[0] + e,
				t[1] + e,
				t[2] + e
			]
		};
	}
	if (e === 2) {
		let e = r[0] + i, a = r[1], o = He(n, [
			0,
			1,
			0
		]), s = Math.abs(o[0]) * a + e, c = Math.abs(o[1]) * a + e, l = Math.abs(o[2]) * a + e;
		return {
			min: [
				t[0] - s,
				t[1] - c,
				t[2] - l
			],
			max: [
				t[0] + s,
				t[1] + c,
				t[2] + l
			]
		};
	}
	let a = He(n, [
		1,
		0,
		0
	]), o = He(n, [
		0,
		1,
		0
	]), s = He(n, [
		0,
		0,
		1
	]), c = r[0], l = r[1], u = r[2], d = Math.abs(a[0]) * c + Math.abs(o[0]) * l + Math.abs(s[0]) * u + i, f = Math.abs(a[1]) * c + Math.abs(o[1]) * l + Math.abs(s[1]) * u + i, p = Math.abs(a[2]) * c + Math.abs(o[2]) * l + Math.abs(s[2]) * u + i;
	return {
		min: [
			t[0] - d,
			t[1] - f,
			t[2] - p
		],
		max: [
			t[0] + d,
			t[1] + f,
			t[2] + p
		]
	};
}
function F(e, t, n, r) {
	return e[0] <= r[0] && t[0] >= n[0] && e[1] <= r[1] && t[1] >= n[1] && e[2] <= r[2] && t[2] >= n[2];
}
function I(e, t, n, r) {
	let i = T(t, e), a = T(r, n), o = T(e, n), s = S(i, i), c = S(a, a), l = S(a, o), u = 1e-12, d = 0, f = 0;
	if (s <= u && c <= u) return {
		s: 0,
		t: 0,
		c1: e,
		c2: n
	};
	if (s <= u) d = 0, f = D(l / c, 0, 1);
	else {
		let e = S(i, o);
		if (c <= u) f = 0, d = D(-e / s, 0, 1);
		else {
			let t = S(i, a), n = s * c - t * t;
			d = n > 1e-12 ? D((t * l - e * c) / n, 0, 1) : 0, f = (t * d + l) / c, f < 0 ? (f = 0, d = D(-e / s, 0, 1)) : f > 1 && (f = 1, d = D((t - e) / s, 0, 1));
		}
	}
	let p = [
		e[0] + i[0] * d,
		e[1] + i[1] * d,
		e[2] + i[2] * d
	], m = [
		n[0] + a[0] * f,
		n[1] + a[1] * f,
		n[2] + a[2] * f
	];
	return {
		s: d,
		t: f,
		c1: p,
		c2: m
	};
}
function L(e, t, n) {
	let r = T(t, e), i = [0, 1];
	for (let t = 0; t < 3; t++) if (Math.abs(r[t]) > 1e-12) {
		let a = (-n[t] - e[t]) / r[t];
		a > 0 && a < 1 && i.push(a);
		let o = (n[t] - e[t]) / r[t];
		o > 0 && o < 1 && i.push(o);
	}
	for (let e = 1; e < i.length; e++) {
		let t = i[e], n = e - 1;
		for (; n >= 0 && i[n] > t;) i[n + 1] = i[n], n--;
		i[n + 1] = t;
	}
	let a = 0, o = 1e400, s = (t) => {
		let i = e[0] + r[0] * t, s = e[1] + r[1] * t, c = e[2] + r[2] * t, l = D(i, -n[0], n[0]), u = D(s, -n[1], n[1]), d = D(c, -n[2], n[2]), f = i - l, p = s - u, m = c - d, h = f * f + p * p + m * m;
		h < o && (o = h, a = t);
	};
	s(0), s(1);
	for (let t = 0; t < i.length - 1; t++) {
		let a = i[t], o = i[t + 1];
		if (o - a <= 1e-12) continue;
		let c = .5 * (a + o), l = 0, u = 0;
		for (let t = 0; t < 3; t++) {
			let i = e[t] + r[t] * c;
			i < -n[t] ? (l += r[t] * r[t], u += r[t] * (e[t] + n[t])) : i > n[t] && (l += r[t] * r[t], u += r[t] * (e[t] - n[t]));
		}
		s(l > 1e-14 ? D(-u / l, a, o) : c);
	}
	let c = [
		e[0] + r[0] * a,
		e[1] + r[1] * a,
		e[2] + r[2] * a
	], l = [
		D(c[0], -n[0], n[0]),
		D(c[1], -n[1], n[1]),
		D(c[2], -n[2], n[2])
	];
	return {
		t: a,
		segPt: c,
		boxPt: l,
		distSq: o
	};
}
function R(e, t, n, r, i, a) {
	let o = 0, s = 1, c = (e, t) => {
		if (Math.abs(e) < 1e-12) return t >= 0;
		let n = t / e;
		if (e < 0) {
			if (n > s) return !1;
			n > o && (o = n);
		} else {
			if (n < o) return !1;
			n < s && (s = n);
		}
		return !0;
	};
	return !c(-n, e + i) || !c(n, i - e) || !c(-r, t + a) || !c(r, a - t) ? {
		ok: !1,
		t0: 0,
		t1: 0
	} : {
		ok: o <= s,
		t0: o,
		t1: s
	};
}
function z(e, t, n, r, i, a) {
	let o = T(n, e);
	if (O(o) > t + r + i) return;
	let s = k(o, [
		0,
		1,
		0
	]);
	a.push({
		p0W: e,
		p1W: n,
		normal: s
	});
}
function B(e, t, n, r, i, a, o, s, c) {
	let l = He(r, [
		0,
		1,
		0
	]), u = w(n, E(l, D(S(T(e, n), l), -a, a))), d = T(u, e);
	if (O(d) > t + i + o) return;
	let f = k(d, A(l));
	s ? c.push({
		p0W: u,
		p1W: e,
		normal: E(f, -1)
	}) : c.push({
		p0W: e,
		p1W: u,
		normal: f
	});
}
function V(e, t, n, r, i, a, o, s) {
	let c = M(n, r, e), l = [
		D(c[0], -i[0], i[0]),
		D(c[1], -i[1], i[1]),
		D(c[2], -i[2], i[2])
	], u = T(c, l), d = S(u, u), f, p;
	if (d > 1e-14) {
		let e = Math.sqrt(d);
		if (e > t + a) return;
		f = l, p = E(u, 1 / e);
	} else {
		let e = 0, t = i[0] - Math.abs(c[0]);
		for (let n = 1; n < 3; n++) {
			let r = i[n] - Math.abs(c[n]);
			r < t && (t = r, e = n);
		}
		let n = c[e] >= 0 ? 1 : -1;
		f = [
			c[0],
			c[1],
			c[2]
		], f[e] = n * i[e], p = [
			0,
			0,
			0
		], p[e] = n;
	}
	let m = j(n, r, f), h = He(r, p);
	o ? s.push({
		p0W: m,
		p1W: e,
		normal: h
	}) : s.push({
		p0W: e,
		p1W: m,
		normal: E(h, -1)
	});
}
function H(e, t, n, r, i, a, o, s, c, l) {
	let u = He(t, [
		0,
		1,
		0
	]), d = He(a, [
		0,
		1,
		0
	]), f = T(e, E(u, r)), p = w(e, E(u, r)), m = T(i, E(d, s)), h = w(i, E(d, s)), g = I(f, p, m, h), _ = T(g.c2, g.c1), v = O(_), y = n + o + c;
	if (v > y) return;
	let b;
	if (v > 1e-7) b = E(_, 1 / v);
	else {
		let e = C(u, d);
		b = O(e) > 1e-6 ? k(e, [
			0,
			1,
			0
		]) : A(u);
	}
	let x = 2 * r, j = 2 * s;
	if (x > 1e-5 && j > 1e-5 && Math.abs(S(u, d)) > .995) {
		let e = S(T(m, f), u), t = S(T(h, f), u), r = Math.max(0, Math.min(e, t)), i = Math.min(x, Math.max(e, t));
		if (i - r > 1e-4 * (n + o)) {
			let e = 0, t = [r, i];
			for (let n = 0; n < 2; n++) {
				let r = w(f, E(u, t[n])), i = w(m, E(d, D(S(T(r, m), d), 0, j)));
				S(b, T(i, r)) <= y && (l.push({
					p0W: r,
					p1W: i,
					normal: b
				}), e++);
			}
			if (e > 0) return;
		}
	}
	l.push({
		p0W: g.c1,
		p1W: g.c2,
		normal: b
	});
}
function U(e, t, n, r, i, a, o, s, c, l) {
	let u = He(t, [
		0,
		1,
		0
	]), d = T(e, E(u, r)), f = w(e, E(u, r)), p = M(i, a, d), m = M(i, a, f), h = T(m, p), g = n + s, _ = L(p, m, o), v = _.segPt, y = _.boxPt, b;
	if (_.distSq > 1e-14) {
		let e = Math.sqrt(_.distSq);
		if (e > g) return;
		b = E(T(v, y), 1 / e);
	} else {
		let e = 0, t = 1;
		for (let n = 0; n < 3; n++) if (Math.abs(h[n]) < 1e-12) {
			if (p[n] < -o[n] || p[n] > o[n]) {
				e = 1, t = 0;
				break;
			}
		} else {
			let r = (-o[n] - p[n]) / h[n], i = (o[n] - p[n]) / h[n];
			if (r > i) {
				let e = r;
				r = i, i = e;
			}
			r > e && (e = r), i < t && (t = i);
		}
		let n = e <= t ? .5 * (e + t) : _.t;
		v = [
			p[0] + h[0] * n,
			p[1] + h[1] * n,
			p[2] + h[2] * n
		];
		let r = 0, i = o[0] - Math.abs(v[0]);
		for (let e = 1; e < 3; e++) {
			let t = o[e] - Math.abs(v[e]);
			t < i && (i = t, r = e);
		}
		let a = v[r] >= 0 ? 1 : -1;
		y = [
			D(v[0], -o[0], o[0]),
			D(v[1], -o[1], o[1]),
			D(v[2], -o[2], o[2])
		], y[r] = a * o[r], b = [
			0,
			0,
			0
		], b[r] = a;
	}
	let x = (e, t, n) => {
		let r = j(i, a, e), o = j(i, a, t), s = He(a, n);
		c ? l.push({
			p0W: o,
			p1W: r,
			normal: s
		}) : l.push({
			p0W: r,
			p1W: o,
			normal: E(s, -1)
		});
	}, C = O(h);
	if (C > 1e-5) {
		let e = -1;
		for (let t = 0; t < 3; t++) if (Math.abs(b[t]) > .995) {
			e = t;
			break;
		}
		if (e >= 0 && Math.abs(S(h, b)) / C < .1) {
			let t = (e + 1) % 3, n = (e + 2) % 3, r = b[e] >= 0 ? 1 : -1, i = R(p[t], p[n], h[t], h[n], o[t], o[n]);
			if (i.ok && i.t1 - i.t0 > 1e-4) {
				let t = [i.t0, i.t1], n = 0;
				for (let i = 0; i < 2; i++) {
					let a = t[i], s = [
						p[0] + h[0] * a,
						p[1] + h[1] * a,
						p[2] + h[2] * a
					], c = [
						D(s[0], -o[0], o[0]),
						D(s[1], -o[1], o[1]),
						D(s[2], -o[2], o[2])
					];
					if (c[e] = r * o[e], r * (s[e] - c[e]) <= g) {
						let t = [
							0,
							0,
							0
						];
						t[e] = r, x(s, c, t), n++;
					}
				}
				if (n > 0) return;
			}
		}
	}
	x(v, y, b);
}
function W(e, t, n, r, i, a, o, s) {
	let c = [
		He(t, [
			1,
			0,
			0
		]),
		He(t, [
			0,
			1,
			0
		]),
		He(t, [
			0,
			0,
			1
		])
	], l = [
		He(i, [
			1,
			0,
			0
		]),
		He(i, [
			0,
			1,
			0
		]),
		He(i, [
			0,
			0,
			1
		])
	], u = T(r, e), d = [
		S(u, c[0]),
		S(u, c[1]),
		S(u, c[2])
	], f = [
		S(u, l[0]),
		S(u, l[1]),
		S(u, l[2])
	], p = Array(9), m = Array(9);
	for (let e = 0; e < 3; e++) for (let t = 0; t < 3; t++) {
		let n = S(c[e], l[t]);
		p[e * 3 + t] = n, m[e * 3 + t] = Math.abs(n) + 1e-6;
	}
	let h = -1e400, g = 0;
	for (let e = 0; e < 3; e++) {
		let t = n[e], r = a[0] * m[e * 3 + 0] + a[1] * m[e * 3 + 1] + a[2] * m[e * 3 + 2], i = Math.abs(d[e]) - (t + r);
		if (i > o) return;
		i > h && (h = i, g = e);
	}
	let _ = -1e400, v = 0;
	for (let e = 0; e < 3; e++) {
		let t = n[0] * m[0 + e] + n[1] * m[3 + e] + n[2] * m[6 + e], r = a[e], i = Math.abs(f[e]) - (t + r);
		if (i > o) return;
		i > _ && (_ = i, v = e);
	}
	let y = h, b = g;
	_ > h + 1e-5 && (y = _, b = 3 + v);
	let x = -1e400, D = -1, O = -1, k = [
		0,
		1,
		0
	];
	for (let e = 0; e < 3; e++) for (let t = 0; t < 3; t++) {
		let r = C(c[e], l[t]), i = S(r, r);
		if (i < 1e-6) continue;
		let s = 1 / Math.sqrt(i), d = [
			r[0] * s,
			r[1] * s,
			r[2] * s
		];
		S(d, u) < 0 && (d = [
			-d[0],
			-d[1],
			-d[2]
		]);
		let f = n[0] * Math.abs(S(d, c[0])) + n[1] * Math.abs(S(d, c[1])) + n[2] * Math.abs(S(d, c[2])), p = a[0] * Math.abs(S(d, l[0])) + a[1] * Math.abs(S(d, l[1])) + a[2] * Math.abs(S(d, l[2])), m = S(u, d) - (f + p);
		if (m > o) return;
		m > x && (x = m, D = e, O = t, k = d);
	}
	let A = y < 0 ? .95 * y + .001 : y + .001;
	if (D >= 0 && x > A) {
		let t = k, i = [
			e[0],
			e[1],
			e[2]
		];
		for (let e = 0; e < 3; e++) {
			if (e === D) continue;
			let r = S(c[e], t) >= 0 ? n[e] : -n[e];
			i = w(i, E(c[e], r));
		}
		let o = T(i, E(c[D], n[D])), u = w(i, E(c[D], n[D])), d = [
			r[0],
			r[1],
			r[2]
		];
		for (let e = 0; e < 3; e++) {
			if (e === O) continue;
			let n = S(l[e], t) >= 0 ? -a[e] : a[e];
			d = w(d, E(l[e], n));
		}
		let f = I(o, u, T(d, E(l[O], a[O])), w(d, E(l[O], a[O])));
		s.push({
			p0W: f.c1,
			p1W: f.c2,
			normal: t
		});
		return;
	}
	let N = b < 3, P = N ? b : b - 3, F = N ? e : r, L = N ? t : i, R = N ? n : a, z = N ? c : l, B = N ? r : e, V = N ? a : n, H = N ? l : c, U = T(B, F), W = S(z[P], U) >= 0 ? 1 : -1, G = E(z[P], W), K = N ? G : E(G, -1), q = 0, J = 1e400, Y = 1;
	for (let e = 0; e < 3; e++) {
		let t = S(H[e], G);
		t < J && (J = t, q = e, Y = 1), -t < J && (J = -t, q = e, Y = -1);
	}
	let X = (q + 1) % 3, Z = (q + 2) % 3, Q = w(B, E(H[q], Y * V[q])), $ = E(H[X], V[X]), ee = E(H[Z], V[Z]), te = [
		w(T(Q, $), E(ee, -1)),
		w(w(Q, $), E(ee, -1)),
		w(w(Q, $), ee),
		w(T(Q, $), ee)
	], ne = [
		M(F, L, te[0]),
		M(F, L, te[1]),
		M(F, L, te[2]),
		M(F, L, te[3])
	], re = (P + 1) % 3, ie = (P + 2) % 3, ae = (e, t, n, r) => {
		let i = [], a = e.length;
		if (a === 0) return i;
		for (let o = 0; o < a; o++) {
			let s = e[o], c = e[(o + 1) % a], l = n * s[t] - r, u = n * c[t] - r;
			if (l <= 0) {
				if (i.push(s), u > 0) {
					let e = l / (l - u);
					i.push([
						s[0] + (c[0] - s[0]) * e,
						s[1] + (c[1] - s[1]) * e,
						s[2] + (c[2] - s[2]) * e
					]);
				}
			} else if (u <= 0) {
				let e = l / (l - u);
				i.push([
					s[0] + (c[0] - s[0]) * e,
					s[1] + (c[1] - s[1]) * e,
					s[2] + (c[2] - s[2]) * e
				]);
			}
		}
		return i;
	};
	ne = ae(ne, re, 1, R[re]), ne = ae(ne, re, -1, R[re]), ne = ae(ne, ie, 1, R[ie]), ne = ae(ne, ie, -1, R[ie]);
	let oe = [];
	for (let e = 0; e < ne.length; e++) {
		let t = ne[e], n = W * t[P] - R[P];
		n <= o && oe.push({
			q: t,
			sep: n
		});
	}
	if (oe.length === 0) return;
	let se;
	if (oe.length <= 4) se = oe.map((e, t) => t);
	else {
		let e = 0;
		for (let t = 1; t < oe.length; t++) oe[t].sep < oe[e].sep && (e = t);
		let t = e, n = -1;
		for (let r = 0; r < oe.length; r++) {
			let i = oe[r].q[re] - oe[e].q[re], a = oe[r].q[ie] - oe[e].q[ie], o = i * i + a * a;
			o > n && (n = o, t = r);
		}
		let r = e, i = -1, a = 1, o = oe[t].q[re] - oe[e].q[re], s = oe[t].q[ie] - oe[e].q[ie];
		for (let t = 0; t < oe.length; t++) {
			let n = o * (oe[t].q[ie] - oe[e].q[ie]) - s * (oe[t].q[re] - oe[e].q[re]), c = Math.abs(n);
			c > i && (i = c, r = t, a = n >= 0 ? 1 : -1);
		}
		let c = e, l = -1, u = oe[e].q[re], d = oe[e].q[ie], f = oe[t].q[re], p = oe[t].q[ie], m = oe[r].q[re], h = oe[r].q[ie];
		for (let n = 0; n < oe.length; n++) {
			if (n === e || n === t || n === r) continue;
			let i = oe[n].q[re], o = oe[n].q[ie], s = -a * ((f - u) * (o - d) - (p - d) * (i - u)), g = -a * ((m - f) * (o - p) - (h - p) * (i - f)), _ = -a * ((u - m) * (o - h) - (d - h) * (i - m)), v = Math.max(s, Math.max(g, _));
			v > l && (l = v, c = n);
		}
		se = [e];
		for (let e of [
			t,
			r,
			c
		]) se.includes(e) || se.push(e);
	}
	for (let e = 0; e < se.length; e++) {
		let t = oe[se[e]].q, n = [
			t[0],
			t[1],
			t[2]
		];
		n[P] = W * R[P];
		let r = j(F, L, t), i = j(F, L, n);
		N ? s.push({
			p0W: i,
			p1W: r,
			normal: K
		}) : s.push({
			p0W: r,
			p1W: i,
			normal: K
		});
	}
}
function G(e, t, n, r, i, a, o, s, c, l) {
	e === 0 ? i === 0 ? z(t, r[0], a, s[0], c, l) : i === 2 ? B(t, r[0], a, o, s[0], s[1], c, !1, l) : V(t, r[0], a, o, s, c, !1, l) : e === 2 ? i === 0 ? B(a, s[0], t, n, r[0], r[1], c, !0, l) : i === 2 ? H(t, n, r[0], r[1], a, o, s[0], s[1], c, l) : U(t, n, r[0], r[1], a, o, s, c, !1, l) : i === 0 ? V(a, s[0], t, n, r, c, !0, l) : i === 2 ? U(a, o, s[0], s[1], t, n, r, c, !0, l) : W(t, n, r, a, o, s, c, l);
}
function K(e, t, n) {
	let r = e[0], i = e[1], a = e[2], o = Math.hypot(r, a), s = o - t, c = Math.abs(i) - n, l = o > 1e-7 ? r / o : 1, u = o > 1e-7 ? a / o : 0, d = i < 0 ? -1 : 1;
	if (s > 0 || c > 0) {
		let e = Math.max(s, 0), r = Math.max(c, 0), a = Math.hypot(e, r), f = a > 1e-7 ? 1 / a : 0, p = Math.min(o, t);
		return {
			gap: a,
			normalL: [
				l * e * f,
				d * r * f,
				u * e * f
			],
			closestL: [
				l * p,
				D(i, -n, n),
				u * p
			]
		};
	}
	return s >= c ? {
		gap: s,
		normalL: [
			l,
			0,
			u
		],
		closestL: [
			l * t,
			i,
			u * t
		]
	} : {
		gap: c,
		normalL: [
			0,
			d,
			0
		],
		closestL: [
			r,
			d * n,
			a
		]
	};
}
function q(e, t, n, r, i, a, o, s, c, l) {
	if (i === 0) {
		let i = K(M(e, t, a), n, r);
		if (i.gap > s[0] + c) return;
		l.push({
			p0W: j(e, t, i.closestL),
			p1W: a,
			normal: He(t, i.normalL)
		});
		return;
	}
	if (i === 2) {
		let i = He(o, [
			0,
			1,
			0
		]), u = T(a, E(i, s[1])), d = w(a, E(i, s[1])), f = M(e, t, u), p = M(e, t, d), m = s[0] + c, h = [
			f,
			p,
			I([
				0,
				-r,
				0
			], [
				0,
				r,
				0
			], f, p).c2
		], g = [];
		for (let i = 0; i < h.length; i++) {
			let a = K(h[i], n, r);
			a.gap <= m && g.push({
				gap: a.gap,
				p0W: j(e, t, a.closestL),
				p1W: j(e, t, h[i]),
				nW: He(t, a.normalL)
			});
		}
		if (g.length === 0) return;
		g.sort((e, t) => e.gap - t.gap), l.push({
			p0W: g[0].p0W,
			p1W: g[0].p1W,
			normal: g[0].nW
		});
		for (let e = 1; e < g.length; e++) if (O(T(g[e].p1W, g[0].p1W)) > .001) {
			l.push({
				p0W: g[e].p0W,
				p1W: g[e].p1W,
				normal: g[e].nW
			});
			break;
		}
		return;
	}
	let u = s[0], d = s[1], f = s[2], p = [], m = (i) => {
		let a = K(M(e, t, i), n, r);
		a.gap <= c && p.push({
			gap: a.gap,
			p0W: j(e, t, a.closestL),
			p1W: i,
			nW: He(t, a.normalL)
		});
	};
	for (let e = -1; e <= 1; e += 2) for (let t = -1; t <= 1; t += 2) for (let n = -1; n <= 1; n += 2) m(j(a, o, [
		e * u,
		t * d,
		n * f
	]));
	let h = [
		[
			0,
			r,
			0
		],
		[
			0,
			-r,
			0
		],
		[
			n,
			r,
			0
		],
		[
			-n,
			r,
			0
		],
		[
			0,
			r,
			n
		],
		[
			0,
			r,
			-n
		],
		[
			n,
			-r,
			0
		],
		[
			-n,
			-r,
			0
		],
		[
			0,
			-r,
			n
		],
		[
			0,
			-r,
			-n
		],
		[
			n,
			0,
			0
		],
		[
			-n,
			0,
			0
		],
		[
			0,
			0,
			n
		],
		[
			0,
			0,
			-n
		]
	];
	for (let n = 0; n < h.length; n++) {
		let r = j(e, t, h[n]), i = M(a, o, r), l = [
			D(i[0], -u, u),
			D(i[1], -d, d),
			D(i[2], -f, f)
		], m = T(i, l), g = S(m, m);
		if (g > 1e-14) {
			let e = Math.sqrt(g);
			if (e <= c) {
				let t = j(a, o, l), n = He(o, E(m, -1 / e));
				p.push({
					gap: e,
					p0W: r,
					p1W: t,
					nW: n
				});
			}
		} else {
			let e = 0, t = u - Math.abs(i[0]);
			d - Math.abs(i[1]) < t && (t = d - Math.abs(i[1]), e = 1), f - Math.abs(i[2]) < t && (t = f - Math.abs(i[2]), e = 2);
			let n = i[e] >= 0 ? 1 : -1, c = [
				i[0],
				i[1],
				i[2]
			];
			c[e] = n * s[e];
			let l = [
				0,
				0,
				0
			];
			l[e] = n, p.push({
				gap: -t,
				p0W: r,
				p1W: j(a, o, c),
				nW: He(o, E(l, -1))
			});
		}
	}
	if (p.length === 0) return;
	p.sort((e, t) => e.gap - t.gap);
	let g = [];
	for (let e = 0; e < p.length && g.length < 4; e++) {
		let t = p[e], n = !1;
		for (let e = 0; e < g.length; e++) if (O(T(t.p1W, g[e].p1W)) < .001) {
			n = !0;
			break;
		}
		n || g.push(t);
	}
	for (let e = 0; e < g.length; e++) l.push({
		p0W: g[e].p0W,
		p1W: g[e].p1W,
		normal: g[e].nW
	});
}
function J(e, t, n) {
	let r = e.excludedBodyPairs;
	if (!r || r.rowPtr.length <= t + 1) return !1;
	let i = r.rowPtr[t], a = r.rowPtr[t + 1];
	for (let e = i; e < a; e++) if (r.colIndices[e] === n) return !0;
	return !1;
}
function Y(e, t, n) {
	let r = e.shapes.length, i = [];
	if (r === 0) return i;
	let a = Array(r), o = .5 * n;
	for (let t = 0; t < r; t++) {
		let n = e.shapes[t], r = n.bodyIndex, i = [
			e.bodyPos[r * 3],
			e.bodyPos[r * 3 + 1],
			e.bodyPos[r * 3 + 2]
		], s = [
			e.bodyRot[r * 4],
			e.bodyRot[r * 4 + 1],
			e.bodyRot[r * 4 + 2],
			e.bodyRot[r * 4 + 3]
		], c = j(i, s, n.localPos), l = ze(s, n.localRot), u = P(n.type, c, l, n.extents, n.margin + o);
		a[t] = {
			bodyIdx: r,
			type: n.type,
			kinematic: e.bodyKinematic[r] !== 0,
			pos: c,
			rot: l,
			extents: n.extents,
			friction: n.friction,
			margin: n.margin,
			ke: n.ke,
			kd: n.kd,
			collisionGroup: e.bodyCollisionGroup[r],
			collisionMask: e.bodyCollisionMask[r],
			aabbMin: u.min,
			aabbMax: u.max
		};
	}
	let s = [];
	for (let t = 0; t < r; t++) {
		let o = a[t], c = o.bodyIdx, l = [
			e.bodyPos[c * 3],
			e.bodyPos[c * 3 + 1],
			e.bodyPos[c * 3 + 2]
		], u = [
			e.bodyRot[c * 4],
			e.bodyRot[c * 4 + 1],
			e.bodyRot[c * 4 + 2],
			e.bodyRot[c * 4 + 3]
		];
		for (let d = t + 1; d < r; d++) {
			let t = a[d], r = t.bodyIdx;
			if (c === r || o.kinematic && t.kinematic || (o.collisionGroup & t.collisionMask) === 0 || (t.collisionGroup & o.collisionMask) === 0 || J(e, c, r) || !F(o.aabbMin, o.aabbMax, t.aabbMin, t.aabbMax)) continue;
			s.length = 0;
			let f = o.margin + t.margin + n;
			if (G(o.type, o.pos, o.rot, o.extents, t.type, t.pos, t.rot, t.extents, f, s), s.length === 0) continue;
			let p = [
				e.bodyPos[r * 3],
				e.bodyPos[r * 3 + 1],
				e.bodyPos[r * 3 + 2]
			], m = [
				e.bodyRot[r * 4],
				e.bodyRot[r * 4 + 1],
				e.bodyRot[r * 4 + 2],
				e.bodyRot[r * 4 + 3]
			], h = o.type === 1 ? 0 : o.extents[0], g = t.type === 1 ? 0 : t.extents[0], _ = h + o.margin, v = g + t.margin, y = .5 * (o.ke + t.ke), b = .5 * (o.kd + t.kd), x = Math.sqrt(Math.max(0, o.friction) * Math.max(0, t.friction));
			for (let e = 0; e < s.length; e++) {
				let t = s[e];
				i.push({
					body0: c,
					body1: r,
					colliderIndex: 0,
					point0: M(l, u, t.p0W),
					point1: M(p, m, t.p1W),
					offset0: h > 0 ? Ue(u, E(t.normal, h)) : [
						0,
						0,
						0
					],
					offset1: g > 0 ? Ue(m, E(t.normal, -g)) : [
						0,
						0,
						0
					],
					margin0: _,
					margin1: v,
					normal: t.normal,
					friction: x,
					ke: y,
					kd: b
				});
			}
		}
	}
	for (let c = 0; c < t.length; c++) {
		let l = t[c];
		if (!l.enabled || l.type === "plane") continue;
		let u = 0, d = [
			l.p0[0],
			l.p0[1],
			l.p0[2]
		], f = [
			l.quat[0],
			l.quat[1],
			l.quat[2],
			l.quat[3]
		], p = [
			l.radius,
			0,
			0
		], m, h, g = 0;
		if (l.type === "sphere") {
			u = 0, g = l.radius;
			let e = P(0, d, f, p, o);
			m = e.min, h = e.max;
		} else if (l.type === "capsule") {
			u = 2, g = l.radius;
			let e = T(l.p1, l.p0), t = O(e);
			d = [
				.5 * (l.p0[0] + l.p1[0]),
				.5 * (l.p0[1] + l.p1[1]),
				.5 * (l.p0[2] + l.p1[2])
			], f = t > 1e-7 ? N(E(e, 1 / t)) : [
				0,
				0,
				0,
				1
			], p = [
				l.radius,
				.5 * t,
				0
			];
			let n = l.radius + o;
			m = [
				Math.min(l.p0[0], l.p1[0]) - n,
				Math.min(l.p0[1], l.p1[1]) - n,
				Math.min(l.p0[2], l.p1[2]) - n
			], h = [
				Math.max(l.p0[0], l.p1[0]) + n,
				Math.max(l.p0[1], l.p1[1]) + n,
				Math.max(l.p0[2], l.p1[2]) + n
			];
		} else if (l.type === "box") {
			u = 1, p = [
				l.p1[0],
				l.p1[1],
				l.p1[2]
			];
			let e = P(1, d, f, p, o);
			m = e.min, h = e.max;
		} else {
			let e = [
				l.radius,
				l.p1[0],
				l.radius
			], t = P(1, d, f, e, o);
			m = t.min, h = t.max;
		}
		let _ = l.collisionGroup ?? 65535, v = l.collisionMask ?? 65535;
		for (let t = 0; t < r; t++) {
			let r = a[t];
			if (r.kinematic || (_ & r.collisionMask) === 0 || (r.collisionGroup & v) === 0 || !F(m, h, r.aabbMin, r.aabbMax)) continue;
			s.length = 0;
			let o = r.margin + n;
			if (l.type === "cylinder" ? q(d, f, l.radius, l.p1[0], r.type, r.pos, r.rot, r.extents, o, s) : G(u, d, f, p, r.type, r.pos, r.rot, r.extents, o, s), s.length === 0) continue;
			let y = r.bodyIdx, b = [
				e.bodyPos[y * 3],
				e.bodyPos[y * 3 + 1],
				e.bodyPos[y * 3 + 2]
			], x = [
				e.bodyRot[y * 4],
				e.bodyRot[y * 4 + 1],
				e.bodyRot[y * 4 + 2],
				e.bodyRot[y * 4 + 3]
			], C = r.type === 1 ? 0 : r.extents[0], w = g, O = C + r.margin, k = Math.sqrt(Math.max(0, l.friction) * Math.max(0, r.friction)), A = l.type === "capsule", j = A ? T(l.p1, l.p0) : [
				0,
				0,
				0
			], N = S(j, j);
			for (let e = 0; e < s.length; e++) {
				let t = s[e], n;
				n = A ? [
					N > 1e-12 ? D(S(T(t.p0W, l.p0), j) / N, 0, 1) : 0,
					0,
					0
				] : M(l.p0, l.quat, t.p0W);
				let a = g > 0 ? Ue(l.quat, E(t.normal, g)) : [
					0,
					0,
					0
				];
				i.push({
					body0: A ? -2 : -1,
					body1: y,
					colliderIndex: c,
					point0: n,
					point1: M(b, x, t.p1W),
					offset0: a,
					offset1: C > 0 ? Ue(x, E(t.normal, -C)) : [
						0,
						0,
						0
					],
					margin0: w,
					margin1: O,
					normal: t.normal,
					friction: k,
					ke: r.ke,
					kd: r.kd
				});
			}
		}
	}
	return i;
}
function X(e, t, n, r, i) {
	let a = i * r, o = 1 / r;
	for (let r = 0; r < t.length; r++) {
		let i = t[r], s = i.body0, c = i.body1, l, u, d, f, p = [
			0,
			0,
			0
		], m = !1;
		if (s >= 0) {
			let t = [
				e.bodyPos[s * 3],
				e.bodyPos[s * 3 + 1],
				e.bodyPos[s * 3 + 2]
			], n = [
				e.bodyRot[s * 4],
				e.bodyRot[s * 4 + 1],
				e.bodyRot[s * 4 + 2],
				e.bodyRot[s * 4 + 3]
			], r = [
				e.bodyPosPrev[s * 3],
				e.bodyPosPrev[s * 3 + 1],
				e.bodyPosPrev[s * 3 + 2]
			], a = [
				e.bodyRotPrev[s * 4],
				e.bodyRotPrev[s * 4 + 1],
				e.bodyRotPrev[s * 4 + 2],
				e.bodyRotPrev[s * 4 + 3]
			];
			l = j(t, n, i.point0), u = j(r, a, i.point0);
			let o = w(i.point0, i.offset0);
			d = j(t, n, o), f = j(r, a, o), p = j(t, n, [
				e.bodyCom[s * 3],
				e.bodyCom[s * 3 + 1],
				e.bodyCom[s * 3 + 2]
			]), m = e.bodyKinematic[s] === 0;
		} else {
			let e = n[i.colliderIndex];
			if (!e || !e.enabled) continue;
			if (s === -2) {
				let t = i.point0[0];
				l = [
					e.p0[0] + (e.p1[0] - e.p0[0]) * t,
					e.p0[1] + (e.p1[1] - e.p0[1]) * t,
					e.p0[2] + (e.p1[2] - e.p0[2]) * t
				], u = [
					e.prevP0[0] + (e.prevP1[0] - e.prevP0[0]) * t,
					e.prevP0[1] + (e.prevP1[1] - e.prevP0[1]) * t,
					e.prevP0[2] + (e.prevP1[2] - e.prevP0[2]) * t
				], d = w(l, He(e.quat, i.offset0)), f = w(u, He(e.prevQuat, i.offset0));
			} else {
				l = j(e.p0, e.quat, i.point0), u = j(e.prevP0, e.prevQuat, i.point0);
				let t = w(i.point0, i.offset0);
				d = j(e.p0, e.quat, t), f = j(e.prevP0, e.prevQuat, t);
			}
		}
		let h = [
			e.bodyPos[c * 3],
			e.bodyPos[c * 3 + 1],
			e.bodyPos[c * 3 + 2]
		], g = [
			e.bodyRot[c * 4],
			e.bodyRot[c * 4 + 1],
			e.bodyRot[c * 4 + 2],
			e.bodyRot[c * 4 + 3]
		], _ = [
			e.bodyPosPrev[c * 3],
			e.bodyPosPrev[c * 3 + 1],
			e.bodyPosPrev[c * 3 + 2]
		], v = [
			e.bodyRotPrev[c * 4],
			e.bodyRotPrev[c * 4 + 1],
			e.bodyRotPrev[c * 4 + 2],
			e.bodyRotPrev[c * 4 + 3]
		], y = j(h, g, i.point1), b = j(_, v, i.point1), x = w(i.point1, i.offset1), D = j(h, g, x), O = j(_, v, x), k = j(h, g, [
			e.bodyCom[c * 3],
			e.bodyCom[c * 3 + 1],
			e.bodyCom[c * 3 + 2]
		]), A = e.bodyKinematic[c] === 0, M = i.normal, N = i.margin0 + i.margin1 - S(M, T(y, l));
		if (N <= 0) continue;
		let P = i.ke * N, F = S(M, T(T(y, b), T(l, u))) * o, I = P;
		i.kd > 0 && F < 0 && (I -= i.kd * F);
		let L = E(M, I), R = T(T(D, O), T(d, f)), z = Ot(i.friction, P, M, R, a), B = w(L, z);
		if (m) {
			let t = w(C(T(l, p), E(L, -1)), C(T(d, p), E(z, -1)));
			e.bodyForces[s * 3] -= B[0], e.bodyForces[s * 3 + 1] -= B[1], e.bodyForces[s * 3 + 2] -= B[2], e.bodyTorques[s * 3] += t[0], e.bodyTorques[s * 3 + 1] += t[1], e.bodyTorques[s * 3 + 2] += t[2];
		}
		if (A) {
			let t = w(C(T(y, k), L), C(T(D, k), z));
			e.bodyForces[c * 3] += B[0], e.bodyForces[c * 3 + 1] += B[1], e.bodyForces[c * 3 + 2] += B[2], e.bodyTorques[c * 3] += t[0], e.bodyTorques[c * 3 + 1] += t[1], e.bodyTorques[c * 3 + 2] += t[2];
		}
	}
}
// src/core/cpu/datRef.ts
var Z = 1e-9, Q = 1e-6, $ = 1.1920929e-7, ee = 4, te = 1 / .94;
function ne(e) {
	return Math.max(Q, ee * $ * e);
}
function re(e, t, n) {
	let r = e.rowPtr[t], i = e.rowPtr[t + 1];
	for (; r < i;) {
		let t = r + i >>> 1, a = e.colIndices[t];
		if (a === n) return !0;
		a < n ? r = t + 1 : i = t;
	}
	return !1;
}
function ie(e, t, n, r, i, a, o, s, c) {
	let l = o - r, u = s - i, d = c - a, f = l * l + u * u + d * d, p = 0;
	f > 0 && (p = Math.max(0, Math.min(1, ((e - r) * l + (t - i) * u + (n - a) * d) / f)));
	let m = r + p * l, h = i + p * u, g = a + p * d, _ = e - m, v = t - h, y = n - g;
	return {
		x: m,
		y: h,
		z: g,
		t: p,
		d2: _ * _ + v * v + y * y
	};
}
function ae(e, t, n, r, i, a, o, s, c, l, u, d) {
	let f = r - e, p = i - t, m = a - n, h = o - e, g = s - t, _ = c - n, v = p * _ - m * g, y = m * h - f * _, b = f * g - p * h, x = v * v + y * y + b * b;
	if (x > 0) {
		let r = l - e, i = u - t, a = d - n, o = i * _ - a * g, s = a * h - r * _, c = r * g - i * h, S = (o * v + s * y + c * b) / x, C = p * a - m * i, w = m * r - f * a, T = f * i - p * r, E = (C * v + w * y + T * b) / x, D = 1 - S - E;
		if (D >= 0 && S >= 0 && E >= 0) {
			let r = e + S * f + E * h, i = t + S * p + E * g, a = n + S * m + E * _, o = l - r, s = u - i, c = d - a;
			return {
				x: r,
				y: i,
				z: a,
				u: D,
				v: S,
				w: E,
				d2: o * o + s * s + c * c
			};
		}
	}
	let S = e, C = t, w = n, T = 1, E = 0, D = 0, O = (l - e) ** 2 + (u - t) ** 2 + (d - n) ** 2, k = ie(l, u, d, e, t, n, r, i, a);
	k.d2 < O && (O = k.d2, S = k.x, C = k.y, w = k.z, T = 1 - k.t, E = k.t, D = 0);
	let A = ie(l, u, d, r, i, a, o, s, c);
	A.d2 < O && (O = A.d2, S = A.x, C = A.y, w = A.z, T = 0, E = 1 - A.t, D = A.t);
	let j = ie(l, u, d, o, s, c, e, t, n);
	return j.d2 < O && (O = j.d2, S = j.x, C = j.y, w = j.z, T = j.t, E = 0, D = 1 - j.t), {
		x: S,
		y: C,
		z: w,
		u: T,
		v: E,
		w: D,
		d2: O
	};
}
function oe(e, t, n, r, i, a, o, s, c, l, u, d, f) {
	let p = r - e, m = i - t, h = a - n, g = l - o, _ = u - s, v = d - c, y = e - o, b = t - s, x = n - c, S = p * p + m * m + h * h, C = g * g + _ * _ + v * v, w = g * y + _ * b + v * x, T = p * y + m * b + h * x, E = p * g + m * _ + h * v, D = 0, O = 0;
	if (S <= f && C <= f) D = 0, O = 0;
	else if (S <= f) D = 0, O = Math.max(0, Math.min(1, w / C));
	else if (C <= f) O = 0, D = Math.max(0, Math.min(1, -T / S));
	else {
		let e = S * C - E * E;
		D = e > 0 ? Math.max(0, Math.min(1, (E * w - T * C) / e)) : 0, O = (E * D + w) / C, O < 0 ? (O = 0, D = Math.max(0, Math.min(1, -T / S))) : O > 1 && (O = 1, D = Math.max(0, Math.min(1, (E - T) / S)));
	}
	let k = e + D * p - (o + O * g), A = t + D * m - (s + O * _), j = n + D * h - (c + O * v);
	return {
		s: D,
		t: O,
		sepX: k,
		sepY: A,
		sepZ: j,
		d2: k * k + A * A + j * j
	};
}
function se(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
	let m = l * l, h = l + 1e-6, g = a.length / 4, _ = o.length / 2, v = (e, t, n) => Number.isFinite(e) && Number.isFinite(t) && Number.isFinite(n) && Math.abs(e) < 1e12 && Math.abs(t) < 1e12 && Math.abs(n) < 1e12, y = new Float32Array(g * 3), b = new Float32Array(g * 3), x = new Uint8Array(g);
	for (let t = 0; t < g; t++) {
		let n = a[t * 4];
		if (d && d[n] !== 0) {
			x[t] = 1;
			continue;
		}
		let r = n * 3, i = a[t * 4 + 1] * 3, o = a[t * 4 + 2] * 3;
		!v(e[r], e[r + 1], e[r + 2]) || !v(e[i], e[i + 1], e[i + 2]) || !v(e[o], e[o + 1], e[o + 2]) ? x[t] = 1 : (y[t * 3] = Math.min(e[r], e[i], e[o]), y[t * 3 + 1] = Math.min(e[r + 1], e[i + 1], e[o + 1]), y[t * 3 + 2] = Math.min(e[r + 2], e[i + 2], e[o + 2]), b[t * 3] = Math.max(e[r], e[i], e[o]), b[t * 3 + 1] = Math.max(e[r + 1], e[i + 1], e[o + 1]), b[t * 3 + 2] = Math.max(e[r + 2], e[i + 2], e[o + 2]));
	}
	let S = [];
	for (let o = 0; o < t; o++) {
		if (!n[o] || d && d[o] !== 0) continue;
		let t = f ? f[o] !== 0 : !1, c = i[o] !== 0, l = r[o], u = e[o * 3], _ = e[o * 3 + 1], C = e[o * 3 + 2];
		if (!v(u, _, C)) continue;
		let w = u - h, T = _ - h, E = C - h, D = u + h, O = _ + h, k = C + h;
		for (let n = 0; n < g; n++) {
			if (x[n] || !(b[n * 3] >= w && y[n * 3] <= D && b[n * 3 + 1] >= T && y[n * 3 + 1] <= O && b[n * 3 + 2] >= E && y[n * 3 + 2] <= k)) continue;
			let r = a[n * 4 + 3];
			if (!c && r === l) continue;
			let i = a[n * 4];
			if (t && f && f[i] !== 0) continue;
			if (r !== l && p) {
				let e = p[o], t = p[i];
				if (!(e & 65535 & t >>> 16) || !(t & 65535 & e >>> 16)) continue;
			}
			let d = a[n * 4 + 1], h = a[n * 4 + 2];
			o !== i && o !== d && o !== h && ae(e[i * 3], e[i * 3 + 1], e[i * 3 + 2], e[d * 3], e[d * 3 + 1], e[d * 3 + 2], e[h * 3], e[h * 3 + 1], e[h * 3 + 2], u, _, C).d2 < m && (re(s, o, n) || S.push(o, n));
		}
	}
	let C = new Float32Array(_ * 3), w = new Float32Array(_ * 3), T = new Uint8Array(_);
	for (let t = 0; t < _; t++) {
		let n = o[t * 2];
		if (d && d[n] !== 0) {
			T[t] = 1;
			continue;
		}
		let r = n * 3, i = o[t * 2 + 1] * 3;
		!v(e[r], e[r + 1], e[r + 2]) || !v(e[i], e[i + 1], e[i + 2]) ? T[t] = 1 : (C[t * 3] = Math.min(e[r], e[i]), C[t * 3 + 1] = Math.min(e[r + 1], e[i + 1]), C[t * 3 + 2] = Math.min(e[r + 2], e[i + 2]), w[t * 3] = Math.max(e[r], e[i]), w[t * 3 + 1] = Math.max(e[r + 1], e[i + 1]), w[t * 3 + 2] = Math.max(e[r + 2], e[i + 2]));
	}
	let E = [];
	for (let t = 0; t < _; t++) {
		if (T[t]) continue;
		let n = o[t * 2], a = o[t * 2 + 1], s = f ? f[n] !== 0 : !1, l = i[n] !== 0, d = r[n], g = C[t * 3] - h, v = C[t * 3 + 1] - h, y = C[t * 3 + 2] - h, b = w[t * 3] + h, x = w[t * 3 + 1] + h, S = w[t * 3 + 2] + h;
		for (let i = t + 1; i < _; i++) {
			if (T[i] || !(w[i * 3] >= g && C[i * 3] <= b && w[i * 3 + 1] >= v && C[i * 3 + 1] <= x && w[i * 3 + 2] >= y && C[i * 3 + 2] <= S)) continue;
			let h = o[i * 2];
			if (s && f && f[h] !== 0) continue;
			let _ = o[i * 2 + 1];
			if (n === h || n === _ || a === h || a === _) continue;
			let D = r[h];
			if (l || D !== d) {
				if (D !== d && p) {
					let e = p[n], t = p[h];
					if (!(e & 65535 & t >>> 16) || !(t & 65535 & e >>> 16)) continue;
				}
				oe(e[n * 3], e[n * 3 + 1], e[n * 3 + 2], e[a * 3], e[a * 3 + 1], e[a * 3 + 2], e[h * 3], e[h * 3 + 1], e[h * 3 + 2], e[_ * 3], e[_ * 3 + 1], e[_ * 3 + 2], u).d2 < m && (re(c, t, i) || E.push(t, i));
			}
		}
	}
	return {
		refPos: new Float32Array(e),
		vtPairs: new Uint32Array(S),
		vtCount: S.length / 2,
		eePairs: new Uint32Array(E),
		eeCount: E.length / 2
	};
}
function ce(e, t, n, r, i, a, o, l, u, d, f) {
	if (l <= 0) return;
	let p = o * o;
	for (let i = 0; i < a.vtCount; i++) {
		let d = a.vtPairs[i * 2], m = a.vtPairs[i * 2 + 1], h = r[m * 4], g = r[m * 4 + 1], _ = r[m * 4 + 2], v = e[d * 3], y = e[d * 3 + 1], b = e[d * 3 + 2], x = e[h * 3], S = e[h * 3 + 1], C = e[h * 3 + 2], w = e[g * 3], T = e[g * 3 + 1], E = e[g * 3 + 2], D = e[_ * 3], O = e[_ * 3 + 1], k = e[_ * 3 + 2], A = Math.max(Math.min(x, w, D) - v, v - Math.max(x, w, D), 0), j = Math.max(Math.min(S, T, O) - y, y - Math.max(S, T, O), 0), M = Math.max(Math.min(C, E, k) - b, b - Math.max(C, E, k), 0);
		if (A * A + j * j + M * M >= p) continue;
		let N = ae(x, S, C, w, T, E, D, O, k, v, y, b), P = v - N.x, F = y - N.y, I = b - N.z, L = Math.hypot(P, F, I);
		if (L <= Z || L >= o) continue;
		let R = P / L, z = F / L, B = I / L, { load: V } = s(L, o, l), H = -N.u, U = -N.v, W = -N.w, G = c(1 * (v - t[d * 3]) + H * (x - t[h * 3]) + U * (w - t[g * 3]) + W * (D - t[_ * 3]), 1 * (y - t[d * 3 + 1]) + H * (S - t[h * 3 + 1]) + U * (T - t[g * 3 + 1]) + W * (O - t[_ * 3 + 1]), 1 * (b - t[d * 3 + 2]) + H * (C - t[h * 3 + 2]) + U * (E - t[g * 3 + 2]) + W * (k - t[_ * 3 + 2]), R, z, B, Math.min(n[d], n[h]) * V, u), K = -V * R + G.gx, q = -V * z + G.gy, J = -V * B + G.gz;
		f[d * 3] += +K, f[d * 3 + 1] += +q, f[d * 3 + 2] += +J, f[h * 3] += H * K, f[h * 3 + 1] += H * q, f[h * 3 + 2] += H * J, f[g * 3] += U * K, f[g * 3 + 1] += U * q, f[g * 3 + 2] += U * J, f[_ * 3] += W * K, f[_ * 3 + 1] += W * q, f[_ * 3 + 2] += W * J;
	}
	for (let r = 0; r < a.eeCount; r++) {
		let m = a.eePairs[r * 2], h = a.eePairs[r * 2 + 1], g = i[m * 2], _ = i[m * 2 + 1], v = i[h * 2], y = i[h * 2 + 1], b = e[g * 3], x = e[g * 3 + 1], S = e[g * 3 + 2], C = e[_ * 3], w = e[_ * 3 + 1], T = e[_ * 3 + 2], E = e[v * 3], D = e[v * 3 + 1], O = e[v * 3 + 2], k = e[y * 3], A = e[y * 3 + 1], j = e[y * 3 + 2], M = Math.max(Math.min(b, C) - Math.max(E, k), Math.min(E, k) - Math.max(b, C), 0), N = Math.max(Math.min(x, w) - Math.max(D, A), Math.min(D, A) - Math.max(x, w), 0), P = Math.max(Math.min(S, T) - Math.max(O, j), Math.min(O, j) - Math.max(S, T), 0);
		if (M * M + N * N + P * P >= p) continue;
		let F = oe(b, x, S, C, w, T, E, D, O, k, A, j, d), I = Math.hypot(F.sepX, F.sepY, F.sepZ);
		if (I <= Z || I >= o) continue;
		let L = F.sepX / I, R = F.sepY / I, z = F.sepZ / I, { load: B } = s(I, o, l), V = 1 - F.s, H = F.s, U = F.t - 1, W = -F.t, G = c(V * (b - t[g * 3]) + H * (C - t[_ * 3]) + U * (E - t[v * 3]) + W * (k - t[y * 3]), V * (x - t[g * 3 + 1]) + H * (w - t[_ * 3 + 1]) + U * (D - t[v * 3 + 1]) + W * (A - t[y * 3 + 1]), V * (S - t[g * 3 + 2]) + H * (T - t[_ * 3 + 2]) + U * (O - t[v * 3 + 2]) + W * (j - t[y * 3 + 2]), L, R, z, Math.min(n[g], n[v]) * B, u), K = -B * L + G.gx, q = -B * R + G.gy, J = -B * z + G.gz;
		f[g * 3] += V * K, f[g * 3 + 1] += V * q, f[g * 3 + 2] += V * J, f[_ * 3] += H * K, f[_ * 3 + 1] += H * q, f[_ * 3 + 2] += H * J, f[v * 3] += U * K, f[v * 3 + 1] += U * q, f[v * 3 + 2] += U * J, f[y * 3] += W * K, f[y * 3 + 1] += W * q, f[y * 3 + 2] += W * J;
	}
}
function le(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h = Math.hypot(e, t, n);
	if (h <= Z) return {
		valid: !1,
		nx: 0,
		ny: 0,
		nz: 0,
		sx: o,
		sy: s,
		sz: c,
		gap: 0
	};
	let g = e / h, _ = t / h, v = n / h, y = g * (r - o) + _ * (i - s) + v * (a - c), b = 0, x = o, S = s, C = c, w = g * (l - o) + _ * (u - s) + v * (d - c);
	w > b && (b = w, x = l, S = u, C = d);
	let T = g * (f - o) + _ * (p - s) + v * (m - c);
	T > b && (b = T, x = f, S = p, C = m);
	let E = y - b;
	return {
		valid: E > 0,
		nx: g,
		ny: _,
		nz: v,
		sx: x,
		sy: S,
		sz: C,
		gap: E
	};
}
function ue(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h = le(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m);
	return h.valid ? h : le(-e, -t, -n, r, i, a, o, s, c, l, u, d, f, p, m);
}
function de(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h = Math.hypot(e, t, n);
	if (h <= Z) return {
		valid: !1,
		nx: 0,
		ny: 0,
		nz: 0,
		sx: l,
		sy: u,
		sz: d,
		gap: 0
	};
	let g = e / h, _ = t / h, v = n / h, y = g * (r - l) + _ * (i - u) + v * (a - d), b = g * (o - l) + _ * (s - u) + v * (c - d), x = Math.min(y, b), S = 0, C = l, w = u, T = d, E = g * (f - l) + _ * (p - u) + v * (m - d);
	E > S && (S = E, C = f, w = p, T = m);
	let D = x - S;
	return {
		valid: D > 0,
		nx: g,
		ny: _,
		nz: v,
		sx: C,
		sy: w,
		sz: T,
		gap: D
	};
}
function fe(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h = de(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m);
	return h.valid ? h : de(-e, -t, -n, r, i, a, o, s, c, l, u, d, f, p, m);
}
function pe(e, t, n, r, i, a) {
	let o = e * e + t * t + n * n, s = r * r + i * i + a * a;
	if (o <= Z * Z || s <= Z * Z) return [
		0,
		0,
		0
	];
	let c = t * a - n * i, l = n * r - e * a, u = e * i - t * r, d = c * c + l * l + u * u;
	if (d <= 1e-8 * o * s) return [
		0,
		0,
		0
	];
	let f = 1 / Math.sqrt(d);
	return [
		c * f,
		l * f,
		u * f
	];
}
function me(e, t, n, r, i, a, o, s, c) {
	let l = o - r, u = s - i, d = c - a, f = l * l + u * u + d * d;
	if (f <= Z * Z) return [
		r,
		i,
		a
	];
	if ((e - r) ** 2 + (t - i) ** 2 + (n - a) ** 2 <= (e - o) ** 2 + (t - s) ** 2 + (n - c) ** 2) {
		let o = Math.max(0, Math.min(1, ((e - r) * l + (t - i) * u + (n - a) * d) / f));
		return [
			r + o * l,
			i + o * u,
			a + o * d
		];
	}
	let p = Math.max(0, Math.min(1, ((e - o) * -l + (t - s) * -u + (n - c) * -d) / f));
	return [
		o - p * l,
		s - p * u,
		c - p * d
	];
}
function he(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
	let m = o * (e - l) + s * (t - u) + c * (n - d) - p, h = m + o * r + s * i + c * a;
	return m < 0 ? +(h >= m) : h >= 0 ? 1 : Math.max(0, Math.min(1, m / (m - h) * f));
}
function ge(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
	let g = he(n, r, i, a, o, s, c, l, u, d, f, p, m, h);
	g < e[t] && (e[t] = g);
}
function _e(e, t, n, r, i, a, o, s, c) {
	return e * (i * c - a * s) - t * (r * c - a * o) + n * (r * s - i * o);
}
function ve(e, t, n, r, i) {
	let { tets: a, tetDmInv: o, minJacobian: s } = r, c = Math.max(.005, s * .1), l = a.length / 4;
	for (let r = 0; r < l; r++) {
		let l = a[r * 4], u = a[r * 4 + 1], d = a[r * 4 + 2], f = a[r * 4 + 3], p = t[l * 3], m = t[l * 3 + 1], h = t[l * 3 + 2], g = t[u * 3] - p, _ = t[u * 3 + 1] - m, v = t[u * 3 + 2] - h, y = t[d * 3] - p, b = t[d * 3 + 1] - m, x = t[d * 3 + 2] - h, S = t[f * 3] - p, C = t[f * 3 + 1] - m, w = t[f * 3 + 2] - h, T = n[l * 3], E = n[l * 3 + 1], D = n[l * 3 + 2], O = n[u * 3] - T, k = n[u * 3 + 1] - E, A = n[u * 3 + 2] - D, j = n[d * 3] - T, M = n[d * 3 + 1] - E, N = n[d * 3 + 2] - D, P = n[f * 3] - T, F = n[f * 3 + 1] - E, I = n[f * 3 + 2] - D;
		if (O * O + k * k + A * A + j * j + M * M + N * N + P * P + F * F + I * I < 1e-24) continue;
		let L = r * 9, R = _e(o[L], o[L + 1], o[L + 2], o[L + 3], o[L + 4], o[L + 5], o[L + 6], o[L + 7], o[L + 8]);
		if (!(R > 0)) continue;
		let z = _e(g, _, v, y, b, x, S, C, w) * R;
		if (z <= c) continue;
		let B = (_e(O, k, A, y, b, x, S, C, w) + _e(g, _, v, j, M, N, S, C, w) + _e(g, _, v, y, b, x, P, F, I)) * R, V = (_e(O, k, A, j, M, N, S, C, w) + _e(O, k, A, y, b, x, P, F, I) + _e(g, _, v, j, M, N, P, F, I)) * R, H = _e(O, k, A, j, M, N, P, F, I) * R, U = z > s + 1e-4 ? s : c, W = z + B / 3, G = z + 2 * B / 3 + V / 3, K = z + B + V + H;
		if (Math.min(z, W, G, K) >= U) continue;
		let q = (e) => ((H * e + V) * e + B) * e + z, J = [0], Y = 3 * H, X = 2 * V, Z = B, Q = -1, $ = -1;
		if (Math.abs(Y) > 1e-12) {
			let e = X * X - 4 * Y * Z;
			if (e >= 0) {
				let t = Math.sqrt(e), n = .5 / Y, r = (-X - t) * n, i = (-X + t) * n;
				Q = Math.min(r, i), $ = Math.max(r, i);
			}
		} else Math.abs(X) > 1e-12 && (Q = -Z / X);
		Q > 1e-6 && Q < 1 - 1e-6 && J.push(Q), $ > 1e-6 && $ < 1 - 1e-6 && $ > Q + 1e-6 && J.push($), J.push(1);
		let ee = 1;
		for (let e = 0; e + 1 < J.length; e++) {
			let t = J[e], n = J[e + 1];
			if (q(n) < U) {
				let e = t, r = n;
				for (let t = 0; t < 12; t++) {
					let t = .5 * (e + r);
					q(t) >= U ? e = t : r = t;
				}
				ee = Math.max(0, Math.min(1, e * i));
				break;
			}
		}
		ee < 1 && (ee < e[l] && (e[l] = ee), ee < e[u] && (e[u] = ee), ee < e[d] && (e[d] = ee), ee < e[f] && (e[f] = ee));
	}
}
function ye(e, t, n, r, i, a, o, s, c, l, u, d, f) {
	let p = e.length / 3, m = new Float32Array(p * 3), h = new Float32Array(p);
	for (let r = 0; r < p; r++) {
		let i = r * 3, a = t[i] - e[i], o = t[i + 1] - e[i + 1], s = t[i + 2] - e[i + 2];
		m[i] = a, m[i + 1] = o, m[i + 2] = s, !n[r] && c && c(r, e[i], e[i + 1], e[i + 2], m, i), h[r] = 1;
	}
	if (u && u(e, m), a && f?.enable) {
		let c = f.kinDriven, l = (e) => n[e] !== 0 || c !== void 0 && c[e] !== 0, u = f.clampPinBudget && s > 0 ? s * .75 : 0, d = (e, t, n, r) => {
			if (r > 0) {
				let i = e * e + t * t + n * n;
				if (i > r * r) {
					let a = r / Math.sqrt(i);
					return [
						e * a,
						t * a,
						n * a
					];
				}
			}
			return [
				e,
				t,
				n
			];
		}, h = (e, t, n) => d(e, t, n, u), g = (e, t, n) => d(e, t, n, s), _ = new Float32Array(p * 3), v = new Float32Array(p * 3), y = !1, b = (e, t, n, r, i) => {
			if (i <= 0 || l(e)) return;
			let a = t * i, o = n * i, s = r * i, c = e * 3;
			a > _[c] && (_[c] = a), -a > v[c] && (v[c] = -a), o > _[c + 1] && (_[c + 1] = o), -o > v[c + 1] && (v[c + 1] = -o), s > _[c + 2] && (_[c + 2] = s), -s > v[c + 2] && (v[c + 2] = -s), y = !0;
		};
		for (let t = 0; t < a.vtCount; t++) {
			let i = a.vtPairs[t * 2], s = a.vtPairs[t * 2 + 1], c = r[s * 4], u = r[s * 4 + 1], d = r[s * 4 + 2], f = n[i] !== 0, p = n[c] !== 0, _ = n[u] !== 0, v = n[d] !== 0, y = l(i), x = l(c), S = l(u), C = l(d);
			if (y && x && S && C) continue;
			let w = m[i * 3], T = m[i * 3 + 1], E = m[i * 3 + 2], D = m[c * 3], O = m[c * 3 + 1], k = m[c * 3 + 2], A = m[u * 3], j = m[u * 3 + 1], M = m[u * 3 + 2], N = m[d * 3], P = m[d * 3 + 1], F = m[d * 3 + 2], I = w * w + T * T + E * E, L = D * D + O * O + k * k, R = A * A + j * j + M * M, z = N * N + P * P + F * F, B = y && I > 0, V = x && L > 0 || S && R > 0 || C && z > 0;
			if (!B && !V) continue;
			let H = e[i * 3], U = e[i * 3 + 1], W = e[i * 3 + 2], G = e[c * 3], K = e[c * 3 + 1], q = e[c * 3 + 2], J = e[u * 3], Y = e[u * 3 + 1], X = e[u * 3 + 2], Z = e[d * 3], Q = e[d * 3 + 1], $ = e[d * 3 + 2], [ee, te, re] = f ? h(w, T, E) : g(w, T, E), [ie, oe, se] = p ? h(D, O, k) : g(D, O, k), [ce, le, de] = _ ? h(A, j, M) : g(A, j, M), [fe, me, he] = v ? h(N, P, F) : g(N, P, F), ge = Math.min(H, H + ee), _e = Math.max(H, H + ee), ve = Math.min(U, U + te), ye = Math.max(U, U + te), be = Math.min(W, W + re), xe = Math.max(W, W + re), Se = Math.min(G, J, Z, G + ie, J + ce, Z + fe), Ce = Math.max(G, J, Z, G + ie, J + ce, Z + fe), we = Math.min(K, Y, Q, K + oe, Y + le, Q + me), Te = Math.max(K, Y, Q, K + oe, Y + le, Q + me), Ee = Math.min(q, X, $, q + se, X + de, $ + he), De = Math.max(q, X, $, q + se, X + de, $ + he), Oe = 5e-4;
			if (_e + Oe < Se || Ce + Oe < ge || ye + Oe < we || Te + Oe < ve || xe + Oe < Ee || De + Oe < be) continue;
			let ke = ne(Math.max(1, Math.abs(H), Math.abs(U), Math.abs(W), Math.abs(G), Math.abs(K), Math.abs(q), Math.abs(J), Math.abs(Y), Math.abs(X), Math.abs(Z), Math.abs(Q), Math.abs($))), Ae = ae(G, K, q, J, Y, X, Z, Q, $, H, U, W), je = ue(H - Ae.x, U - Ae.y, W - Ae.z, H, U, W, G, K, q, J, Y, X, Z, Q, $);
			if (je.valid || (je.gap = 0), !je.valid || je.gap < 2 * ke) {
				let [e, t, n] = pe(J - G, Y - K, X - q, Z - G, Q - K, $ - q), r = [
					[
						e,
						t,
						n
					],
					[
						t * (X - q) - n * (Y - K),
						n * (J - G) - e * (X - q),
						e * (Y - K) - t * (J - G)
					],
					[
						t * ($ - q) - n * (Q - K),
						n * (Z - G) - e * ($ - q),
						e * (Q - K) - t * (Z - G)
					],
					[
						t * ($ - X) - n * (Q - Y),
						n * (Z - J) - e * ($ - X),
						e * (Q - Y) - t * (Z - J)
					]
				];
				for (let [e, t, n] of r) {
					let r = ue(e, t, n, H, U, W, G, K, q, J, Y, X, Z, Q, $);
					r.valid && r.gap > je.gap && (je = r);
				}
			}
			if (!je.valid || je.gap <= 0) continue;
			let Me = Math.max(2 * ke, Math.min(je.gap * (1 - o), 2e-4)), Ne = je.nx, Pe = je.ny, Fe = je.nz;
			if (B && (!x || !S || !C) && Ne * ee + Pe * te + Fe * re < 0) {
				let e = Ne * (H + ee) + Pe * (U + te) + Fe * (W + re);
				x || b(c, -Ne, -Pe, -Fe, Ne * (G + ie) + Pe * (K + oe) + Fe * (q + se) - (e - Me)), S || b(u, -Ne, -Pe, -Fe, Ne * (J + ce) + Pe * (Y + le) + Fe * (X + de) - (e - Me)), C || b(d, -Ne, -Pe, -Fe, Ne * (Z + fe) + Pe * (Q + me) + Fe * ($ + he) - (e - Me));
			}
			if (!y && V) {
				let e = -1e400, t = !1;
				if (x && (Ne * ie + Pe * oe + Fe * se > 0 && (t = !0), e = Math.max(e, Ne * (G + ie) + Pe * (K + oe) + Fe * (q + se))), S && (Ne * ce + Pe * le + Fe * de > 0 && (t = !0), e = Math.max(e, Ne * (J + ce) + Pe * (Y + le) + Fe * (X + de))), C && (Ne * fe + Pe * me + Fe * he > 0 && (t = !0), e = Math.max(e, Ne * (Z + fe) + Pe * (Q + me) + Fe * ($ + he))), t) {
					let t = Ne * (H + ee) + Pe * (U + te) + Fe * (W + re);
					b(i, Ne, Pe, Fe, e + Me - t);
				}
			}
		}
		for (let t = 0; t < a.eeCount; t++) {
			let r = a.eePairs[t * 2], s = a.eePairs[t * 2 + 1], c = i[r * 2], u = i[r * 2 + 1], d = i[s * 2], f = i[s * 2 + 1], p = n[c] !== 0, _ = n[u] !== 0, v = n[d] !== 0, y = n[f] !== 0, x = l(c), S = l(u), C = l(d), w = l(f);
			if (x && S && C && w) continue;
			let T = m[c * 3], E = m[c * 3 + 1], D = m[c * 3 + 2], O = m[u * 3], k = m[u * 3 + 1], A = m[u * 3 + 2], j = m[d * 3], M = m[d * 3 + 1], N = m[d * 3 + 2], P = m[f * 3], F = m[f * 3 + 1], I = m[f * 3 + 2], L = x && T * T + E * E + D * D > 0 || S && O * O + k * k + A * A > 0, R = C && j * j + M * M + N * N > 0 || w && P * P + F * F + I * I > 0;
			if (!L && !R) continue;
			let z = e[c * 3], B = e[c * 3 + 1], V = e[c * 3 + 2], H = e[u * 3], U = e[u * 3 + 1], W = e[u * 3 + 2], G = e[d * 3], K = e[d * 3 + 1], q = e[d * 3 + 2], J = e[f * 3], Y = e[f * 3 + 1], X = e[f * 3 + 2], [Q, $, ee] = p ? h(T, E, D) : g(T, E, D), [te, re, ie] = _ ? h(O, k, A) : g(O, k, A), [ae, se, ce] = v ? h(j, M, N) : g(j, M, N), [le, ue, de] = y ? h(P, F, I) : g(P, F, I), he = Math.min(z, H, z + Q, H + te), ge = Math.max(z, H, z + Q, H + te), _e = Math.min(B, U, B + $, U + re), ve = Math.max(B, U, B + $, U + re), ye = Math.min(V, W, V + ee, W + ie), be = Math.max(V, W, V + ee, W + ie), xe = Math.min(G, J, G + ae, J + le), Se = Math.max(G, J, G + ae, J + le), Ce = Math.min(K, Y, K + se, Y + ue), we = Math.max(K, Y, K + se, Y + ue), Te = Math.min(q, X, q + ce, X + de), Ee = Math.max(q, X, q + ce, X + de), De = 5e-4;
			if (ge + De < xe || Se + De < he || ve + De < Ce || we + De < _e || be + De < Te || Ee + De < ye) continue;
			let Oe = ne(Math.max(1, Math.abs(z), Math.abs(B), Math.abs(V), Math.abs(H), Math.abs(U), Math.abs(W), Math.abs(G), Math.abs(K), Math.abs(q), Math.abs(J), Math.abs(Y), Math.abs(X))), ke = H - z, Ae = U - B, je = W - V, Me = J - G, Ne = Y - K, Pe = X - q, Fe = oe(z, B, V, H, U, W, G, K, q, J, Y, X, Z * Z), Ie = Fe.sepX, Le = Fe.sepY, Re = Fe.sepZ, ze = fe(Ie, Le, Re, z, B, V, H, U, W, G, K, q, J, Y, X);
			if (ze.valid || (ze.gap = 0), !ze.valid || ze.gap < 2 * Oe) {
				let e = ke * ke + Ae * Ae + je * je, t = Me * Me + Ne * Ne + Pe * Pe, n = pe(Me, Ne, Pe, ke, Ae, je), r = me(z, B, V, G, K, q, J, Y, X), i = me(H, U, W, G, K, q, J, Y, X), a = me(G, K, q, z, B, V, H, U, W), o = me(J, Y, X, z, B, V, H, U, W), s = e > Z * Z ? (Ie * ke + Le * Ae + Re * je) / e : 0, c = t > Z * Z ? (Ie * Me + Le * Ne + Re * Pe) / t : 0, l = [
					n,
					[
						z - r[0],
						B - r[1],
						V - r[2]
					],
					[
						H - i[0],
						U - i[1],
						W - i[2]
					],
					[
						a[0] - G,
						a[1] - K,
						a[2] - q
					],
					[
						o[0] - J,
						o[1] - Y,
						o[2] - X
					],
					e > Z * Z ? [
						Ie - s * ke,
						Le - s * Ae,
						Re - s * je
					] : [
						0,
						0,
						0
					],
					t > Z * Z ? [
						Ie - c * Me,
						Le - c * Ne,
						Re - c * Pe
					] : [
						0,
						0,
						0
					]
				];
				for (let [e, t, n] of l) {
					let r = fe(e, t, n, z, B, V, H, U, W, G, K, q, J, Y, X);
					r.valid && r.gap > ze.gap && (ze = r);
				}
			}
			if (!ze.valid || ze.gap <= 0) continue;
			let Be = Math.max(2 * Oe, Math.min(ze.gap * (1 - o), 2e-4)), Ve = ze.nx, He = ze.ny, Ue = ze.nz;
			if (L && (!C || !w)) {
				let e = 1e400, t = !1;
				x && (Ve * Q + He * $ + Ue * ee < 0 && (t = !0), e = Math.min(e, Ve * (z + Q) + He * (B + $) + Ue * (V + ee))), S && (Ve * te + He * re + Ue * ie < 0 && (t = !0), e = Math.min(e, Ve * (H + te) + He * (U + re) + Ue * (W + ie))), t && (C || b(d, -Ve, -He, -Ue, Ve * (G + ae) + He * (K + se) + Ue * (q + ce) - (e - Be)), w || b(f, -Ve, -He, -Ue, Ve * (J + le) + He * (Y + ue) + Ue * (X + de) - (e - Be)));
			}
			if (R && (!x || !S)) {
				let e = -1e400, t = !1;
				C && (Ve * ae + He * se + Ue * ce > 0 && (t = !0), e = Math.max(e, Ve * (G + ae) + He * (K + se) + Ue * (q + ce))), w && (Ve * le + He * ue + Ue * de > 0 && (t = !0), e = Math.max(e, Ve * (J + le) + He * (Y + ue) + Ue * (X + de))), t && (x || b(c, Ve, He, Ue, e + Be - (Ve * (z + Q) + He * (B + $) + Ue * (V + ee))), S || b(u, Ve, He, Ue, e + Be - (Ve * (H + te) + He * (U + re) + Ue * (W + ie))));
			}
		}
		if (y) for (let n = 0; n < p; n++) {
			if (l(n)) continue;
			let r = n * 3, i = _[r] - v[r], a = _[r + 1] - v[r + 1], o = _[r + 2] - v[r + 2];
			(i !== 0 || a !== 0 || o !== 0) && (m[r] += i, m[r + 1] += a, m[r + 2] += o, t[r] = e[r] + m[r], t[r + 1] = e[r + 1] + m[r + 1], t[r + 2] = e[r + 2] + m[r + 2]);
		}
	}
	if (d && d(e, m, h), l && l.tets.length > 0 && ve(h, e, m, l, o), a) {
		for (let t = 0; t < a.vtCount; t++) {
			let n = a.vtPairs[t * 2], i = a.vtPairs[t * 2 + 1], s = r[i * 4], c = r[i * 4 + 1], l = r[i * 4 + 2], u = m[n * 3], d = m[n * 3 + 1], f = m[n * 3 + 2], p = m[s * 3], g = m[s * 3 + 1], _ = m[s * 3 + 2], v = m[c * 3], y = m[c * 3 + 1], b = m[c * 3 + 2], x = m[l * 3], S = m[l * 3 + 1], C = m[l * 3 + 2], w = u * u + d * d + f * f, T = p * p + g * g + _ * _, E = v * v + y * y + b * b, D = x * x + S * S + C * C;
			if (w === 0 && T === 0 && E === 0 && D === 0) continue;
			let O = e[n * 3], k = e[n * 3 + 1], A = e[n * 3 + 2], j = e[s * 3], M = e[s * 3 + 1], N = e[s * 3 + 2], P = e[c * 3], F = e[c * 3 + 1], I = e[c * 3 + 2], L = e[l * 3], R = e[l * 3 + 1], z = e[l * 3 + 2], B = Math.max(1, Math.abs(O), Math.abs(k), Math.abs(A)), V = (Math.sqrt(w) + 24 * ne(B)) * te + 1e-5 * B, H = Math.min(j, P, L), U = Math.min(M, F, R), W = Math.min(N, I, z), G = Math.max(j, P, L), K = Math.max(M, F, R), q = Math.max(N, I, z), J = Math.max(1, Math.abs(H), Math.abs(U), Math.abs(W), Math.abs(G), Math.abs(K), Math.abs(q)), Y = Math.max(G - H, K - U, q - W), X = V + ((Math.sqrt(Math.max(T, E, D)) + 24 * ne(J) + .01 * Y) * te + 1e-5 * J);
			if (O + X < H || G + X < O || k + X < U || K + X < k || A + X < W || q + X < A) continue;
			let Z = ne(Math.max(1, B, Math.abs(j), Math.abs(M), Math.abs(N), Math.abs(P), Math.abs(F), Math.abs(I), Math.abs(L), Math.abs(R), Math.abs(z))), Q = ae(j, M, N, P, F, I, L, R, z, O, k, A), $ = ue(O - Q.x, k - Q.y, A - Q.z, O, k, A, j, M, N, P, F, I, L, R, z);
			if ($.valid || ($.gap = 0), !$.valid || $.gap < 2 * Z) {
				let [e, t, n] = pe(P - j, F - M, I - N, L - j, R - M, z - N), r = [
					[
						e,
						t,
						n
					],
					[
						t * (I - N) - n * (F - M),
						n * (P - j) - e * (I - N),
						e * (F - M) - t * (P - j)
					],
					[
						t * (z - N) - n * (R - M),
						n * (L - j) - e * (z - N),
						e * (R - M) - t * (L - j)
					],
					[
						t * (z - I) - n * (R - F),
						n * (L - P) - e * (z - I),
						e * (R - F) - t * (L - P)
					]
				];
				for (let [e, t, n] of r) {
					let r = ue(e, t, n, O, k, A, j, M, N, P, F, I, L, R, z);
					r.valid && r.gap > $.gap && ($ = r);
				}
			}
			if (!$.valid || $.gap <= 0) continue;
			let ee = Math.max(-($.nx * u + $.ny * d + $.nz * f), 0), re = Math.max(0, $.nx * p + $.ny * g + $.nz * _, $.nx * v + $.ny * y + $.nz * b, $.nx * x + $.ny * S + $.nz * C), ie = .5;
			if ($.gap >= 2 * Z) {
				let e = ee + re;
				e > 0 && (ie = re / e);
				let t = Math.max(.05, Z / $.gap);
				ie = Math.max(t, Math.min(1 - t, ie));
			}
			let oe = $.sx + ie * $.gap * $.nx, se = $.sy + ie * $.gap * $.ny, ce = $.sz + ie * $.gap * $.nz;
			ge(h, n, O, k, A, u, d, f, $.nx, $.ny, $.nz, oe, se, ce, o, Z), ge(h, s, j, M, N, p, g, _, -$.nx, -$.ny, -$.nz, oe, se, ce, o, Z), ge(h, c, P, F, I, v, y, b, -$.nx, -$.ny, -$.nz, oe, se, ce, o, Z), ge(h, l, L, R, z, x, S, C, -$.nx, -$.ny, -$.nz, oe, se, ce, o, Z);
		}
		for (let t = 0; t < a.eeCount; t++) {
			let n = a.eePairs[t * 2], r = a.eePairs[t * 2 + 1], s = i[n * 2], c = i[n * 2 + 1], l = i[r * 2], u = i[r * 2 + 1], d = m[s * 3], f = m[s * 3 + 1], p = m[s * 3 + 2], g = m[c * 3], _ = m[c * 3 + 1], v = m[c * 3 + 2], y = m[l * 3], b = m[l * 3 + 1], x = m[l * 3 + 2], S = m[u * 3], C = m[u * 3 + 1], w = m[u * 3 + 2], T = d * d + f * f + p * p, E = g * g + _ * _ + v * v, D = y * y + b * b + x * x, O = S * S + C * C + w * w;
			if (T === 0 && E === 0 && D === 0 && O === 0) continue;
			let k = e[s * 3], A = e[s * 3 + 1], j = e[s * 3 + 2], M = e[c * 3], N = e[c * 3 + 1], P = e[c * 3 + 2], F = e[l * 3], I = e[l * 3 + 1], L = e[l * 3 + 2], R = e[u * 3], z = e[u * 3 + 1], B = e[u * 3 + 2], V = Math.min(k, M), H = Math.min(A, N), U = Math.min(j, P), W = Math.max(k, M), G = Math.max(A, N), K = Math.max(j, P), q = Math.max(1, Math.abs(V), Math.abs(H), Math.abs(U), Math.abs(W), Math.abs(G), Math.abs(K)), J = Math.max(W - V, G - H, K - U), Y = (Math.sqrt(Math.max(T, E)) + 24 * ne(q) + .01 * J) * te + 1e-5 * q, X = Math.min(F, R), Q = Math.min(I, z), $ = Math.min(L, B), ee = Math.max(F, R), re = Math.max(I, z), ie = Math.max(L, B), ae = Math.max(1, Math.abs(X), Math.abs(Q), Math.abs($), Math.abs(ee), Math.abs(re), Math.abs(ie)), se = Math.max(ee - X, re - Q, ie - $), ce = Y + ((Math.sqrt(Math.max(D, O)) + 24 * ne(ae) + .01 * se) * te + 1e-5 * ae);
			if (W + ce < X || ee + ce < V || G + ce < Q || re + ce < H || K + ce < $ || ie + ce < U) continue;
			let le = ne(Math.max(q, ae)), ue = M - k, de = N - A, he = P - j, _e = R - F, ve = z - I, ye = B - L, be = oe(k, A, j, M, N, P, F, I, L, R, z, B, Z * Z), xe = be.sepX, Se = be.sepY, Ce = be.sepZ, we = fe(xe, Se, Ce, k, A, j, M, N, P, F, I, L, R, z, B);
			if (we.valid || (we.gap = 0), !we.valid || we.gap < 2 * le) {
				let e = ue * ue + de * de + he * he, t = _e * _e + ve * ve + ye * ye, n = pe(_e, ve, ye, ue, de, he), r = me(k, A, j, F, I, L, R, z, B), i = me(M, N, P, F, I, L, R, z, B), a = me(F, I, L, k, A, j, M, N, P), o = me(R, z, B, k, A, j, M, N, P), s = e > Z * Z ? (xe * ue + Se * de + Ce * he) / e : 0, c = t > Z * Z ? (xe * _e + Se * ve + Ce * ye) / t : 0, l = [
					n,
					[
						k - r[0],
						A - r[1],
						j - r[2]
					],
					[
						M - i[0],
						N - i[1],
						P - i[2]
					],
					[
						a[0] - F,
						a[1] - I,
						a[2] - L
					],
					[
						o[0] - R,
						o[1] - z,
						o[2] - B
					],
					e > Z * Z ? [
						xe - s * ue,
						Se - s * de,
						Ce - s * he
					] : [
						0,
						0,
						0
					],
					t > Z * Z ? [
						xe - c * _e,
						Se - c * ve,
						Ce - c * ye
					] : [
						0,
						0,
						0
					]
				];
				for (let [e, t, n] of l) {
					let r = fe(e, t, n, k, A, j, M, N, P, F, I, L, R, z, B);
					r.valid && r.gap > we.gap && (we = r);
				}
			}
			if (!we.valid || we.gap <= 0) continue;
			let Te = Math.max(0, -(we.nx * d + we.ny * f + we.nz * p), -(we.nx * g + we.ny * _ + we.nz * v)), Ee = Math.max(0, we.nx * y + we.ny * b + we.nz * x, we.nx * S + we.ny * C + we.nz * w), De = .5;
			if (we.gap >= 2 * le) {
				let e = Te + Ee;
				e > 0 && (De = Ee / e);
				let t = Math.max(.05, le / we.gap);
				De = Math.max(t, Math.min(1 - t, De));
			}
			let Oe = we.sx + De * we.gap * we.nx, ke = we.sy + De * we.gap * we.ny, Ae = we.sz + De * we.gap * we.nz;
			ge(h, s, k, A, j, d, f, p, we.nx, we.ny, we.nz, Oe, ke, Ae, o, le), ge(h, c, M, N, P, g, _, v, we.nx, we.ny, we.nz, Oe, ke, Ae, o, le), ge(h, l, F, I, L, y, b, x, -we.nx, -we.ny, -we.nz, Oe, ke, Ae, o, le), ge(h, u, R, z, B, S, C, w, -we.nx, -we.ny, -we.nz, Oe, ke, Ae, o, le);
		}
	}
	let g = s * (1 - 1e-6), _ = !1, v = a?.refPos ?? null, y = !!f?.clampPinBudget;
	for (let t = 0; t < p; t++) {
		let r = t * 3, i = e[r], a = e[r + 1], o = e[r + 2], c = n[t] ? 1 : h[t], l = m[r] * c, u = m[r + 1] * c, d = m[r + 2] * c, f = 1, p = n[t] ? s * .75 : s;
		if (v && (!n[t] || y) && p > 0) {
			let e = i - v[r], t = a - v[r + 1], n = o - v[r + 2], s = l * l + u * u + d * d, c = e + l, m = t + u, h = n + d;
			if (Math.hypot(c, m, h) > p && s > 0) {
				let r = 2 * (e * l + t * u + n * d), i = e * e + t * t + n * n - p * p, a = Math.sqrt(Math.max(r * r - 4 * s * i, 0)), o = r >= 0 ? -2 * i / Math.max(r + a, 1e-30) : (-r + a) / Math.max(2 * s, 1e-30);
				f = Math.max(0, Math.min(1, o));
			}
		}
		let b = i + l * f, x = a + u * f, S = o + d * f;
		e[r] = b, e[r + 1] = x, e[r + 2] = S, v && s > 0 && (f < 1 || Math.hypot(b - v[r], x - v[r + 1], S - v[r + 2]) >= g) && (_ = !0);
	}
	return _;
}
// src/core/cpu/CpuReferenceBackend.ts
function be(e) {
	return [
		-e[0],
		-e[1],
		-e[2],
		e[3]
	];
}
function xe(e, t, n, r) {
	let i = e[0], a = e[1], o = e[2], s = e[3], c = 2 * (a * r - o * n), l = 2 * (o * t - i * r), u = 2 * (i * n - a * t);
	return [
		t + s * c + (a * u - o * l),
		n + s * l + (o * c - i * u),
		r + s * u + (i * l - a * c)
	];
}
function Se(e, t, n, r, i, a, o, s, c, l, u, d) {
	let f = r - e, p = i - t, m = a - n, h = o - e, g = s - t, _ = c - n, v = p * _ - m * g, y = m * h - f * _, b = f * g - p * h, x = v * v + y * y + b * b;
	if (x > 1e-14) {
		let r = l - e, i = u - t, a = d - n, o = i * _ - a * g, s = a * h - r * _, c = r * g - i * h, S = (o * v + s * y + c * b) / x, C = p * a - m * i, w = m * r - f * a, T = f * i - p * r, E = (C * v + w * y + T * b) / x, D = 1 - S - E;
		if (D >= 0 && S >= 0 && E >= 0) return {
			px: e + S * f + E * h,
			py: t + S * p + E * g,
			pz: n + S * m + E * _,
			bu: D,
			bv: S,
			bw: E
		};
	}
	let S = e, C = t, w = n, T = 1, E = 0, D = 0, O = (l - e) ** 2 + (u - t) ** 2 + (d - n) ** 2, k = (e, t, n, r, i, a, o) => {
		let s = r * r + i * i + a * a;
		if (s > 1e-14) {
			let c = Math.max(0, Math.min(1, ((l - e) * r + (u - t) * i + (d - n) * a) / s)), f = e + c * r, p = t + c * i, m = n + c * a, h = (l - f) ** 2 + (u - p) ** 2 + (d - m) ** 2;
			h < O && (O = h, S = f, C = p, w = m, o === 0 ? (T = 1 - c, E = c, D = 0) : o === 1 ? (T = 0, E = 1 - c, D = c) : (T = c, E = 0, D = 1 - c));
		}
	};
	return k(e, t, n, f, p, m, 0), k(r, i, a, o - r, s - i, c - a, 1), k(o, s, c, e - o, t - s, n - c, 2), {
		px: S,
		py: C,
		pz: w,
		bu: T,
		bv: E,
		bw: D
	};
}
function Ce(e, t, n, r, i, a, o, s, c, l, u, d) {
	let f = r - e, p = i - t, m = a - n, h = l - o, g = u - s, _ = d - c, v = e - o, y = t - s, b = n - c, x = f * f + p * p + m * m, S = h * h + g * g + _ * _, C = h * v + g * y + _ * b, w = 0, T = 0;
	if (x <= 1e-12 && S <= 1e-12) return [0, 0];
	if (x <= 1e-12) T = Math.max(0, Math.min(1, C / S));
	else {
		let e = f * v + p * y + m * b;
		if (S <= 1e-12) w = Math.max(0, Math.min(1, -e / x));
		else {
			let t = f * h + p * g + m * _, n = p * _ - m * g, r = m * h - f * _, i = f * g - p * h, a = n * n + r * r + i * i;
			if (a > 1e-8 * x * S) {
				let o = g * b - _ * y, s = _ * v - h * b, c = h * y - g * v;
				w = Math.max(0, Math.min(1, (n * o + r * s + i * c) / a)), T = (t * w + C) / S, T < 0 ? (T = 0, w = Math.max(0, Math.min(1, -e / x))) : T > 1 && (T = 1, w = Math.max(0, Math.min(1, (t - e) / x)));
			} else w = .5 * (Math.max(0, Math.min(1, -e / x)) + Math.max(0, Math.min(1, (t - e) / x))), T = Math.max(0, Math.min(1, (t * w + C) / S));
		}
	}
	return [w, T];
}
function we(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
	let h = r - e, g = i - t, _ = a - n, v = o - e, y = s - t, b = c - n, x = g * b - _ * y, S = _ * v - h * b, C = h * y - g * v, w = x * x + S * S + C * C, T = f - l, E = p - u, D = m - d;
	if (w > 1e-14) {
		let r = x * T + S * E + C * D;
		if (Math.abs(r) > 1e-10) {
			let i = (x * (e - l) + S * (t - u) + C * (n - d)) / r;
			if (i >= 0 && i <= 1) {
				let r = l + i * T, a = u + i * E, o = d + i * D, s = r - e, c = a - t, f = o - n, p = ((c * b - f * y) * x + (f * v - s * b) * S + (s * y - c * v) * C) / w, m = ((g * f - _ * c) * x + (_ * s - h * f) * S + (h * c - g * s) * C) / w, O = 1 - p - m;
				if (O >= 0 && p >= 0 && m >= 0) return {
					bu: O,
					bv: p,
					bw: m,
					tpx: r,
					tpy: a,
					tpz: o,
					spx: r,
					spy: a,
					spz: o,
					segT: i,
					distSq: 0
				};
			}
		}
	}
	let O = [], k = Se(e, t, n, r, i, a, o, s, c, l, u, d);
	O.push({
		bu: k.bu,
		bv: k.bv,
		bw: k.bw,
		tpx: k.px,
		tpy: k.py,
		tpz: k.pz,
		spx: l,
		spy: u,
		spz: d,
		segT: 0,
		distSq: (k.px - l) ** 2 + (k.py - u) ** 2 + (k.pz - d) ** 2
	});
	let A = Se(e, t, n, r, i, a, o, s, c, f, p, m);
	O.push({
		bu: A.bu,
		bv: A.bv,
		bw: A.bw,
		tpx: A.px,
		tpy: A.py,
		tpz: A.pz,
		spx: f,
		spy: p,
		spz: m,
		segT: 1,
		distSq: (A.px - f) ** 2 + (A.py - p) ** 2 + (A.pz - m) ** 2
	});
	let j = (e, t, n, r, i, a, o) => {
		let [s, c] = Ce(e, t, n, r, i, a, l, u, d, f, p, m), h = e + s * (r - e), g = t + s * (i - t), _ = n + s * (a - n), v = l + c * T, y = u + c * E, b = d + c * D;
		O.push({
			bu: o === 0 ? 1 - s : o === 1 ? 0 : s,
			bv: o === 0 ? s : o === 1 ? 1 - s : 0,
			bw: o === 0 ? 0 : o === 1 ? s : 1 - s,
			tpx: h,
			tpy: g,
			tpz: _,
			spx: v,
			spy: y,
			spz: b,
			segT: c,
			distSq: (h - v) ** 2 + (g - y) ** 2 + (_ - b) ** 2
		});
	};
	j(e, t, n, r, i, a, 0), j(r, i, a, o, s, c, 1), j(o, s, c, e, t, n, 2);
	let M = O[0].distSq;
	for (let e = 1; e < 5; e++) O[e].distSq < M && (M = O[e].distSq);
	let N = 1e-4 * Math.max(M, 1e-4), P = 0, F = 0, I = 0, L = 0, R = 0, z = 0, B = 0, V = 0, H = 0, U = 0, W = 0;
	for (let e = 0; e < 5; e++) {
		let t = O[e].distSq - M;
		if (t < N) {
			let n = 1 - t / N;
			P += n, F += n * O[e].bu, I += n * O[e].bv, L += n * O[e].bw, R += n * O[e].tpx, z += n * O[e].tpy, B += n * O[e].tpz, V += n * O[e].spx, H += n * O[e].spy, U += n * O[e].spz, W += n * O[e].segT;
		}
	}
	let G = 1 / Math.max(P, 1e-12);
	return F *= G, I *= G, L *= G, R *= G, z *= G, B *= G, V *= G, H *= G, U *= G, W *= G, {
		bu: F,
		bv: I,
		bw: L,
		tpx: R,
		tpy: z,
		tpz: B,
		spx: V,
		spy: H,
		spz: U,
		segT: W,
		distSq: (R - V) ** 2 + (z - H) ** 2 + (B - U) ** 2
	};
}
function Te(e, t, n, r) {
	if (e.type === "plane") {
		let i = e.p0[0], a = e.p0[1], o = e.p0[2], s = t * i + n * a + r * o - e.p1[0], c = e.p1[0] - e.prevP1[0];
		return {
			gap: s,
			nx: i,
			ny: a,
			nz: o,
			dispX: i * c,
			dispY: a * c,
			dispZ: o * c
		};
	}
	if (e.type === "sphere") {
		let i = t - e.p0[0], a = n - e.p0[1], o = r - e.p0[2], s = Math.hypot(i, a, o), c = s > 1e-7 ? i / s : 0, l = s > 1e-7 ? a / s : 1, u = s > 1e-7 ? o / s : 0, d = s - e.radius, [f, p, m] = xe(be(e.quat), c * e.radius, l * e.radius, u * e.radius), [h, g, _] = xe(e.prevQuat, f, p, m);
		return {
			gap: d,
			nx: c,
			ny: l,
			nz: u,
			dispX: e.p0[0] + c * e.radius - (e.prevP0[0] + h),
			dispY: e.p0[1] + l * e.radius - (e.prevP0[1] + g),
			dispZ: e.p0[2] + u * e.radius - (e.prevP0[2] + _)
		};
	}
	if (e.type === "capsule") {
		let i = e.p1[0] - e.p0[0], a = e.p1[1] - e.p0[1], o = e.p1[2] - e.p0[2], s = i * i + a * a + o * o, c = 0;
		s > 1e-12 && (c = Math.max(0, Math.min(1, ((t - e.p0[0]) * i + (n - e.p0[1]) * a + (r - e.p0[2]) * o) / s)));
		let l = e.p0[0] + c * i, u = e.p0[1] + c * a, d = e.p0[2] + c * o, f = e.prevP0[0] + c * (e.prevP1[0] - e.prevP0[0]), p = e.prevP0[1] + c * (e.prevP1[1] - e.prevP0[1]), m = e.prevP0[2] + c * (e.prevP1[2] - e.prevP0[2]), h = t - l, g = n - u, _ = r - d, v = Math.hypot(h, g, _), y = v > 1e-7 ? h / v : 0, b = v > 1e-7 ? g / v : 1, x = v > 1e-7 ? _ / v : 0, S = e.radius, [C, w, T] = xe(be(e.quat), y * S, b * S, x * S), [E, D, O] = xe(e.prevQuat, C, w, T);
		return {
			gap: v - S,
			nx: y,
			ny: b,
			nz: x,
			dispX: l + y * S - (f + E),
			dispY: u + b * S - (p + D),
			dispZ: d + x * S - (m + O)
		};
	}
	if (e.type === "cylinder") {
		let [i, a, o] = xe(be(e.quat), t - e.p0[0], n - e.p0[1], r - e.p0[2]), s = e.radius, c = e.p1[0], l = Math.hypot(i, o), u = l - s, d = Math.abs(a) - c, f = l > 1e-7 ? i / l : 1, p = l > 1e-7 ? o / l : 0, m = a < 0 ? -1 : 1, h, g = 0, _ = 0, v = 0, y = 0, b = 0, x = 0;
		if (u > 0 || d > 0) {
			let e = Math.max(u, 0), t = Math.max(d, 0);
			h = Math.hypot(e, t);
			let n = h > 1e-7 ? 1 / h : 0;
			g = f * e * n, _ = m * t * n, v = p * e * n;
			let r = Math.min(l, s);
			y = f * r, b = Math.max(-c, Math.min(c, a)), x = p * r;
		} else u >= d ? (h = u, g = f, _ = 0, v = p, y = f * s, b = a, x = p * s) : (h = d, g = 0, _ = m, v = 0, y = i, b = m * c, x = o);
		let [S, C, w] = xe(e.quat, g, _, v), [T, E, D] = xe(e.quat, y, b, x), [O, k, A] = xe(e.prevQuat, y, b, x);
		return {
			gap: h,
			nx: S,
			ny: C,
			nz: w,
			dispX: e.p0[0] + T - (e.prevP0[0] + O),
			dispY: e.p0[1] + E - (e.prevP0[1] + k),
			dispZ: e.p0[2] + D - (e.prevP0[2] + A)
		};
	}
	let [i, a, o] = xe(be(e.quat), t - e.p0[0], n - e.p0[1], r - e.p0[2]), s = e.p1[0], c = e.p1[1], l = e.p1[2], u = Math.abs(i) - s, d = Math.abs(a) - c, f = Math.abs(o) - l, p, m = 0, h = 0, g = 0, _ = Math.max(-s, Math.min(s, i)), v = Math.max(-c, Math.min(c, a)), y = Math.max(-l, Math.min(l, o));
	if (u > 0 || d > 0 || f > 0) {
		let e = Math.max(u, 0), t = Math.max(d, 0), n = Math.max(f, 0);
		p = Math.hypot(e, t, n);
		let r = p > 1e-7 ? 1 / p : 0;
		m = (i < 0 ? -e : e) * r, h = (a < 0 ? -t : t) * r, g = (o < 0 ? -n : n) * r;
	} else u >= d && u >= f ? (p = u, m = i < 0 ? -1 : 1, _ = i < 0 ? -s : s) : d >= f ? (p = d, h = a < 0 ? -1 : 1, v = a < 0 ? -c : c) : (p = f, g = o < 0 ? -1 : 1, y = o < 0 ? -l : l);
	let [b, x, S] = xe(e.quat, m, h, g), [C, w, T] = xe(e.quat, _, v, y), [E, D, O] = xe(e.prevQuat, _, v, y);
	return {
		gap: p,
		nx: b,
		ny: x,
		nz: S,
		dispX: e.p0[0] + C - (e.prevP0[0] + E),
		dispY: e.p0[1] + w - (e.prevP0[1] + D),
		dispZ: e.p0[2] + T - (e.prevP0[2] + O)
	};
}
function Ee(e) {
	return e.p0[0] !== e.prevP0[0] || e.p0[1] !== e.prevP0[1] || e.p0[2] !== e.prevP0[2] || e.p1[0] !== e.prevP1[0] || e.p1[1] !== e.prevP1[1] || e.p1[2] !== e.prevP1[2] || e.quat[0] !== e.prevQuat[0] || e.quat[1] !== e.prevQuat[1] || e.quat[2] !== e.prevQuat[2] || e.quat[3] !== e.prevQuat[3];
}
function De(e, t, n, r, i, a, o, s, c) {
	let l = e * r + t * i + n * a;
	if (l > .999999) return [
		o,
		s,
		c
	];
	if (l < -.999999) {
		let r = Math.abs(e) > .9 ? 0 : 1, i = +(Math.abs(e) > .9), a = t * 0 - n * i, l = n * r - e * 0, u = e * i - t * r, d = 1 / (Math.hypot(a, l, u) || 1), f = a * d, p = l * d, m = u * d, h = o * f + s * p + c * m;
		return [
			2 * h * f - o,
			2 * h * p - s,
			2 * h * m - c
		];
	}
	let u = t * a - n * i, d = n * r - e * a, f = e * i - t * r, p = 1 + l, m = 1 / Math.hypot(u, d, f, p);
	return xe([
		u * m,
		d * m,
		f * m,
		p * m
	], o, s, c);
}
function Oe(e, t, n, r, i, a, o, s) {
	let c = t + i, l = n + a, u = r + o;
	if (e.type === "plane") {
		let i = t * e.prevP0[0] + n * e.prevP0[1] + r * e.prevP0[2] - e.prevP1[0], a = e.p0[0], o = e.p0[1], d = e.p0[2], f = c * a + l * o + u * d - e.p1[0];
		return {
			hit: i > s && f < s,
			gapPrev: i,
			nx: a,
			ny: o,
			nz: d,
			sx: a * e.p1[0],
			sy: o * e.p1[0],
			sz: d * e.p1[0]
		};
	}
	if (e.type === "sphere") {
		let d = t - e.prevP0[0], f = n - e.prevP0[1], p = r - e.prevP0[2], m = Math.hypot(d, f, p), h = e.radius, g = m - h;
		if (g <= -.5 * h) return {
			hit: !1,
			gapPrev: g,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
		let _ = i - (e.p0[0] - e.prevP0[0]), v = a - (e.p0[1] - e.prevP0[1]), y = o - (e.p0[2] - e.prevP0[2]), b = _ * _ + v * v + y * y, x = b > 1e-12 ? Math.max(0, Math.min(1, -(d * _ + f * v + p * y) / b)) : 0, S = d + x * _, C = f + x * v, w = p + x * y, T = h + s, E = c - e.p0[0], D = l - e.p0[1], O = u - e.p0[2], k = m > 1e-7 ? d / m : 0, A = m > 1e-7 ? f / m : 1, j = m > 1e-7 ? p / m : 0, M = e.p0[0] + k * h, N = e.p0[1] + A * h, P = e.p0[2] + j * h, F = !1;
		if (g > s) {
			let e = E * E + D * D + O * O < T * T, t = S * S + C * C + w * w < T * T && k * E + A * D + j * O < 0;
			F = e || t;
		} else F = k * (c - M) + A * (l - N) + j * (u - P) - s < g - 1e-4;
		return F ? {
			hit: !0,
			gapPrev: g,
			nx: k,
			ny: A,
			nz: j,
			sx: M,
			sy: N,
			sz: P
		} : {
			hit: !1,
			gapPrev: g,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
	}
	if (e.type === "capsule") {
		let d = e.prevP1[0] - e.prevP0[0], f = e.prevP1[1] - e.prevP0[1], p = e.prevP1[2] - e.prevP0[2], m = d * d + f * f + p * p, h = m > 1e-12 ? Math.max(0, Math.min(1, ((t - e.prevP0[0]) * d + (n - e.prevP0[1]) * f + (r - e.prevP0[2]) * p) / m)) : 0, g = e.prevP0[0] + h * d, _ = e.prevP0[1] + h * f, v = e.prevP0[2] + h * p, y = t - g, b = n - _, x = r - v, S = Math.hypot(y, b, x), C = e.radius, w = S - C;
		if (w <= -.5 * C) return {
			hit: !1,
			gapPrev: w,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
		let T = e.p1[0] - e.p0[0], E = e.p1[1] - e.p0[1], D = e.p1[2] - e.p0[2], O = e.p0[0] + h * T, k = e.p0[1] + h * E, A = e.p0[2] + h * D, j = i - (O - g), M = a - (k - _), N = o - (A - v), P = j * j + M * M + N * N, F = P > 1e-12 ? Math.max(0, Math.min(1, -(y * j + b * M + x * N) / P)) : 0, I = y + F * j, L = b + F * M, R = x + F * N, z = C + s, B = T * T + E * E + D * D, V = B > 1e-12 ? Math.max(0, Math.min(1, ((c - e.p0[0]) * T + (l - e.p0[1]) * E + (u - e.p0[2]) * D) / B)) : 0, H = e.p0[0] + V * T, U = e.p0[1] + V * E, W = e.p0[2] + V * D, G = c - H, K = l - U, q = u - W, J = S > 1e-7 ? y / S : 0, Y = S > 1e-7 ? b / S : 1, X = S > 1e-7 ? x / S : 0;
		if (m > 1e-12 && B > 1e-12) {
			let e = 1 / Math.sqrt(m), t = 1 / Math.sqrt(B);
			[J, Y, X] = De(d * e, f * e, p * e, T * t, E * t, D * t, J, Y, X);
		}
		let Z = O, Q = k, $ = A;
		if (B > 1e-12 && V > 1e-4 && V < .9999) {
			let e = 1 / Math.sqrt(B), t = T * e, n = E * e, r = D * e, i = J * t + Y * n + X * r, a = J - i * t, o = Y - i * n, s = X - i * r, c = Math.hypot(a, o, s);
			c > .001 && (J = a / c, Y = o / c, X = s / c, Z = H, Q = U, $ = W);
		}
		let ee = Z + J * C, te = Q + Y * C, ne = $ + X * C, re = !1;
		if (w > s) {
			let e = G * G + K * K + q * q < z * z, t = I * I + L * L + R * R < z * z && J * (c - Z) + Y * (l - Q) + X * (u - $) < 0;
			re = e || t;
		} else re = J * (c - ee) + Y * (l - te) + X * (u - ne) - s < w - 1e-4;
		return re ? {
			hit: !0,
			gapPrev: w,
			nx: J,
			ny: Y,
			nz: X,
			sx: ee,
			sy: te,
			sz: ne
		} : {
			hit: !1,
			gapPrev: w,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
	}
	if (e.type === "cylinder") {
		let [i, a, o] = xe(be(e.prevQuat), t - e.prevP0[0], n - e.prevP0[1], r - e.prevP0[2]), d = e.radius, f = e.prevP1[0], p = (e, t, n) => {
			let r = Math.hypot(e, n) - d, i = Math.abs(t) - f;
			return r > 0 || i > 0 ? Math.hypot(Math.max(r, 0), Math.max(i, 0)) : Math.max(r, i);
		}, m = Math.hypot(i, o), h = m - d, g = Math.abs(a) - f, _ = m > 1e-7 ? i / m : 1, v = m > 1e-7 ? o / m : 0, y = a < 0 ? -1 : 1, b, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0;
		if (h > 0 || g > 0) {
			let e = Math.max(h, 0), t = Math.max(g, 0);
			b = Math.hypot(e, t);
			let n = b > 1e-7 ? 1 / b : 0;
			x = _ * e * n, S = y * t * n, C = v * e * n;
			let r = Math.min(m, d);
			w = _ * r, T = Math.max(-f, Math.min(f, a)), E = v * r;
		} else return {
			hit: !1,
			gapPrev: Math.max(h, g),
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
		if (b <= s) return {
			hit: !1,
			gapPrev: b,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
		let [D, O, k] = xe(be(e.quat), c - e.p0[0], l - e.p0[1], u - e.p0[2]), A = p(D, O, k) < s, j = p(.75 * i + .25 * D, .75 * a + .25 * O, .75 * o + .25 * k) < s || p(.5 * (i + D), .5 * (a + O), .5 * (o + k)) < s || p(.25 * i + .75 * D, .25 * a + .75 * O, .25 * o + .75 * k) < s;
		if (!(A || j && x * D + S * O + C * k < 0)) return {
			hit: !1,
			gapPrev: b,
			nx: 0,
			ny: 1,
			nz: 0,
			sx: 0,
			sy: 0,
			sz: 0
		};
		let [M, N, P] = xe(e.quat, x, S, C), [F, I, L] = xe(e.quat, w, T, E);
		return {
			hit: !0,
			gapPrev: b,
			nx: M,
			ny: N,
			nz: P,
			sx: e.p0[0] + F,
			sy: e.p0[1] + I,
			sz: e.p0[2] + L
		};
	}
	let [d, f, p] = xe(be(e.prevQuat), t - e.prevP0[0], n - e.prevP0[1], r - e.prevP0[2]), m = e.prevP1[0], h = e.prevP1[1], g = e.prevP1[2], _ = (e, t, n) => {
		let r = Math.abs(e) - m, i = Math.abs(t) - h, a = Math.abs(n) - g;
		return r > 0 || i > 0 || a > 0 ? Math.hypot(Math.max(r, 0), Math.max(i, 0), Math.max(a, 0)) : Math.max(r, i, a);
	}, v = Math.abs(d) - m, y = Math.abs(f) - h, b = Math.abs(p) - g;
	if (!(v > 0 || y > 0 || b > 0)) return {
		hit: !1,
		gapPrev: Math.max(v, y, b),
		nx: 0,
		ny: 1,
		nz: 0,
		sx: 0,
		sy: 0,
		sz: 0
	};
	let x = Math.max(v, 0), S = Math.max(y, 0), C = Math.max(b, 0), w = Math.hypot(x, S, C);
	if (w <= s) return {
		hit: !1,
		gapPrev: w,
		nx: 0,
		ny: 1,
		nz: 0,
		sx: 0,
		sy: 0,
		sz: 0
	};
	let T = w > 1e-7 ? 1 / w : 0, E = (d < 0 ? -x : x) * T, D = (f < 0 ? -S : S) * T, O = (p < 0 ? -C : C) * T, [k, A, j] = xe(be(e.quat), c - e.p0[0], l - e.p0[1], u - e.p0[2]), M = _(k, A, j) < s, N = _(.75 * d + .25 * k, .75 * f + .25 * A, .75 * p + .25 * j) < s || _(.5 * (d + k), .5 * (f + A), .5 * (p + j)) < s || _(.25 * d + .75 * k, .25 * f + .75 * A, .25 * p + .75 * j) < s;
	if (!(M || N && E * k + D * A + O * j < 0)) return {
		hit: !1,
		gapPrev: w,
		nx: 0,
		ny: 1,
		nz: 0,
		sx: 0,
		sy: 0,
		sz: 0
	};
	let P = Math.max(-m, Math.min(m, d)), F = Math.max(-h, Math.min(h, f)), I = Math.max(-g, Math.min(g, p)), [L, R, z] = xe(e.quat, E, D, O), [B, V, H] = xe(e.quat, P, F, I);
	return {
		hit: !0,
		gapPrev: w,
		nx: L,
		ny: R,
		nz: z,
		sx: e.p0[0] + B,
		sy: e.p0[1] + V,
		sz: e.p0[2] + H
	};
}
function ke(e, t, n, r) {
	let l = r != null && r.scene.numBodies > 0;
	if (!e || e.numVertices === 0) {
		if (l) {
			let t = n.dt, [i, a, o] = n.gravity, s = r.scene, c = r.planes ?? (e ? e.colliders : []);
			Nt(s, [
				i,
				a,
				o
			], t, n.initialization), s.activeContacts = s.rigidContactEnabled ? Y(s, c, s.contactDetectionMargin) : [];
			for (let e = 0; e < r.iterations; e++) Pt(s, c, t, n.frictionEps), Ft(s, r.weights, e === 0);
			It(s, [
				i,
				a,
				o
			], t);
		}
		return {
			gradRms: /* @__PURE__ */ new Float32Array(),
			logScale: /* @__PURE__ */ new Float32Array()
		};
	}
	let f = e.numVertices, p = n.dt, m = 1 / (p * p), [h, g, _] = n.gravity, v = Math.hypot(h, g, _), y = v > 0 ? h / v : 0, b = v > 0 ? g / v : -1, S = v > 0 ? _ / v : 0, C = n.frictionEps * p;
	l && (Nt(r.scene, [
		h,
		g,
		_
	], p, n.initialization), r.scene.activeContacts = r.scene.rigidContactEnabled ? Y(r.scene, e.colliders, r.scene.contactDetectionMargin) : []);
	let w = !!n.dat, T = n.datGamma ?? .85, E = n.queryRadius ?? .01, D = n.clothContactRadius ?? .002, O = n.clothContactStiffness ?? 1e3, k = n.edgeEps ?? 1e-5, A = (n.refreshMode ?? "dat-exact") === "dat-exact", j = !!n.selfContact && e.surfFaces !== void 0 && e.surfEdges !== void 0 && e.surfVertMask !== void 0 && e.vertBodyIds !== void 0 && e.vertAllowSelf !== void 0 && e.vtExcluded !== void 0 && e.eeExcluded !== void 0 && (e.surfFaces.length > 0 || e.surfEdges.length > 0), M = j && A ? .5 * T * E : 0, N = n.tetInversionGuard && e.tets.length > 0 ? {
		tets: e.tets,
		tetDmInv: e.tetDmInv,
		minJacobian: n.tetMinJacobian ?? .05
	} : null, P = (t) => {
		j && (e.contactSnapshot = se(t, f, e.surfVertMask, e.vertBodyIds, e.vertAllowSelf, e.surfFaces, e.surfEdges, e.vtExcluded, e.eeExcluded, E, k, e.disabled, e.inactive, e.vertCollisionFilter));
	}, F = (t, n) => {
		let r = e.vertCollisionFilter ? e.vertCollisionFilter[t] : 0xffffffff, i = r & 65535, a = r >>> 16, o = (n.collisionGroup ?? 65535) & 65535;
		return !!(i & (n.collisionMask ?? 65535) & 65535) && (o & a) !== 0;
	}, I = new Float32Array(f * 3), L = new Uint8Array(f), R = (t) => (n, r, i, a, o, s) => {
		if (e.colliders.length === 0) return;
		let c = 1e-5, l = o[s], u = o[s + 1], d = o[s + 2];
		if (t) {
			let t = 0, f = 0, p = 0, m = 0, h = 0, g = 0, _ = 0, v = 0;
			for (let o = 0; o < e.colliders.length; o++) {
				let s = e.colliders[o];
				if (!s.enabled || !F(n, s) || !Ee(s)) continue;
				let y = Oe(s, r, i, a, l, u, d, c);
				if (y.hit) {
					let e = Te(s, r, i, a).gap, n = y.gapPrev - c, o = e > c ? Math.max(c, n * (1 - T)) : c, b = y.nx * (r + l - y.sx) + y.ny * (i + u - y.sy) + y.nz * (a + d - y.sz) - c;
					if (b < o) {
						let e = o - b;
						t += e * e * y.nx, f += e * e * y.ny, p += e * e * y.nz;
						let n = s.type === "capsule" ? .5 * (s.p0[0] + s.p1[0] - (s.prevP0[0] + s.prevP1[0])) : s.p0[0] - s.prevP0[0], r = s.type === "capsule" ? .5 * (s.p0[1] + s.p1[1] - (s.prevP0[1] + s.prevP1[1])) : s.p0[1] - s.prevP0[1], i = s.type === "capsule" ? .5 * (s.p0[2] + s.p1[2] - (s.prevP0[2] + s.prevP1[2])) : s.p0[2] - s.prevP0[2];
						g += e * n, _ += e * r, v += e * i, m += e, h++;
					}
				}
			}
			let y = 0, b = 0, x = 0, S = 0, C = 0, w = 0, E = 0;
			if (m > 0) {
				let o = m;
				if (h >= 2) {
					let s = Math.hypot(t, f, p);
					if (s > 1e-8) {
						let h = t / s, g = f / s, _ = p / s, v = 0;
						for (let t = 0; t < e.colliders.length; t++) {
							let o = e.colliders[t];
							if (!o.enabled || !F(n, o) || !Ee(o)) continue;
							let s = Oe(o, r, i, a, l, u, d, c);
							if (s.hit) {
								let e = Te(o, r, i, a).gap, t = s.gapPrev - c, n = e > c ? Math.max(c, t * (1 - T)) : c, f = s.nx * (r + l - s.sx) + s.ny * (i + u - s.sy) + s.nz * (a + d - s.sz) - c;
								if (f < n) {
									let e = n - f, t = Math.max(s.nx * h + s.ny * g + s.nz * _, 0);
									v += e * t * t;
								}
							}
						}
						o = Math.max(v, .35 * m);
					}
				}
				let s = 1 / o;
				y = t * s, b = f * s, x = p * s, S = Math.hypot(y, b, x), C = g / m, w = _ / m, E = v / m, l += y, u += b, d += x;
			}
			if (l * l + u * u + d * d > 0) for (let t = 0; t < 2; t++) for (let o = 0; o < e.colliders.length; o++) {
				let s = e.colliders[o];
				if (!s.enabled || s.type === "plane" != (t === 1) || !F(n, s)) continue;
				let f = Te(s, r, i, a), p = f.gap - c, m = !Ee(s), h = m ? p > 0 ? p : f.gap : p, g = f.nx * l + f.ny * u + f.nz * d;
				if (h > 0 && h + g < 0 || m && h <= 0 && g < 0) {
					let e = (h > 0 ? -h * T : 0) - g;
					if (l += e * f.nx, u += e * f.ny, d += e * f.nz, S > 1e-7 && m) {
						let t = y * f.nx + b * f.ny + x * f.nz;
						if (t < -.25 * S) {
							let n = y - t * f.nx, r = b - t * f.ny, i = x - t * f.nz, a = Math.hypot(n, r, i);
							if (a > .08 * S) {
								let t = Math.min(e, S - a);
								if (t > 0) {
									let e = t / a;
									l += n * e, u += r * e, d += i * e;
								}
							} else {
								let t = C * f.nx + w * f.ny + E * f.nz, n = C - t * f.nx, r = w - t * f.ny, i = E - t * f.nz, a = Math.hypot(n, r, i);
								if (a > 1e-6) {
									let t = Math.min(e, a) / a;
									l += n * t, u += r * t, d += i * t;
								}
							}
						}
					}
				}
			}
			m > 0 && (L[n] = 1, I[s] = r + l, I[s + 1] = i + u, I[s + 2] = a + d), o[s] = l, o[s + 1] = u, o[s + 2] = d;
		} else {
			if (l * l + u * u + d * d > 0) for (let t = 0; t < 2; t++) for (let o = 0; o < e.colliders.length; o++) {
				let s = e.colliders[o];
				if (!s.enabled || s.type === "plane" != (t === 1) || !F(n, s)) continue;
				let f = Te(s, r, i, a), p = f.gap - c, m = f.nx * l + f.ny * u + f.nz * d;
				if (p + m < 0 && m < 0) {
					let e = Math.max(Math.max(p, 0) * T, 1e-4);
					if (m < -e) {
						let t = -e - m;
						l += t * f.nx, u += t * f.ny, d += t * f.nz;
					}
				}
			}
			o[s] = l, o[s + 1] = u, o[s + 2] = d;
		}
	}, z = R(!0), B = R(!1), V = !!n.analyticSurfaceContact && e.surfFaces !== void 0 && e.surfFaces.length > 0 && e.colliders.some((e) => e.enabled && e.type !== "plane"), H = (t) => V ? (n, r) => {
		let i = e.surfFaces, a = i.length / 4, o = 1e-5, s = new Float32Array(f * 4);
		for (let c = 0; c < a; c++) {
			let a = i[c * 4], l = i[c * 4 + 1], u = i[c * 4 + 2];
			if (e.inactive && e.inactive[a] !== 0 || e.disabled && e.disabled[a] !== 0) continue;
			let d = e.pinned[a] === 0, f = e.pinned[l] === 0, p = e.pinned[u] === 0;
			if (!d && !f && !p) continue;
			let m = r[a * 3], h = r[a * 3 + 1], g = r[a * 3 + 2], _ = r[l * 3], v = r[l * 3 + 1], y = r[l * 3 + 2], b = r[u * 3], x = r[u * 3 + 1], S = r[u * 3 + 2], C = m * m + h * h + g * g + _ * _ + v * v + y * y + b * b + x * x + S * S > 0;
			if (!t && !C) continue;
			let w = n[a * 3], E = n[a * 3 + 1], D = n[a * 3 + 2], O = n[l * 3], k = n[l * 3 + 1], A = n[l * 3 + 2], j = n[u * 3], M = n[u * 3 + 1], N = n[u * 3 + 2], P = O - w, I = k - E, L = A - D, R = j - w, z = M - E, B = N - D, V = I * B - L * z, H = L * R - P * B, U = P * z - I * R, W = Math.hypot(V, H, U), G = W > 1e-8 ? -V / W : 0, K = W > 1e-8 ? -H / W : 1, q = W > 1e-8 ? -U / W : 0;
			for (let n = 0; n < e.colliders.length; n++) {
				let r = e.colliders[n];
				if (!r.enabled || r.type === "plane" || !F(a, r)) continue;
				let i = Ee(r);
				if (!C && !(t && i)) continue;
				if (t && i && (r.type === "capsule" || r.type === "sphere")) {
					let e = 1e9, t = 0, n = 1, i = 0, c = 1 / 3, C = 1 / 3, P = 1 / 3, F = 0, I = 0, L = 0, R = !1, z = w + m, B = E + h, V = D + g, H = O + _, U = k + v, W = A + y, G = j + b, K = M + x, q = N + S;
					if (r.type === "capsule") {
						let a = we(w, E, D, O, k, A, j, M, N, r.prevP0[0], r.prevP0[1], r.prevP0[2], r.prevP1[0], r.prevP1[1], r.prevP1[2]), s = Math.sqrt(Math.max(a.distSq, 0));
						if (e = s - r.radius, c = a.bu, C = a.bv, P = a.bw, e > -.5 * r.radius) {
							let l = c * z + C * H + P * G, u = c * B + C * U + P * K, d = c * V + C * W + P * q, f = r.p1[0] - r.p0[0], p = r.p1[1] - r.p0[1], m = r.p1[2] - r.p0[2], h = r.p0[0] + a.segT * f, g = r.p0[1] + a.segT * p, _ = r.p0[2] + a.segT * m, v = a.tpx - a.spx, y = a.tpy - a.spy, b = a.tpz - a.spz, x = l - a.tpx - (h - a.spx), S = u - a.tpy - (g - a.spy), w = d - a.tpz - (_ - a.spz), T = x * x + S * S + w * w, E = T > 1e-12 ? Math.max(0, Math.min(1, -(v * x + y * S + b * w) / T)) : 0, D = v + E * x, O = y + E * S, k = b + E * w, A = r.radius + o, j = f * f + p * p + m * m, M = j > 1e-12 ? Math.max(0, Math.min(1, ((l - r.p0[0]) * f + (u - r.p0[1]) * p + (d - r.p0[2]) * m) / j)) : 0, N = r.p0[0] + M * f, J = r.p0[1] + M * p, Y = r.p0[2] + M * m, X = l - N, Z = u - J, Q = d - Y;
							s > 1e-6 && (t = v / s, n = y / s, i = b / s);
							let $ = r.prevP1[0] - r.prevP0[0], ee = r.prevP1[1] - r.prevP0[1], te = r.prevP1[2] - r.prevP0[2], ne = $ * $ + ee * ee + te * te;
							if (ne > 1e-12 && j > 1e-12) {
								let e = 1 / Math.sqrt(ne), r = 1 / Math.sqrt(j);
								[t, n, i] = De($ * e, ee * e, te * e, f * r, p * r, m * r, t, n, i);
							}
							let re = h, ie = g, ae = _;
							if (j > 1e-12 && M > 1e-4 && M < .9999) {
								let e = 1 / Math.sqrt(j), r = f * e, a = p * e, o = m * e, s = t * r + n * a + i * o, c = t - s * r, l = n - s * a, u = i - s * o, d = Math.hypot(c, l, u);
								d > .001 && (t = c / d, n = l / d, i = u / d, re = N, ie = J, ae = Y);
							}
							if (F = re + t * r.radius, I = ie + n * r.radius, L = ae + i * r.radius, e > o) {
								let e = X * X + Z * Z + Q * Q < A * A, r = D * D + O * O + k * k < A * A && t * (l - re) + n * (u - ie) + i * (d - ae) < 0;
								R = e || r;
							} else R = t * (l - F) + n * (u - I) + i * (d - L) - o < e - 1e-4;
						}
					} else {
						let a = Se(w, E, D, O, k, A, j, M, N, r.prevP0[0], r.prevP0[1], r.prevP0[2]), s = a.px - r.prevP0[0], l = a.py - r.prevP0[1], u = a.pz - r.prevP0[2], d = Math.hypot(s, l, u);
						if (e = d - r.radius, c = a.bu, C = a.bv, P = a.bw, e > -.5 * r.radius) {
							let f = c * z + C * H + P * G, p = c * B + C * U + P * K, m = c * V + C * W + P * q, h = f - a.px - (r.p0[0] - r.prevP0[0]), g = p - a.py - (r.p0[1] - r.prevP0[1]), _ = m - a.pz - (r.p0[2] - r.prevP0[2]), v = h * h + g * g + _ * _, y = v > 1e-12 ? Math.max(0, Math.min(1, -(s * h + l * g + u * _) / v)) : 0, b = s + y * h, x = l + y * g, S = u + y * _, w = r.radius + o, T = f - r.p0[0], E = p - r.p0[1], D = m - r.p0[2];
							if (d > 1e-6 && (t = s / d, n = l / d, i = u / d), F = r.p0[0] + t * r.radius, I = r.p0[1] + n * r.radius, L = r.p0[2] + i * r.radius, e > o) {
								let e = T * T + E * E + D * D < w * w, r = b * b + x * x + S * S < w * w && t * T + n * E + i * D < 0;
								R = e || r;
							} else R = t * (f - F) + n * (p - I) + i * (m - L) - o < e - 1e-4;
						}
					}
					if (R) {
						let m = c * z + C * H + P * G, h = c * B + C * U + P * K, g = c * V + C * W + P * q, _ = Te(r, c * w + C * O + P * j, c * E + C * k + P * M, c * D + C * A + P * N).gap, v = e - o, y = _ > o ? Math.max(o, v * (1 - T)) : o, b = t * (m - F) + n * (h - I) + i * (g - L) - o;
						if (b < y) {
							let e = y - b, r = Math.min(1, Math.max(0, c * 50)), m = Math.min(1, Math.max(0, C * 50)), h = Math.min(1, Math.max(0, P * 50)), g = d && c > 0 ? r * Math.max(0, y - (t * (z - F) + n * (B - I) + i * (V - L) - o)) : 0, _ = f && C > 0 ? m * Math.max(0, y - (t * (H - F) + n * (U - I) + i * (W - L) - o)) : 0, v = p && P > 0 ? h * Math.max(0, y - (t * (G - F) + n * (K - I) + i * (q - L) - o)) : 0, x = c * g + C * _ + P * v;
							if (x > 1e-9) {
								let r = Math.min(e / x, 1);
								if (g > 0) {
									let e = g * r;
									if (e > 1e-9) {
										let r = c * e, o = a * 4;
										s[o] += r * e * t, s[o + 1] += r * e * n, s[o + 2] += r * e * i, s[o + 3] += r;
									}
								}
								if (_ > 0) {
									let e = _ * r;
									if (e > 1e-9) {
										let r = C * e, a = l * 4;
										s[a] += r * e * t, s[a + 1] += r * e * n, s[a + 2] += r * e * i, s[a + 3] += r;
									}
								}
								if (v > 0) {
									let e = v * r;
									if (e > 1e-9) {
										let r = P * e, a = u * 4;
										s[a] += r * e * t, s[a + 1] += r * e * n, s[a + 2] += r * e * i, s[a + 3] += r;
									}
								}
							}
						}
						continue;
					}
				}
				let c = 1e9, P = G, I = K, L = q, R = 1 / 3, z = 1 / 3, B = 1 / 3;
				if (r.type === "capsule") {
					let e = we(w, E, D, O, k, A, j, M, N, r.p0[0], r.p0[1], r.p0[2], r.p1[0], r.p1[1], r.p1[2]), t = Math.sqrt(Math.max(e.distSq, 0));
					if (c = t - r.radius, R = e.bu, z = e.bv, B = e.bw, t > 1e-6) P = (e.tpx - e.spx) / t, I = (e.tpy - e.spy) / t, L = (e.tpz - e.spz) / t;
					else if (i) {
						let e = .5 * (r.p0[0] + r.p1[0] - (r.prevP0[0] + r.prevP1[0])), t = .5 * (r.p0[1] + r.p1[1] - (r.prevP0[1] + r.prevP1[1])), n = .5 * (r.p0[2] + r.p1[2] - (r.prevP0[2] + r.prevP1[2])), i = Math.hypot(e, t, n);
						i > 1e-7 && (P = e / i, I = t / i, L = n / i);
					}
				} else if (r.type === "sphere") {
					let e = Se(w, E, D, O, k, A, j, M, N, r.p0[0], r.p0[1], r.p0[2]), t = e.px - r.p0[0], n = e.py - r.p0[1], a = e.pz - r.p0[2], o = Math.hypot(t, n, a);
					if (c = o - r.radius, R = e.bu, z = e.bv, B = e.bw, o > 1e-6) P = t / o, I = n / o, L = a / o;
					else if (i) {
						let e = r.p0[0] - r.prevP0[0], t = r.p0[1] - r.prevP0[1], n = r.p0[2] - r.prevP0[2], i = Math.hypot(e, t, n);
						i > 1e-7 && (P = e / i, I = t / i, L = n / i);
					}
				} else {
					let e = [
						[
							.5 * (w + O),
							.5 * (E + k),
							.5 * (D + A),
							.5,
							.5,
							0
						],
						[
							.5 * (O + j),
							.5 * (k + M),
							.5 * (A + N),
							0,
							.5,
							.5
						],
						[
							.5 * (j + w),
							.5 * (M + E),
							.5 * (N + D),
							.5,
							0,
							.5
						],
						[
							(w + O + j) / 3,
							(E + k + M) / 3,
							(D + A + N) / 3,
							1 / 3,
							1 / 3,
							1 / 3
						]
					];
					for (let t = 0; t < 4; t++) {
						let n = e[t], i = Te(r, n[0], n[1], n[2]);
						i.gap < c && (c = i.gap, P = i.nx, I = i.ny, L = i.nz, R = n[3], z = n[4], B = n[5]);
					}
				}
				if (t && i && (r.type === "capsule" || r.type === "sphere") && c < o) {
					let e = R * w + z * O + B * j, t = R * E + z * k + B * M, n = R * D + z * A + B * N, i = w + m, c = E + h, C = D + g, T = O + _, F = k + v, V = A + y, H = j + b, U = M + x, W = N + S, G = R * i + z * T + B * H, K = R * c + z * F + B * U, q = R * C + z * V + B * W, J = r.prevP0[0], Y = r.prevP0[1], X = r.prevP0[2], Z = r.p0[0], Q = r.p0[1], $ = r.p0[2], ee = 0;
					if (r.type === "capsule") {
						let i = r.prevP1[0] - r.prevP0[0], a = r.prevP1[1] - r.prevP0[1], o = r.prevP1[2] - r.prevP0[2], s = i * i + a * a + o * o, c = s > 1e-12 ? Math.max(0, Math.min(1, ((e - r.prevP0[0]) * i + (t - r.prevP0[1]) * a + (n - r.prevP0[2]) * o) / s)) : 0;
						J = r.prevP0[0] + c * i, Y = r.prevP0[1] + c * a, X = r.prevP0[2] + c * o;
						let l = r.p1[0] - r.p0[0], u = r.p1[1] - r.p0[1], d = r.p1[2] - r.p0[2], f = l * l + u * u + d * d;
						ee = f > 1e-12 ? Math.max(0, Math.min(1, ((G - r.p0[0]) * l + (K - r.p0[1]) * u + (q - r.p0[2]) * d) / f)) : 0, Z = r.p0[0] + ee * l, Q = r.p0[1] + ee * u, $ = r.p0[2] + ee * d;
					}
					let te = e - J, ne = t - Y, re = n - X, ie = Math.hypot(te, ne, re), ae = ie - r.radius;
					if (ae > -.5 * r.radius) {
						let m = G - e - (Z - J), h = K - t - (Q - Y), g = q - n - ($ - X), _ = P, v = I, y = L;
						if (ae > o) {
							let e = r.radius + o, t = m * m + h * h + g * g, n = te * m + ne * h + re * g, i = te * te + ne * ne + re * re - e * e, a = 0;
							if (t > 1e-12 && i > 0) {
								let e = Math.max(n * n - t * i, 0);
								a = Math.max(0, Math.min(1, (-n - Math.sqrt(e)) / t));
							}
							let s = te + a * m, c = ne + a * h, l = re + a * g, u = Math.hypot(s, c, l);
							u > 1e-6 && (_ = s / u, v = c / u, y = l / u);
						} else ie > 1e-6 && (_ = te / ie, v = ne / ie, y = re / ie);
						if (r.type === "capsule") {
							let e = r.p1[0] - r.p0[0], t = r.p1[1] - r.p0[1], n = r.p1[2] - r.p0[2], i = e * e + t * t + n * n;
							if (i > 1e-12 && ee > 1e-4 && ee < .9999) {
								let r = 1 / Math.sqrt(i), a = e * r, o = t * r, s = n * r, c = _ * a + v * o + y * s, l = _ - c * a, u = v - c * o, d = y - c * s, f = Math.hypot(l, u, d);
								f > .001 && (_ = l / f, v = u / f, y = d / f);
							}
						}
						let b = Z + _ * r.radius, x = Q + v * r.radius, S = $ + y * r.radius, w = _ * (G - b) + v * (K - x) + y * (q - S) - o, E = o;
						if ((ae > o ? w < E : w < ae - 1e-4) && w < E) {
							let e = E - w, t = Math.min(1, Math.max(0, R * 50)), n = Math.min(1, Math.max(0, z * 50)), r = Math.min(1, Math.max(0, B * 50)), m = d && R > 0 ? t * Math.max(0, E - (_ * (i - b) + v * (c - x) + y * (C - S) - o)) : 0, h = f && z > 0 ? n * Math.max(0, E - (_ * (T - b) + v * (F - x) + y * (V - S) - o)) : 0, g = p && B > 0 ? r * Math.max(0, E - (_ * (H - b) + v * (U - x) + y * (W - S) - o)) : 0, D = R * m + z * h + B * g;
							if (D > 1e-9) {
								let t = Math.min(e / D, 1);
								if (m > 0) {
									let e = m * t;
									if (e > 1e-9) {
										let t = R * e, n = a * 4;
										s[n] += t * e * _, s[n + 1] += t * e * v, s[n + 2] += t * e * y, s[n + 3] += t;
									}
								}
								if (h > 0) {
									let e = h * t;
									if (e > 1e-9) {
										let t = z * e, n = l * 4;
										s[n] += t * e * _, s[n + 1] += t * e * v, s[n + 2] += t * e * y, s[n + 3] += t;
									}
								}
								if (g > 0) {
									let e = g * t;
									if (e > 1e-9) {
										let t = B * e, n = u * 4;
										s[n] += t * e * _, s[n + 1] += t * e * v, s[n + 2] += t * e * y, s[n + 3] += t;
									}
								}
							}
						}
						continue;
					}
				}
				let V = c - o, H = R * m + z * _ + B * b, U = R * h + z * v + B * x, W = R * g + z * y + B * S, J = P * H + I * U + L * W, Y = 0, X = 0;
				if (t) V > 0 && V + J < 0 && (Y = -V * T, X = Y - J);
				else if (V + J < 0 && J < 0) {
					let e = Math.max(Math.max(V, 0) * T, 1e-4);
					J < -e && (Y = -e, X = Y - J);
				}
				if (X > 0) {
					let e = Math.min(1, Math.max(0, R * 50)), t = Math.min(1, Math.max(0, z * 50)), n = Math.min(1, Math.max(0, B * 50)), r = d && R > 0 ? e * Math.max(0, Y - (P * m + I * h + L * g)) : 0, i = f && z > 0 ? t * Math.max(0, Y - (P * _ + I * v + L * y)) : 0, o = p && B > 0 ? n * Math.max(0, Y - (P * b + I * x + L * S)) : 0, c = R * r + z * i + B * o;
					if (c > 1e-9) {
						let e = Math.min(X / c, 1);
						if (r > 0) {
							let t = r * e;
							if (t > 1e-9) {
								let e = R * t, n = a * 4;
								s[n] += e * t * P, s[n + 1] += e * t * I, s[n + 2] += e * t * L, s[n + 3] += e;
							}
						}
						if (i > 0) {
							let t = i * e;
							if (t > 1e-9) {
								let e = z * t, n = l * 4;
								s[n] += e * t * P, s[n + 1] += e * t * I, s[n + 2] += e * t * L, s[n + 3] += e;
							}
						}
						if (o > 0) {
							let t = o * e;
							if (t > 1e-9) {
								let e = B * t, n = u * 4;
								s[n] += e * t * P, s[n + 1] += e * t * I, s[n + 2] += e * t * L, s[n + 3] += e;
							}
						}
					}
				}
			}
		}
		for (let i = 0; i < f; i++) {
			let a = s[i * 4 + 3];
			if (a > 0) {
				let c = 1 / a, l = s[i * 4] * c, u = s[i * 4 + 1] * c, d = s[i * 4 + 2] * c, f = r[i * 3] + l, p = r[i * 3 + 1] + u, m = r[i * 3 + 2] + d, h = Math.hypot(l, u, d), g = n[i * 3], _ = n[i * 3 + 1], v = n[i * 3 + 2];
				for (let n = 0; n < e.colliders.length; n++) {
					let r = e.colliders[n];
					if (!r.enabled || r.type !== "plane" || Ee(r) || !F(i, r)) continue;
					let a = r.p0[0], s = r.p0[1], c = r.p0[2], y = g * a + _ * s + v * c - r.p1[0], b = y - o, x = b > 0 ? b : y, S = a * f + s * p + c * m;
					if (x > 0 && x + S < 0 || x <= 0 && S < 0) {
						let e = (x > 0 ? -x * T : 0) - S;
						if (f += e * a, p += e * s, m += e * c, t && h > 1e-7) {
							let t = l * a + u * s + d * c;
							if (t < -.25 * h) {
								let n = l - t * a, r = u - t * s, i = d - t * c, o = Math.hypot(n, r, i);
								if (o > .08 * h) {
									let t = Math.min(e, h - o);
									if (t > 0) {
										let e = t / o;
										f += n * e, p += r * e, m += i * e;
									}
								}
							}
						}
					}
				}
				r[i * 3] = f, r[i * 3 + 1] = p, r[i * 3 + 2] = m, t && (L[i] = 1, I[i * 3] = g + f, I[i * 3 + 1] = _ + p, I[i * 3 + 2] = v + m);
			}
		}
	} : void 0, U = H(!0), W = H(!1), G = new Float32Array(f * 3), K = e.inactive, q = e.disabled;
	for (let t = 0; t < f; t++) {
		let r = t * 3;
		if (K && K[t] !== 0) {
			G[r] = e.positions[r], G[r + 1] = e.positions[r + 1], G[r + 2] = e.positions[r + 2], I[r] = e.positions[r], I[r + 1] = e.positions[r + 1], I[r + 2] = e.positions[r + 2];
			continue;
		}
		if (e.pinned[t]) {
			G[r] = e.pinTargets[r], G[r + 1] = e.pinTargets[r + 1], G[r + 2] = e.pinTargets[r + 2], I[r] = e.pinTargets[r], I[r + 1] = e.pinTargets[r + 1], I[r + 2] = e.pinTargets[r + 2];
			continue;
		}
		let i = p * (e.dampingRates[t] > 0 ? Math.exp(-e.dampingRates[t] * p) : 1), a = e.velocities[r], o = e.velocities[r + 1], s = e.velocities[r + 2], c = e.positions[r] + i * a, l = e.positions[r + 1] + i * o, u = e.positions[r + 2] + i * s;
		if (G[r] = c, G[r + 1] = l, G[r + 2] = u, n.initialization === "inertial" || v === 0) I[r] = c, I[r + 1] = l, I[r + 2] = u;
		else if (n.initialization === "gravity") I[r] = c + h * p * p, I[r + 1] = l + g * p * p, I[r + 2] = u + _ * p * p;
		else {
			let t = a - e.prevVelocities[r], n = o - e.prevVelocities[r + 1], i = s - e.prevVelocities[r + 2], d = (t * y + n * b + i * S) / p, f = Math.max(0, Math.min(1, d / v));
			I[r] = c + f * h * p * p, I[r + 1] = l + f * g * p * p, I[r + 2] = u + f * _ * p * p;
		}
	}
	let J = l && r.scene.shapes.length > 0 ? (t, n, i) => {
		jt(r.scene, t, n, i, e.pinned, K, e.vertCollisionFilter, T);
	} : void 0, X = new Float32Array(w ? e.positions : I);
	if (!j || e.contactSnapshot && w || P(X), w) {
		let t = j && A ? 6 : 1;
		for (let n = 0; n < t; n++) {
			let r = ye(X, I, e.pinned, e.surfFaces ?? /* @__PURE__ */ new Uint32Array(), e.surfEdges ?? /* @__PURE__ */ new Uint32Array(), j ? e.contactSnapshot ?? null : null, T, M, n === 0 ? z : B, N, n === 0 ? U : W, J, {
				enable: j,
				clampPinBudget: n < t - 1,
				kinDriven: L
			});
			if (j && A && r) P(X);
			else break;
		}
		j && !A && P(X);
	}
	let Z = new Float32Array(f * 3), Q = new Float32Array(e.numGroups), $ = l ? r.iterations : 0, ee = Math.max(n.iterations, $);
	for (let v = 0; v < ee; v++) {
		let y = v < n.iterations, b = l && v < $;
		if (y) {
			Z.fill(0);
			for (let t = 0; t < f; t++) {
				if (K && K[t] !== 0) continue;
				let r = t * 3, i = e.masses[t], a = i * m, o = a * (X[r] - G[r]) - i * h - e.externalForces[r], l = a * (X[r + 1] - G[r + 1]) - i * g - e.externalForces[r + 1], u = a * (X[r + 2] - G[r + 2]) - i * _ - e.externalForces[r + 2];
				if (n.bodyContactStiffness > 0) {
					let i = e.contactRadii[t] > 0 ? e.contactRadii[t] : n.bodyContactRadius;
					for (let a = 0; a < e.colliders.length; a++) {
						let d = e.colliders[a];
						if (!d.enabled || !F(t, d)) continue;
						let f = Te(d, X[r], X[r + 1], X[r + 2]), { load: p } = s(f.gap, i, n.bodyContactStiffness);
						if (p > 0) {
							o -= p * f.nx, l -= p * f.ny, u -= p * f.nz;
							let n = Math.min(e.frictionCoefs[t], d.friction);
							if (n > 0) {
								let t = c(X[r] - e.positions[r] - f.dispX, X[r + 1] - e.positions[r + 1] - f.dispY, X[r + 2] - e.positions[r + 2] - f.dispZ, f.nx, f.ny, f.nz, n * p, C);
								o += t.gx, l += t.gy, u += t.gz;
							}
						}
					}
				}
				Z[r] = o, Z[r + 1] = l, Z[r + 2] = u;
			}
			if (V && n.bodyContactStiffness > 0) {
				let t = e.surfFaces, r = t.length / 4, i = n.bodyContactStiffness;
				for (let a = 0; a < r; a++) {
					let r = t[a * 4], o = t[a * 4 + 1], l = t[a * 4 + 2];
					if (K && K[r] !== 0 || q && q[r] !== 0) continue;
					let u = X[r * 3], d = X[r * 3 + 1], f = X[r * 3 + 2], p = X[o * 3], m = X[o * 3 + 1], h = X[o * 3 + 2], g = X[l * 3], _ = X[l * 3 + 1], v = X[l * 3 + 2], y = e.positions[r * 3], b = e.positions[r * 3 + 1], x = e.positions[r * 3 + 2], S = e.positions[o * 3], w = e.positions[o * 3 + 1], T = e.positions[o * 3 + 2], E = e.positions[l * 3], D = e.positions[l * 3 + 1], O = e.positions[l * 3 + 2], k = e.contactRadii[r] > 0 ? e.contactRadii[r] : n.bodyContactRadius, A = e.frictionCoefs[r], j = p - u, M = m - d, N = h - f, P = g - u, I = _ - d, L = v - f, R = M * L - N * I, z = N * P - j * L, B = j * I - M * P, V = Math.hypot(R, z, B), H = V > 1e-8 ? -R / V : 0, U = V > 1e-8 ? -z / V : 1, W = V > 1e-8 ? -B / V : 0;
					for (let t = 0; t < e.colliders.length; t++) {
						let n = e.colliders[t];
						if (!n.enabled || n.type === "plane" || !F(r, n)) continue;
						let a = !1, j = 1, M = 1 / 3, N = 1 / 3, P = 1 / 3, I = 1e9, L = 0, R = 1, z = 0, B = 0, V = 0, G = 0;
						if (n.type === "capsule") {
							let e = we(u, d, f, p, m, h, g, _, v, n.p0[0], n.p0[1], n.p0[2], n.p1[0], n.p1[1], n.p1[2]), t = Math.sqrt(Math.max(e.distSq, 0));
							I = t - n.radius;
							let r = Math.max(e.bu, e.bv, e.bw);
							if (I < k && r < .99) {
								let i = Math.max(0, Math.min(1, (.99 - r) / .09));
								if (j = i * i * (3 - 2 * i), a = j > 0, M = e.bu, N = e.bv, P = e.bw, t > 1e-6) L = (e.tpx - e.spx) / t, R = (e.tpy - e.spy) / t, z = (e.tpz - e.spz) / t;
								else if (Ee(n)) {
									let e = .5 * (n.p0[0] + n.p1[0] - (n.prevP0[0] + n.prevP1[0])), t = .5 * (n.p0[1] + n.p1[1] - (n.prevP0[1] + n.prevP1[1])), r = .5 * (n.p0[2] + n.p1[2] - (n.prevP0[2] + n.prevP1[2])), i = Math.hypot(e, t, r);
									i > 1e-7 ? (L = e / i, R = t / i, z = r / i) : (L = H, R = U, z = W);
								} else L = H, R = U, z = W;
								let o = n.radius, s = xe(be(n.quat), L * o, R * o, z * o), c = n.prevP0[0] + e.segT * (n.prevP1[0] - n.prevP0[0]), l = n.prevP0[1] + e.segT * (n.prevP1[1] - n.prevP0[1]), u = n.prevP0[2] + e.segT * (n.prevP1[2] - n.prevP0[2]), d = xe(n.prevQuat, s[0], s[1], s[2]);
								B = e.spx + L * o - (c + d[0]), V = e.spy + R * o - (l + d[1]), G = e.spz + z * o - (u + d[2]);
							}
						} else if (n.type === "sphere") {
							let e = Se(u, d, f, p, m, h, g, _, v, n.p0[0], n.p0[1], n.p0[2]), t = e.px - n.p0[0], r = e.py - n.p0[1], i = e.pz - n.p0[2], o = Math.hypot(t, r, i);
							I = o - n.radius;
							let s = Math.max(e.bu, e.bv, e.bw);
							if (I < k && s < .99) {
								let c = Math.max(0, Math.min(1, (.99 - s) / .09));
								j = c * c * (3 - 2 * c), a = j > 0, M = e.bu, N = e.bv, P = e.bw, o > 1e-6 ? (L = t / o, R = r / o, z = i / o) : (L = H, R = U, z = W);
								let l = n.radius, u = xe(be(n.quat), L * l, R * l, z * l), d = xe(n.prevQuat, u[0], u[1], u[2]);
								B = n.p0[0] + L * l - (n.prevP0[0] + d[0]), V = n.p0[1] + R * l - (n.prevP0[1] + d[1]), G = n.p0[2] + z * l - (n.prevP0[2] + d[2]);
							}
						} else {
							let e = Te(n, u, d, f).gap, t = Te(n, p, m, h).gap, r = Te(n, g, _, v).gap, i = Math.min(e, t, r), o = [
								[
									.5 * (u + p),
									.5 * (d + m),
									.5 * (f + h),
									.5,
									.5,
									0
								],
								[
									.5 * (p + g),
									.5 * (m + _),
									.5 * (h + v),
									0,
									.5,
									.5
								],
								[
									.5 * (g + u),
									.5 * (_ + d),
									.5 * (v + f),
									.5,
									0,
									.5
								],
								[
									(u + p + g) / 3,
									(d + m + _) / 3,
									(f + h + v) / 3,
									1 / 3,
									1 / 3,
									1 / 3
								]
							];
							for (let e = 0; e < 4; e++) {
								let t = o[e], r = Te(n, t[0], t[1], t[2]);
								r.gap < I && (I = r.gap, L = r.nx, R = r.ny, z = r.nz, B = r.dispX, V = r.dispY, G = r.dispZ, M = t[3], N = t[4], P = t[5]);
							}
							if (I < k && I < i - 5e-5) {
								let e = Math.max(0, Math.min(1, (i - I - 5e-5) / 2e-4));
								j = e * e * (3 - 2 * e), a = j > 0;
							}
						}
						if (a) {
							let { load: e } = s(I, k, .5 * i * j), t = -e * L, a = -e * R, F = -e * z, H = Math.min(A, n.friction);
							if (H > 0) {
								let n = M * u + N * p + P * g, r = M * d + N * m + P * _, i = M * f + N * h + P * v, o = M * y + N * S + P * E, s = M * b + N * w + P * D, l = M * x + N * T + P * O, k = c(n - o - B, r - s - V, i - l - G, L, R, z, H * e, C);
								t += k.gx, a += k.gy, F += k.gz;
							}
							Z[r * 3] += M * t, Z[r * 3 + 1] += M * a, Z[r * 3 + 2] += M * F, Z[o * 3] += N * t, Z[o * 3 + 1] += N * a, Z[o * 3 + 2] += N * F, Z[l * 3] += P * t, Z[l * 3 + 1] += P * a, Z[l * 3 + 2] += P * F;
						}
					}
				}
			}
			let t = 1 / p, r = e.faces.length / 3;
			for (let n = 0; n < r; n++) {
				let r = e.faces[n * 3];
				K && K[r] !== 0 || i(X, r, e.faces[n * 3 + 1], e.faces[n * 3 + 2], e.dmInv[n * 4], e.dmInv[n * 4 + 1], e.dmInv[n * 4 + 2], e.dmInv[n * 4 + 3], e.faceArea[n], e.faceMu[n], e.faceBulk[n], e.faceSlope[n], Z, e.positions, e.faceStrainDamping[n], t);
			}
			let l = e.hinges.length / 4;
			for (let t = 0; t < l; t++) {
				let n = e.hinges[t * 4];
				K && K[n] !== 0 || a(X, n, e.hinges[t * 4 + 1], e.hinges[t * 4 + 2], e.hinges[t * 4 + 3], e.hingeWeight[t], e.hingeRestAngle[t], Z);
			}
			let v = n.tetInversionGuard ? Math.max((n.tetMinJacobian ?? .05) * 2.5, .15) : 0, y = e.tets.length / 4;
			for (let n = 0; n < y; n++) {
				let r = e.tets[n * 4];
				K && K[r] !== 0 || o(X, r, e.tets[n * 4 + 1], e.tets[n * 4 + 2], e.tets[n * 4 + 3], e.tetDmInv, n * 9, e.tetEffVolume[n], e.tetMu[n], e.tetLam[n], Z, e.positions, e.tetStrainDamping[n], t, v);
			}
			let b = 1 / p;
			for (let t = 0; t < e.springs.length; t++) {
				let n = e.springs[t];
				K && K[n.verts[0]] !== 0 || u(X, e.positions, n.verts, n.weights, n.tx, n.ty, n.tz, n.k, n.maxForce, n.damping, b, Z);
			}
			for (let t = 0; t < e.stitches.length; t++) {
				let n = e.stitches[t];
				q && (q[n.i] !== 0 || q[n.j] !== 0) || K && K[n.i] !== 0 && K[n.j] !== 0 || d(X, n.i, n.j, n.k, n.r, n.stiffness, Z);
			}
			j && e.contactSnapshot && O > 0 && ce(X, e.positions, e.clothFrictionCoefs ?? e.frictionCoefs, e.surfFaces, e.surfEdges, e.contactSnapshot, D, O, C, k, Z);
		}
		if (b && Pt(r.scene, e.colliders, p, n.frictionEps), l && (At(r.scene, f, X, e.positions, e.frictionCoefs, e.contactRadii, n.bodyContactRadius, n.bodyContactStiffness, n.frictionEps, p, Z, e.disabled, e.vertCollisionFilter), Mt(r.scene, X, e.positions, p, Z, e.disabled)), y) {
			let n = M > 0 ? Math.max(-20, Math.min(2, Math.log(2.5 * M))) : 2, r = x(t.fp32, Z, e.history, e.pinned, e.graph, e.groupIds, e.numGroups, K, n);
			Q = r.groupGradRms;
			let i = new Float32Array(f * 3), a = new Float32Array(X);
			for (let t = 0; t < f; t++) {
				let n = t * 3;
				K && K[t] !== 0 ? (i[n] = X[n], i[n + 1] = X[n + 1], i[n + 2] = X[n + 2]) : e.pinned[t] ? (i[n] = e.pinTargets[n], i[n + 1] = e.pinTargets[n + 1], i[n + 2] = e.pinTargets[n + 2]) : (i[n] = X[n] + r.update[n], i[n + 1] = X[n + 1] + r.update[n + 1], i[n + 2] = X[n + 2] + r.update[n + 2]);
			}
			if (w) {
				let t = ye(X, i, e.pinned, e.surfFaces ?? /* @__PURE__ */ new Uint32Array(), e.surfEdges ?? /* @__PURE__ */ new Uint32Array(), j ? e.contactSnapshot ?? null : null, T, M, B, N, W, J);
				j && A && t && P(X);
			} else X.set(i);
			for (let t = 0; t < f; t++) {
				if (K && K[t] !== 0) continue;
				let n = t * 3;
				e.history.lastGradient[n] = r.rawGradient[n], e.history.lastGradient[n + 1] = r.rawGradient[n + 1], e.history.lastGradient[n + 2] = r.rawGradient[n + 2], e.history.lastUpdate[n] = X[n] - a[n], e.history.lastUpdate[n + 1] = X[n + 1] - a[n + 1], e.history.lastUpdate[n + 2] = X[n + 2] - a[n + 2];
			}
			e.history.logScale.set(r.nextLogScale);
		}
		b && Ft(r.scene, r.weights, v === 0);
	}
	let te = 1 / p;
	for (let t = 0; t < f; t++) {
		if (K && K[t] !== 0) continue;
		let n = t * 3;
		e.prevVelocities[n] = e.velocities[n], e.prevVelocities[n + 1] = e.velocities[n + 1], e.prevVelocities[n + 2] = e.velocities[n + 2], e.velocities[n] = (X[n] - e.positions[n]) * te, e.velocities[n + 1] = (X[n + 1] - e.positions[n + 1]) * te, e.velocities[n + 2] = (X[n + 2] - e.positions[n + 2]) * te, e.positions[n] = X[n], e.positions[n + 1] = X[n + 1], e.positions[n + 2] = X[n + 2];
	}
	return l && It(r.scene, [
		h,
		g,
		_
	], p), {
		gradRms: Q,
		logScale: e.history.logScale.slice()
	};
}
// src/core/cpu/rigidRef.ts
var Ae = 117549435e-46, je = 10, Me = 1e-7, Ne = 1e-4, Pe = 2 * Math.PI;
function Fe(e) {
	return je * Math.tanh(e / je);
}
function Ie(e) {
	return e / (1 + Math.exp(-e));
}
function Le(e) {
	let t = e < 0 ? -1 : 1, n = Math.abs(e), r = 1 / (1 + .3275911 * n);
	return t * (1 - ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r - .284496736) * r + .254829592) * r * Math.exp(-n * n));
}
function Re(e) {
	return .5 * e * (1 + Le(e * Math.SQRT1_2));
}
function ze(e, t) {
	return [
		e[3] * t[0] + e[0] * t[3] + e[1] * t[2] - e[2] * t[1],
		e[3] * t[1] - e[0] * t[2] + e[1] * t[3] + e[2] * t[0],
		e[3] * t[2] + e[0] * t[1] - e[1] * t[0] + e[2] * t[3],
		e[3] * t[3] - e[0] * t[0] - e[1] * t[1] - e[2] * t[2]
	];
}
function Be(e) {
	return [
		-e[0],
		-e[1],
		-e[2],
		e[3]
	];
}
function Ve(e) {
	let t = Math.hypot(e[0], e[1], e[2], e[3]);
	if (t <= 1e-12) return [
		0,
		0,
		0,
		1
	];
	let n = 1 / t;
	return [
		e[0] * n,
		e[1] * n,
		e[2] * n,
		e[3] * n
	];
}
function He(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = 2 * (r * t[2] - i * t[1]), s = 2 * (i * t[0] - n * t[2]), c = 2 * (n * t[1] - r * t[0]);
	return [
		t[0] + a * o + (r * c - i * s),
		t[1] + a * s + (i * o - n * c),
		t[2] + a * c + (n * s - r * o)
	];
}
function Ue(e, t) {
	let n = e[0], r = e[1], i = e[2], a = e[3], o = 2 * (r * t[2] - i * t[1]), s = 2 * (i * t[0] - n * t[2]), c = 2 * (n * t[1] - r * t[0]);
	return [
		t[0] - a * o + (r * c - i * s),
		t[1] - a * s + (i * o - n * c),
		t[2] - a * c + (n * s - r * o)
	];
}
function We(e, t) {
	let n = e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3], r = n < 0 ? -t[0] : t[0], i = n < 0 ? -t[1] : t[1], a = n < 0 ? -t[2] : t[2], o = n < 0 ? -t[3] : t[3], s = -e[0], c = -e[1], l = -e[2], u = e[3], d = r - e[0], f = i - e[1], p = a - e[2], m = o - e[3];
	return [
		u * d + s * m + c * p - l * f,
		u * f - s * p + c * m + l * d,
		u * p + s * f - c * d + l * m,
		e[0] * r + e[1] * i + e[2] * a + e[3] * o
	];
}
function Ge(e, t) {
	let n = .5 * t, r = Math.sin(n), i = Math.cos(n);
	return [
		e[0] * r,
		e[1] * r,
		e[2] * r,
		i
	];
}
function Ke(e) {
	let t = e[3] < 0 ? [
		-e[0],
		-e[1],
		-e[2],
		-e[3]
	] : [
		e[0],
		e[1],
		e[2],
		e[3]
	], n = Math.hypot(t[0], t[1], t[2]);
	if (n > 1e-12) {
		let e = 2 * Math.atan2(n, t[3]), r = 1 / n;
		return {
			axis: [
				t[0] * r,
				t[1] * r,
				t[2] * r
			],
			angle: e
		};
	}
	return {
		axis: [
			1,
			0,
			0
		],
		angle: 0
	};
}
function qe(e) {
	let { axis: t, angle: n } = Ke(e);
	return [
		t[0] * n,
		t[1] * n,
		t[2] * n
	];
}
function Je(e, t, n) {
	let r = qe(ze(e, Be(t))), i = 1 / n;
	return [
		r[0] * i,
		r[1] * i,
		r[2] * i
	];
}
function Ye(e) {
	let t = e[0], n = e[1], r = e[2], i = e[3], a = t * t, o = n * n, s = r * r, c = t * n, l = t * r, u = n * r, d = i * t, f = i * n, p = i * r;
	return [
		1 - 2 * (o + s),
		2 * (c - p),
		2 * (l + f),
		2 * (c + p),
		1 - 2 * (a + s),
		2 * (u - d),
		2 * (l - f),
		2 * (u + d),
		1 - 2 * (a + o)
	];
}
function Xe(e, t) {
	return [
		e[0] * t[0] + e[1] * t[1] + e[2] * t[2],
		e[3] * t[0] + e[4] * t[1] + e[5] * t[2],
		e[6] * t[0] + e[7] * t[1] + e[8] * t[2]
	];
}
function Ze(e, t) {
	return [
		e[0] * t[0] + e[3] * t[1] + e[6] * t[2],
		e[1] * t[0] + e[4] * t[1] + e[7] * t[2],
		e[2] * t[0] + e[5] * t[1] + e[8] * t[2]
	];
}
function Qe(e, t) {
	return [
		e[0] * t[0] + e[1] * t[3] + e[2] * t[6],
		e[0] * t[1] + e[1] * t[4] + e[2] * t[7],
		e[0] * t[2] + e[1] * t[5] + e[2] * t[8],
		e[3] * t[0] + e[4] * t[3] + e[5] * t[6],
		e[3] * t[1] + e[4] * t[4] + e[5] * t[7],
		e[3] * t[2] + e[4] * t[5] + e[5] * t[8],
		e[6] * t[0] + e[7] * t[3] + e[8] * t[6],
		e[6] * t[1] + e[7] * t[4] + e[8] * t[7],
		e[6] * t[2] + e[7] * t[5] + e[8] * t[8]
	];
}
function $e(e) {
	return [
		e[0],
		e[3],
		e[6],
		e[1],
		e[4],
		e[7],
		e[2],
		e[5],
		e[8]
	];
}
function et(e) {
	let t = Math.max(...e.map(Math.abs)), n = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0
	];
	if (t === 0) return n;
	let r = e.map((e) => e / t), i = r[4] * r[8] - r[5] * r[7], a = -(r[3] * r[8] - r[5] * r[6]), o = r[3] * r[7] - r[4] * r[6], s = r[0] * i + r[1] * a + r[2] * o;
	if (Math.abs(s) < 1e-18) return n;
	let c = 1 / s / t;
	return [
		i * c,
		-(r[1] * r[8] - r[2] * r[7]) * c,
		(r[1] * r[5] - r[2] * r[4]) * c,
		a * c,
		(r[0] * r[8] - r[2] * r[6]) * c,
		-(r[0] * r[5] - r[2] * r[3]) * c,
		o * c,
		-(r[0] * r[7] - r[1] * r[6]) * c,
		(r[0] * r[4] - r[1] * r[3]) * c
	];
}
function tt(e, t) {
	return [
		e[1] * t[2] - e[2] * t[1],
		e[2] * t[0] - e[0] * t[2],
		e[0] * t[1] - e[1] * t[0]
	];
}
function nt(e, t) {
	return e[0] * t[0] + e[1] * t[1] + e[2] * t[2];
}
function rt(e, t) {
	return [
		e[0] - t[0],
		e[1] - t[1],
		e[2] - t[2]
	];
}
function it(e, t) {
	return [
		e[0] + t[0],
		e[1] + t[1],
		e[2] + t[2]
	];
}
function at(e, t) {
	return [
		e[0] * t,
		e[1] * t,
		e[2] * t
	];
}
function ot(e, t, n) {
	let r = He(t, n);
	return [
		e[0] + r[0],
		e[1] + r[1],
		e[2] + r[2]
	];
}
function st(e, t, n, r) {
	return {
		pos: ot(e, t, n),
		rot: ze(t, r)
	};
}
function ct(e, t, n) {
	let r = new Float32Array(e * 4);
	for (let t = 0; t < e; t++) r[t * 4 + 3] = 1;
	let i = n.historyWindow, a = Math.log(n.initialScale), o = Math.log(n.initialRotationalScale > 0 ? n.initialRotationalScale : n.initialScale), s = new Float32Array(t * 2), c = new Float32Array(t * 2);
	for (let e = 0; e < t; e++) s[e * 2] = a, s[e * 2 + 1] = o, c[e * 2] = a, c[e * 2 + 1] = o;
	return {
		rotation: r,
		lastGradient: new Float32Array(e * 6),
		lastUpdate: new Float32Array(e * 6),
		older: new Float32Array(e * 12 * Math.max(i - 1, 0)),
		logScale: c,
		initialLogScale: s,
		historyWindow: i
	};
}
function lt(e, t, n) {
	let r = 12 * Math.max(n.historyWindow - 1, 0);
	for (let i = 0; i < e; i++) {
		let e = [
			t[i * 4],
			t[i * 4 + 1],
			t[i * 4 + 2],
			t[i * 4 + 3]
		], a = We(e, [
			n.rotation[i * 4],
			n.rotation[i * 4 + 1],
			n.rotation[i * 4 + 2],
			n.rotation[i * 4 + 3]
		]);
		for (let e = 0; e < 6; e += 3) {
			let t = i * 6 + e, r = He(a, [
				n.lastGradient[t],
				n.lastGradient[t + 1],
				n.lastGradient[t + 2]
			]);
			n.lastGradient[t] = r[0], n.lastGradient[t + 1] = r[1], n.lastGradient[t + 2] = r[2];
			let o = He(a, [
				n.lastUpdate[t],
				n.lastUpdate[t + 1],
				n.lastUpdate[t + 2]
			]);
			n.lastUpdate[t] = o[0], n.lastUpdate[t + 1] = o[1], n.lastUpdate[t + 2] = o[2];
		}
		for (let e = 0; e < r; e += 3) {
			let t = i * r + e, o = He(a, [
				n.older[t],
				n.older[t + 1],
				n.older[t + 2]
			]);
			n.older[t] = o[0], n.older[t + 1] = o[1], n.older[t + 2] = o[2];
		}
		n.rotation[i * 4] = e[0], n.rotation[i * 4 + 1] = e[1], n.rotation[i * 4 + 2] = e[2], n.rotation[i * 4 + 3] = e[3];
	}
}
function ut(e, t, n, r, i, a, o, s, c) {
	let l = 6 + 12 * c, u = 12 * Math.max(c - 1, 0), d = new Float32Array(t * 2), f = new Float32Array(t);
	for (let t = 0; t < e; t++) {
		if (r[t]) continue;
		let e = n[t];
		f[e] += 1;
		let a = Math.max(Math.abs(i[t * 6]), Math.abs(i[t * 6 + 1]), Math.abs(i[t * 6 + 2])), o = Math.max(Math.abs(i[t * 6 + 3]), Math.abs(i[t * 6 + 4]), Math.abs(i[t * 6 + 5]));
		a > d[e * 2] && (d[e * 2] = a), o > d[e * 2 + 1] && (d[e * 2 + 1] = o);
	}
	let p = new Float32Array(t * 2);
	for (let t = 0; t < e; t++) {
		if (r[t]) continue;
		let e = n[t];
		for (let n = 0; n < 2; n++) {
			let r = d[e * 2 + n];
			r > 0 || (r = 1);
			let a = t * 6 + n * 3, o = i[a] / r, s = i[a + 1] / r, c = i[a + 2] / r;
			p[e * 2 + n] += o * o + s * s + c * c;
		}
	}
	let m = new Float32Array(t * 2);
	for (let e = 0; e < t; e++) {
		let t = 3 * Math.max(f[e], 1);
		for (let n = 0; n < 2; n++) {
			let r = d[e * 2 + n] * Math.sqrt(p[e * 2 + n] / t);
			m[e * 2 + n] = r < Ae ? Ae : r;
		}
	}
	let h = new Float32Array(e * l);
	for (let t = 0; t < e; t++) {
		if (r[t]) continue;
		let e = n[t], c = m[e * 2], d = m[e * 2 + 1], f = t * l;
		for (let e = 0; e < 6; e++) {
			let n = e < 3 ? c : d;
			h[f + e] = Fe(i[t * 6 + e] / n), h[f + 6 + e] = Fe(a[t * 6 + e] / n), h[f + 12 + e] = Fe(o[t * 6 + e]);
			for (let r = 0; r < u; r += 12) h[f + 18 + r + e] = Fe(s[t * u + r + e] / n), h[f + 24 + r + e] = Fe(s[t * u + r + 6 + e]);
		}
	}
	return {
		features: h,
		objectRms: m
	};
}
function dt(e, t, n, r, i, a, o, s, c, l) {
	for (let u = 0; u < s; u++) {
		let s = a[o + u], d = i + u * n;
		for (let i = 0; i < n; i++) s += r[d + i] * e[t + i];
		c[l + u] = s;
	}
}
function ft(e, n, r, i, a, o, s, c, l) {
	let u = 0;
	for (let t = 0; t < r; t++) u += e[n + t];
	u /= r;
	let d = 0;
	for (let t = 0; t < r; t++) {
		let r = e[n + t] - u;
		d += r * r;
	}
	let f = 1 / Math.sqrt(d / r + t);
	for (let t = 0; t < r; t++) c[l + t] = (e[n + t] - u) * f * i[a + t] + o[s + t];
}
function pt(e, t, n, r, i, a) {
	let o = t.rowPtr.length - 1, s = e.width, c = e.inputSize, l = e.vectorSize, u = e.scaleSize, d = e.fp32, f = e.offsets, p = new Float32Array(o * s), m = new Float32Array(o * s), h = new Float32Array(s), g = new Float32Array(4 * s);
	for (let e = 0; e < o; e++) {
		dt(i, e * c, c, d, f.inputEnc0W, d, f.inputEnc0B, s, h, 0);
		for (let e = 0; e < s; e++) h[e] = Ie(h[e]);
		dt(h, 0, s, d, f.inputEnc2W, d, f.inputEnc2B, s, p, e * s), ft(p, e * s, s, d, f.norm1W, d, f.norm1B, m, e * s);
	}
	let _ = new Float32Array(o * l), v = new Float32Array(n * s), y = new Float32Array(n), b = new Float32Array(s), x = new Float32Array(s), S = new Float32Array(s), C = new Float32Array(s), w = new Float32Array(s), T = new Float32Array(s);
	for (let e = 0; e < o; e++) {
		let n = t.rowPtr[e], i = t.rowPtr[e + 1], a = 1 / Math.max(i - n, 1);
		b.fill(0);
		for (let e = n; e < i; e++) {
			let n = t.colIndices[e] * s;
			for (let e = 0; e < s; e++) b[e] += m[n + e];
		}
		for (let e = 0; e < s; e++) b[e] *= a;
		dt(b, 0, s, d, f.projW, d, f.projB, s, x, 0);
		let o = e * s;
		for (let e = 0; e < s; e++) S[e] = p[o + e] + x[e];
		ft(S, 0, s, d, f.norm2W, d, f.norm2B, C, 0), dt(C, 0, s, d, f.mlp0W, d, f.mlp0B, 4 * s, g, 0);
		for (let e = 0; e < 4 * s; e++) g[e] = Re(g[e]);
		dt(g, 0, 4 * s, d, f.mlp2W, d, f.mlp2B, s, w, 0);
		for (let e = 0; e < s; e++) S[e] += w[e];
		ft(S, 0, s, d, f.outNormW, d, f.outNormB, T, 0), dt(T, 0, s, d, f.dir0W, d, f.dir0B, s, h, 0);
		for (let e = 0; e < s; e++) h[e] = Ie(h[e]);
		dt(h, 0, s, d, f.dir2W, d, f.dir2B, l, _, e * l);
		for (let t = 0; t < l; t++) _[e * l + t] = Math.tanh(_[e * l + t]);
		let c = r[e], u = c * s;
		y[c] += 1;
		for (let e = 0; e < s; e++) v[u + e] += T[e];
	}
	let E = new Float32Array(n * u), D = new Float32Array(u);
	for (let t = 0; t < n; t++) {
		let n = t * s, r = 1 / Math.max(y[t], 1);
		for (let e = 0; e < s; e++) v[n + e] *= r;
		dt(v, n, s, d, f.scale0W, d, f.scale0B, s, h, 0);
		for (let e = 0; e < s; e++) h[e] = Ie(h[e]);
		dt(h, 0, s, d, f.scale2W, d, f.scale2B, u, D, 0);
		for (let n = 0; n < u; n++) {
			let r = D[n], i;
			if (e.scaleResponse === "log_reciprocal") {
				let e = Math.log1p(Math.log1p(Math.abs(r)));
				i = r >= 0 ? e : -e;
			} else i = 2 * Math.tanh(r * .5) - 1;
			E[t * u + n] = a[t * u + n] + i;
		}
	}
	return {
		direction: _,
		newLogScale: E
	};
}
function mt(e, t, n, r, i, a) {
	let o = new Float32Array(e * 6), s = new Float32Array(e * 6);
	for (let c = 0; c < e; c++) {
		if (n[c]) continue;
		let e = r[c], l = Math.exp(a[e * 2]), u = Math.exp(a[e * 2 + 1]), d = [
			t[c * 4],
			t[c * 4 + 1],
			t[c * 4 + 2],
			t[c * 4 + 3]
		], f = [
			i[c * 6],
			i[c * 6 + 1],
			i[c * 6 + 2]
		], p = [
			i[c * 6 + 3],
			i[c * 6 + 4],
			i[c * 6 + 5]
		];
		o[c * 6] = f[0], o[c * 6 + 1] = f[1], o[c * 6 + 2] = f[2], o[c * 6 + 3] = p[0], o[c * 6 + 4] = p[1], o[c * 6 + 5] = p[2];
		let m = He(d, [
			l * f[0],
			l * f[1],
			l * f[2]
		]), h = He(d, [
			u * p[0],
			u * p[1],
			u * p[2]
		]);
		s[c * 6] = m[0], s[c * 6 + 1] = m[1], s[c * 6 + 2] = m[2], s[c * 6 + 3] = h[0], s[c * 6 + 4] = h[1], s[c * 6 + 5] = h[2];
	}
	return {
		keptDirection: o,
		proposedWorld: s
	};
}
function ht(e, t, n, r, i, a, o, s) {
	let c = new Uint8Array(t);
	for (let e = 0; e < t; e++) Number.isFinite(o[e * 2]) && Number.isFinite(o[e * 2 + 1]) || (c[e] = 1);
	for (let t = 0; t < e; t++) {
		let e = n[t];
		if (!c[e]) {
			for (let n = 0; n < 6; n++) if (!Number.isFinite(r[t * 6 + n]) || !Number.isFinite(i[t * 6 + n]) || !Number.isFinite(a[t * 6 + n])) {
				c[e] = 1;
				break;
			}
		}
	}
	let l = 12 * Math.max(s.historyWindow - 1, 0);
	for (let t = 0; t < e; t++) if (c[n[t]]) {
		for (let e = 0; e < 6; e++) s.lastGradient[t * 6 + e] = 0, s.lastUpdate[t * 6 + e] = 0;
		for (let e = 0; e < l; e++) s.older[t * l + e] = 0;
	} else {
		if (l > 0) {
			for (let e = l - 1; e >= 12; e--) s.older[t * l + e] = s.older[t * l + e - 12];
			for (let e = 0; e < 6; e++) s.older[t * l + e] = s.lastGradient[t * 6 + e], s.older[t * l + 6 + e] = s.lastUpdate[t * 6 + e];
		}
		for (let e = 0; e < 6; e++) s.lastGradient[t * 6 + e] = r[t * 6 + e], s.lastUpdate[t * 6 + e] = i[t * 6 + e];
	}
	for (let e = 0; e < t; e++) c[e] ? (s.logScale[e * 2] = s.initialLogScale[e * 2], s.logScale[e * 2 + 1] = s.initialLogScale[e * 2 + 1]) : (s.logScale[e * 2] = o[e * 2], s.logScale[e * 2 + 1] = o[e * 2 + 1]);
}
function gt(e, t) {
	if (!(t >= 1)) return;
	let n = Math.log(t);
	for (let t = 0; t < e.logScale.length; t++) {
		let r = e.initialLogScale[t] - n, i = e.initialLogScale[t] + n;
		e.logScale[t] < r && (e.logScale[t] = r), e.logScale[t] > i && (e.logScale[t] = i);
	}
}
function _t(e, t, n, r, i, a, o, s, c, l, u, d, f) {
	let p = ot(e, t, o), m = c === 0 ? 0 : 1, h = [
		n[0] + (i[0] * c + u[0] * m) * f,
		n[1] + (i[1] * c + u[1] * m) * f,
		n[2] + (i[2] * c + u[2] * m) * f
	], g = [
		p[0] + h[0] * f,
		p[1] + h[1] * f,
		p[2] + h[2] * f
	], _ = Ue(t, r), v = tt(_, Xe(s, _)), y = Ue(t, a), b = Xe(l, [
		y[0] - v[0],
		y[1] - v[1],
		y[2] - v[2]
	]), x = He(t, [
		_[0] + b[0] * f,
		_[1] + b[1] * f,
		_[2] + b[2] * f
	]), S = d > 0 ? Math.exp(-d * f) : 1, C = [
		x[0] * S,
		x[1] * S,
		x[2] * S
	], w = ze([
		C[0],
		C[1],
		C[2],
		0
	], t), T = .5 * f, E = Ve([
		t[0] + w[0] * T,
		t[1] + w[1] * T,
		t[2] + w[2] * T,
		t[3] + w[3] * T
	]), D = He(E, o);
	return {
		pos: [
			g[0] - D[0],
			g[1] - D[1],
			g[2] - D[2]
		],
		rot: E,
		linVel: h,
		angVel: C
	};
}
function vt(e, t, n, r, i) {
	let a = ot(e, t, n), o = Math.hypot(i[0], i[1], i[2]), s;
	if (o > Me) {
		let e = 1 / o;
		s = Ge([
			i[0] * e,
			i[1] * e,
			i[2] * e
		], o);
	} else s = Ve([
		.5 * i[0],
		.5 * i[1],
		.5 * i[2],
		1
	]);
	let c = Ve(ze(s, t)), l = [
		a[0] + r[0],
		a[1] + r[1],
		a[2] + r[2]
	], u = He(c, n);
	return {
		pos: [
			l[0] - u[0],
			l[1] - u[1],
			l[2] - u[2]
		],
		rot: c
	};
}
function yt(e, t, n, r, i, a, o, s, c) {
	if (a === 0) return {
		force: [
			0,
			0,
			0
		],
		torque: [
			0,
			0,
			0
		]
	};
	let l = 1 / (c * c), u = ot(e, t, s), d = ot(n, r, s), f = [
		(d[0] - u[0]) * i * l,
		(d[1] - u[1]) * i * l,
		(d[2] - u[2]) * i * l
	], p = qe(ze(Be(t), r));
	return {
		force: f,
		torque: He(t, Xe(o, [
			p[0] * l,
			p[1] * l,
			p[2] * l
		]))
	};
}
function bt(e) {
	return [
		0,
		-e[2],
		e[1],
		e[2],
		0,
		-e[0],
		-e[1],
		e[0],
		0
	];
}
function xt(e) {
	let t = Math.hypot(e[0], e[1], e[2]), n = bt(e), r = Qe(n, n), i = t < Ne ? 1 / 12 : 1 / (t * t) - Math.cos(.5 * t) / (2 * t * Math.sin(.5 * t));
	return [
		1 + .5 * n[0] + i * r[0],
		.5 * n[1] + i * r[1],
		.5 * n[2] + i * r[2],
		.5 * n[3] + i * r[3],
		1 + .5 * n[4] + i * r[4],
		.5 * n[5] + i * r[5],
		.5 * n[6] + i * r[6],
		.5 * n[7] + i * r[7],
		1 + .5 * n[8] + i * r[8]
	];
}
function St(e, t, n, r) {
	let i = ze(ze(Be(e), t), Be(ze(Be(n), r)));
	i[3] < 0 && (i = [
		-i[0],
		-i[1],
		-i[2],
		-i[3]
	]);
	let a = qe(i), o = xt(a);
	return {
		kappa: a,
		jWorld: Qe(Ye(e), Qe(Ye(i), $e(o)))
	};
}
function Ct(e, t) {
	return e + Pe * Math.round((t - e) / Pe);
}
function wt(e, t, n) {
	let r = e;
	return n >= 0 && (r = Math.min(r, n)), e - Math.max(r, t);
}
function Tt(e) {
	return [
		1 - e[0] * e[0],
		-e[0] * e[1],
		-e[0] * e[2],
		-e[1] * e[0],
		1 - e[1] * e[1],
		-e[1] * e[2],
		-e[2] * e[0],
		-e[2] * e[1],
		1 - e[2] * e[2]
	];
}
function Et(e, t, n, r, i, a, o, s, c, l) {
	let u = 0;
	if ((i > 0 || a > 0) && (u += i * (e - n) + a * (t - r)), c > 0) {
		if (o > -1e20 && e < o) {
			let n = c * (e - o) + l * t;
			n < 0 && (u += n);
		} else if (s < 1e20 && e > s) {
			let n = c * (e - s) + l * t;
			n > 0 && (u += n);
		}
	}
	return u;
}
function Dt(e, t, n, r, i, a, o, s, c, l, u) {
	if (!e.enabled) return;
	let d = e.parent, f = e.child, p = d >= 0 ? [
		t[d * 3],
		t[d * 3 + 1],
		t[d * 3 + 2]
	] : [
		0,
		0,
		0
	], m = d >= 0 ? [
		n[d * 4],
		n[d * 4 + 1],
		n[d * 4 + 2],
		n[d * 4 + 3]
	] : [
		0,
		0,
		0,
		1
	], h = d >= 0 ? [
		r[d * 3],
		r[d * 3 + 1],
		r[d * 3 + 2]
	] : [
		0,
		0,
		0
	], g = d >= 0 ? [
		i[d * 4],
		i[d * 4 + 1],
		i[d * 4 + 2],
		i[d * 4 + 3]
	] : [
		0,
		0,
		0,
		1
	], _ = d >= 0 ? [
		s[d * 3],
		s[d * 3 + 1],
		s[d * 3 + 2]
	] : [
		0,
		0,
		0
	], v = [
		t[f * 3],
		t[f * 3 + 1],
		t[f * 3 + 2]
	], y = [
		n[f * 4],
		n[f * 4 + 1],
		n[f * 4 + 2],
		n[f * 4 + 3]
	], b = [
		r[f * 3],
		r[f * 3 + 1],
		r[f * 3 + 2]
	], x = [
		i[f * 4],
		i[f * 4 + 1],
		i[f * 4 + 2],
		i[f * 4 + 3]
	], S = [
		s[f * 3],
		s[f * 3 + 1],
		s[f * 3 + 2]
	], C = st(p, m, e.parentAnchor, e.parentRot), w = st(v, y, e.childAnchor, e.childRot), T = st(h, g, e.parentAnchor, e.parentRot), E = st(b, x, e.childAnchor, e.childRot), D = d >= 0 ? ot(p, m, _) : [
		0,
		0,
		0
	], O = ot(v, y, S), k = rt(C.pos, D), A = rt(w.pos, O), j = (e, t, n) => {
		d >= 0 && (l[d * 3] += e[0], l[d * 3 + 1] += e[1], l[d * 3 + 2] += e[2], u[d * 3] += t[0], u[d * 3 + 1] += t[1], u[d * 3 + 2] += t[2]), l[f * 3] -= e[0], l[f * 3 + 1] -= e[1], l[f * 3 + 2] -= e[2], u[f * 3] += n[0], u[f * 3 + 1] += n[1], u[f * 3 + 2] += n[2];
	};
	if (e.type === 4) {
		let t = rt(w.pos, C.pos), n = Math.sqrt(nt(t, t) + 1e-24), r = wt(n, e.limitLower, e.limitUpper);
		if (r === 0) return;
		let i = e.linearKe * r;
		if (e.linearKd > 0) {
			let t = rt(E.pos, T.pos), n = Math.sqrt(nt(t, t) + 1e-24);
			i += e.linearKd / c * (r - wt(n, e.limitLower, e.limitUpper));
		}
		let a = at(t, i / n);
		j(a, d >= 0 ? tt(k, a) : [
			0,
			0,
			0
		], tt(A, [
			-a[0],
			-a[1],
			-a[2]
		]));
		return;
	}
	let M = 1 / c, N = rt(w.pos, C.pos), P = at(rt(N, rt(E.pos, T.pos)), M), F = e.type === 3 ? Tt(He(C.rot, e.axis)) : [
		1,
		0,
		0,
		0,
		1,
		0,
		0,
		0,
		1
	], I = [
		0,
		0,
		0
	];
	if ((e.linearKe > 0 || e.linearKd > 0) && (I = at(Xe(F, N), e.linearKe), e.linearKd > 0)) {
		let t = Xe(F, P);
		I = it(I, at(t, e.linearKd));
	}
	if (e.type === 3) {
		let t = He(C.rot, e.axis), n = Et(nt(N, t), nt(P, t), e.targetQ, e.targetQd, e.driveKe, e.driveKd, e.limitLower, e.limitUpper, e.limitKe, e.limitKd);
		n !== 0 && (I = it(I, at(t, n)));
	}
	let L = d >= 0 ? tt(k, I) : [
		0,
		0,
		0
	], R = tt(A, [
		-I[0],
		-I[1],
		-I[2]
	]);
	if (e.type !== 1) {
		let t = d >= 0 ? [
			a[d * 3],
			a[d * 3 + 1],
			a[d * 3 + 2]
		] : [
			0,
			0,
			0
		], n = d >= 0 ? [
			o[d * 4],
			o[d * 4 + 1],
			o[d * 4 + 2],
			o[d * 4 + 3]
		] : [
			0,
			0,
			0,
			1
		], r = [
			a[f * 3],
			a[f * 3 + 1],
			a[f * 3 + 2]
		], i = [
			o[f * 4],
			o[f * 4 + 1],
			o[f * 4 + 2],
			o[f * 4 + 3]
		], s = st(t, n, e.parentAnchor, e.parentRot).rot, l = st(r, i, e.childAnchor, e.childRot).rot, { kappa: u, jWorld: p } = St(C.rot, w.rot, s, l), m = e.type === 2 ? Tt(e.axis) : [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], h = [
			0,
			0,
			0
		], g = null, _ = () => {
			if (g) return g;
			let e = Je(C.rot, T.rot, c), t = Je(w.rot, E.rot, c);
			return g = Ze(p, rt(t, e)), g;
		};
		if (e.angularKe > 0 || e.angularKd > 0) {
			let t = at(Xe(m, u), e.angularKe);
			e.angularKd > 0 && (t = it(t, at(Xe(m, _()), e.angularKd))), h = Xe(p, t);
		}
		if (e.type === 2) {
			let t = e.driveKe > 0 || e.driveKd > 0, n = e.limitKe > 0 && (e.limitLower > -1e20 || e.limitUpper < 1e20);
			if (t || n) {
				let t = Et(Ct(nt(u, e.axis) + e.restAngle, e.anglePrev), nt(_(), e.axis), e.targetQ, e.targetQd, e.driveKe, e.driveKd, e.limitLower, e.limitUpper, e.limitKe, e.limitKd);
				if (t !== 0) {
					let n = Xe(p, e.axis);
					h = it(h, at(n, t));
				}
			}
		}
		L = it(L, h), R = rt(R, h);
	}
	j(I, L, R);
}
function Ot(e, t, n, r, i) {
	let a = nt(r, n), o = [
		r[0] - a * n[0],
		r[1] - a * n[1],
		r[2] - a * n[2]
	], s = Math.hypot(o[0], o[1], o[2]);
	if (s <= 0 || e <= 0 || t <= 0) return [
		0,
		0,
		0
	];
	let c = e * t;
	if (s < i && i > 0) {
		let e = s / i;
		c *= e * (2 - e);
	}
	let l = -c / s;
	return [
		o[0] * l,
		o[1] * l,
		o[2] * l
	];
}
function kt(e, t, n, r) {
	let i = r * n, a = 1 / n;
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (!r.enabled || r.type !== "plane") continue;
		let o = [
			r.p0[0],
			r.p0[1],
			r.p0[2]
		], s = r.p1[0], c = at(o, r.p1[0] - r.prevP1[0]), l = r.collisionGroup ?? 65535, u = r.collisionMask ?? 65535;
		for (let t = 0; t < e.shapes.length; t++) {
			let n = e.shapes[t], d = n.bodyIndex;
			if (e.bodyKinematic[d]) continue;
			let f = e.bodyCollisionGroup[d];
			if ((l & e.bodyCollisionMask[d]) === 0 || (f & u) === 0) continue;
			let p = [
				e.bodyPos[d * 3],
				e.bodyPos[d * 3 + 1],
				e.bodyPos[d * 3 + 2]
			], m = [
				e.bodyRot[d * 4],
				e.bodyRot[d * 4 + 1],
				e.bodyRot[d * 4 + 2],
				e.bodyRot[d * 4 + 3]
			], h = [
				e.bodyPosPrev[d * 3],
				e.bodyPosPrev[d * 3 + 1],
				e.bodyPosPrev[d * 3 + 2]
			], g = [
				e.bodyRotPrev[d * 4],
				e.bodyRotPrev[d * 4 + 1],
				e.bodyRotPrev[d * 4 + 2],
				e.bodyRotPrev[d * 4 + 3]
			], _ = ot(p, m, [
				e.bodyCom[d * 3],
				e.bodyCom[d * 3 + 1],
				e.bodyCom[d * 3 + 2]
			]), v = st(p, m, n.localPos, n.localRot), y = st(h, g, n.localPos, n.localRot), b = .5 * (n.friction + r.friction), x = (t, r) => {
				let l = ot(v.pos, v.rot, t), u = at(o, -r), f = -(nt(l, o) - s - r - n.margin);
				if (f <= 0) return;
				let p = n.ke * f, m = ot(y.pos, y.rot, t), h = it(l, u), g = rt(rt(h, it(m, u)), c), x = nt(g, o) * a, S = p;
				n.kd > 0 && x < 0 && (S -= n.kd * x);
				let C = at(o, S), w = Ot(b, p, o, g, i), T = it(C, w), E = it(tt(rt(l, _), C), tt(rt(h, _), w));
				e.bodyForces[d * 3] += T[0], e.bodyForces[d * 3 + 1] += T[1], e.bodyForces[d * 3 + 2] += T[2], e.bodyTorques[d * 3] += E[0], e.bodyTorques[d * 3 + 1] += E[1], e.bodyTorques[d * 3 + 2] += E[2];
			};
			if (n.type === 0) x([
				0,
				0,
				0
			], n.extents[0]);
			else if (n.type === 2) {
				let e = n.extents[0], t = n.extents[1];
				x([
					0,
					-t,
					0
				], e), x([
					0,
					t,
					0
				], e);
			} else {
				let e = n.extents[0], t = n.extents[1], r = n.extents[2];
				for (let n = -1; n <= 1; n += 2) for (let i = -1; i <= 1; i += 2) for (let a = -1; a <= 1; a += 2) x([
					n * e,
					i * t,
					a * r
				], 0);
			}
		}
	}
}
function At(e, t, n, r, i, a, o, s, c, l, u, d, f) {
	if (e.shapes.length === 0 || s <= 0 || t === 0) return;
	let p = c * l, m = [];
	for (let t = 0; t < e.shapes.length; t++) {
		let n = e.shapes[t], r = n.bodyIndex, i = [
			e.bodyPos[r * 3],
			e.bodyPos[r * 3 + 1],
			e.bodyPos[r * 3 + 2]
		], a = [
			e.bodyRot[r * 4],
			e.bodyRot[r * 4 + 1],
			e.bodyRot[r * 4 + 2],
			e.bodyRot[r * 4 + 3]
		], o = [
			e.bodyPosPrev[r * 3],
			e.bodyPosPrev[r * 3 + 1],
			e.bodyPosPrev[r * 3 + 2]
		], s = [
			e.bodyRotPrev[r * 4],
			e.bodyRotPrev[r * 4 + 1],
			e.bodyRotPrev[r * 4 + 2],
			e.bodyRotPrev[r * 4 + 3]
		], c = st(i, a, n.localPos, n.localRot), l = st(o, s, n.localPos, n.localRot), u = ot(i, a, [
			e.bodyCom[r * 3],
			e.bodyCom[r * 3 + 1],
			e.bodyCom[r * 3 + 2]
		]), d;
		if (n.type === 0) d = {
			type: "sphere",
			enabled: !0,
			friction: n.friction,
			p0: c.pos,
			p1: [
				0,
				0,
				0
			],
			prevP0: l.pos,
			prevP1: [
				0,
				0,
				0
			],
			quat: c.rot,
			prevQuat: l.rot,
			radius: n.extents[0]
		};
		else if (n.type === 2) {
			let e = n.extents[1], t = ot(c.pos, c.rot, [
				0,
				-e,
				0
			]), r = ot(c.pos, c.rot, [
				0,
				e,
				0
			]), i = ot(l.pos, l.rot, [
				0,
				-e,
				0
			]), a = ot(l.pos, l.rot, [
				0,
				e,
				0
			]);
			d = {
				type: "capsule",
				enabled: !0,
				friction: n.friction,
				p0: t,
				p1: r,
				prevP0: i,
				prevP1: a,
				quat: c.rot,
				prevQuat: l.rot,
				radius: n.extents[0]
			};
		} else d = {
			type: "box",
			enabled: !0,
			friction: n.friction,
			p0: c.pos,
			p1: [
				n.extents[0],
				n.extents[1],
				n.extents[2]
			],
			prevP0: l.pos,
			prevP1: [
				n.extents[0],
				n.extents[1],
				n.extents[2]
			],
			quat: c.rot,
			prevQuat: l.rot,
			radius: 0
		};
		m.push({
			col: d,
			bodyIndex: r,
			comW: u,
			bodyGroup: e.bodyCollisionGroup[r] ?? 65535,
			bodyMask: e.bodyCollisionMask[r] ?? 65535
		});
	}
	for (let c = 0; c < t; c++) {
		if (d && d[c]) continue;
		let t = f ? f[c] : 0xffffffff, l = t & 65535, h = t >>> 16 & 65535, g = n[c * 3], _ = n[c * 3 + 1], v = n[c * 3 + 2], y = a[c] > 0 ? a[c] : o, b = i[c];
		for (let t = 0; t < m.length; t++) {
			let { col: n, bodyIndex: i, comW: a, bodyGroup: o, bodyMask: d } = m[t];
			if ((l & d) === 0 || (o & h) === 0) continue;
			let f = Te(n, g, _, v), x = y - f.gap;
			if (x <= 0) continue;
			let S = x / y * s * x, C = S * f.nx, w = S * f.ny, T = S * f.nz, E = Math.min(b, n.friction);
			if (E > 0) {
				let e = [
					g - r[c * 3] - f.dispX,
					_ - r[c * 3 + 1] - f.dispY,
					v - r[c * 3 + 2] - f.dispZ
				], t = Ot(E, S, [
					f.nx,
					f.ny,
					f.nz
				], e, p);
				C += t[0], w += t[1], T += t[2];
			}
			if (u[c * 3] -= C, u[c * 3 + 1] -= w, u[c * 3 + 2] -= T, !e.bodyKinematic[i]) {
				let t = g - f.gap * f.nx, n = _ - f.gap * f.ny, r = v - f.gap * f.nz, o = t - a[0], s = n - a[1], c = r - a[2], l = -C, u = -w, d = -T;
				e.bodyForces[i * 3] += l, e.bodyForces[i * 3 + 1] += u, e.bodyForces[i * 3 + 2] += d, e.bodyTorques[i * 3] += s * d - c * u, e.bodyTorques[i * 3 + 1] += c * l - o * d, e.bodyTorques[i * 3 + 2] += o * u - s * l;
			}
		}
	}
}
function jt(e, t, n, r, i, a, o, s) {
	let c = e.shapes.length;
	if (c === 0) return;
	let l = t.length / 3, u = [];
	for (let t = 0; t < c; t++) {
		let n = e.shapes[t], r = n.bodyIndex, i = st([
			e.bodyPos[r * 3],
			e.bodyPos[r * 3 + 1],
			e.bodyPos[r * 3 + 2]
		], [
			e.bodyRot[r * 4],
			e.bodyRot[r * 4 + 1],
			e.bodyRot[r * 4 + 2],
			e.bodyRot[r * 4 + 3]
		], n.localPos, n.localRot), a;
		if (n.type === 0) a = {
			type: "sphere",
			enabled: !0,
			friction: n.friction,
			p0: i.pos,
			p1: [
				0,
				0,
				0
			],
			prevP0: i.pos,
			prevP1: [
				0,
				0,
				0
			],
			quat: i.rot,
			prevQuat: i.rot,
			radius: n.extents[0]
		};
		else if (n.type === 2) {
			let e = n.extents[1], t = ot(i.pos, i.rot, [
				0,
				-e,
				0
			]), r = ot(i.pos, i.rot, [
				0,
				e,
				0
			]);
			a = {
				type: "capsule",
				enabled: !0,
				friction: n.friction,
				p0: t,
				p1: r,
				prevP0: t,
				prevP1: r,
				quat: i.rot,
				prevQuat: i.rot,
				radius: n.extents[0]
			};
		} else a = {
			type: "box",
			enabled: !0,
			friction: n.friction,
			p0: i.pos,
			p1: [
				n.extents[0],
				n.extents[1],
				n.extents[2]
			],
			prevP0: i.pos,
			prevP1: [
				n.extents[0],
				n.extents[1],
				n.extents[2]
			],
			quat: i.rot,
			prevQuat: i.rot,
			radius: 0
		};
		u.push({
			col: a,
			bodyGroup: e.bodyCollisionGroup[r] ?? 65535,
			bodyMask: e.bodyCollisionMask[r] ?? 65535
		});
	}
	for (let e = 0; e < l; e++) {
		if (i[e] || a && a[e] !== 0) continue;
		let c = e * 3, l = n[c], d = n[c + 1], f = n[c + 2];
		if (l * l + d * d + f * f <= 0) continue;
		let p = o ? o[e] : 0xffffffff, m = p & 65535, h = p >>> 16 & 65535, g = t[c], _ = t[c + 1], v = t[c + 2], y = r[e];
		for (let e = 0; e < u.length; e++) {
			let { col: t, bodyGroup: n, bodyMask: r } = u[e];
			if ((m & r) === 0 || (n & h) === 0) continue;
			let i = Te(t, g, _, v), a = i.gap - 1e-5, o = i.nx * l + i.ny * d + i.nz * f;
			if (a > 0 && a + o < 0) {
				let e = a / -o * s, t = e < 0 ? 0 : e > 1 ? 1 : e;
				t < y && (y = t);
			}
		}
		r[e] = y;
	}
}
function Mt(e, t, n, r, i, a) {
	let o = 1 / r;
	for (let r = 0; r < e.attachments.length; r++) {
		let s = e.attachments[r];
		if (!s.enabled || !(s.stiffness > 0)) continue;
		let c = s.vertexIndex;
		if (a && a[c]) continue;
		let l = s.bodyIndex, u = [
			e.bodyPos[l * 3],
			e.bodyPos[l * 3 + 1],
			e.bodyPos[l * 3 + 2]
		], d = [
			e.bodyRot[l * 4],
			e.bodyRot[l * 4 + 1],
			e.bodyRot[l * 4 + 2],
			e.bodyRot[l * 4 + 3]
		], f = [
			e.bodyPosPrev[l * 3],
			e.bodyPosPrev[l * 3 + 1],
			e.bodyPosPrev[l * 3 + 2]
		], p = [
			e.bodyRotPrev[l * 4],
			e.bodyRotPrev[l * 4 + 1],
			e.bodyRotPrev[l * 4 + 2],
			e.bodyRotPrev[l * 4 + 3]
		], m = ot(u, d, s.localPoint), h = ot(f, p, s.localPoint), g = t[c * 3] - m[0], _ = t[c * 3 + 1] - m[1], v = t[c * 3 + 2] - m[2], y = n[c * 3] - h[0], b = n[c * 3 + 1] - h[1], x = n[c * 3 + 2] - h[2], S = -s.stiffness * g - s.damping * (g - y) * o, C = -s.stiffness * _ - s.damping * (_ - b) * o, w = -s.stiffness * v - s.damping * (v - x) * o;
		if (i[c * 3] -= S, i[c * 3 + 1] -= C, i[c * 3 + 2] -= w, !e.bodyKinematic[l]) {
			let t = tt(rt(m, ot(u, d, [
				e.bodyCom[l * 3],
				e.bodyCom[l * 3 + 1],
				e.bodyCom[l * 3 + 2]
			])), [
				-S,
				-C,
				-w
			]);
			e.bodyForces[l * 3] -= S, e.bodyForces[l * 3 + 1] -= C, e.bodyForces[l * 3 + 2] -= w, e.bodyTorques[l * 3] += t[0], e.bodyTorques[l * 3 + 1] += t[1], e.bodyTorques[l * 3 + 2] += t[2];
		}
	}
}
function Nt(e, t, n, r) {
	let i = e.numBodies;
	for (let t = 0; t < i; t++) e.bodyKinematic[t] || (e.bodyPosPrev[t * 3] = e.bodyPos[t * 3], e.bodyPosPrev[t * 3 + 1] = e.bodyPos[t * 3 + 1], e.bodyPosPrev[t * 3 + 2] = e.bodyPos[t * 3 + 2], e.bodyRotPrev[t * 4] = e.bodyRot[t * 4], e.bodyRotPrev[t * 4 + 1] = e.bodyRot[t * 4 + 1], e.bodyRotPrev[t * 4 + 2] = e.bodyRot[t * 4 + 2], e.bodyRotPrev[t * 4 + 3] = e.bodyRot[t * 4 + 3]);
	for (let t = 0; t < e.joints.length; t++) {
		let n = e.joints[t];
		if (n.type !== 2 || !n.enabled) continue;
		let r = n.parent, i = n.child, a = r >= 0 ? [
			e.bodyRot[r * 4],
			e.bodyRot[r * 4 + 1],
			e.bodyRot[r * 4 + 2],
			e.bodyRot[r * 4 + 3]
		] : [
			0,
			0,
			0,
			1
		], o = [
			e.bodyRot[i * 4],
			e.bodyRot[i * 4 + 1],
			e.bodyRot[i * 4 + 2],
			e.bodyRot[i * 4 + 3]
		], s = r >= 0 ? [
			e.bodyRotRest[r * 4],
			e.bodyRotRest[r * 4 + 1],
			e.bodyRotRest[r * 4 + 2],
			e.bodyRotRest[r * 4 + 3]
		] : [
			0,
			0,
			0,
			1
		], c = [
			e.bodyRotRest[i * 4],
			e.bodyRotRest[i * 4 + 1],
			e.bodyRotRest[i * 4 + 2],
			e.bodyRotRest[i * 4 + 3]
		], { kappa: l } = St(ze(a, n.parentRot), ze(o, n.childRot), ze(s, n.parentRot), ze(c, n.childRot));
		n.anglePrev = Ct(nt(l, n.axis) + n.restAngle, n.anglePrev);
	}
	for (let a = 0; a < i; a++) {
		let i = [
			e.bodyPos[a * 3],
			e.bodyPos[a * 3 + 1],
			e.bodyPos[a * 3 + 2]
		], o = [
			e.bodyRot[a * 4],
			e.bodyRot[a * 4 + 1],
			e.bodyRot[a * 4 + 2],
			e.bodyRot[a * 4 + 3]
		];
		if (e.bodyKinematic[a]) {
			e.bodyInertiaPos[a * 3] = i[0], e.bodyInertiaPos[a * 3 + 1] = i[1], e.bodyInertiaPos[a * 3 + 2] = i[2], e.bodyInertiaRot[a * 4] = o[0], e.bodyInertiaRot[a * 4 + 1] = o[1], e.bodyInertiaRot[a * 4 + 2] = o[2], e.bodyInertiaRot[a * 4 + 3] = o[3];
			continue;
		}
		let s = [
			e.bodyLinVel[a * 3],
			e.bodyLinVel[a * 3 + 1],
			e.bodyLinVel[a * 3 + 2]
		], c = [
			e.bodyAngVel[a * 3],
			e.bodyAngVel[a * 3 + 1],
			e.bodyAngVel[a * 3 + 2]
		], l = [
			e.bodyExtForce[a * 3],
			e.bodyExtForce[a * 3 + 1],
			e.bodyExtForce[a * 3 + 2]
		], u = [
			e.bodyExtTorque[a * 3],
			e.bodyExtTorque[a * 3 + 1],
			e.bodyExtTorque[a * 3 + 2]
		], d = [
			e.bodyCom[a * 3],
			e.bodyCom[a * 3 + 1],
			e.bodyCom[a * 3 + 2]
		], f = Array.from(e.bodyInertia.subarray(a * 9, a * 9 + 9)), p = Array.from(e.bodyInvInertia.subarray(a * 9, a * 9 + 9)), m = e.bodyInvMass[a], h = _t(i, o, s, c, l, u, d, f, m, p, t, e.bodyAngDamping[a], n);
		e.bodyInertiaPos[a * 3] = h.pos[0], e.bodyInertiaPos[a * 3 + 1] = h.pos[1], e.bodyInertiaPos[a * 3 + 2] = h.pos[2], e.bodyInertiaRot[a * 4] = h.rot[0], e.bodyInertiaRot[a * 4 + 1] = h.rot[1], e.bodyInertiaRot[a * 4 + 2] = h.rot[2], e.bodyInertiaRot[a * 4 + 3] = h.rot[3];
		let g = h.pos, _ = h.rot;
		if (r === "adaptive") {
			let r = e.adaptiveScale[a], h = _t(i, o, s, c, l, u, d, f, m, p, [
				t[0] * r,
				t[1] * r,
				t[2] * r
			], e.bodyAngDamping[a], n);
			g = h.pos, _ = h.rot;
		} else if (r === "inertial") {
			let t = _t(i, o, s, c, [
				0,
				0,
				0
			], [
				0,
				0,
				0
			], d, f, m, p, [
				0,
				0,
				0
			], e.bodyAngDamping[a], n);
			g = t.pos, _ = t.rot;
		}
		e.bodyPos[a * 3] = g[0], e.bodyPos[a * 3 + 1] = g[1], e.bodyPos[a * 3 + 2] = g[2], e.bodyRot[a * 4] = _[0], e.bodyRot[a * 4 + 1] = _[1], e.bodyRot[a * 4 + 2] = _[2], e.bodyRot[a * 4 + 3] = _[3];
	}
}
function Pt(e, t, n, r) {
	let i = e.numBodies;
	for (let t = 0; t < i; t++) {
		if (e.bodyKinematic[t]) {
			e.bodyForces[t * 3] = 0, e.bodyForces[t * 3 + 1] = 0, e.bodyForces[t * 3 + 2] = 0, e.bodyTorques[t * 3] = 0, e.bodyTorques[t * 3 + 1] = 0, e.bodyTorques[t * 3 + 2] = 0;
			continue;
		}
		let r = Array.from(e.bodyInertia.subarray(t * 9, t * 9 + 9)), { force: i, torque: a } = yt([
			e.bodyPos[t * 3],
			e.bodyPos[t * 3 + 1],
			e.bodyPos[t * 3 + 2]
		], [
			e.bodyRot[t * 4],
			e.bodyRot[t * 4 + 1],
			e.bodyRot[t * 4 + 2],
			e.bodyRot[t * 4 + 3]
		], [
			e.bodyInertiaPos[t * 3],
			e.bodyInertiaPos[t * 3 + 1],
			e.bodyInertiaPos[t * 3 + 2]
		], [
			e.bodyInertiaRot[t * 4],
			e.bodyInertiaRot[t * 4 + 1],
			e.bodyInertiaRot[t * 4 + 2],
			e.bodyInertiaRot[t * 4 + 3]
		], e.bodyMass[t], e.bodyInvMass[t], r, [
			e.bodyCom[t * 3],
			e.bodyCom[t * 3 + 1],
			e.bodyCom[t * 3 + 2]
		], n);
		e.bodyForces[t * 3] = i[0], e.bodyForces[t * 3 + 1] = i[1], e.bodyForces[t * 3 + 2] = i[2], e.bodyTorques[t * 3] = a[0], e.bodyTorques[t * 3 + 1] = a[1], e.bodyTorques[t * 3 + 2] = a[2];
	}
	for (let t = 0; t < e.joints.length; t++) Dt(e.joints[t], e.bodyPos, e.bodyRot, e.bodyPosPrev, e.bodyRotPrev, e.bodyPosRest, e.bodyRotRest, e.bodyCom, n, e.bodyForces, e.bodyTorques);
	kt(e, t, n, r), e.rigidContactEnabled && e.activeContacts.length > 0 && X(e, e.activeContacts, t, n, r);
}
function Ft(e, t, n) {
	let r = e.numBodies;
	n && ((e.historyAtStepStart === "clear" || e.historyAtStepStart === "keep_scale") && (e.history.lastGradient.fill(0), e.history.lastUpdate.fill(0), e.history.older.fill(0)), (e.historyAtStepStart === "clear" || e.historyAtStepStart === "reset_scale") && e.history.logScale.set(e.history.initialLogScale), gt(e.history, e.scaleCarryRatio));
	for (let t = 0; t < r; t++) e.bodyKinematic[t] && (e.bodyForces[t * 3] = 0, e.bodyForces[t * 3 + 1] = 0, e.bodyForces[t * 3 + 2] = 0, e.bodyTorques[t * 3] = 0, e.bodyTorques[t * 3 + 1] = 0, e.bodyTorques[t * 3 + 2] = 0);
	lt(r, e.bodyRot, e.history);
	for (let t = 0; t < r; t++) {
		if (e.bodyKinematic[t]) {
			for (let n = 0; n < 6; n++) e.gradBodyFrame[t * 6 + n] = 0;
			continue;
		}
		let n = [
			e.history.rotation[t * 4],
			e.history.rotation[t * 4 + 1],
			e.history.rotation[t * 4 + 2],
			e.history.rotation[t * 4 + 3]
		], r = Ue(n, [
			e.bodyForces[t * 3],
			e.bodyForces[t * 3 + 1],
			e.bodyForces[t * 3 + 2]
		]), i = Ue(n, [
			e.bodyTorques[t * 3],
			e.bodyTorques[t * 3 + 1],
			e.bodyTorques[t * 3 + 2]
		]);
		e.gradBodyFrame[t * 6] = -r[0], e.gradBodyFrame[t * 6 + 1] = -r[1], e.gradBodyFrame[t * 6 + 2] = -r[2], e.gradBodyFrame[t * 6 + 3] = -i[0], e.gradBodyFrame[t * 6 + 4] = -i[1], e.gradBodyFrame[t * 6 + 5] = -i[2];
	}
	let { features: i } = ut(r, e.numObjects, e.bodyObject, e.bodyKinematic, e.gradBodyFrame, e.history.lastGradient, e.history.lastUpdate, e.history.older, e.history.historyWindow), { direction: a, newLogScale: o } = pt(t, e.graph, e.numGroups, e.bodyGroup, i, e.history.logScale), { keptDirection: s, proposedWorld: c } = mt(r, e.history.rotation, e.bodyKinematic, e.bodyGroup, a, o);
	for (let t = 0; t < r; t++) {
		if (e.bodyKinematic[t]) continue;
		let n = !0;
		for (let e = 0; e < 6; e++) if (!Number.isFinite(c[t * 6 + e])) {
			n = !1;
			break;
		}
		if (!n) continue;
		let r = vt([
			e.bodyPos[t * 3],
			e.bodyPos[t * 3 + 1],
			e.bodyPos[t * 3 + 2]
		], [
			e.bodyRot[t * 4],
			e.bodyRot[t * 4 + 1],
			e.bodyRot[t * 4 + 2],
			e.bodyRot[t * 4 + 3]
		], [
			e.bodyCom[t * 3],
			e.bodyCom[t * 3 + 1],
			e.bodyCom[t * 3 + 2]
		], [
			c[t * 6],
			c[t * 6 + 1],
			c[t * 6 + 2]
		], [
			c[t * 6 + 3],
			c[t * 6 + 4],
			c[t * 6 + 5]
		]);
		e.bodyPos[t * 3] = r.pos[0], e.bodyPos[t * 3 + 1] = r.pos[1], e.bodyPos[t * 3 + 2] = r.pos[2], e.bodyRot[t * 4] = r.rot[0], e.bodyRot[t * 4 + 1] = r.rot[1], e.bodyRot[t * 4 + 2] = r.rot[2], e.bodyRot[t * 4 + 3] = r.rot[3];
	}
	ht(r, e.numGroups, e.bodyGroup, e.gradBodyFrame, s, c, o, e.history);
}
function It(e, t, n) {
	let r = e.numBodies, i = nt(t, t), a = 1 / n;
	for (let o = 0; o < r; o++) {
		let r = [
			e.bodyPos[o * 3],
			e.bodyPos[o * 3 + 1],
			e.bodyPos[o * 3 + 2]
		], s = [
			e.bodyRot[o * 4],
			e.bodyRot[o * 4 + 1],
			e.bodyRot[o * 4 + 2],
			e.bodyRot[o * 4 + 3]
		], c = [
			e.bodyPosPrev[o * 3],
			e.bodyPosPrev[o * 3 + 1],
			e.bodyPosPrev[o * 3 + 2]
		], l = [
			e.bodyRotPrev[o * 4],
			e.bodyRotPrev[o * 4 + 1],
			e.bodyRotPrev[o * 4 + 2],
			e.bodyRotPrev[o * 4 + 3]
		], u = [
			e.bodyCom[o * 3],
			e.bodyCom[o * 3 + 1],
			e.bodyCom[o * 3 + 2]
		], d = at(rt(ot(r, s, u), ot(c, l, u)), a);
		if (!e.bodyKinematic[o] && i > 0) {
			let n = (d[0] - e.bodyLinVel[o * 3]) * a, r = (d[1] - e.bodyLinVel[o * 3 + 1]) * a, s = (d[2] - e.bodyLinVel[o * 3 + 2]) * a, c = (n * t[0] + r * t[1] + s * t[2]) / i;
			e.adaptiveScale[o] = Math.max(0, Math.min(1, c));
		} else e.bodyKinematic[o] && (e.adaptiveScale[o] = 0);
		let f = Je(s, l, n);
		e.bodyLinVel[o * 3] = d[0], e.bodyLinVel[o * 3 + 1] = d[1], e.bodyLinVel[o * 3 + 2] = d[2], e.bodyAngVel[o * 3] = f[0], e.bodyAngVel[o * 3 + 1] = f[1], e.bodyAngVel[o * 3 + 2] = f[2], e.bodyPosPrev[o * 3] = r[0], e.bodyPosPrev[o * 3 + 1] = r[1], e.bodyPosPrev[o * 3 + 2] = r[2], e.bodyRotPrev[o * 4] = s[0], e.bodyRotPrev[o * 4 + 1] = s[1], e.bodyRotPrev[o * 4 + 2] = s[2], e.bodyRotPrev[o * 4 + 3] = s[3];
	}
}
export { d as C, l as S, i as T, r as _, Ue as a, c as b, ke as c, v as d, m as f, _ as g, h, $e as i, oe as l, x as m, et as n, Ye as o, g as p, Qe as r, Te as s, ct as t, ae as u, n as v, o as w, a as x, s as y };

//# sourceMappingURL=rigidRef-Dh21N4mB.js.map