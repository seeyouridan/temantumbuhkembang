import Navbar from "@/component/layout/Navbar";

import HeroLanding from "@/component/layout/hero/HeroLanding";
import BackgroundImage from "@/assets/images/stock-img/img1.jpg";
import SectionLanding from "@/component/layout/section/AboutLanding";
import CommunityLanding from "@/component/layout/section/CommunityLanding";
import GalleryLanding from "@/component/layout/section/GalleryLanding";
import FaqLanding from "@/component/layout/section/FaqLanding";
import CtaLanding from "@/component/layout/cta/CtaLanding";
import Footer from "@/component/layout/Footer";

function Home() {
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

					<div className="relative z-10 w-full px-[15%]">
						<HeroLanding />
					</div>
				</section>

				<section className="min-h-svh flex bg-[#121212]">
					<div className="-translate-y-20 px-[8%]">
						<SectionLanding />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						<CommunityLanding />
						<GalleryLanding />
						<FaqLanding />
						<CtaLanding />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default Home;
