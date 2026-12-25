import Rectangle from "@/component/svg/rectangle.svg";
import PhotoGrid from "@/component/ui/PhotoGrid";
import GalleryLinkButton from "@/component/ui/GalleryLinkButton";

import { documentation } from "@/data/data";

function GalleryRuangTenang() {
	return (
		<>
			<div className="md:py-20 py-10 flex flex-col md:gap-8 gap-0">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						MONEN - MOMEN BERSAMA
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Setiap Momen, Sebuah Perjalanan Bertumbuh
					</h1>
					<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px]">
						Potongan momen dari proses belajar, Merekam langkah dan kebersamaan
						dalam menghadirkan edukasi, pendampingan, serta ruang belajar yang
						bermakna bagi masyarakat., dan bertumbuh bersama
					</p>
				</div>

				<div className="text-center">
					<PhotoGrid
						photos={documentation.map((photo) => ({
							file: photo.src,
							alt: "Dokumentasi kegiatan",
							mask: Rectangle,
						}))}
						fade
						className="mx-auto md:mt-4 lg:mt-12 mt-12 max-w-214"
					/>

					<div className="lg:pt-20 pt-10">
						<GalleryLinkButton category="ruang-tenang">
							Lihat Semua Kegiatan
						</GalleryLinkButton>
					</div>
				</div>
			</div>
		</>
	);
}

export default GalleryRuangTenang;
