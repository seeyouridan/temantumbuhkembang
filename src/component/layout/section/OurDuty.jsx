import CardDuty from "@/component/ui/card/CardDuty";

function OurDuty() {
	return (
		<>
			<div
				id="section-landing"
				className="px-[9%] lg:pt-20 pt-10 mt-20 lg:pb-55 pb-10 lg:mb-0 mb-10 bg-[#f8f4e9] rounded-3xl border border-[#121212]"
			>
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						YANG KAMI LAKUKAN
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Lebih Dari Sekedar Komunitas
					</h1>
					<p className="text-[#121212] lg:text-[20px] md:text-[16px] text-[14px]">
						Melalui berbagai kegiatan dan inisiatif, TTK berupaya menghadirkan
						ruang yang mendukung proses belajar, berbagi, dan bertumbuh.
					</p>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-4 px-6 md:grid-cols-2 lg:flex lg:flex-wrap justify-center lg:px-0 lg:-translate-y-35">
				<CardDuty />
			</div>
		</>
	);
}

export default OurDuty;
