import { useEffect, useRef } from "react";

const buttonClass =
	"absolute cursor-pointer rounded-full bg-white/15 size-11 text-2xl text-white hover:bg-white/30";

export default function LightBox({ image, onClose, onNext, onPrev }) {
	const dialogRef = useRef(null);

	useEffect(() => {
		dialogRef.current.showModal();
		document.body.style.overflow = "hidden"; // kunci scroll di belakang

		return () => {
			document.body.style.overflow = "";
		};
	}, []);

	const handleKeyDown = (e) => {
		if (e.key === "ArrowRight") onNext();
		if (e.key === "ArrowLeft") onPrev();
	};

	return (
		<dialog
			ref={dialogRef}
			onClose={onClose} // termasuk saat tekan Esc
			onKeyDown={handleKeyDown}
			className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/90"
		>
			<div
				className="flex h-full items-center justify-center p-4 sm:px-20"
				onClick={(e) => e.target === e.currentTarget && onClose()}
			>
				<img
					src={image.src}
					alt={image.alt}
					className="max-h-full max-w-full object-contain"
				/>
			</div>

			<button
				type="button"
				aria-label="Tutup"
				onClick={onClose}
				className={`${buttonClass} top-4 right-4`}
			>
				×
			</button>
			<button
				type="button"
				aria-label="Sebelumnya"
				onClick={onPrev}
				className={`${buttonClass} bottom-4 left-4 sm:bottom-1/2`}
			>
				‹
			</button>
			<button
				type="button"
				aria-label="Berikutnya"
				onClick={onNext}
				className={`${buttonClass} right-4 bottom-4 sm:bottom-1/2`}
			>
				›
			</button>
		</dialog>
	);
}
