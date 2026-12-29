import { Link } from "react-router-dom";

import docImg1 from "@/assets/images/documentation/kutu-kertas/doc14.jpeg";
import docImg2 from "@/assets/images/documentation/kutu-kertas/doc11.jpeg";
import docImg3 from "@/assets/images/documentation/kutu-kertas/doc21.jpeg";

function Documentation() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
					<div className="md:max-w-full max-w-100 lg:m-0 m-auto lg:text-left text-center">
						<div className="flex flex-col gap-4 lg:text-left text-center">
							<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
								03 - DOKUMENTASI
							</span>
							<h1 className="heading-kk text-[#2c56a8] lg:text-[32px] md:text-[24px] text-[20px]">
								Setiap Pertemuan Memiliki Cerita
							</h1>
							<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px] lg:text-justify text-center">
								Lihat berbagai momen dan cerita dari kegiatan Kutu Kertas.
							</p>
						</div>

						<div className="mt-8">
							<Link
								to="/galeri-foto?kategori=kutu-kertas"
								className="rounded-full bg-[#2c56a8] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#244a91]"
							>
								Lihat Dokumentasi{" "}
								<i className="fa-solid fa-arrow-right px-2"></i>
							</Link>
						</div>
					</div>

					<div className="hidden lg:grid grid-cols-[1.3fr_1fr] grid-rows-2 gap-4 h-60 w-full max-w-120">
						<img
							src={docImg1}
							alt="grow"
							className="row-span-2 h-full w-full rounded-3xl object-cover"
						/>
						<img
							src={docImg2}
							alt="grow"
							className="h-full w-full rounded-3xl object-cover object-[25%_65%]"
						/>
						<img
							src={docImg3}
							alt="grow"
							className="h-full w-full rounded-3xl object-cover object-[5%_45%]"
						/>
					</div>
				</div>
			</div>
		</>
	);
}

export default Documentation;
