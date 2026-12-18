import CardService from "@/component/ui/card/CardService";
import MethodList from "@/component/ui/MethodList";

function OurService() {
	return (
		<>
			<div className="grid grid-flow-col grid-rows-2 gap-24 py-20">
				<div className="row-span-2">
					<div className="text-left flex flex-col gap-4">
						<span className="text-[#ededed]/60">PROGRAM KAMI</span>
						<h1 className="heading">Empat Ruang Untuk Bertumbuh</h1>
					</div>

					<div className="grid grid-cols-2 gap-4 pt-8">
						<CardService />
					</div>
				</div>

				<div className="row-span-2 items-center justify-center flex">
					<div className="text-left flex flex-col gap-4 border bg-[#f8f4e9] p-8 rounded-3xl">
						<span className="text-[#121212]/60">METODE PENDEKATAN</span>
						<h1 className="heading text-2xl">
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
