import { pillars } from "@/data/data";

function MainPillar() {
	return (
		<>
			{pillars.map((items, index) => {
				return (
					<div
						className="card w-67.5 h-56 rounded-3xl bg-[#ededed] shadow-sm"
						key={index}
					>
						<div className="card-body text-[#121212]">
							<i
								className={`fa-solid ${items.icon} text-4xl leading-none text-[#2c56a8]`}
							></i>

							<h2 className="card-title heading-kk min-h-15 text-[32px] text-[#2c56a8]">
								{items.title}
							</h2>
							<p className="text-[16px]">{items.text}</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default MainPillar;
