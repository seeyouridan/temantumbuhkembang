import Navbar from "@/component/layout/Navbar";
import HeroKutuKertas from "@/component/layout/hero/HeroKutuKertas";
import AboutSection from "@/component/layout/section/kutukertas-section/AboutSection";
import FounderSection from "@/component/layout/section/kutukertas-section/FounderSection";
import OurInitiatif from "@/component/layout/section/kutukertas-section/OurInitiatif";
import OurActivity from "@/component/layout/section/kutukertas-section/OurActivity";
import GallerySection from "@/component/layout/section/kutukertas-section/GallerySection";
import Article from "@/component/layout/section/kutukertas-section/ArticleSection";
import CtaKutuKertas from "@/component/layout/cta/CtaKutuKertas";
import Footer from "@/component/layout/Footer";

function KutuKertas() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<HeroKutuKertas />
					</div>
				</section>

				<section className="min-h-svh flex items-center bg-[#2c56a8]">
					<div className="w-full md:px-[15%] px-[6%]">
						<AboutSection />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<FounderSection />
					</div>
				</section>

				<section className="flex items-center bg-[#2c56a8]">
					<div className="w-full md:px-[15%] px-[6%]">
						<OurInitiatif />
						<OurActivity />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<GallerySection />
						<Article />
					</div>
				</section>

				<section className="lg:pb-20 pb-0 md:pt-0 pt-20 flex items-center">
					<div className="w-full md:px-[8%] px-[6%]">
						<CtaKutuKertas />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default KutuKertas;
