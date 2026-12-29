const images = import.meta.glob(
	"/src/assets/images/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG}",
	{ eager: true, import: "default" },
);

const img = (path) => {
	const url = images[`/src/assets/images/${path}`];
	if (!url) console.warn(`Gambar tidak ditemukan: ${path}`);
	return url;
};

export const articles = [
	{
		path: "/kutukertas/artikel/rekomendasi-bacaan-novel-yang-wajub-masuk-reading-list",
		category: "Rekomendasi Buku",
		title: "Rekomendasi Bacaan Novel Yang Wajib Masuk Reading List!",
		desc: "Lagi butuh asupan bacaan yang unik, seru, tapi tetap bikin hati hangat? Yuk, intip dua rekomendasi buku yang wajib banget masuk reading list kamu!",
		date: "18",
		month: "Desember",
		year: "2016",
	},
	{
		path: "/kutukertas/artikel/filosofi-&-tiga-tumpuan-kutu-kertas",
		category: "Artikel",
		title: "Filosofi & Tiga Tumpuan Kutu Kertas",
		desc: "Sebuah rumah kecil untuk kita yang suka merayap di antara lembaran cerita.",
		date: "18",
		month: "Desember",
		year: "2016",
	},
];

export const KATEGORI = { artikel: "Artikel", buku: "Rekomendasi Buku" };

// kategori: "", =  "artikel" atau "buku"
// pilihan: '', = tampil di kotak besar (true / false)

export const ARTIKEL = [
	{
		slug: "filosofi-&-tiga-tumpuan-kutu-kertas",
		judul: "Filosofi & Tiga Tumpuan Kutu Kertas",
		kategori: "artikel", // "artikel" atau "buku"
		pilihan: true, // tampil di kotak besar
		ringkasan:
			"Sebuah rumah kecil untuk kita yang suka merayap di antara lembaran cerita.",
		tanggal: "2026-12-18",
		penulis: "Naraya",
		foto: img("stock-img/img8.jpg"),
		paragraf: [
			"<b>1. Filosofi Kutu Kertas</b>",
			"Seperti kutu pada umumnya, yang hobi merayap dan hinggap pelan diantara bait cerita, yang membuat kehangatan. Merayap tanpa rasa tahu yang tinggi, memiliki kejutan ditiap lembaran baru. Seperti sebuah “kutu” yang berkembangbiak, berkembang menjadi versi diri yang lebih baik (dan lebih rajin membaca).",
			"<b>Kutu</b> : Melambangkan relentless curiosity (rasa ingin tahu tanpa henti). Kecil dan mungil, namun melompati batas ruang, waktu, dan imajinasi melalui lembaran buku.<br><b>Kertas</b> : Rumah bersahaja bagi gagasan dan perasaan. Mengajarkan kita untuk menikmati proses lambat (slow living) di tengah era serba cepat, meluangkan waktu meresapi setiap kata.",
			"<b>2. Tiga Tumpuan Kutu Kertas</b>",
			"<b>Reading</b>",
			"Tidak ada kasta dalam buku! Ingin membaca novel tebal, komik lucu, buku resep makanan, sampai buku yang belum selesai dibaca selama satu tahun, semua boleh ikut. Kita merayap bersama diantara cerita tanpa terburu-buru serta menikmati setiap detiknya.",
			"<b>Sharing</b>",
			"Tempat tumpah rupa rasa! Dari yang ingin berdiskusi plot twist yang membuat emosi memuncak, curahan hati karakter favorit, hingga sekedar menyimak cerita kawan kutu lainnya. Disini, tidak ada yang merasa paling pintar atau paling tahu, hanya ada telinga yang siap untuk mendengarkan",
			"<b>Healing</b>",
			"Tempat paling aman untuk merilis overthinking, menyembuhkan luka-luka kecil, dan merawat kesehatan mental tanpa takut dihakimi. Jangan memendam sendiri terlalu lama, kita rangkul bersama-sama.",
		],
	},
	{
		slug: "rekomendasi-bacaan-novel-yang-wajub-masuk-reading-list",
		judul: "Rekomendasi Bacaan Novel Yang Wajib Masuk Reading List!",
		kategori: "buku", // "artikel" atau "buku"
		pilihan: false, // tampil di kotak besar
		ringkasan:
			"Lagi butuh asupan bacaan yang unik, seru, tapi tetap bikin hati hangat? Yuk, intip dua rekomendasi buku yang wajib banget masuk reading list kamu!",
		tanggal: "2026-12-18",
		penulis: "Naraya",
		foto: img("stock-img/img8.jpg"),
		paragraf: [
			"<b>1. Semua Ikan di Langit</b> - Karya Ziggy Zezsyazeoviennazabrizkie",
			"Sinopsis nya :",
			`Bayangkan kalau sebuah Bus Damri punya sidekick bocah misterius yang bisa ngelakuin apa aja, lengkap dengan ikan julung-julung yang nge-hover santai di atas kepalanya! Mereka berdua road trip paling absurd sepanjang masa: bukan cuma keliling kota, tapi lompat lintas ruang, waktu, sampai ke luar angkasa. Penumpang "VIP"-nya yang dipanggil Beliau ini anti ngomong lewat kata-kata, jadi sepanjang perjalanan ketemu kecoa, kucing, pohon chinar, sampai manusia-manusia unik, si Bus Damri harus nebak-nebak mood Beliau—apa yang bikin senang, sedih, atau ngambek—cuma karena sayang banget sama penumpang setianya itu. Intinya: road trip lintas galaksi penuh keajaiban tentang sebuah bus yang lagi belajar memahami cinta dalam diam.`,
			"<b>2. Twenty-Four Eyes (Dua Belas Pasang Mata)</b> - Karya Sakae Tsuboi",
			"Sinopsis nya :",
			`Bayangkan ada satu guru muda yang baru mulai tugas di desa kecil—dan harus ngadepin 12 bocil SD dengan total 24 pasang mata yang super penasaran, polos, dan kadang bikin gemas sendiri! Awalnya, Bu Guru Hisako Oishi yang nyentrik (karena naik sepeda di desa waktu itu tuh cool banget!) dan geng muridnya ini cuma sibuk dengan drama anak-anak: belajar, main, ketawa bareng, dan bikin kenangan manis di pulau kecil yang adem ayem. Tapi seiring waktu berjalan, hidup mulai ngasih plot twist berat—mulai dari kerasnya kenyataan sampai badai perang yang bikin semuanya terpisah. Intinya: kisah heartwarming tentang geng guru-dan-murid yang tumbuh bareng, penuh tawa di awal, tapi siap-siap bikin hati sedikit nyesek saat melihat betapa besarnya cinta seorang guru yang tetap setia menunggu ke-12 "bintang kecilnya" tumbuh dewasa.`,
			"Dari dua buku di atas, mana nih yang paling bikin kamu penasaran buat baca duluan? Udah pernah baca kedua buku yang aku rekomendasi kan belum???",
		],
	},
];

export const formatTanggal = (t) =>
	new Date(t).toLocaleDateString("id-ID", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
