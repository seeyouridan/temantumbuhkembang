function TimelineItem({ item }) {
	return (
		<article className="relative w-[85vw] min-w-70 max-w-95 pt-8 lg:w-[min(30vw,380px)]">
			<span className="absolute left-0 top-0 z-10 h-5 w-5 rounded-full border-2 border-[#121212] bg-[#ededed]" />

			<h2 className="mb-2 text-5xl font-bold">{item.year}</h2>

			<span className="mb-3 block text-sm text-[#121212]/60">
				· {item.subtitle} ·
			</span>

			<h3 className="mb-2 text-base font-semibold leading-snug">
				{item.title}
			</h3>

			<p className="text-sm leading-relaxed text-justify">
				{item.description}
			</p>
		</article>
	);
}

export default TimelineItem;
