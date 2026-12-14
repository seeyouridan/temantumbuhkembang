import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useHorizontalTimeline(sectionRef, trackRef) {
	useEffect(() => {
		const section = sectionRef.current;
		const track = trackRef.current;

		if (!section || !track) return;

		const ctx = gsap.context(() => {
			const getScrollAmount = () =>
				Math.max(0, track.scrollWidth - window.innerWidth);

			const horizontalTween = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: () => `+=${getScrollAmount() + window.innerHeight * 1.4}`,
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true,
				},
			});

			horizontalTween.to(
				{},
				{
					duration: 0.5,
				},
			);

			horizontalTween.to(track, {
				x: () => -getScrollAmount(),
				ease: "none",
				duration: 1,
			});

			horizontalTween.to(
				{},
				{
					duration: 0.5,
				},
			);
		}, section);

		return () => ctx.revert();
	}, [sectionRef, trackRef]);
}
