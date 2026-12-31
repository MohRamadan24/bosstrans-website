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
  { slug: 'bromo', nama: 'Bromo', wilayah: 'Jawa Timur', durasi: '1–2 hari', ringkas: 'Matahari terbit di atas lautan pasir, dekat dari titik berangkat.',
    cocok: 'Gathering singkat, keluarga, open trip', tempat: ['Penanjakan', 'Kawah Bromo', 'Pasir Berbisik', 'Bukit Teletubbies'],
    rundown: [['Malam', 'Berangkat dari titik jemput menuju kawasan Bromo'], ['Dini hari', 'Pindah ke jip dan naik ke titik matahari terbit'], ['Pagi', 'Kawah, Pasir Berbisik, dan Bukit Teletubbies'], ['Siang', 'Makan siang, lalu perjalanan pulang']],
    bawa: 'Jaket tebal, sarung tangan, masker debu, dan sepatu tertutup.' },
  { slug: 'bali', nama: 'Bali', wilayah: 'Bali', durasi: '3–4 hari', ringkas: 'Danau, pura, dan pantai, dengan banyak pilihan hotel untuk rombongan besar.',
    cocok: 'Gathering kantor, kunjungan industri, keluarga', tempat: ['Ulun Danu Beratan', 'Tanah Lot', 'Pantai Pandawa', 'Pantai Melasti'],
    rundown: [['Hari 1', 'Perjalanan darat dan penyeberangan Ketapang–Gilimanuk'], ['Hari 2', 'Bedugul dan Tanah Lot, malam acara bersama'], ['Hari 3', 'Pantai di Bali selatan, belanja oleh-oleh, perjalanan pulang']],
    bawa: 'Baju ganti, tabir surya, dan pakaian sopan untuk masuk area pura.' },
  { slug: 'nusa-penida', nama: 'Nusa Penida', wilayah: 'Bali', durasi: '3–4 hari', ringkas: 'Tebing Kelingking dan air biru, sambungan yang pas dari trip Bali.',
    cocok: 'Outing tim kecil, open trip', tempat: ['Kelingking', 'Broken Beach', 'Angel’s Billabong', 'Crystal Bay'],
    rundown: [['Hari 1', 'Perjalanan menuju Bali dan istirahat'], ['Hari 2', 'Kapal cepat pagi, keliling sisi barat pulau, kembali sore'], ['Hari 3', 'Waktu bebas di Bali, lalu perjalanan pulang']],
    bawa: 'Sepatu yang tidak licin, topi, dan obat mabuk laut bila perlu.' },
  { slug: 'yogyakarta', nama: 'Yogyakarta & Borobudur', wilayah: 'DIY dan Jawa Tengah', durasi: '2–3 hari', ringkas: 'Candi, budaya, dan kuliner dalam jarak bus yang nyaman.',
    cocok: 'Gathering kantor, wisata edukasi, keluarga', tempat: ['Borobudur', 'Malioboro', 'Lereng Merapi', 'Prambanan'],
    rundown: [['Hari 1', 'Berangkat pagi, sore di Malioboro'], ['Hari 2', 'Borobudur dan lereng Merapi, malam acara bersama'], ['Hari 3', 'Prambanan, oleh-oleh, perjalanan pulang']],
    bawa: 'Topi, payung lipat, dan alas kaki yang nyaman untuk banyak berjalan.' },
  { slug: 'labuan-bajo', nama: 'Labuan Bajo', wilayah: 'Nusa Tenggara Timur', durasi: '3–4 hari', ringkas: 'Pulau Padar, komodo, dan berlayar dari satu pulau ke pulau lain.',
    cocok: 'Perjalanan insentif, outing perusahaan', tempat: ['Pulau Padar', 'Pulau Komodo', 'Pink Beach', 'Manta Point'],
    rundown: [['Hari 1', 'Penerbangan, tiba, dan naik kapal'], ['Hari 2', 'Padar, Komodo, dan Pink Beach'], ['Hari 3', 'Snorkeling, lalu kembali ke pelabuhan dan bandara']],
    bawa: 'Baju renang, sandal gunung, dan tabir surya ramah karang.' },
  { slug: 'raja-ampat', nama: 'Raja Ampat', wilayah: 'Papua Barat Daya', durasi: '5–6 hari', ringkas: 'Gugusan karst dan laut jernih, untuk perjalanan yang disiapkan jauh hari.',
    cocok: 'Perjalanan insentif, rombongan kecil', tempat: ['Piaynemo', 'Telaga Bintang', 'Pasir Timbul', 'Kampung Arborek'],
    rundown: [['Hari 1', 'Penerbangan ke Sorong dan penyeberangan ke Waisai'], ['Hari 2–4', 'Jelajah pulau, snorkeling, dan kampung wisata'], ['Hari 5', 'Kembali ke Sorong dan penerbangan pulang']],
    bawa: 'Tas kedap air, baju renang, dan obat pribadi yang cukup.' },
];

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
