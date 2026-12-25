function GalleryImage({ src, alt, className = "" }) {
	return (
		<figure className={`overflow-hidden bg-neutral-200 ${className}`}>
			<img
				src={src}
				alt={alt}
				loading="lazy"
				decoding="async"
				className="h-full w-full object-cover"
			/>
		</figure>
	);
}

export default GalleryImage;
