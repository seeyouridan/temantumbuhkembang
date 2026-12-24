import { methods } from "@/data/data";

function MethodList() {
	return (
		<ol className="flex flex-col">
			{methods.map((item, index) => {
				const isLast = index === methods.length - 1;
				return (
					<li key={item.title} className="flex gap-3 sm:gap-4">
						<div className="flex flex-col items-center">
							<span className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[#94967e] text-base sm:text-xl font-semibold text-[#ededed]">
								{index + 1}
							</span>
							{!isLast && (
								<span className="my-1 w-0 flex-1 border-l-2 border-dotted border-[#121212] min-h-4" />
							)}
						</div>

						<div className={`min-w-0 flex-1 ${isLast ? "" : "pb-4"}`}>
							<h3 className="text-lg sm:text-xl leading-tight">{item.title}</h3>
							<p className="text-sm text-[#121212]/70">{item.text}</p>
						</div>
					</li>
				);
			})}
		</ol>
	);
}

export default MethodList;
