import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	BASE_HEIGHT,
	BASE_SPACING,
	BASE_SIZE,
	DESIGN_WIDTH,
	MIN_SLIDES,
	PERSPECTIVE,
} from "@/lib/carousel/config";
import {
	clamp,
	fillTo,
	getSlideStyle,
	mod,
	offsetOf,
} from "@/lib/carousel/math";

/**
 * Logika carousel gulir kontinu.
 *
 * const c = useCarousel({ images, speed });
 * - c.wrapRef            -> pasang di elemen pembungkus terluar
 * - c.setItemRef(i)      -> ref untuk tiap slide
 * - c.slides             -> daftar gambar (sudah diulang jika kurang)
 * - c.size / c.height / c.perspective -> ukuran responsif (px)
 * - c.goTo(i)            -> geser slide i ke tengah
 * - c.hoverHandlers      -> spread ke pembungkus (berhenti halus saat hover)
 */

export function useCarousel({ images = [], speed = 0.35 }) {
	const wrapRef = useRef(null);
	const itemRefs = useRef([]);
	const posRef = useRef(0); // posisi gulir kontinu (satuan: slide)
	const velRef = useRef(0); // kecepatan saat ini (agar start/stop halus)
	const hoverRef = useRef(false);
	const gotoRef = useRef(null); // target posisi saat gambar diklik
	const [unit, setUnit] = useState(1); // skala responsif

	const slides = useMemo(
		() => fillTo(images.length ? images : DEMO_IMAGES, MIN_SLIDES),
		[images],
	);
	const total = slides.length;

	// Kecilkan seluruh carousel di layar sempit
	useEffect(() => {
		const el = wrapRef.current;
		if (!el) return;
		const ro = new ResizeObserver(([entry]) => {
			setUnit(clamp(entry.contentRect.width / DESIGN_WIDTH, 0.45, 1));
		});
		ro.observe(el);
		return () => ro.disconnect();
	}, [total]);

	// Tulis style tiap slide langsung ke DOM (tanpa render ulang React)
	const apply = useCallback(() => {
		const spacing = BASE_SPACING * unit;
		for (let i = 0; i < total; i++) {
			const el = itemRefs.current[i];
			if (!el) continue;
			Object.assign(
				el.style,
				getSlideStyle(offsetOf(i, posRef.current, total), spacing),
			);
		}
	}, [total, unit]);

	// Posisi awal sebelum browser menggambar (tanpa kedip)
	useLayoutEffect(() => {
		apply();
	}, [apply]);

	// Gulir terus-menerus: kanan ke kiri, tanpa jeda dan tanpa ujung
	useEffect(() => {
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		let raf = 0;
		let last = performance.now();

		const tick = (now) => {
			const dt = Math.min((now - last) / 1000, 0.05);
			last = now;

			if (gotoRef.current !== null) {
				const d = gotoRef.current - posRef.current;
				if (Math.abs(d) < 0.002) {
					posRef.current = mod(gotoRef.current, total);
					gotoRef.current = null;
				} else {
					posRef.current += d * Math.min(1, dt * 6);
				}
			} else {
				const target = hoverRef.current || reduce ? 0 : speed;
				velRef.current += (target - velRef.current) * Math.min(1, dt * 4);
				posRef.current = mod(posRef.current + velRef.current * dt, total);
			}

			apply();
			raf = requestAnimationFrame(tick);
		};

		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [total, speed, apply]);

	const goTo = (i) => {
		const o = offsetOf(i, posRef.current, total);
		if (Math.abs(o) < 0.05) return;
		gotoRef.current = posRef.current + o;
	};

	const setItemRef = (i) => (el) => {
		itemRefs.current[i] = el;
	};

	return {
		wrapRef,
		setItemRef,
		slides,
		goTo,
		size: BASE_SIZE * unit,
		height: BASE_HEIGHT * unit,
		perspective: PERSPECTIVE * unit,
		hoverHandlers: {
			onMouseEnter: () => (hoverRef.current = true),
			onMouseLeave: () => (hoverRef.current = false),
		},
	};
}
