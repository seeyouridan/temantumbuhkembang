import CardOurBelieve from "@/component/ui/CardOurBelieve";

function OurBelieve() {
	return (
		<>
			<div
				id="section-landing"
				className="px-[9%] py-20 bg-[#f8f4e9] rounded-3xl border border-[#121212]"
			>
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">APA YANG KAMI YAKINI</span>
					<h1 className="heading">Nilai Yang Menjadi Landasan</h1>
					<p className="text-[#121212] text-[20px]">
						Prinsip yang hadir dalam setiap langkah dan kegiatan Ruang Tenang.
					</p>
				</div>

				<div className="pt-20 flex flex-row justify-center gap-10 flex-wrap">
					<CardOurBelieve />
				</div>
			</div>
		</>
	);
}

export default OurBelieve;
