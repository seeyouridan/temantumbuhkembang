import { imgStack } from "@/data/data";

function StackImg() {
	return (
		<>
			<div className="stack stack-end mx-8 size-75 [&>*:nth-child(2)]:translate-x-[10%]! [&>*:nth-child(2)]:scale-90! [&>*:nth-child(3)]:translate-x-[20%]! [&>*:nth-child(3)]:scale-[0.8]!">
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
