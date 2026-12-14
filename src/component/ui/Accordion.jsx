import { items } from "@/data/data";

function Accordion() {
	return (
		<>
			<div className="pt-5 pb-20">
				{items.map((item, index) => {
					return (
						<details
							className="collapse collapse-plus bg-[#f8f4e9] border border-[#121212] my-2"
							name="my-accordion-det-1"
							key={index}
						>
							<summary className="collapse-title font-semibold">
								{item.summary}
							</summary>
							<div className="collapse-content text-sm text-justify">{item.text}</div>
						</details>
					);
				})}
			</div>
		</>
	);
}

export default Accordion;
