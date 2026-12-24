import founderImg from "@/assets/images/profile-2.jpeg";

function FounderRuangTenang() {
	return (
		<div className="md:py-20 py-10 flex flex-col gap-8">
			<div className="flex flex-col md:gap-4 gap-2 text-center lg:text-left">
				<span className="text-[#121212]/60 text-[12px] md:text-[14px] lg:text-[16px]">
					PENDIRI KAMI
				</span>
				<h1 className="heading text-[20px] md:text-[24px] lg:text-[32px]">
					Sosok Dibalik Ruang Tenang
				</h1>
			</div>

			<div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-20 lg:px-20 py-4">
				<div className="w-full max-w-75 aspect-6/7 shrink-0 border-[3px] border-[#94967e] rounded-3xl overflow-hidden">
					<img
						src={founderImg}
						alt="Sri Rahayu Purnamasari"
						className="h-full w-full object-cover"
					/>
				</div>

				<div className="min-w-0 flex flex-col gap-4 text-center lg:text-left">
					<span className="text-[14px]">Pendiri & Pengembang Program</span>

					<div>
						<h2 className="text-2xl md:text-3xl font-bold">
							Sri Rahayu Purnamasari
						</h2>
						<p className="text-base md:text-[20px]">
							S.Kep., Ners., CHt., CMH., CCHt.
						</p>
					</div>

					<p className="text-[#121212] text-sm md:text-[16px] lg:text-[20px] max-w-2xl mx-auto lg:mx-0 lg:text-justify">
						Berbekal latar belakang pendidikan dan pengalaman di bidang
						keperawatan, Sri Rahayu Purnamasari memiliki ketertarikan pada
						edukasi kesehatan, pendampingan emosional, dan pengembangan diri.
						Melalui Ruang Tenang, beliau berupaya menghadirkan ruang belajar dan
						bertumbuh yang humanis, aman, serta menghargai setiap perjalanan
						individu.
					</p>
				</div>
			</div>

			<hr className="bg-[#94967e] h-0.75 border-none" />

			<div className="text-center flex flex-col gap-4">
				<span className="text-[#121212]/60 text-[12px] md:text-[14px] lg:text-[16px]">
					FILOSOFI RUANG TENANG
				</span>
				<h2 className="lg:text-[18px] md:text-[16px] text-sm font-bold">
					“Setiap manusia memiliki perjalanan hidupnya sendiri. Tidak semua luka
					harus disembunyikan, tidak semua masalah harus dihadapi sendirian, dan
					setiap orang memiliki kesempatan untuk bertumbuh.”
				</h2>
			</div>
		</div>
	);
}

export default FounderRuangTenang;
