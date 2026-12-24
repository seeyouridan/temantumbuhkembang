import { Link } from "react-router-dom";

import logoImg from "@/assets/images/logo/logo-kutukertas.jpg";

function HeroKutuKertas() {
	return (
		<>
			<div className="py-20 flex flex-col items-center">
				<div className="text-center">
					<figure className="md:w-194.25 w-100 md:h-117.5 h-80 overflow-hidden">
						<img
							src={logoImg}
							alt="Logo Kutu Kertas"
							className="w-full h-full object-cover object-[30%_40%]"
						/>
					</figure>

					<a
						href="#about-kk"
						className="text-[#121212]/60 hover:text-[#121212]/20 duration-300"
					>
						Kenali Kutu Kertas <br />
						<i className="fa-solid fa-arrow-down-long"></i>
					</a>
				</div>
			</div>
		</>
	);
}

export default HeroKutuKertas;
