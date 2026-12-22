import BackgroundImage from "@/assets/images/stock-img/img1.jpg";

import Navbar from "@/component/layout/Navbar";
import HeroLanding from "@/component/layout/hero/HeroLanding";
import SectionLanding from "@/component/layout/section/landing-section/AboutLanding";
import CommunityLanding from "@/component/layout/section/landing-section/CommunityLanding";
import GalleryLanding from "@/component/layout/section/landing-section/GalleryLanding";
import FaqLanding from "@/component/layout/section/landing-section/FaqLanding";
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
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] bg-linear-to-t from-[#121212] via-[#121212]/70 to-transparent"
					/>

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<HeroLanding />
					</div>
				</section>

				<section className="min-h-svh flex bg-[#121212]">
					<div className="-translate-y-20 md:px-[8%] px-[6%]">
						<SectionLanding />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<CommunityLanding />
						<GalleryLanding />
						<FaqLanding />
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
