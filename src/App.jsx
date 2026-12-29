import { Routes, Route } from "react-router-dom";

import Beranda from "@/pages/Home";
import Tentang from "@/pages/about/About";
import Komunitas from "@/pages/community/Community";
import Galeri from "@/pages/gallery/Gallery";

import RuangTenang from "@/pages/community/RuangTenang";
import KutuKertas from "@/pages/community/KutuKertas";

import DetailAktivitas from "@/pages/community/kutukertas-pages/ActivitySection";

import Artikel from "@/pages/community/kutukertas-pages/Journal";
import JurnalDetail from "@/component/layout/section/journal-section/JournalDetail";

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

				<Route
					path="kutukertas/detail-kegiatan/silent-reading"
					element={<DetailAktivitas />}
				/>

				{/* journal view */}
				<Route path="/kutukertas/artikel" element={<Artikel />} />
				<Route path="/kutukertas/artikel/:slug" element={<JurnalDetail />} />

				{/* 404 */}
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	);
}

export default App;
