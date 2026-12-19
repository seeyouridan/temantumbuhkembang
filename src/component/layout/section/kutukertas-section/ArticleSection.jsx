import { Link } from "react-router-dom";

import CardArticle from "@/component/ui/card/CardArticle";

function ArticleSection() {
	return (
		<>
			<div className="py-20 grid grid-cols-2 gap-10">
				<div className="flex flex-col justify-center gap-8">
					<div className="flex flex-col gap-4">
						<span className="text-[#121212]/60">JURNAL MEMBACA</span>
						<h1 className="heading-kk text-[#2c56a8]">
							Satu Halaman Banyak Cerita
						</h1>
						<p className="text-[#121212] text-[20px]">
							Temukan rekomendasi buku, catatan membaca, dan cerita menarik
							lainnya disini.
						</p>
					</div>

					<div className="w-auto">
						<Link
							to="/kutukertas/artikel"
							className="rounded-full bg-[#2c56a8] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#244a91]"
						>
							Jelajahi Semua Artikel <i className="fa-solid fa-arrow-right"></i>
						</Link>
					</div>
				</div>

				<div className="flex gap-8 items-center">
					<CardArticle />
				</div>
			</div>
		</>
	);
}

export default ArticleSection;
