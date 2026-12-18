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
				className="px-[9%] pt-20 pb-20 sm:pb-20 md:pb-20 lg:pb-0 bg-[#f8f4e9] rounded-3xl"
			>
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">TENTANG KAMI</span>
					<h1 className="heading">Teman Tumbuh Kembang</h1>
					<hr className="gradient-divider" />
					<p className="text-[#121212] text-[20px]">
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

					<div className="mx-auto w-full max-w-110 md:max-w-90.5 flex flex-col gap-4">
						<span className="text-[#121212]/60">MENGAPA KAMI ADA</span>
						<h1 className="heading text-3xl">
							Setiap Orang Punya Ruang Untuk Tumbuh
						</h1>
						<p className="text-[#121212] text-[20px]">
							Kami percaya proses bertumbuh akan terasa lebih bermakna ketika
							dijalani bersama. Karena itu, TTK mempertemukan orang-orang,
							gagasan, dan kegiatan yang dapat saling menguatkan.
						</p>
						<p className="text-[#121212] text-[20px]">
							Dari keluarga hingga pelajar, setiap orang memiliki kesempatan
							untuk belajar, berbagi, dan menemukan dukungan di dalam komunitas.
						</p>

						<div className="mt-4">
							<a
								href="/tentang-kami"
								className="btn text-[#ededed] p-1 lg:p-3 rounded-3xl lg:text-[16px] text-xs"
							>
								Kenali Lebih Dekat{" "}
								<i className="fa-solid fa-arrow-right-long text-md"></i>
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className="px-[9%] pt-20 text-[#ededed]">
				<div className="text-left flex flex-col gap-4">
					<span className="text-[#ededed]/60">01 / ARAH KAMI</span>
					<h1 className="heading">Visi Kami</h1>
					<p className="text-[#ededed] text-[20px]">
						Menjadi wadah kolaboratif yang mendampingi anak dan orang tua untuk
						tumbuh bersama melalui budaya literasi yang kuat serta kesehatan
						mental yang terjaga.
					</p>
				</div>

				<br />

				<div className="text-right flex flex-col gap-4">
					<span className="text-[#ededed]/60">02 / LANGKAH KAMI</span>
					<h1 className="heading">Misi Kami</h1>
					<p className="text-[#ededed] text-[20px]">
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
