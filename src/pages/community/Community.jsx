import BackgroundImage from "@/assets/images/stock-img/img7.jpg";

import Navbar from "@/component/layout/Navbar";
import HeroCommunity from "@/component/layout/hero/HeroCommunity";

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

					<div className="relative z-10 w-full px-[15%]">
						<HeroCommunity />
					</div>
				</section>
			</main>
		</>
	);
}

export default Community;
