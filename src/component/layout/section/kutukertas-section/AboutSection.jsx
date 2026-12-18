import CardKutuKertas from "@/component/ui/card/CardKutuKertas";

function AboutSection() {
	return (
		<>
			<div id="about-kk" className="py-20">
				<div className="text-center flex flex-col gap-4 items-center">
					<span className="text-[#ededed]/60">MENGENAL KUTU KERTAS</span>
					<h1 className="heading-kk text-[#ededed]">
						Merayap Pelan, Bertumbuh Lewat Cerita
					</h1>
					<p className="text-[20px] text-[#ededed]">
						Kutu Kertas lahir dari kecintaan terhadap cerita dan rasa ingin tahu
						yang tidak pernah berhenti. Terinspirasi dari sosok kutu yang
						bergerak kecil dan perlahan di antara lembaran, Kutu Kertas mengajak
						setiap orang untuk menjelajahi dunia melalui bacaan, menemukan
						kejutan di setiap halaman, serta bertumbuh menjadi pribadi yang
						lebih baik lewat kebiasaan membaca.
					</p>
				</div>

				<div className="flex justify-center pt-8 flex-wrap gap-20">
					<CardKutuKertas />
				</div>
			</div>
		</>
	);
}

export default AboutSection;
