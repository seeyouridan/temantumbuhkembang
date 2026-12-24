import { iconCard } from "@/data/data";

function CardBackground() {
	return (
		<>
			{iconCard.map((icons, index) => {
				return (
					<div
						className="card bg-[#f8f4e9] lg:w-50 w-34 lg:h-50 h-40 shadow-sm pt-6.5 border border-[#121212]"
						key={index}
					>
						<div className="m-auto flex lg:h-20 h-15 lg:w-20 w-15 items-center justify-center rounded-full bg-[#94967e]">
							<i
								className={`fa-solid ${icons.icon} lg:text-5xl text-2xl leading-none text-[#ededed]`}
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
