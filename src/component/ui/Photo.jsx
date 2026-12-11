import { useState } from "react";

function Photo({
	file,
	alt = "",
	className = "",
	imgClass = "",
	eager = false,
	mask,
	children,
}) {
	const [failed, setFailed] = useState(false);

	return (
		<div className={`relative overflow-hidden ${className}`}>
			{failed || !file ? (
				<span className="absolute inset-0 grid place-items-center bg-stone-200 p-3 text-center text-sm text-ink">
					{alt || "Gambar tidak tersedia"}
				</span>
			) : (
				<img
					src={file}
					alt={alt}
					loading={eager ? "eager" : "lazy"}
					onError={() => setFailed(true)}
					className={`absolute inset-0 size-full object-cover ${imgClass}`}
					style={
						mask
							? {
									maskImage: `url("${mask}")`,
									maskSize: "100% 100%",
									maskRepeat: "no-repeat",
									maskPosition: "center",
									WebkitMaskImage: `url("${mask}")`,
									WebkitMaskSize: "100% 100%",
									WebkitMaskRepeat: "no-repeat",
									WebkitMaskPosition: "center",
								}
							: undefined
					}
				/>
			)}
			{children}
		</div>
	);
}

export default Photo;
