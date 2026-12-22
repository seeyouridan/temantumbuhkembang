import Accordion from "@/component/ui/Accordion";

function FaqLanding() {
	return (
		<>
			<div className="md:pt-20 pt-10 flex flex-col gap-8">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						PUNYA PERTANYAAN
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						FAQ
					</h1>
					<p className="text-[#121212] lg:text-[20px] md:text-[18px] text-[16px]">
						Hal-hal yang mungkin ingin kamu ketahui tentang kami
					</p>
				</div>
			</div>

			<Accordion />
		</>
	);
}

export default FaqLanding;
