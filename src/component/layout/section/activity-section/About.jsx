import stockImg from "@/assets/images/stock-img/img9.jpg";

function About() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="flex gap-10">
					<div className="flex flex-col gap-4 md:w-[50%] w-full justify-center">
						<p className="text-[#121212]/80 lg:text-[16px] md:text-[14px] text-[12px]">
							01 - TENTANG SILENT READING
						</p>
						<h1 className="heading-kk text-[#2c56a8] lg:text-[32px] md:text-[24px] text-[20px]">
							Apa Itu <i>Silent Reading</i>?
						</h1>
						<p className="md:text-[20px] text-[16px] text-justify">
							Merayap bareng diantara lembaran buku dalam suasana tenang. Bukan
							lomba cepat habis bacaan, melainkan momen rehat sejenak dari
							riuhnya dunia. Di sini, kita membaca buku masing-masing, menikmati
							tiap bait tanpa gangguan.
						</p>
					</div>

					<div className="md:flex hidden m-auto w-[50%]">
						<figure className="h-67.25 w-full">
							<img
								src={stockImg}
								alt="Stock Img"
								className="h-full w-full object-cover rounded-3xl"
							/>
						</figure>
					</div>
				</div>
			</div>
		</>
	);
}

export default About;
