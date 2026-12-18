import Accordion from "@/component/ui/Accordion";

function FaqLanding() {
	return (
		<>
			<div className="pt-20 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">PUNYA PERTANYAAN</span>
					<h1 className="heading">FAQ</h1>
					<p className="text-[#121212] text-[20px]">
						Hal-hal yang mungkin ingin kamu ketahui tentang kami
					</p>
				</div>
			</div>

			<Accordion />
		</>
	);
}

export default FaqLanding;
