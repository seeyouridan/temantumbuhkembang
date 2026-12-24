import { linksCta } from "@/data/data";

function LinkCta() {
	return (
		<>
			{linksCta.map((url, index) => {
				return (
					<a
						href={url.href}
						key={index}
						className="group relative block w-full overflow-hidden rounded-xl md:mt-0 mt-2"
						target="_blank"
					>
						<div className="absolute inset-0 bg-[linear-gradient(100deg,#b96520,#bd9225)] md:opacity-0 opacity-100 transition-opacity duration-200 group-hover:opacity-100" />

						<div className="relative z-10 flex flex-row items-center md:gap-4 gap-2 p-2">
							<div className="bg-[#f8f4e9] p-2 text-[#121212] rounded-xl w-15 h-15 md:flex hidden">
								<div className="flex h-full w-full items-center">
									<i className={`fa-brands ${url.icon} text-4xl`}></i>
								</div>
							</div>

							<div className="flex flex-col justify-center text-left">
								<p className="md:text-[16px] text-[14px]">
									<b>{url.text}</b>
								</p>
								<p className="md:text-[16px] text-[12px]">{url.username}</p>
							</div>

							<div className="ml-auto p-4">
								<i className="fa-solid fa-arrow-right-long -rotate-45"></i>
							</div>
						</div>
					</a>
				);
			})}
		</>
	);
}

export default LinkCta;
