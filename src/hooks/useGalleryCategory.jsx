import { useSearchParams } from "react-router-dom";

import { CATEGORIES } from "@/lib/gallery/galleryImages";

// Kategori aktif disimpan di URL: /galeri?kategori=ruang-tenang
export function useGalleryCategory() {
	const [searchParams, setSearchParams] = useSearchParams();
	const param = searchParams.get("kategori");
	const activeCategory = CATEGORIES.some((c) => c.id === param)
		? param
		: "semua";

	const setCategory = (id) => {
		setSearchParams(id === "semua" ? {} : { kategori: id }, {
			replace: true,
			preventScrollReset: true,
		});
	};

	return { activeCategory, setCategory };
}
