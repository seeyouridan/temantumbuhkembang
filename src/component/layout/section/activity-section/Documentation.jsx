import { Link } from "react-router-dom";

import docImg1 from "@/assets/images/documentation/kutu-kertas/doc14.jpeg";
import docImg2 from "@/assets/images/documentation/kutu-kertas/doc11.jpeg";
import docImg3 from "@/assets/images/documentation/kutu-kertas/doc21.jpeg";

function Documentation() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
					<div className="max-w-100">
						<div className="text-left flex flex-col gap-4">
							<span className="text-[#121212]/60">03 - DOKUMENTASI</span>
							<h1 className="heading-kk text-[#2c56a8]">
								Setiap Pertemuan Memiliki Cerita
							</h1>
							<p className="text-[#121212] text-[20px] text-justify">
								Lihat berbagai momen dan cerita dari kegiatan Kutu Kertas.
							</p>
						</div>

						<div className="mt-8">
							<Link
								to="/galeri-foto"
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
