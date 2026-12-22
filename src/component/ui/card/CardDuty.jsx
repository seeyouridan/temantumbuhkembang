import { cardsDuty } from "@/data/data";

function CardDuty() {
	return (
		<>
			{cardsDuty.map((card, index) => {
				return (
					<div
						className="card w-full rounded-3xl bg-[#121212] shadow-sm lg:h-77.5 lg:w-62.5"
						key={index}
					>
						<div className="card-body p-5 text-[#ededed] lg:p-6">
							<span className="text-base lg:text-[20px]">0{index + 1}</span>

							<h2 className="card-title heading text-[20px] md:min-h-15 lg:text-[24px]">
								{card.header}
							</h2>

							<p className="text-[15px] lg:text-[18px]">{card.text}</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default CardDuty;
