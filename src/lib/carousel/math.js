// Murni JavaScript: tanpa React, tanpa DOM.
import { CENTER_SCALE, SIDE_ANGLE, SIDE_SCALE } from "./config";

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export const mod = (n, m) => ((n % m) + m) % m;

/** Posisi slide i relatif ke tengah: 0 = tengah, negatif = kiri, positif = kanan. */
export const offsetOf = (i, pos, total) =>
	mod(i - pos + total / 2, total) - total / 2;

/** Style satu slide untuk offset `o` (hasil offsetOf) dan jarak antar slide `spacing`. */
export function getSlideStyle(o, spacing) {
	const a = Math.abs(o);
	const rotate = -SIDE_ANGLE * clamp(o, -1, 1);
	const scale = CENTER_SCALE + (SIDE_SCALE - CENTER_SCALE) * Math.min(a, 1);
	return {
		transform: `translateX(${o * spacing}px) rotateY(${rotate}deg) scale(${scale})`,
		opacity: String(clamp(2 - a, 0, 1)),
		zIndex: String(100 - Math.round(a * 10)),
		pointerEvents: a < 1.4 ? "auto" : "none",
	};
}

/** Ulangi daftar sampai minimal `min` item. */
export function fillTo(list, min) {
	if (!list.length) return [];
	const out = [...list];
	while (out.length < min) out.push(...list);
	return out;
}
