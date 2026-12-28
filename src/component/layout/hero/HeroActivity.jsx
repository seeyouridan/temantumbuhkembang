function HeroActivity() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="flex flex-col gap-4 max-w-xl">
					<div className="badge badge-lg gap-2 rounded-full border border-[#8fb0f0]/40 bg-[#2c56a8]/30 px-3 lg:text-[16px] md:text-[14px] text-[12px] font-normal text-[#ededed]/90 backdrop-blur-md">
						<span className="flex size-3.5 items-center justify-center rounded-full bg-white">
							<span className="size-1.5 rounded-full bg-[#2c56a8]"></span>
						</span>
						Aktivitas Kutu Kertas
					</div>

					<h1 className="heading-kk text-[#ededed] lg:text-[32px] md:text-[24px] text-[20px]">
						Sebuah Ruang Untuk Membaca, Berbagi, Dan Memulihkn Diri
					</h1>

					<p className="md:text-[20px] text-[16px] text-[#ededed]">
						Rehat sejenak dengan membaca buku, menikmati tiap bait tanpa
						gangguan
					</p>
				</div>
			</div>
		</>
	);
}

export default HeroActivity;
