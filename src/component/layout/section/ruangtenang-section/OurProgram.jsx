import CardProgram from "@/component/ui/card/CardProgram";

function OurProgram() {
	return (
		<>
			<div className="md:pt-20 lg:pb-20 pt-10 pb-10 flex flex-col gap-8">
				<div className="text-center flex flex-col md:gap-4 gap-2">
					<span className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						BENTUK LAYANAN
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Ruang Untuk Belajar, Berbagi, Dan Bertumbuh.
					</h1>
					<p className="text-[#ededed] lg:text-[20px] md:text-[16px] text-[14px]">
						Berbagai bentuk kegiatan yang dikembangkan untuk mendukung kesehatan
						dan kesejahteraan masyarakat.
					</p>
				</div>
			</div>

			<div className="flex flex-wrap lg:gap-8 md:gap-6 gap-4 justify-center">
				<CardProgram />
			</div>
		</>
	);
}

export default OurProgram;
