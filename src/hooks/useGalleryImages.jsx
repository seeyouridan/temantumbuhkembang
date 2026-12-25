import { useMemo, useState } from "react";

import { CATEGORIES, IMAGES } from "@/lib/gallery/galleryImages";
import { IMAGES_PER_SECTION } from "@/lib/gallery/galleryLayout";

// Algoritma Fisher-Yates
function shuffle(items) {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

export function useGalleryImages(category) {
	// Diacak sekali saat halaman dibuka, jadi tidak berubah saat klik "Selengkapnya"
	const [shuffled] = useState(() => shuffle(IMAGES));
	const [page, setPage] = useState({ category, count: 1 });

	const images = useMemo(() => {
		if (category === "semua") return shuffled;
		const { folder } = CATEGORIES.find((c) => c.id === category);
		return IMAGES.filter((image) => image.folder === folder);
	}, [category, shuffled]);

	// Ganti kategori = kembali ke 1 section
	const sectionCount = page.category === category ? page.count : 1;
	const visibleImages = images.slice(0, sectionCount * IMAGES_PER_SECTION);

	return {
		visibleImages,
		hasMore: visibleImages.length < images.length,
		loadMore: () => setPage({ category, count: sectionCount + 1 }),
	};
}
