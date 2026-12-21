import stockImg from "@/assets/images/stock-img/img9.jpg";

function About() {
	return (
		<>
			<div className="py-20 items-center">
				<div className="flex gap-10">
					<div className="flex flex-col gap-4 w-[50%] justify-center">
						<p className="text-[#121212]/80 text-[14px]">
							01 - TENTANG SILENT READING
						</p>
						<h1 className="heading-kk text-[#2c56a8]">
							Apa Itu <i>Silent Reading</i>?
						</h1>
						<p className="text-[20px] text-justify">
							Merayap bareng diantara lembaran buku dalam suasana tenang. Bukan
							lomba cepat habis bacaan, melainkan momen rehat sejenak dari
							riuhnya dunia. Di sini, kita membaca buku masing-masing, menikmati
							tiap bait tanpa gangguan.
						</p>
					</div>

					<div className="flex m-auto w-[50%]">
						<figure className="h-67.25 w-full">
                            <img src={stockImg} alt="Stock Img" className="h-full w-full object-cover rounded-3xl" />
                        </figure>
					</div>
				</div>
			</div>
		</>
	);
}

export default About;
