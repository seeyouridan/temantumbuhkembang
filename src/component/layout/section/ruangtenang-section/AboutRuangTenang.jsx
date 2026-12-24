import logo from "@/assets/images/logo/logo-ruangtenang.jpeg";
import stockImg from "@/assets/images/stock-img/img12.jpg";

function AboutRuangTenang() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8" id="about-ruangtenang">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						SEBUAH RUANG UNTUK TUMBUH BERSAMA
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Belajar dan Tumbuh Bersama Teman yang Menyenangkan
					</h1>
				</div>

				<div className="grid grid-flow-col grid-rows-2 gap-52">
					<div className="row-span-2">
						<div className="text-left flex flex-col lg:gap-4 gap-2">
							<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px] text-justify">
								Ruang Tenang Ns. Yayu merupakan wadah edukasi, pendampingan, dan
								pengembangan diri berbasis komunitas yang berorientasi pada
								peningkatan kualitas kesehatan dan kesejahteraan individu,
								keluarga, serta masyarakat.
								<br />
								<br />{" "}
								<span className="font-[montserrat-bold]">
									“Ruang yang aman, nyaman, dan tidak menghakimi bagi setiap
									individu.”
								</span>{" "}
								<br />
								<br />
								Dengan mengintegrasikan pengalaman dibidang{" "}
								<span className="border px-2 bg-[#f8f4e9]">KEPERAWATAN</span>,
								kompetensi{" "}
								<span className="border px-2 bg-[#f8f4e9]">HYPNOTHERAPY</span>,{" "}
								<span className="border px-2 bg-[#f8f4e9]">EDUKASI</span>,{" "}
								<span className="border px-2 bg-[#f8f4e9]">KESEHATAN</span>,
								serta pendekatan{" "}
								<span className="border px-2 bg-[#f8f4e9]">
									PENGEMBANGAN DIRI
								</span>
								, Ruang tenang berupaya menghadirkan ruang untuk mengenali diri
								dan memahami kebutuhan kesehatan.
							</p>
						</div>
					</div>

					<div className="row-span-2 lg:flex hidden items-center justify-center">
						<div className="relative">
							<div className="absolute -left-14 -top-14 z-10 h-28 w-28 overflow-hidden rounded-full bg-[#f8f4e9] shadow-md border-[3px] border-[#94967e]">
								<img
									src={logo}
									alt="Logo Ruang Tenang"
									className="h-full w-full object-contain"
								/>
							</div>

							<div className="h-80 w-74.25 border-[3px] border-[#94967e]">
								<img
									src={stockImg}
									alt="Stock Img"
									className="h-full w-full object-cover"
								/>
							</div>
						</div>
					</div>
				</div>

				<hr className="bg-[#94967e] h-0.75 border-none" />

				<p className="text-[#121212]/70 md:text-[14px] text-[10px]">
					Ruang Tenang bukan pengganti layanan profesional atau darurat. Jika
					Anda dalam kondisi mendesak, segera hubungi tenaga kesehatan atau
					layanan darurat setempat.
				</p>
			</div>
		</>
	);
}

export default AboutRuangTenang;
