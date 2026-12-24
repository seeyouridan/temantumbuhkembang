import MainPillar from "@/component/ui/card/MainPillars";

function OurInitiatif() {
	return (
		<>
			<div className="md:py-20 py-10">
				<div className="text-center flex flex-col md:gap-4 gap-2 items-center">
					<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						APA YANG KAMI YAKINI
					</span>
					<h1 className="heading-kk text-[#ededed] lg:text-[32px] md:text-[24px] text-[20px]">
						Tiga Cara Untuk Bertumbuh
					</h1>
				</div>

				<div className="flex justify-center lg:gap-8 md:gap-6 gap-4 pt-8 flex-wrap">
					<MainPillar />
				</div>
			</div>
		</>
	);
}

export default OurInitiatif;
