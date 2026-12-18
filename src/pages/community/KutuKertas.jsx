import Navbar from "@/component/layout/Navbar";
import HeroKutuKertas from "@/component/layout/hero/HeroKutuKertas";
import Footer from "@/component/layout/Footer";

function KutuKertas() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						<HeroKutuKertas />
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
