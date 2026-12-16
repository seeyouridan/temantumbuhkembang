import CardColab from "@/component/ui/CardColab";

function ColabSection() {
	return (
		<>
			<div className="pt-20 flex flex-col gap-8">
				<div className="flex flex-col gap-4">
					<span className="text-[#121212]/60">MARI BERKOLABORASI</span>
					<h1 className="heading">Bertumbuh Lebih Baik, Bersama</h1>
					<p className="text-[20px]">
						Kami terbuka untuk membangun kolaborasi bersama berbagai pihak dalam
						menghadirkan edukasi, pendampingan, dan kegiatan pemberdayaan
						masyarakat.
					</p>
				</div>

                <div className="flex flex-wrap gap-8 justify-center">
                    <CardColab />
                </div>
			</div>
		</>
	);
}

export default ColabSection;
