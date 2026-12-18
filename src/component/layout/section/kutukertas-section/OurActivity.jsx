import { Link } from "react-router-dom";

import logo from "@/assets/images/logo/logo-kutukertas.jpg";
import img from "@/assets/images/documentation/kutu-kertas/doc6.jpeg";

function OurActivity() {
	return (
		<>
			<div className="py-20 grid grid-cols-2 gap-12">
				<div className="flex flex-col gap-4">
					<span className="text-[#ededed]/60">APA YANG KAMI LAKUKAN</span>
					<h1 className="heading-kk text-[#ededed]">
						Ruang Untuk Membaca Dan Berbagi
					</h1>
					<p className="text-[20px] text-[#ededed]">
						Dari buku hingga diskusi, kami menghadirkan berbagai aktivitas untuk
						tumbuh bersama.
					</p>

					<div className="card h-auto w-full rounded-3xl bg-[#ededed] shadow-sm">
						<div className="card-body flex flex-row items-center">
							<div className="size-25 shrink-0 mx-4">
								<img
									src={logo}
									alt="Logo"
									className="size-full rounded-full border border-[#2c56a8] object-cover"
								/>
							</div>

							<div className="w-full">
								<h2 className="card-title heading-kk text-[#2c56a8]">
									Jari Jemari
								</h2>
								<h3 className="text-[20px]">Silent Reading Session</h3>
								<p className="text-[14px] pb-2">
									Membaca buku bersama dalam satu tempat dengan metode membaca
									senyap
								</p>

								<Link
									to="/kutukertas/detail-kegiatan/silent-reading"
									className="text-[#121212]/60 block text-right"
								>
									Lihat Kegiatan <i className="fa-solid fa-arrow-right"></i>
								</Link>
							</div>
						</div>
					</div>
				</div>

				<div className="flex flex-col gap-4 items-center justify-center px-12">
					<figure className="border-2 border-[#ededed] w-92.75 h-92.75 overflow-hidden">
                        <img src={img} alt="Dokumentasi" className="size-full object-cover object-[30%_100%]" />
                    </figure>
				</div>
			</div>
		</>
	);
}

export default OurActivity;
