import { cardContent } from "@/data/data";

function CardOurBelieve() {
	return (
		<>
			{cardContent.map((cards, index) => {
				return (
					<div className="card bg-[#94967e] lg:w-96 md:w-80 shadow-sm" key={index}>
						<div className="card-body text-[#ededed]">
							<i className={`fa-solid ${cards.icon}`}></i>
							<h2 className="card-title">{cards.title}</h2>
							<p>{cards.text}</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default CardOurBelieve;
