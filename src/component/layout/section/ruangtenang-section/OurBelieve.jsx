import CardOurBelieve from "@/component/ui/card/CardOurBelieve";

function OurBelieve() {
	return (
		<>
			<div className="px-[9%] md:py-20 py-10 bg-[#f8f4e9] rounded-3xl border border-[#121212]">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						APA YANG KAMI YAKINI
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Nilai Yang Menjadi Landasan
					</h1>
					<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px]">
						Prinsip yang hadir dalam setiap langkah dan kegiatan Ruang Tenang.
					</p>
				</div>

				<div className="lg:pt-20 pt-10 flex flex-row justify-center lg:gap-10 md:gap-6 gap-4 flex-wrap">
					<CardOurBelieve />
				</div>
			</div>
		</>
	);
}

export default OurBelieve;
