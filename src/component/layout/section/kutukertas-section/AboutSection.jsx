import CardKutuKertas from "@/component/ui/card/CardKutuKertas";

function AboutSection() {
	return (
		<>
			<div id="about-kk" className="md:py-20 py-10">
				<div className="text-center flex flex-col md:gap-4 gap-2 items-center">
					<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						MENGENAL KUTU KERTAS
					</span>
					<h1 className="heading-kk text-[#ededed] lg:text-[32px] md:text-[24px] text-[20px]">
						Merayap Pelan, Bertumbuh Lewat Cerita
					</h1>
					<p className="lg:text-[20px] text-[16px] text-[#ededed]">
						Kutu Kertas lahir dari kecintaan terhadap cerita dan rasa ingin tahu
						yang tidak pernah berhenti. Terinspirasi dari sosok kutu yang
						bergerak kecil dan perlahan di antara lembaran, Kutu Kertas mengajak
						setiap orang untuk menjelajahi dunia melalui bacaan, menemukan
						kejutan di setiap halaman, serta bertumbuh menjadi pribadi yang
						lebih baik lewat kebiasaan membaca.
					</p>
				</div>

				<div className="flex justify-center lg:pt-10 pt-8 flex-wrap lg:gap-20 md:gap-14 gap-8">
					<CardKutuKertas />
				</div>
			</div>
		</>
	);
}

export default AboutSection;
