import { cardsName } from "@/data/data";

function CardKutuKertas() {
	return (
		<>
			{cardsName.map((cards, index) => {
				return (
					<div
						className="card w-75 h-57.5 bg-[#ededed] card-md shadow-sm"
						key={index}
					>
						<div className="card-body gap-4">
							<div className="w-15 h-15 bg-[#2c56a8] rounded-full flex justify-center items-center m-auto">
								<i
									className={`fa-solid ${cards.icon} text-[25px] text-[#ededed]`}
								></i>
							</div>
							<h2 className="card-title text-[montserratalter] justify-center">
								{cards.title}
							</h2>
							<p className="text-center">{cards.text}</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default CardKutuKertas;
