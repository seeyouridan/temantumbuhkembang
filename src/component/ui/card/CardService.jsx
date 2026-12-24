import { cardService } from "@/data/data";

function CardService() {
	return (
		<>
			{cardService.map((cards, index) => (
				<div
					className="card w-full h-full bg-[#f8f4e9] rounded-3xl shadow-sm"
					key={cards.title}
				>
					<div className="card-body p-5 md:p-6 text-[#121212] flex flex-col gap-3 md:gap-4">
						<div className="flex items-center justify-between">
							<i
								className={`fa-solid ${cards.icon} text-2xl text-[#94967e]`}
							></i>
							<span className="text-xl leading-none">0{index + 1}</span>
						</div>
						<h2 className="card-title text-lg md:text-xl">{cards.title}</h2>
						<p className="text-sm">{cards.text}</p>
					</div>
				</div>
			))}
		</>
	);
}

export default CardService;
