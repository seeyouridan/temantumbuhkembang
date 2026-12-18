import CardDuty from "@/component/ui/card/CardDuty";

function OurDuty() {
	return (
		<>
			<div
				id="section-landing"
				className="px-[9%] pt-20 mt-20 pb-55 bg-[#f8f4e9] rounded-3xl border border-[#121212]"
			>
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">YANG KAMI LAKUKAN</span>
					<h1 className="heading">Lebih Dari Sekedar Komunitas</h1>
					<p className="text-[#121212] text-[20px]">
						Melalui berbagai kegiatan dan inisiatif, TTK berupaya menghadirkan
						ruang yang mendukung proses belajar, berbagi, dan bertumbuh.
					</p>
				</div>
			</div>

			<div className="flex flex-wrap gap-3 px-[9%] justify-center -translate-y-35">
				<CardDuty />
			</div>
		</>
	);
}

export default OurDuty;
