import { cardProgram } from "@/data/data";

function CardProgram() {
	return (
		<>
			{cardProgram.map((cards, index) => (
				<div
					className="card bg-[#f8f4e9] rounded-3xl shadow-sm md:h-52 h-auto md:w-50 w-full"
					key={index}
				>
					<div className="card-body text-[#121212] text-center md:text-left">
						<i
							className={`fa-solid ${cards.icon} text-4xl text-[#94967e] mx-auto md:mx-0`}
						></i>
						<h2 className="card-title justify-center md:justify-start min-h-15 text-[20px]">
							{cards.title}
						</h2>
						<p className="text-[12px]">{cards.text}</p>
					</div>
				</div>
			))}
		</>
	);
}

export default CardProgram;
