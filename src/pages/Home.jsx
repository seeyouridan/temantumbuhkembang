import Navbar from "@/component/layout/Navbar";

import HeroLanding from "@/component/layout/hero/HeroLanding";
import BackgroundImage from "@/assets/images/stock-img/img1.jpg";
import SectionLanding from "@/component/layout/section/SectionLanding";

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
			</main>
		</>
	);
}

export default Home;
