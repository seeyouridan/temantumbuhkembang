export default function GalleryImage({ src, alt, className = "", onClick }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className={`cursor-zoom-in overflow-hidden bg-neutral-200 ${className}`}
		>
			<img
				src={src}
				alt={alt}
				loading="lazy"
				decoding="async"
				className="h-full w-full object-cover"
			/>
		</button>
	);
}
