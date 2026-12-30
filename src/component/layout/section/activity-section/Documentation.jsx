import { Link } from "react-router";

import docImg1 from "@/assets/images/documentation/kutu-kertas/doc14.jpeg";
import docImg2 from "@/assets/images/documentation/kutu-kertas/doc11.jpeg";
import docImg3 from "@/assets/images/documentation/kutu-kertas/doc21.jpeg";

function Documentation() {
	return (
		<div className="py-20">
			<div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-20">
				{/* Teks */}
				<div className="flex flex-col gap-4 text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
					<span className="text-[12px] text-[#121212]/60 md:text-[14px] lg:text-[16px]">
						03 - DOKUMENTASI
					</span>
					<h1 className="heading-kk text-[20px] text-[#2c56a8] md:text-[24px] lg:text-[32px]">
						Setiap Pertemuan Memiliki Cerita
					</h1>
					<p className="text-[16px] text-[#121212] md:text-[18px] lg:text-justify lg:text-[20px]">
						Lihat berbagai momen dan cerita dari kegiatan Kutu Kertas.
					</p>
				</div>

				{/* Gambar */}
				<div className="mx-auto grid h-60 w-full max-w-120 grid-cols-[1.3fr_1fr] grid-rows-2 gap-4 md:h-80 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-60 lg:self-center">
					<img
						src={docImg1}
						alt="Dokumentasi kegiatan Kutu Kertas"
						className="row-span-2 h-full min-h-0 w-full rounded-3xl object-cover"
					/>
					<img
						src={docImg2}
						alt="Dokumentasi kegiatan Kutu Kertas"
						className="h-full min-h-0 w-full rounded-3xl object-cover object-[25%_65%]"
					/>
					<img
						src={docImg3}
						alt="Dokumentasi kegiatan Kutu Kertas"
						className="h-full min-h-0 w-full rounded-3xl object-cover object-[5%_45%]"
					/>
				</div>

				{/* Tombol */}
				<div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
					<Link
						to="/galeri-foto?kategori=kutu-kertas"
						className="inline-block rounded-full bg-[#2c56a8] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#244a91]"
					>
						Lihat Dokumentasi <i className="fa-solid fa-arrow-right px-2"></i>
					</Link>
				</div>
			</div>
		</div>
	);
}

export default Documentation;
