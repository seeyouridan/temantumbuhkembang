import { pillarActivities } from "@/data/data";

function Philosophy() {
	return (
		<>
			<div className="md:py-20 py-10 items-center">
				<div className="flex flex-col md:gap-4 gap-2 text-center">
					<p className="text-[#ededed]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						02 - HAL YANG KAMI YAKINI
					</p>
					<h1 className="heading-kk lg:text-[32px] md:text-[24px] text-[20px] text-[#ededed]">
						Tiga Tumpuan Kegiatan{" "}
					</h1>
				</div>

				<div className="grid grid-cols-1 gap-x-20 gap-y-16 text-center sm:grid-cols-2 mt-4">
					{pillarActivities.map((items, index) => (
						<article
							key={index}
							className="text-[#ededed] sm:last:col-span-2 sm:last:mx-auto sm:last:max-w-[50%]"
						>
							<h2 className="lg:text-[40px] md:text-[32px] text-[24px] heading-kk">
								{items.title}
							</h2>
							<p className="lg:text-[20px] md:text-[18px] text-[16px] font-[montserratalter-normal]">
								{items.text}
							</p>
						</article>
					))}
				</div>
			</div>
		</>
	);
}

export default Philosophy;
