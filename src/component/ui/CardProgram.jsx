import { cardProgram } from "@/data/data";

function CardProgram() {
	return (
		<>
			{cardProgram.map((cards, index) => (
				<div
					className="card bg-[#f8f4e9] rounded-3xl shadow-sm h-52 w-50"
					key={index}
				>
					<div className="card-body text-[#121212]">
						<i className={`fa-solid ${cards.icon} text-4xl text-[#94967e]`}></i>
						<h2 className="card-title min-h-15 text-[20px]">{cards.title}</h2>
						<p className="text-[12px]">{cards.text}</p>
					</div>
				</div>
			))}
		</>
	);
}

export default CardProgram;
