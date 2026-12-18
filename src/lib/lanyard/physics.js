import {
	ANCHOR_Y,
	BEND,
	CARD_D,
	CARD_INV_MASS,
	DAMPING,
	GRAVITY,
	ITERATIONS,
	MAX_STRETCH,
	ROPE_LEN,
	SEGMENTS,
	SEG_LEN,
	STEP,
	STRETCH_C,
	STRETCH_K,
} from "./config";

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/** State awal simulasi. */
export function createSimState() {
	return {
		pts: [],
		dragging: false,
		target: { x: 0, y: 0 },
		grab: { x: 0, y: 0 },
		bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0 },
		stretch: 1,
		stretchVel: 0,
		running: false,
		calm: 0,
		acc: 0,
		last: 0,
		raf: 0,
	};
}

/** Titik-titik tali (0..SEGMENTS) + 1 titik pusat kartu di paling akhir. */
export function createPoints(width, angle) {
	const ax = width / 2;
	const pts = [];
	for (let i = 0; i <= SEGMENTS; i++) {
		const x = ax + Math.sin(angle) * SEG_LEN * i;
		const y = ANCHOR_Y + Math.cos(angle) * SEG_LEN * i;
		pts.push({ x, y, px: x, py: y });
	}
	const e = pts[SEGMENTS];
	const cx = e.x + Math.sin(angle) * CARD_D;
	const cy = e.y + Math.cos(angle) * CARD_D;
	pts.push({ x: cx, y: cy, px: cx, py: cy });
	return pts;
}

function solve(a, b, rest, k, wa, wb, onlyShrink) {
	const w = wa + wb;
	if (w === 0) return;
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const d = Math.hypot(dx, dy) || 1e-6;
	if (onlyShrink && d >= rest) return;
	const diff = ((d - rest) / d) * (k / w);
	a.x += dx * diff * wa;
	a.y += dy * diff * wa;
	b.x -= dx * diff * wb;
	b.y -= dy * diff * wb;
}

/** Satu langkah simulasi (STEP detik). */
export function simulate(s) {
	const pts = s.pts;
	const last = pts.length - 1;
	const dt2 = STEP * STEP;

	// 1) Target tarikan (dibatasi area section/layar) dan molor tali
	let tx = 0;
	let ty = 0;
	if (s.dragging) {
		const b = s.bounds;
		tx = clamp(s.target.x - s.grab.x, b.minX, b.maxX);
		ty = clamp(s.target.y - s.grab.y, b.minY, b.maxY);
		const reach = Math.hypot(tx - pts[0].x, ty - pts[0].y);
		const need = clamp((reach - CARD_D + 6) / ROPE_LEN, 1, MAX_STRETCH);
		s.stretch += (need - s.stretch) * 0.25;
		s.stretchVel = 0;
	} else {
		const a = -STRETCH_K * (s.stretch - 1) - STRETCH_C * s.stretchVel;
		s.stretchVel += a * STEP;
		s.stretch += s.stretchVel * STEP;
		if (s.stretch < 1) {
			s.stretch = 1;
			s.stretchVel = 0;
		}
	}
	const seg = SEG_LEN * s.stretch;

	// 2) Integrasi verlet
	for (let i = 1; i <= last; i++) {
		if (s.dragging && i === last) continue;
		const p = pts[i];
		const vx = (p.x - p.px) * DAMPING;
		const vy = (p.y - p.py) * DAMPING;
		p.px = p.x;
		p.py = p.y;
		p.x += vx;
		p.y += vy + GRAVITY * dt2;
	}

	// 3) Kartu mengikuti pointer
	if (s.dragging) {
		const c = pts[last];
		c.px = c.x;
		c.py = c.y;
		c.x += (tx - c.x) * 0.5;
		c.y += (ty - c.y) * 0.5;
	}

	const w = (i) =>
		i === 0 ? 0 : i === last ? (s.dragging ? 0 : CARD_INV_MASS) : 1;

	// 4) Constraint panjang ruas
	for (let k = 0; k < ITERATIONS; k++) {
		for (let i = 0; i < last; i++) {
			const rest = i === last - 1 ? CARD_D : seg;
			solve(pts[i], pts[i + 1], rest, 1, w(i), w(i + 1), false);
		}
		for (let i = 0; i < last - 2; i++) {
			solve(pts[i], pts[i + 2], seg * 2, BEND, w(i), w(i + 2), true);
		}
	}
}

/** if state, jika animasi diam (loop stop)? */
export function isSettled(s) {
	if (s.dragging) return false;
	let moving = 0;
	for (const p of s.pts) {
		moving = Math.max(moving, Math.abs(p.x - p.px) + Math.abs(p.y - p.py));
	}
	return (
		moving < 0.01 &&
		Math.abs(s.stretch - 1) < 0.001 &&
		Math.abs(s.stretchVel) < 0.01
	);
}

/** Atribut `d` untuk <path> tali. */
export function buildStrapPath(pts) {
	let d = `M${pts[0].x} ${pts[0].y}`;
	for (let i = 1; i < SEGMENTS; i++) {
		const mx = (pts[i].x + pts[i + 1].x) / 2;
		const my = (pts[i].y + pts[i + 1].y) / 2;
		d += ` Q${pts[i].x} ${pts[i].y} ${mx} ${my}`;
	}
	d += ` L${pts[SEGMENTS].x} ${pts[SEGMENTS].y}`;
	return d;
}

/** Nilai CSS transform untuk kartu. */
export function buildCardTransform(pts) {
	const e = pts[SEGMENTS];
	const c = pts[SEGMENTS + 1];
	const angle = Math.atan2(e.x - c.x, -(e.y - c.y));
	return `translate(${c.x}px, ${c.y}px) rotate(${angle}rad)`;
}

/** Batas gerak kartu: seluas section (tinggi svh) dan selebar layar. */
export function computeBounds(rect, viewportWidth, cardW, cardH) {
	const minY = cardH / 2 + 10;
	return {
		minX: cardW / 2 - rect.left,
		maxX: viewportWidth - rect.left - cardW / 2,
		minY,
		maxY: Math.max(rect.height - cardH / 2, minY),
	};
}