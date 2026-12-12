import Navbar from "@/component/layout/Navbar";
import HeroAboutIntro from "@/component/layout/hero/HeroAboutIntro";
import HeroAbout from "@/component/layout/hero/HeroAbout";

import BackgroundImage from "@/assets/images/stock-img/img2.jpg";

function About() {
	return (
		<>
			<Navbar />
			<HeroAboutIntro />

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
						className="pointer-events-none absolute inset-x-0 top-0 h-[20%] bg-linear-to-b from-[#121212] via-[#121212]/70 to-transparent"
					/>

					<div className="relative z-10 w-full px-[15%]">
						<HeroAbout />
					</div>
				</section>
			</main>
		</>
	);
}

export default About;
