import { Link } from "react-router-dom";

import logo from "@/assets/images/logo/logo-kutukertas.jpg";
import img from "@/assets/images/documentation/kutu-kertas/doc6.jpeg";

function OurActivity() {
	return (
		<div className="pt-10 pb-10 md:pb-20 lg:pt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
			<div className="min-w-0 flex flex-col gap-2 md:gap-4 text-center lg:text-left">
				<span className="text-[#ededed]/60 text-[12px] md:text-[14px] lg:text-[16px]">
					APA YANG KAMI LAKUKAN
				</span>
				<h1 className="heading-kk text-[#ededed] text-[20px] md:text-[24px] lg:text-[32px]">
					Ruang Untuk Membaca Dan Berbagi
				</h1>
				<p className="text-[14px] md:text-[16px] lg:text-[20px] text-[#ededed]">
					Dari buku hingga diskusi, kami menghadirkan berbagai aktivitas untuk
					tumbuh bersama.
				</p>

				<div className="card w-full rounded-3xl bg-[#ededed] shadow-sm">
					<div className="card-body p-5 sm:p-6 flex flex-col sm:flex-row items-center lg:gap-8 md:gap-6 gap-4">
						<div className="size-20 sm:size-25 shrink-0">
							<img
								src={logo}
								alt="Logo Jari Jemari"
								className="size-full rounded-full border border-[#2c56a8] object-cover"
							/>
						</div>

						<div className="w-full min-w-0 text-center sm:text-left">
							<h2 className="card-title justify-center sm:justify-start heading-kk text-[#2c56a8]">
								Jari Jemari
							</h2>
							<h3 className="text-base md:text-[20px] text-[#121212]">
								Silent Reading Session
							</h3>
							<p className="text-[12px] md:text-[14px] pb-2 text-[#121212]">
								Membaca buku bersama dalam satu tempat dengan metode membaca
								senyap
							</p>

							<Link
								to="/kutukertas/detail-kegiatan/silent-reading"
								className="text-[#121212]/60 block sm:text-right"
							>
								Lihat Kegiatan <i className="fa-solid fa-arrow-right"></i>
							</Link>
						</div>
					</div>
				</div>
			</div>

			<div className="lg:flex hidden items-center justify-center lg:px-6">
				<figure className="w-full max-w-92.75 aspect-square border-2 border-[#ededed] overflow-hidden">
					<img
						src={img}
						alt="Dokumentasi"
						className="size-full object-cover object-[30%_100%]"
					/>
				</figure>
			</div>
		</div>
	);
}

export default OurActivity;
