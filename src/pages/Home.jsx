import Navbar from "@/component/layout/Navbar";

import HeroLanding from "@/component/layout/hero/HeroLanding";
import BackgroundImage from "@/assets/images/stock-img/img1.jpg";
import SectionLanding from "@/component/layout/section/AboutLanding";

function Home() {
	return (
		<>
			<Navbar />

			<main className="w-full">
				<section className="min-h-svh relative flex items-center">
					<div
						className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-30"
						style={{
							backgroundImage: `url(${BackgroundImage})`,
						}}
					/>

					<div className="relative z-10 w-full px-[15%]">
						<HeroLanding />
					</div>
				</section>

				<section className="min-h-svh flex bg-[#121212]">
					<div className="-translate-y-20 px-[8%]">
						<SectionLanding />
					</div>
				</section>

				<section className="min-h-svh flex items-center">
					<div className="w-full px-[15%]">
						{/* <div className="py-20">
							<div className="flex gap-16 justify-center item">
								<div className="card p-4 h-92 max-w-72 bg-red-400">
									<h1>ini judul</h1>
									<p>
										Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab
										illum, esse ut dolore quibusdam reprehenderit iusto, in
										doloremque aliquam dolores officia consectetur, deserunt
										nesciunt eos laboriosam saepe? Ipsum, eius. Ut.
									</p>
								</div>
								<div className="card p-4 h-92 max-w-72 bg-red-400">
									<h1>ini judul</h1>
									<p>
										Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab
										illum, esse ut dolore quibusdam reprehenderit iusto, in
										doloremque aliquam dolores officia consectetur, deserunt
										nesciunt eos laboriosam saepe? Ipsum, eius. Ut.
									</p>
								</div>
							</div>
						</div> */}
					</div>
				</section>
			</main>
		</>
	);
}

export default Home;
