import CardColab from "@/component/ui/card/CardColab";

function ColabSection() {
	return (
		<>
			<div className="md:pt-20 pt-10 flex flex-col gap-8" id="connect">
				<div className="flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 text-[12px] md:text-[14px] lg:text-[16px]">
						MARI BERKOLABORASI
					</span>
					<h1 className="heading text-[20px] md:text-[24px] lg:text-[32px]">
						Bertumbuh Lebih Baik, Bersama
					</h1>
					<p className="text-sm md:text-[16px] lg:text-[20px]">
						Kami terbuka untuk membangun kolaborasi bersama berbagai pihak dalam
						menghadirkan edukasi, pendampingan, dan kegiatan pemberdayaan
						masyarakat.
					</p>
				</div>

				<div className="flex flex-wrap lg:gap-8 md:gap-6 gap-4 justify-center">
					<CardColab />
				</div>
			</div>
		</>
	);
}

export default ColabSection;
