import BackgroundImage from "@/assets/images/stock-img/img5.jpg";

import Navbar from "@/component/layout/Navbar";
import HeroArticle from "@/component/layout/hero/HeroArticle";
import JournalSection from "@/component/layout/section/journal-section/JournalSection";
import Footer from "@/component/layout/Footer";

function Journal() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh relative flex items-center">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat"
						style={{
							backgroundImage: `url(${BackgroundImage})`,
						}}
					/>

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<HeroArticle />
					</div>
				</section>

				<section className="min-h-svh flex">
					<div className="w-full md:px-[15%] px-[6%]">
						<JournalSection />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default Journal;
