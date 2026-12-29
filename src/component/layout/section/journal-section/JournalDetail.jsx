import { useEffect } from "react";
import { Link, useParams } from "react-router";
import ArticleCard, { Foto } from "@/component/ui/card/ArticleCard";
import { ARTIKEL, KATEGORI, formatTanggal } from "@/data/journalData";

import Navbar from "@/component/layout/Navbar";
import Footer from "@/component/layout/Footer";

function JournalDetail() {
	const { slug } = useParams();
	const i = ARTIKEL.findIndex((a) => a.slug === slug);
	const artikel = ARTIKEL[i];

	// Kembali ke atas saat pindah artikel
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [slug]);

	if (!artikel)
		return (
			<Link to="/kutukertas/artikel" className="link">
				Artikel tidak ditemukan. Kembali ke Jurnal
			</Link>
		);

	const lama = ARTIKEL[i + 1];
	const baru = ARTIKEL[i - 1];
	const lain = ARTIKEL.filter((a) => a !== artikel).slice(0, 3);

	return (
		<>
			<Navbar />

			<div className="md:pt-40 pt-30 md:pb-20 pb-10 lg:px-0 md:px-[9%] px-[6%]">
				<article className="mx-auto max-w-5xl space-y-4">
					<div className="breadcrumbs overflow-visible text-sm">
						<ul className="flex-wrap gap-y-1 whitespace-normal">
							<li>
								<Link to="/kutukertas/artikel">Jurnal</Link>
							</li>
							<li>{KATEGORI[artikel.kategori]}</li>
							<li>{artikel.judul}</li>
						</ul>
					</div>

					<h1 className="lg:text-3xl md:text-2xl text-xl heading-kk text-primary">
						{artikel.judul}
					</h1>
					<p>{artikel.ringkasan}</p>
					<p className="text-sm opacity-70">
						{artikel.penulis}, {formatTanggal(artikel.tanggal)}
					</p>
					<Foto src={artikel.foto} className="aspect-video rounded-box" />
					{artikel.paragraf.map((p) => (
						<p
							key={p}
							className="leading-8 text-justify"
							dangerouslySetInnerHTML={{ __html: p }}
						/>
					))}

					<div className="flex justify-between gap-4 pt-6">
						<span>
							{lama && (
								<Link
									className="link link-primary"
									to={`/kutukertas/artikel/${lama.slug}`}
								>
									Artikel Sebelumnya
								</Link>
							)}
						</span>
						<span>
							{baru && (
								<Link
									className="link link-primary"
									to={`/kutukertas/artikel/${baru.slug}`}
								>
									Artikel Selanjutnya
								</Link>
							)}
						</span>
					</div>

					<h2 className="mt-12 mb-4 text-2xl font-bold text-primary">
						Baca Juga
					</h2>
					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{lain.map((a) => (
							<ArticleCard key={a.slug} artikel={a} />
						))}
					</div>
				</article>
			</div>

			<Footer />
		</>
	);
}

export default JournalDetail;
