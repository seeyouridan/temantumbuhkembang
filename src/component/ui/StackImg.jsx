import { imgStack } from "@/data/data";

function StackImg() {
	return (
		<>
			<div className="stack stack-end size-60 mr-6 sm:size-75 sm:mr-7.5 md:size-90 md:mr-9 lg:size-75 lg:mr-7.5 [&>*:nth-child(2)]:translate-x-[10%]! [&>*:nth-child(2)]:scale-90! [&>*:nth-child(3)]:translate-x-[20%]! [&>*:nth-child(3)]:scale-[0.8]!">
				{imgStack.map((img) => (
					<div key={img.alt} className="card overflow-hidden">
						<img
							src={img.src}
							alt={img.alt}
							className="h-full w-full object-cover"
						/>
					</div>
				))}
			</div>
		</>
	);
}

export default StackImg;
