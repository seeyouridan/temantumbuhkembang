import { Link } from "react-router-dom";

// category: "semua" (default) | "teman-tumbuh-kembang" | "ruang-tenang" | "kutu-kertas"
export default function GalleryLinkButton({
	category = "semua",
	children = "Lihat galeri",
}) {
	const to =
		category === "semua" ? "/galeri-foto" : `/galeri-foto?kategori=${category}`;

	return (
		<Link to={to} className="btn rounded-full px-8 text-white">
			{children}
		</Link>
	);
}
