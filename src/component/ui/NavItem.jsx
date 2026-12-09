import { Link } from "react-router-dom";

const items = [
	{ href: "/", label: "Beranda" },
	{ href: "/tentang-kami", label: "Tentang" },
	{ href: "/inisiatif-kami", label: "Komunitas" },
	{ href: "/galeri-foto", label: "Galeri" },
];

function NavItem() {
	return (
		<>
			<ul className="flex gap-6 font-medium lg:text-[16px] md:text-sm">
				{items.map((item, index) => {
					return (
						<li key={index}>
							<Link
								to={item.href}
								className="text-[#ededed] transition-all duration-300 ease-in-out hover:underline"
							>
								{item.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</>
	);
}

export default NavItem;
