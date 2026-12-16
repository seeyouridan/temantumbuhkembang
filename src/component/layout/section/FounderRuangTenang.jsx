import founderImg from "@/assets/images/profile-2.jpeg";

function FounderRuangTenang() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="flex flex-col gap-4">
					<span className="text-[#121212]/60">PENDIRI KAMI</span>
					<h1 className="heading">Sosok Dibalik Ruang Tenang</h1>
				</div>

				<div className="grid grid-flow-col grid-rows-2 gap-20 px-20 py-4">
					<div className="row-span-2 flex items-center">
						<div className="h-87.5 w-75 border-[3px] border-[#94967e] rounded-3xl overflow-hidden">
							<img
								src={founderImg}
								alt="Stock Img"
								className="h-full w-full object-cover"
							/>
						</div>
					</div>

					<div className="row-span-2 items-center flex">
						<div className="text-left flex flex-col gap-4">
							<span className="text-[14px]">Pendiri & Pengembang Program</span>

							<div>
								<h2 className="text-3xl font-bold">Sri Rahayu Purnamasari</h2>
								<p className="text-[20px]">S.Kep., Ners., CHt., CMH., CCHt.</p>
							</div>

							<p className="text-[#121212] text-[20px] text-justify">
								Berbekal latar belakang pendidikan dan pengalaman di bidang
								keperawatan, Sri Rahayu Purnamasari memiliki ketertarikan pada
								edukasi kesehatan, pendampingan emosional, dan pengembangan
								diri. Melalui Ruang Tenang, beliau berupaya menghadirkan ruang
								belajar dan bertumbuh yang humanis, aman, serta menghargai
								setiap perjalanan individu.
							</p>
						</div>
					</div>
				</div>

				<hr className="bg-[#94967e] h-0.75 border-none" />

				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60 text-[14px]">
						FILOSOFI RUANG TENANG
					</span>
					<h2 className="text-2xl font-bold">
						“Setiap manusia memiliki perjalanan hidupnya sendiri. Tidak semua
						luka harus disembunyikan, tidak semua masalah harus dihadapi
						sendirian, dan setiap orang memiliki kesempatan untuk bertumbuh.”
					</h2>
				</div>
			</div>
		</>
	);
}

export default FounderRuangTenang;
