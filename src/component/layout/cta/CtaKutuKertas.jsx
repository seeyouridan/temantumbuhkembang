import { linkSosmed } from "@/data/data";

import ctaBg from "@/assets/images/stock-img/img4.jpg";

function CtaKutuKertas() {
	return (
		<div className="px-5 sm:px-8 lg:px-[5%] xl:px-[9%] py-8 mt-4 relative w-full rounded-3xl overflow-hidden">
			<img
				src={ctaBg}
				alt=""
				className="absolute inset-0 h-full w-full object-cover object-[5%_30%] -scale-x-100"
			/>

			<div className="absolute inset-0 bg-[#2c56a8]/80" />

			<div className="relative z-10 flex flex-col items-center gap-6 text-center lg:flex-row lg:text-left">
				<div className="rounded-full bg-[#f8f4e9] size-20 lg:size-25 shrink-0 flex justify-center items-center">
					<i className="fa-solid fa-puzzle-piece text-4xl lg:text-5xl text-[#2c56a8]"></i>
				</div>

				<div className="min-w-0 flex flex-col gap-1 max-w-xl lg:flex-1">
					<p className="text-[12px] md:text-[14px] text-[#ededed]/60">
						MARI TETAP TERHUBUNG
					</p>
					<h3 className="font-[montserratalter] text-[18px] md:text-[24px] text-[#ededed]">
						Jangan Lewatkan Cerita Berikutnya
					</h3>
					<p className="text-[14px] md:text-[16px] text-[#ededed]">
						Ikuti perjalanan Kutu Kertas dan temukan cerita, bacaan, serta
						kegiatan terbaru dari kami
					</p>
				</div>

				<div className="flex flex-wrap justify-center items-center text-[#ededed] gap-2 lg:ml-auto">
					<p className="w-full sm:w-auto text-[14px] md:text-[16px]">
						Ikuti kami di :
					</p>

					{linkSosmed.map((items) => (
						<a
							key={items.href}
							href={items.href}
							target="_blank"
							rel="noopener noreferrer"
							className="size-10 md:size-12 bg-[#f8f4e9] flex justify-center items-center rounded-full duration-300 ease-in-out hover:bg-[#f8f4e9]/80"
						>
							<i
								className={`fa-brands ${items.icon} text-[#2c56a8] text-xl md:text-2xl`}
							></i>
						</a>
					))}
				</div>
			</div>
		</div>
	);
}

export default CtaKutuKertas;
