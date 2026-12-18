import Lanyard from "@/component/ui/card/Lanyard";

import fotoNaraya from "@/assets/images/profile-3.jpeg";

function FounderSection() {
	return (
		<div className="grid min-h-svh grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
			<div className="relative min-h-175 lg:min-h-svh">
				<Lanyard foto={fotoNaraya} alt="Kartu Naraya, pendiri Kutu Kertas" />
			</div>

			<div className="flex items-center py-20">
				<div className="flex flex-col gap-4">
					<span className="text-[#121212]/60">KENALI PENDIRI KAMI</span>
					<h1 className="heading-kk text-[#2c56a8] text-6xl lg:text-[96px]">
						NARAYA
					</h1>
					<p className="text-[20px] text-[#121212]">
						Naraya adalah sosok di balik Kutu Kertas, seseorang yang percaya
						bahwa membaca bisa menjadi jalan kecil untuk bertumbuh, menemukan
						ketenangan, dan merawat diri.
					</p>

					<hr className="h-0.75 border-0 bg-[#2c56a8]" />

					<blockquote className="text-[20px]">
						<i>
							"Alles hat seine Schönheit, aber nicht jeder sieht sie." <br /> —
							Konfusius
						</i>
					</blockquote>

					<hr className="h-0.75 border-0 bg-[#2c56a8]" />

					<h2 className="heading-kk text-[#2c56a8] text-[32px]">
						Cerita Dibalik Kutu Kertas
					</h2>
					<p className="text-[20px] text-[#121212]">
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
