import { pillarActivities } from "@/data/data";

function Philosophy() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="flex flex-col gap-4 text-center">
					<p className="text-[14px] text-[#ededed]/60">
						02 - HAL YANG KAMI YAKINI
					</p>
					<h1 className="heading-kk text-[32px] text-[#ededed]">
						Tiga Tumpuan Kegiatan{" "}
					</h1>
				</div>

				<div className="grid grid-cols-1 gap-x-20 gap-y-16 text-center sm:grid-cols-2 mt-4">
					{pillarActivities.map((items, index) => (
						<article
							key={index}
							className="text-[#ededed] sm:last:col-span-2 sm:last:mx-auto sm:last:max-w-[50%]"
						>
							<h2 className="text-[40px] heading-kk">{items.title}</h2>
							<p className="text-[20px] font-[montserratalter-normal]">{items.text}</p>
						</article>
					))}
				</div>
			</div>
		</>
	);
}

export default Philosophy;
