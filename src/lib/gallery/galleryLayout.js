// Lebar tiap gambar, berulang setiap 7 gambar
const DESKTOP = [2, 1, 1, 1, 1, 1, 2]; // 3 kolom: 2-1, 1-1-1, 1-2
const MOBILE = [2, 1, 1, 2, 1, 1, 2]; // 2 kolom

export const IMAGES_PER_SECTION = 7; // 1 section = 3 baris di desktop

function buildSpans(total, pattern, columns) {
	const spans = [];
	let filled = 0;

	for (let i = 0; i < total; i++) {
		const span = pattern[i % pattern.length];
		spans.push(span);
		filled = (filled + span) % columns;
	}

	// Jika baris terakhir belum penuh, lebarkan gambar terakhir agar tidak bolong
	if (filled > 0) spans[total - 1] += columns - filled;

	return spans;
}

// Class ditulis utuh supaya terbaca oleh Tailwind
const MOBILE_CLASS = { 1: "col-span-1", 2: "col-span-2" };
const DESKTOP_CLASS = {
	1: "sm:col-span-1",
	2: "sm:col-span-2",
	3: "sm:col-span-3",
};

export function getSpanClasses(total) {
	const mobile = buildSpans(total, MOBILE, 2);
	const desktop = buildSpans(total, DESKTOP, 3);
	return mobile.map(
		(m, i) => `${MOBILE_CLASS[m]} ${DESKTOP_CLASS[desktop[i]]}`,
	);
}
