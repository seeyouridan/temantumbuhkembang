import { Link } from "react-router-dom";
import { cards } from "@/data/data"

function CardCommunity() {
	return (
		<>
			{cards.map((card, index) => {
				return (
					<div key={index}>
						<Link
							to={card.path}
							className="block transition-transform duration-300 ease-in-out hover:scale-110"
						>
							<div className="card p-4 h-92 max-w-72 flex flex-col gap-4 bg-[#f8f4e9] border border-[#121212] rounded-3xl md:my-0 my-8">
								<div className="grid grid-cols-2">
									<img
										src={card.img}
										alt={card.header}
										className="h-20 rounded-full border border-[#121212]"
									/>
									<p className="text-right flex items-center justify-end mr-5">
										0{index + 1}
									</p>
								</div>

								<div className="flex flex-col gap-4 h-full">
									<h1 className="heading text-2xl">{card.header}</h1>
									<p className="text-[#121212] text-[16px]">{card.text}</p>
									<p className="text-[#121212]/60 mt-auto">
										Kenali lebih lanjut{" "}
										<i className="fa-solid fa-arrow-right-long"></i>
									</p>
								</div>
							</div>
						</Link>
					</div>
				);
			})}
		</>
	);
}

export default CardCommunity;
