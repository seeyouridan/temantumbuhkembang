import { linksCta } from "@/data/data";

function LinkCta() {
	return (
		<>
			{linksCta.map((url, index) => {
				return (
					<a
						href={url.href}
						key={index}
						className="group relative block w-full overflow-hidden rounded-xl"
						target="_blank"
					>
						<div className="absolute inset-0 bg-[linear-gradient(100deg,#b96520,#bd9225)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

						<div className="relative z-10 flex flex-row items-center gap-4 p-2">
							<div className="bg-[#f8f4e9] p-2 text-[#121212] rounded-xl w-15 h-15">
								<div className="flex h-full w-full items-center">
									<i className={`fa-brands ${url.icon} text-4xl`}></i>
								</div>
							</div>

							<div className="flex flex-col justify-center text-left">
								<p>
									<b>{url.text}</b>
								</p>
								<p>{url.username}</p>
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
