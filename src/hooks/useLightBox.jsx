import { useState } from "react";

export function useLightbox(total) {
	const [index, setIndex] = useState(null); // null = tertutup

	return {
		index,
		open: setIndex,
		close: () => setIndex(null),
		next: () => setIndex((i) => (i + 1) % total),
		prev: () => setIndex((i) => (i - 1 + total) % total),
	};
}
