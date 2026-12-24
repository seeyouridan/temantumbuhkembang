import { Link } from "react-router-dom";

function HeroRuangTenang() {
	return (
		<>
			<div className="max-w-2xl flex flex-col md:gap-4 gap-6">
				<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
					SEBUAH RUANG UNTUK TUMBUH BERSAMA
				</span>
				<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
					Belajar dan Tumbuh Bersama Teman yang Menyenangkan
				</h1>
				<p className="text-[#ededed] md:text-[20px] text-[16px]">
					Sebuah ruang untuk mempertemukan individu, membangun koneksi, berbagi
					pengetahuan, dan bertumbuh bersama melalui berbagai kegiatan komunitas
				</p>
			</div>

			<div className="w-full pt-8 gap-4 flex flex-wrap">
				<Link
					to="#about-ruangtenang"
					className="text-[#ededed]/60 btn rounded-3xl"
				>
					Kenali Ruang Tenang <i className="fa-solid fa-arrow-down-long"></i>
				</Link>
				
				<Link to="#connect" className="text-[#ededed]/60 btn rounded-3xl">
					Hubungi Kami <i className="fa-solid fa-arrow-right-long"></i>
				</Link>
			</div>
		</>
	);
}

export default HeroRuangTenang;
