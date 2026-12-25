import { fotoKegiatan } from "@/data/data";

import PhotoCarousel from "@/component/ui/PhotoCarousel";
import GalleryLinkButton from "@/component/ui/GalleryLinkButton";

function GallerySection() {
	return (
		<div className="py-20 flex flex-col items-center gap-10">
			<div className="flex flex-col items-center md:gap-4 gap-2 text-center">
				<span className="text-[#121212]/60 text-[12px] md:text-[14px] lg:text-[16px]">
					MOMEN-MOMEN KECIL, CERITA YANG BESAR
				</span>
				<h2 className="heading-kk text-[#2c56a8] text-[20px] md:text-[24px] lg:text-[32px]">
					Potongan Cerita Dalam Kebersamaan
				</h2>
			</div>

			<PhotoCarousel images={fotoKegiatan} speed={0.35} />

			<GalleryLinkButton category="kutu-kertas">
				Lihat Semua Kegiatan
			</GalleryLinkButton>
		</div>
	);
}

export default GallerySection;
