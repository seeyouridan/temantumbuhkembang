import BackgroundImage from "@/assets/images/stock-img/img7.jpg";

import Navbar from "@/component/layout/Navbar";
import HeroCommunity from "@/component/layout/hero/HeroCommunity";
import CommunitySection from "@/component/layout/section/CommunitySection";
import Footer from "@/component/layout/Footer";

function Community() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh relative flex items-center">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-30"
						style={{
							backgroundImage: `url(${BackgroundImage})`,
						}}
					/>

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<HeroCommunity />
					</div>
				</section>

				<section className="flex items-center">
					<div className="w-full">
						<CommunitySection />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default Community;
