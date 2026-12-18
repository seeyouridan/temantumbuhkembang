import { FADE } from "@/lib/carousel/config";
import { useCarousel } from "@/hooks/useCarousel";

/**
 * UI saja. Semua logika ada di useCarousel.
 * images: [{ src, alt }]
 * speed: slide per detik (0.35 = satu slide tiap ~3 detik)
 */

function PhotoCarousel({ images, speed, className = "" }) {
	const {
		wrapRef,
		setItemRef,
		slides,
		goTo,
		size,
		height,
		perspective,
		hoverHandlers,
	} = useCarousel({ images, speed });

	return (
		<div ref={wrapRef} className={`w-full ${className}`} {...hoverHandlers}>
			<div
				className="overflow-hidden"
				style={{ height, maskImage: FADE, WebkitMaskImage: FADE }}
			>
				<div className="relative h-full" style={{ perspective }}>
					{slides.map((img, i) => (
						<div
							key={i}
							ref={setItemRef(i)}
							onClick={() => goTo(i)}
							role="img"
							aria-label={img.alt || `Foto ${i + 1}`}
							className="absolute left-1/2 top-1/2 cursor-pointer overflow-hidden rounded-lg will-change-transform"
							style={{
								width: size,
								height: size,
								marginLeft: -size / 2,
								marginTop: -size / 2,
							}}
						>
							<img
								src={img.src}
								alt=""
								draggable={false}
								className="size-full object-cover"
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default PhotoCarousel;
