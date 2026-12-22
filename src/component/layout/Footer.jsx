import { Link } from "react-router-dom";

import CtaLanding from "@/component/layout/cta/CtaLanding";

import Logo from "@/assets/images/logo/logo-temantumbuhkembang.png";

function Footer() {
	return (
		<>
			<div className="lg:px-[15%] md:px-[8%] px-[6%] w-full" id="hubungi-kami">
				<CtaLanding />
			</div>

			<footer className="footer sm:footer-horizontal bg-[#121212] text-[#ededed] p-10 pt-40 md:px-[15%] px-[6%]">
				<aside>
					<div className="flex flex-row gap-4 items-center">
						<img src={Logo} alt="Logo" height={50} width={50} />
						<hr className="w-0.75 h-12 border-0 bg-[#ededed]" />
						<p className="font-bold">
							Teman <br />
							Tumbuh Kembang
						</p>
					</div>
					<span className="max-w-sm">
						Teman Tumbuh Kembang merupakan komunitas induk dari Ruang Tenang dan
						Kutu Kertas
					</span>
				</aside>

				<nav>
					<h6 className="footer-title">Navigasi</h6>
					<Link to="/" className="link link-hover">
						Beranda
					</Link>
					<Link to="/tentang-kami" className="link link-hover">
						Tentang
					</Link>
					<Link to="/inisiatif-kami" className="link link-hover">
						Komunitas
					</Link>
					<Link to="/galeri-foto" className="link link-hover">
						Galeri
					</Link>
				</nav>

				<nav>
					<h6 className="footer-title">Inisiatif</h6>
					<Link to="/inisiatif/ruang-tenang" className="link link-hover">
						Ruang Tenang
					</Link>
					<Link to="/inisiatif/kutu-kertas" className="link link-hover">
						Kutu Kertas
					</Link>
				</nav>
				
				<nav>
					<h6 className="footer-title">Temui Kami</h6>
					<a
						href="https://www.instagram.com/temantumbuh_kembang/"
						className="link link-hover"
						target="_blank"
					>
						<div className="btn p-2 text-[#ededed] rounded-full w-12 h-12">
							<div className="flex h-full w-full items-center">
								<i className="fa-brands fa-instagram text-3xl"></i>
							</div>
						</div>
					</a>
				</nav>
			</footer>

			<div className="p-4 text-center border-t-2 border-[#ededed] text-[#ededed]/50 text-sm bg-[#121212]">
				<p className="md:text-[16px] text-[12px]">
					COPYRIGHT &#169; TEMAN TUMBUH KEMBANG, 2026
				</p>
			</div>
		</>
	);
}

export default Footer;
