import { useState } from "react";
import { Link } from "react-router-dom";

import NavItem from "@/component/ui/NavItem";

const links = [
	{ name: "Beranda", path: "/" },
	{ name: "Tentang", path: "/tentang-kami" },
	{ name: "Komunitas", path: "/inisiatif-kami" },
	{ name: "Galeri", path: "/galeri-foto" },
];

function Navbar() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<nav className="fixed top-0 left-0 w-full z-999 will-change-transform py-4 md:py-10 lg:py-12 px-4 md:px-[15%] lg:px-[15%]">
			<div
				className={`flex justify-between items-center bg-[#121212]/50 backdrop-blur-md pl-4 pr-4 py-4 transition-all ease-in-out ${isOpen ? "rounded-t-3xl rounded-b-none" : "rounded-t-[50px] rounded-b-[50px]"}`}
			>
				<div className="flex gap-4">
					<Link href="/">
						<img src="/logo-1.png" className="h-12 rounded-full" alt="icon" />
					</Link>

					<span className="font-bold text-[#ededed] md:hidden hidden">
						Teman <br /> Tumbuh Kembang
					</span>
				</div>

				<div className="hidden lg:flex gap-6 justify-center items-center">
					<NavItem />

					<a
						href="/#hubungi-kami"
						className="btn text-[#ededed] p-1 lg:p-3 rounded-3xl lg:text-[16px] text-xs"
					>
						Hubungi Kami{" "}
						<i className="fa-solid fa-arrow-right-long text-md -rotate-45"></i>
					</a>
				</div>

				<button
					onClick={() => setIsOpen(!isOpen)}
					className="lg:hidden text-2xl text-[#ededed]"
				>
					{isOpen ? (
						<i className="fa-solid fa-xmark"></i>
					) : (
						<i className="fa-solid fa-bars"></i>
					)}
				</button>
			</div>

			<div
				className={`lg:hidden overflow-hidden z-20 transition-all ease-in-out backdrop-blur-md
						${isOpen ? "max-h-96 opacity-100 rounded-b-2xl" : "max-h-0 opacity-0"}`}
			>
				<ul className="flex flex-col items-center gap-6 py-6 bg-[#121212]/50">
					{links.map((link, index) => {
						return (
							<li key={index}>
								<Link
									to={link.path}
									onClick={() => setIsOpen(false)}
									className="text-[#ededed] hover:text-shadow-md hover:text-shadow-[#ededed] duration-300"
								>
									{link.name}
								</Link>
							</li>
						);
					})}
					<li>
						<a
							href="/#hubungi-kami"
							className="text-[#ededed] hover:text-shadow-md hover:text-shadow-[#ededed] duration-300"
						>
							Hubungi Kami{" "}
							<i className="fa-solid fa-arrow-right-long text-md -rotate-45"></i>
						</a>
					</li>
				</ul>
			</div>
		</nav>
	);
}

export default Navbar;
