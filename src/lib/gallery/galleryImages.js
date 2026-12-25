// Membaca semua gambar di folder documentation beserta subfoldernya (fitur Vite)
const modules = import.meta.glob(
	"/src/assets/images/documentation/**/*.{jpeg,jpg,png}",
	{ eager: true, import: "default" },
);

// "label" dipakai untuk tombol dan teks alt, "folder" = nama subfolder ("" = folder utama)
export const CATEGORIES = [
	{ id: "semua", label: "Semua" },
	{ id: "ruang-tenang", label: "Ruang Tenang", folder: "ruang-tenang" },
	{ id: "kutu-kertas", label: "Kutu Kertas", folder: "kutu-kertas" },
];

export const IMAGES = Object.entries(modules)
	// urutan natural: doc1, doc2, ... doc10
	.sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
	.map(([path, src]) => {
		const relative = path.split("/documentation/")[1];
		const folder = relative.includes("/") ? relative.split("/")[0] : "";
		const label =
			CATEGORIES.find((c) => c.folder === folder)?.label ?? "Komunitas";
		return { id: path, src, folder, alt: `Dokumentasi kegiatan ${label}` };
	});
