import { Link } from "react-router";
import { KATEGORI, formatTanggal } from "@/data/journalData";

export function Foto({ src, className = "" }) {
	return src ? (
		<img src={src} alt="" className={`w-full object-cover ${className}`} />
	) : (
		<div className={`w-full bg-base-300 ${className}`} />
	);
}

export default function ArticleCard({ artikel }) {
	return (
		<Link
			to={`/kutukertas/artikel/${artikel.slug}`}
			className="card border border-[#121212] bg-[#f8f4e9] overflow-hidden hover:-translate-y-2 transition-all duration-300 ease-in-out"
		>
			<Foto src={artikel.foto} className="aspect-video" />

			<div className="card-body p-4">
				<span className="badge badge-primary rounded-full">
					{KATEGORI[artikel.kategori]}
				</span>
				<h3 className="card-title">{artikel.judul}</h3>
				<time className="text-sm opacity-70">
					{formatTanggal(artikel.tanggal)}
				</time>
			</div>
		</Link>
	);
}
