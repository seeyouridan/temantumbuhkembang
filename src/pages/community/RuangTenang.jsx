import BackgroundImage1 from "@/assets/images/stock-img/img6.jpg";
import BackgroundImage2 from "@/assets/images/documentation/ruang-tenang/doc1.jpeg";

import Navbar from "@/component/layout/Navbar";
import HeroRuangTenang from "@/component/layout/hero/HeroRuangTenang";
import AboutRuangTenang from "@/component/layout/section/ruangtenang-section/AboutRuangTenang";
import Background from "@/component/layout/section/ruangtenang-section/Background";
import OurBelieve from "@/component/layout/section/ruangtenang-section/OurBelieve";
import OurProgram from "@/component/layout/section/ruangtenang-section/OurProgram";
import OurService from "@/component/layout/section/ruangtenang-section/OurService";
import FounderRuangTenang from "@/component/layout/section/ruangtenang-section/FounderRuangTenang";
import ColabSection from "@/component/layout/section/ruangtenang-section/ColabSection";
import CtaRuangTenang from "@/component/layout/cta/CtaRuangTenang";
import GalleryRuangTenang from "@/component/layout/section/ruangtenang-section/GalleryRuangTenang";
import Footer from "@/component/layout/Footer";

function RuangTenang() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh relative flex items-center">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-30 -scale-x-100"
						style={{
							backgroundImage: `url(${BackgroundImage1})`,
						}}
					/>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 h-[20%] bg-linear-to-b from-[#121212] via-[#121212]/70 to-transparent"
					/>

					<div className="relative z-10 w-full px-[15%]">
						<HeroRuangTenang />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						<AboutRuangTenang />
						<Background />
					</div>
				</section>

				<section className="py-20 flex items-center">
					<div className="w-full px-[8%]">
						<OurBelieve />
					</div>
				</section>

				<section className="min-h-svh relative flex items-center py-20">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-30 -scale-x-100"
						style={{
							backgroundImage: `url(${BackgroundImage2})`,
						}}
					/>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-0 top-0 h-[20%] bg-linear-to-b from-[#121212] via-[#121212]/70 to-transparent"
					/>

					<div className="relative z-10 w-full px-[15%]">
						<OurService />
						<OurProgram />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						<FounderRuangTenang />
						<ColabSection />
					</div>
				</section>

				<section className="pt-8 pb-20 flex items-center">
					<div className="w-full px-[8%]">
						<CtaRuangTenang />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						<GalleryRuangTenang />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default RuangTenang;
