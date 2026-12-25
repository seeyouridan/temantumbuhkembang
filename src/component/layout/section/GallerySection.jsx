import { useGalleryCategory } from "@/hooks/useGalleryCategory";
import { useGalleryImages } from "@/hooks/useGalleryImages";
import { useLightBox } from "@/hooks/useLightBox";

import { CATEGORIES } from "@/lib/gallery/galleryImages";
import { getSpanClasses } from "@/lib/gallery/galleryLayout";

import LightBox from "@/component/ui/LightBox";
import CategoryFilter from "@/component/ui/CategoryFilter";
import GalleryImage from "@/component/ui/GalleryImage";
import LoadMoreButton from "@/component/ui/LoadMoreButton";

function GallerySection() {
	const { activeCategory, setCategory } = useGalleryCategory();
	const { visibleImages, hasMore, loadMore } = useGalleryImages(activeCategory);
	const spanClasses = getSpanClasses(visibleImages.length);
	const lightbox = useLightBox(visibleImages.length);

	return (
		<section className="mx-auto w-full max-w-7xl py-10 lg:py-20">
			<CategoryFilter
				categories={CATEGORIES}
				activeCategory={activeCategory}
				onSelect={setCategory}
			/>

			{visibleImages.length === 0 ? (
				<p className="py-20 text-center text-neutral-500">
					Belum ada dokumentasi untuk kategori ini.
				</p>
			) : (
				<div className="relative mt-8 lg:mt-14">
					<div className="grid auto-rows-40 grid-cols-2 gap-3 sm:auto-rows-50 sm:grid-cols-3 md:auto-rows-65 md:gap-5 lg:auto-rows-80 lg:gap-8 xl:gap-10">
						{visibleImages.map((image, index) => (
							<GalleryImage
								key={image.id}
								src={image.src}
								alt={image.alt}
								className={spanClasses[index]}
								onClick={() => lightbox.open(index)}
							/>
						))}
					</div>

					{/* Efek pudar sebagai tanda masih ada gambar lain */}
					{hasMore && (
						<div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#ededed] to-transparent" />
					)}
				</div>
			)}

			{hasMore && (
				<div className="mt-8 flex justify-center">
					<LoadMoreButton onClick={loadMore} />
				</div>
			)}

			{lightbox.index !== null && (
				<LightBox
					image={visibleImages[lightbox.index]}
					onClose={lightbox.close}
					onNext={lightbox.next}
					onPrev={lightbox.prev}
				/>
			)}
		</section>
	);
}

export default GallerySection;
