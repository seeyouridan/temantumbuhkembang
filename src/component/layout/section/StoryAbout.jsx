import img1 from "@/assets/images/documentation/ruang-tenang/doc17.jpeg";
import img2 from "@/assets/images/stock-img/img10.jpg";
import img3 from "@/assets/images/documentation/kutu-kertas/doc2.jpeg";

function StoryAbout() {
	return (
		<>
			<div
				id="our-story"
				className="flex md:flex-row flex-col md:gap-10 gap-0 lg:h-62.5 md:h-54 h-40 lg:translate-y-[-50%] md:translate-y-[-70%] translate-y-[-52%] justify-center"
			>
				<div className="basis-173.5 md:border-[3px] border-0 border-[#121212] h-full">
					<img
						src={img1}
						alt="grow"
						className="h-full w-full object-[10%_40%] object-cover"
					/>
				</div>

				<div className="basis-62.5 border-[5px] border-[#121212] h-full bg-[#f8f4e9] p-4">
					<div className="text-left flex flex-col">
						<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							DIDIRIKAN
						</span>
						<h1 className="heading lg:text-[60px] md:text-[42px] text-[32px]">
							2021
						</h1>
						<p className="text-[#121212] lg:text-[20px] text-[16px]">
							Sebuah perjalanan yang terus berkembang.
						</p>
					</div>
				</div>
			</div>

			<div className="grid grid-flow-col grid-rows-2 lg:gap-24 gap-0 md:pt-0 pt-20">
				<div className="row-span-2">
					<div className="text-left flex flex-col md:gap-4 gap-2">
						<span className="text-[#121212]/60 md:text-[16px] text-[12px]">
							KISAH KAMI
						</span>
						<h1 className="heading md:text-[32px] text-[20px]">
							Kisah Dibalik Teman Tumbuh Kembang
						</h1>
						<p className="text-[#121212] md:text-[20px] text-[16px] text-justify">
							Teman Tumbuh Kembang berawal dari gagasan sederhana tentang
							bagaimana sebuah pertemanan dapat menjadi ruang untuk saling
							berbagi dan berkembang. <br />
							<br /> Dimulai pada September 2021 melalui kegiatan belajar bahasa
							Inggris dan Jepang secara privat, TTK mengusung konsep belajar
							yang lebih dekat dan menyenangkan, layaknya teman yang berbagi
							pengetahuan dengan teman lainnya. <br />
							<br />
							Seiring waktu, gagasan tersebut berkembang menjadi komunitas yang
							bergerak di bidang pendidikan, literasi, edukasi kesehatan, dan
							kepedulian sosial.
						</p>
					</div>
				</div>

				<div className="row-span-2 lg:grid hidden grid-flow-col grid-rows-2 gap-4">
					<div className="row-span-2 w-56.25 border-[3px] border-[#121212] mt-10 mb-20">
						<img src={img2} alt="grow" className="h-full w-full object-cover" />
					</div>

					<div className="col-span-2 row-span-1 w-50 h-auto border-[3px] border-[#121212] mt-10">
						<img src={img3} alt="grow" className="h-full w-full object-cover" />
					</div>

					<div className="col-span-2 row-span-1 w-50 border-[5px] border-[#121212] p-4 mb-20 bg-[#f8f4e9]">
						<span className="text-[#121212]/60">KAMI PERCAYA</span>
						<div className="py-10 font-bold">
							<p>Belajar.</p>
							<p>Berbagi.</p>
							<p>Tumbuh Bersama.</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default StoryAbout;
