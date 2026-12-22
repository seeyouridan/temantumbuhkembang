import CardCommunity from "@/component/ui/card/CardCommunity";

function CommunityLanding() {
	return (
		<>
			<div className="md:py-20 py-10 flex flex-col md:gap-8 gap-0">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						RUANG UNTUK BERTUMBUH
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Kenali Inisiatif Kami
					</h1>
					<p className="text-[#121212] lg:text-[20px] text-[16px]">
						Dua ruang dengan fokus yang berbeda, tetapi tumbuh dari semangat
						yang sama, saling belajar dan menguatkan.
					</p>
				</div>

				<div className="md:flex sm:block lg:gap-20 md:gap-8 justify-center m-auto">
					<CardCommunity />
				</div>
			</div>
		</>
	);
}

export default CommunityLanding;
