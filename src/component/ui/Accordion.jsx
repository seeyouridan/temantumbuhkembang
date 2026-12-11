const items = [
	{
		summary: "Apa itu Teman Tumbuh Kembang?",
		text: "Teman Tumbuh Kembang merupakan komunitas yang menjadi wadah untuk saling terhubung, belajar, berbagi, dan bertumbuh melalui berbagai kegiatan edukasi, sosial, literasi, serta pemberdayaan masyarakat.",
	},
	{
		summary: "Apa saja inisiatif yang ada di TTK?",
		text: "Teman Tumbuh Kembang mengembangkan dua inisiatif, yaitu Ruang Tenang yang berfokus pada edukasi kesehatan holistik dan pengembangan diri, serta Kutu Kertas yang mendorong budaya literasi dan kebiasaan membaca.",
	},
	{
		summary: "Apa itu Ruang Tenang?",
		text: "Ruang Tenang Ns Yayu merupakan wadah edukasi, pendampingan, dan pengembangan diri berbasis komunitas yang berfokus pada kesehatan holistik, mencakup aspek fisik, mental, emosional, sosial, dan spiritual.",
	},
	{
		summary: "Apa itu Kutu Kertas?",
		text: "Kutu Kertas merupakan klub baca yang mendorong kebiasaan membaca, memperluas wawasan, serta menghadirkan ruang yang nyaman untuk berbagi cerita dan berdiskusi melalui kegiatan literasi.",
	},
	{
		summary: "Apakah TTK menerima kolaborasi?",
		text: "Tentu. Teman Tumbuh Kembang terbuka untuk berkolaborasi dengan sekolah, institusi pendidikan, komunitas, maupun mitra lainnya. Kolaborasi dapat diwujudkan melalui berbagai kegiatan, seperti sharing session dan edukasi kesehatan berbasis hypnotherapy bersama Ruang Tenang, serta kegiatan klub baca seperti Silent Reading bersama Kutu Kertas.",
	},
	{
		summary:
			"Bagaimana cara mengikuti kegiatan atau menjalin kolaborasi dengan TTK?",
		text: "Anda dapat menghubungi Teman Tumbuh Kembang melalui kontak atau media sosial yang tersedia pada website. Sampaikan ketertarikan Anda untuk mengikuti kegiatan atau mengajukan kolaborasi bersama Ruang Tenang maupun Kutu Kertas.",
	},
];

function Accordion() {
	return (
		<>
			<div className="pt-5 pb-20">
				{items.map((item, index) => {
					return (
						<details
							className="collapse collapse-plus bg-[#f8f4e9] border border-[#121212] my-2"
							name="my-accordion-det-1"
							key={index}
						>
							<summary className="collapse-title font-semibold">
								{item.summary}
							</summary>
							<div className="collapse-content text-sm text-justify">{item.text}</div>
						</details>
					);
				})}
			</div>
		</>
	);
}

export default Accordion;
