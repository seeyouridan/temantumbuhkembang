import Navbar from "@/component/layout/Navbar";
import HeroActivity from "@/component/layout/hero/HeroActivity";

import BackgroundImage from "@/assets/images/stock-img/img3.jpg";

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

					<div className="relative z-10 w-full px-[15%]">
						<HeroActivity />
					</div>
				</section>
			</main>
		</>
	);
}

export default ActivitySection;
