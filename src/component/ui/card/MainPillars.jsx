import { pillars } from "@/data/data";

function MainPillar() {
	return (
		<>
			{pillars.map((items, index) => {
				return (
					<div
						className="card lg:w-67.5 md:w-52 w-full lg:h-56 h-auto rounded-3xl bg-[#ededed] shadow-sm"
						key={index}
					>
						<div className="card-body text-[#121212] text-center md:text-left">
							<i
								className={`fa-solid ${items.icon} lg:text-4xl md:text-2xl text-4xl leading-none text-[#2c56a8] mx-auto md:mx-0`}
							></i>

							<h2 className="card-title heading-kk min-h-15 lg:text-[32px] md:text-[24px] text-[32px] text-[#2c56a8] justify-center md:justify-start">
								{items.title}
							</h2>
							<p className="lg:text-[16px] md:text-[14px] text-[16px]">
								{items.text}
							</p>
						</div>
					</div>
				);
			})}
		</>
	);
}

export default MainPillar;
