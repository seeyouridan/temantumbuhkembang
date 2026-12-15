import { Link } from "react-router-dom";

import logo1 from "@/assets/images/logo/logo-ruangtenang.jpeg";
import logo2 from "@/assets/images/logo/logo-kutukertas.jpg";

function CommunitySection() {
	return (
		<>
			<div className="grid min-h-80 aspect-[2.8/1] grid-flow-col grid-cols-2 items-center gap-4 overflow-hidden bg-[#f9f3e7] px-[15%]">
				<div className="col-span-1 row-span-1 h-full">
					<img
						src={logo1}
						alt="Ruang Tenang"
						className="h-full w-full object-contain"
					/>
				</div>
				<div className="col-span-1 row-span-1">
					<div className="flex flex-col gap-4 p-10">
						<span className="text-[#121212]/60">01</span>
						<h1 className="heading">Ruang Tenang</h1>
						<p className="text-[20px]">
							Ruang edukasi kesehatan mental bagi orang tua untuk membangun pola
							asuh yang suportif dan regulasi emosi yang sehat di lingkungan
							keluarga.
						</p>
						<div className="flex gap-4">
							<a
								href="https://www.instagram.com/yayu_purnamasari_nw/"
								className="link link-hover"
								target="_blank"
							>
								<div className="btn p-2 text-[#ededed] rounded-full w-12 h-12">
									<div className="flex h-full w-full items-center">
										<i className="fa-brands fa-instagram text-3xl"></i>
									</div>
								</div>
							</a>
							<a
								href="https://web.facebook.com/yayu.purnamasari.5"
								className="link link-hover"
								target="_blank"
							>
								<div className="btn p-2 text-[#ededed] rounded-full w-12 h-12">
									<div className="flex h-full w-full items-center">
										<i className="fa-brands fa-facebook text-3xl"></i>
									</div>
								</div>
							</a>
							<a
								href="https://www.tiktok.com/@ns.yayupurnamasari"
								className="link link-hover"
								target="_blank"
							>
								<div className="btn p-2 text-[#ededed] rounded-full w-12 h-12">
									<div className="flex h-full w-full items-center">
										<i className="fa-brands fa-tiktok text-3xl"></i>
									</div>
								</div>
							</a>
						</div>
						<Link to="/inisiatif/ruang-tenang" className="text-[20px]">Selengkapnya</Link>
					</div>
				</div>
			</div>

			<div className="grid min-h-80 aspect-[2.8/1] grid-flow-col grid-cols-2 items-center gap-4 overflow-hidden bg-[#eeede9] px-[15%] border-t border-b border-[#2c56a8]">
				<div className="col-span-1 row-span-1">
					<div className="flex flex-col gap-4 p-10">
						<span className="text-[#121212]/60">02</span>
						<h1 className="heading-kk">Kutu Kertas</h1>
						<p className="text-[20px]">
							Gerakan gemar membaca bagi pelajar, sekaligus ruang aman untuk
							memperluas wawasan dan saling berbagi cerita
						</p>
						<div className="flex gap-4">
							<a
								href="https://www.instagram.com/k_kutukertas/"
								className="link link-hover"
								target="_blank"
							>
								<div className="btn p-2 text-[#ededed] bg-[#2c56a8] bg-none hover:bg-[#2c56a8] hover:bg-none rounded-full w-12 h-12">
									<div className="flex h-full w-full items-center">
										<i className="fa-brands fa-instagram text-3xl"></i>
									</div>
								</div>
							</a>
						</div>
						<Link to="/inisiatif/kutu-kertas" className="text-[20px]">Selengkapnya</Link>
					</div>
				</div>
				<div className="col-span-1 row-span-1 h-full">
					<img
						src={logo2}
						alt="Kutu Kertas"
						className="h-full w-full object-contain"
					/>
				</div>
			</div>
		</>
	);
}

export default CommunitySection;
