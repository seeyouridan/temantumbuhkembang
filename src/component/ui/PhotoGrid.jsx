import Photo from "./Photo.jsx";

function PhotoGrid({
	photos,
	className = "",
	fade = false,
	mosaic = false,
	onPhoto,
}) {
	return (
		<div
			className={`relative grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-8 ${className}`}
		>
			{photos.map((photo, index) => {
				const { file, alt, mask } =
					typeof photo === "string"
						? { file: photo, alt: `Dokumentasi kegiatan ${index + 1}` }
						: photo;
				const span = mosaic && (index === 0 || index === 6);
				const classes = `relative block min-w-0 ${span ? "sm:col-span-2" : ""}`;
				const picture = (
					<Photo
						file={file}
						alt={alt}
						mask={mask}
						className={`${
							mosaic
								? "aspect-[1/1.1] sm:aspect-auto sm:h-[clamp(160px,22vw,320px)]"
								: "aspect-[.87]"
						}`}
					/>
				);

				return onPhoto ? (
					<button
						key={file}
						type="button"
						className={classes}
						onClick={() => onPhoto({ file, alt })}
						aria-label={`Perbesar: ${alt}`}
					>
						{picture}
					</button>
				) : (
					<div className={classes} key={file}>
						{picture}
					</div>
				);
			})}
			{fade && (
				<div
					aria-hidden="true"
					className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] bg-linear-to-t from-[#ededed] via-[#ededed]/70 to-transparent"
				/>
			)}
		</div>
	);
}

export default PhotoGrid;
