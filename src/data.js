// Semua isi yang sering berubah ada di file ini.
// HARGA, JADWAL, KUOTA, DAN DURASI DI SINI MASIH CONTOH.

export const situs = {
  nama: 'BossTrans',
  pt: 'PT. Boss Trans Tour & Travel',
  // Format internasional tanpa tanda plus, contoh '6281234567890'.
  // Selama kosong, WhatsApp meminta pengunjung memilih kontak sendiri.
  whatsapp: '',
  instagram: 'https://www.instagram.com/boss.trans/',
  // true = tampilkan pita demo dan cegah Google mengindeks situs.
  demo: true,
};

export const u = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p;
export const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
export const wa = (teks) => `https://wa.me/${situs.whatsapp}?text=${encodeURIComponent(teks)}`;

export const destinasi = [
  { slug: 'bromo', daerah: 'Jawa Timur', nama: 'Bromo', wilayah: 'Jawa Timur', durasi: '1–2 hari', ringkas: 'Matahari terbit di atas lautan pasir, dekat dari titik berangkat.',
    cocok: 'Gathering singkat, keluarga, open trip', tempat: ['Penanjakan', 'Kawah Bromo', 'Pasir Berbisik', 'Bukit Teletubbies'],
    rundown: [['Malam', 'Berangkat dari titik jemput menuju kawasan Bromo'], ['Dini hari', 'Pindah ke jip dan naik ke titik matahari terbit'], ['Pagi', 'Kawah, Pasir Berbisik, dan Bukit Teletubbies'], ['Siang', 'Makan siang, lalu perjalanan pulang']],
    bawa: 'Jaket tebal, sarung tangan, masker debu, dan sepatu tertutup.' },
  { slug: 'bali', daerah: 'Bali & Nusa Tenggara', nama: 'Bali', wilayah: 'Bali', durasi: '3–4 hari', ringkas: 'Danau, pura, dan pantai, dengan banyak pilihan hotel untuk rombongan besar.',
    cocok: 'Gathering kantor, kunjungan industri, keluarga', tempat: ['Ulun Danu Beratan', 'Tanah Lot', 'Pantai Pandawa', 'Pantai Melasti'],
    rundown: [['Hari 1', 'Perjalanan darat dan penyeberangan Ketapang–Gilimanuk'], ['Hari 2', 'Bedugul dan Tanah Lot, malam acara bersama'], ['Hari 3', 'Pantai di Bali selatan, belanja oleh-oleh, perjalanan pulang']],
    bawa: 'Baju ganti, tabir surya, dan pakaian sopan untuk masuk area pura.' },
  { slug: 'nusa-penida', daerah: 'Bali & Nusa Tenggara', nama: 'Nusa Penida', wilayah: 'Bali', durasi: '3–4 hari', ringkas: 'Tebing Kelingking dan air biru, sambungan yang pas dari trip Bali.',
    cocok: 'Outing tim kecil, open trip', tempat: ['Kelingking', 'Broken Beach', 'Angel’s Billabong', 'Crystal Bay'],
    rundown: [['Hari 1', 'Perjalanan menuju Bali dan istirahat'], ['Hari 2', 'Kapal cepat pagi, keliling sisi barat pulau, kembali sore'], ['Hari 3', 'Waktu bebas di Bali, lalu perjalanan pulang']],
    bawa: 'Sepatu yang tidak licin, topi, dan obat mabuk laut bila perlu.' },
  { slug: 'yogyakarta', daerah: 'Jawa Tengah & Barat', nama: 'Yogyakarta & Borobudur', wilayah: 'DIY dan Jawa Tengah', durasi: '2–3 hari', ringkas: 'Candi, budaya, dan kuliner dalam jarak bus yang nyaman.',
    cocok: 'Gathering kantor, wisata edukasi, keluarga', tempat: ['Borobudur', 'Malioboro', 'Lereng Merapi', 'Prambanan'],
    rundown: [['Hari 1', 'Berangkat pagi, sore di Malioboro'], ['Hari 2', 'Borobudur dan lereng Merapi, malam acara bersama'], ['Hari 3', 'Prambanan, oleh-oleh, perjalanan pulang']],
    bawa: 'Topi, payung lipat, dan alas kaki yang nyaman untuk banyak berjalan.' },
  { slug: 'labuan-bajo', daerah: 'Bali & Nusa Tenggara', nama: 'Labuan Bajo', wilayah: 'Nusa Tenggara Timur', durasi: '3–4 hari', ringkas: 'Pulau Padar, komodo, dan berlayar dari satu pulau ke pulau lain.',
    cocok: 'Perjalanan insentif, outing perusahaan', tempat: ['Pulau Padar', 'Pulau Komodo', 'Pink Beach', 'Manta Point'],
    rundown: [['Hari 1', 'Penerbangan, tiba, dan naik kapal'], ['Hari 2', 'Padar, Komodo, dan Pink Beach'], ['Hari 3', 'Snorkeling, lalu kembali ke pelabuhan dan bandara']],
    bawa: 'Baju renang, sandal gunung, dan tabir surya ramah karang.' },
  { slug: 'raja-ampat', daerah: 'Sumatra, Sulawesi & Papua', nama: 'Raja Ampat', wilayah: 'Papua Barat Daya', durasi: '5–6 hari', ringkas: 'Gugusan karst dan laut jernih, untuk perjalanan yang disiapkan jauh hari.',
    cocok: 'Perjalanan insentif, rombongan kecil', tempat: ['Piaynemo', 'Telaga Bintang', 'Pasir Timbul', 'Kampung Arborek'],
    rundown: [['Hari 1', 'Penerbangan ke Sorong dan penyeberangan ke Waisai'], ['Hari 2–4', 'Jelajah pulau, snorkeling, dan kampung wisata'], ['Hari 5', 'Kembali ke Sorong dan penerbangan pulang']],
    bawa: 'Tas kedap air, baju renang, dan obat pribadi yang cukup.' },
  { slug: 'ijen', daerah: 'Jawa Timur', nama: "Kawah Ijen", wilayah: "Banyuwangi, Jawa Timur", durasi: '2 hari', ringkas: "Danau kawah berwarna toska di atas Banyuwangi.",
    cocok: "Outing, open trip, fotografi", tempat: ["Kawah Ijen", "Paltuding", "Kebun kopi Kalibaru", "Pantai Pulau Merah"],
    rundown: [["Hari 1", "Berangkat menuju Banyuwangi, istirahat lebih awal"], ["Hari 2, dini hari", "Mendaki dari Paltuding menuju bibir kawah"], ["Hari 2, siang", "Sarapan, lalu perjalanan pulang"]],
    bawa: "Jaket tebal, senter kepala, sepatu gunung, dan masker." },
  { slug: 'tumpak-sewu', daerah: 'Jawa Timur', nama: "Tumpak Sewu", wilayah: "Lumajang, Jawa Timur", durasi: '1–2 hari', ringkas: "Tirai air terjun melingkar di lembah hijau.",
    cocok: "Outing tim kecil, open trip", tempat: ["Titik pandang atas", "Dasar air terjun", "Goa Tetes"],
    rundown: [["Pagi", "Perjalanan menuju Lumajang"], ["Siang", "Titik pandang, lalu turun ke lembah bersama pemandu lokal"], ["Sore", "Bersih-bersih, makan, dan perjalanan pulang"]],
    bawa: "Sandal gunung, baju ganti, dan pelindung air untuk ponsel." },
  { slug: 'baluran', daerah: 'Jawa Timur', nama: "Baluran", wilayah: "Situbondo, Jawa Timur", durasi: '1–2 hari', ringkas: "Padang savana dengan gunung di belakangnya, dan pantai di ujung jalan.",
    cocok: "Gathering alam, wisata edukasi, keluarga", tempat: ["Savana Bekol", "Pantai Bama", "Hutan mangrove"],
    rundown: [["Pagi", "Perjalanan melewati pantura menuju Situbondo"], ["Siang", "Savana Bekol dan pengamatan satwa"], ["Sore", "Pantai Bama, lalu perjalanan pulang"]],
    bawa: "Topi, tabir surya, air minum, dan teropong bila ada." },
  { slug: 'malang', daerah: 'Jawa Timur', nama: "Malang & Batu", wilayah: "Jawa Timur", durasi: '1–2 hari', ringkas: "Udara sejuk, wahana, dan banyak vila untuk acara malam.",
    cocok: "Gathering kantor, keluarga, sekolah", tempat: ["Alun-alun Batu", "Coban Rondo", "Kebun apel", "Kampung wisata"],
    rundown: [["Hari 1", "Wisata pertama, masuk vila, malam acara bersama"], ["Hari 2", "Permainan tim, kebun apel, oleh-oleh, lalu pulang"]],
    bawa: "Jaket tipis dan sepatu nyaman." },
  { slug: 'blitar', daerah: 'Jawa Timur', nama: "Blitar", wilayah: "Jawa Timur", durasi: '1 hari', ringkas: "Candi Penataran, sejarah Bung Karno, dan pantai selatan.",
    cocok: "Open trip, sekolah, keluarga", tempat: ["Candi Penataran", "Makam Bung Karno", "Pantai selatan Blitar"],
    rundown: [["Pagi", "Perjalanan menuju Blitar"], ["Siang", "Candi Penataran dan Makam Bung Karno"], ["Sore", "Oleh-oleh dan perjalanan pulang"]],
    bawa: "Pakaian sopan, topi, dan payung lipat." },
  { slug: 'karimunjawa', daerah: 'Jawa Tengah & Barat', nama: "Karimunjawa", wilayah: "Jepara, Jawa Tengah", durasi: '3–4 hari', ringkas: "Kepulauan berair jernih di utara Jepara.",
    cocok: "Open trip, outing, rombongan kecil", tempat: ["Pulau Menjangan Kecil", "Tanjung Gelam", "Bukit Love"],
    rundown: [["Hari 1", "Perjalanan ke Jepara dan penyeberangan"], ["Hari 2", "Jelajah pulau dan snorkeling"], ["Hari 3", "Bukit dan pantai, lalu kembali ke Jepara"]],
    bawa: "Baju renang, obat mabuk laut, dan tas kedap air." },
  { slug: 'dieng', daerah: 'Jawa Tengah & Barat', nama: "Dieng", wilayah: "Wonosobo, Jawa Tengah", durasi: '2–3 hari', ringkas: "Dataran tinggi dengan candi, telaga, dan pagi berkabut.",
    cocok: "Gathering kantor, wisata edukasi", tempat: ["Bukit Sikunir", "Telaga Warna", "Kompleks Candi Arjuna", "Kawah Sikidang"],
    rundown: [["Hari 1", "Perjalanan menuju Dieng dan istirahat"], ["Hari 2", "Matahari terbit di Sikunir, telaga, candi, dan kawah"], ["Hari 3", "Oleh-oleh Wonosobo dan perjalanan pulang"]],
    bawa: "Jaket tebal, kupluk, dan sarung tangan." },
  { slug: 'bandung', daerah: 'Jawa Tengah & Barat', nama: "Bandung & Ciwidey", wilayah: "Jawa Barat", durasi: '3 hari', ringkas: "Kawah Putih, kebun teh, dan kota yang enak untuk makan-makan.",
    cocok: "Gathering kantor, kunjungan industri", tempat: ["Kawah Putih", "Kebun teh Rancabali", "Lembang", "Jalan Braga"],
    rundown: [["Hari 1", "Perjalanan menuju Bandung, malam bebas"], ["Hari 2", "Ciwidey dan Kawah Putih, malam acara bersama"], ["Hari 3", "Belanja oleh-oleh dan perjalanan pulang"]],
    bawa: "Jaket, masker untuk area kawah, dan sepatu nyaman." },
  { slug: 'lombok', daerah: 'Bali & Nusa Tenggara', nama: "Lombok & Rinjani", wilayah: "Nusa Tenggara Barat", durasi: '4–5 hari', ringkas: "Pantai selatan untuk bersantai, Rinjani untuk yang ingin mendaki.",
    cocok: "Perjalanan insentif, komunitas pendaki", tempat: ["Gunung Rinjani", "Segara Anak", "Kuta Mandalika", "Gili Trawangan"],
    rundown: [["Hari 1", "Tiba di Lombok dan istirahat"], ["Hari 2", "Desa adat dan pantai selatan"], ["Hari 3", "Penyeberangan ke Gili dan snorkeling"], ["Hari 4", "Oleh-oleh dan perjalanan pulang"]],
    bawa: "Tabir surya, baju renang, dan perlengkapan daki bila ke Rinjani." },
  { slug: 'belitung', daerah: 'Sumatra, Sulawesi & Papua', nama: "Belitung", wilayah: "Kepulauan Bangka Belitung", durasi: '3 hari', ringkas: "Pantai pasir putih di antara batu granit raksasa.",
    cocok: "Perjalanan insentif, keluarga, outing", tempat: ["Tanjung Tinggi", "Pulau Lengkuas", "Tanjung Kelayang"],
    rundown: [["Hari 1", "Penerbangan dan keliling kota Tanjung Pandan"], ["Hari 2", "Jelajah pulau, mercusuar, dan snorkeling"], ["Hari 3", "Pantai, oleh-oleh, dan penerbangan pulang"]],
    bawa: "Baju renang, sandal, dan tabir surya." },
  { slug: 'toba', daerah: 'Sumatra, Sulawesi & Papua', nama: "Danau Toba", wilayah: "Sumatra Utara", durasi: '3–4 hari', ringkas: "Danau vulkanik luas dengan Pulau Samosir di tengahnya.",
    cocok: "Perjalanan insentif, keluarga besar", tempat: ["Pulau Samosir", "Desa Tomok", "Bukit Holbung", "Parapat"],
    rundown: [["Hari 1", "Penerbangan dan perjalanan ke tepi danau"], ["Hari 2", "Penyeberangan ke Samosir dan desa Batak"], ["Hari 3", "Titik pandang danau, oleh-oleh, dan pulang"]],
    bawa: "Jaket tipis, sepatu nyaman, dan pakaian sopan." },
  { slug: 'toraja', daerah: 'Sumatra, Sulawesi & Papua', nama: "Tana Toraja", wilayah: "Sulawesi Selatan", durasi: '4–5 hari', ringkas: "Rumah tongkonan dan pegunungan berkabut.",
    cocok: "Wisata budaya, rombongan kecil", tempat: ["Kete Kesu", "Lolai", "Londa", "Pasar Bolu"],
    rundown: [["Hari 1", "Penerbangan ke Makassar dan perjalanan ke Toraja"], ["Hari 2", "Kete Kesu dan Londa"], ["Hari 3", "Pagi di Lolai dan Pasar Bolu"], ["Hari 4", "Kembali ke Makassar dan pulang"]],
    bawa: "Jaket, pakaian sopan, dan obat mabuk darat." },
];

// Urutan tampil: yang dekat dan paling dicari lebih dulu.
const urutan = ['bromo', 'bali', 'ijen', 'labuan-bajo', 'tumpak-sewu', 'yogyakarta', 'malang', 'nusa-penida', 'baluran', 'karimunjawa', 'raja-ampat', 'dieng', 'blitar', 'lombok', 'belitung', 'bandung', 'toba', 'toraja'];
destinasi.sort((a, b) => urutan.indexOf(a.slug) - urutan.indexOf(b.slug));
// Bujur dan lintang, dipakai peta di halaman destinasi.
export const koordinat = { bromo: [112.953, -7.942], bali: [115.166, -8.275], ijen: [114.242, -8.058], 'labuan-bajo': [119.877, -8.496], 'tumpak-sewu': [112.917, -8.231], yogyakarta: [110.204, -7.608], malang: [112.526, -7.871], 'nusa-penida': [115.476, -8.75], baluran: [114.39, -7.85], karimunjawa: [110.43, -5.86], 'raja-ampat': [130.5, -0.55], dieng: [109.91, -7.21], blitar: [112.209, -8.016], lombok: [116.457, -8.411], belitung: [107.65, -2.55], bandung: [107.402, -7.166], toba: [98.85, 2.6], toraja: [119.9, -3.0] };
export const daerah = ['Jawa Timur', 'Jawa Tengah & Barat', 'Bali & Nusa Tenggara', 'Sumatra, Sulawesi & Papua'];

export const armada = [
  { id: 'mpv', nama: 'Mobil keluarga', maks: 6, contoh: 'Kelas Avanza', harga: 450000, p: 176, t: 70, untuk: 'Keluarga kecil, jemput tamu, dinas' },
  { id: 'hiace', nama: 'Hiace', maks: 14, contoh: 'Toyota Hiace', harga: 1300000, p: 216, t: 92, untuk: 'Tim kantor kecil, keluarga besar' },
  { id: 'elf', nama: 'Elf long', maks: 19, contoh: 'Isuzu Elf', harga: 1400000, p: 280, t: 108, untuk: 'Outing divisi, open trip' },
  { id: 'medium', nama: 'Bus medium', maks: 33, contoh: 'Bus pariwisata medium', harga: 2300000, p: 350, t: 126, untuk: 'Gathering satu kantor cabang' },
  { id: 'big', nama: 'Bus besar', maks: 50, contoh: 'Bus pariwisata besar', harga: 3500000, p: 480, t: 148, untuk: 'Gathering besar, sekolah, instansi' },
];

export const trip = [
  { tujuan: 'Bromo', foto: 'bromo', tgl: '2027-01-16', lama: '1 hari', harga: 350000, kuota: 19, terisi: 11, kumpul: 'Pasuruan, Sidoarjo, Surabaya' },
  { tujuan: 'Yogyakarta & Borobudur', foto: 'yogyakarta', tgl: '2027-01-23', lama: '2 hari 1 malam', harga: 750000, kuota: 33, terisi: 14, kumpul: 'Sidoarjo, Surabaya' },
  { tujuan: 'Bali', foto: 'bali', tgl: '2027-02-05', lama: '3 hari 2 malam', harga: 1150000, kuota: 33, terisi: 33, kumpul: 'Surabaya, Sidoarjo, Pasuruan' },
  { tujuan: 'Bromo', foto: 'bromo', tgl: '2027-02-20', lama: '1 hari', harga: 350000, kuota: 19, terisi: 4, kumpul: 'Pasuruan, Sidoarjo, Surabaya' },
  { tujuan: 'Nusa Penida', foto: 'nusa-penida', tgl: '2027-03-12', lama: '3 hari 2 malam', harga: 1450000, kuota: 14, terisi: 6, kumpul: 'Surabaya, Sidoarjo, Pasuruan' },
];

export const layanan = ['Gathering kantor', 'Outing atau outbound', 'Wisata keluarga', 'Sekolah atau kampus', 'Sewa kendaraan', 'Open trip'];

export const faq = [
  ['Apakah tujuan dan acaranya bisa disesuaikan?', 'Bisa. Rute, hotel, makan, dan susunan acara disusun dari kebutuhan rombongan, jadi contoh rundown di situs ini hanya titik awal.'],
  ['Bagaimana harga rombongan dihitung?', 'Tergantung tanggal, tujuan, jumlah peserta, pilihan hotel, dan acara. Karena itu paket rombongan memakai penawaran, bukan satu harga untuk semua.'],
  ['Kami hanya butuh kendaraan dan sopir, bisa?', 'Bisa. Pilih layanan sewa kendaraan di formulir, lalu tulis rute dan lama pemakaian.'],
  ['Kantor kami di luar Pasuruan, Sidoarjo, dan Surabaya. Bisa dijemput?', 'Tulis lokasi jemput di catatan formulir. Tim akan mengabari apakah bisa dilayani dan berapa tambahannya.'],
];
