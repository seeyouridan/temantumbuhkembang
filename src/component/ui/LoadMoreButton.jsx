function LoadMoreButton({ onClick }) {
	return (
		<button
			type="button"
			onClick={onClick}
			className="btn rounded-full border-0 bg-linear-to-r from-[#D57A2A] to-[#D4A836] px-10 text-white hover:brightness-105"
		>
			Selengkapnya
		</button>
	);
}

export default LoadMoreButton;
