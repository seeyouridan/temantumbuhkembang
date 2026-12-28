import BackgroundImage from "@/assets/images/stock-img/img3.jpg";
import bgImg from "@/assets/images/stock-img/img4.jpg";

import Navbar from "@/component/layout/Navbar";
import HeroActivity from "@/component/layout/hero/HeroActivity";
import About from "@/component/layout/section/activity-section/About";
import Philosophy from "@/component/layout/section/activity-section/Philosophy";
import Documentation from "@/component/layout/section/activity-section/Documentation";
import Footer from "@/component/layout/Footer";

function ActivitySection() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh relative flex items-center">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-30 -scale-x-100"
						style={{
							backgroundImage: `url(${BackgroundImage})`,
						}}
					/>

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<HeroActivity />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<About />
					</div>
				</section>

				<section className="min-h-svh relative flex items-center">
					<img
						src={bgImg}
						alt="Stock Img"
						className="absolute inset-0 h-full w-full object-cover"
					/>
					<div className="absolute inset-0 bg-[#2c56a8]/80" />

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<Philosophy />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<Documentation />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default ActivitySection;
