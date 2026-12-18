import { useLanyard } from "@/hooks/useLanyard";
import { CARD_H, CARD_W, STRAP_W } from "@/lib/lanyard/config";

function Lanyard({ foto, alt = "Kartu pendiri" }) {
	const { rootRef, pathRef, cardRef, cardHandlers } = useLanyard();

	return (
		<div
			ref={rootRef}
			className="pointer-events-none absolute inset-0 z-10 select-none [clip-path:inset(0_-100vw_-100vh_-100vw)]"
		>
			<svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
				<path
					ref={pathRef}
					fill="none"
					stroke="#121212"
					strokeWidth={STRAP_W}
					strokeLinejoin="round"
				/>
			</svg>

			<div
				ref={cardRef}
				{...cardHandlers}
				className="pointer-events-auto absolute left-0 top-0 cursor-grab touch-none will-change-transform active:cursor-grabbing"
				style={{
					width: CARD_W,
					height: CARD_H,
					marginLeft: -CARD_W / 2,
					marginTop: -CARD_H / 2,
				}}
			>
				{/* klip */}
				<div className="absolute -top-3.5 left-1/2 z-10 h-7 w-12 -translate-x-1/2 rounded-md border border-[#121212]/40 bg-[#f4f4f2] shadow-sm" />

				<div className="h-full w-full overflow-hidden rounded-2xl border border-[#121212]/40 bg-white shadow-[0_20px_40px_-12px_rgba(0,0,0,0.35)]">
					<img
						src={foto}
						alt={alt}
						draggable={false}
						className="h-full w-full object-cover object-top"
					/>
				</div>
			</div>
		</div>
	);
}

export default Lanyard;
