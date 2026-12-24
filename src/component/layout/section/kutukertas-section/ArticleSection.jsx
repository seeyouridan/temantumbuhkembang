import { Link } from "react-router-dom";

import CardArticle from "@/component/ui/card/CardArticle";

function ArticleSection() {
	return (
		<>
			<div className="py-10 lg:py-20 grid grid-cols-1 md:grid-cols-2 gap-10">
				<div className="min-w-0 flex flex-col justify-center gap-8">
					<div className="flex flex-col md:gap-4 gap-2">
						<span className="text-[#121212]/60 text-[12px] md:text-[14px] lg:text-[16px]">
							JURNAL MEMBACA
						</span>
						<h1 className="heading-kk text-[#2c56a8] text-[20px] md:text-[24px] lg:text-[32px]">
							Satu Halaman Banyak Cerita
						</h1>
						<p className="text-[#121212] text-[14px] md:text-[16px] lg:text-[20px]">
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

				<div className="hidden md:flex gap-8 items-center md:justify-end lg:justify-start max-lg:[&>*:nth-child(n+2)]:hidden">
					<CardArticle />
				</div>
			</div>
		</>
	);
}

export default ArticleSection;
