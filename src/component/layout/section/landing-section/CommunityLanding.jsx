import CardCommunity from "@/component/ui/card/CardCommunity";

function CommunityLanding() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">RUANG UNTUK BERTUMBUH</span>
					<h1 className="heading">Kenali Inisiatif Kami</h1>
					<p className="text-[#121212] text-[20px]">
						Dua ruang dengan fokus yang berbeda, tetapi tumbuh dari semangat
						yang sama, saling belajar dan menguatkan.
					</p>
				</div>

				<div className="md:flex sm:block lg:gap-20 md:gap-4 justify-center m-auto">
					<CardCommunity />
				</div>
			</div>
		</>
	);
}

export default CommunityLanding;
