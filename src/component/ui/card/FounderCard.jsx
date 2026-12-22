import { useState } from "react";

const SZ = "min(240px, 62vw)";
const EASE = "650ms cubic-bezier(.2,.8,.2,1)";

function FounderCard({ role, name, quote, handle, image, instagram }) {
	const [open, setOpen] = useState(false);

	return (
		<div className="flex justify-center">
			<div
				role="button"
				tabIndex={0}
				aria-expanded={open}
				aria-label={`${role}: ${name}`}
				onPointerEnter={(e) => {
					if (e.pointerType === "mouse") setOpen(true);
				}}
				onPointerLeave={(e) => {
					if (e.pointerType === "mouse") setOpen(false);
				}}
				onPointerUp={(e) => {
					if (e.pointerType !== "mouse") {
						setOpen((prev) => !prev);
					}
				}}
				onKeyDown={(e) => {
					if (e.key === "Enter" || e.key === " ") {
						e.preventDefault();
						setOpen((prev) => !prev);
					}
				}}
				className="relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#121212] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ededed]"
				style={{
					width: open ? "min(340px, 100%)" : SZ,
					height: open ? 470 : SZ,
					transition: `width ${EASE}, height ${EASE}`,
					borderRadius: open ? 22 : 999,
				}}
			>
				{/* Decorative circle */}
				<div
					className="pointer-events-none absolute -inset-2 animate-ttkspin rounded-full border border-dashed border-[#121212]"
					style={{
						opacity: open ? 0 : 0.6,
						transform: open ? "scale(1.05)" : "rotate(0)",
						transition: "opacity .4s, transform .6s",
					}}
				/>

				{/* Role */}
				<span
					className="absolute -bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-[#f8f4e9] px-4 py-2 rounded-3xl text-xl border border-[#121212]"
					style={{
						opacity: open ? 0 : 1,
						transition: "opacity .3s",
					}}
				>
					{role}
				</span>

				{/* Card */}
				<div
					className="absolute inset-0 flex flex-col overflow-hidden border border-[#121212] bg-[#ededed]"
					style={{
						borderRadius: open ? 22 : 999,
						transition: `border-radius ${EASE}, box-shadow ${EASE}`,
						boxShadow: open ? "7px 7px 0 #121212" : "0 0 0 #121212",
					}}
				>
					{/* Photo */}
					<div
						className="flex flex-none items-center justify-center bg-[repeating-linear-gradient(45deg,transparent_0_10px,#dcdcdc_10px_11px)] text-[#6b6b6b]"
						style={{
							height: open ? 250 : SZ,
							transition: `height ${EASE}`,
							borderBottom: open
								? "1px solid #121212"
								: "1px solid transparent",
						}}
					>
						{image ? (
							<img
								src={image}
								alt={name}
								className="h-full w-full object-cover object-[10%_20%]"
							/>
						) : (
							<span className="text-2xl">foto</span>
						)}
					</div>

					{/* Information */}
					<div
						className="flex flex-1 flex-col p-5 gap-2"
						style={{
							opacity: open ? 1 : 0,
							transform: open ? "none" : "translateY(14px)",
							transition: "opacity .45s, transform .45s",
							transitionDelay: open ? "280ms" : "0ms",
						}}
					>
						<span className="leading-none text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
							{role}
						</span>
						<h1 className="heading lg:text-2xl md:text-xl text-[18px]">
							{name}
						</h1>
						<p className="flex-1 lg:text-[20px] text-[16px] leading-snug">
							“{quote}”
						</p>

						{instagram && (
							<div className="flex items-center gap-2">
								<i className="fa-brands fa-instagram text-xl"></i>
								<a
									href={instagram}
									target="_blank"
									rel="noopener noreferrer"
									tabIndex={open ? 0 : -1}
									onClick={(e) => e.stopPropagation()}
									onPointerUp={(e) => e.stopPropagation()}
									className="inline-flex items-center text-sm leading-none hover:underline underline-offset-4"
								>
									{handle}
								</a>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

export default FounderCard;
