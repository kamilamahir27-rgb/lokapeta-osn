import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, BookOpen, Layers,
  Flame, Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles,
  Pencil, Check, X, SkipForward, Coffee,
  Trophy, CloudCheck, RotateCw, BarChart3, Brain, Calculator, HelpCircle, ArrowRight,
  Sliders, Link2, FileText, Medal, Shuffle, Bot, Send, CalendarDays, ClipboardCheck, AlertCircle,
  Download, Share2
} from 'lucide-react';

const SILABUS_LENGKAP = [
  {
    kode: 'A', nama: 'Iklim & Perubahan Iklim', targetJam: 10,
    submateri: ['Cuaca vs iklim & unsurnya', 'Sirkulasi atmosfer & angin', 'Monsun, ENSO & IOD', 'Klasifikasi iklim (Köppen, Schmidt-Ferguson, Oldeman)', 'Perubahan iklim, mitigasi & adaptasi']
  },
  {
    kode: 'B', nama: 'Kebencanaan & Manajemen Bencana', targetJam: 10,
    submateri: ['Jenis bencana geologi & hidrometeorologi', 'Konsep risiko (bahaya, kerentanan, kapasitas)', 'Siklus manajemen bencana', 'Mitigasi struktural & non-struktural', 'Peta rawan bencana Indonesia']
  },
  {
    kode: 'C', nama: 'Sumber Daya & Manajemen SDA', targetJam: 8,
    submateri: ['Klasifikasi sumber daya', 'Energi fosil & terbarukan', 'Sumber daya air', 'Mineral strategis & konservasi']
  },
  {
    kode: 'D', nama: 'Geografi Lingkungan & Pembangunan Berkelanjutan', targetJam: 8,
    submateri: ['Ekosistem & bioma dunia', 'Daya dukung & jejak ekologis', 'Pencemaran & degradasi lingkungan', 'SDGs & kebijakan lingkungan']
  },
  {
    kode: 'E', nama: 'Geologi, Geomorfologi & Penggunaan Lahan', targetJam: 12,
    submateri: ['Tektonik lempeng, batuan & mineral', 'Tenaga endogen & eksogen', 'Bentang alam fluvial, karst & glasial', 'Bentang alam aeolian, pantai & vulkanik', 'Tanah & penggunaan lahan']
  },
  {
    kode: 'F', nama: 'Geografi Pertanian & Permasalahan Pangan', targetJam: 8,
    submateri: ['Sistem & tipe pertanian dunia', 'Teori lokasi pertanian Von Thünen', 'Revolusi hijau', 'Ketahanan & isu pangan global']
  },
  {
    kode: 'G', nama: 'Kependudukan & Dinamika Penduduk', targetJam: 8,
    submateri: ['Komposisi & piramida penduduk', 'Fertilitas, mortalitas & migrasi', 'Transisi & bonus demografi', 'Persebaran & kepadatan penduduk']
  },
  {
    kode: 'H', nama: 'Geografi Ekonomi & Globalisasi', targetJam: 10,
    submateri: ['Sektor ekonomi', 'Teori lokasi industri (Weber)', 'Rantai pasok & perdagangan internasional', 'Blok perdagangan & globalisasi']
  },
  {
    kode: 'I', nama: 'Pembangunan & Ketimpangan Spasial', targetJam: 8,
    submateri: ['Indikator pembangunan (IPM, Gini)', 'Teori kutub pertumbuhan & pusat-pinggiran', 'Ketimpangan wilayah & kebijakan pembangunan']
  },
  {
    kode: 'J', nama: 'Geografi Kota & Perencanaan Wilayah', targetJam: 10,
    submateri: ['Morfologi & fungsi kota', 'Model struktur kota (Konsentris, Sektoral, Inti Ganda)', 'Urbanisasi & permasalahan kota', 'Peremajaan kota, gentrifikasi & tata ruang']
  },
  {
    kode: 'K', nama: 'Pariwisata & Manajemen Pariwisata', targetJam: 6,
    submateri: ['Daya tarik & komponen wisata', 'Siklus hidup destinasi (Butler)', 'Ekowisata, dampak & manajemen destinasi']
  },
  {
    kode: 'L', nama: 'Geografi Budaya & Identitas Regional', targetJam: 8,
    submateri: ['Difusi budaya', 'Persebaran bahasa, agama & etnis', 'Bentang budaya, identitas regional & geopolitik']
  },
  {
    kode: 'M', nama: 'Perpetaan & Interpretasi Geospasial', targetJam: 12,
    submateri: ['Unsur peta, skala & perhitungan jarak', 'Proyeksi peta & sistem koordinat', 'Peta topografi & garis kontur', 'Penginderaan jauh (Inderaja) & SIG', 'Interpretasi data grafis & diagram']
  },
];

const HARI_LIST = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const STARTER_FLASHCARDS = [
  { kode_materi: 'A', depan: 'Apa perbedaan utama kondisi El Niño vs La Niña di wilayah Indonesia?', belakang: 'El Niño: Suhu muka laut Pasifik Timur menghangat, tekanan udara di Indonesia naik → kemarau panjang / kekeringan. La Niña: Pasifik Timur mendingin, uap air menumpuk di Indonesia → curah hujan tinggi / banjir.' },
  { kode_materi: 'A', depan: 'Sebutkan kriteria klasifikasi iklim Schmidt-Ferguson!', belakang: 'Berdasarkan rasio Q = (Rata-rata bulan kering ÷ Rata-rata bulan basah) × 100%. Bulan kering: CH < 60 mm; Bulan lembab: 60–100 mm; Bulan basah: CH > 100 mm.' },
  { kode_materi: 'B', depan: 'Tuliskan persamaan dasar Risiko Bencana (Disaster Risk)!', belakang: 'R = (H × V) ÷ C — Risiko berbanding lurus dengan Bahaya (Hazard) dan Kerentanan (Vulnerability), serta berbanding terbalik dengan Kapasitas (Capacity).' },
  { kode_materi: 'B', depan: 'Apa perbedaan mitigasi struktural dan non-struktural?', belakang: 'Struktural: pembangunan fisik (tanggul, seawall, bangunan tahan gempa). Non-struktural: kebijakan tata ruang, sistem peringatan dini (EWS), dan edukasi masyarakat.' },
  { kode_materi: 'C', depan: 'Apa yang dimaksud dengan Konsep 3R dan Ekonomi Sirkular dalam pengelolaan SDA?', belakang: 'Reduce, Reuse, Recycle yang diperluas menjadi siklus tertutup (closed-loop) agar limbah satu proses industri menjadi bahan baku industri lain sehingga ekstraksi SDA baru minimal.' },
  { kode_materi: 'C', depan: 'Mengapa air tanah di wilayah pesisir rentan mengalami intrusi air laut?', belakang: 'Karena penyedotan air tanah berlebih menurunkan muka air tanah tawar (piezometrik), sehingga tekanan hidrostatik air laut mendorong air asin masuk ke akuifer daratan.' },
  { kode_materi: 'D', depan: 'Apa perbedaan Daya Dukung Lingkungan (Carrying Capacity) dan Jejak Ekologis (Ecological Footprint)?', belakang: 'Carrying Capacity: batas maksimum populasi yang dapat ditopang lingkungan. Ecological Footprint: luas lahan & perairan produktif yang dibutuhkan untuk memenuhi konsumsi dan menyerap limbah populasi.' },
  { kode_materi: 'D', depan: 'Sebutkan karakteristik utama Bioma Taiga (Hutan Boreal)!', belakang: 'Didominasi tumbuhan konifer / berdaun jarum (pinus, cemara), musim dingin panjang dan sangat dingin, tanah podsol yang asam, tersebar di lintang tinggi belahan bumi utara.' },
  { kode_materi: 'E', depan: 'Sebutkan urutan 3 bentang alam karst dari ukuran terkecil ke terbesar!', belakang: 'Dolina (cekungan bulat kecil) → Uvala (gabungan beberapa dolina) → Polje (lembah karst sangat luas dengan dasar datar dan aliran sungai bawah tanah).' },
  { kode_materi: 'E', depan: 'Apa perbedaan stalaktit, stalagmit, dan pilar (tiang kapur)?', belakang: 'Stalaktit: endapan kalsit menggantung di atap gua. Stalagmit: endapan kalsit tumbuh dari lantai gua. Pilar / kolom: penyatuan stalaktit dan stalagmit.' },
  { kode_materi: 'F', depan: 'Urutkan cincin penggunaan lahan Teori Von Thünen dari pusat pasar ke luar!', belakang: '1) Pasar pusat, 2) Pertanian intensif & peternakan perah (cepat busuk), 3) Hutan produksi (kayu bakar/bangunan berat), 4) Pertanian biji-bijian/gandum, 5) Peternakan ekstensif (ranching).' },
  { kode_materi: 'F', depan: 'Apa dampak negatif Revolusi Hijau terhadap ekosistem pertanian?', belakang: 'Penurunan keanekaragaman hayati (monokultur), resistensi hama akibat pestisida berlebih, eutrofikasi perairan dari pupuk kimia, dan ketergantungan petani pada bibit/pupuk pabrikan.' },
  { kode_materi: 'G', depan: 'Kapan suatu negara mengalami Bonus Demografi?', belakang: 'Ketika proporsi penduduk usia produktif (15–64 tahun) mencapai puncak (>65–70%) sehingga Rasio Ketergantungan (Dependency Ratio) berada di titik terendah (<50).' },
  { kode_materi: 'G', depan: 'Sebutkan 3 tipe Piramida Penduduk dan karakteristiknya!', belakang: '1) Ekspansif (muda): kelahiran tinggi, negara berkembang. 2) Stasioner (granat): kelahiran & kematian seimbang, negara maju. 3) Konstruktif (batu nisan): kelahiran sangat rendah, penduduk menua.' },
  { kode_materi: 'H', depan: 'Dalam Teori Lokasi Industri Alfred Weber, kapan industri berorientasi pada bahan baku (Material Oriented)?', belakang: 'Ketika Indeks Material (IM = Berat bahan baku lokal ÷ Berat produk jadi) bernilai > 1 (bahan baku menyusut drastis saat diolah, contoh: industri gula tebu atau semen).' },
  { kode_materi: 'H', depan: 'Apa perbedaan ekonomi aglomerasi lokalisasi dan urbanisasi?', belakang: 'Ekonomi lokalisasi: penghematan biaya karena berkumpulnya industri sejenis (misal klaster tekstil). Ekonomi urbanisasi: penghematan karena fasilitas perkotaan umum (pelabuhan, bank, universitas).' },
  { kode_materi: 'I', depan: 'Apa yang diukur oleh Koefisien Gini (Gini Ratio)?', belakang: 'Tingkat ketimpangan distribusi pendapatan / kekayaan dalam suatu wilayah (rentang 0 hingga 1; makin mendekati 1 berarti ketimpangan makin tinggi).' },
  { kode_materi: 'I', depan: 'Jelaskan konsep Backwash Effect dan Spread Effect menurut Gunnar Myrdal!', belakang: 'Backwash Effect: pusat pertumbuhan menyedot modal & tenaga kerja terampil dari pinggiran (memperlebar ketimpangan). Spread Effect: kemajuan pusat menetes dan memajukan wilayah sekitarnya.' },
  { kode_materi: 'J', depan: 'Sebutkan 3 teori klasik struktur ruang kota beserta pencetusnya!', belakang: '1) Teori Konsentris — Ernest W. Burgess. 2) Teori Sektoral — Homer Hoyt. 3) Teori Inti Ganda (Multiple Nuclei) — Chauncy Harris & Edward Ullman.' },
  { kode_materi: 'J', depan: 'Apa yang dimaksud dengan Urban Heat Island (Pulau Bahang Perkotaan)?', belakang: 'Fenomena suhu udara di pusat kota lebih hangat dibanding wilayah pedesaan sekitarnya akibat dominasi beton/aspal (albedo rendah), minim vegetasi, dan panas buangan kendaraan/AC.' },
  { kode_materi: 'K', depan: 'Urutkan 6 tahap Siklus Hidup Destinasi Wisata (TALC) menurut Richard Butler!', belakang: '1) Exploration, 2) Involvement, 3) Development, 4) Consolidation, 5) Stagnation, 6) Post-Stagnation (Decline atau Rejuvenation).' },
  { kode_materi: 'K', depan: 'Apa syarat utama suatu destinasi disebut Ekowisata (Ecotourism)?', belakang: 'Berbasis alam, mengedepankan konservasi lingkungan, memberikan edukasi ekologi kepada wisatawan, serta memberdayakan ekonomi dan budaya masyarakat lokal.' },
  { kode_materi: 'L', depan: 'Apa perbedaan Difusi Ekspansi dan Difusi Relokasi dalam geografi budaya?', belakang: 'Difusi Ekspansi: inovasi menyebar ke wilayah sekitar sementara di daerah asal tetap bertahan (menular/hierarkis). Difusi Relokasi: penyebaran melalui perpindahan fisik pembawa budaya (migrasi).' },
  { kode_materi: 'L', depan: 'Apa perbedaan konsep Nation (Bangsa) dan State (Negara)?', belakang: 'Nation: kelompok budaya dengan identitas, sejarah, bahasa, dan keterikatan wilayah bersama. State: entitas politik berdaulat dengan batas wilayah tegas dan pemerintahan yang diakui.' },
  { kode_materi: 'M', depan: 'Bagaimana rumus mencari Contour Interval (CI) pada peta topografi standar Indonesia (RBI)?', belakang: 'CI = (1 ÷ 2000) × Penyebut Skala Peta (dalam satuan meter). Contoh: peta skala 1:50.000 memiliki CI = 25 meter.' },
  { kode_materi: 'M', depan: 'Bagaimana cara membedakan lembah sungai dan punggungan bukit pada garis kontur?', belakang: 'Garis kontur berbentuk huruf V atau U: jika ujung lancip V mengarah ke elevasi lebih TINGGI (hulu), itu adalah LEMBAH / SUNGAI. Jika ujung V mengarah ke elevasi lebih RENDAH, itu adalah PUNGGUNGAN.' },
];

const BANK_SOAL_OSN = [
  {
    id: 'A1', kode: 'A',
    tanya: 'Ketika fenomena Indian Ocean Dipole (IOD) berada pada fase positif kuat bersamaan dengan El Niño, kondisi atmosfer apa yang paling mungkin terjadi di wilayah Indonesia bagian barat dan selatan?',
    opsi: ['Peningkatan pembentukan awan konvektif dan curah hujan ekstrem', 'Penurunan suhu muka laut di barat Sumatra yang memicu kekeringan parah', 'Penguatan angin pasat tenggara yang membawa massa udara basah dari Australia', 'Bergesernya daerah konvergensi antartropis (ITCZ) tepat di atas Jawa'],
    jawaban: 1,
    bahas: 'IOD Positif mendinginkan suhu muka laut di Samudra Hindia bagian timur (barat Sumatra), mengurangi penguapan. Jika bergabung dengan El Niño, Indonesia mengalami kekeringan ekstrem dan risiko karhutla tinggi.'
  },
  {
    id: 'A2', kode: 'A',
    tanya: 'Suatu stasiun pengamat hujan mencatat rata-rata dalam 10 tahun terdapat 3 bulan kering (<60 mm), 2 bulan lembab (60–100 mm), dan 7 bulan basah (>100 mm). Menurut klasifikasi Schmidt-Ferguson, tipe iklim wilayah tersebut adalah...',
    opsi: ['Tipe A (Sangat Basah)', 'Tipe B (Basah)', 'Tipe C (Agak Basah)', 'Tipe D (Sedang)'],
    jawaban: 2,
    bahas: 'Q = (Rata-rata Bulan Kering ÷ Rata-rata Bulan Basah) × 100% = (3 ÷ 7) × 100% = 42,86%. Nilai Q antara 33,3% – 60,0% termasuk golongan Tipe C (Agak Basah).'
  },
  {
    id: 'B1', kode: 'B',
    tanya: 'Zona subduksi di selatan Pulau Jawa (pertemuan Lempeng Indo-Australia dan Eurasia) berpotensi memicu gempa megathrust. Langkah mitigasi non-struktural yang paling efektif mengurangi korban jiwa tsunami adalah...',
    opsi: ['Membangun pemecah gelombang (breakwater) beton setinggi 10 meter di seluruh pantai', 'Menanam vegetasi sabuk hijau mangrove di muara sungai', 'Menetapkan peta zonasi bahaya, jalur evakuasi vertikal, dan sistem peringatan dini (InaTEWS)', 'Mengeruk sedimen dasar laut di sekitar palung Jawa'],
    jawaban: 2,
    bahas: 'Mitigasi non-struktural berfokus pada tata ruang, edukasi, regulasi, dan sistem peringatan dini (EWS), sedangkan breakwater dan sabuk hijau termasuk mitigasi struktural/vegetatif.'
  },
  {
    id: 'B2', kode: 'B',
    tanya: 'Dua desa berada pada jarak yang sama dari puncak gunung api aktif (tingkat bahaya/hazard identik), namun Desa X memiliki banyak lansia dan rumah semi-permanen tanpa jalur evakuasi. Dalam persamaan risiko bencana, Desa X memiliki nilai tinggi pada komponen...',
    opsi: ['Hazard (Bahaya)', 'Vulnerability (Kerentanan)', 'Capacity (Kapasitas)', 'Exposure (Keterpaparan)'],
    jawaban: 1,
    bahas: 'Kerentanan (Vulnerability) mencakup kondisi fisik bangunan, demografi kelompok rentan (lansia/anak), dan sosial-ekonomi yang memperbesar dampak kerusakan saat bencana terjadi.'
  },
  {
    id: 'C1', kode: 'C',
    tanya: 'Indonesia memiliki cadangan nikel laterit terbesar di dunia yang terbentuk dari pelapukan kimia intensif di daerah tropis basah pada batuan induk jenis...',
    opsi: ['Batu gamping (karst) berumur Tersier', 'Batuan beku ultrabasa seperti peridotit dan dunit', 'Batuan sedimen klastik batu pasir kuarsa', 'Batuan metamorf marmer dan kuarsit'],
    jawaban: 1,
    bahas: 'Endapan nikel laterit di Sulawesi dan Maluku Utara berasal dari pelapukan batuan beku ultrabasa (kaya olivin/piroksen) pada iklim tropis dengan curah hujan tinggi.'
  },
  {
    id: 'C2', kode: 'C',
    tanya: 'Penerapan prinsip ekonomi sirkular pada industri pengolahan kelapa sawit ditunjukkan oleh praktik...',
    opsi: ['Membuka lahan gambut baru untuk memperluas kebun inti', 'Mengolah limbah cair POME menjadi biogas pembangkit listrik dan cangkang sawit menjadi biomassa', 'Mengekspor seluruh minyak sawit mentah (CPO) tanpa pengolahan hilir', 'Menggunakan pupuk kimia dosis tinggi untuk mengejar panen jangka pendek'],
    jawaban: 1,
    bahas: 'Ekonomi sirkular mengubah limbah produksi (zero-waste) menjadi sumber energi atau bahan baku bernilai tambah kembali dalam siklus industri.'
  },
  {
    id: 'D1', kode: 'D',
    tanya: 'Fenomena eutrofikasi pada danau seperti Danau Rawa Pening atau Danau Maninjau ditandai oleh ledakan populasi eceng gondok dan alga yang dipicu oleh...',
    opsi: ['Penurunan suhu air permukaan secara drastis akibat angin gunung', 'Akumulasi nutrien fosfat dan nitrat dari limbah pertanian serta pakan keramba jaring apung', 'Meningkatnya salinitas air danau akibat intrusi air laut', 'Berkurangnya intensitas penyinaran matahari sepanjang tahun'],
    jawaban: 1,
    bahas: 'Eutrofikasi adalah pengayaan unsur hara (N dan P) berlebih di perairan tawar dari limpasan pupuk dan sisa pakan ikan, menyebabkan blooming alga dan deplesi oksigen terlarut.'
  },
  {
    id: 'D2', kode: 'D',
    tanya: 'Ketika Jejak Ekologis (Ecological Footprint) suatu negara melampaui Biokapasitas (Biocapacity) wilayahnya sendiri, negara tersebut mengalami...',
    opsi: ['Surplus ekologis dan netral karbon', 'Defisit ekologis yang memaksa impor sumber daya atau degradasi stok alam lokal', 'Keseimbangan daya dukung lingkungan (carrying capacity)', 'Peningkatan indeks keanekaragaman hayati endemik'],
    jawaban: 1,
    bahas: 'Defisit ekologis terjadi apabila permintaan konsumsi sumber daya dan penyerapan limbah populasi lebih besar daripada kemampuan regenerasi ekosistem di wilayah tersebut.'
  },
  {
    id: 'E1', kode: 'E',
    tanya: 'Pada kelokan sungai (meander), proses erosi lateral paling intensif dan pembentukan tebing curam (cut bank) terjadi pada bagian...',
    opsi: ['Sisi dalam kelokan karena kecepatan arus paling lambat', 'Sisi luar kelokan karena kecepatan arus dan gaya sentrifugal paling besar', 'Bagian tengah dasar alur sungai yang lurus', 'Area dataran banjir di belakang tanggul alam (natural levee)'],
    jawaban: 1,
    bahas: 'Di sisi luar kelokan meander arus mengalir paling cepat sehingga mengikis tebing (cut bank), sedangkan di sisi dalam arus melambat dan mengendapkan sedimen (point bar).'
  },
  {
    id: 'E2', kode: 'E',
    tanya: 'Bentang alam karst Gunungsewu (Yogyakarta–Jawa Timur) memiliki ciri khas bukit-bukit kapur berbentuk kerucut membulat yang dipisahkan cekungan tertutup. Tipe morfologi karst ini dikenal sebagai...',
    opsi: ['Tower Karst (Mogote)', 'Cone Karst (Kegelkarst / Sinoid)', 'Pinnacle Karst', 'Polje Karst'],
    jawaban: 1,
    bahas: 'Gunungsewu merupakan contoh klasik Cone Karst (Kegelkarst) dengan ribuan bukit kapur membulat/kerucut, berbeda dengan Tower Karst berdinding vertikal seperti di Maros-Pangkep atau Guilin.'
  },
  {
    id: 'F1', kode: 'F',
    tanya: 'Menurut model lokasi pertanian Johann Heinrich von Thünen, komoditas kayu bakar dan kayu bangunan ditempatkan pada cincin kedua (lebih dekat ke pusat kota dibanding gandum) karena...',
    opsi: ['Pohon hanya dapat tumbuh subur di tanah dekat pusat kota', 'Volume kayu sangat berat dan ongkos angkutnya mahal per satuan jarak', 'Kayu lebih cepat membusuk dibandingkan susu segar dan sayuran', 'Harga jual kayu lebih tinggi daripada produk peternakan intensif'],
    jawaban: 1,
    bahas: 'Pada masa Von Thünen (abad ke-19), transportasi masih menggunakan kereta kuda sehingga kayu yang berat dan memakan ruang memiliki biaya transportasi sangat tinggi.'
  },
  {
    id: 'F2', kode: 'F',
    tanya: 'Sistem pertanian subak di Bali merupakan contoh pertanian berkelanjutan berbasis kearifan lokal yang mengelola distribusi air irigasi berlandaskan filosofi...',
    opsi: ['Revolusi Hijau dan mekanisasi penuh', 'Tri Hita Karana (harmoni manusia, alam, dan Tuhan)', 'Pertanian ladang berpindah (shifting cultivation)', 'Monokultur perkebunan skala besar'],
    jawaban: 1,
    bahas: 'Subak diakui sebagai Warisan Budaya Dunia UNESCO karena tata kelola irigasi komunalnya berakar pada nilai Tri Hita Karana.'
  },
  {
    id: 'G1', kode: 'G',
    tanya: 'Suatu wilayah memiliki jumlah penduduk usia 0–14 tahun sebanyak 250.000 jiwa, usia 15–64 tahun sebanyak 650.000 jiwa, dan usia ≥65 tahun sebanyak 100.000 jiwa. Berapakah Rasio Ketergantungan (Dependency Ratio) wilayah tersebut?',
    opsi: ['38,5', '53,8', '65,0', '185,7'],
    jawaban: 1,
    bahas: 'DR = [(Penduduk 0–14 + Penduduk ≥65) ÷ Penduduk 15–64] × 100 = [(250.000 + 100.000) ÷ 650.000] × 100 = (350.000 ÷ 650.000) × 100 = 53,85.'
  },
  {
    id: 'G2', kode: 'G',
    tanya: 'Pada Tahap 2 model Transisi Demografi klasik, pertumbuhan alami penduduk melonjak sangat cepat karena...',
    opsi: ['Angka kelahiran meningkat tajam sementara angka kematian tetap tinggi', 'Angka kematian menurun drastis akibat perbaikan sanitasi & medis, sementara angka kelahiran masih tinggi', 'Angka kelahiran turun di bawah angka kematian', 'Terjadi gelombang imigrasi besar-besaran dari negara tetangga'],
    jawaban: 1,
    bahas: 'Tahap 2 ditandai penurunan tajam Crude Death Rate (CDR) berkat kemajuan kesehatan dan pangan, sedangkan Crude Birth Rate (CBR) belum turun sehingga terjadi ledakan penduduk.'
  },
  {
    id: 'H1', kode: 'H',
    tanya: 'Sebuah pabrik pengolahan tebu membutuhkan 8 ton tebu segar untuk menghasilkan 1 ton gula pasir. Berdasarkan Teori Lokasi Industri Alfred Weber, pabrik tersebut sebaiknya didirikan di dekat...',
    opsi: ['Pasar konsumen utama karena Indeks Material < 1', 'Perkebunan tebu (sumber bahan baku) karena Indeks Material = 8 (> 1)', 'Titik tengah geometris antara kebun dan pelabuhan', 'Pusat kota besar untuk menekan upah tenaga kerja'],
    jawaban: 1,
    bahas: 'Indeks Material (IM) = Berat bahan baku terlokalisasi ÷ Berat produk jadi = 8 ÷ 1 = 8. Karena IM > 1 (weight-losing industry), lokasi optimal mendekati sumber bahan baku.'
  },
  {
    id: 'H2', kode: 'H',
    tanya: 'Pergeseran lokasi manufaktur padat karya dari negara-negara maju ke negara berkembang di Asia Tenggara dan Asia Selatan dikenal sebagai...',
    opsi: ['Substitusi impor tertutup', 'New International Division of Labor (NIDL)', 'Deindustrialisasi primer', 'Autarki ekonomi regional'],
    jawaban: 1,
    bahas: 'NIDL menjelaskan relokasi rantai produksi global oleh perusahaan multinasional (MNC) ke negara berkembang untuk memanfaatkan biaya tenaga kerja kompetitif.'
  },
  {
    id: 'I1', kode: 'I',
    tanya: 'Dalam diagram Kurva Lorenz, semakin jauh garis kurva melengkung menjauhi garis diagonal pemerataan sempurna (garis 45°), maka...',
    opsi: ['Koefisien Gini mendekati 0 dan distribusi pendapatan makin merata', 'Koefisien Gini mendekati 1 dan ketimpangan pendapatan makin tinggi', 'Pertumbuhan ekonomi wilayah mengalami resesi', 'Pendapatan per kapita penduduk meningkat merata'],
    jawaban: 1,
    bahas: 'Kurva Lorenz memetakan persentase kumulatif penduduk terhadap pendapatan. Makin besar luas area antara garis diagonal dan kurva Lorenz, makin tinggi Koefisien Gini (ketimpangan besar).'
  },
  {
    id: 'I2', kode: 'I',
    tanya: 'Menurut François Perroux, kota atau kawasan industri yang mampu mendorong pertumbuhan ekonomi wilayah sekitarnya melalui keterkaitan hulu-hilir disebut...',
    opsi: ['Hinterland statis', 'Kutub Pertumbuhan (Growth Pole)', 'Zona penyangga (Buffer Zone)', 'Enklave agraris'],
    jawaban: 1,
    bahas: 'Teori Kutub Pertumbuhan (Growth Pole) menyatakan pembangunan tidak muncul merata di semua tempat, melainkan berawal dari titik pusat yang memiliki industri pendorong (propulsive industry).'
  },
  {
    id: 'J1', kode: 'J',
    tanya: 'Model struktur ruang kota Homer Hoyt (Teori Sektoral) menyatakan bahwa perkembangan zona permukiman kelas atas cenderung memanjang mengikuti...',
    opsi: ['Lingkaran konsentris mengelilingi CBD di segala arah', 'Jalur transportasi utama, koridor sungai/pantai indah, atau dataran tinggi yang bebas polusi', 'Zona industri berat di pinggir pelabuhan', 'Area kumuh (slum) di sekitar stasiun kereta'],
    jawaban: 1,
    bahas: 'Homer Hoyt mengamati bahwa kota berkembang dalam bentuk sektor-sektor (irisan kue) yang mengikuti jalur transportasi utama atau koridor lingkungan yang nyaman bagi kelas atas.'
  },
  {
    id: 'J2', kode: 'J',
    tanya: 'Masuknya penduduk berpenghasilan menengah ke atas ke kawasan permukiman tua di pusat kota yang memicu renovasi bangunan sekaligus kenaikan harga sewa sehingga warga lama tergusur disebut...',
    opsi: ['Suburbanisasi', 'Gentrifikasi (Gentrification)', 'Konurbasi', 'Segregasi vertikal'],
    jawaban: 1,
    bahas: 'Gentrifikasi meningkatkan nilai properti dan estetika kawasan kota lama, namun berdampak pada tersingkirnya penduduk berpenghasilan rendah asli setempat.'
  },
  {
    id: 'K1', kode: 'K',
    tanya: 'Pada tahap "Stagnation" dalam model Siklus Hidup Destinasi Wisata (TALC) Richard Butler, kondisi yang dialami destinasi wisata adalah...',
    opsi: ['Wisatawan baru mulai datang dalam jumlah sangat kecil tanpa fasilitas khusus', 'Jumlah kunjungan mencapai puncak kapasitas dukung, fasilitas mulai jenuh, dan daya tarik alami menurun', 'Masyarakat lokal baru mulai membangun penginapan sederhana', 'Destinasi ditutup total untuk pemulihan ekosistem'],
    jawaban: 1,
    bahas: 'Pada fase Stagnation, angka kunjungan telah mencapai batas maksimum daya dukung lingkungan/sosial sehingga destinasi rentan mengalami penurunan (decline) jika tidak diremajakan (rejuvenation).'
  },
  {
    id: 'K2', kode: 'K',
    tanya: 'Konsep wisata minat khusus yang menekankan tanggung jawab konservasi alam, edukasi lingkungan, serta manfaat ekonomi langsung bagi masyarakat adat setempat adalah...',
    opsi: ['Mass Tourism', 'Ekowisata (Ecotourism)', 'Dark Tourism', 'MICE Tourism'],
    jawaban: 1,
    bahas: 'Ekowisata bertumpu pada tiga pilar: konservasi ekologis, edukasi wisatawan, dan pemberdayaan ekonomi lokal.'
  },
  {
    id: 'L1', kode: 'L',
    tanya: 'Penyebaran tren budaya atau inovasi dari kota metropolitan besar (seperti Jakarta) ke kota provinsi, lalu ke kota kabupaten tanpa harus melewati desa-desa di antaranya merupakan contoh...',
    opsi: ['Difusi Relokasi', 'Difusi Hierarkis (Hierarchical Diffusion)', 'Difusi Menular (Contagious Diffusion)', 'Akulturasi paksa'],
    jawaban: 1,
    bahas: 'Difusi hierarkis menyebar melompat mengikuti tingkatan hierarki pusat kekuasaan, ukuran kota, atau status sosial.'
  },
  {
    id: 'L2', kode: 'L',
    tanya: 'Negara yang memiliki bentuk wilayah memanjang dan sempit (seperti Chili atau Vietnam) dalam geografi politik diklasifikasikan sebagai...',
    opsi: ['Compact State', 'Elongated State', 'Fragmented State', 'Perforated State'],
    jawaban: 1,
    bahas: 'Elongated state memiliki bentuk memanjang yang sering kali menghadapi tantangan integrasi transportasi dan komunikasi antara wilayah ujung utara dan selatan.'
  },
  {
    id: 'M1', kode: 'M',
    tanya: 'Pada peta topografi Rupa Bumi Indonesia (RBI) berskala 1 : 25.000, jarak titik P dan Q di peta adalah 4 cm. Titik P berada pada garis kontur ke-2 di atas pantai (0 mdpl), sedangkan Q berada pada garis kontur ke-6. Berapakah kemiringan lereng PQ dalam persen?',
    opsi: ['2,5%', '5,0%', '10,0%', '12,5%'],
    jawaban: 1,
    bahas: 'CI = (1 ÷ 2000) × 25.000 = 12,5 m. Beda tinggi (Δh) = (6 - 2) × 12,5 m = 50 m. Jarak datar (d) = 4 cm × 25.000 = 100.000 cm = 1.000 m. Kemiringan lereng = (50 ÷ 1.000) × 100% = 5,0%.'
  },
  {
    id: 'M2', kode: 'M',
    tanya: 'Dalam interpretasi citra penginderaan jauh, perkebunan kelapa sawit dapat dibedakan dari hutan hujan tropis alami terutama berdasarkan unsur interpretasi...',
    opsi: ['Rona yang selalu putih cerah', 'Pola yang teratur (jarak tanam seragam) dan tekstur yang seragam', 'Bayangan yang selalu menghadap ke timur', 'Situs yang selalu berada di puncak pegunungan'],
    jawaban: 1,
    bahas: 'Perkebunan memiliki pola tanam geometris/teratur dengan tinggi tajuk seragam, sedangkan hutan alami memiliki pola acak dan tekstur kasar tidak seragam.'
  },
];

const PANGKAT_LIST = [
  { lvl: 1, nama: 'PENGAMAT CAKRAWALA', min: 0, max: 500, elevasi: '120 mdpl' },
  { lvl: 2, nama: 'KARTOGRAFER PEMULA', min: 501, max: 1500, elevasi: '450 mdpl' },
  { lvl: 3, nama: 'SURVEYOR LAPANGAN', min: 1501, max: 3000, elevasi: '890 mdpl' },
  { lvl: 4, nama: 'ANALIS SPASIAL', min: 3001, max: 5000, elevasi: '1.350 mdpl' },
  { lvl: 5, nama: 'PENJELAJAH GEOSFER', min: 5001, max: 8000, elevasi: '1.920 mdpl' },
  { lvl: 6, nama: 'AHLI KLIMATOLOGI', min: 8001, max: 12000, elevasi: '2.480 mdpl' },
  { lvl: 7, nama: 'GEOGRAF REGIONAL', min: 12001, max: 17000, elevasi: '3.100 mdpl' },
  { lvl: 8, nama: 'PERENCANA WILAYAH', min: 17001, max: 23000, elevasi: '3.676 mdpl' },
  { lvl: 9, nama: 'KOMANDAN EKSPEDISI', min: 23001, max: 30000, elevasi: '4.200 mdpl' },
  { lvl: 10, nama: 'KANDIDAT ELIT OSN', min: 30001, max: 40000, elevasi: '4.884 mdpl' },
  { lvl: 11, nama: 'CALON FINALIS NASIONAL', min: 40001, max: 55000, elevasi: '6.190 mdpl' },
  { lvl: 12, nama: 'GRAND GEOGRAPHER', min: 55001, max: 999999, elevasi: '8.848 mdpl' },
];

const DEFAULT_EVENTS = [
  { nama_event: 'OSN-S (Tingkat Sekolah)', tanggal_target: '2027-02-10', status: 'Perkiraan' },
  { nama_event: 'OSN-K (Kabupaten/Kota)', tanggal_target: '2027-06-18', status: 'Perkiraan' },
  { nama_event: 'OSN-P (Provinsi)', tanggal_target: '2027-07-28', status: 'Perkiraan' },
  { nama_event: 'OSN Nasional (Final)', tanggal_target: '2027-09-15', status: 'Perkiraan' },
];

function getTodayWIB() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
}

function addDaysToWIB(days) {
  const base = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  base.setDate(base.getDate() + days);
  return base.toLocaleDateString('en-CA');
}

function formatTanggalHariIni() {
  return new Date().toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function calculateSM2(card, quality) {
  let repetitions = card.repetitions || 0;
  let interval = card.interval_days || 0;
  let ef = Number(card.ease_factor) || 2.5;

  if (quality < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.max(1, Math.round(interval * ef));
    repetitions += 1;
  }

  ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (ef < 1.3) ef = 1.3;
  ef = Math.round(ef * 100) / 100;

  return {
    repetitions,
    interval_days: interval,
    ease_factor: ef,
    due_date: addDaysToWIB(interval),
  };
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
  } catch (e) {}
}

function FormattedAiText({ text }) {
  if (!text) return null;

  const cleaned = text
    .replace(/\\\(|\\\)|\\\[|\\\]/g, '')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/<br\s*\/?>/gi, '\n');

  const lines = cleaned.split('\n');

  const renderInlineBold = (lineStr) => {
    const parts = lineStr.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-extrabold text-emerald-900 dark:text-emerald-300">{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (/^\|?[-:\s|]+\|?$/.test(line) && line.includes('-')) return null;

        if (line.startsWith('|') && line.endsWith('|')) {
          const cells = line.split('|').map(c => c.trim()).filter(Boolean);
          return (
            <div key={idx} className="p-2.5 rounded-xl bg-emerald-600/10 border border-emerald-600/20 text-xs">
              <div className="font-bold">{renderInlineBold(cells[0] || '')}</div>
              {cells.slice(1).map((c, ci) => (
                <div key={ci} className="opacity-85 mt-0.5">{renderInlineBold(c)}</div>
              ))}
            </div>
          );
        }

        if (line.startsWith('### ') || line.startsWith('## ')) {
          return (
            <p key={idx} className="font-extrabold text-sm text-emerald-800 dark:text-amber-300 pt-1">
              {renderInlineBold(line.replace(/^#{2,3}\s+/, ''))}
            </p>
          );
        }

        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">•</span>
              <div className="flex-1">{renderInlineBold(line.slice(2))}</div>
            </div>
          );
        }

        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

function CeramicGeoBackdrop({ darkMode, activeTheme }) {
  const getBgStyle = () => {
    if (activeTheme === 'focus') {
      return darkMode
        ? 'radial-gradient(circle at 18% 15%, rgba(239,68,68,0.28), transparent 50%), radial-gradient(circle at 82% 80%, rgba(245,158,11,0.22), transparent 50%), #180C0E'
        : 'radial-gradient(circle at 15% 15%, rgba(244,63,94,0.28), transparent 50%), radial-gradient(circle at 85% 25%, rgba(251,146,60,0.28), transparent 50%), radial-gradient(circle at 50% 85%, rgba(253,186,116,0.32), transparent 55%), #F6E6E4';
    }
    if (activeTheme === 'shortBreak') {
      return darkMode
        ? 'radial-gradient(circle at 18% 15%, rgba(20,184,166,0.28), transparent 50%), radial-gradient(circle at 82% 80%, rgba(16,185,129,0.22), transparent 50%), #091819'
        : 'radial-gradient(circle at 15% 15%, rgba(20,184,166,0.28), transparent 50%), radial-gradient(circle at 85% 25%, rgba(52,211,153,0.28), transparent 50%), radial-gradient(circle at 50% 85%, rgba(103,232,249,0.30), transparent 55%), #E2F1EF';
    }
    if (activeTheme === 'longBreak') {
      return darkMode
        ? 'radial-gradient(circle at 18% 15%, rgba(59,130,246,0.28), transparent 50%), radial-gradient(circle at 82% 80%, rgba(99,102,241,0.22), transparent 50%), #0A1122'
        : 'radial-gradient(circle at 15% 15%, rgba(59,130,246,0.28), transparent 50%), radial-gradient(circle at 85% 25%, rgba(56,189,248,0.28), transparent 50%), radial-gradient(circle at 50% 85%, rgba(129,140,248,0.28), transparent 55%), #E3ECF8';
    }
    return darkMode
      ? 'radial-gradient(circle at 15% 12%, rgba(16,185,129,0.24), transparent 45%), radial-gradient(circle at 85% 22%, rgba(14,165,233,0.24), transparent 48%), radial-gradient(circle at 50% 85%, rgba(245,158,11,0.16), transparent 50%), #08111A'
      : 'radial-gradient(circle at 12% 10%, rgba(52,211,153,0.34), transparent 45%), radial-gradient(circle at 88% 18%, rgba(56,189,248,0.34), transparent 48%), radial-gradient(circle at 75% 75%, rgba(251,191,36,0.24), transparent 50%), radial-gradient(circle at 20% 85%, rgba(45,212,191,0.30), transparent 48%), #E6EFEA';
  };

  const contourMajor = darkMode ? 'rgba(52, 211, 153, 0.16)' : 'rgba(6, 95, 70, 0.16)';
  const contourMinor = darkMode ? 'rgba(56, 189, 248, 0.10)' : 'rgba(2, 132, 199, 0.12)';
  const gridLine = darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)';
  const labelFill = darkMode ? 'rgba(167, 243, 208, 0.22)' : 'rgba(6, 78, 59, 0.28)';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 transition-all duration-700" style={{ background: getBgStyle() }} />
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="ceramic-topo" width="260" height="260" patternUnits="userSpaceOnUse">
            <path d="M 260 0 L 0 0 0 260" fill="none" stroke={gridLine} strokeWidth="1" />
            <path d="M 130 0 L 130 260 M 0 130 L 260 130" fill="none" stroke={gridLine} strokeWidth="0.6" strokeDasharray="3 4" />
            <path d="M-20,55 C45,15 115,100 180,50 C215,20 245,50 280,40" fill="none" stroke={contourMajor} strokeWidth="1.4" />
            <path d="M-20,82 C50,42 110,122 180,77 C215,47 245,77 280,67" fill="none" stroke={contourMinor} strokeWidth="1" />
            <path d="M-20,175 C60,135 125,220 195,165 C225,140 250,165 280,155" fill="none" stroke={contourMajor} strokeWidth="1.4" />
            <ellipse cx="130" cy="125" rx="48" ry="25" transform="rotate(-12 130 125)" fill="none" stroke={contourMajor} strokeWidth="1.3" />
            <ellipse cx="130" cy="125" rx="26" ry="12" transform="rotate(-12 130 125)" fill="none" stroke={contourMinor} strokeWidth="1" />
            <polygon points="130,120 126,128 134,128" fill={contourMajor} />
            <text x="10" y="15" fill={labelFill} fontSize="8.5" fontFamily="monospace">07°33'S 109°40'E</text>
            <text x="160" y="114" fill={labelFill} fontSize="8" fontFamily="monospace">▲ 3.676m</text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ceramic-topo)" />
      </svg>
      <div className={`absolute top-[48%] inset-x-0 border-t border-dashed flex justify-between px-4 text-[8.5px] font-mono tracking-widest ${
        darkMode ? 'border-emerald-400/20 text-emerald-300/35' : 'border-emerald-900/20 text-emerald-950/35'
      }`}>
        <span>0°00'00" EQUATOR • NUSANTARA</span>
        <span>PROYEKSI MERCATOR</span>
      </div>
      <svg viewBox="0 0 200 200" className={`w-72 h-72 fixed -bottom-12 -right-12 ${
        darkMode ? 'text-emerald-300/10' : 'text-emerald-950/10'
      }`}>
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="66" fill="none" stroke="currentColor" strokeWidth="1" />
        <polygon points="100,8 112,88 100,100 88,88" fill="currentColor" />
        <polygon points="100,192 112,112 100,100 88,112" fill="currentColor" opacity="0.45" />
        <polygon points="8,100 88,88 100,100 88,112" fill="currentColor" opacity="0.45" />
        <polygon points="192,100 112,88 100,100 112,112" fill="currentColor" opacity="0.45" />
        <text x="95" y="24" fontSize="12" fontWeight="bold" fill="currentColor">U</text>
      </svg>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMsg, setAuthMsg] = useState('');

  // UI & Navigasi
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('markas');
  const [toastMsg, setToastMsg] = useState('');
  const [lastSyncedTime, setLastSyncedTime] = useState('');

  // Data Aplikasi
  const [sessions, setSessions] = useState([]);
  const [events, setEvents] = useState([]);
  const [xpEvents, setXpEvents] = useState([]);
  const [dailySummaries, setDailySummaries] = useState([]);
  const [missions, setMissions] = useState([]);
  const [topicProgress, setTopicProgress] = useState([]);
  const [expandedMateri, setExpandedMateri] = useState('A');

  // R4-A: Modal 12 Jenjang Pangkat & Log Mutasi XP
  const [showRankModal, setShowRankModal] = useState(false);

  // R4-A: Catatan & Tautan per Submateri Silabus
  const [editingSubKey, setEditingSubKey] = useState(null);
  const [subCatatanInput, setSubCatatanInput] = useState('');
  const [subTautanInput, setSubTautanInput] = useState('');

  // Data Flashcard SM-2, Edit Kartu & Cram Mode
  const [flashcards, setFlashcards] = useState([]);
  const [flashReviews, setFlashReviews] = useState([]);
  const [flashSubTab, setFlashSubTab] = useState('review');
  const [flashFilterKode, setFlashFilterKode] = useState('ALL');
  const [isFlipped, setIsFlipped] = useState(false);
  const [newCardKode, setNewCardKode] = useState('A');
  const [newCardFront, setNewCardFront] = useState('');
  const [newCardBack, setNewCardBack] = useState('');
  const [loadingStarter, setLoadingStarter] = useState(false);

  const [isCramMode, setIsCramMode] = useState(false);
  const [cramIndex, setCramIndex] = useState(0);
  const [editingCardId, setEditingCardId] = useState(null);
  const [editCardKode, setEditCardKode] = useState('A');
  const [editCardFront, setEditCardFront] = useState('');
  const [editCardBack, setEditCardBack] = useState('');

  // R4-B: Tab Latih (Bank Soal, Filter Soal Salah, Tryout Ujian, 7 Kalkulator Geografi)
  const [latihSubTab, setLatihSubTab] = useState('kuis');
  const [quizFilterKode, setQuizFilterKode] = useState('ALL');
  const [onlyWrongFilter, setOnlyWrongFilter] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizAttempts, setQuizAttempts] = useState([]);

  // State Paket Tryout Ujian Berwaktu (R4-B)
  const [tryoutActive, setTryoutActive] = useState(false);
  const [tryoutFinished, setTryoutFinished] = useState(false);
  const [tryoutQuestions, setTryoutQuestions] = useState([]);
  const [tryoutAnswers, setTryoutAnswers] = useState({});
  const [tryoutSecsLeft, setTryoutSecsLeft] = useState(20 * 60);

  // 7 Kalkulator Geografi
  const [calcSkala, setCalcSkala] = useState('50000');
  const [calcJarakPeta, setCalcJarakPeta] = useState('4');
  const [calcKonturSkala, setCalcKonturSkala] = useState('25000');
  const [calcBedaKontur, setCalcBedaKontur] = useState('4');
  const [calcKonturJP, setCalcKonturJP] = useState('4');
  const [sfBulanKering, setSfBulanKering] = useState('3');
  const [sfBulanBasah, setSfBulanBasah] = useState('7');
  const [oldemanBB, setOldemanBB] = useState('7');
  const [oldemanBK, setOldemanBK] = useState('2');
  const [bpJarakAB, setBpJarakAB] = useState('60');
  const [bpPendudukA, setBpPendudukA] = useState('800000');
  const [bpPendudukB, setBpPendudukB] = useState('200000');
  const [weberBahanBaku, setWeberBahanBaku] = useState('8');
  const [weberProdukJadi, setWeberProdukJadi] = useState('1');
  const [demoMuda, setDemoMuda] = useState('250000');
  const [demoProduktif, setDemoProduktif] = useState('650000');
  const [demoTua, setDemoTua] = useState('100000');

  // R5: Smart Study Schedule (Jadwal Belajar Mingguan)
  const [schedules, setSchedules] = useState([]);
  const [schedHari, setSchedHari] = useState('Senin');
  const [schedKode, setSchedKode] = useState('A');
  const [schedDurasi, setSchedDurasi] = useState(45);
  const [schedCatatan, setSchedCatatan] = useState('');

  // R5: AI Tutor Geografi ("Mentor OSN")
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: 'assistant',
      content: 'Halo Penjelajah! Saya **Mentor OSN Geografi LokaPeta**. Tanyakan materi silabus A–M, minta bedah soal hitungan (kontur, iklim, Weber, demografi), atau minta kuis lisan cepat!'
    }
  ]);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiProviderLabel, setAiProviderLabel] = useState('OpenRouter / Groq');
  const aiEndRef = useRef(null);

  // State Tambah & Edit Countdown
  const [newEventName, setNewEventName] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [editingEventId, setEditingEventId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editStatus, setEditStatus] = useState('');

  // Timer & Siklus Pomodoro
  const [timerMode, setTimerMode] = useState('pomodoro');
  const [pomoPhase, setPomoPhase] = useState('focus');
  const [pomoCycleCount, setPomoCycleCount] = useState(1);
  const [customFocusMins, setCustomFocusMins] = useState(25);
  const [customShortMins, setCustomShortMins] = useState(5);
  const [customLongMins, setCustomLongMins] = useState(15);
  const [autoStartNext, setAutoStartNext] = useState(false);
  const [showTimerSettings, setShowTimerSettings] = useState(false);

  const [selectedKode, setSelectedKode] = useState('A');
  const [isRunning, setIsRunning] = useState(false);
  const [accumulatedSecs, setAccumulatedSecs] = useState(0);
  const [displaySecs, setDisplaySecs] = useState(25 * 60);
  const [refleksi, setRefleksi] = useState('');
  const startTimeRef = useRef(null);

  // Daftar Tugas Sesi
  const [sessionTasks, setSessionTasks] = useState([
    { id: 1, text: 'Pahami konsep dasar & catatan sektor ini', done: false },
    { id: 2, text: 'Kerjakan minimal 5 soal latihan OSN terkait', done: false },
  ]);
  const [newTaskText, setNewTaskText] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) loadAllData();
  }, [session]);

  useEffect(() => {
    aiEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiMessages, showAiModal]);

  useEffect(() => {
    if (!tryoutActive || tryoutFinished) return;
    const t = setInterval(() => {
      setTryoutSecsLeft(prev => {
        if (prev <= 1) {
          finishTryout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [tryoutActive, tryoutFinished, tryoutAnswers]);

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4500);
  }

  function updateSyncTimestamp() {
    const now = new Date().toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit' });
    setLastSyncedTime(now);
  }

  async function loadAllData() {
    await Promise.all([
      fetchSessions(),
      fetchEvents(),
      fetchXpEvents(),
      fetchDailySummaries(),
      fetchOrInitMissions(),
      fetchTopicProgress(),
      fetchFlashcards(),
      fetchFlashReviews(),
      fetchQuizAttempts(),
      fetchSchedules(),
    ]);
    updateSyncTimestamp();
  }

  function getTargetSeconds() {
    if (timerMode === '5menit') return 5 * 60;
    if (pomoPhase === 'focus') return Math.max(1, customFocusMins) * 60;
    if (pomoPhase === 'shortBreak') return Math.max(1, customShortMins) * 60;
    return Math.max(1, customLongMins) * 60;
  }

  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        const now = Date.now();
        const currentElapsed = Math.floor((now - startTimeRef.current) / 1000) + accumulatedSecs;
        if (timerMode === 'stopwatch') {
          setDisplaySecs(currentElapsed);
        } else {
          const target = getTargetSeconds();
          const remaining = Math.max(0, target - currentElapsed);
          setDisplaySecs(remaining);
          if (remaining === 0) {
            handlePhaseComplete(target);
          }
        }
      }, 500);
    } else {
      if (timerMode === 'stopwatch') {
        setDisplaySecs(accumulatedSecs);
      } else {
        setDisplaySecs(Math.max(0, getTargetSeconds() - accumulatedSecs));
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, accumulatedSecs, timerMode, pomoPhase, pomoCycleCount, customFocusMins, customShortMins, customLongMins]);

  async function handlePhaseComplete(targetSecs) {
    setIsRunning(false);
    setAccumulatedSecs(0);
    playChime();

    if (timerMode === '5menit') {
      setAccumulatedSecs(300);
      setTimerMode('stopwatch');
      showToast('Pemanasan 5 menit selesai! Lanjut terus atau simpan sesi.');
      return;
    }

    if (pomoPhase === 'focus') {
      await saveFocusSession(targetSecs);
      if (pomoCycleCount % 4 === 0) {
        setPomoPhase('longBreak');
        setDisplaySecs(customLongMins * 60);
        showToast(`Siklus #${pomoCycleCount} selesai! Istirahat Panjang ${customLongMins} menit.`);
      } else {
        setPomoPhase('shortBreak');
        setDisplaySecs(customShortMins * 60);
        showToast(`Siklus #${pomoCycleCount} selesai! Istirahat Pendek ${customShortMins} menit.`);
      }
      if (autoStartNext) {
        startTimeRef.current = Date.now();
        setIsRunning(true);
      }
    } else {
      const nextCycle = pomoPhase === 'longBreak' ? 1 : pomoCycleCount + 1;
      setPomoCycleCount(nextCycle);
      setPomoPhase('focus');
      setDisplaySecs(customFocusMins * 60);
      showToast(`Istirahat selesai! Siap masuk Siklus Fokus #${nextCycle}.`);
      if (autoStartNext) {
        startTimeRef.current = Date.now();
        setIsRunning(true);
      }
    }
  }

  function switchPomoPhase(phase) {
    if (isRunning) return;
    setAccumulatedSecs(0);
    setPomoPhase(phase);
    if (phase === 'focus') setDisplaySecs(customFocusMins * 60);
    else if (phase === 'shortBreak') setDisplaySecs(customShortMins * 60);
    else setDisplaySecs(customLongMins * 60);
  }

  async function handleAuth(e) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthMsg('');
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setAuthMsg(error.message);
      else setAuthMsg('Akun berhasil dibuat! Silakan masuk.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setAuthMsg('Gagal masuk: ' + error.message);
    }
    setAuthLoading(false);
  }

  async function fetchSessions() {
    const { data } = await supabase.from('study_sessions').select('*').order('dibuat', { ascending: false });
    if (data) setSessions(data);
  }

  async function fetchEvents() {
    const { data } = await supabase.from('countdown_events').select('*').order('tanggal_target', { ascending: true });
    if (data && data.length > 0) {
      setEvents(data);
    } else if (data && data.length === 0 && session) {
      const toInsert = DEFAULT_EVENTS.map(ev => ({ ...ev, user_id: session.user.id }));
      const { data: inserted } = await supabase.from('countdown_events').insert(toInsert).select();
      if (inserted) setEvents(inserted);
    }
  }

  async function fetchXpEvents() {
    const { data } = await supabase.from('xp_events').select('*').order('dibuat', { ascending: false });
    if (data) setXpEvents(data);
  }

  async function fetchDailySummaries() {
    const { data } = await supabase.from('daily_summary').select('*').order('tanggal_wib', { ascending: false });
    if (data) setDailySummaries(data);
  }

  async function fetchTopicProgress() {
    const { data } = await supabase.from('topic_progress').select('*');
    if (data) setTopicProgress(data);
  }

  async function fetchFlashcards() {
    const { data } = await supabase.from('flashcards').select('*').order('due_date', { ascending: true });
    if (data) setFlashcards(data);
  }

  async function fetchFlashReviews() {
    const { data } = await supabase.from('flashcard_reviews').select('*').order('dibuat', { ascending: false });
    if (data) setFlashReviews(data);
  }

  async function fetchQuizAttempts() {
    const { data } = await supabase.from('quiz_attempts').select('*').order('dibuat', { ascending: false });
    if (data) setQuizAttempts(data);
  }

  async function fetchSchedules() {
    const { data } = await supabase.from('study_schedules').select('*').order('dibuat', { ascending: true });
    if (data) setSchedules(data);
  }

  async function fetchOrInitMissions() {
    const today = getTodayWIB();
    const { data } = await supabase.from('daily_missions').select('*').eq('tanggal_wib', today);
    if (data && data.length > 0) {
      setMissions(data);
    } else if (session) {
      const defaultMissions = [
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_5m', judul: 'Pemanasan ekspedisi minimal 5 menit', xp_reward: 50, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_25m', judul: 'Selesaikan 1 siklus Pomodoro fokus', xp_reward: 100, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_silabus', judul: 'Petakan progres 1 submateri di Silabus', xp_reward: 75, selesai: false },
      ];
      const { data: inserted } = await supabase.from('daily_missions').insert(defaultMissions).select();
      if (inserted) setMissions(inserted);
    }
  }

  async function addXp(sumber, jumlah) {
    if (jumlah <= 0) return;
    await supabase.from('xp_events').insert([{ user_id: session.user.id, sumber, jumlah }]);
    fetchXpEvents();
  }

  async function completeMission(kodeMisi) {
    const targetMission = missions.find(m => m.kode_misi === kodeMisi && !m.selesai);
    if (!targetMission) return;
    await supabase.from('daily_missions').update({ selesai: true }).eq('id', targetMission.id);
    await addXp(`Misi Harian: ${targetMission.judul}`, targetMission.xp_reward);
    fetchOrInitMissions();
  }

  // FUNGSI R5: SMART STUDY SCHEDULE
  async function handleAddSchedule(e) {
    e.preventDefault();
    const { error } = await supabase.from('study_schedules').insert([{
      user_id: session.user.id,
      hari: schedHari,
      kode_materi: schedKode,
      durasi_menit: Number(schedDurasi) || 45,
      catatan: schedCatatan.trim() || 'Fokus konsep & latihan soal',
      selesai: false
    }]);
    if (!error) {
      setSchedCatatan('');
      fetchSchedules();
      updateSyncTimestamp();
      showToast(`Jadwal ${schedHari} ditambahkan!`);
    }
  }

  async function handleToggleSchedule(item) {
    const nextDone = !item.selesai;
    await supabase.from('study_schedules').update({ selesai: nextDone }).eq('id', item.id);
    if (nextDone) {
      await addXp(`Jadwal Mingguan [${item.hari} - ${item.kode_materi}]`, 30);
      showToast('Jadwal selesai! +30 XP');
    }
    fetchSchedules();
    updateSyncTimestamp();
  }

  async function handleDeleteSchedule(id) {
    await supabase.from('study_schedules').delete().eq('id', id);
    fetchSchedules();
    updateSyncTimestamp();
  }

  async function handleAutoGenerateSchedule() {
    const rankedSectors = [...SILABUS_LENGKAP]
      .map(m => ({
        kode: m.kode,
        nama: m.nama,
        secs: sessions.filter(s => s.kode_materi === m.kode).reduce((a, b) => a + b.durasi_detik, 0)
      }))
      .sort((a, b) => a.secs - b.secs)
      .slice(0, 7);

    const payload = HARI_LIST.map((hari, idx) => ({
      user_id: session.user.id,
      hari,
      kode_materi: rankedSectors[idx].kode,
      durasi_menit: idx >= 5 ? 60 : 45,
      catatan: `Prioritas Otomatis: ${rankedSectors[idx].nama}`,
      selesai: false
    }));

    const { error } = await supabase.from('study_schedules').insert(payload);
    if (!error) {
      fetchSchedules();
      updateSyncTimestamp();
      showToast('7 Jadwal Prioritas Minggu Ini otomatis dibuat!');
    }
  }

  // FUNGSI R5: AI TUTOR GEOGRAFI
  async function handleSendAiMessage(customPrompt) {
    const text = (customPrompt || aiInput).trim();
    if (!text || aiLoading) return;

    const updatedMsgs = [...aiMessages, { role: 'user', content: text }];
    setAiMessages(updatedMsgs);
    if (!customPrompt) setAiInput('');
    setAiLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMsgs,
          contextInfo: `Pangkat ${currentRank.nama} (${totalXP} XP), Streak ${activeStreak} hari, Akurasi Kuis ${quizAccuracy}%, Bab aktif di Timer: [${selectedKode}].`
        })
      });
      const data = await res.json();
      if (res.ok && data.reply) {
        setAiMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
        if (data.provider) setAiProviderLabel(data.provider);
      } else {
        setAiMessages(prev => [...prev, {
          role: 'assistant',
          content: `⚠️ ${data.error || 'Gagal terhubung ke AI Tutor. Pastikan OPENROUTER_API_KEY atau GROQ_API_KEY sudah diisi di Environment Variables Vercel.'}`
        }]);
      }
    } catch (err) {
      setAiMessages(prev => [...prev, {
        role: 'assistant',
        content: '⚠️ Tidak dapat menjangkau endpoint `/api/tutor`. Pastikan aplikasi sudah dideploy di Vercel.'
      }]);
    }
    setAiLoading(false);
  }

  // FUNGSI FLASHCARD
  async function handleLoadStarterDeck() {
    setLoadingStarter(true);
    const today = getTodayWIB();
    const payload = STARTER_FLASHCARDS.map(c => ({
      user_id: session.user.id,
      kode_materi: c.kode_materi,
      depan: c.depan,
      belakang: c.belakang,
      repetitions: 0,
      interval_days: 0,
      ease_factor: 2.5,
      due_date: today,
    }));
    const { error } = await supabase.from('flashcards').insert(payload);
    setLoadingStarter(false);
    if (!error) {
      await fetchFlashcards();
      updateSyncTimestamp();
      showToast('26 Kartu Starter OSN Geografi (A–M) berhasil dimuat!');
    }
  }

  async function handleCreateFlashcard(e) {
    e.preventDefault();
    if (!newCardFront.trim() || !newCardBack.trim()) return;
    const today = getTodayWIB();
    const { error } = await supabase.from('flashcards').insert([{
      user_id: session.user.id,
      kode_materi: newCardKode,
      depan: newCardFront.trim(),
      belakang: newCardBack.trim(),
      repetitions: 0,
      interval_days: 0,
      ease_factor: 2.5,
      due_date: today,
    }]);
    if (!error) {
      setNewCardFront('');
      setNewCardBack('');
      await fetchFlashcards();
      updateSyncTimestamp();
      showToast('Kartu baru ditambahkan ke dek!');
    }
  }

  function startEditingCard(c) {
    setEditingCardId(c.id);
    setEditCardKode(c.kode_materi);
    setEditCardFront(c.depan);
    setEditCardBack(c.belakang);
  }

  async function handleSaveEditCard(id) {
    if (!editCardFront.trim() || !editCardBack.trim()) return;
    const { error } = await supabase.from('flashcards').update({
      kode_materi: editCardKode,
      depan: editCardFront.trim(),
      belakang: editCardBack.trim(),
    }).eq('id', id);
    if (!error) {
      setEditingCardId(null);
      await fetchFlashcards();
      updateSyncTimestamp();
      showToast('Kartu berhasil diperbarui!');
    }
  }

  async function handleDeleteFlashcard(id) {
    await supabase.from('flashcards').delete().eq('id', id);
    fetchFlashcards();
    updateSyncTimestamp();
  }

  async function handleRateFlashcard(card, quality) {
    if (isCramMode) {
      setIsFlipped(false);
      setCramIndex(prev => prev + 1);
      showToast('Latihan Bebas: Lanjut ke kartu berikutnya');
      return;
    }

    const updated = calculateSM2(card, quality);
    const today = getTodayWIB();

    await supabase.from('flashcards').update(updated).eq('id', card.id);
    await supabase.from('flashcard_reviews').insert([{
      user_id: session.user.id,
      card_id: card.id,
      tanggal_wib: today,
      rating: quality,
    }]);

    await addXp(`Review Flashcard [${card.kode_materi}]`, 10);
    setIsFlipped(false);
    await Promise.all([fetchFlashcards(), fetchFlashReviews()]);
    updateSyncTimestamp();
    showToast(`+10 XP • Dijadwalkan ulang ${updated.interval_days} hari lagi`);
  }

  // FUNGSI KUIS & FILTER SOAL SALAH + PAKET TRYOUT
  const wrongSoalIds = new Set(quizAttempts.filter(a => !a.benar).map(a => a.soal_id));
  const filteredQuestions = BANK_SOAL_OSN.filter(q => {
    const matchKode = quizFilterKode === 'ALL' || q.kode === quizFilterKode;
    const matchWrong = !onlyWrongFilter || wrongSoalIds.has(q.id);
    return matchKode && matchWrong;
  });
  const currentQuestion = filteredQuestions[quizIndex % Math.max(1, filteredQuestions.length)] || null;

  async function handleAnswerQuiz(idx) {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.jawaban;

    await supabase.from('quiz_attempts').insert([{
      user_id: session.user.id,
      kode_materi: currentQuestion.kode,
      soal_id: currentQuestion.id,
      benar: isCorrect,
      tanggal_wib: getTodayWIB(),
    }]);

    if (isCorrect) {
      await addXp(`Latihan Soal OSN [${currentQuestion.id}]`, 15);
      showToast('Jawaban Tepat! +15 XP diperoleh!');
    }
    fetchQuizAttempts();
    updateSyncTimestamp();
  }

  function handleNextQuestion() {
    setSelectedOption(null);
    setQuizIndex(prev => prev + 1);
  }

  function startTryout() {
    const shuffled = [...BANK_SOAL_OSN].sort(() => Math.random() - 0.5).slice(0, 15);
    setTryoutQuestions(shuffled);
    setTryoutAnswers({});
    setTryoutSecsLeft(15 * 60);
    setTryoutFinished(false);
    setTryoutActive(true);
  }

  async function finishTryout() {
    setTryoutActive(false);
    setTryoutFinished(true);
    let benarCount = 0;
    tryoutQuestions.forEach((q, idx) => {
      if (tryoutAnswers[idx] === q.jawaban) benarCount++;
    });
    const xpBonus = benarCount * 20;
    if (xpBonus > 0) {
      await addXp(`Paket Tryout OSN (${benarCount}/${tryoutQuestions.length} benar)`, xpBonus);
      showToast(`Tryout Selesai! Skor ${Math.round((benarCount / tryoutQuestions.length) * 100)} • +${xpBonus} XP`);
    }
  }

  function handleQuickStart5Min() {
    setActiveTab('ekspedisi');
    setTimerMode('5menit');
    setAccumulatedSecs(0);
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }

  function handleStartTimer() {
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }

  function handlePauseTimer() {
    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
    setAccumulatedSecs(prev => prev + elapsed);
    setIsRunning(false);
  }

  async function saveFocusSession(totalSecs) {
    const materiObj = SILABUS_LENGKAP.find(m => m.kode === selectedKode);
    const today = getTodayWIB();
    const menitSesi = Math.max(1, Math.round(totalSecs / 60));

    const lastActive = dailySummaries.find(d => d.menit_fokus >= 20 && d.tanggal_wib < today);
    let isComeback = false;
    if (lastActive) {
      const diffDays = Math.floor((new Date(today) - new Date(lastActive.tanggal_wib)) / (1000 * 60 * 60 * 24));
      if (diffDays >= 3) isComeback = true;
    }

    const { error } = await supabase.from('study_sessions').insert([{
      user_id: session.user.id,
      kode_materi: materiObj.kode,
      nama_materi: materiObj.nama,
      mode: timerMode,
      durasi_detik: totalSecs,
      refleksi: refleksi || `Pomodoro Siklus #${pomoCycleCount}`
    }]);

    if (error) {
      alert('Gagal menyimpan sesi: ' + error.message);
      return;
    }

    const todaySum = dailySummaries.find(d => d.tanggal_wib === today);
    const menitSebelum = todaySum ? todaySum.menit_fokus : 0;
    const sisaKuota2x = Math.max(0, 240 - menitSebelum);
    const menitRate2 = Math.min(menitSesi, sisaKuota2x);
    const menitRate1 = Math.max(0, menitSesi - menitRate2);
    let xpEarned = (menitRate2 * 2) + (menitRate1 * 1);
    if (isComeback) xpEarned *= 2;

    const menitBaru = menitSebelum + menitSesi;
    await supabase.from('daily_summary').upsert({
      user_id: session.user.id,
      tanggal_wib: today,
      menit_fokus: menitBaru,
      jeda_dipakai: todaySum?.jeda_dipakai || false
    }, { onConflict: 'user_id,tanggal_wib' });

    await addXp(`Fokus [${materiObj.kode}] ${menitSesi} mnt${isComeback ? ' (Comeback 2x!)' : ''}`, xpEarned);

    if (menitSesi >= 5) await completeMission('misi_5m');
    if (menitSesi >= 25) await completeMission('misi_25m');

    setRefleksi('');
    await loadAllData();
    return xpEarned;
  }

  async function handleManualStopAndSave() {
    const extra = isRunning ? Math.floor((Date.now() - startTimeRef.current) / 1000) : 0;
    const totalSecs = accumulatedSecs + extra;
    setIsRunning(false);
    setAccumulatedSecs(0);

    if (timerMode === 'pomodoro' && pomoPhase !== 'focus') {
      switchPomoPhase('focus');
      showToast('Istirahat diakhiri. Siap lanjut fokus!');
      return;
    }

    if (totalSecs < 10) {
      showToast('Sesi terlalu singkat (minimal 10 detik) untuk disimpan.');
      return;
    }

    const xp = await saveFocusSession(totalSecs);
    if (xp) showToast(`Tersimpan! +${xp} XP diperoleh!`);
  }

  async function handleDeleteSession(id) {
    await supabase.from('study_sessions').delete().eq('id', id);
    fetchSessions();
    updateSyncTimestamp();
    showToast('Riwayat sesi dihapus.');
  }

  async function handleUseStrategicPause() {
    const today = getTodayWIB();
    const todaySum = dailySummaries.find(d => d.tanggal_wib === today);
    if (todaySum?.jeda_dipakai || (todaySum?.menit_fokus || 0) >= 20) {
      showToast('Hari ini sudah aman atau Jeda Strategis sudah aktif.');
      return;
    }
    await supabase.from('daily_summary').upsert({
      user_id: session.user.id,
      tanggal_wib: today,
      menit_fokus: todaySum?.menit_fokus || 0,
      jeda_dipakai: true
    }, { onConflict: 'user_id,tanggal_wib' });
    await fetchDailySummaries();
    updateSyncTimestamp();
    showToast('Jeda Strategis aktif! Streak-mu terlindungi hari ini.');
  }

  async function handleCycleTopicStatus(kodeMateri, namaSubmateri) {
    const order = ['Not Started', 'Learning', 'Reviewing', 'Mastered'];
    const existing = topicProgress.find(t => t.kode_materi === kodeMateri && t.nama_submateri === namaSubmateri);
    const currentStatus = existing ? existing.status : 'Not Started';
    const nextStatus = order[(order.indexOf(currentStatus) + 1) % order.length];
    const pemahamanMap = { 'Not Started': 0, 'Learning': 35, 'Reviewing': 70, 'Mastered': 100 };

    await supabase.from('topic_progress').upsert({
      user_id: session.user.id,
      kode_materi: kodeMateri,
      nama_submateri: namaSubmateri,
      status: nextStatus,
      pemahaman: pemahamanMap[nextStatus],
      catatan: existing?.catatan || '',
      tautan: existing?.tautan || '',
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,kode_materi,nama_submateri' });

    if (nextStatus === 'Reviewing' && currentStatus !== 'Reviewing') {
      await addXp(`Submateri Reviewing: ${namaSubmateri}`, 40);
      showToast('Status Reviewing! +40 XP');
    } else if (nextStatus === 'Mastered' && currentStatus !== 'Mastered') {
      await addXp(`Submateri Mastered: ${namaSubmateri}`, 100);
      showToast('Submateri Mastered! +100 XP');
    }

    await completeMission('misi_silabus');
    fetchTopicProgress();
    updateSyncTimestamp();
  }

  function openSubNoteEditor(kodeMateri, namaSubmateri) {
    const key = `${kodeMateri}::${namaSubmateri}`;
    if (editingSubKey === key) {
      setEditingSubKey(null);
      return;
    }
    const existing = topicProgress.find(t => t.kode_materi === kodeMateri && t.nama_submateri === namaSubmateri);
    setEditingSubKey(key);
    setSubCatatanInput(existing?.catatan || '');
    setSubTautanInput(existing?.tautan || '');
  }

  async function handleSaveSubNote(kodeMateri, namaSubmateri) {
    const existing = topicProgress.find(t => t.kode_materi === kodeMateri && t.nama_submateri === namaSubmateri);
    await supabase.from('topic_progress').upsert({
      user_id: session.user.id,
      kode_materi: kodeMateri,
      nama_submateri: namaSubmateri,
      status: existing?.status || 'Learning',
      pemahaman: existing?.pemahaman || 35,
      catatan: subCatatanInput.trim(),
      tautan: subTautanInput.trim(),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,kode_materi,nama_submateri' });

    setEditingSubKey(null);
    await fetchTopicProgress();
    updateSyncTimestamp();
    showToast('Catatan & tautan materi disimpan!');
  }

  function jumpToSectorTool(kode, targetTab) {
    if (targetTab === 'ekspedisi') {
      if (!isRunning && accumulatedSecs === 0) setSelectedKode(kode);
      setActiveTab('ekspedisi');
    } else if (targetTab === 'kartu') {
      setFlashFilterKode(kode);
      setFlashSubTab('review');
      setIsFlipped(false);
      setActiveTab('kartu');
    } else if (targetTab === 'latih') {
      setQuizFilterKode(kode);
      setOnlyWrongFilter(false);
      setQuizIndex(0);
      setSelectedOption(null);
      setLatihSubTab('kuis');
      setActiveTab('latih');
    }
  }

  async function handleAddEvent(e) {
    e.preventDefault();
    if (!newEventName || !newEventDate) return;
    const { error } = await supabase.from('countdown_events').insert([{
      user_id: session.user.id,
      nama_event: newEventName,
      tanggal_target: newEventDate,
      status: 'Target'
    }]);
    if (!error) {
      setNewEventName('');
      setNewEventDate('');
      fetchEvents();
      updateSyncTimestamp();
      showToast('Target ekspedisi ditambahkan!');
    }
  }

  function startEditingEvent(ev) {
    setEditingEventId(ev.id);
    setEditName(ev.nama_event);
    setEditDate(ev.tanggal_target);
    setEditStatus(ev.status || 'Perkiraan');
  }

  async function handleSaveEditEvent(id) {
    if (!editName || !editDate) return;
    const { error } = await supabase.from('countdown_events')
      .update({ nama_event: editName, tanggal_target: editDate, status: editStatus })
      .eq('id', id);
    if (!error) {
      setEditingEventId(null);
      fetchEvents();
      updateSyncTimestamp();
      showToast('Jadwal berhasil diperbarui!');
    }
  }

  async function handleDeleteEvent(id) {
    await supabase.from('countdown_events').delete().eq('id', id);
    fetchEvents();
    updateSyncTimestamp();
  }

  function handleAddTask(e) {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setSessionTasks([...sessionTasks, { id: Date.now(), text: newTaskText.trim(), done: false }]);
    setNewTaskText('');
    setShowTaskForm(false);
  }

  function handleDownloadProgressCard() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 675;
    const ctx = canvas.getContext('2d');

    const todaySum = dailySummaries.find(d => d.tanggal_wib === todayWIB);
    const menitHariIni = todaySum ? todaySum.menit_fokus : 0;
    const jamHariIni = (menitHariIni / 60).toFixed(1);
    const totalSubAll = SILABUS_LENGKAP.reduce((a, b) => a + b.submateri.length, 0);
    const silabusPct = Math.round((masteredCount / totalSubAll) * 100);

    const todayCodes = [...new Set(
      sessions
        .filter(s => new Date(s.dibuat).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }) === todayWIB)
        .map(s => `[${s.kode_materi}] ${s.nama_materi}`)
    )];

    const grad = ctx.createLinearGradient(0, 0, 1200, 675);
    grad.addColorStop(0, '#06201B');
    grad.addColorStop(0.55, '#0B2F28');
    grad.addColorStop(1, '#0F172A');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 675);

    ctx.strokeStyle = 'rgba(52, 211, 153, 0.10)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= 1200; x += 80) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 675); ctx.stroke();
    }
    for (let y = 0; y <= 675; y += 80) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(980, 140, 210, 110, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(980, 140, 130, 65, -0.25, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 1144, 619);

    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('🧭 LOKAPETA • LOG EKSPEDISI OSN GEOGRAFI', 64, 84);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px sans-serif';
    ctx.fillText(`${formatTanggalHariIni()}  •  07°33'S 109°40'E`, 64, 118);

    ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
    ctx.fillRect(920, 58, 216, 52);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.5)';
    ctx.strokeRect(920, 58, 216, 52);
    ctx.fillStyle = '#FCD34D';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(`H-${nearestDaysLeft} MENUJU OSN`, 940, 91);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 38px sans-serif';
    ctx.fillText(`TINGKAT ${currentRank.lvl}: ${currentRank.nama}`, 64, 188);

    ctx.fillStyle = '#6EE7B7';
    ctx.font = 'bold 20px monospace';
    ctx.fillText(`Elevasi ${currentRank.elevasi}  •  ${totalXP.toLocaleString('id-ID')} XP`, 64, 222);

    const boxes = [
      { label: 'FOKUS HARI INI', val: `${menitHariIni} mnt`, sub: `(${jamHariIni} jam)`, accent: '#34D399' },
      { label: 'TOTAL AKUMULASI', val: `${totalJam} Jam`, sub: `${sessions.length} sesi tercatat`, accent: '#38BDF8' },
      { label: 'STREAK AKTIF', val: `${activeStreak} Hari`, sub: 'Konsisten ≥20m/hari', accent: '#FBBF24' },
      { label: 'SILABUS & KUIS', val: `${silabusPct}% Bab`, sub: `Akurasi soal ${quizAccuracy}%`, accent: '#F472B6' },
    ];

    boxes.forEach((b, i) => {
      const bx = 64 + i * 274;
      const by = 258;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(bx, by, 254, 165);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 254, 165);

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(b.label, bx + 20, by + 36);

      ctx.fillStyle = b.accent;
      ctx.font = '900 36px sans-serif';
      ctx.fillText(b.val, bx + 20, by + 92);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 15px sans-serif';
      ctx.fillText(b.sub, bx + 20, by + 132);
    });

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(64, 452, 1072, 118);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.strokeRect(64, 452, 1072, 118);

    ctx.fillStyle = '#FCD34D';
    ctx.font = 'bold 15px monospace';
    ctx.fillText('SEKTOR MATERI HARI INI:', 86, 486);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 19px sans-serif';
    const sektorText = todayCodes.length > 0
      ? todayCodes.slice(0, 2).join('   •   ') + (todayCodes.length > 2 ? `  (+${todayCodes.length - 2} bab lainnya)` : '')
      : 'Persiapan Ekspedisi & Review Flashcard SM-2';
    ctx.fillText(sektorText.slice(0, 82), 86, 524);

    ctx.fillStyle = '#64748B';
    ctx.font = '15px monospace';
    ctx.fillText('lokapeta-osn.vercel.app  •  #OSNGeografi #StudyTracker #LockIn', 64, 616);

    const link = document.createElement('a');
    link.download = `LokaPeta-Progres-${todayWIB}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    showToast('Kartu Progres PNG siap di-upload ke X!');
  }

  const totalXP = xpEvents.reduce((acc, item) => acc + item.jumlah, 0);
  const currentRank = PANGKAT_LIST.find(p => totalXP >= p.min && totalXP <= p.max) || PANGKAT_LIST[PANGKAT_LIST.length - 1];
  const nextRank = PANGKAT_LIST.find(p => p.lvl === currentRank.lvl + 1);
  const rankProgressPct = nextRank
    ? Math.min(100, Math.round(((totalXP - currentRank.min) / (nextRank.min - currentRank.min)) * 100))
    : 100;

  function calculateStreak() {
    let streak = 0;
    const map = {};
    dailySummaries.forEach(d => { map[d.tanggal_wib] = d; });
    const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    for (let i = 0; i < 365; i++) {
      const dateStr = d.toLocaleDateString('en-CA');
      const entry = map[dateStr];
      if (entry && (entry.menit_fokus >= 20 || entry.jeda_dipakai)) {
        streak++;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }
  const activeStreak = calculateStreak();

  function getHeatmapDays() {
    const days = [];
    const map = {};
    dailySummaries.forEach(d => { map[d.tanggal_wib] = d.menit_fokus; });
    const base = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    for (let i = 83; i >= 0; i--) {
      const dt = new Date(base);
      dt.setDate(base.getDate() - i);
      const str = dt.toLocaleDateString('en-CA');
      days.push({ date: str, mins: map[str] || 0 });
    }
    return days;
  }

  function formatTime(secs) {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return h > 0
      ? [h, m, s].map(v => String(v).padStart(2, '0')).join(':')
      : [m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function getDaysLeft(dateStr) {
    const diff = new Date(dateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  const todayWIB = getTodayWIB();
  const filteredAllCards = flashcards.filter(c => flashFilterKode === 'ALL' || c.kode_materi === flashFilterKode);
  const dueCards = filteredAllCards.filter(c => c.due_date <= todayWIB);
  const activeCard = isCramMode
    ? (filteredAllCards[cramIndex % Math.max(1, filteredAllCards.length)] || null)
    : (dueCards[0] || null);

  const newCardsCount = flashcards.filter(c => c.repetitions === 0).length;
  const learningCardsCount = flashcards.filter(c => c.repetitions > 0 && c.interval_days < 21).length;
  const matureCardsCount = flashcards.filter(c => c.interval_days >= 21).length;
  const goodReviewsCount = flashReviews.filter(r => r.rating >= 3).length;
  const retentionRate = flashReviews.length > 0 ? Math.round((goodReviewsCount / flashReviews.length) * 100) : 100;

  function getFlash14DaysStats() {
    const arr = [];
    const base = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    for (let i = 13; i >= 0; i--) {
      const dt = new Date(base);
      dt.setDate(base.getDate() - i);
      const str = dt.toLocaleDateString('en-CA');
      const dayRevs = flashReviews.filter(r => r.tanggal_wib === str);
      const pass = dayRevs.filter(r => r.rating >= 3).length;
      const fail = dayRevs.filter(r => r.rating < 3).length;
      arr.push({ date: str, dayNum: dt.getDate(), pass, fail, total: pass + fail });
    }
    return arr;
  }

  // Perhitungan 7 Kalkulator Geografi
  const skalaVal = Math.max(1, Number(calcSkala) || 50000);
  const jpVal = Math.max(0, Number(calcJarakPeta) || 0);
  const jarakSebenarnyaKm = ((jpVal * skalaVal) / 100000).toFixed(2);

  const konturSkalaVal = Math.max(1, Number(calcKonturSkala) || 25000);
  const contourIntervalM = (konturSkalaVal / 2000).toFixed(1);
  const bedaTinggiM = (Number(calcBedaKontur) || 0) * Number(contourIntervalM);
  const jarakDatarM = ((Number(calcKonturJP) || 0) * konturSkalaVal) / 100;
  const slopePct = jarakDatarM > 0 ? ((bedaTinggiM / jarakDatarM) * 100).toFixed(2) : '0.00';
  const slopeDeg = jarakDatarM > 0 ? (Math.atan(bedaTinggiM / jarakDatarM) * (180 / Math.PI)).toFixed(2) : '0.00';

  const sfBK = Math.max(0, Number(sfBulanKering) || 0);
  const sfBB = Math.max(0.1, Number(sfBulanBasah) || 1);
  const sfRatioQ = ((sfBK / sfBB) * 100).toFixed(1);
  function getSchmidtFergusonType(q) {
    if (q < 14.3) return { kode: 'Tipe A', ket: 'Sangat Basah (Hutan Hujan Tropis)' };
    if (q < 33.3) return { kode: 'Tipe B', ket: 'Basah (Hutan Hujan Tropis)' };
    if (q < 60.0) return { kode: 'Tipe C', ket: 'Agak Basah (Hutan Rimba / Gugur)' };
    if (q < 100.0) return { kode: 'Tipe D', ket: 'Sedang (Hutan Musim)' };
    if (q < 167.0) return { kode: 'Tipe E', ket: 'Agak Kering (Hutan Sabana)' };
    if (q < 300.0) return { kode: 'Tipe F', ket: 'Kering (Sabana)' };
    if (q < 700.0) return { kode: 'Tipe G', ket: 'Sangat Kering (Stepa / Padang Rumput)' };
    return { kode: 'Tipe H', ket: 'Luar Biasa Kering (Gurun / Semi-Arid)' };
  }
  const sfResult = getSchmidtFergusonType(Number(sfRatioQ));

  const oldBB = Math.max(0, Number(oldemanBB) || 0);
  const oldBK = Math.max(0, Number(oldemanBK) || 0);
  function getOldemanZone(bb, bk) {
    let utama = 'Zona E';
    let tanam = 'Hanya 1x palawija (terlalu kering untuk padi sawah tadah hujan)';
    if (bb > 9) { utama = 'Zona A'; tanam = 'Padi terus-menerus sepanjang tahun (produksi rendah karena radiasi surya kurang)'; }
    else if (bb >= 7) { utama = 'Zona B'; tanam = 'Padi 2x setahun dengan varietas umur pendek + 1x palawija'; }
    else if (bb >= 5) { utama = 'Zona C'; tanam = 'Padi 1x setahun + palawija 2x setahun'; }
    else if (bb >= 3) { utama = 'Zona D'; tanam = 'Padi 1x umur pendek + palawija 1x setahun'; }

    let sub = 'Sub-zona 1 (BK < 2 bulan)';
    if (bk >= 2 && bk <= 3) sub = 'Sub-zona 2 (BK 2–3 bulan)';
    else if (bk >= 4 && bk <= 6) sub = 'Sub-zona 3 (BK 4–6 bulan)';
    else if (bk > 6) sub = 'Sub-zona 4 (BK > 6 bulan)';

    return { zona: `${utama} (${sub})`, tanam };
  }
  const oldemanResult = getOldemanZone(oldBB, oldBK);

  const dab = Math.max(0, Number(bpJarakAB) || 0);
  const pa = Math.max(1, Number(bpPendudukA) || 1);
  const pb = Math.max(1, Number(bpPendudukB) || 1);
  const besarP = Math.max(pa, pb);
  const kecilP = Math.min(pa, pb);
  const titikHentiKm = (dab / (1 + Math.sqrt(besarP / kecilP))).toFixed(2);

  const bbWeber = Math.max(0, Number(weberBahanBaku) || 0);
  const pjWeber = Math.max(0.1, Number(weberProdukJadi) || 1);
  const indeksMaterial = (bbWeber / pjWeber).toFixed(2);
  const orientasiWeber = Number(indeksMaterial) > 1
    ? 'Berorientasi Bahan Baku (Weight-losing: dekat sumber bahan baku)'
    : Number(indeksMaterial) < 1
      ? 'Berorientasi Pasar (Weight-gaining: dekat konsumen)'
      : 'Footloose (Bebas di antara bahan baku atau pasar)';

  const pMuda = Math.max(0, Number(demoMuda) || 0);
  const pProd = Math.max(1, Number(demoProduktif) || 1);
  const pTua = Math.max(0, Number(demoTua) || 0);
  const dependencyRatio = (((pMuda + pTua) / pProd) * 100).toFixed(1);

  const quizCorrectCount = quizAttempts.filter(q => q.benar).length;
  const quizAccuracy = quizAttempts.length > 0 ? Math.round((quizCorrectCount / quizAttempts.length) * 100) : 0;

  const totalDetikSemua = sessions.reduce((acc, item) => acc + item.durasi_detik, 0);
  const totalJamNum = totalDetikSemua / 3600;
  const totalJam = totalJamNum.toFixed(1);
  const masteredCount = topicProgress.filter(t => t.status === 'Mastered').length;

  const BADGES_LIST = [
    { id: 'b1', nama: 'Langkah Pertama', syarat: 'Selesaikan 1 sesi belajar', unlocked: sessions.length >= 1 },
    { id: 'b2', nama: 'Api Konsisten', syarat: 'Capai Streak 3 hari', unlocked: activeStreak >= 3 },
    { id: 'b3', nama: 'Ekspedisi 5 Jam', syarat: 'Total 5 jam fokus', unlocked: totalJamNum >= 5 },
    { id: 'b4', nama: 'Kolektor Dek', syarat: 'Miliki ≥25 flashcard', unlocked: flashcards.length >= 25 },
    { id: 'b5', nama: 'Memori Baja', syarat: 'Review ≥20 flashcard', unlocked: flashReviews.length >= 20 },
    { id: 'b6', nama: 'Kartografer Tajam', syarat: 'Jawab benar ≥10 soal', unlocked: quizCorrectCount >= 10 },
    { id: 'b7', nama: 'Penguasa Bab', syarat: 'Mastered ≥5 submateri', unlocked: masteredCount >= 5 },
    { id: 'b8', nama: 'Surveyor Lapangan', syarat: 'Capai 1.500 XP', unlocked: totalXP >= 1500 },
  ];

  const sectorHoursData = SILABUS_LENGKAP.map(m => {
    const secs = sessions.filter(s => s.kode_materi === m.kode).reduce((a, b) => a + b.durasi_detik, 0);
    return { kode: m.kode, nama: m.nama, hours: +(secs / 3600).toFixed(2), target: m.targetJam };
  });
  const maxSectorHours = Math.max(1, ...sectorHoursData.map(d => d.hours));

  const nearestEvent = events[0];
  const nearestDaysLeft = nearestEvent ? Math.max(0, getDaysLeft(nearestEvent.tanggal_target)) : 0;
  const completedMissionsCount = missions.filter(m => m.selesai).length;
  const missionPct = missions.length > 0 ? Math.round((completedMissionsCount / missions.length) * 100) : 0;

  const activeTheme = (activeTab === 'ekspedisi' && timerMode === 'pomodoro') ? pomoPhase : 'default';

  const ceramicCard = darkMode
    ? 'bg-slate-900/55 backdrop-blur-2xl border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.45)] text-slate-100'
    : 'bg-white/65 backdrop-blur-2xl border border-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.06)] ring-1 ring-emerald-950/5 text-slate-900';

  const ceramicInner = darkMode
    ? 'bg-white/5 backdrop-blur-lg border border-white/10 hover:border-emerald-400/40'
    : 'bg-white/75 backdrop-blur-lg border border-white hover:border-emerald-500/40 shadow-[0_2px_10px_rgba(15,23,42,0.03)]';

  const ceramicInput = darkMode
    ? 'bg-slate-950/55 border border-white/15 text-slate-100 placeholder-slate-400 focus:border-emerald-400 focus:outline-none backdrop-blur-md'
    : 'bg-white/80 border border-white text-slate-900 placeholder-slate-400 focus:border-emerald-600 focus:outline-none backdrop-blur-md shadow-inner';

  // HALAMAN LOGIN
  if (!session) {
    return (
      <div className="min-h-screen text-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        <CeramicGeoBackdrop darkMode={false} activeTheme="default" />
        <div className="max-w-md w-full bg-white/70 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white p-8 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3.5 bg-gradient-to-br from-emerald-700 to-teal-800 text-amber-300 rounded-2xl shadow-lg border border-white/40">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">LokaPeta</h1>
              <p className="text-xs text-emerald-800 font-mono">{formatTanggalHariIni()}</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 mt-6">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-600 mb-1.5">Koordinat Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-2xl bg-white/85 border border-white text-slate-900 focus:outline-none focus:border-emerald-600 shadow-inner" />
            </div>
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-slate-600 mb-1.5">Kata Sandi</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-2xl bg-white/85 border border-white text-slate-900 focus:outline-none focus:border-emerald-600 shadow-inner" />
            </div>
            {authMsg && <p className="text-sm text-amber-900 bg-amber-400/30 border border-amber-500/40 p-3 rounded-2xl">{authMsg}</p>}
            <button type="submit" disabled={authLoading}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-2xl shadow-lg transition cursor-pointer">
              {authLoading ? 'Menghubungkan Satelit...' : isSignUp ? 'Daftarkan Penjelajah' : 'Masuk ke Markas'}
            </button>
          </form>

          <button onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-xs text-emerald-800 font-bold hover:underline cursor-pointer">
            {isSignUp ? 'Sudah terdaftar? Masuk ke Markas' : 'Penjelajah baru? Buat akun ekspedisi'}
          </button>
        </div>
      </div>
    );
  }

  // APLIKASI UTAMA
  return (
    <div className={`min-h-screen pb-32 relative transition-colors duration-500 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
      <CeramicGeoBackdrop darkMode={darkMode} activeTheme={activeTheme} />

      {toastMsg && (
        <div className="fixed top-20 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-slate-900/90 backdrop-blur-xl text-amber-300 border border-white/20 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" /> {toastMsg}
          </div>
        </div>
      )}

      {/* TOMBOL MELAYANG AI MENTOR GEOGRAFI */}
      <button onClick={() => setShowAiModal(true)}
        title="Tanya AI Mentor OSN Geografi"
        className="fixed bottom-24 right-4 z-30 p-3.5 rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-300 shadow-2xl border border-white/40 flex items-center gap-2 cursor-pointer hover:scale-105 transition">
        <Bot className="w-5 h-5" />
        <span className="text-xs font-extrabold text-white hidden sm:inline">Mentor AI</span>
      </button>

      {/* MODAL AI TUTOR GEOGRAFI */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className={`max-w-lg w-full h-[82vh] flex flex-col rounded-3xl overflow-hidden ${ceramicCard}`}>
            <div className="p-4 border-b border-slate-500/15 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-700 text-amber-300">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm">Mentor AI OSN Geografi</h3>
                  <p className="text-[10px] font-mono opacity-65">{aiProviderLabel}</p>
                </div>
              </div>
              <button onClick={() => setShowAiModal(false)}
                className="p-2 rounded-xl bg-slate-500/15 hover:bg-slate-500/25 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] p-3.5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-emerald-700 text-white font-medium text-xs sm:text-sm'
                      : ceramicInner
                  }`}>
                    {msg.role === 'user' ? msg.content : <FormattedAiText text={msg.content} />}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className={`p-3 rounded-2xl text-xs font-mono opacity-75 ${ceramicInner}`}>
                    Mentor sedang menganalisis peta & konsep...
                  </div>
                </div>
              )}
              <div ref={aiEndRef} />
            </div>

            {/* Prompt Cepat */}
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto border-t border-slate-500/10">
              {[
                'Beri 1 soal HOTS Geografi + pembahasan',
                'Ringkas Teori Von Thünen & Weber',
                'Cara cepat hitung kemiringan lereng kontur',
              ].map(p => (
                <button key={p} onClick={() => handleSendAiMessage(p)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${ceramicInner}`}>
                  {p}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSendAiMessage(); }}
              className="p-3 border-t border-slate-500/15 flex gap-2">
              <input type="text" placeholder="Tanyakan materi atau soal OSN..."
                value={aiInput} onChange={e => setAiInput(e.target.value)}
                className={`flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-2xl ${ceramicInput}`} />
              <button type="submit" disabled={aiLoading}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl cursor-pointer transition">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 12 JENJANG PANGKAT & LOG MUTASI XP */}
      {showRankModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`max-w-lg w-full max-h-[85vh] overflow-y-auto rounded-3xl p-5 sm:p-6 space-y-5 ${ceramicCard}`}>
            <div className="flex items-center justify-between border-b border-slate-500/15 pb-3">
              <div>
                <h3 className="font-extrabold text-base">12 Jenjang Pangkat & Log XP</h3>
                <p className="text-xs opacity-65">Total XP saat ini: {totalXP.toLocaleString('id-ID')} XP</p>
              </div>
              <button onClick={() => setShowRankModal(false)}
                className="p-2 rounded-xl bg-slate-500/15 hover:bg-slate-500/25 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-70 mb-2">Tangga Elevasi Ekspedisi</p>
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {PANGKAT_LIST.map(p => {
                  const isCurrent = p.lvl === currentRank.lvl;
                  const unlocked = totalXP >= p.min;
                  return (
                    <div key={p.lvl} className={`p-2.5 rounded-2xl flex items-center justify-between text-xs ${
                      isCurrent ? 'bg-emerald-600/20 border border-emerald-500 font-bold' : unlocked ? ceramicInner : `${ceramicInner} opacity-50`
                    }`}>
                      <div>
                        <span className="font-mono mr-2">#{p.lvl}</span>
                        <span>{p.nama}</span>
                      </div>
                      <div className="text-right font-mono text-[11px]">
                        <span className="text-emerald-700 dark:text-emerald-300 font-bold mr-2">{p.elevasi}</span>
                        <span className="opacity-70">{p.min.toLocaleString('id-ID')} XP</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-70 mb-2">Log Mutasi XP Terbaru ({xpEvents.length})</p>
              {xpEvents.length === 0 ? (
                <p className="text-xs opacity-60 text-center py-4">Belum ada catatan XP masuk.</p>
              ) : (
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                  {xpEvents.slice(0, 25).map(ev => (
                    <div key={ev.id} className={`p-2.5 rounded-xl flex items-center justify-between text-xs ${ceramicInner}`}>
                      <span className="truncate pr-2">{ev.sumber}</span>
                      <span className="font-mono font-bold text-amber-700 dark:text-amber-300 shrink-0">+{ev.jumlah} XP</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-20 backdrop-blur-2xl border-b px-4 py-3 ${
        darkMode ? 'bg-slate-950/60 border-white/10' : 'bg-white/60 border-white/90 shadow-[0_4px_20px_rgba(15,23,42,0.04)]'
      }`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-emerald-700 to-teal-800 text-amber-300 rounded-2xl shadow-md border border-white/40">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base tracking-tight leading-none">LokaPeta</h1>
                <button onClick={() => setShowRankModal(true)}
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 cursor-pointer hover:bg-emerald-500/25">
                  {currentRank.elevasi}
                </button>
              </div>
              <p className="text-[11px] font-medium opacity-70 mt-0.5">
                {formatTanggalHariIni()}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/60 dark:bg-white/10 border border-white/80 dark:border-white/15 text-[11px] font-mono opacity-75">
              <CloudCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {lastSyncedTime || 'Sync'}
            </div>
            <button onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-2xl border backdrop-blur-md cursor-pointer transition ${
                darkMode ? 'border-white/15 bg-white/10 text-amber-300' : 'border-white bg-white/75 text-slate-700 hover:bg-white shadow-sm'
              }`}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => supabase.auth.signOut()}
              className={`p-2 rounded-2xl border backdrop-blur-md cursor-pointer transition ${
                darkMode ? 'border-white/15 bg-white/10 text-rose-400' : 'border-white bg-white/75 text-rose-600 hover:bg-white shadow-sm'
              }`}>
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-5 relative z-10">
        {/* TAB 1: MARKAS */}
        {activeTab === 'markas' && (
          <>
            <div className={`rounded-3xl p-5 sm:p-6 ${ceramicCard}`}>
              <div className="flex items-center justify-between text-xs pb-3 mb-4 border-b border-slate-500/10">
                <span className="font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  {formatTanggalHariIni()}
                </span>
                <span className="text-[11px] font-mono opacity-60">
                  Tersimpan {lastSyncedTime || 'Baru saja'} • 07°33'S 109°40'E
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center py-2">
                <div className={`p-3 rounded-2xl ${ceramicInner}`}>
                  <p className="text-[11px] font-semibold opacity-65">Countdown</p>
                  <p className="text-xl sm:text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-0.5">
                    {nearestDaysLeft} Hari
                  </p>
                  <p className="text-[10px] font-mono opacity-60 truncate mt-0.5">
                    {nearestEvent ? nearestEvent.nama_event.split(' ')[0] : 'OSN'}
                  </p>
                </div>

                <div className={`p-3 rounded-2xl ${ceramicInner}`}>
                  <p className="text-[11px] font-semibold opacity-65">Streak</p>
                  <p className="text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-300 mt-0.5 flex items-center justify-center gap-1">
                    {activeStreak} <Flame className="w-4 h-4 fill-current" />
                  </p>
                  <p className="text-[10px] font-mono opacity-60 mt-0.5">≥20m / hari</p>
                </div>

                <div onClick={() => setShowRankModal(true)} className={`p-3 rounded-2xl cursor-pointer ${ceramicInner}`}>
                  <p className="text-[11px] font-semibold opacity-65">Total XP</p>
                  <p className="text-xl sm:text-2xl font-black text-sky-700 dark:text-sky-300 mt-0.5">
                    {totalXP.toLocaleString('id-ID')}
                  </p>
                  <p className="text-[10px] font-mono opacity-60 mt-0.5">Klik Log XP ↗</p>
                </div>
              </div>

              <div onClick={() => setShowRankModal(true)} className={`mt-4 p-4 rounded-2xl cursor-pointer transition ${ceramicInner}`}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-extrabold tracking-wide text-emerald-800 dark:text-emerald-300">
                    TINGKAT {currentRank.lvl}: {currentRank.nama}
                  </span>
                  <span className="font-mono font-bold text-[11px] opacity-75">
                    {totalXP.toLocaleString('id-ID')} / {nextRank ? nextRank.min.toLocaleString('id-ID') : 'MAX'} XP
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-900/10 dark:bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${rankProgressPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] opacity-70 mt-2">
                  <span>Elevasi: <strong>{currentRank.elevasi}</strong> (Lihat 12 Pangkat)</span>
                  <span>
                    {nextRank ? `${(nextRank.min - totalXP).toLocaleString('id-ID')} XP menuju ${nextRank.nama}` : 'Puncak Tertinggi!'}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-500/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-60">TARGET EKSPEDISI UTAMA</p>
                    <p className="text-sm font-extrabold">Medali Emas OSN Geografi</p>
                    <p className="text-xs opacity-70">
                      Flashcard jatuh tempo: <strong>{flashcards.filter(c => c.due_date <= todayWIB).length}</strong> • Akurasi Latih: <strong>{quizAccuracy}%</strong>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button onClick={handleQuickStart5Min}
                    className="px-4 py-2.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 shadow-md transition cursor-pointer">
                    <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" /> Mulai 5 Menit
                  </button>
                  <button onClick={handleDownloadProgressCard}
                    className="px-3.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 shadow-md transition cursor-pointer">
                    <Download className="w-3.5 h-3.5 text-emerald-400" /> Kartu X
                  </button>
                  <button onClick={handleUseStrategicPause}
                    className={`px-3 py-2.5 text-xs font-bold rounded-2xl inline-flex items-center gap-1.5 transition cursor-pointer ${ceramicInner}`}>
                    <Shield className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" /> Jeda
                  </button>
                </div>
              </div>
            </div>

            {/* Target Hari Ini */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-extrabold text-sm">Target hari ini</h3>
                  <p className="text-xs opacity-65 mt-0.5">
                    {completedMissionsCount} dari {missions.length} selesai
                  </p>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-mono font-extrabold text-xs">
                  {missionPct}% SELESAI
                </div>
              </div>

              <div className="space-y-2.5">
                {missions.map(m => (
                  <div key={m.id} className={`flex items-center justify-between p-3.5 rounded-2xl transition ${
                    m.selesai ? 'bg-emerald-500/15 border border-emerald-500/35' : ceramicInner
                  }`}>
                    <div className="flex items-center gap-3">
                      {m.selesai
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        : <Circle className="w-5 h-5 opacity-40 shrink-0" />}
                      <span className={`text-xs sm:text-sm font-semibold ${m.selesai ? 'line-through opacity-75' : ''}`}>
                        {m.judul}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 shrink-0">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Koleksi Lencana Pencapaian */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <Medal className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Koleksi Lencana Ekspedisi
                </h3>
                <span className="text-xs font-mono opacity-65">
                  {BADGES_LIST.filter(b => b.unlocked).length}/{BADGES_LIST.length} Terbuka
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {BADGES_LIST.map(b => (
                  <div key={b.id} className={`p-3 rounded-2xl text-center transition ${
                    b.unlocked ? 'bg-amber-500/15 border border-amber-500/35' : `${ceramicInner} opacity-45 grayscale`
                  }`}>
                    <Medal className={`w-6 h-6 mx-auto mb-1 ${b.unlocked ? 'text-amber-600 dark:text-amber-300' : 'opacity-50'}`} />
                    <p className="font-extrabold text-[11px] leading-tight">{b.nama}</p>
                    <p className="text-[9.5px] opacity-70 mt-1 leading-tight">{b.syarat}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Distribusi Jam Belajar per Sektor A–M */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Distribusi Jam per Sektor (A–M)
                </h3>
                <span className="text-[11px] font-mono opacity-65">Total {totalJam} Jam</span>
              </div>
              <div className="space-y-2">
                {sectorHoursData.map(sec => {
                  const pct = Math.min(100, Math.round((sec.hours / maxSectorHours) * 100));
                  return (
                    <div key={sec.kode} className="flex items-center gap-2 text-xs">
                      <span className="w-6 font-mono font-bold text-emerald-800 dark:text-emerald-300">{sec.kode}</span>
                      <div className="flex-1 h-2.5 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full"
                          style={{ width: `${sec.hours > 0 ? Math.max(6, pct) : 0}%` }} />
                      </div>
                      <span className="w-16 text-right font-mono text-[11px] opacity-75">{sec.hours}j</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Jadwal Tahapan OSN */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Jadwal Tahapan OSN
                </h3>
                <span className="text-[11px] font-mono opacity-60">Klik pensil untuk ubah</span>
              </div>

              <div className="space-y-2.5">
                {events.map(ev => {
                  const days = getDaysLeft(ev.tanggal_target);
                  const isEditing = editingEventId === ev.id;

                  if (isEditing) {
                    return (
                      <div key={ev.id} className={`p-3.5 rounded-2xl space-y-2.5 ${ceramicInner} border-amber-500/60`}>
                        <input type="text" value={editName} onChange={e => setEditName(e.target.value)}
                          className={`w-full px-3 py-1.5 text-sm rounded-xl ${ceramicInput}`} placeholder="Nama tahap OSN" />
                        <div className="flex flex-wrap gap-2">
                          <input type="date" value={editDate} onChange={e => setEditDate(e.target.value)}
                            className={`flex-1 px-3 py-1.5 text-xs rounded-xl ${ceramicInput}`} />
                          <select value={editStatus} onChange={e => setEditStatus(e.target.value)}
                            className={`px-3 py-1.5 text-xs rounded-xl ${ceramicInput}`}>
                            <option value="Perkiraan">Perkiraan</option>
                            <option value="Resmi">Resmi</option>
                            <option value="Target Pribadi">Target Pribadi</option>
                          </select>
                        </div>
                        <div className="flex justify-end gap-2 pt-1">
                          <button onClick={() => setEditingEventId(null)}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-500/15 hover:bg-slate-500/25 inline-flex items-center gap-1 cursor-pointer">
                            <X className="w-3.5 h-3.5" /> Batal
                          </button>
                          <button onClick={() => handleSaveEditEvent(ev.id)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white inline-flex items-center gap-1 cursor-pointer">
                            <Check className="w-3.5 h-3.5" /> Simpan
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={ev.id} className={`flex items-center justify-between p-3.5 rounded-2xl transition ${ceramicInner}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-600/20 flex flex-col items-center justify-center shrink-0">
                          <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 leading-none">
                            {new Date(ev.tanggal_target).getDate()}
                          </span>
                          <span className="text-[9px] font-mono uppercase opacity-70 mt-0.5">
                            {new Date(ev.tanggal_target).toLocaleDateString('id-ID', { month: 'short' })}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-sm">{ev.nama_event}</p>
                          <p className="text-[11px] font-mono opacity-65">{ev.tanggal_target} • {ev.status}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 bg-emerald-700/15 border border-emerald-700/25 text-emerald-900 dark:text-amber-300 font-mono font-bold text-xs rounded-xl">
                          {days > 0 ? `H-${days}` : days === 0 ? 'Hari H' : `H+${Math.abs(days)}`}
                        </span>
                        <button onClick={() => startEditingEvent(ev)}
                          className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-amber-500/20 hover:text-amber-600 transition cursor-pointer">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteEvent(ev.id)}
                          className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-rose-500/20 hover:text-rose-600 transition cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddEvent} className="mt-4 pt-4 border-t border-slate-500/10 flex flex-col sm:flex-row gap-2">
                <input type="text" placeholder="Tambah target baru (misal: Tryout Nasional)" value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3.5 py-2 text-sm rounded-xl ${ceramicInput}`} />
                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3.5 py-2 text-sm rounded-xl ${ceramicInput}`} />
                <button type="submit" className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-1 shadow-sm cursor-pointer transition">
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </form>
            </div>

            {/* Aktivitas Harian Heatmap */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Aktivitas Harian (84 Hari)
                </h3>
                <span className="text-[11px] font-mono opacity-65">≥20m = Streak</span>
              </div>
              <div className="grid grid-cols-14 gap-1.5">
                {getHeatmapDays().map(day => {
                  let color = darkMode ? 'bg-white/10' : 'bg-slate-900/10';
                  if (day.mins >= 120) color = 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]';
                  else if (day.mins >= 60) color = 'bg-emerald-600';
                  else if (day.mins >= 20) color = 'bg-emerald-700';
                  else if (day.mins > 0) color = 'bg-emerald-700/45';
                  return (
                    <div key={day.date} title={`${day.date}: ${day.mins} menit`}
                      className={`aspect-square rounded-[5px] transition-transform hover:scale-125 ${color}`} />
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: EKSPEDISI */}
        {activeTab === 'ekspedisi' && (
          <>
            <div className="flex items-center justify-center gap-2">
              <div className={`inline-flex p-1 rounded-2xl backdrop-blur-2xl border ${
                darkMode ? 'bg-white/5 border-white/15' : 'bg-white/70 border-white shadow-sm'
              }`}>
                {[
                  { id: 'pomodoro', label: 'Pomodoro' },
                  { id: 'stopwatch', label: 'Timer Biasa' },
                  { id: '5menit', label: 'Pemanasan 5m' },
                ].map(m => (
                  <button key={m.id}
                    onClick={() => {
                      if (!isRunning) {
                        setTimerMode(m.id);
                        setAccumulatedSecs(0);
                        if (m.id === 'pomodoro') switchPomoPhase('focus');
                      }
                    }}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      timerMode === m.id ? 'bg-emerald-700 text-white shadow' : 'opacity-70 hover:opacity-100'
                    }`}>
                    {m.label}
                  </button>
                ))}
              </div>

              {timerMode === 'pomodoro' && (
                <button onClick={() => setShowTimerSettings(!showTimerSettings)}
                  title="Atur Durasi Pomodoro"
                  className={`p-2 rounded-2xl cursor-pointer transition ${ceramicInner}`}>
                  <Sliders className="w-4 h-4" />
                </button>
              )}
            </div>

            {timerMode === 'pomodoro' && showTimerSettings && (
              <div className={`rounded-3xl p-4 space-y-3 ${ceramicCard}`}>
                <p className="text-xs font-extrabold">Kustomisasi Durasi Siklus (Menit)</p>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Fokus</label>
                    <input type="number" min="1" max="120" value={customFocusMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomFocusMins(v); if (!isRunning && pomoPhase === 'focus') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${ceramicInput}`} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Short Break</label>
                    <input type="number" min="1" max="60" value={customShortMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomShortMins(v); if (!isRunning && pomoPhase === 'shortBreak') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${ceramicInput}`} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Long Break</label>
                    <input type="number" min="1" max="60" value={customLongMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomLongMins(v); if (!isRunning && pomoPhase === 'longBreak') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${ceramicInput}`} />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input type="checkbox" checked={autoStartNext} onChange={e => setAutoStartNext(e.target.checked)} />
                  Otomatis mulai fase berikutnya setelah bel berbunyi
                </label>
              </div>
            )}

            <div className={`rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden ${ceramicCard}`}>
              {timerMode === 'pomodoro' && (
                <div className={`inline-flex items-center justify-center gap-1 p-1 rounded-2xl mb-5 border ${
                  darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-900/5 border-white'
                }`}>
                  {[
                    { id: 'focus', label: `Fokus (${customFocusMins}m)` },
                    { id: 'shortBreak', label: `Short (${customShortMins}m)` },
                    { id: 'longBreak', label: `Long (${customLongMins}m)` },
                  ].map(ph => (
                    <button key={ph.id}
                      onClick={() => switchPomoPhase(ph.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        pomoPhase === ph.id
                          ? ph.id === 'focus'
                            ? 'bg-rose-600 text-white shadow'
                            : ph.id === 'shortBreak'
                              ? 'bg-teal-600 text-white shadow'
                              : 'bg-sky-600 text-white shadow'
                          : 'opacity-70 hover:opacity-100'
                      }`}>
                      {ph.label}
                    </button>
                  ))}
                </div>
              )}

              <div className="max-w-md mx-auto mb-4 text-left">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest opacity-65 mb-1">
                  Sektor Wilayah Materi (Silabus A–M)
                </label>
                <select disabled={isRunning || accumulatedSecs > 0} value={selectedKode} onChange={e => setSelectedKode(e.target.value)}
                  className={`w-full p-3 rounded-2xl text-xs sm:text-sm font-bold ${ceramicInput}`}>
                  {SILABUS_LENGKAP.map(item => (
                    <option key={item.kode} value={item.kode} className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
                      [{item.kode}] {item.nama}
                    </option>
                  ))}
                </select>
              </div>

              <div className="my-6">
                <div className={`font-mono text-6xl sm:text-7xl font-black tracking-wider ${
                  timerMode === 'pomodoro'
                    ? pomoPhase === 'focus'
                      ? 'text-rose-600 dark:text-rose-400'
                      : pomoPhase === 'shortBreak'
                        ? 'text-teal-700 dark:text-teal-300'
                        : 'text-sky-700 dark:text-sky-300'
                    : 'text-emerald-800 dark:text-amber-300'
                }`}>
                  {formatTime(displaySecs)}
                </div>
                {timerMode === 'pomodoro' && (
                  <p className="text-xs font-mono font-bold opacity-70 mt-2">
                    Siklus #{pomoCycleCount} dari 4 •{' '}
                    {pomoPhase === 'focus' ? 'Waktunya fokus!' : pomoPhase === 'shortBreak' ? `Istirahat pendek ${customShortMins} menit` : `Istirahat panjang ${customLongMins} menit`}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {!isRunning ? (
                  <button onClick={handleStartTimer}
                    className={`px-9 py-3.5 text-white font-extrabold text-sm tracking-wide rounded-2xl inline-flex items-center gap-2 shadow-lg cursor-pointer transition ${
                      timerMode === 'pomodoro' && pomoPhase === 'focus'
                        ? 'bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500'
                        : timerMode === 'pomodoro' && pomoPhase !== 'focus'
                          ? 'bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-500 hover:to-sky-500'
                          : 'bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700'
                    }`}>
                    {timerMode === 'pomodoro' && pomoPhase !== 'focus'
                      ? <><Coffee className="w-4 h-4" /> Mulai Istirahat</>
                      : <><Play className="w-4 h-4 fill-current" /> {accumulatedSecs > 0 ? 'Lanjut Belajar' : 'Mulai Belajar'}</>}
                  </button>
                ) : (
                  <button onClick={handlePauseTimer}
                    className="px-9 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm rounded-2xl inline-flex items-center gap-2 shadow-lg cursor-pointer transition">
                    <Pause className="w-4 h-4 fill-current" /> Jeda
                  </button>
                )}

                {(isRunning || accumulatedSecs > 0) && (
                  <button onClick={handleManualStopAndSave}
                    className="px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 shadow cursor-pointer transition">
                    <Square className="w-3.5 h-3.5 fill-current" />
                    {timerMode === 'pomodoro' && pomoPhase !== 'focus' ? 'Akhiri Istirahat' : 'Simpan Sesi'}
                  </button>
                )}

                {timerMode === 'pomodoro' && (
                  <button onClick={() => handlePhaseComplete(getTargetSeconds())}
                    title="Lewati ke fase berikutnya"
                    className={`p-3.5 rounded-2xl cursor-pointer transition ${ceramicInner}`}>
                    <SkipForward className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm">Target Tugas Sesi</h3>
                <span className="text-xs font-mono opacity-65">
                  {sessionTasks.filter(t => t.done).length}/{sessionTasks.length} selesai
                </span>
              </div>

              <div className="space-y-2 mb-3">
                {sessionTasks.map(t => (
                  <div key={t.id} onClick={() => setSessionTasks(sessionTasks.map(item => item.id === t.id ? { ...item, done: !item.done } : item))}
                    className={`p-3 rounded-2xl flex items-center justify-between cursor-pointer transition ${ceramicInner} ${t.done ? 'opacity-60' : ''}`}>
                    <div className="flex items-center gap-2.5">
                      {t.done ? <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Circle className="w-4 h-4 opacity-45" />}
                      <span className={`text-xs sm:text-sm font-semibold ${t.done ? 'line-through' : ''}`}>{t.text}</span>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setSessionTasks(sessionTasks.filter(item => item.id !== t.id)); }}
                      className="opacity-50 hover:opacity-100 hover:text-rose-500 p-1">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {!showTaskForm ? (
                <button onClick={() => setShowTaskForm(true)}
                  className="w-full py-2.5 rounded-2xl border-2 border-dashed border-slate-500/25 hover:border-emerald-600/50 font-bold text-xs flex items-center justify-center gap-1.5 opacity-75 hover:opacity-100 transition cursor-pointer">
                  <Plus className="w-4 h-4" /> Tambah Target Tugas
                </button>
              ) : (
                <form onSubmit={handleAddTask} className="flex gap-2">
                  <input type="text" autoFocus placeholder="Ketik target tugas..."
                    value={newTaskText} onChange={e => setNewTaskText(e.target.value)}
                    className={`flex-1 px-3.5 py-2 text-xs rounded-xl ${ceramicInput}`} />
                  <button type="submit" className="px-4 py-2 bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer">
                    Simpan
                  </button>
                </form>
              )}

              <input type="text" placeholder="Catatan lapangan untuk riwayat sesi (opsional)..." value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full mt-3 px-3.5 py-2 text-xs rounded-xl ${ceramicInput}`} />
            </div>

            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <h3 className="font-extrabold text-sm mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Riwayat Sesi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-xs opacity-65 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl flex items-center justify-between gap-2 ${ceramicInner}`}>
                      <div>
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 mr-2">
                          {s.kode_materi}
                        </span>
                        <span className="font-bold text-sm">{s.nama_materi}</span>
                        <p className="text-xs opacity-65 mt-1">{s.refleksi}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono font-bold text-sm text-emerald-700 dark:text-amber-300">
                          {formatTime(s.durasi_detik)}
                        </span>
                        <button onClick={() => handleDeleteSession(s.id)}
                          title="Hapus sesi"
                          className="p-1.5 rounded-lg opacity-50 hover:opacity-100 hover:bg-rose-500/20 hover:text-rose-500 cursor-pointer transition">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 3: SILABUS */}
        {activeTab === 'silabus' && (
          <div className="space-y-3">
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <h2 className="font-extrabold text-base flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Atlas Silabus OSN Geografi
              </h2>
              <p className="text-xs opacity-70 mt-1">
                Ketuk status untuk update progres (+40 XP Reviewing, +100 XP Mastered), atau ikon catatan untuk menyimpan ringkasan & link referensi.
              </p>
            </div>

            {SILABUS_LENGKAP.map(mat => {
              const totalSub = mat.submateri.length;
              const doneSub = mat.submateri.filter(sub => {
                const p = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                return p && (p.status === 'Reviewing' || p.status === 'Mastered');
              }).length;
              const isOpen = expandedMateri === mat.kode;

              return (
                <div key={mat.kode} className={`rounded-3xl overflow-hidden ${ceramicCard}`}>
                  <button onClick={() => setExpandedMateri(isOpen ? '' : mat.kode)}
                    className="w-full p-4 flex items-center justify-between text-left cursor-pointer">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-xl bg-emerald-600/15 border border-emerald-600/25 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-xs">
                          {mat.kode}
                        </span>
                        <span className="font-bold text-sm">{mat.nama}</span>
                      </div>
                      <p className="text-xs opacity-65 mt-1">{doneSub}/{totalSub} submateri dikuasai • Target: {mat.targetJam} jam</p>
                    </div>
                    <span className={`font-mono text-xs font-bold px-3 py-1 rounded-xl ${ceramicInner}`}>
                      {Math.round((doneSub / totalSub) * 100)}%
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2.5 border-t border-slate-500/10 pt-3">
                      <div className="flex flex-wrap gap-1.5 pb-1">
                        <button onClick={() => jumpToSectorTool(mat.kode, 'ekspedisi')}
                          className="px-3 py-1.5 rounded-xl bg-emerald-700/15 hover:bg-emerald-700/25 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
                          <Clock className="w-3 h-3" /> Timer Bab {mat.kode}
                        </button>
                        <button onClick={() => jumpToSectorTool(mat.kode, 'kartu')}
                          className="px-3 py-1.5 rounded-xl bg-sky-600/15 hover:bg-sky-600/25 text-sky-800 dark:text-sky-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
                          <Layers className="w-3 h-3" /> Flashcard Bab {mat.kode}
                        </button>
                        <button onClick={() => jumpToSectorTool(mat.kode, 'latih')}
                          className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-900 dark:text-amber-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
                          <HelpCircle className="w-3 h-3" /> Soal Bab {mat.kode}
                        </button>
                      </div>

                      {mat.submateri.map(sub => {
                        const prog = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                        const status = prog ? prog.status : 'Not Started';
                        const hasNote = Boolean(prog?.catatan || prog?.tautan);
                        const subKey = `${mat.kode}::${sub}`;
                        const isEditingNote = editingSubKey === subKey;

                        const badgeColors = {
                          'Not Started': 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
                          'Learning': 'bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-500/35',
                          'Reviewing': 'bg-sky-500/20 text-sky-900 dark:text-sky-300 border-sky-500/35',
                          'Mastered': 'bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border-emerald-500/35',
                        };

                        return (
                          <div key={sub} className={`p-3 rounded-2xl space-y-2 ${ceramicInner}`}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold">{sub}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button onClick={() => openSubNoteEditor(mat.kode, sub)}
                                  title="Catatan & Tautan Referensi"
                                  className={`p-1.5 rounded-lg cursor-pointer transition ${
                                    hasNote ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'opacity-55 hover:opacity-100'
                                  }`}>
                                  <FileText className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => handleCycleTopicStatus(mat.kode, sub)}
                                  className={`px-3 py-1 rounded-xl text-[11px] font-bold border cursor-pointer transition ${badgeColors[status]}`}>
                                  {status}
                                </button>
                              </div>
                            </div>

                            {hasNote && !isEditingNote && (
                              <div className="text-[11px] opacity-80 pt-1 border-t border-slate-500/10 space-y-1">
                                {prog.catatan && <p>{prog.catatan}</p>}
                                {prog.tautan && (
                                  <a href={prog.tautan.startsWith('http') ? prog.tautan : `https://${prog.tautan}`}
                                    target="_blank" rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-sky-700 dark:text-sky-300 font-semibold hover:underline">
                                    <Link2 className="w-3 h-3" /> Buka Referensi Modul
                                  </a>
                                )}
                              </div>
                            )}

                            {isEditingNote && (
                              <div className="pt-2 border-t border-slate-500/15 space-y-2">
                                <textarea rows="2" placeholder="Catatan ringkas rumus / konsep subbab ini..."
                                  value={subCatatanInput} onChange={e => setSubCatatanInput(e.target.value)}
                                  className={`w-full px-3 py-2 text-xs rounded-xl ${ceramicInput}`} />
                                <input type="text" placeholder="Tautan PDF / Google Drive / Web referensi (opsional)..."
                                  value={subTautanInput} onChange={e => setSubTautanInput(e.target.value)}
                                  className={`w-full px-3 py-1.5 text-xs rounded-xl ${ceramicInput}`} />
                                <div className="flex justify-end gap-1.5">
                                  <button onClick={() => setEditingSubKey(null)}
                                    className="px-3 py-1 rounded-lg text-xs bg-slate-500/15 cursor-pointer">
                                    Batal
                                  </button>
                                  <button onClick={() => handleSaveSubNote(mat.kode, sub)}
                                    className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-700 text-white cursor-pointer">
                                    Simpan Catatan
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: FLASHCARD SPACED REPETITION ANKI SM-2 */}
        {activeTab === 'kartu' && (
          <div className="space-y-4">
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-extrabold text-base flex items-center gap-2">
                    <Brain className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Flashcard Geografi (SM-2)
                  </h2>
                  <p className="text-xs opacity-65 mt-0.5">
                    Spaced Repetition • +10 XP setiap review jatuh tempo
                  </p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                  <span className="px-2.5 py-1 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300">{newCardsCount}</span>
                  <span className="px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">{learningCardsCount}</span>
                  <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">{matureCardsCount}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-white/60 dark:border-white/10">
                {[
                  { id: 'review', label: `Belajar (${dueCards.length})` },
                  { id: 'deck', label: `Dek (${flashcards.length})` },
                  { id: 'stats', label: 'Statistik' },
                ].map(st => (
                  <button key={st.id} onClick={() => { setFlashSubTab(st.id); setIsFlipped(false); }}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      flashSubTab === st.id ? 'bg-emerald-700 text-white shadow' : 'opacity-70 hover:opacity-100'
                    }`}>
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {flashSubTab === 'review' && (
              <>
                <div className="flex items-center gap-2">
                  <select value={flashFilterKode} onChange={e => { setFlashFilterKode(e.target.value); setIsFlipped(false); setCramIndex(0); }}
                    className={`flex-1 px-3.5 py-2.5 rounded-2xl text-xs font-bold ${ceramicInput}`}>
                    <option value="ALL" className={darkMode ? 'bg-slate-900' : 'bg-white'}>Semua Sektor Materi (A–M)</option>
                    {SILABUS_LENGKAP.map(m => (
                      <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                        [{m.kode}] {m.nama}
                      </option>
                    ))}
                  </select>

                  {flashcards.length > 0 && (
                    <button onClick={() => { setIsCramMode(!isCramMode); setIsFlipped(false); setCramIndex(0); }}
                      className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition shrink-0 ${
                        isCramMode ? 'bg-amber-500 text-slate-950 shadow' : ceramicInner
                      }`}>
                      <Shuffle className="w-3.5 h-3.5" /> {isCramMode ? 'Mode Bebas Aktif' : 'Latihan Bebas'}
                    </button>
                  )}
                </div>

                {flashcards.length === 0 ? (
                  <div className={`rounded-3xl p-8 text-center ${ceramicCard}`}>
                    <Layers className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                    <h3 className="font-extrabold text-base">Dek Flashcard Masih Kosong</h3>
                    <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
                      Muat 26 kartu konsep inti OSN Geografi (mencakup semua bab A–M) atau buat kartu catatanmu sendiri.
                    </p>
                    <button onClick={handleLoadStarterDeck} disabled={loadingStarter}
                      className="mt-5 px-6 py-3 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-2xl shadow-lg cursor-pointer transition">
                      {loadingStarter ? 'Memuat Dek...' : 'Muat 26 Kartu Starter OSN (A–M)'}
                    </button>
                  </div>
                ) : !activeCard ? (
                  <div className={`rounded-3xl p-8 text-center ${ceramicCard}`}>
                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                    <h3 className="font-extrabold text-base">Semua Kartu Jatuh Tempo Selesai!</h3>
                    <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
                      Mantap! Tidak ada kartu jatuh tempo lagi hari ini. Klik tombol <strong>Latihan Bebas</strong> di kanan atas jika ingin mengulang semua kartu tanpa mengubah jadwal SM-2.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 pb-6">
                    <div onClick={() => setIsFlipped(!isFlipped)}
                      className={`rounded-3xl p-6 sm:p-7 min-h-[210px] flex flex-col justify-between cursor-pointer transition-all ${ceramicCard}`}>
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-xl bg-emerald-600/15 border border-emerald-600/25 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-xs">
                          Sektor {activeCard.kode_materi} • {isCramMode ? `Cram ${(cramIndex % filteredAllCards.length) + 1}/${filteredAllCards.length}` : `EF ${activeCard.ease_factor}`}
                        </span>
                        <span className="text-[11px] font-mono opacity-60 flex items-center gap-1">
                          <RotateCw className="w-3 h-3" /> {isFlipped ? 'JAWABAN' : 'PERTANYAAN'}
                        </span>
                      </div>

                      <div className="my-5 text-center">
                        {!isFlipped ? (
                          <p className="text-base sm:text-lg font-extrabold leading-relaxed">{activeCard.depan}</p>
                        ) : (
                          <div className="space-y-2.5">
                            <p className="text-xs opacity-65 font-semibold">{activeCard.depan}</p>
                            <div className="border-t border-slate-500/15 pt-3">
                              <p className="text-sm sm:text-base font-bold text-emerald-900 dark:text-emerald-300 leading-relaxed">
                                {activeCard.belakang}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <p className="text-center text-[11px] font-mono opacity-55">
                        {isFlipped ? 'Ketuk kartu untuk menutup jawaban' : 'Ketuk kartu untuk membalik & melihat jawaban'}
                      </p>
                    </div>

                    <div className={`rounded-3xl p-3 ${ceramicCard}`}>
                      {!isFlipped ? (
                        <button onClick={() => setIsFlipped(true)}
                          className="w-full py-3.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm rounded-2xl shadow-md cursor-pointer transition">
                          Tampilkan Jawaban
                        </button>
                      ) : isCramMode ? (
                        <button onClick={() => handleRateFlashcard(activeCard, 4)}
                          className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl shadow-md cursor-pointer transition">
                          Kartu Berikutnya (Latihan Bebas)
                        </button>
                      ) : (
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { q: 1, label: 'Lagi', sub: '1 hari', color: 'bg-rose-600/15 hover:bg-rose-600/25 border-rose-600/35 text-rose-700 dark:text-rose-300' },
                            { q: 3, label: 'Sulit', sub: `${calculateSM2(activeCard, 3).interval_days} hari`, color: 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/40 text-amber-900 dark:text-amber-300' },
                            { q: 4, label: 'Baik', sub: `${calculateSM2(activeCard, 4).interval_days} hari`, color: 'bg-sky-500/20 hover:bg-sky-500/30 border-sky-500/40 text-sky-900 dark:text-sky-300' },
                            { q: 5, label: 'Mudah', sub: `${calculateSM2(activeCard, 5).interval_days} hari`, color: 'bg-emerald-600/20 hover:bg-emerald-600/30 border-emerald-600/40 text-emerald-900 dark:text-emerald-300' },
                          ].map(btn => (
                            <button key={btn.q} onClick={() => handleRateFlashcard(activeCard, btn.q)}
                              className={`py-2.5 px-2 rounded-2xl border flex flex-col items-center cursor-pointer transition active:scale-95 ${btn.color}`}>
                              <span className="font-extrabold text-xs sm:text-sm">{btn.label}</span>
                              <span className="text-[10px] font-mono opacity-85 mt-0.5">{btn.sub}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}

            {flashSubTab === 'deck' && (
              <div className="space-y-4">
                <form onSubmit={handleCreateFlashcard} className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm">Buat Flashcard Baru</h3>
                    {flashcards.length === 0 && (
                      <button type="button" onClick={handleLoadStarterDeck}
                        className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer">
                        + Muat 26 Kartu Starter
                      </button>
                    )}
                  </div>

                  <select value={newCardKode} onChange={e => setNewCardKode(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-xs font-bold ${ceramicInput}`}>
                    {SILABUS_LENGKAP.map(m => (
                      <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                        [{m.kode}] {m.nama}
                      </option>
                    ))}
                  </select>

                  <input type="text" required placeholder="Sisi Depan (Pertanyaan / Istilah Geografi)..."
                    value={newCardFront} onChange={e => setNewCardFront(e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl ${ceramicInput}`} />

                  <textarea rows="3" required placeholder="Sisi Belakang (Jawaban / Penjelasan Konsep)..."
                    value={newCardBack} onChange={e => setNewCardBack(e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl ${ceramicInput}`} />

                  <button type="submit"
                    className="w-full py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-2xl shadow cursor-pointer transition">
                    + Simpan ke Dek Flashcard
                  </button>
                </form>

                <div className={`rounded-3xl p-5 space-y-2.5 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm mb-2">Semua Kartu di Dek ({flashcards.length})</h3>
                  {flashcards.map(c => {
                    const isEditing = editingCardId === c.id;
                    if (isEditing) {
                      return (
                        <div key={c.id} className={`p-3.5 rounded-2xl space-y-2 ${ceramicInner} border-amber-500/60`}>
                          <select value={editCardKode} onChange={e => setEditCardKode(e.target.value)}
                            className={`w-full p-2 rounded-xl text-xs font-bold ${ceramicInput}`}>
                            {SILABUS_LENGKAP.map(m => (
                              <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                                [{m.kode}] {m.nama}
                              </option>
                            ))}
                          </select>
                          <input type="text" value={editCardFront} onChange={e => setEditCardFront(e.target.value)}
                            className={`w-full px-3 py-2 text-xs rounded-xl ${ceramicInput}`} />
                          <textarea rows="3" value={editCardBack} onChange={e => setEditCardBack(e.target.value)}
                            className={`w-full px-3 py-2 text-xs rounded-xl ${ceramicInput}`} />
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setEditingCardId(null)}
                              className="px-3 py-1.5 rounded-xl text-xs bg-slate-500/15 cursor-pointer">
                              Batal
                            </button>
                            <button onClick={() => handleSaveEditCard(c.id)}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 text-white cursor-pointer">
                              Simpan Perubahan
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={c.id} className={`p-3.5 rounded-2xl flex items-start justify-between gap-3 ${ceramicInner}`}>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-[10px]">
                              {c.kode_materi}
                            </span>
                            <span className="text-[10px] font-mono opacity-60">
                              Jatuh tempo: {c.due_date} • Interval {c.interval_days}h
                            </span>
                          </div>
                          <p className="font-bold text-xs sm:text-sm">{c.depan}</p>
                          <p className="text-xs opacity-70 mt-1">{c.belakang}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button onClick={() => startEditingCard(c)}
                            title="Edit kartu"
                            className="p-1.5 rounded-lg opacity-55 hover:opacity-100 hover:bg-amber-500/20 hover:text-amber-600 cursor-pointer">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleDeleteFlashcard(c.id)}
                            title="Hapus kartu"
                            className="p-1.5 rounded-lg opacity-55 hover:opacity-100 hover:text-rose-500 cursor-pointer">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {flashSubTab === 'stats' && (
              <div className="space-y-4">
                <div className={`rounded-3xl p-5 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Retensi & Status Memori
                  </h3>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className={`p-4 rounded-2xl ${ceramicInner}`}>
                      <p className="text-[11px] font-semibold opacity-65">TINGKAT RETENSI</p>
                      <p className="text-3xl font-black text-emerald-700 dark:text-emerald-400 mt-1">{retentionRate}%</p>
                      <p className="text-[10px] font-mono opacity-60 mt-1">{goodReviewsCount}/{flashReviews.length} review berhasil</p>
                    </div>
                    <div className={`p-4 rounded-2xl ${ceramicInner}`}>
                      <p className="text-[11px] font-semibold opacity-65">TOTAL DEK KARTU</p>
                      <p className="text-3xl font-black text-sky-700 dark:text-sky-300 mt-1">{flashcards.length}</p>
                      <p className="text-[10px] font-mono opacity-60 mt-1">{matureCardsCount} matang • {learningCardsCount} proses</p>
                    </div>
                  </div>

                  <p className="text-xs font-bold mb-3">Jawaban per Hari (14 Hari Terakhir)</p>
                  <div className="grid grid-cols-14 gap-1.5 items-end h-28 pt-4">
                    {getFlash14DaysStats().map(d => {
                      const heightPct = d.total > 0 ? Math.min(100, Math.max(18, d.total * 12)) : 6;
                      return (
                        <div key={d.date} className="flex flex-col items-center gap-1 h-full justify-end" title={`${d.date}: ${d.total} review`}>
                          <span className="text-[9px] font-mono opacity-65">{d.total > 0 ? d.total : ''}</span>
                          <div className="w-full rounded-t-md overflow-hidden flex flex-col justify-end transition-all"
                            style={{ height: `${heightPct}%` }}>
                            {d.fail > 0 && <div className="w-full bg-rose-500" style={{ height: `${(d.fail / d.total) * 100}%` }} />}
                            <div className={`w-full ${d.total > 0 ? 'bg-emerald-600' : 'bg-slate-500/15'}`}
                              style={{ height: d.total > 0 ? `${(d.pass / d.total) * 100}%` : '100%' }} />
                          </div>
                          <span className="text-[9px] font-mono opacity-60">{d.dayNum}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: RENCANA / SMART STUDY SCHEDULE */}
        {activeTab === 'rencana' && (
          <div className="space-y-4">
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-extrabold text-base flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Rencana Belajar Mingguan
                  </h2>
                  <p className="text-xs opacity-65 mt-0.5">
                    Jadwalkan blok belajar A–M (+30 XP setiap target minggu selesai)
                  </p>
                </div>

                <button onClick={handleAutoGenerateSchedule}
                  className="px-3.5 py-2 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 shadow cursor-pointer transition">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Auto-Jadwal Bab Tertinggal
                </button>
              </div>
            </div>

            <form onSubmit={handleAddSchedule} className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
              <h3 className="font-extrabold text-sm">Tambah Slot Jadwal</h3>
              <div className="grid grid-cols-3 gap-2">
                <select value={schedHari} onChange={e => setSchedHari(e.target.value)}
                  className={`p-2.5 rounded-xl text-xs font-bold ${ceramicInput}`}>
                  {HARI_LIST.map(h => <option key={h} value={h} className={darkMode ? 'bg-slate-900' : 'bg-white'}>{h}</option>)}
                </select>
                <select value={schedKode} onChange={e => setSchedKode(e.target.value)}
                  className={`p-2.5 rounded-xl text-xs font-bold ${ceramicInput}`}>
                  {SILABUS_LENGKAP.map(m => (
                    <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                      Bab {m.kode}
                    </option>
                  ))}
                </select>
                <input type="number" min="10" max="240" value={schedDurasi} onChange={e => setSchedDurasi(e.target.value)}
                  placeholder="Menit" className={`px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Fokus topik (misal: Klasifikasi iklim & latihan soal)..."
                  value={schedCatatan} onChange={e => setSchedCatatan(e.target.value)}
                  className={`flex-1 px-3.5 py-2 text-xs rounded-xl ${ceramicInput}`} />
                <button type="submit" className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold rounded-xl cursor-pointer">
                  + Tambah
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {HARI_LIST.map(hari => {
                const dayItems = schedules.filter(s => s.hari === hari);
                if (dayItems.length === 0) return null;
                return (
                  <div key={hari} className={`rounded-3xl p-4 space-y-2 ${ceramicCard}`}>
                    <p className="font-extrabold text-xs uppercase tracking-wider text-emerald-800 dark:text-emerald-300">{hari}</p>
                    {dayItems.map(item => {
                      const mat = SILABUS_LENGKAP.find(m => m.kode === item.kode_materi);
                      return (
                        <div key={item.id} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${ceramicInner}`}>
                          <div onClick={() => handleToggleSchedule(item)} className="flex items-center gap-2.5 cursor-pointer">
                            {item.selesai
                              ? <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              : <Circle className="w-4 h-4 opacity-45 shrink-0" />}
                            <div>
                              <p className={`text-xs font-bold ${item.selesai ? 'line-through opacity-65' : ''}`}>
                                [{item.kode_materi}] {mat?.nama} • {item.durasi_menit} mnt
                              </p>
                              <p className="text-[11px] opacity-65">{item.catatan}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button onClick={() => jumpToSectorTool(item.kode_materi, 'ekspedisi')}
                              title="Mulai Timer Bab Ini"
                              className="p-1.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 cursor-pointer">
                              <Play className="w-3 h-3 fill-current" />
                            </button>
                            <button onClick={() => handleDeleteSchedule(item.id)}
                              className="p-1.5 rounded-lg opacity-55 hover:opacity-100 hover:text-rose-500 cursor-pointer">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
              {schedules.length === 0 && (
                <div className={`rounded-3xl p-8 text-center ${ceramicCard}`}>
                  <CalendarDays className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                  <p className="font-bold text-sm">Belum Ada Jadwal Mingguan</p>
                  <p className="text-xs opacity-65 mt-1">Klik tombol <strong>Auto-Jadwal Bab Tertinggal</strong> di atas untuk menyusun rencana belajar otomatis!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: BANK SOAL, FILTER SOAL SALAH, PAKET TRYOUT & 7 KALKULATOR */}
        {activeTab === 'latih' && (
          <div className="space-y-4">
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-extrabold text-base flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Laboratorium Latih OSN
                  </h2>
                  <p className="text-xs opacity-65 mt-0.5">
                    Akurasi Total: <strong>{quizAccuracy}%</strong> ({quizCorrectCount}/{quizAttempts.length}) • {wrongSoalIds.size} soal perlu diulang
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-white/60 dark:border-white/10">
                <button onClick={() => setLatihSubTab('kuis')}
                  className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'kuis' ? 'bg-emerald-700 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <HelpCircle className="w-3.5 h-3.5" /> Bank Soal
                </button>
                <button onClick={() => setLatihSubTab('tryout')}
                  className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'tryout' ? 'bg-emerald-700 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <ClipboardCheck className="w-3.5 h-3.5" /> Tryout Ujian
                </button>
                <button onClick={() => setLatihSubTab('kalkulator')}
                  className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'kalkulator' ? 'bg-emerald-700 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <Calculator className="w-3.5 h-3.5" /> 7 Kalkulator
                </button>
              </div>
            </div>

            {/* SUB-TAB 1: BANK SOAL + FILTER SOAL SALAH */}
            {latihSubTab === 'kuis' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <select value={quizFilterKode}
                    onChange={e => { setQuizFilterKode(e.target.value); setQuizIndex(0); setSelectedOption(null); }}
                    className={`flex-1 px-3.5 py-2.5 rounded-2xl text-xs font-bold ${ceramicInput}`}>
                    <option value="ALL" className={darkMode ? 'bg-slate-900' : 'bg-white'}>Semua Sektor Materi OSN (A–M)</option>
                    {SILABUS_LENGKAP.map(m => (
                      <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                        [{m.kode}] {m.nama}
                      </option>
                    ))}
                  </select>

                  <button onClick={() => { setOnlyWrongFilter(!onlyWrongFilter); setQuizIndex(0); setSelectedOption(null); }}
                    className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                      onlyWrongFilter ? 'bg-rose-600 text-white shadow' : ceramicInner
                    }`}>
                    <AlertCircle className="w-3.5 h-3.5" /> Soal Salah ({wrongSoalIds.size})
                  </button>
                </div>

                {!currentQuestion ? (
                  <div className={`rounded-3xl p-8 text-center ${ceramicCard}`}>
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                    <p className="font-bold text-sm">Tidak Ada Soal pada Filter Ini</p>
                    <p className="text-xs opacity-65 mt-1">Belum ada riwayat jawaban salah pada kategori ini. Mantap!</p>
                  </div>
                ) : (
                  <div className={`rounded-3xl p-5 sm:p-6 space-y-4 ${ceramicCard}`}>
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-xl bg-emerald-600/15 border border-emerald-600/25 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-xs">
                        Sektor {currentQuestion.kode} • Soal #{currentQuestion.id}
                      </span>
                      <span className="text-xs font-mono opacity-65">
                        {(quizIndex % filteredQuestions.length) + 1} / {filteredQuestions.length}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-bold leading-relaxed">
                      {currentQuestion.tanya}
                    </p>

                    <div className="space-y-2.5">
                      {currentQuestion.opsi.map((teksOpsi, idx) => {
                        const huruf = ['A', 'B', 'C', 'D'][idx];
                        let styleClass = ceramicInner;
                        if (selectedOption !== null) {
                          if (idx === currentQuestion.jawaban) {
                            styleClass = 'bg-emerald-500/25 border border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold';
                          } else if (idx === selectedOption) {
                            styleClass = 'bg-rose-500/25 border border-rose-500 text-rose-950 dark:text-rose-200';
                          } else {
                            styleClass = `${ceramicInner} opacity-55`;
                          }
                        }

                        return (
                          <button key={idx} onClick={() => handleAnswerQuiz(idx)}
                            className={`w-full p-3.5 rounded-2xl text-left text-xs sm:text-sm flex items-start gap-3 transition cursor-pointer ${styleClass}`}>
                            <span className="w-6 h-6 rounded-lg bg-slate-900/10 dark:bg-white/10 font-mono font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {huruf}
                            </span>
                            <span className="leading-relaxed">{teksOpsi}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedOption !== null && (
                      <div className="p-4 rounded-2xl bg-sky-500/15 border border-sky-500/30 space-y-2">
                        <p className="text-xs font-extrabold text-sky-900 dark:text-sky-300">
                          {selectedOption === currentQuestion.jawaban ? '✓ Benar! (+15 XP)' : '✕ Kurang Tepat — Pembahasan:'}
                        </p>
                        <p className="text-xs leading-relaxed opacity-90">{currentQuestion.bahas}</p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button onClick={handleNextQuestion}
                            className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl inline-flex items-center gap-1.5 cursor-pointer transition">
                            Soal Berikutnya <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => {
                            setShowAiModal(true);
                            handleSendAiMessage(`Tolong jelaskan lebih dalam konsep soal OSN Geografi ini: "${currentQuestion.tanya}"`);
                          }}
                            className={`px-4 py-2.5 text-xs font-bold rounded-xl inline-flex items-center gap-1.5 cursor-pointer ${ceramicInner}`}>
                            <Bot className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-300" /> Tanya Mentor AI
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* SUB-TAB 2: PAKET TRYOUT UJIAN BERWAKTU */}
            {latihSubTab === 'tryout' && (
              <div className="space-y-4">
                {!tryoutActive && !tryoutFinished && (
                  <div className={`rounded-3xl p-6 text-center space-y-3 ${ceramicCard}`}>
                    <ClipboardCheck className="w-12 h-12 text-emerald-600 mx-auto" />
                    <h3 className="font-extrabold text-base">Simulasi Paket Tryout OSN (15 Soal • 15 Menit)</h3>
                    <p className="text-xs opacity-70 max-w-md mx-auto">
                      Uji ketahanan dan kecepatan berpikirmu dengan 15 soal acak lintas sektor A–M. Tanpa pembahasan langsung di tengah ujian, skor akhir & evaluasi bab lemah muncul setelah selesai (+20 XP per jawaban benar).
                    </p>
                    <button onClick={startTryout}
                      className="px-6 py-3 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs rounded-2xl shadow-lg cursor-pointer transition">
                      Mulai Simulasi Tryout Sekarang
                    </button>
                  </div>
                )}

                {tryoutActive && (
                  <div className="space-y-4">
                    <div className={`sticky top-16 z-10 rounded-2xl p-3.5 flex items-center justify-between ${ceramicCard}`}>
                      <span className="text-xs font-bold">
                        Terjawab: {Object.keys(tryoutAnswers).length} / {tryoutQuestions.length}
                      </span>
                      <span className="font-mono font-black text-base text-rose-600 dark:text-rose-400">
                        ⏱ {formatTime(tryoutSecsLeft)}
                      </span>
                      <button onClick={finishTryout}
                        className="px-4 py-1.5 bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer">
                        Kumpulkan
                      </button>
                    </div>

                    {tryoutQuestions.map((q, qIdx) => (
                      <div key={q.id} className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                        <p className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
                          Soal {qIdx + 1} • Sektor {q.kode}
                        </p>
                        <p className="text-xs sm:text-sm font-bold leading-relaxed">{q.tanya}</p>
                        <div className="space-y-2">
                          {q.opsi.map((op, oIdx) => {
                            const chosen = tryoutAnswers[qIdx] === oIdx;
                            return (
                              <button key={oIdx}
                                onClick={() => setTryoutAnswers({ ...tryoutAnswers, [qIdx]: oIdx })}
                                className={`w-full p-3 rounded-2xl text-left text-xs flex items-center gap-2.5 cursor-pointer transition ${
                                  chosen ? 'bg-emerald-700 text-white font-bold' : ceramicInner
                                }`}>
                                <span className="font-mono font-bold">{['A', 'B', 'C', 'D'][oIdx]}.</span>
                                <span>{op}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {tryoutFinished && (() => {
                  const benar = tryoutQuestions.filter((q, idx) => tryoutAnswers[idx] === q.jawaban).length;
                  const skor = Math.round((benar / tryoutQuestions.length) * 100);
                  const babSalah = [...new Set(tryoutQuestions.filter((q, idx) => tryoutAnswers[idx] !== q.jawaban).map(q => q.kode))];
                  return (
                    <div className="space-y-4">
                      <div className={`rounded-3xl p-6 text-center space-y-3 ${ceramicCard}`}>
                        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
                        <h3 className="font-extrabold text-lg">Hasil Simulasi Tryout OSN</h3>
                        <p className="text-4xl font-black text-emerald-700 dark:text-amber-300">{skor} / 100</p>
                        <p className="text-xs opacity-75">
                          Benar {benar} dari {tryoutQuestions.length} soal • Bab perlu diperkuat:{' '}
                          <strong>{babSalah.length > 0 ? babSalah.join(', ') : 'Sempurna!'}</strong>
                        </p>
                        <button onClick={startTryout}
                          className="px-5 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer">
                          Ulangi Paket Tryout Baru
                        </button>
                      </div>

                      {tryoutQuestions.map((q, idx) => {
                        const isBenar = tryoutAnswers[idx] === q.jawaban;
                        return (
                          <div key={q.id} className={`rounded-3xl p-4 space-y-2 ${ceramicCard}`}>
                            <p className={`text-xs font-extrabold ${isBenar ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'}`}>
                              {idx + 1}. {isBenar ? '✓ Benar' : '✕ Salah'} • [Sektor {q.kode}]
                            </p>
                            <p className="text-xs font-semibold">{q.tanya}</p>
                            <p className="text-xs opacity-80">Jawaban benar: <strong>{q.opsi[q.jawaban]}</strong></p>
                            <p className="text-[11px] opacity-70">{q.bahas}</p>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* SUB-TAB 3: 7 KALKULATOR GEOGRAFI LENGKAP */}
            {latihSubTab === 'kalkulator' && (
              <div className="space-y-4">
                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    1. Kalkulator Skala & Jarak Peta
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penyebut Skala (1 : ...)</label>
                      <input type="number" value={calcSkala} onChange={e => setCalcSkala(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak pada Peta (cm)</label>
                      <input type="number" step="0.1" value={calcJarakPeta} onChange={e => setCalcJarakPeta(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${ceramicInner}`}>
                    <span className="text-xs font-semibold">Jarak Sebenarnya di Lapangan:</span>
                    <span className="font-mono font-black text-base text-emerald-700 dark:text-amber-300">{jarakSebenarnyaKm} km</span>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    2. Kalkulator Kontur (CI) & Kemiringan Lereng
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Skala Peta</label>
                      <input type="number" value={calcKonturSkala} onChange={e => setCalcKonturSkala(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Selisih Kontur</label>
                      <input type="number" value={calcBedaKontur} onChange={e => setCalcBedaKontur(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak Peta (cm)</label>
                      <input type="number" step="0.1" value={calcKonturJP} onChange={e => setCalcKonturJP(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl grid grid-cols-3 gap-2 text-center ${ceramicInner}`}>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Contour Interval</p>
                      <p className="font-mono font-black text-sm text-emerald-700 dark:text-emerald-300">{contourIntervalM} m</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Lereng (%)</p>
                      <p className="font-mono font-black text-sm text-sky-700 dark:text-sky-300">{slopePct}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Sudut (°)</p>
                      <p className="font-mono font-black text-sm text-amber-600 dark:text-amber-300">{slopeDeg}°</p>
                    </div>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    3. Kalkulator Klasifikasi Iklim Schmidt-Ferguson
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Rata-rata Bulan Kering (&lt;60mm)</label>
                      <input type="number" step="0.1" value={sfBulanKering} onChange={e => setSfBulanKering(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Rata-rata Bulan Basah (&gt;100mm)</label>
                      <input type="number" step="0.1" value={sfBulanBasah} onChange={e => setSfBulanBasah(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${ceramicInner}`}>
                    <div>
                      <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">{sfResult.kode}</p>
                      <p className="text-xs opacity-75">{sfResult.ket}</p>
                    </div>
                    <span className="font-mono font-black text-sm px-3 py-1 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300">
                      Q = {sfRatioQ}%
                    </span>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    4. Kalkulator Agroklimat Oldeman
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Basah Berturut (&gt;200mm)</label>
                      <input type="number" max="12" min="0" value={oldemanBB} onChange={e => setOldemanBB(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Kering Berturut (&lt;100mm)</label>
                      <input type="number" max="12" min="0" value={oldemanBK} onChange={e => setOldemanBK(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl space-y-1 ${ceramicInner}`}>
                    <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">{oldemanResult.zona}</p>
                    <p className="text-xs opacity-80">{oldemanResult.tanam}</p>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    5. Kalkulator Titik Henti Wilayah (Breaking Point)
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak A–B (km)</label>
                      <input type="number" value={bpJarakAB} onChange={e => setBpJarakAB(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penduduk A</label>
                      <input type="number" value={bpPendudukA} onChange={e => setBpPendudukA(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penduduk B</label>
                      <input type="number" value={bpPendudukB} onChange={e => setBpPendudukB(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${ceramicInner}`}>
                    <span className="text-xs font-semibold">Lokasi Titik Henti dari Kota Berpenduduk Lebih Kecil:</span>
                    <span className="font-mono font-black text-base text-emerald-700 dark:text-amber-300">{titikHentiKm} km</span>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    6. Kalkulator Lokasi Industri Alfred Weber
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Berat Bahan Baku (ton)</label>
                      <input type="number" step="0.1" value={weberBahanBaku} onChange={e => setWeberBahanBaku(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Berat Produk Jadi (ton)</label>
                      <input type="number" step="0.1" value={weberProdukJadi} onChange={e => setWeberProdukJadi(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl space-y-1 ${ceramicInner}`}>
                    <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">Indeks Material (IM) = {indeksMaterial}</p>
                    <p className="text-xs opacity-80">{orientasiWeber}</p>
                  </div>
                </div>

                <div className={`rounded-3xl p-5 space-y-3 ${ceramicCard}`}>
                  <h3 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-300">
                    7. Kalkulator Rasio Ketergantungan (Dependency Ratio)
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia 0–14</label>
                      <input type="number" value={demoMuda} onChange={e => setDemoMuda(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia 15–64</label>
                      <input type="number" value={demoProduktif} onChange={e => setDemoProduktif(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia ≥65</label>
                      <input type="number" value={demoTua} onChange={e => setDemoTua(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${ceramicInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${ceramicInner}`}>
                    <span className="text-xs font-semibold">Rasio Ketergantungan (per 100 usia produktif):</span>
                    <span className="font-mono font-black text-base text-sky-700 dark:text-sky-300">{dependencyRatio}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Pill Navbar (6 Tab Lengkap) */}
      <nav className="fixed bottom-3 inset-x-0 z-30 px-2 sm:px-4">
        <div className={`max-w-lg mx-auto flex justify-around items-center px-1.5 py-2 rounded-full backdrop-blur-2xl border shadow-[0_10px_35px_rgba(15,23,42,0.12)] ${
          darkMode
            ? 'bg-slate-900/75 border-white/15'
            : 'bg-white/75 border-white ring-1 ring-slate-900/5'
        }`}>
          {[
            { id: 'markas', label: 'Markas', icon: Compass },
            { id: 'ekspedisi', label: 'Timer', icon: Clock },
            { id: 'silabus', label: 'Silabus', icon: ListChecks },
            { id: 'kartu', label: 'Flash', icon: Layers },
            { id: 'rencana', label: 'Jadwal', icon: CalendarDays },
            { id: 'latih', label: 'Latih', icon: BookOpen },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold shadow-lg -translate-y-1.5 border-2 border-white/80'
                    : 'opacity-60 hover:opacity-100'
                }`}>
                <Icon className="w-4 h-4" />
                <span className="text-[9.5px] sm:text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
