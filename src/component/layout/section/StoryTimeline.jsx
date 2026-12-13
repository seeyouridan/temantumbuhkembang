import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
	{
		year: "2021",
		subtitle: "Awal Mula",
		title: "BERAWAL DARI SEBUAH PERTEMANAN",
		description:
			"Semuanya bermula dari sebuah ide sederhana untuk berbagi manfaat melalui pendidikan dan kegiatan sosial. Pada September 2021, kami memulai privat Bahasa Inggris dan Jepang dengan konsep pertemanan, di mana proses belajar menjadi ruang untuk saling berbagi dan berkembang. Dari sinilah nama Teman Tumbuh Kembang lahir.",
	},
	{
		year: "2022",
		subtitle: "Tumbuh bersama",
		title: "BERTUMBUH BERSAMA ANAK MUDA",
		description:
			"Seiring waktu, kegiatan privat semakin berkembang dengan melibatkan mahasiswa dari kampus sekitar sebagai rekan berbagi ilmu. Semangat kebersamaan juga diwujudkan melalui aksi berbagi takjil pada bulan Ramadan 2022, menjadi langkah awal untuk menghadirkan manfaat yang lebih luas bagi masyarakat.",
	},
	{
		year: "2023",
		subtitle: "Membangun Pondasi",
		title: "MENYIAPKAN LANGKAH LEBIH LUAS",
		description:
			"Semangat untuk terus bertumbuh dan memberi manfaat tetap menjadi bagian dari perjalanan kami. Pengalaman serta keterlibatan anak-anak muda menjadi bekal untuk mengembangkan kegiatan komunitas yang lebih beragam dan menjangkau lebih banyak masyarakat.",
	},
	{
		year: "2024",
		subtitle: "Dampak Yang Lebih Luas",
		title: "BERBAGAI MANFAAT MELALUI EDUKASI",
		description:
			"Pada Juni 2024, TTK mulai memperluas kontribusinya melalui sharing session edukasi kesehatan bagi para ibu rumah tangga. Kegiatan ini menjadi langkah penting dalam menghadirkan ruang belajar dan berbagi pengetahuan yang lebih dekat dengan kebutuhan masyarakat. Perjalanan kemudian berlanjut melalui berbagai kegiatan edukasi kesehatan di sejumlah tempat.",
	},
	{
		year: "2026",
		subtitle: "Episode Baru",
		title: "MENGHADIRKAN RUANG UNTUK TUMBUH",
		description:
			"Memasuki tahun 2026, Teman Tumbuh Kembang mengembangkan aktivitasnya melalui dua inisiatif, yaitu Ruang Tenang dan Kutu Kertas. Keduanya hadir dengan fokus berbeda, tetapi membawa semangat yang sama, menciptakan ruang untuk belajar, berbagi, saling mendukung, dan bertumbuh bersama.",
	},
];

function StoryTimeline() {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);

	useEffect(() => {
		const section = sectionRef.current;
		const track = trackRef.current;

		if (!section || !track) return;

		const ctx = gsap.context(() => {
			const getScrollAmount = () =>
				Math.max(0, track.scrollWidth - window.innerWidth);

			const isMobile = () => window.innerWidth < 768;

			const horizontalTween = gsap.timeline({
				scrollTrigger: {
					trigger: section,
					start: "top top",
					end: () => `+=${getScrollAmount() + window.innerHeight * 1.4}`,
					pin: true,
					scrub: 1,
					invalidateOnRefresh: true,
				},
			});

			// Jeda sebelum horizontal scroll
			horizontalTween.to(
				{},
				{
					duration: 0.6,
				},
			);

			// Horizontal scroll
			horizontalTween.to(track, {
				x: () => -getScrollAmount(),
				ease: "none",
				duration: 1,
			});

			// Jeda setelah mencapai tahun terakhir
			horizontalTween.to(
				{},
				{
					duration: 0.5,
				},
			);
		}, section);

		return () => ctx.revert();
	}, []);

	return (
		<section
			ref={sectionRef}
			className="flex min-h-svh flex-col justify-center overflow-hidden py-12 sm:py-20"
		>
			{/* Heading */}
			<div className="mb-10 px-6 sm:mb-12 sm:px-10 lg:px-[15%]">
				<div className="flex flex-col gap-4 text-left">
					<span className="text-[#121212]/60">PERJALANAN KAMI</span>

					<h1 className="heading">Sebuah Perjalanan Tumbuh Bersama</h1>
				</div>
			</div>

			{/* Timeline */}
			<div className="relative">
				<div className="absolute left-0 right-0 top-2 h-0.5 bg-[#121212]" />

				<div
					ref={trackRef}
					className="flex w-max gap-10 px-6 sm:gap-16 sm:px-10 lg:gap-16 lg:px-[8%]"
				>
					{timelineData.map((item) => (
						<article
							key={item.year}
							className="relative w-[85vw] min-w-70 max-w-95 pt-8 lg:w-[min(30vw,380px)]"
						>
							<span className="absolute left-0 top-0 z-10 h-5 w-5 rounded-full border-2 border-[#121212] bg-[#ededed]" />

							<h2 className="mb-2 text-5xl font-bold text-[#121212]">
								{item.year}
							</h2>

							<span className="mb-3 block text-sm text-[#121212]/60">
								· {item.subtitle} ·
							</span>

							<h3 className="mb-2 text-base font-semibold leading-snug text-[#121212]">
								{item.title}
							</h3>

							<p className="text-sm leading-relaxed text-[#121212]">
								{item.description}
							</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export default StoryTimeline;
