import { articles } from "@/data/journalData";

import headingImg from "@/assets/images/stock-img/img8.jpg";
import { Link } from "react-router-dom";

function CardArticle() {
	return (
		<>
			{articles.map((items, index) => {
				return (
					<div key={index}>
						<Link
							to={items.path}
							className="block transition-transform duration-300 ease-in-out hover:scale-110"
						>
							<div className="card bg-[#f8f4e9] w-60 h-full shadow-sm border-2 border-[#2c56a8] rounded-3xl">
								<figure>
									<img
										src={headingImg}
										alt="Heading"
										className="object-cover w-full"
									/>
								</figure>
								<div className="card-body">
									<div className="badge bg-[#2c56a8] text-[#ededed] rounded-full">
										{items.category}
									</div>

									<h2 className="card-title">
										<span className="line-clamp-1">{items.title}</span>
									</h2>

									<p className="line-clamp-2">{items.desc}</p>

									<div className="text-[#121212]/60">
										<small>
											{items.date} - {items.month} - {items.year}
										</small>
									</div>
								</div>
							</div>
						</Link>
					</div>
				);
			})}
		</>
	);
}

export default CardArticle;
