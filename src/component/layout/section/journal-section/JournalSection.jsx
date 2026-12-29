import { useState } from "react";
import { Link } from "react-router";
import ArticleCard, { Foto } from "@/component/ui/card/ArticleCard";
import { ARTIKEL, KATEGORI, formatTanggal } from "@/data/journalData";

function JournalSection() {
	const [kategori, setKategori] = useState("semua");
	const [batas, setBatas] = useState(6);

	const hasil = ARTIKEL.filter(
		(a) => kategori === "semua" || a.kategori === kategori,
	);
	const utama = hasil.find((a) => a.pilihan) ?? hasil[0];
	const sisa = hasil.filter((a) => a !== utama);

	const IKON = {
		semua: "fa-grip",
		artikel: "fa-newspaper",
		buku: "fa-book-open",
	};

	return (
		<>
			<div className="py-10">
				<div className="flex flex-wrap gap-3">
					{Object.entries({ semua: "Semua", ...KATEGORI }).map(
						([key, label]) => (
							<button
								key={key}
								type="button"
								aria-pressed={kategori === key}
								className={`cursor-pointer rounded-full border border-[#2c56a8] px-4 py-2 text-sm font-semibold transition-all hover:brightness-80 duration-300 ease-in-out ${
									kategori === key
										? "bg-[#2c56a8] text-[#ededed]"
										: "bg-[#f8f4e9] text-[#121212]"
								}`}
								onClick={() => {
									setKategori(key);
									setBatas(6);
								}}
							>
								<i
									className={`fa-solid ${IKON[key]} pr-6`}
									aria-hidden="true"
								></i>
								{label}
							</button>
						),
					)}
				</div>
			</div>

			{!utama && <p>Belum ada tulisan di kategori ini.</p>}
			{utama && (
				<Link
					to={`/kutukertas/artikel/${utama.slug}`}
					className="card mb-10 overflow-hidden bg-primary/20 md:h-72 md:card-side hover:-translate-y-2 transition-all duration-300 ease-in-out"
				>
					<Foto src={utama.foto} className="h-52 md:h-full md:w-1/2" />
					<div className="card-body gap-4 md:w-1/2">
						<span className="badge rounded-full">
							{utama.pilihan ? "Artikel Pilihan" : KATEGORI[utama.kategori]}
						</span>
						<h2 className="card-title text-2xl line-clamp-2">{utama.judul}</h2>
						<p className="line-clamp-3 md:line-clamp-2">{utama.ringkasan}</p>
						<time className="text-sm">{formatTanggal(utama.tanggal)}</time>
					</div>
				</Link>
			)}

			<div className="grid lg:gap-8 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{sisa.slice(0, batas).map((a) => (
					<ArticleCard key={a.slug} artikel={a} />
				))}
			</div>

			{sisa.length > batas && (
				<button
					className="btn btn-primary mx-auto mt-10 flex rounded-full"
					onClick={() => setBatas(batas + 6)}
				>
					Jelajah Lebih Banyak Artikel
				</button>
			)}
		</>
	);
}

export default JournalSection;
