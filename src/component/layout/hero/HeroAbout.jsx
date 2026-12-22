import { Link } from "react-router-dom";

function HeroAbout() {
	return (
		<>
			<div className="max-w-2xl flex flex-col md:gap-4 gap-6">
				<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
					KENALI KAMI / TEMAN TUMBUH KEMBANG
				</span>
				<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
					Setiap Pertumbuhan Dimulai Dengan Sebuah Koneksi.
				</h1>
				<p className="text-[#ededed] md:text-[20px] text-[16px]">
					Sebuah komunitas yang menghadirkan ruang untuk saling terhubung,
					belajar, berbagi, dan bertumbuh bersama melalui berbagai kegiatan yang
					bermakna.
				</p>
			</div>

			<div className="w-full pt-8 md:text-end text-left">
				<Link to="#our-story" className="text-[#ededed]/60 btn rounded-3xl">
					Temukan Kisah Kami <i className="fa-solid fa-arrow-down-long"></i>
				</Link>
			</div>
		</>
	);
}

export default HeroAbout;
