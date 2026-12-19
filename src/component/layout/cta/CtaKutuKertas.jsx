import { linkSosmed } from "@/data/data";

import ctaBg from "@/assets/images/stock-img/img4.jpg";

function CtaKutuKertas() {
	return (
		<>
			<div className="px-[9%] py-8 mt-4 flex items-center justify-center relative w-full rounded-3xl overflow-hidden">
				<img
					src={ctaBg}
					alt="Stock Img"
					className="absolute inset-0 h-full w-full object-cover object-[5%_30%] -scale-x-100"
				/>

				<div className="absolute inset-0 bg-[#2c56a8]/80" />

				<div className="relative z-10 flex items-center pr-10">
					<div className="rounded-full bg-[#f8f4e9] w-25 h-25 flex justify-center items-center">
						<i className="fa-solid fa-puzzle-piece text-5xl text-[#2c56a8]"></i>
					</div>
				</div>

				<div className="relative z-10 flex justify-between w-full">
					<div className="flex flex-col gap-1 max-w-xl">
						<p className="text-[14px] text-[#ededed]/60">MARI TETAP TERHUBUNG</p>
						<h3 className="font-[montserratalter] text-[24px] text-[#ededed]">
							Jangan Lewatkan Cerita Berikutnya
						</h3>
						<p className="text-[16px] text-[#ededed]">
							Ikuti perjalanan Kutu Kertas dan temukan cerita, bacaan, serta
							kegiatan terbaru dari kami{" "}
						</p>
					</div>

					<div className="flex items-center text-[#ededed] gap-2">
						<p className="text-[16px]">Ikuti kami di :</p>

						{linkSosmed.map((items, index) => {
							return (
								<>
									<div key={index}>
										<a
											href={items.href}
											target="_blank"
											rel="noopener noreferrer"
											className="h-12 w-12 bg-[#f8f4e9] flex justify-center items-center rounded-full duration-300 ease-in-out hover:bg-[#f8f4e9]/80"
										>
											<i
												className={`fa-brands ${items.icon} text-[#2c56a8] text-2xl`}
											></i>
										</a>
									</div>
								</>
							);
						})}
					</div>
				</div>
			</div>
		</>
	);
}

export default CtaKutuKertas;
