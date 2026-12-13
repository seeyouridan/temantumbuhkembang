import { Link } from "react-router-dom";

function HeroAbout() {
	return (
		<>
			<div className="max-w-2xl flex flex-col gap-4">
				<span className="text-[#ededed]/60">
					KENALI KAMI / TEMAN TUMBUH KEMBANG
				</span>
				<h1 className="heading">
					Setiap Pertumbuhan Dimulai Dengan Sebuah Koneksi.
				</h1>
				<p className="text-[#ededed] text-[20px]">
					Sebuah komunitas yang menghadirkan ruang untuk saling terhubung,
					belajar, berbagi, dan bertumbuh bersama melalui berbagai kegiatan yang
					bermakna.
				</p>
			</div>

			<div className="w-full pt-8 text-end">
				<Link to="#our-story" className="text-[#ededed]/60 btn rounded-3xl">
					Temukan Kisah Kami <i className="fa-solid fa-arrow-down-long"></i>
				</Link>
			</div>
		</>
	);
}

export default HeroAbout;
