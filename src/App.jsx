import { Routes, Route } from "react-router-dom";

import Beranda from "@/pages/Home";
import Tentang from "@/pages/about/About";
import Komunitas from "@/pages/community/Community";
import Galeri from "@/pages/gallery/Gallery";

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
				<Route path="komunitas-kami" element={<Komunitas />} />
				<Route path="galeri-foto" element={<Galeri />} />

				{/* 404 */}
				<Route path="*" element={<NotFound />} />
			</Routes>
		</>
	);
}

export default App;
