import CtaLanding from "@/component/layout/cta/CtaLanding";

import Logo from "@/assets/images/logo/logo-temantumbuhkembang.png";

function Footer() {
	return (
		<>
			<div className="px-[15%] w-full">
				<CtaLanding />
			</div>

			<footer className="footer sm:footer-horizontal bg-[#121212] text-[#ededed] p-10 pt-40 px-[15%]">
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
					<h6 className="footer-title">Link</h6>
					<a className="link link-hover">Beranda</a>
					<a className="link link-hover">Tentang</a>
					<a className="link link-hover">Komunitas</a>
					<a className="link link-hover">Galeri</a>
				</nav>
				<nav>
					<h6 className="footer-title">Inisiatif</h6>
					<a className="link link-hover">Ruang Tenang</a>
					<a className="link link-hover">Kutu Kertas</a>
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
				COPYRIGHT &#169; TEMAN TUMBUH KEMBANG, 2026
			</div>
		</>
	);
}

export default Footer;
