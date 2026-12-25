function CategoryFilter({ categories, activeCategory, onSelect }) {
	return (
		<div
			className="flex flex-wrap gap-2 sm:gap-5"
			role="group"
			aria-label="Filter kategori galeri"
		>
			{categories.map(({ id, label }) => {
				const isActive = id === activeCategory;
				return (
					<button
						key={id}
						type="button"
						aria-pressed={isActive}
						onClick={() => onSelect(id)}
						className={`cursor-pointer rounded-full border-2 px-6 py-2 text-sm transition duration-200 hover:-translate-y-0.5 hover:brightness-95 sm:px-10 ${
							isActive
								? "border-transparent font-semibold [background:linear-gradient(#f8f4e9,#f8f4e9)_padding-box,linear-gradient(100deg,#b96520,#bd9225)_border-box]"
								: "border-[#121212] bg-[#f8f4e9] text-[#121212]"
						}`}
					>
						<span
							className={
								isActive
									? "bg-[linear-gradient(100deg,#b96520,#bd9225)] bg-clip-text text-transparent"
									: ""
							}
						>
							{label}
						</span>
					</button>
				);
			})}
		</div>
	);
}

export default CategoryFilter;
