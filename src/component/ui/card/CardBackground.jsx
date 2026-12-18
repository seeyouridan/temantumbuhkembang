import { iconCard } from "@/data/data";

function CardBackground() {
	return (
		<>
			{iconCard.map((icons, index) => {
				return (
					<div
						className="card bg-[#f8f4e9] w-50 h-50 shadow-sm pt-6.5 border border-[#121212]"
						key={index}
					>
						<div className="m-auto flex h-25 w-25 items-center justify-center rounded-full bg-[#94967e]">
							<i
								className={`fa-solid ${icons.icon} text-5xl leading-none text-[#ededed]`}
							></i>
						</div>
						<div className="card-body items-center text-center">
							<h2 className="card-title">{icons.header}</h2>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default CardBackground;
