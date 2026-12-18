import CardBackground from "@/component/ui/card/CardBackground";
import StackImg from "@/component/ui/StackImg";

function Background() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">LATAR BELAKANG</span>
					<h1 className="heading">Mengapa Ruang Tenang hadir?</h1>
					<p className="text-[#121212] text-[20px]">
						Sehat itu tidak hanya soal fisik. Kenali sisi dirimu, lalu mulai
						dari yang paling kamu butuhkan hari ini.
					</p>
				</div>

				<div className="flex m-auto gap-8">
					<CardBackground />
				</div>

				<div className="text-center">
					<span className="font-[montserrat-bold] text-2xl">
						"Setiap individu memiliki pengalaman, kebutuhan, dan perjalanan
						hidup yang berbeda sehingga membutuhkan pendekatan yang aman,
						menghargai, dan tidak menghakimi."
					</span>
				</div>
			</div>

			<div className="grid grid-flow-col grid-rows-2 gap-24 py-20 px-10">
				<div className="row-span-2">
					<StackImg />
				</div>

				<div className="row-span-2">
					<div className="text-left flex flex-col gap-4">
						<span className="text-[#121212]/60">EKOSISTEM</span>
						<h1 className="heading">Tumbuh Bersama Banyak Pihak</h1>
						<p className="text-[#121212] text-[20px] text-justify">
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
