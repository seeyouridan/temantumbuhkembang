import Rectangle from "@/component/svg/rectangle.svg";
import PhotoGrid from "@/component/ui/PhotoGrid";

import Doc19 from "@/assets/images/documentation/ruang-tenang/doc19.jpeg";
import Doc21 from "@/assets/images/documentation/ruang-tenang/doc21.jpeg";
import Doc1 from "@/assets/images/documentation/kutu-kertas/doc1.jpeg";
import Doc11 from "@/assets/images/documentation/ruang-tenang/doc11.jpeg";
import Doc6 from "@/assets/images/documentation/kutu-kertas/doc6.jpeg";
import Doc9 from "@/assets/images/documentation/kutu-kertas/doc9.jpeg";

const Photos = [
	{ src: Doc19 },
	{ src: Doc21 },
	{ src: Doc1 },
	{ src: Doc11 },
	{ src: Doc6 },
	{ src: Doc9 },
];

function GalleryLanding() {
	return (
		<>
			<div className="py-20 flex flex-col gap-8">
				<div className="text-center flex flex-col gap-4">
					<span className="text-[#121212]/60">
						CERITA DALAM SETIAP PERTEMUAN
					</span>
					<h1 className="heading">Dokumentasi Kegiatan</h1>
					<p className="text-[#121212] text-[20px]">
						Potongan momen dari proses belajar, berbagi, dan bertumbuh bersama
					</p>
				</div>

				<div className="text-center">
					<PhotoGrid
						photos={Photos.map((photo) => ({
							file: photo.src,
							alt: "Dokumentasi kegiatan",
							mask: Rectangle,
						}))}
						fade
						className="mx-auto mt-12 max-w-214"
					/>

					<div className="pt-20">
						<a
							href="/galeri-foto"
							className="btn py-4 px-6 rounded-4xl text-[#ededed]"
						>
							Lihat Semua Kegiatan
						</a>
					</div>
				</div>
			</div>
		</>
	);
}

export default GalleryLanding;
