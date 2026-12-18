import CardProgram from "@/component/ui/card/CardProgram";

function OurProgram() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#ededed]/60">BENTUK LAYANAN</span>
					<h1 className="heading">
						Ruang Untuk Belajar, Berbagi, Dan Bertumbuh.
					</h1>
					<p className="text-[#ededed] text-[20px]">
						Berbagai bentuk kegiatan yang dikembangkan untuk mendukung kesehatan
						dan kesejahteraan masyarakat.
					</p>
				</div>
			</div>

			<div className="flex flex-wrap gap-8 justify-center">
				<CardProgram />
			</div>
		</>
	);
}

export default OurProgram;
