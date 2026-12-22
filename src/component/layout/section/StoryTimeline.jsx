import { useRef } from "react";
import { timelineData } from "@/data/data";

import useHorizontalTimeline from "@/hooks/useHorizontalTimeline";
import TimelineItem from "@/component/ui/Timeline";

function StoryTimeline() {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);

	useHorizontalTimeline(sectionRef, trackRef);

	return (
		<section
			ref={sectionRef}
			className="flex min-h-svh flex-col justify-center overflow-hidden py-12 sm:py-20"
		>
			<div className="mb-10 px-6 sm:mb-12 sm:px-10 lg:px-[15%]">
				<div className="flex flex-col gap-4 text-left">
					<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
						PERJALANAN KAMI
					</span>

					<h1 className="heading lg:text-[32px] md:text-[24px] text-[20px]">
						Sebuah Perjalanan Tumbuh Bersama
					</h1>
				</div>
			</div>

			<div className="relative">
				<div className="absolute left-0 right-0 top-2 h-0.5 bg-[#121212]" />

				<div
					ref={trackRef}
					className="flex w-max gap-10 px-6 sm:gap-16 sm:px-10 lg:gap-16 lg:px-[8%]"
				>
					{timelineData.map((item) => (
						<TimelineItem key={item.year} item={item} />
					))}
				</div>
			</div>
		</section>
	);
}

export default StoryTimeline;
