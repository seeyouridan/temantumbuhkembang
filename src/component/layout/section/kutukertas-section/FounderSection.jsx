import Lanyard from "@/component/ui/card/Lanyard";

import fotoNaraya from "@/assets/images/profile-3.jpeg";

function FounderSection() {
	return (
		<div className="grid min-h-svh grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 md:gap-8 gap-2">
			<div className="relative min-h-175 lg:min-h-svh">
				<Lanyard foto={fotoNaraya} alt="Kartu Naraya, pendiri Kutu Kertas" />
			</div>

			<div className="flex items-center lg:pt-20 pt-0 pb-20">
				<div className="flex flex-col md:gap-4 gap-2">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						KENALI PENDIRI KAMI
					</span>
					<h1 className="heading-kk text-[#2c56a8] text-6xl lg:text-[96px]">
						NARAYA
					</h1>
					<p className="lg:text-[20px] md:text-[16px] text-[14px] text-[#121212]">
						Naraya adalah sosok di balik Kutu Kertas, seseorang yang percaya
						bahwa membaca bisa menjadi jalan kecil untuk bertumbuh, menemukan
						ketenangan, dan merawat diri.
					</p>

					<hr className="h-0.75 border-0 bg-[#2c56a8]" />

					<blockquote className="lg:text-[20px] md:text-[16px] text-[14px]">
						<i>
							"Alles hat seine Schönheit, aber nicht jeder sieht sie."{" "}
							<br className="md:inline hidden" /> — Konfusius
						</i>
					</blockquote>

					<hr className="h-0.75 border-0 bg-[#2c56a8]" />

					<h2 className="heading-kk text-[#2c56a8] lg:text-[32px] md:text-[24px] text-[20px]">
						Cerita Dibalik Kutu Kertas
					</h2>
					<p className="lg:text-[20px] md:text-[16px] text-[14px] text-[#121212]">
						Kutu Kertas lahir dari kecintaan terhadap cerita dan rasa ingin tahu
						yang tidak pernah berhenti. Sebuah komunitas kecil yang tumbuh dari
						keinginan untuk berbagi, membaca bersama, dan menemukan makna dalam
						setiap lembaran.
					</p>
				</div>
			</div>
		</div>
	);
}

export default FounderSection;
