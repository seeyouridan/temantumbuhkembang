import InitiativeSection from "./InitiativeSection";

import logo1 from "@/assets/images/logo/logo-ruangtenang.jpeg";
import logo2 from "@/assets/images/logo/logo-kutukertas.jpg";

function CommunitySection() {
	return (
		<>
			<InitiativeSection
				number="01"
				title="Ruang Tenang"
				text="Ruang edukasi kesehatan mental bagi orang tua untuk membangun pola asuh yang suportif dan regulasi emosi yang sehat di lingkungan keluarga."
				logo={logo1}
				to="/inisiatif/ruang-tenang"
				className="bg-[#f9f3e7]"
				socials={[
					{
						icon: "instagram",
						url: "https://www.instagram.com/yayu_purnamasari_nw/",
					},
					{
						icon: "facebook",
						url: "https://web.facebook.com/yayu.purnamasari.5",
					},
					{ icon: "tiktok", url: "https://www.tiktok.com/@ns.yayupurnamasari" },
				]}
			/>

			<InitiativeSection
				reverse
				number="02"
				title="Kutu Kertas"
				text="Gerakan gemar membaca bagi pelajar, sekaligus ruang aman untuk memperluas wawasan dan saling berbagi cerita"
				logo={logo2}
				to="/inisiatif/kutu-kertas"
				className="border-y border-[#2c56a8] bg-[#eeede9]"
				headingClass="heading-kk text-[#2c56a8] lg:text-[32px] md:text-[24px] text-[20px"
				buttonClass="bg-[#2c56a8] bg-none hover:bg-[#2c56a8] hover:bg-none"
				socials={[
					{ icon: "instagram", url: "https://www.instagram.com/k_kutukertas/" },
				]}
			/>
		</>
	);
}

export default CommunitySection;
