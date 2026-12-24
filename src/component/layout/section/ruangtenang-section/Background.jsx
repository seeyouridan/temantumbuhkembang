import CardBackground from "@/component/ui/card/CardBackground";
import StackImg from "@/component/ui/StackImg";

function Background() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						LATAR BELAKANG
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Mengapa Ruang Tenang hadir?
					</h1>
					<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px]">
						Sehat itu tidak hanya soal fisik. Kenali sisi dirimu, lalu mulai
						dari yang paling kamu butuhkan hari ini.
					</p>
				</div>

				<div className="flex flex-wrap justify-center m-auto lg:gap-8 gap-4">
					<CardBackground />
				</div>

				<div className="text-center">
					<span className="font-[montserrat-bold] lg:text-2xl md:text-[20px] text-[16px]">
						"Setiap individu memiliki pengalaman, kebutuhan, dan perjalanan
						hidup yang berbeda sehingga membutuhkan pendekatan yang aman,
						menghargai, dan tidak menghakimi."
					</span>
				</div>
			</div>

			<div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-24 py-10 lg:py-20 px-6 md:px-10">
				<div className="shrink-0">
					<StackImg />
				</div>

				<div className="max-w-2xl lg:max-w-xl">
					<div className="md:text-left text-center flex flex-col md:gap-4 gap-2">
						<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							EKOSISTEM
						</span>
						<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
							Tumbuh Bersama Banyak Pihak
						</h1>
						<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px] text-justify">
							Ruang Tenang dikembangkan dalam ekosistem Komunitas Teman Tumbuh
							Kembang sebagai salah satu kegiatan/program komunitas. Pelaksanaan
							program dilakukan melalui kegiatan mandiri maupun kolaborasi
							dengan sekolah, keluarga, komunitas, tenaga profesional, dan
							berbagai mitra
						</p>
					</div>
				</div>
			</div>
		</>
	);
}

export default Background;
