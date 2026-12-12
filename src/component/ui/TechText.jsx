import useTechText from "@/hooks/useTechText";

function TechText({
	text = "TEMAN TUMBUH KEMBANG",
	className = "",
}) {
	const { containerRef, canvasRef } = useTechText(text);

	return (
		<div ref={containerRef} className={`relative w-full ${className}`}>
			<canvas
				ref={canvasRef}
				className="block h-full w-full"
				aria-hidden="true"
			/>

			<span className="sr-only">{text}</span>
		</div>
	);
}

export default TechText;