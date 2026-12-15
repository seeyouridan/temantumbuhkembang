import { cardService } from "@/data/data";

function CardService() {
	return (
		<>
			{cardService.map((cards) => (
				<div className="card w-full bg-[#f8f4e9] rounded-3xl shadow-sm h-50" key={cards.title}>
					<div className="card-body text-[#121212]">
						<i className={`fa-solid ${cards.icon} text-2xl`}></i>
                        <br />
						<h2 className="card-title">{cards.title}</h2>
						<p className="text-[15px]">{cards.text}</p>
					</div>
				</div>
			))}
		</>
	);
}

export default CardService;
