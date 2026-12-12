import TechText from "@/component/ui/TechText";

function HeroAboutIntro() {
	return (
		<>
			<section className="flex min-h-svh bg-[#121212] w-full items-center justify-center px-[8%]">
				<TechText
					text="TEMAN TUMBUH KEMBANG"
					className="h-[clamp(200px,40vw,240px)]"
				/>
			</section>
		</>
	);
}

export default HeroAboutIntro;
