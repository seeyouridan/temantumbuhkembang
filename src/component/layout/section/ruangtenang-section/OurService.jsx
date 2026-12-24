import CardService from "@/component/ui/card/CardService";
import MethodList from "@/component/ui/MethodList";

function OurService() {
	return (
		<>
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
				<div>
					<div className="text-left flex flex-col gap-2 md:gap-4">
						<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							PROGRAM KAMI
						</span>
						<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
							Empat Ruang Untuk Bertumbuh
						</h1>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 md:pt-8">
						<CardService />
					</div>
				</div>

				<div className="flex items-center justify-center">
					<div className="w-full text-left flex flex-col gap-4 border bg-[#f8f4e9] text-[#121212] p-5 sm:p-8 rounded-3xl">
						<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							METODE PENDEKATAN
						</span>
						<h1 className="heading text-xl sm:text-2xl">
							Pendekatan Yang Humanis Dan Holistik
						</h1>
						<MethodList />
					</div>
				</div>
			</div>
		</>
	);
}

export default OurService;
