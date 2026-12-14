import { cardsDuty } from "@/data/data";

function CardDuty() {
	return (
		<>
			{cardsDuty.map((card, index) => {
				return (
					<div
						className="card h-77.5 w-62.5 rounded-3xl bg-[#121212] shadow-sm"
						key={index}
					>
						<div className="card-body text-[#ededed]">
							<span className="text-[20px]">0{index + 1}</span>

							<h2 className="card-title heading min-h-15 text-[24px]">
								{card.header}
							</h2>

							<p className="text-[18px]">{card.text}</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default CardDuty;
