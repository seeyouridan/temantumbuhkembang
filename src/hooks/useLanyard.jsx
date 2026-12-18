import { useCallback, useEffect, useRef } from "react";
import { CARD_H, CARD_W, STEP } from "@/lib/lanyard/config";
import {
	buildCardTransform,
	buildStrapPath,
	computeBounds,
	createPoints,
	createSimState,
	isSettled,
	simulate,
} from "@/lib/lanyard/physics";

/**
 * Hook yang menjalankan simulasi lanyard.
 *
 * Pakai:
 *   const { rootRef, pathRef, cardRef, cardHandlers } = useLanyard();
 *
 * - rootRef  -> elemen pembungkus (dipakai untuk ukuran & posisi)
 * - pathRef  -> <path> SVG untuk tali
 * - cardRef  -> elemen kartu
 * - cardHandlers -> di-spread ke elemen kartu (pointer events)
 */

export function useLanyard() {
	const rootRef = useRef(null);
	const pathRef = useRef(null);
	const cardRef = useRef(null);
	const sim = useRef(createSimState());

	// `start` dibuat di dalam effect, handler memanggilnya lewat ref ini
	const engine = useRef({ start: () => {} });

	useEffect(() => {
		const s = sim.current;
		const root = rootRef.current;
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		const render = () => {
			if (!s.pts.length || !pathRef.current || !cardRef.current) return;
			pathRef.current.setAttribute("d", buildStrapPath(s.pts));
			cardRef.current.style.transform = buildCardTransform(s.pts);
		};

		const loop = (now) => {
			s.acc += Math.min((now - s.last) / 1000, 1 / 20);
			s.last = now;

			let n = 0;
			while (s.acc >= STEP && n < 6) {
				simulate(s);
				s.acc -= STEP;
				n++;
			}
			render();

			s.calm = isSettled(s) ? s.calm + 1 : 0;
			if (s.calm > 20) {
				s.running = false;
				return;
			}
			s.raf = requestAnimationFrame(loop);
		};

		const start = () => {
			s.calm = 0;
			if (s.running) return;
			s.running = true;
			s.last = performance.now();
			s.raf = requestAnimationFrame(loop);
		};
		engine.current.start = start;

		s.pts = createPoints(root.clientWidth, reduce ? 0 : 0.25);
		render();
		if (!reduce) start();

		const ro = new ResizeObserver(() => {
			if (!s.pts.length) return;
			s.pts[0].x = s.pts[0].px = root.clientWidth / 2;
			if (!reduce) start();
			else render();
		});
		ro.observe(root);

		return () => {
			cancelAnimationFrame(s.raf);
			s.running = false;
			ro.disconnect();
		};
	}, []);

	const toLocal = (e) => {
		const r = rootRef.current.getBoundingClientRect();
		return { x: e.clientX - r.left, y: e.clientY - r.top };
	};

	const updateBounds = () => {
		sim.current.bounds = computeBounds(
			rootRef.current.getBoundingClientRect(),
			document.documentElement.clientWidth,
			CARD_W,
			CARD_H,
		);
	};

	const onPointerDown = useCallback((e) => {
		const s = sim.current;
		e.currentTarget.setPointerCapture(e.pointerId);
		updateBounds();
		const p = toLocal(e);
		const c = s.pts[s.pts.length - 1];
		s.grab = { x: p.x - c.x, y: p.y - c.y };
		s.target = p;
		s.dragging = true;
		engine.current.start();
	}, []);

	const onPointerMove = useCallback((e) => {
		const s = sim.current;
		if (!s.dragging) return;
		updateBounds();
		s.target = toLocal(e);
	}, []);

	const onPointerUp = useCallback((e) => {
		sim.current.dragging = false;
		if (e.currentTarget.hasPointerCapture(e.pointerId)) {
			e.currentTarget.releasePointerCapture(e.pointerId);
		}
		engine.current.start();
	}, []);

	return {
		rootRef,
		pathRef,
		cardRef,
		cardHandlers: {
			onPointerDown,
			onPointerMove,
			onPointerUp,
			onPointerCancel: onPointerUp,
		},
	};
}
