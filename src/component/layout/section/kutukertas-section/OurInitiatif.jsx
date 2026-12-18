import MainPillar from "@/component/ui/card/MainPillars";

function OurInitiatif() {
	return (
		<>
			<div className="py-20">
				<div className="text-center flex flex-col gap-4 items-center">
					<span className="text-[#ededed]/60">APA YANG KAMI YAKINI</span>
					<h1 className="heading-kk text-[#ededed]">
						Tiga Cara Untuk Bertumbuh
					</h1>
				</div>

				<div className="flex justify-center gap-8 pt-8 flex-wrap">
					<MainPillar />
				</div>
			</div>
		</>
	);
}

export default OurInitiatif;
