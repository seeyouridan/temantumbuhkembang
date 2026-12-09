import { Link } from "react-router-dom";

import Error404desktop from "@/component/svg/404-desktop";
import Error404Mobile from "@/component/svg/404-mobile";

function NotFound() {
	return (
		<>
			<section className="min-h-screen bg-[#ededed] text-[#121212] flex items-center">
				<div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-16 items-center">
					<Error404Mobile />

					<div className="space-y-8">
						<div className="space-y-4">
							<p className="text-sm font-semibold tracking-widest uppercase text-[#121212]/50">
								404 Error
							</p>

							<h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
								Halaman Tidak Ditemukan
							</h1>

							<p className="text-[#121212]/70 text-lg max-w-xl leading-relaxed">
								Maaf, halaman yang anda kunjungi tidak ada atau tidak ditemukan.
							</p>
						</div>

						<Link to="/" className="btn hover:text-shadow-md">
							<i class="fa-solid fa-angles-left"></i>
							<span>Kembali</span>
						</Link>
					</div>

					<div className="hidden lg:flex justify-center">
						<Error404desktop />
					</div>
				</div>
			</section>
		</>
	);
}

export default NotFound;
