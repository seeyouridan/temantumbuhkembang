import BackgroundImage from "@/assets/images/documentation/ruang-tenang/doc14.jpeg";

import Navbar from "@/component/layout/Navbar";
import HeroGallery from "@/component/layout/hero/HeroGallery";
import GallerySection from "@/component/layout/section/GallerySection";
import Footer from "@/component/layout/Footer";

function Gallery() {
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

					<div className="relative z-10 w-full md:px-[15%] px-[6%]">
						<HeroGallery />
					</div>
				</section>

				<section className="flex items-center">
					<div className="w-full md:px-[15%] px-[6%]">
						<GallerySection />
					</div>
				</section>

				<div className="w-full">
					<Footer />
				</div>
			</main>
		</>
	);
}

export default Gallery;
