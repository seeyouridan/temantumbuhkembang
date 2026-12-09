import Navbar from "@/component/layout/Navbar";
import HeroLanding from "@/component/layout/hero/HeroLanding";
import BackgroundImage from "@/assets/images/stock-img/img1.jpg";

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

				<section className="min-h-svh flex items-center bg-blue-500">
					<div className="py-20 px-[15%]">
						Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quia
						obcaecati reprehenderit deleniti accusamus facere mollitia saepe
						iure suscipit esse sint pariatur illum, eaque ipsum placeat dolorem
						commodi similique exercitationem dolores.
					</div>
				</section>
			</main>
		</>
	);
}

export default Home;
