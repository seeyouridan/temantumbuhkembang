import { founders } from "@/data/data";

import FounderCard from "@/component/ui/card/FounderCard";

function FounderAbout() {
	return (
		<>
			<div className="md:py-20 py-10 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						ORANG DIBALIK TEMAN TUMBUH KEMBANG
					</span>
					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Kenali Para Pendiri Kami
					</h1>
				</div>
			</div>

			<div className="relative m-auto grid max-w-3xl grid-cols-1 gap-14 sm:grid-cols-2 sm:gap-8">
				<div className="absolute left-[25%] right-[25%] top-1/2 hidden -translate-y-1/2 border-t-2 border-dotted border-[#121212] opacity-50 sm:block" />
				{founders.map((founder) => (
					<div
						key={founder.role}
						className="relative flex items-center sm:min-h-122.5"
					>
						<div className="w-full">
							<FounderCard {...founder} />
						</div>
					</div>
				))}
			</div>
		</>
	);
}

export default FounderAbout;
