function HeroArticle() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="flex flex-col gap-4 max-w-xl">
					<div className="badge badge-lg gap-2 rounded-full border border-[#8fb0f0]/40 bg-[#2c56a8]/30 px-3 lg:text-[16px] md:text-[14px] text-[12px] font-normal text-121212/90 backdrop-blur-md">
						<span className="flex size-3.5 items-center justify-center rounded-full bg-[#121212]">
							<span className="size-1.5 rounded-full bg-[#ededed]"></span>
						</span>
						Jurnal Kutu Kertas
					</div>

					<h1 className="heading-kk text-[#2c56a8] lg:text-[32px] md:text-[24px] text-[20px]">
						Catatan Dari Ruang Baca
					</h1>

					<p className="md:text-[20px] text-[16px] text-[#121212]">
						Ruang berbagi cerita, pemikiran, dan rekomendasi bacaan
					</p>
				</div>
			</div>
		</>
	);
}

export default HeroArticle;
