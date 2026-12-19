import { Routes, Route } from "react-router-dom";

import Beranda from "@/pages/Home";
import Tentang from "@/pages/about/About";
import Komunitas from "@/pages/community/Community";
import Galeri from "@/pages/gallery/Gallery";

import RuangTenang from "@/pages/community/RuangTenang";
import KutuKertas from "@/pages/community/KutuKertas";

import DetailAktivitas from "@/component/layout/section/kutukertas-section/ActivitySection";
import Artikel from "@/component/layout/section/kutukertas-section/Journal";

import NotFound from "@/pages/404";

import useScrollToTop from "@/hooks/useScrollToTop";
import scrollToHash from "@/hooks/scrollToHash";

function App() {
	useScrollToTop();
	scrollToHash();

	return (
		<>
			<Routes>
				<Route path="/" element={<Beranda />} />

				{/* project view */}
				<Route path="tentang-kami" element={<Tentang />} />
				<Route path="inisiatif-kami" element={<Komunitas />} />
				<Route path="galeri-foto" element={<Galeri />} />

				{/* community page */}
				<Route path="inisiatif/ruang-tenang" element={<RuangTenang />} />
				<Route path="inisiatif/kutu-kertas" element={<KutuKertas />} />

				<Route path="kutukertas/detail-kegiatan/silent-reading" element={<DetailAktivitas />} />
				<Route path="kutukertas/artikel" element={<Artikel />} />

				{/* 404 */}
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	);
}

export default App;
