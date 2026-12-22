import { Link } from "react-router-dom";

function InitiativeSection({
	number,
	title,
	text,
	logo,
	to,
	socials,
	reverse = false,
	className = "",
	headingClass = "heading lg:text-[32px] md:text-[24px] text-[20px]",
	buttonClass = "",
}) {
	return (
		<div
			className={`grid grid-cols-1 items-center lg:gap-4 gap-2 py-10 md:grid-cols-2 lg:min-h-80 lg:aspect-[2.8/1] lg:px-[15%] md:px-[12%] px-[10%] lg:py-0 ${className}`}
		>
			<div
				className={`h-40 md:h-64 lg:h-full lg:min-h-0 ${reverse ? "md:order-last" : ""}`}
			>
				<img src={logo} alt={title} className="h-full w-full object-contain" />
			</div>

			<div className="flex flex-col items-center gap-2 text-center lg:items-start lg:text-left md:gap-4 lg:p-10">
				<span className="text-[#121212]/60 lg:text-[16px] md:text-[14px] text-[12px]">
					{number}
				</span>
				<h2 className={headingClass}>{title}</h2>
				<p className="text-base lg:text-[20px] md:text-[16px]">{text}</p>

				<div className="flex gap-4">
					{socials.map(({ icon, url }) => (
						<a
							key={icon}
							href={url}
							target="_blank"
							rel="noreferrer"
							aria-label={`${icon} ${title}`}
							className={`btn h-12 w-12 rounded-full p-0 text-[#ededed] ${buttonClass}`}
						>
							<i className={`fa-brands fa-${icon} text-3xl`}></i>
						</a>
					))}
				</div>

				<Link
					to={to}
					className="text-base lg:text-[20px] hover:underline underline-offset-2"
				>
					Selengkapnya
				</Link>
			</div>
		</div>
	);
}

export default InitiativeSection;
