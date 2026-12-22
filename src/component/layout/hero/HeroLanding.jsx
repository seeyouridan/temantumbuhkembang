function HeroLanding() {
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
				<a
					href="/#section-landing"
					className="text-[#ededed]/40 hover:text-[#ededed]/20 duration-300"
				>
					Jelajah untuk mengenal kami{" "}
					<i className="fa-solid fa-arrow-down-long"></i>
				</a>
			</div>
		</>
	);
}

export default HeroLanding;
