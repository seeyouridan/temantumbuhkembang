import ImgProfile1 from "@/assets/images/profile-1.jpg";
import ImgProfile2 from "@/assets/images/profile-2.jpeg";

import Photo from "@/component/ui/Photo";

import svg1 from "@/component/svg/mask1.svg";
import svg2 from "@/component/svg/mask2.svg";
import svg3 from "@/component/svg/obs1.svg";

function SectionLanding() {
	return (
		<>
			<div
				id="section-landing"
				className="px-[9%] md:pt-20 pt-10 lg:pb-0 md:pb-20 pb-10 bg-[#f8f4e9] rounded-3xl"
			>
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						TENTANG KAMI
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Teman Tumbuh Kembang
					</h1>
					<hr className="gradient-divider md:my-0 my-2" />
					<p className="text-[#121212] lg:text-[20px] text-[16px]">
						Teman Tumbuh Kembang merupakan komunitas yang menghadirkan ruang
						untuk saling terhubung, belajar, dan berkembang. Melalui berbagai
						kegiatan dan gerakan, kami ingin menciptakan lingkungan yang
						suportif, inklusif, serta bermakna bagi keluarga dan generasi muda.
					</p>
				</div>

				<div className="mx-auto grid max-w-260 items-center gap-4 md:grid-cols-[1.45fr_1fr] md:gap-10 lg:gap-16">
					<div className="relative isolate mx-auto aspect-[1.1] w-full max-w-156">
						<div
							className="absolute inset-[8%_4%_4%_3%] -z-10 -rotate-30"
							style={{
								backgroundImage: `url("${svg3}")`,
								backgroundPosition: "center",
								backgroundSize: "contain",
								backgroundRepeat: "no-repeat",
							}}
						/>
						<Photo
							file={ImgProfile1}
							alt="Sri Rahayu Purnamasari"
							mask={svg1}
							className="absolute top-[22%] left-[8%] h-[70%] w-[47%] -rotate-12"
						/>
						<Photo
							file={ImgProfile2}
							alt="Andri Afrianto"
							mask={svg2}
							className="absolute top-[-22%] left-[44%] h-[70%] w-[47%] rotate-12"
						/>
					</div>

					<div className="mx-auto w-full max-w-110 md:max-w-90.5 flex flex-col md:gap-4 gap-2 lg:pt-0 md:pt-20 sm:pt-0">
						<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							MENGAPA KAMI ADA
						</span>
						<h1 className="heading lg:text-3xl md:text-[24px] text-[20px]">
							Setiap Orang Punya Ruang Untuk Tumbuh
						</h1>
						<p className="text-[#121212] lg:text-[20px] text-[16px]">
							Kami percaya proses bertumbuh akan terasa lebih bermakna ketika
							dijalani bersama. Karena itu, TTK mempertemukan orang-orang,
							gagasan, dan kegiatan yang dapat saling menguatkan.
						</p>
						<p className="text-[#121212] lg:text-[20px] text-[16px]">
							Dari keluarga hingga pelajar, setiap orang memiliki kesempatan
							untuk belajar, berbagi, dan menemukan dukungan di dalam komunitas.
						</p>

						<div className="mt-4">
							<a
								href="/tentang-kami"
								className="btn text-[#ededed] p-3 rounded-3xl lg:text-[16px] text-xs"
							>
								Kenali Lebih Dekat{" "}
								<i className="fa-solid fa-arrow-right-long text-md"></i>
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="md:px-[9%] px-[2%] pt-20 text-[#ededed]">
				<div className="text-left flex flex-col md:gap-4 gap-2">
					<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						01 / ARAH KAMI
					</span>
					<h1 className="heading lg:text-3xl md:text-[24px] text-[20px]">
						Visi Kami
					</h1>
					<p className="text-[#ededed] lg:text-[20px] text-[16px]">
						Menjadi wadah kolaboratif yang mendampingi anak dan orang tua untuk
						tumbuh bersama melalui budaya literasi yang kuat serta kesehatan
						mental yang terjaga.
					</p>
				</div>

				<br />

				<div className="text-right flex flex-col md:gap-4 gap-2">
					<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						02 / LANGKAH KAMI
					</span>
					<h1 className="heading lg:text-3xl md:text-[24px] text-[20px]">
						Misi Kami
					</h1>
					<p className="text-[#ededed] lg:text-[20px] text-[16px]">
						Membangun lingkungan yang suportif dan inklusif melalui edukasi
						kesehatan mental, pengembangan budaya literasi, serta dukungan
						sebaya bagi orang tua dan pelajar. Berkomitmen membuka akses
						terhadap pengetahuan, ruang berbagi yang aman, dan aksi sosial untuk
						mendukung tumbuh kembang keluarga dan generasi muda.
					</p>
				</div>
			</div>
		</>
	);
}

export default SectionLanding;
