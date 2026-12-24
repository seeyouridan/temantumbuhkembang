import { colabCard } from "@/data/data";

function CardColab() {
    return (
        <>
            {colabCard.map((icons, index) => {
				return (
					<div
						className="card h-auto lg:w-100 md:w-80 w-full shadow-sm pt-6.5 bg-[#f8f4e9] rounded-3xl border border-[#121212]"
						key={index}
					>
						<div className="m-auto flex items-center justify-center">
							<i
								className={`fa-solid ${icons.icon} md:text-5xl text-2xl leading-none text-[#94967e]`}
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

export default CardColab;