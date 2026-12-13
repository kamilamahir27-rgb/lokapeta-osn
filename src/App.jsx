import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, BookOpen, Layers,
  Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles,
  Pencil, Check, X, SkipForward, Coffee,
  Trophy, RotateCw, BarChart3, Brain, Calculator, HelpCircle, ArrowRight,
  Sliders, Link2, FileText, Medal, Shuffle, Bot, Send, CalendarDays, ClipboardCheck, AlertCircle,
  Download, Palette, ChevronLeft, ChevronRight, Image as ImageIcon
} from 'lucide-react';

const SILABUS_LENGKAP = [
  {
    kode: 'A', nama: 'Iklim & Perubahan Iklim', targetJam: 10, color: '#F97316',
    submateri: ['Cuaca vs iklim & unsurnya', 'Sirkulasi atmosfer & angin', 'Monsun, ENSO & IOD', 'Klasifikasi iklim (Köppen, Schmidt-Ferguson, Oldeman)', 'Perubahan iklim, mitigasi & adaptasi']
  },
  {
    kode: 'B', nama: 'Kebencanaan & Manajemen Bencana', targetJam: 10, color: '#EF4444',
    submateri: ['Jenis bencana geologi & hidrometeorologi', 'Konsep risiko (bahaya, kerentanan, kapasitas)', 'Siklus manajemen bencana', 'Mitigasi struktural & non-struktural', 'Peta rawan bencana Indonesia']
  },
  {
    kode: 'C', nama: 'Sumber Daya & Manajemen SDA', targetJam: 8, color: '#10B981',
    submateri: ['Klasifikasi sumber daya', 'Energi fosil & terbarukan', 'Sumber daya air', 'Mineral strategis & konservasi']
  },
  {
    kode: 'D', nama: 'Geografi Lingkungan & Pembangunan Berkelanjutan', targetJam: 8, color: '#14B8A6',
    submateri: ['Ekosistem & bioma dunia', 'Daya dukung & jejak ekologis', 'Pencemaran & degradasi lingkungan', 'SDGs & kebijakan lingkungan']
  },
  {
    kode: 'E', nama: 'Geologi, Geomorfologi & Penggunaan Lahan', targetJam: 12, color: '#D97706',
    submateri: ['Tektonik lempeng, batuan & mineral', 'Tenaga endogen & eksogen', 'Bentang alam fluvial, karst & glasial', 'Bentang alam aeolian, pantai & vulkanik', 'Tanah & penggunaan lahan']
  },
  {
    kode: 'F', nama: 'Geografi Pertanian & Permasalahan Pangan', targetJam: 8, color: '#84CC16',
    submateri: ['Sistem & tipe pertanian dunia', 'Teori lokasi pertanian Von Thünen', 'Revolusi hijau', 'Ketahanan & isu pangan global']
  },
  {
    kode: 'G', nama: 'Kependudukan & Dinamika Penduduk', targetJam: 8, color: '#EC4899',
    submateri: ['Komposisi & piramida penduduk', 'Fertilitas, mortalitas & migrasi', 'Transisi & bonus demografi', 'Persebaran & kepadatan penduduk']
  },
  {
    kode: 'H', nama: 'Geografi Ekonomi & Globalisasi', targetJam: 10, color: '#3B82F6',
    submateri: ['Sektor ekonomi', 'Teori lokasi industri (Weber)', 'Rantai pasok & perdagangan internasional', 'Blok perdagangan & globalisasi']
  },
  {
    kode: 'I', nama: 'Pembangunan & Ketimpangan Spasial', targetJam: 8, color: '#6366F1',
    submateri: ['Indikator pembangunan (IPM, Gini)', 'Teori kutub pertumbuhan & pusat-pinggiran', 'Ketimpangan wilayah & kebijakan pembangunan']
  },
  {
    kode: 'J', nama: 'Geografi Kota & Perencanaan Wilayah', targetJam: 10, color: '#8B5CF6',
    submateri: ['Morfologi & fungsi kota', 'Model struktur kota (Konsentris, Sektoral, Inti Ganda)', 'Urbanisasi & permasalahan kota', 'Peremajaan kota, gentrifikasi & tata ruang']
  },
  {
    kode: 'K', nama: 'Pariwisata & Manajemen Pariwisata', targetJam: 6, color: '#06B6D4',
    submateri: ['Daya tarik & komponen wisata', 'Siklus hidup destinasi (Butler)', 'Ekowisata, dampak & manajemen destinasi']
  },
  {
    kode: 'L', nama: 'Geografi Budaya & Identitas Regional', targetJam: 8, color: '#F43F5E',
    submateri: ['Difusi budaya', 'Persebaran bahasa, agama & etnis', 'Bentang budaya, identitas regional & geopolitik']
  },
  {
    kode: 'M', nama: 'Perpetaan & Interpretasi Geospasial', targetJam: 12, color: '#0EA5E9',
    submateri: ['Unsur peta, skala & perhitungan jarak', 'Proyeksi peta & sistem koordinat', 'Peta topografi & garis kontur', 'Penginderaan jauh (Inderaja) & SIG', 'Interpretasi data grafis & diagram']
  },
];

const HARI_LIST = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const BG_PRESETS = [
  {
    id: 'bromo',
    nama: 'Kaldera Bromo',
    url: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'kelimutu',
    nama: 'Danau Vulkanik',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'alpine',
    nama: 'Puncak Glasial',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'kontur',
    nama: 'Topografi Murni',
    url: '',
  },
];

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

function formatTanggalPendek() {
  return new Date().toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function formatTanggalLengkap() {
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

// MASKOT API STREAK ALA TIKTOK (BEREVOLUSI SESUAI HARI STREAK)
function getStreakTier(streak) {
  if (streak >= 100) return { tier: 'Kosmik OSN', c1: '#A855F7', c2: '#EC4899', core: '#FDF4FF', textClass: 'text-purple-500' };
  if (streak >= 30) return { tier: 'Inti Bumi', c1: '#0284C7', c2: '#38BDF8', core: '#E0F2FE', textClass: 'text-sky-500' };
  if (streak >= 10) return { tier: 'Magma Merah', c1: '#E11D48', c2: '#F43F5E', core: '#FFE4E6', textClass: 'text-rose-500' };
  if (streak >= 3) return { tier: 'Api Membara', c1: '#EA580C', c2: '#F97316', core: '#FEF3C7', textClass: 'text-orange-500' };
  if (streak >= 1) return { tier: 'Api Perintis', c1: '#F59E0B', c2: '#FBBF24', core: '#FFFBEB', textClass: 'text-amber-500' };
  return { tier: 'Redup', c1: '#94A3B8', c2: '#CBD5E1', core: '#F1F5F9', textClass: 'text-slate-400' };
}

function TikTokStreakMascot({ streak, size = 28 }) {
  const info = getStreakTier(streak);
  const gradId = `flame-grad-${streak}-${size}`;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className="shrink-0 drop-shadow-sm">
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={info.c2} />
          <stop offset="100%" stopColor={info.c1} />
        </linearGradient>
      </defs>
      {/* Bentuk Lidah Api Maskot */}
      <path
        d="M18.5 3C18.5 3 27 10.2 27 19.5C27 25.8 22.8 31 18 31C13.2 31 9 25.8 9 19.5C9 15.8 11.2 12.2 12.6 10.6C12.3 13.4 13.8 15.2 15.2 15.2C14.6 10.8 18.5 3 18.5 3Z"
        fill={`url(#${gradId})`}
      />
      {/* Inti Api Dalam */}
      <path
        d="M18 16C18 16 22.5 19.8 22.5 24C22.5 27.1 20.5 29.5 18 29.5C15.5 29.5 13.5 27.1 13.5 24C13.5 21.6 15.3 19.2 18 16Z"
        fill={info.core}
        opacity="0.92"
      />
      {/* Mata Ekspresif Maskot */}
      <circle cx="15.7" cy="23.2" r="1.25" fill="#1E293B" />
      <circle cx="20.3" cy="23.2" r="1.25" fill="#1E293B" />
      {streak > 0 ? (
        <path d="M16.5 25.8C17.2 26.6 18.8 26.6 19.5 25.8" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
      ) : (
        <line x1="16.5" y1="26" x2="19.5" y2="26" stroke="#1E293B" strokeWidth="1.3" strokeLinecap="round" />
      )}
    </svg>
  );
}

// RENDERER RAPI UNTUK AI TUTOR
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
        return <strong key={i} className="font-extrabold text-rose-600 dark:text-amber-300">{part.slice(2, -2)}</strong>;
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
            <div key={idx} className="p-2.5 rounded-xl bg-white/30 dark:bg-white/5 border border-white/40 text-xs">
              <div className="font-bold">{renderInlineBold(cells[0] || '')}</div>
              {cells.slice(1).map((c, ci) => (
                <div key={ci} className="opacity-85 mt-0.5">{renderInlineBold(c)}</div>
              ))}
            </div>
          );
        }
        if (line.startsWith('### ') || line.startsWith('## ')) {
          return (
            <p key={idx} className="font-extrabold text-sm text-rose-600 dark:text-amber-300 pt-1">
              {renderInlineBold(line.replace(/^#{2,3}\s+/, ''))}
            </p>
          );
        }
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-rose-500 font-bold mt-0.5">•</span>
              <div className="flex-1">{renderInlineBold(line.slice(2))}</div>
            </div>
          );
        }
        return <p key={idx}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

// BACKDROP LIQUID GLASS + CUSTOM WALLPAPER + TOPOGRAFI GEOGRAFI
function LiquidGlassBackdrop({ darkMode, activeTheme, customBgUrl, bgBlur }) {
  const getTintOverlay = () => {
    if (activeTheme === 'focus') {
      return darkMode
        ? 'linear-gradient(135deg, rgba(136,19,55,0.72), rgba(15,23,42,0.82))'
        : 'linear-gradient(135deg, rgba(255,228,230,0.72), rgba(254,205,211,0.68))';
    }
    if (activeTheme === 'shortBreak') {
      return darkMode
        ? 'linear-gradient(135deg, rgba(17,94,89,0.72), rgba(15,23,42,0.82))'
        : 'linear-gradient(135deg, rgba(204,251,241,0.72), rgba(167,243,208,0.68))';
    }
    if (activeTheme === 'longBreak') {
      return darkMode
        ? 'linear-gradient(135deg, rgba(30,58,138,0.72), rgba(15,23,42,0.82))'
        : 'linear-gradient(135deg, rgba(219,234,254,0.72), rgba(224,231,255,0.68))';
    }
    return darkMode
      ? 'linear-gradient(160deg, rgba(24,18,43,0.74) 0%, rgba(15,23,42,0.82) 55%, rgba(19,28,46,0.86) 100%)'
      : 'linear-gradient(160deg, rgba(248,244,250,0.62) 0%, rgba(235,243,242,0.58) 50%, rgba(245,236,244,0.66) 100%)';
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Foto Wallpaper Custom jika dipilih */}
      {customBgUrl && (
        <img
          src={customBgUrl}
          alt="Wallpaper"
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-700"
          style={{ filter: `blur(${bgBlur}px)` }}
        />
      )}

      {/* Lapisan Gradien Liquid Glass */}
      <div className="absolute inset-0 transition-all duration-700" style={{ background: getTintOverlay() }} />

      {/* Aksen Garis Kontur Geografi Halus */}
      <svg className="w-full h-full opacity-55" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="liquid-topo" width="280" height="280" patternUnits="userSpaceOnUse">
            <path d="M-20,60 C55,20 120,105 190,55 C225,25 255,55 290,45" fill="none" stroke={darkMode ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.06)'} strokeWidth="1.2" />
            <ellipse cx="140" cy="140" rx="55" ry="28" transform="rotate(-14 140 140)" fill="none" stroke={darkMode ? 'rgba(244,63,94,0.12)' : 'rgba(16,185,129,0.12)'} strokeWidth="1.2" />
            <text x="12" y="18" fill={darkMode ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.18)'} fontSize="8.5" fontFamily="monospace">07°33'S 109°40'E</text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#liquid-topo)" />
      </svg>
    </div>
  );
}

// DONUT CHART SVG PROPORSIONAL ALA ALFAR
function DonutChart({ items, totalSecs, darkMode, size = 136 }) {
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  if (!items || items.length === 0 || totalSecs <= 0) {
    return (
      <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.09)'}
            strokeWidth={strokeWidth}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-lg font-black leading-none">0</p>
          <p className="text-[10px] opacity-65 mt-0.5">sektor</p>
        </div>
      </div>
    );
  }

  let cumulativePercent = 0;
  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        {items.map((item) => {
          const pct = item.secs / totalSecs;
          const dashArray = `${pct * circumference} ${circumference}`;
          const dashOffset = -cumulativePercent * circumference;
          cumulativePercent += pct;
          return (
            <circle
              key={item.kode}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={item.color}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <div className="absolute text-center">
        <p className="text-xl font-black leading-none">{items.length}</p>
        <p className="text-[10px] font-semibold opacity-70 mt-0.5">sektor</p>
      </div>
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

  // UI, Tema & Custom Background
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('markas');
  const [toastMsg, setToastMsg] = useState('');
  const [lastSyncedTime, setLastSyncedTime] = useState('');

  const [showBgModal, setShowBgModal] = useState(false);
  const [customBgUrl, setCustomBgUrl] = useState(() => localStorage.getItem('lokapeta_bg_url') || BG_PRESETS[0].url);
  const [bgBlur, setBgBlur] = useState(() => Number(localStorage.getItem('lokapeta_bg_blur') || 2));

  // Modal Unduh Progres Belajar (Ala Alfar)
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareUserName, setShareUserName] = useState(() => localStorage.getItem('lokapeta_user_name') || 'Penjelajah OSN');
  const [shareCardTheme, setShareCardTheme] = useState('photo'); // 'photo' | 'topo'
  const [shareCardDark, setShareCardDark] = useState(false);
  const [downloadingCard, setDownloadingCard] = useState(false);

  // Data Aplikasi
  const [sessions, setSessions] = useState([]);
  const [events, setEvents] = useState([]);
  const [xpEvents, setXpEvents] = useState([]);
  const [dailySummaries, setDailySummaries] = useState([]);
  const [missions, setMissions] = useState([]);
  const [topicProgress, setTopicProgress] = useState([]);
  const [expandedMateri, setExpandedMateri] = useState('A');

  // Filter Kalender & Donut Proporsi di Markas
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());
  const [overallRange, setOverallRange] = useState('all'); // 'all' | 'month' | 'week'

  // Modal 12 Jenjang Pangkat & Log XP
  const [showRankModal, setShowRankModal] = useState(false);

  // Catatan & Tautan per Submateri Silabus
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

  // Tab Latih & Riwayat Tryout
  const [latihSubTab, setLatihSubTab] = useState('kuis');
  const [quizFilterKode, setQuizFilterKode] = useState('ALL');
  const [onlyWrongFilter, setOnlyWrongFilter] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [tryoutHistory, setTryoutHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_tryout_history') || '[]'); } catch { return []; }
  });

  // Paket Tryout Ujian Berwaktu
  const [tryoutActive, setTryoutActive] = useState(false);
  const [tryoutFinished, setTryoutFinished] = useState(false);
  const [tryoutQuestions, setTryoutQuestions] = useState([]);
  const [tryoutAnswers, setTryoutAnswers] = useState({});
  const [tryoutSecsLeft, setTryoutSecsLeft] = useState(15 * 60);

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

  // Smart Study Schedule
  const [schedules, setSchedules] = useState([]);
  const [schedHari, setSchedHari] = useState('Senin');
  const [schedKode, setSchedKode] = useState('A');
  const [schedDurasi, setSchedDurasi] = useState(45);
  const [schedCatatan, setSchedCatatan] = useState('');

  // AI Tutor Geografi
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

  // TIMER LENGKAP ALA ALFAR (Timer Biasa: Hitung Maju, Hitung Mundur, + Waktu Manual | Mode Pomodoro)
  const [timerCategory, setTimerCategory] = useState('biasa'); // 'biasa' | 'pomodoro'
  const [biasaSubMode, setBiasaSubMode] = useState('maju'); // 'maju' | 'mundur' | 'manual'
  const [countdownTargetMins, setCountdownTargetMins] = useState(45);
  const [manualHours, setManualHours] = useState('1');
  const [manualMins, setManualMins] = useState('0');

  const [pomoPhase, setPomoPhase] = useState('focus'); // 'focus' | 'shortBreak' | 'longBreak'
  const [pomoCycleCount, setPomoCycleCount] = useState(1);
  const [customFocusMins, setCustomFocusMins] = useState(25);
  const [customShortMins, setCustomShortMins] = useState(5);
  const [customLongMins, setCustomLongMins] = useState(15);
  const [autoStartNext, setAutoStartNext] = useState(false);
  const [showTimerSettings, setShowTimerSettings] = useState(false);

  const [selectedKode, setSelectedKode] = useState('A');
  const [isRunning, setIsRunning] = useState(false);
  const [accumulatedSecs, setAccumulatedSecs] = useState(0);
  const [displaySecs, setDisplaySecs] = useState(0);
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
    setTimeout(() => setToastMsg(''), 4200);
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
    if (timerCategory === 'biasa') {
      return Math.max(1, countdownTargetMins) * 60;
    }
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
        if (timerCategory === 'biasa' && biasaSubMode === 'maju') {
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
      if (timerCategory === 'biasa' && biasaSubMode === 'maju') {
        setDisplaySecs(accumulatedSecs);
      } else if (timerCategory === 'biasa' && biasaSubMode === 'mundur') {
        setDisplaySecs(Math.max(0, getTargetSeconds() - accumulatedSecs));
      } else if (timerCategory === 'pomodoro') {
        setDisplaySecs(Math.max(0, getTargetSeconds() - accumulatedSecs));
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, accumulatedSecs, timerCategory, biasaSubMode, countdownTargetMins, pomoPhase, pomoCycleCount, customFocusMins, customShortMins, customLongMins]);

  async function handlePhaseComplete(targetSecs) {
    setIsRunning(false);
    setAccumulatedSecs(0);
    playChime();

    if (timerCategory === 'biasa' && biasaSubMode === 'mundur') {
      await saveFocusSession(targetSecs);
      setDisplaySecs(countdownTargetMins * 60);
      showToast(`Hitung mundur ${countdownTargetMins} menit selesai & tersimpan!`);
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

  async function handleSaveManualTime(e) {
    e.preventDefault();
    const totalSecs = (Math.max(0, Number(manualHours) || 0) * 3600) + (Math.max(0, Number(manualMins) || 0) * 60);
    if (totalSecs < 60) {
      showToast('Minimal masukkan 1 menit belajar.');
      return;
    }
    const xp = await saveFocusSession(totalSecs, 'Input Waktu Manual');
    if (xp) {
      setManualHours('0');
      setManualMins('30');
      showToast(`Waktu manual tersimpan! +${xp} XP diperoleh!`);
    }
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
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_25m', judul: 'Selesaikan 1 siklus fokus (≥25 menit)', xp_reward: 100, selesai: false },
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

  // SMART STUDY SCHEDULE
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

  // AI TUTOR GEOGRAFI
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

  // FLASHCARD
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

  // KUIS & TRYOUT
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
    const perBab = {};
    tryoutQuestions.forEach((q, idx) => {
      if (!perBab[q.kode]) perBab[q.kode] = { benar: 0, total: 0 };
      perBab[q.kode].total++;
      if (tryoutAnswers[idx] === q.jawaban) {
        benarCount++;
        perBab[q.kode].benar++;
      }
    });
    const skor = Math.round((benarCount / tryoutQuestions.length) * 100);
    const newEntry = {
      id: Date.now(),
      label: `Tryout OSN #${tryoutHistory.length + 1}`,
      tanggal: formatTanggalPendek(),
      skor,
      benar: benarCount,
      total: tryoutQuestions.length,
      perBab,
    };
    const updatedHistory = [...tryoutHistory, newEntry];
    setTryoutHistory(updatedHistory);
    localStorage.setItem('lokapeta_tryout_history', JSON.stringify(updatedHistory));

    const xpBonus = benarCount * 20;
    if (xpBonus > 0) {
      await addXp(`Paket Tryout OSN (${benarCount}/${tryoutQuestions.length} benar)`, xpBonus);
      showToast(`Tryout Selesai! Skor ${skor}/100 • +${xpBonus} XP`);
    }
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

  async function saveFocusSession(totalSecs, customNote) {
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
      mode: `${timerCategory}-${biasaSubMode}`,
      durasi_detik: totalSecs,
      refleksi: customNote || refleksi || (timerCategory === 'pomodoro' ? `Pomodoro Siklus #${pomoCycleCount}` : `Sesi ${materiObj.nama}`)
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

    if (timerCategory === 'pomodoro' && pomoPhase !== 'focus') {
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

  function handleUploadCustomBg(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setCustomBgUrl(dataUrl);
      try { localStorage.setItem('lokapeta_bg_url', dataUrl); } catch {}
      showToast('Background kustom berhasil diterapkan!');
    };
    reader.readAsDataURL(file);
  }

  // KALKULASI DATA MARKAS & KARTU PROGRES ALA ALFAR
  const todayWIB = getTodayWIB();
  const todaySessions = sessions.filter(s => new Date(s.dibuat).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' }) === todayWIB);
  const todayTotalSecs = todaySessions.reduce((acc, s) => acc + s.durasi_detik, 0);
  const todayHours = Math.floor(todayTotalSecs / 3600);
  const todayMins = Math.floor((todayTotalSecs % 3600) / 60);
  const todaySecsRem = todayTotalSecs % 60;

  function getSectorBreakdown(sessionList) {
    const total = sessionList.reduce((a, b) => a + b.durasi_detik, 0);
    const map = {};
    sessionList.forEach(s => {
      if (!map[s.kode_materi]) map[s.kode_materi] = 0;
      map[s.kode_materi] += s.durasi_detik;
    });
    return Object.entries(map)
      .map(([kode, secs]) => {
        const mat = SILABUS_LENGKAP.find(m => m.kode === kode) || { nama: kode, color: '#10B981' };
        const h = Math.floor(secs / 3600);
        const m = Math.floor((secs % 3600) / 60);
        return {
          kode,
          nama: mat.nama,
          color: mat.color,
          secs,
          durasiLabel: `${h}:${String(m).padStart(2, '0')}`,
          pct: total > 0 ? Math.round((secs / total) * 100) : 0,
        };
      })
      .sort((a, b) => b.secs - a.secs);
  }

  const todayBreakdown = getSectorBreakdown(todaySessions);

  // Filter Keseluruhan (Seluruhnya / Bulan ini / Minggu ini)
  const filteredOverallSessions = sessions.filter(s => {
    if (overallRange === 'all') return true;
    const dStr = new Date(s.dibuat).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
    if (overallRange === 'month') return dStr.slice(0, 7) === todayWIB.slice(0, 7);
    if (overallRange === 'week') return dStr >= addDaysToWIB(-6);
    return true;
  });
  const overallTotalSecs = filteredOverallSessions.reduce((a, b) => a + b.durasi_detik, 0);
  const overallH = Math.floor(overallTotalSecs / 3600);
  const overallM = Math.floor((overallTotalSecs % 3600) / 60);
  const overallS = overallTotalSecs % 60;
  const overallBreakdown = getSectorBreakdown(filteredOverallSessions);

  // GENERATOR PNG POTRAIT 9:16 ALA ALFAR (1080 x 1920)
  function handleDownloadAlfarCard() {
    setDownloadingCard(true);
    localStorage.setItem('lokapeta_user_name', shareUserName);

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    const drawRoundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const renderContent = () => {
      // Lapisan tint glass
      ctx.fillStyle = shareCardDark
        ? 'rgba(15, 23, 42, 0.78)'
        : 'rgba(248, 245, 250, 0.76)';
      ctx.fillRect(0, 0, 1080, 1920);

      const textPrimary = shareCardDark ? '#F8FAFC' : '#1E1B3A';
      const textMuted = shareCardDark ? '#94A3B8' : '#64748B';
      const accentPink = shareCardDark ? '#FB7185' : '#E11D48';
      const glassCardBg = shareCardDark ? 'rgba(30, 41, 59, 0.68)' : 'rgba(255, 255, 255, 0.78)';
      const glassStroke = shareCardDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.95)';

      // Header Kiri: PROGRES BELAJAR HARI INI + Nama
      ctx.fillStyle = accentPink;
      ctx.font = '800 28px sans-serif';
      ctx.fillText('PROGRES BELAJAR HARI INI', 68, 125);

      ctx.fillStyle = textPrimary;
      ctx.font = '900 72px sans-serif';
      ctx.fillText((shareUserName || 'Penjelajah OSN').slice(0, 22), 68, 208);

      // Header Kanan: Tanggal + Streak Api TikTok
      ctx.textAlign = 'right';
      ctx.fillStyle = textMuted;
      ctx.font = '600 30px sans-serif';
      ctx.fillText(formatTanggalLengkap(), 1012, 125);

      const sTier = getStreakTier(activeStreak);
      ctx.fillStyle = sTier.c1;
      ctx.font = '900 44px sans-serif';
      ctx.fillText(`🔥 ${activeStreak} hari`, 1012, 195);
      ctx.textAlign = 'left';

      // Kartu 1: Total Waktu Belajar
      drawRoundRect(64, 275, 952, 295, 42);
      ctx.fillStyle = glassCardBg;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = glassStroke;
      ctx.stroke();

      ctx.fillStyle = textMuted;
      ctx.font = '600 30px sans-serif';
      ctx.fillText('Total waktu belajar', 108, 345);

      // Badge Target Tercapai
      if (todayTotalSecs >= 180 * 60) {
        drawRoundRect(650, 305, 326, 54, 27);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
        ctx.fill();
        ctx.fillStyle = '#059669';
        ctx.font = '700 24px sans-serif';
        ctx.fillText('Target 3 jam tercapai', 680, 340);
      }

      ctx.fillStyle = accentPink;
      ctx.font = '900 124px sans-serif';
      const hStr = String(todayHours);
      ctx.fillText(hStr, 108, 495);
      const hWidth = ctx.measureText(hStr).width;

      ctx.fillStyle = textPrimary;
      ctx.font = '600 42px sans-serif';
      ctx.fillText('jam', 108 + hWidth + 16, 495);
      const jamLabelW = ctx.measureText('jam').width;

      ctx.fillStyle = accentPink;
      ctx.font = '900 124px sans-serif';
      const mStr = String(todayMins);
      ctx.fillText(mStr, 108 + hWidth + jamLabelW + 44, 495);
      const mWidth = ctx.measureText(mStr).width;

      ctx.fillStyle = textPrimary;
      ctx.font = '600 42px sans-serif';
      ctx.fillText('menit', 108 + hWidth + jamLabelW + mWidth + 60, 495);

      // Kartu 2: Donut Chart Proporsi Sektor
      drawRoundRect(64, 605, 952, 430, 42);
      ctx.fillStyle = glassCardBg;
      ctx.fill();
      ctx.strokeStyle = glassStroke;
      ctx.stroke();

      const cx = 290;
      const cy = 820;
      const rad = 132;
      ctx.lineWidth = 44;

      if (todayBreakdown.length === 0) {
        ctx.strokeStyle = shareCardDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        let startAng = -Math.PI / 2;
        todayBreakdown.forEach(item => {
          const sliceAng = (item.secs / todayTotalSecs) * Math.PI * 2;
          ctx.strokeStyle = item.color;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, startAng, startAng + sliceAng);
          ctx.stroke();
          startAng += sliceAng;
        });
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = textPrimary;
      ctx.font = '900 56px sans-serif';
      ctx.fillText(String(todayBreakdown.length), cx, cy + 12);
      ctx.fillStyle = textMuted;
      ctx.font = '600 24px sans-serif';
      ctx.fillText('sektor', cx, cy + 46);
      ctx.textAlign = 'left';

      // Legenda Sektor di kanan Donut
      const shownBreakdown = todayBreakdown.slice(0, 5);
      if (shownBreakdown.length === 0) {
        ctx.fillStyle = textMuted;
        ctx.font = '600 28px sans-serif';
        ctx.fillText('Belum ada sesi tercatat hari ini', 500, 825);
      } else {
        shownBreakdown.forEach((item, i) => {
          const ly = 685 + i * 64;
          drawRoundRect(500, ly - 24, 18, 34, 8);
          ctx.fillStyle = item.color;
          ctx.fill();

          ctx.fillStyle = textPrimary;
          ctx.font = '800 30px sans-serif';
          ctx.fillText(`Bab ${item.kode}`, 536, ly + 4);

          ctx.fillStyle = textMuted;
          ctx.font = '600 28px monospace';
          ctx.fillText(`${item.durasiLabel} • ${item.pct}%`, 695, ly + 4);
        });
      }

      // Kartu 3: Target Hari Ini
      drawRoundRect(64, 1070, 952, 650, 42);
      ctx.fillStyle = glassCardBg;
      ctx.fill();
      ctx.strokeStyle = glassStroke;
      ctx.stroke();

      ctx.fillStyle = textPrimary;
      ctx.font = '800 36px sans-serif';
      ctx.fillText('Target hari ini', 108, 1142);

      ctx.textAlign = 'right';
      ctx.fillStyle = textMuted;
      ctx.font = '600 28px sans-serif';
      ctx.fillText(`${completedMissionsCount} dari ${missions.length} selesai`, 972, 1142);
      ctx.textAlign = 'left';

      // Progress Bar Pink
      drawRoundRect(108, 1172, 864, 16, 8);
      ctx.fillStyle = shareCardDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)';
      ctx.fill();

      const fillW = Math.max(24, (missionPct / 100) * 864);
      drawRoundRect(108, 1172, fillW, 16, 8);
      ctx.fillStyle = accentPink;
      ctx.fill();

      missions.forEach((m, idx) => {
        const my = 1265 + idx * 92;
        ctx.beginPath();
        ctx.arc(128, my - 10, 18, 0, Math.PI * 2);
        ctx.fillStyle = m.selesai ? accentPink : (shareCardDark ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)');
        ctx.fill();

        if (m.selesai) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '900 22px sans-serif';
          ctx.fillText('✓', 120, my - 2);
        }

        ctx.fillStyle = textPrimary;
        ctx.font = '600 30px sans-serif';
        ctx.fillText(m.judul.slice(0, 36), 166, my);

        // Pill XP di kanan
        drawRoundRect(830, my - 32, 142, 44, 14);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
        ctx.fill();
        ctx.fillStyle = '#0284C7';
        ctx.font = '800 22px monospace';
        ctx.fillText(`+${m.xp_reward} XP`, 854, my - 3);
      });

      // Pill Footer Bawah Ala Alfar
      drawRoundRect(275, 1775, 530, 74, 37);
      ctx.fillStyle = glassCardBg;
      ctx.fill();
      ctx.strokeStyle = glassStroke;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = accentPink;
      ctx.font = '800 30px sans-serif';
      ctx.fillText('LokaPeta • OSN Geografi 2027', 540, 1822);
      ctx.textAlign = 'left';

      const link = document.createElement('a');
      link.download = `LokaPeta-${(shareUserName || 'Progres').replace(/\s+/g, '-')}-${todayWIB}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      setDownloadingCard(false);
      showToast('Kartu Progres PNG (9:16) berhasil diunduh!');
    };

    if (shareCardTheme === 'photo' && customBgUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const scale = Math.max(1080 / img.width, 1920 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (1080 - w) / 2, (1920 - h) / 2, w, h);
        renderContent();
      };
      img.onerror = () => {
        const g = ctx.createLinearGradient(0, 0, 1080, 1920);
        g.addColorStop(0, '#F3E7F3');
        g.addColorStop(1, '#E2ECE9');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 1080, 1920);
        renderContent();
      };
      img.src = customBgUrl;
    } else {
      const g = ctx.createLinearGradient(0, 0, 1080, 1920);
      if (shareCardDark) {
        g.addColorStop(0, '#1E1B4B');
        g.addColorStop(1, '#0F172A');
      } else {
        g.addColorStop(0, '#FCE7F3');
        g.addColorStop(0.5, '#E0F2FE');
        g.addColorStop(1, '#DCFCE7');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1080, 1920);
      renderContent();
    }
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
  const streakInfo = getStreakTier(activeStreak);

  // KALENDER BULANAN ALA ALFAR
  function buildCalendarGrid(year, month) {
    const firstDay = new Date(year, month, 1);
    const startWeekday = (firstDay.getDay() + 6) % 7; // Senin = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const minsMap = {};
    dailySummaries.forEach(d => { minsMap[d.tanggal_wib] = d.menit_fokus; });

    const cells = [];
    for (let i = startWeekday - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, inMonth: false, mins: 0, dateStr: '' });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, inMonth: true, mins: minsMap[dateStr] || 0, dateStr });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: cells.length - (startWeekday + daysInMonth) + 1, inMonth: false, mins: 0, dateStr: '' });
    }
    return cells;
  }

  const calendarCells = buildCalendarGrid(calYear, calMonth);
  const monthPrefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
  const monthTotalMins = dailySummaries
    .filter(d => d.tanggal_wib.startsWith(monthPrefix))
    .reduce((a, b) => a + b.menit_fokus, 0);
  const calMonthLabel = new Date(calYear, calMonth, 1).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });

  function formatTime(secs) {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function getDaysLeft(dateStr) {
    const diff = new Date(dateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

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

  const nearestEvent = events[0];
  const nearestDaysLeft = nearestEvent ? Math.max(0, getDaysLeft(nearestEvent.tanggal_target)) : 0;
  const completedMissionsCount = missions.filter(m => m.selesai).length;
  const missionPct = missions.length > 0 ? Math.round((completedMissionsCount / missions.length) * 100) : 0;

  const activeTheme = (activeTab === 'ekspedisi' && timerCategory === 'pomodoro') ? pomoPhase : 'default';

  // STYLING TRUE iOS LIQUID GLASSMORPHISM
  const liquidCard = darkMode
    ? 'bg-slate-900/45 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] text-slate-100'
    : 'bg-white/50 backdrop-blur-2xl border border-white/85 shadow-[0_12px_36px_rgba(31,38,135,0.08)] text-slate-900';

  const liquidInner = darkMode
    ? 'bg-white/8 backdrop-blur-xl border border-white/12 hover:border-rose-400/40'
    : 'bg-white/60 backdrop-blur-xl border border-white/90 hover:border-rose-400/50 shadow-[0_2px_12px_rgba(15,23,42,0.03)]';

  const liquidInput = darkMode
    ? 'bg-slate-950/50 border border-white/15 text-slate-100 placeholder-slate-400 focus:border-rose-400 focus:outline-none backdrop-blur-xl'
    : 'bg-white/75 border border-white text-slate-900 placeholder-slate-400 focus:border-rose-500 focus:outline-none backdrop-blur-xl shadow-inner';

  // HALAMAN LOGIN
  if (!session) {
    return (
      <div className="min-h-screen text-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        <LiquidGlassBackdrop darkMode={false} activeTheme="default" customBgUrl={customBgUrl} bgBlur={2} />
        <div className="max-w-md w-full bg-white/55 backdrop-blur-2xl rounded-[32px] shadow-2xl border border-white/90 p-8 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3.5 bg-gradient-to-br from-rose-500 to-pink-600 text-white rounded-2xl shadow-lg border border-white/40">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900">LokaPeta</h1>
              <p className="text-xs text-rose-600 font-bold">{formatTanggalLengkap()}</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 mt-6">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-600 mb-1.5">Koordinat Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white text-slate-900 focus:outline-none focus:border-rose-500 shadow-inner" />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-slate-600 mb-1.5">Kata Sandi</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-white text-slate-900 focus:outline-none focus:border-rose-500 shadow-inner" />
            </div>
            {authMsg && <p className="text-sm text-rose-900 bg-rose-400/25 border border-rose-500/40 p-3 rounded-2xl">{authMsg}</p>}
            <button type="submit" disabled={authLoading}
              className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-bold rounded-2xl shadow-lg transition cursor-pointer">
              {authLoading ? 'Menghubungkan Satelit...' : isSignUp ? 'Daftarkan Penjelajah' : 'Masuk ke Markas'}
            </button>
          </form>

          <button onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-xs text-rose-600 font-bold hover:underline cursor-pointer">
            {isSignUp ? 'Sudah terdaftar? Masuk ke Markas' : 'Penjelajah baru? Buat akun ekspedisi'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-32 relative transition-colors duration-500 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
      <LiquidGlassBackdrop darkMode={darkMode} activeTheme={activeTheme} customBgUrl={customBgUrl} bgBlur={bgBlur} />

      {toastMsg && (
        <div className="fixed top-16 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-slate-900/85 backdrop-blur-2xl text-white border border-white/25 px-4 py-2.5 rounded-full shadow-2xl text-xs font-bold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-rose-400 shrink-0" /> {toastMsg}
          </div>
        </div>
      )}

      {/* TOMBOL MELAYANG MENTOR AI */}
      <button onClick={() => setShowAiModal(true)}
        title="Mentor AI OSN Geografi"
        className="fixed bottom-24 right-4 z-30 p-3.5 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-2xl border border-white/50 flex items-center gap-2 cursor-pointer hover:scale-105 transition">
        <Bot className="w-5 h-5" />
        <span className="text-xs font-extrabold hidden sm:inline pr-1">AI Tutor</span>
      </button>

      {/* MODAL CUSTOM BACKGROUND ALA ALFAR */}
      {showBgModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`max-w-md w-full rounded-[32px] p-6 space-y-4 ${liquidCard}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base flex items-center gap-2">
                <Palette className="w-5 h-5 text-rose-500" /> Kustomisasi Latar Liquid Glass
              </h3>
              <button onClick={() => setShowBgModal(false)} className="p-2 rounded-full bg-slate-500/15 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {BG_PRESETS.map(bg => (
                <button key={bg.id}
                  onClick={() => {
                    setCustomBgUrl(bg.url);
                    localStorage.setItem('lokapeta_bg_url', bg.url);
                  }}
                  className={`p-2.5 rounded-2xl text-left border transition cursor-pointer ${
                    customBgUrl === bg.url ? 'border-rose-500 bg-rose-500/15 font-bold' : liquidInner
                  }`}>
                  <div className="h-14 rounded-xl overflow-hidden mb-1.5 bg-gradient-to-br from-emerald-400/30 to-sky-400/30 flex items-center justify-center">
                    {bg.url ? <img src={bg.url} alt={bg.nama} className="w-full h-full object-cover" /> : <Compass className="w-6 h-6 opacity-60" />}
                  </div>
                  <p className="text-xs truncate">{bg.nama}</p>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Unggah Foto Galeri Sendiri</label>
              <label className={`w-full py-2.5 px-4 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${liquidInner}`}>
                <ImageIcon className="w-4 h-4 text-rose-500" /> Pilih Gambar dari Perangkat
                <input type="file" accept="image/*" onChange={handleUploadCustomBg} className="hidden" />
              </label>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span>Tingkat Blur Latar</span>
                <span>{bgBlur}px</span>
              </div>
              <input type="range" min="0" max="12" value={bgBlur}
                onChange={e => {
                  const v = Number(e.target.value);
                  setBgBlur(v);
                  localStorage.setItem('lokapeta_bg_blur', String(v));
                }}
                className="w-full accent-rose-500" />
            </div>
          </div>
        </div>
      )}

      {/* MODAL UNDUH PROGRES BELAJAR ALA ALFAR (LIVE PREVIEW + NAMA + TEMA + GELAP/TERANG) */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className={`max-w-md w-full max-h-[92vh] overflow-y-auto rounded-[32px] p-5 space-y-4 ${liquidCard}`}>
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base">Unduh progres belajar</h3>
              <button onClick={() => setShowShareModal(false)} className="p-2 rounded-full bg-slate-500/15 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Input Nama Penjelajah */}
            <input
              type="text"
              value={shareUserName}
              onChange={e => setShareUserName(e.target.value)}
              placeholder="Masukkan namamu..."
              className={`w-full px-4 py-2.5 rounded-2xl text-sm font-bold ${liquidInput}`}
            />

            {/* Pilihan Tema Kartu & Mode Gelap/Terang */}
            <div className="space-y-2">
              <p className="text-xs font-bold opacity-75">Tema kartu</p>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setShareCardTheme('photo')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                    shareCardTheme === 'photo' ? 'bg-rose-500 text-white shadow' : liquidInner
                  }`}>
                  Latar Geografi
                </button>
                <button onClick={() => setShareCardTheme('topo')}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                    shareCardTheme === 'topo' ? 'bg-rose-500 text-white shadow' : liquidInner
                  }`}>
                  Default
                </button>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShareCardDark(true)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                    shareCardDark ? 'bg-rose-500 text-white shadow' : liquidInner
                  }`}>
                  Gelap
                </button>
                <button onClick={() => setShareCardDark(false)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                    !shareCardDark ? 'bg-rose-500 text-white shadow' : liquidInner
                  }`}>
                  Terang
                </button>
              </div>
            </div>

            {/* LIVE PREVIEW KARTU POTRAIT ALA ALFAR */}
            <div className="relative rounded-3xl overflow-hidden border border-white/60 shadow-xl p-4 space-y-3"
              style={{
                backgroundImage: shareCardTheme === 'photo' && customBgUrl ? `url(${customBgUrl})` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}>
              <div className={`absolute inset-0 ${
                shareCardDark ? 'bg-slate-950/78 backdrop-blur-md' : 'bg-white/75 backdrop-blur-md'
              }`} />

              <div className={`relative z-10 space-y-3 ${shareCardDark ? 'text-white' : 'text-slate-900'}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-rose-500">PROGRES BELAJAR HARI INI</p>
                    <p className="text-xl font-black leading-tight mt-0.5">{shareUserName || 'Penjelajah OSN'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] opacity-70">{formatTanggalLengkap()}</p>
                    <div className="inline-flex items-center gap-1 mt-0.5">
                      <TikTokStreakMascot streak={activeStreak} size={18} />
                      <span className="text-xs font-black">{activeStreak} hari</span>
                    </div>
                  </div>
                </div>

                {/* Kotak Waktu Belajar */}
                <div className={`p-3.5 rounded-2xl border ${
                  shareCardDark ? 'bg-white/10 border-white/15' : 'bg-white/80 border-white'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] opacity-70">Total waktu belajar</span>
                    {todayTotalSecs >= 180 * 60 && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600">
                        Target 3 jam tercapai
                      </span>
                    )}
                  </div>
                  <p className="mt-1">
                    <span className="text-3xl font-black text-rose-500">{todayHours}</span>{' '}
                    <span className="text-xs font-semibold">jam</span>{' '}
                    <span className="text-3xl font-black text-rose-500">{todayMins}</span>{' '}
                    <span className="text-xs font-semibold">menit</span>
                  </p>
                </div>

                {/* Kotak Donut Chart */}
                <div className={`p-3.5 rounded-2xl border flex items-center gap-3 ${
                  shareCardDark ? 'bg-white/10 border-white/15' : 'bg-white/80 border-white'
                }`}>
                  <DonutChart items={todayBreakdown} totalSecs={todayTotalSecs} darkMode={shareCardDark} size={88} />
                  <div className="flex-1 space-y-1 text-[11px]">
                    {todayBreakdown.length === 0 ? (
                      <p className="opacity-60">Belum ada sesi hari ini</p>
                    ) : (
                      todayBreakdown.slice(0, 4).map(item => (
                        <div key={item.kode} className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 font-bold">
                            <span className="w-2 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
                            Bab {item.kode}
                          </span>
                          <span className="font-mono opacity-75">{item.durasiLabel} • {item.pct}%</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Kotak Target Hari Ini */}
                <div className={`p-3.5 rounded-2xl border space-y-2 ${
                  shareCardDark ? 'bg-white/10 border-white/15' : 'bg-white/80 border-white'
                }`}>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>Target hari ini</span>
                    <span className="text-[10px] opacity-70">{completedMissionsCount} dari {missions.length} selesai</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-500/15 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${missionPct}%` }} />
                  </div>
                  <div className="space-y-1 pt-1">
                    {missions.map(m => (
                      <div key={m.id} className="flex items-center justify-between text-[11px]">
                        <span className="flex items-center gap-1.5 truncate">
                          <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${m.selesai ? 'text-rose-500' : 'opacity-35'}`} />
                          <span className="truncate">{m.judul}</span>
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-600 font-mono text-[9px] font-bold shrink-0">
                          +{m.xp_reward} XP
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-center pt-1">
                  <span className={`inline-block px-4 py-1 rounded-full text-[11px] font-extrabold text-rose-500 border ${
                    shareCardDark ? 'bg-white/10 border-white/15' : 'bg-white/85 border-white'
                  }`}>
                    LokaPeta • OSN Geografi 2027
                  </span>
                </div>
              </div>
            </div>

            <button onClick={handleDownloadAlfarCard} disabled={downloadingCard}
              className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-extrabold text-sm rounded-2xl shadow-lg cursor-pointer transition">
              {downloadingCard ? 'Menyiapkan Gambar...' : 'Unduh PNG'}
            </button>
          </div>
        </div>
      )}

      {/* MODAL AI TUTOR GEOGRAFI */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className={`max-w-lg w-full h-[82vh] flex flex-col rounded-[32px] overflow-hidden ${liquidCard}`}>
            <div className="p-4 border-b border-white/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm">Mentor AI OSN Geografi</h3>
                  <p className="text-[10px] font-mono opacity-65">{aiProviderLabel}</p>
                </div>
              </div>
              <button onClick={() => setShowAiModal(false)}
                className="p-2 rounded-full bg-slate-500/15 hover:bg-slate-500/25 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] p-3.5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium text-xs sm:text-sm'
                      : liquidInner
                  }`}>
                    {msg.role === 'user' ? msg.content : <FormattedAiText text={msg.content} />}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className={`p-3 rounded-2xl text-xs font-mono opacity-75 ${liquidInner}`}>
                    Mentor sedang menganalisis peta & konsep...
                  </div>
                </div>
              )}
              <div ref={aiEndRef} />
            </div>

            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto border-t border-white/15">
              {[
                'Beri 1 soal HOTS Geografi + pembahasan',
                'Ringkas Teori Von Thünen & Weber',
                'Cara cepat hitung kemiringan lereng kontur',
              ].map(p => (
                <button key={p} onClick={() => handleSendAiMessage(p)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${liquidInner}`}>
                  {p}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSendAiMessage(); }}
              className="p-3 border-t border-white/15 flex gap-2">
              <input type="text" placeholder="Tanyakan materi atau soal OSN..."
                value={aiInput} onChange={e => setAiInput(e.target.value)}
                className={`flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-2xl ${liquidInput}`} />
              <button type="submit" disabled={aiLoading}
                className="px-4 py-2.5 bg-rose-500 hover:bg-rose-400 text-white rounded-2xl cursor-pointer transition">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 12 JENJANG PANGKAT & LOG XP */}
      {showRankModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`max-w-lg w-full max-h-[85vh] overflow-y-auto rounded-[32px] p-5 sm:p-6 space-y-5 ${liquidCard}`}>
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <div>
                <h3 className="font-extrabold text-base">12 Jenjang Pangkat & Log XP</h3>
                <p className="text-xs opacity-65">Total XP saat ini: {totalXP.toLocaleString('id-ID')} XP</p>
              </div>
              <button onClick={() => setShowRankModal(false)}
                className="p-2 rounded-full bg-slate-500/15 hover:bg-slate-500/25 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {PANGKAT_LIST.map(p => {
                const isCurrent = p.lvl === currentRank.lvl;
                const unlocked = totalXP >= p.min;
                return (
                  <div key={p.lvl} className={`p-2.5 rounded-2xl flex items-center justify-between text-xs ${
                    isCurrent ? 'bg-rose-500/20 border border-rose-500 font-bold' : unlocked ? liquidInner : `${liquidInner} opacity-50`
                  }`}>
                    <div>
                      <span className="font-mono mr-2">#{p.lvl}</span>
                      <span>{p.nama}</span>
                    </div>
                    <div className="text-right font-mono text-[11px]">
                      <span className="text-rose-500 font-bold mr-2">{p.elevasi}</span>
                      <span className="opacity-70">{p.min.toLocaleString('id-ID')} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-70 mb-2">Log Mutasi XP Terbaru ({xpEvents.length})</p>
              <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                {xpEvents.slice(0, 20).map(ev => (
                  <div key={ev.id} className={`p-2.5 rounded-xl flex items-center justify-between text-xs ${liquidInner}`}>
                    <span className="truncate pr-2">{ev.sumber}</span>
                    <span className="font-mono font-bold text-amber-500 shrink-0">+{ev.jumlah} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOP BAR LIQUID GLASS ALA ALFAR */}
      <header className="sticky top-0 z-20 px-4 pt-3 pb-2">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-black text-base sm:text-lg tracking-tight">{formatTanggalPendek()}</span>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 backdrop-blur-xl border ${
              darkMode ? 'bg-white/10 border-white/15' : 'bg-white/65 border-white'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Tersimpan {lastSyncedTime || ''}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button onClick={() => setShowBgModal(true)}
              title="Custom Background"
              className={`p-2 rounded-full backdrop-blur-xl border cursor-pointer transition ${
                darkMode ? 'bg-white/10 border-white/15 text-rose-300' : 'bg-white/70 border-white text-rose-600 shadow-sm'
              }`}>
              <Palette className="w-4 h-4" />
            </button>

            <button onClick={() => setDarkMode(!darkMode)}
              className={`px-3 py-1.5 rounded-full backdrop-blur-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                darkMode ? 'bg-white/10 border-white/15 text-amber-300' : 'bg-white/70 border-white text-slate-800 shadow-sm'
              }`}>
              {darkMode ? <><Sun className="w-3.5 h-3.5" /> Terang</> : <><Moon className="w-3.5 h-3.5" /> Mode</>}
            </button>

            <button onClick={() => supabase.auth.signOut()}
              title="Keluar"
              className={`p-2 rounded-full backdrop-blur-xl border cursor-pointer transition ${
                darkMode ? 'bg-white/10 border-white/15 text-rose-400' : 'bg-white/70 border-white text-rose-600 shadow-sm'
              }`}>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-2 space-y-4 relative z-10">
        {/* ==================== TAB 1: MARKAS (INSIGHTS ALA ALFAR) ==================== */}
        {activeTab === 'markas' && (
          <>
            {/* 3 KARTU ATAS: COUNTDOWN, MASKOT STREAK TIKTOK, TOTAL XP */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className={`p-3.5 rounded-[26px] ${liquidCard}`}>
                <p className="text-[11px] font-semibold opacity-70">Countdown</p>
                <p className="text-xl sm:text-2xl font-black text-rose-500 mt-1">{nearestDaysLeft} Hari</p>
                <p className="text-[10px] font-mono opacity-60 truncate mt-0.5">
                  {nearestEvent ? nearestEvent.nama_event.split(' ')[0] : 'OSN'}
                </p>
              </div>

              <div className={`p-3.5 rounded-[26px] ${liquidCard}`}>
                <p className="text-[11px] font-semibold opacity-70">Streak</p>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <TikTokStreakMascot streak={activeStreak} size={26} />
                  <span className="text-xl sm:text-2xl font-black">{activeStreak}</span>
                </div>
                <p className={`text-[10px] font-bold mt-0.5 ${streakInfo.textClass}`}>{streakInfo.tier}</p>
              </div>

              <div onClick={() => setShowRankModal(true)} className={`p-3.5 rounded-[26px] cursor-pointer ${liquidCard}`}>
                <p className="text-[11px] font-semibold opacity-70">Total XP</p>
                <p className="text-xl sm:text-2xl font-black text-sky-500 mt-1 flex items-center justify-center gap-0.5">
                  <Zap className="w-4 h-4 text-amber-400 fill-current shrink-0" />
                  {totalXP.toLocaleString('id-ID')}
                </p>
                <p className="text-[10px] font-mono opacity-60 mt-0.5">Log XP ↗</p>
              </div>
            </div>

            {/* BANNER PANGKAT ELEVASI ORANYE-EMERALD ALA ALFAR */}
            <div onClick={() => setShowRankModal(true)}
              className="p-4 sm:p-5 rounded-[28px] bg-gradient-to-r from-orange-500/90 via-amber-500/90 to-rose-500/90 backdrop-blur-2xl border border-white/50 text-white shadow-xl cursor-pointer transition hover:scale-[1.01]">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-90">
                <span>TINGKAT {currentRank.lvl}: {currentRank.nama}</span>
                <span>{currentRank.elevasi}</span>
              </div>
              <div className="flex items-baseline justify-between mt-1">
                <p className="text-lg sm:text-xl font-black">{currentRank.nama.split(' ')[0]} OSN</p>
                <p className="text-xs font-mono font-bold">
                  {totalXP.toLocaleString('id-ID')} / {nextRank ? nextRank.min.toLocaleString('id-ID') : 'MAX'} XP
                </p>
              </div>
              <div className="w-full h-2 bg-black/25 rounded-full overflow-hidden mt-3">
                <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${rankProgressPct}%` }} />
              </div>
            </div>

            {/* RIWAYAT TRYOUT ALA ALFAR */}
            <div className={`p-5 rounded-[28px] space-y-3 ${liquidCard}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider opacity-75">RIWAYAT TRYOUT</span>
                <button onClick={() => { setActiveTab('latih'); setLatihSubTab('tryout'); }}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${liquidInner}`}>
                  Mulai Tryout ↗
                </button>
              </div>

              {tryoutHistory.length === 0 ? (
                <div className="py-3">
                  <p className="text-2xl font-black opacity-40">-- <span className="text-sm font-semibold">/ 100</span></p>
                  <p className="text-xs opacity-65 mt-1">Belum ada riwayat simulasi tryout. Klik <strong>Mulai Tryout ↗</strong> untuk mencatat skor pertamamu!</p>
                </div>
              ) : (() => {
                const latest = tryoutHistory[tryoutHistory.length - 1];
                const prev = tryoutHistory.length > 1 ? tryoutHistory[tryoutHistory.length - 2] : null;
                const delta = prev ? latest.skor - prev.skor : 0;
                const recent = tryoutHistory.slice(-6);
                return (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-3xl font-black text-rose-500">
                          {latest.skor} <span className="text-sm font-semibold opacity-60">/ 100</span>
                        </p>
                        <p className="text-[11px] opacity-70">{latest.label} • {latest.tanggal} • benar {latest.benar}/{latest.total}</p>
                      </div>
                      {prev && (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          delta >= 0 ? 'bg-emerald-500/20 text-emerald-500' : 'bg-rose-500/20 text-rose-500'
                        }`}>
                          {delta >= 0 ? `↑ +${delta}` : `↓ ${delta}`}
                        </span>
                      )}
                    </div>

                    {/* Mini Line Chart SVG */}
                    <svg viewBox="0 0 320 75" className="w-full h-20 overflow-visible">
                      {recent.length > 1 && (
                        <polyline
                          fill="none"
                          stroke="#F43F5E"
                          strokeWidth="2.5"
                          points={recent.map((r, i) => {
                            const x = 20 + (i / (recent.length - 1)) * 280;
                            const y = 60 - (r.skor / 100) * 45;
                            return `${x},${y}`;
                          }).join(' ')}
                        />
                      )}
                      {recent.map((r, i) => {
                        const x = recent.length === 1 ? 160 : 20 + (i / (recent.length - 1)) * 280;
                        const y = 60 - (r.skor / 100) * 45;
                        return (
                          <g key={r.id}>
                            <circle cx={x} cy={y} r="4" fill="#F43F5E" />
                            <text x={x} y={y - 8} textAnchor="middle" fontSize="9" fontWeight="bold" fill="currentColor">{r.skor}</text>
                            <text x={x} y="73" textAnchor="middle" fontSize="8" opacity="0.65" fill="currentColor">{r.tanggal.slice(0, 6)}</text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                );
              })()}
            </div>

            {/* TARGET HARI INI */}
            <div className={`p-5 rounded-[28px] space-y-3 ${liquidCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base">Target hari ini</h3>
                <span className="text-xs font-semibold opacity-70">{completedMissionsCount} dari {missions.length} selesai</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-500/15 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-rose-500 to-pink-500 rounded-full transition-all duration-500" style={{ width: `${missionPct}%` }} />
              </div>

              <div className="space-y-2 pt-1">
                {missions.map(m => (
                  <div key={m.id} className="flex items-center justify-between text-xs sm:text-sm py-1">
                    <div className="flex items-center gap-2.5">
                      {m.selesai
                        ? <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
                        : <Circle className="w-4 h-4 opacity-35 shrink-0" />}
                      <span className={m.selesai ? 'line-through opacity-70 font-medium' : 'font-semibold'}>{m.judul}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-300 font-mono font-bold text-[10px] shrink-0">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* BANNER FLASHCARD */}
            <div onClick={() => setActiveTab('kartu')}
              className={`p-5 rounded-[28px] flex items-center justify-between cursor-pointer transition hover:scale-[1.01] ${liquidCard}`}>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-65">FLASHCARD</p>
                <p className="text-base font-extrabold mt-0.5">
                  {dueCards.length > 0 ? `${dueCards.length} kartu jatuh tempo hari ini` : 'Tidak ada kartu jatuh tempo hari ini'}
                </p>
                <p className="text-xs opacity-65 mt-0.5">Total dek: {flashcards.length} kartu (SM-2)</p>
              </div>
              <span className="text-xs font-extrabold text-rose-500 shrink-0">Buka →</span>
            </div>

            {/* KALENDER AKTIVITAS HARIAN BULANAN ALA ALFAR */}
            <div className={`p-5 rounded-[28px] space-y-3 ${liquidCard}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => {
                    if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
                    else setCalMonth(calMonth - 1);
                  }} className={`p-1.5 rounded-full cursor-pointer ${liquidInner}`}>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-extrabold text-sm capitalize">{calMonthLabel}</span>
                  <button onClick={() => {
                    if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
                    else setCalMonth(calMonth + 1);
                  }} className={`p-1.5 rounded-full cursor-pointer ${liquidInner}`}>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs font-bold opacity-70">Aktivitas Harian</span>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold opacity-60 pt-1">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(d => <span key={d}>{d}</span>)}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((cell, idx) => {
                  const isToday = cell.dateStr === todayWIB;
                  let bgCell = darkMode ? 'bg-white/5' : 'bg-white/45';
                  let textCell = '';
                  if (cell.inMonth && cell.mins > 0) {
                    if (cell.mins >= 240) { bgCell = 'bg-rose-700 text-white'; textCell = 'text-white'; }
                    else if (cell.mins >= 120) { bgCell = 'bg-rose-500 text-white'; textCell = 'text-white'; }
                    else if (cell.mins >= 60) { bgCell = 'bg-pink-400/75 text-white'; textCell = 'text-white'; }
                    else { bgCell = 'bg-pink-300/45'; }
                  }
                  const h = Math.floor(cell.mins / 60);
                  const m = cell.mins % 60;
                  return (
                    <div key={idx}
                      className={`h-11 rounded-xl flex flex-col items-center justify-center text-[10px] transition ${
                        !cell.inMonth ? 'opacity-25' : bgCell
                      } ${isToday ? 'ring-2 ring-slate-900 dark:ring-white font-black' : ''}`}>
                      <span className={`font-bold leading-none ${textCell}`}>{cell.day}</span>
                      {cell.inMonth && cell.mins > 0 && (
                        <span className={`text-[8.5px] font-mono mt-0.5 leading-none ${textCell || 'opacity-80'}`}>
                          {h}:{String(m).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2 text-[10px] font-mono">
                <div className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-white/60 dark:bg-white/10">0</span>
                  <span className="px-1.5 py-0.5 rounded bg-pink-300/50">20m+</span>
                  <span className="px-1.5 py-0.5 rounded bg-pink-400/80 text-white">1j+</span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white">2j+</span>
                  <span className="px-1.5 py-0.5 rounded bg-rose-700 text-white">4j+</span>
                </div>
                <span className="font-bold">
                  Total: {Math.floor(monthTotalMins / 60)}J {monthTotalMins % 60}M
                </span>
              </div>
            </div>

            {/* TOTAL WAKTU HARI INI + DONUT CHART */}
            <div className={`p-5 rounded-[28px] space-y-4 ${liquidCard}`}>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-65">TOTAL WAKTU HARI INI</p>
                <p className="text-2xl sm:text-3xl font-black mt-1">
                  {todayHours} jam {todayMins} menit {todaySecsRem} detik
                </p>
              </div>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-65 mb-3">PROPORSI WAKTU HARI INI:</p>
                <div className="flex items-center gap-4">
                  <DonutChart items={todayBreakdown} totalSecs={todayTotalSecs} darkMode={darkMode} size={126} />
                  <div className="flex-1 space-y-1.5 text-xs">
                    {todayBreakdown.length === 0 ? (
                      <p className="opacity-60">Belum ada sesi belajar tercatat hari ini.</p>
                    ) : (
                      todayBreakdown.map(item => (
                        <div key={item.kode} className="flex items-center justify-between">
                          <span className="flex items-center gap-2 font-bold">
                            <span className="w-2.5 h-3.5 rounded-sm" style={{ backgroundColor: item.color }} />
                            Bab {item.kode}
                          </span>
                          <span className="font-mono opacity-75">{item.durasiLabel} • {item.pct}%</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* TOTAL KESELURUHAN WAKTU BELAJAR + DONUT CHART */}
            <div className={`p-5 rounded-[28px] space-y-4 ${liquidCard}`}>
              <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-65">TOTAL KESELURUHAN WAKTU BELAJAR</p>

              <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-slate-900/5 dark:bg-white/5 border border-white/60 dark:border-white/10">
                {[
                  { id: 'all', label: 'Seluruhnya' },
                  { id: 'month', label: 'Bulan ini' },
                  { id: 'week', label: 'Minggu ini' },
                ].map(r => (
                  <button key={r.id} onClick={() => setOverallRange(r.id)}
                    className={`py-1.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                      overallRange === r.id ? 'bg-white dark:bg-white/15 shadow text-rose-600 dark:text-rose-300' : 'opacity-65'
                    }`}>
                    {r.label}
                  </button>
                ))}
              </div>

              <p className="text-2xl sm:text-3xl font-black">
                {overallH} jam {overallM} menit {overallS} detik
              </p>

              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider opacity-65 mb-3">PROPORSI WAKTU KESELURUHAN:</p>
                <div className="flex items-center gap-4">
                  <DonutChart items={overallBreakdown} totalSecs={overallTotalSecs} darkMode={darkMode} size={126} />
                  <div className="flex-1 space-y-1.5 text-xs max-h-44 overflow-y-auto pr-1">
                    {overallBreakdown.length === 0 ? (
                      <p className="opacity-60">Belum ada data pada rentang ini.</p>
                    ) : (
                      overallBreakdown.map(item => (
                        <div key={item.kode} className="flex items-center justify-between">
                          <span className="flex items-center gap-2 font-bold">
                            <span className="w-2.5 h-3.5 rounded-sm" style={{ backgroundColor: item.color }} />
                            Bab {item.kode}
                          </span>
                          <span className="font-mono opacity-75">{item.durasiLabel} • {item.pct}%</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* TOMBOL PINK BESAR UNDUH PROGRES BELAJAR ALA ALFAR */}
            <button onClick={() => setShowShareModal(true)}
              className="w-full py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-400 hover:to-pink-500 text-white font-extrabold text-sm sm:text-base shadow-[0_10px_30px_rgba(244,63,94,0.35)] border border-white/40 cursor-pointer transition active:scale-[0.99]">
              Unduh Progres Belajar
            </button>

            {/* JADWAL TAHAPAN OSN & JEDA STREAK */}
            <div className={`p-5 rounded-[28px] space-y-3 ${liquidCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-rose-500" /> Jadwal Tahapan OSN
                </h3>
                <button onClick={handleUseStrategicPause}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${liquidInner}`}>
                  <Shield className="w-3 h-3 text-amber-500" /> Jeda Streak
                </button>
              </div>

              <div className="space-y-2">
                {events.map(ev => {
                  const days = getDaysLeft(ev.tanggal_target);
                  const isEditing = editingEventId === ev.id;
                  if (isEditing) {
                    return (
                      <div key={ev.id} className={`p-3 rounded-2xl space-y-2 ${liquidInner}`}>
                        <input type="text" value={editName} onChange={e => setEditName(e.target.value)}
                          className={`w-full px-3 py-1.5 text-xs rounded-xl ${liquidInput}`} />
                        <div className="flex gap-2">
                          <input type="date" value={editDate} onChange={e => setEditDate(e.target.value)}
                            className={`flex-1 px-3 py-1.5 text-xs rounded-xl ${liquidInput}`} />
                          <button onClick={() => handleSaveEditEvent(ev.id)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500 text-white cursor-pointer">
                            Simpan
                          </button>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={ev.id} className={`p-3 rounded-2xl flex items-center justify-between ${liquidInner}`}>
                      <div>
                        <p className="font-bold text-xs sm:text-sm">{ev.nama_event}</p>
                        <p className="text-[10px] font-mono opacity-65">{ev.tanggal_target}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono font-bold text-xs">
                          {days > 0 ? `H-${days}` : days === 0 ? 'Hari H' : `H+${Math.abs(days)}`}
                        </span>
                        <button onClick={() => startEditingEvent(ev)} className="p-1 opacity-60 hover:opacity-100 cursor-pointer">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteEvent(ev.id)} className="p-1 opacity-60 hover:opacity-100 hover:text-rose-500 cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddEvent} className="pt-2 flex gap-2">
                <input type="text" placeholder="Tambah target baru..." value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3 py-2 text-xs rounded-xl ${liquidInput}`} />
                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3 py-2 text-xs rounded-xl ${liquidInput}`} />
                <button type="submit" className="px-3.5 py-2 bg-rose-500 text-white text-xs font-bold rounded-xl cursor-pointer">
                  +
                </button>
              </form>
            </div>
          </>
        )}

        {/* ==================== TAB 2: TIMER ALA ALFAR ==================== */}
        {activeTab === 'ekspedisi' && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="font-black text-lg">Sesi Belajar & Timer</h2>
              {timerCategory === 'pomodoro' && (
                <button onClick={() => setShowTimerSettings(!showTimerSettings)}
                  className={`p-2 rounded-full cursor-pointer ${liquidInner}`}>
                  <Sliders className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* BARIS 1: TIMER BIASA vs POMODORO */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-white/40 dark:bg-white/10 backdrop-blur-2xl border border-white/80 dark:border-white/15">
              <button onClick={() => { if (!isRunning) { setTimerCategory('biasa'); setAccumulatedSecs(0); } }}
                className={`py-2.5 rounded-full text-xs font-extrabold cursor-pointer transition ${
                  timerCategory === 'biasa' ? 'bg-white dark:bg-white/20 text-rose-600 dark:text-white shadow' : 'opacity-70'
                }`}>
                Timer Biasa
              </button>
              <button onClick={() => { if (!isRunning) { setTimerCategory('pomodoro'); switchPomoPhase('focus'); } }}
                className={`py-2.5 rounded-full text-xs font-extrabold cursor-pointer transition ${
                  timerCategory === 'pomodoro' ? 'bg-white dark:bg-white/20 text-rose-600 dark:text-white shadow' : 'opacity-70'
                }`}>
                Pomodoro
              </button>
            </div>

            {/* BARIS 2: HITUNG MAJU, HITUNG MUNDUR, + WAKTU MANUAL (ATAU FASE POMODORO) */}
            {timerCategory === 'biasa' ? (
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-full bg-white/40 dark:bg-white/10 backdrop-blur-2xl border border-white/80 dark:border-white/15">
                {[
                  { id: 'maju', label: 'Hitung Maju' },
                  { id: 'mundur', label: 'Hitung Mundur' },
                  { id: 'manual', label: '+ Waktu Manual' },
                ].map(sub => (
                  <button key={sub.id}
                    onClick={() => {
                      if (!isRunning) {
                        setBiasaSubMode(sub.id);
                        setAccumulatedSecs(0);
                        if (sub.id === 'mundur') setDisplaySecs(countdownTargetMins * 60);
                        else setDisplaySecs(0);
                      }
                    }}
                    className={`py-2 px-2 rounded-full text-[11px] sm:text-xs font-extrabold cursor-pointer transition ${
                      biasaSubMode === sub.id ? 'bg-white dark:bg-white/20 text-rose-600 dark:text-white shadow' : 'opacity-70'
                    }`}>
                    {sub.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 p-1.5 rounded-full bg-white/40 dark:bg-white/10 backdrop-blur-2xl border border-white/80 dark:border-white/15">
                {[
                  { id: 'focus', label: `Fokus (${customFocusMins}m)` },
                  { id: 'shortBreak', label: `Short (${customShortMins}m)` },
                  { id: 'longBreak', label: `Long (${customLongMins}m)` },
                ].map(ph => (
                  <button key={ph.id} onClick={() => switchPomoPhase(ph.id)}
                    className={`py-2 rounded-full text-xs font-extrabold cursor-pointer transition ${
                      pomoPhase === ph.id
                        ? ph.id === 'focus'
                          ? 'bg-rose-500 text-white shadow'
                          : ph.id === 'shortBreak'
                            ? 'bg-teal-500 text-white shadow'
                            : 'bg-sky-500 text-white shadow'
                        : 'opacity-70'
                    }`}>
                    {ph.label}
                  </button>
                ))}
              </div>
            )}

            {timerCategory === 'pomodoro' && showTimerSettings && (
              <div className={`rounded-[28px] p-4 space-y-3 ${liquidCard}`}>
                <p className="text-xs font-extrabold">Kustomisasi Durasi Siklus (Menit)</p>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Fokus</label>
                    <input type="number" min="1" max="120" value={customFocusMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomFocusMins(v); if (!isRunning && pomoPhase === 'focus') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${liquidInput}`} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Short Break</label>
                    <input type="number" min="1" max="60" value={customShortMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomShortMins(v); if (!isRunning && pomoPhase === 'shortBreak') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${liquidInput}`} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono opacity-70 mb-1">Long Break</label>
                    <input type="number" min="1" max="60" value={customLongMins}
                      onChange={e => { const v = Math.max(1, Number(e.target.value)); setCustomLongMins(v); if (!isRunning && pomoPhase === 'longBreak') setDisplaySecs(v * 60); }}
                      className={`w-full px-3 py-1.5 text-xs font-mono rounded-xl ${liquidInput}`} />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input type="checkbox" checked={autoStartNext} onChange={e => setAutoStartNext(e.target.checked)} />
                  Otomatis mulai fase berikutnya setelah bel berbunyi
                </label>
              </div>
            )}

            {/* KARTU JAM BESAR + PIL SEKTOR BAB A–M + TOMBOL MULAI BELAJAR */}
            <div className={`rounded-[32px] p-6 sm:p-7 text-center space-y-5 ${liquidCard}`}>
              {timerCategory === 'biasa' && biasaSubMode === 'manual' ? (
                <form onSubmit={handleSaveManualTime} className="space-y-4">
                  <p className="text-xs font-extrabold uppercase tracking-wider opacity-70">Catat Waktu Belajar Manual</p>
                  <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
                    <div>
                      <label className="block text-[11px] font-bold mb-1">Jam</label>
                      <input type="number" min="0" max="15" value={manualHours} onChange={e => setManualHours(e.target.value)}
                        className={`w-full px-3 py-2.5 text-center text-xl font-black font-mono rounded-2xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold mb-1">Menit</label>
                      <input type="number" min="0" max="59" value={manualMins} onChange={e => setManualMins(e.target.value)}
                        className={`w-full px-3 py-2.5 text-center text-xl font-black font-mono rounded-2xl ${liquidInput}`} />
                    </div>
                  </div>
                </form>
              ) : (
                <div>
                  {timerCategory === 'biasa' && biasaSubMode === 'mundur' && !isRunning && accumulatedSecs === 0 && (
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <span className="text-xs font-bold opacity-70">Target Menit:</span>
                      {[25, 45, 60, 90].map(m => (
                        <button key={m} onClick={() => { setCountdownTargetMins(m); setDisplaySecs(m * 60); }}
                          className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold cursor-pointer ${
                            countdownTargetMins === m ? 'bg-rose-500 text-white' : liquidInner
                          }`}>
                          {m}m
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="font-mono text-5xl sm:text-6xl font-black tracking-wider">
                    {formatTime(displaySecs)}
                  </div>
                  <p className="text-xs font-semibold opacity-70 mt-1">
                    {SILABUS_LENGKAP.find(m => m.kode === selectedKode)?.nama}
                  </p>
                </div>
              )}

              {/* PIL SEKTOR SUBTEST A–M ALA ALFAR */}
              <div className="flex flex-wrap justify-center gap-1.5">
                {SILABUS_LENGKAP.map(m => (
                  <button key={m.kode}
                    disabled={isRunning || accumulatedSecs > 0}
                    onClick={() => setSelectedKode(m.kode)}
                    title={m.nama}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                      selectedKode === m.kode
                        ? 'bg-rose-500 text-white shadow-md scale-105'
                        : `${liquidInner} opacity-80 hover:opacity-100`
                    }`}>
                    {m.kode}
                  </button>
                ))}
              </div>

              {/* TOMBOL AKSI UTAMA */}
              {timerCategory === 'biasa' && biasaSubMode === 'manual' ? (
                <button onClick={handleSaveManualTime}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-extrabold text-sm shadow-lg cursor-pointer transition">
                  + Simpan Waktu Manual ke Markas
                </button>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {!isRunning ? (
                    <button onClick={handleStartTimer}
                      className="w-full sm:w-auto flex-1 py-4 px-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-400 hover:to-pink-500 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition">
                      {timerCategory === 'pomodoro' && pomoPhase !== 'focus'
                        ? <><Coffee className="w-4 h-4" /> Mulai Istirahat</>
                        : <><Play className="w-4 h-4 fill-current" /> {accumulatedSecs > 0 ? 'Lanjut Belajar' : 'Mulai Belajar'}</>}
                    </button>
                  ) : (
                    <button onClick={handlePauseTimer}
                      className="w-full sm:w-auto flex-1 py-4 px-8 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition">
                      <Pause className="w-4 h-4 fill-current" /> Jeda
                    </button>
                  )}

                  {(isRunning || accumulatedSecs > 0) && (
                    <button onClick={handleManualStopAndSave}
                      className="py-4 px-6 rounded-full bg-slate-900 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow cursor-pointer transition">
                      <Square className="w-3.5 h-3.5 fill-current" /> Simpan Sesi
                    </button>
                  )}

                  {timerCategory === 'pomodoro' && (
                    <button onClick={() => handlePhaseComplete(getTargetSeconds())}
                      className={`p-4 rounded-full cursor-pointer ${liquidInner}`}>
                      <SkipForward className="w-4 h-4" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* TARGET TUGAS SESI & RIWAYAT */}
            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-sm">Target Tugas Sesi</h3>
                <span className="text-xs font-mono opacity-65">
                  {sessionTasks.filter(t => t.done).length}/{sessionTasks.length} selesai
                </span>
              </div>

              <div className="space-y-2 mb-3">
                {sessionTasks.map(t => (
                  <div key={t.id} onClick={() => setSessionTasks(sessionTasks.map(item => item.id === t.id ? { ...item, done: !item.done } : item))}
                    className={`p-3 rounded-2xl flex items-center justify-between cursor-pointer transition ${liquidInner} ${t.done ? 'opacity-60' : ''}`}>
                    <div className="flex items-center gap-2.5">
                      {t.done ? <CheckCircle2 className="w-4 h-4 text-rose-500" /> : <Circle className="w-4 h-4 opacity-45" />}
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
                  className="w-full py-2.5 rounded-2xl border-2 border-dashed border-slate-500/25 font-bold text-xs flex items-center justify-center gap-1.5 opacity-75 hover:opacity-100 cursor-pointer">
                  <Plus className="w-4 h-4" /> Tambah Target Tugas
                </button>
              ) : (
                <form onSubmit={handleAddTask} className="flex gap-2">
                  <input type="text" autoFocus placeholder="Ketik target tugas..."
                    value={newTaskText} onChange={e => setNewTaskText(e.target.value)}
                    className={`flex-1 px-3.5 py-2 text-xs rounded-xl ${liquidInput}`} />
                  <button type="submit" className="px-4 py-2 bg-rose-500 text-white text-xs font-bold rounded-xl cursor-pointer">
                    Simpan
                  </button>
                </form>
              )}

              <input type="text" placeholder="Catatan lapangan untuk riwayat sesi (opsional)..." value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full mt-3 px-3.5 py-2 text-xs rounded-xl ${liquidInput}`} />
            </div>

            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <h3 className="font-extrabold text-sm mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-rose-500" /> Riwayat Sesi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-xs opacity-65 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl flex items-center justify-between gap-2 ${liquidInner}`}>
                      <div>
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300 mr-2">
                          {s.kode_materi}
                        </span>
                        <span className="font-bold text-sm">{s.nama_materi}</span>
                        <p className="text-xs opacity-65 mt-1">{s.refleksi}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono font-bold text-sm text-rose-500">
                          {formatTime(s.durasi_detik)}
                        </span>
                        <button onClick={() => handleDeleteSession(s.id)}
                          className="p-1.5 rounded-lg opacity-50 hover:opacity-100 hover:text-rose-500 cursor-pointer">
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

        {/* ==================== TAB 3: SILABUS ==================== */}
        {activeTab === 'silabus' && (
          <div className="space-y-3">
            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <h2 className="font-extrabold text-base flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-rose-500" /> Atlas Silabus OSN Geografi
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
                <div key={mat.kode} className={`rounded-[28px] overflow-hidden ${liquidCard}`}>
                  <button onClick={() => setExpandedMateri(isOpen ? '' : mat.kode)}
                    className="w-full p-4 flex items-center justify-between text-left cursor-pointer">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono font-bold text-xs">
                          {mat.kode}
                        </span>
                        <span className="font-bold text-sm">{mat.nama}</span>
                      </div>
                      <p className="text-xs opacity-65 mt-1">{doneSub}/{totalSub} submateri dikuasai • Target: {mat.targetJam} jam</p>
                    </div>
                    <span className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${liquidInner}`}>
                      {Math.round((doneSub / totalSub) * 100)}%
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2.5 border-t border-white/15 pt-3">
                      <div className="flex flex-wrap gap-1.5 pb-1">
                        <button onClick={() => jumpToSectorTool(mat.kode, 'ekspedisi')}
                          className="px-3 py-1.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
                          <Clock className="w-3 h-3" /> Timer Bab {mat.kode}
                        </button>
                        <button onClick={() => jumpToSectorTool(mat.kode, 'kartu')}
                          className="px-3 py-1.5 rounded-full bg-sky-500/15 text-sky-600 dark:text-sky-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
                          <Layers className="w-3 h-3" /> Flashcard Bab {mat.kode}
                        </button>
                        <button onClick={() => jumpToSectorTool(mat.kode, 'latih')}
                          className="px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer">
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
                          <div key={sub} className={`p-3 rounded-2xl space-y-2 ${liquidInner}`}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold">{sub}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button onClick={() => openSubNoteEditor(mat.kode, sub)}
                                  className={`p-1.5 rounded-lg cursor-pointer transition ${
                                    hasNote ? 'bg-amber-500/20 text-amber-600' : 'opacity-55 hover:opacity-100'
                                  }`}>
                                  <FileText className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => handleCycleTopicStatus(mat.kode, sub)}
                                  className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition ${badgeColors[status]}`}>
                                  {status}
                                </button>
                              </div>
                            </div>

                            {hasNote && !isEditingNote && (
                              <div className="text-[11px] opacity-80 pt-1 border-t border-white/15 space-y-1">
                                {prog.catatan && <p>{prog.catatan}</p>}
                                {prog.tautan && (
                                  <a href={prog.tautan.startsWith('http') ? prog.tautan : `https://${prog.tautan}`}
                                    target="_blank" rel="noreferrer"
                                    className="inline-flex items-center gap-1 text-sky-600 font-semibold hover:underline">
                                    <Link2 className="w-3 h-3" /> Buka Referensi Modul
                                  </a>
                                )}
                              </div>
                            )}

                            {isEditingNote && (
                              <div className="pt-2 border-t border-white/15 space-y-2">
                                <textarea rows="2" placeholder="Catatan ringkas rumus / konsep subbab ini..."
                                  value={subCatatanInput} onChange={e => setSubCatatanInput(e.target.value)}
                                  className={`w-full px-3 py-2 text-xs rounded-xl ${liquidInput}`} />
                                <input type="text" placeholder="Tautan PDF / Google Drive / Web referensi..."
                                  value={subTautanInput} onChange={e => setSubTautanInput(e.target.value)}
                                  className={`w-full px-3 py-1.5 text-xs rounded-xl ${liquidInput}`} />
                                <div className="flex justify-end gap-1.5">
                                  <button onClick={() => setEditingSubKey(null)}
                                    className="px-3 py-1 rounded-lg text-xs bg-slate-500/15 cursor-pointer">
                                    Batal
                                  </button>
                                  <button onClick={() => handleSaveSubNote(mat.kode, sub)}
                                    className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-500 text-white cursor-pointer">
                                    Simpan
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

        {/* ==================== TAB 4: FLASHCARD SM-2 ==================== */}
        {activeTab === 'kartu' && (
          <div className="space-y-4">
            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-extrabold text-base flex items-center gap-2">
                    <Brain className="w-5 h-5 text-rose-500" /> Flashcard Geografi (SM-2)
                  </h2>
                  <p className="text-xs opacity-65 mt-0.5">Spaced Repetition • +10 XP setiap review jatuh tempo</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs font-extrabold">
                  <span className="px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-600">{newCardsCount}</span>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600">{learningCardsCount}</span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600">{matureCardsCount}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-slate-900/5 dark:bg-white/5 border border-white/60 dark:border-white/10">
                {[
                  { id: 'review', label: `Belajar (${dueCards.length})` },
                  { id: 'deck', label: `Dek (${flashcards.length})` },
                  { id: 'stats', label: 'Statistik' },
                ].map(st => (
                  <button key={st.id} onClick={() => { setFlashSubTab(st.id); setIsFlipped(false); }}
                    className={`py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                      flashSubTab === st.id ? 'bg-rose-500 text-white shadow' : 'opacity-70 hover:opacity-100'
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
                    className={`flex-1 px-3.5 py-2.5 rounded-2xl text-xs font-bold ${liquidInput}`}>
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
                        isCramMode ? 'bg-amber-400 text-slate-950 shadow' : liquidInner
                      }`}>
                      <Shuffle className="w-3.5 h-3.5" /> {isCramMode ? 'Mode Bebas Aktif' : 'Latihan Bebas'}
                    </button>
                  )}
                </div>

                {flashcards.length === 0 ? (
                  <div className={`rounded-[28px] p-8 text-center ${liquidCard}`}>
                    <Layers className="w-12 h-12 text-rose-500 mx-auto mb-3" />
                    <h3 className="font-extrabold text-base">Dek Flashcard Masih Kosong</h3>
                    <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
                      Muat 26 kartu konsep inti OSN Geografi (mencakup semua bab A–M) atau buat kartu catatanmu sendiri.
                    </p>
                    <button onClick={handleLoadStarterDeck} disabled={loadingStarter}
                      className="mt-5 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-xs rounded-full shadow-lg cursor-pointer transition">
                      {loadingStarter ? 'Memuat Dek...' : 'Muat 26 Kartu Starter OSN (A–M)'}
                    </button>
                  </div>
                ) : !activeCard ? (
                  <div className={`rounded-[28px] p-8 text-center ${liquidCard}`}>
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                    <h3 className="font-extrabold text-base">Semua Kartu Jatuh Tempo Selesai!</h3>
                    <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
                      Mantap! Klik tombol <strong>Latihan Bebas</strong> di kanan atas jika ingin mengulang semua kartu tanpa mengubah jadwal SM-2.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 pb-6">
                    <div onClick={() => setIsFlipped(!isFlipped)}
                      className={`rounded-[32px] p-6 sm:p-7 min-h-[210px] flex flex-col justify-between cursor-pointer transition-all ${liquidCard}`}>
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono font-bold text-xs">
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
                            <div className="border-t border-white/20 pt-3">
                              <p className="text-sm sm:text-base font-bold text-rose-600 dark:text-amber-300 leading-relaxed">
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

                    <div className={`rounded-[28px] p-3 ${liquidCard}`}>
                      {!isFlipped ? (
                        <button onClick={() => setIsFlipped(true)}
                          className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold text-sm rounded-full shadow-md cursor-pointer transition">
                          Tampilkan Jawaban
                        </button>
                      ) : isCramMode ? (
                        <button onClick={() => handleRateFlashcard(activeCard, 4)}
                          className="w-full py-3.5 bg-amber-400 text-slate-950 font-extrabold text-sm rounded-full shadow-md cursor-pointer transition">
                          Kartu Berikutnya (Latihan Bebas)
                        </button>
                      ) : (
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { q: 1, label: 'Lagi', sub: '1 hari', color: 'bg-rose-500/15 border-rose-500/35 text-rose-600 dark:text-rose-300' },
                            { q: 3, label: 'Sulit', sub: `${calculateSM2(activeCard, 3).interval_days} hari`, color: 'bg-amber-500/20 border-amber-500/40 text-amber-800 dark:text-amber-300' },
                            { q: 4, label: 'Baik', sub: `${calculateSM2(activeCard, 4).interval_days} hari`, color: 'bg-sky-500/20 border-sky-500/40 text-sky-800 dark:text-sky-300' },
                            { q: 5, label: 'Mudah', sub: `${calculateSM2(activeCard, 5).interval_days} hari`, color: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-800 dark:text-emerald-300' },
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
                <form onSubmit={handleCreateFlashcard} className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm">Buat Flashcard Baru</h3>
                    {flashcards.length === 0 && (
                      <button type="button" onClick={handleLoadStarterDeck}
                        className="text-xs font-bold text-rose-500 hover:underline cursor-pointer">
                        + Muat 26 Kartu Starter
                      </button>
                    )}
                  </div>

                  <select value={newCardKode} onChange={e => setNewCardKode(e.target.value)}
                    className={`w-full p-2.5 rounded-xl text-xs font-bold ${liquidInput}`}>
                    {SILABUS_LENGKAP.map(m => (
                      <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                        [{m.kode}] {m.nama}
                      </option>
                    ))}
                  </select>

                  <input type="text" required placeholder="Sisi Depan (Pertanyaan / Istilah Geografi)..."
                    value={newCardFront} onChange={e => setNewCardFront(e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl ${liquidInput}`} />

                  <textarea rows="3" required placeholder="Sisi Belakang (Jawaban / Penjelasan Konsep)..."
                    value={newCardBack} onChange={e => setNewCardBack(e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl ${liquidInput}`} />

                  <button type="submit"
                    className="w-full py-3 bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs rounded-full shadow cursor-pointer transition">
                    + Simpan ke Dek Flashcard
                  </button>
                </form>

                <div className={`rounded-[28px] p-5 space-y-2.5 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm mb-2">Semua Kartu di Dek ({flashcards.length})</h3>
                  {flashcards.map(c => {
                    const isEditing = editingCardId === c.id;
                    if (isEditing) {
                      return (
                        <div key={c.id} className={`p-3.5 rounded-2xl space-y-2 ${liquidInner}`}>
                          <select value={editCardKode} onChange={e => setEditCardKode(e.target.value)}
                            className={`w-full p-2 rounded-xl text-xs font-bold ${liquidInput}`}>
                            {SILABUS_LENGKAP.map(m => (
                              <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                                [{m.kode}] {m.nama}
                              </option>
                            ))}
                          </select>
                          <input type="text" value={editCardFront} onChange={e => setEditCardFront(e.target.value)}
                            className={`w-full px-3 py-2 text-xs rounded-xl ${liquidInput}`} />
                          <textarea rows="3" value={editCardBack} onChange={e => setEditCardBack(e.target.value)}
                            className={`w-full px-3 py-2 text-xs rounded-xl ${liquidInput}`} />
                          <div className="flex justify-end gap-2">
                            <button onClick={() => setEditingCardId(null)} className="px-3 py-1.5 rounded-xl text-xs bg-slate-500/15 cursor-pointer">
                              Batal
                            </button>
                            <button onClick={() => handleSaveEditCard(c.id)} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500 text-white cursor-pointer">
                              Simpan
                            </button>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={c.id} className={`p-3.5 rounded-2xl flex items-start justify-between gap-3 ${liquidInner}`}>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono font-bold text-[10px]">
                              {c.kode_materi}
                            </span>
                            <span className="text-[10px] font-mono opacity-60">
                              Jatuh tempo: {c.due_date}
                            </span>
                          </div>
                          <p className="font-bold text-xs sm:text-sm">{c.depan}</p>
                          <p className="text-xs opacity-70 mt-1">{c.belakang}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button onClick={() => startEditingCard(c)} className="p-1.5 rounded-lg opacity-55 hover:opacity-100 cursor-pointer">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleDeleteFlashcard(c.id)} className="p-1.5 rounded-lg opacity-55 hover:opacity-100 hover:text-rose-500 cursor-pointer">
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
              <div className={`rounded-[28px] p-5 ${liquidCard}`}>
                <h3 className="font-extrabold text-sm mb-3 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-rose-500" /> Retensi & Status Memori
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-4 rounded-2xl ${liquidInner}`}>
                    <p className="text-[11px] font-semibold opacity-65">TINGKAT RETENSI</p>
                    <p className="text-3xl font-black text-rose-500 mt-1">{retentionRate}%</p>
                    <p className="text-[10px] font-mono opacity-60 mt-1">{goodReviewsCount}/{flashReviews.length} review berhasil</p>
                  </div>
                  <div className={`p-4 rounded-2xl ${liquidInner}`}>
                    <p className="text-[11px] font-semibold opacity-65">TOTAL DEK KARTU</p>
                    <p className="text-3xl font-black text-sky-500 mt-1">{flashcards.length}</p>
                    <p className="text-[10px] font-mono opacity-60 mt-1">{matureCardsCount} matang • {learningCardsCount} proses</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 5: JADWAL MINGGUAN ==================== */}
        {activeTab === 'rencana' && (
          <div className="space-y-4">
            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-extrabold text-base flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-rose-500" /> Rencana Belajar Mingguan
                  </h2>
                  <p className="text-xs opacity-65 mt-0.5">Jadwalkan blok belajar A–M (+30 XP setiap target selesai)</p>
                </div>

                <button onClick={handleAutoGenerateSchedule}
                  className="px-3.5 py-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold text-xs rounded-full inline-flex items-center gap-1.5 shadow cursor-pointer transition">
                  <Sparkles className="w-3.5 h-3.5" /> Auto-Jadwal Bab Tertinggal
                </button>
              </div>
            </div>

            <form onSubmit={handleAddSchedule} className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
              <h3 className="font-extrabold text-sm">Tambah Slot Jadwal</h3>
              <div className="grid grid-cols-3 gap-2">
                <select value={schedHari} onChange={e => setSchedHari(e.target.value)}
                  className={`p-2.5 rounded-xl text-xs font-bold ${liquidInput}`}>
                  {HARI_LIST.map(h => <option key={h} value={h} className={darkMode ? 'bg-slate-900' : 'bg-white'}>{h}</option>)}
                </select>
                <select value={schedKode} onChange={e => setSchedKode(e.target.value)}
                  className={`p-2.5 rounded-xl text-xs font-bold ${liquidInput}`}>
                  {SILABUS_LENGKAP.map(m => (
                    <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                      Bab {m.kode}
                    </option>
                  ))}
                </select>
                <input type="number" min="10" max="240" value={schedDurasi} onChange={e => setSchedDurasi(e.target.value)}
                  placeholder="Menit" className={`px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
              </div>
              <div className="flex gap-2">
                <input type="text" placeholder="Fokus topik..."
                  value={schedCatatan} onChange={e => setSchedCatatan(e.target.value)}
                  className={`flex-1 px-3.5 py-2 text-xs rounded-xl ${liquidInput}`} />
                <button type="submit" className="px-4 py-2 bg-rose-500 text-white text-xs font-bold rounded-xl cursor-pointer">
                  + Tambah
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {HARI_LIST.map(hari => {
                const dayItems = schedules.filter(s => s.hari === hari);
                if (dayItems.length === 0) return null;
                return (
                  <div key={hari} className={`rounded-[28px] p-4 space-y-2 ${liquidCard}`}>
                    <p className="font-extrabold text-xs uppercase tracking-wider text-rose-500">{hari}</p>
                    {dayItems.map(item => {
                      const mat = SILABUS_LENGKAP.find(m => m.kode === item.kode_materi);
                      return (
                        <div key={item.id} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${liquidInner}`}>
                          <div onClick={() => handleToggleSchedule(item)} className="flex items-center gap-2.5 cursor-pointer">
                            {item.selesai
                              ? <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0" />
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
                              className="p-1.5 rounded-lg bg-rose-500/15 text-rose-500 cursor-pointer">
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
            </div>
          </div>
        )}

        {/* ==================== TAB 6: LATIH, TRYOUT & 7 KALKULATOR ==================== */}
        {activeTab === 'latih' && (
          <div className="space-y-4">
            <div className={`rounded-[28px] p-5 ${liquidCard}`}>
              <div className="mb-4">
                <h2 className="font-extrabold text-base flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-rose-500" /> Laboratorium Latih & Scores OSN
                </h2>
                <p className="text-xs opacity-65 mt-0.5">
                  Akurasi Total: <strong>{quizAccuracy}%</strong> ({quizCorrectCount}/{quizAttempts.length}) • {wrongSoalIds.size} soal perlu diulang
                </p>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-slate-900/5 dark:bg-white/5 border border-white/60 dark:border-white/10">
                <button onClick={() => setLatihSubTab('kuis')}
                  className={`py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'kuis' ? 'bg-rose-500 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <HelpCircle className="w-3.5 h-3.5" /> Bank Soal
                </button>
                <button onClick={() => setLatihSubTab('tryout')}
                  className={`py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'tryout' ? 'bg-rose-500 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <ClipboardCheck className="w-3.5 h-3.5" /> Tryout Ujian
                </button>
                <button onClick={() => setLatihSubTab('kalkulator')}
                  className={`py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                    latihSubTab === 'kalkulator' ? 'bg-rose-500 text-white shadow' : 'opacity-70 hover:opacity-100'
                  }`}>
                  <Calculator className="w-3.5 h-3.5" /> 7 Kalkulator
                </button>
              </div>
            </div>

            {latihSubTab === 'kuis' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <select value={quizFilterKode}
                    onChange={e => { setQuizFilterKode(e.target.value); setQuizIndex(0); setSelectedOption(null); }}
                    className={`flex-1 px-3.5 py-2.5 rounded-2xl text-xs font-bold ${liquidInput}`}>
                    <option value="ALL" className={darkMode ? 'bg-slate-900' : 'bg-white'}>Semua Sektor Materi OSN (A–M)</option>
                    {SILABUS_LENGKAP.map(m => (
                      <option key={m.kode} value={m.kode} className={darkMode ? 'bg-slate-900' : 'bg-white'}>
                        [{m.kode}] {m.nama}
                      </option>
                    ))}
                  </select>

                  <button onClick={() => { setOnlyWrongFilter(!onlyWrongFilter); setQuizIndex(0); setSelectedOption(null); }}
                    className={`px-3.5 py-2.5 rounded-2xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                      onlyWrongFilter ? 'bg-rose-600 text-white shadow' : liquidInner
                    }`}>
                    <AlertCircle className="w-3.5 h-3.5" /> Soal Salah ({wrongSoalIds.size})
                  </button>
                </div>

                {!currentQuestion ? (
                  <div className={`rounded-[28px] p-8 text-center ${liquidCard}`}>
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                    <p className="font-bold text-sm">Tidak Ada Soal pada Filter Ini</p>
                  </div>
                ) : (
                  <div className={`rounded-[28px] p-5 sm:p-6 space-y-4 ${liquidCard}`}>
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-300 font-mono font-bold text-xs">
                        Sektor {currentQuestion.kode} • Soal #{currentQuestion.id}
                      </span>
                      <span className="text-xs font-mono opacity-65">
                        {(quizIndex % filteredQuestions.length) + 1} / {filteredQuestions.length}
                      </span>
                    </div>

                    <p className="text-sm sm:text-base font-bold leading-relaxed">{currentQuestion.tanya}</p>

                    <div className="space-y-2.5">
                      {currentQuestion.opsi.map((teksOpsi, idx) => {
                        const huruf = ['A', 'B', 'C', 'D'][idx];
                        let styleClass = liquidInner;
                        if (selectedOption !== null) {
                          if (idx === currentQuestion.jawaban) {
                            styleClass = 'bg-emerald-500/25 border border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold';
                          } else if (idx === selectedOption) {
                            styleClass = 'bg-rose-500/25 border border-rose-500 text-rose-950 dark:text-rose-200';
                          } else {
                            styleClass = `${liquidInner} opacity-55`;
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
                            className="px-5 py-2.5 bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs rounded-full inline-flex items-center gap-1.5 cursor-pointer transition">
                            Soal Berikutnya <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => {
                            setShowAiModal(true);
                            handleSendAiMessage(`Tolong jelaskan lebih dalam konsep soal OSN Geografi ini: "${currentQuestion.tanya}"`);
                          }}
                            className={`px-4 py-2.5 text-xs font-bold rounded-full inline-flex items-center gap-1.5 cursor-pointer ${liquidInner}`}>
                            <Bot className="w-3.5 h-3.5 text-rose-500" /> Tanya Mentor AI
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {latihSubTab === 'tryout' && (
              <div className="space-y-4">
                {!tryoutActive && !tryoutFinished && (
                  <div className={`rounded-[28px] p-6 text-center space-y-3 ${liquidCard}`}>
                    <ClipboardCheck className="w-12 h-12 text-rose-500 mx-auto" />
                    <h3 className="font-extrabold text-base">Simulasi Paket Tryout OSN (15 Soal • 15 Menit)</h3>
                    <p className="text-xs opacity-70 max-w-md mx-auto">
                      Skor simulasi otomatis tercatat di grafik <strong>Riwayat Tryout</strong> di menu Markas (+20 XP per jawaban benar).
                    </p>
                    <button onClick={startTryout}
                      className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold text-xs rounded-full shadow-lg cursor-pointer transition">
                      Mulai Simulasi Tryout Sekarang
                    </button>
                  </div>
                )}

                {tryoutActive && (
                  <div className="space-y-4">
                    <div className={`sticky top-16 z-10 rounded-full px-5 py-3 flex items-center justify-between ${liquidCard}`}>
                      <span className="text-xs font-bold">
                        Terjawab: {Object.keys(tryoutAnswers).length} / {tryoutQuestions.length}
                      </span>
                      <span className="font-mono font-black text-base text-rose-500">
                        ⏱ {formatTime(tryoutSecsLeft)}
                      </span>
                      <button onClick={finishTryout}
                        className="px-4 py-1.5 bg-rose-500 text-white font-bold text-xs rounded-full cursor-pointer">
                        Kumpulkan
                      </button>
                    </div>

                    {tryoutQuestions.map((q, qIdx) => (
                      <div key={q.id} className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                        <p className="text-xs font-mono font-bold text-rose-500">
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
                                  chosen ? 'bg-rose-500 text-white font-bold' : liquidInner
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
                      <div className={`rounded-[28px] p-6 text-center space-y-3 ${liquidCard}`}>
                        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
                        <h3 className="font-extrabold text-lg">Hasil Simulasi Tryout OSN</h3>
                        <p className="text-4xl font-black text-rose-500">{skor} / 100</p>
                        <p className="text-xs opacity-75">
                          Benar {benar} dari {tryoutQuestions.length} soal • Bab perlu diperkuat:{' '}
                          <strong>{babSalah.length > 0 ? babSalah.join(', ') : 'Sempurna!'}</strong>
                        </p>
                        <button onClick={startTryout}
                          className="px-5 py-2.5 bg-rose-500 text-white font-bold text-xs rounded-full cursor-pointer">
                          Ulangi Paket Tryout Baru
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {latihSubTab === 'kalkulator' && (
              <div className="space-y-4">
                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">1. Kalkulator Skala & Jarak Peta</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penyebut Skala (1 : ...)</label>
                      <input type="number" value={calcSkala} onChange={e => setCalcSkala(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak pada Peta (cm)</label>
                      <input type="number" step="0.1" value={calcJarakPeta} onChange={e => setCalcJarakPeta(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${liquidInner}`}>
                    <span className="text-xs font-semibold">Jarak Sebenarnya di Lapangan:</span>
                    <span className="font-mono font-black text-base text-rose-500">{jarakSebenarnyaKm} km</span>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">2. Kalkulator Kontur (CI) & Kemiringan Lereng</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Skala Peta</label>
                      <input type="number" value={calcKonturSkala} onChange={e => setCalcKonturSkala(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Selisih Kontur</label>
                      <input type="number" value={calcBedaKontur} onChange={e => setCalcBedaKontur(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak Peta (cm)</label>
                      <input type="number" step="0.1" value={calcKonturJP} onChange={e => setCalcKonturJP(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl grid grid-cols-3 gap-2 text-center ${liquidInner}`}>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Contour Interval</p>
                      <p className="font-mono font-black text-sm text-rose-500">{contourIntervalM} m</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Lereng (%)</p>
                      <p className="font-mono font-black text-sm text-sky-500">{slopePct}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono opacity-65">Sudut (°)</p>
                      <p className="font-mono font-black text-sm text-amber-500">{slopeDeg}°</p>
                    </div>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">3. Kalkulator Klasifikasi Iklim Schmidt-Ferguson</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Kering (&lt;60mm)</label>
                      <input type="number" step="0.1" value={sfBulanKering} onChange={e => setSfBulanKering(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Basah (&gt;100mm)</label>
                      <input type="number" step="0.1" value={sfBulanBasah} onChange={e => setSfBulanBasah(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${liquidInner}`}>
                    <div>
                      <p className="font-extrabold text-sm text-rose-500">{sfResult.kode}</p>
                      <p className="text-xs opacity-75">{sfResult.ket}</p>
                    </div>
                    <span className="font-mono font-black text-sm px-3 py-1 rounded-xl bg-amber-500/15 text-amber-600">
                      Q = {sfRatioQ}%
                    </span>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">4. Kalkulator Agroklimat Oldeman</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Basah (&gt;200mm)</label>
                      <input type="number" max="12" min="0" value={oldemanBB} onChange={e => setOldemanBB(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Bulan Kering (&lt;100mm)</label>
                      <input type="number" max="12" min="0" value={oldemanBK} onChange={e => setOldemanBK(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl space-y-1 ${liquidInner}`}>
                    <p className="font-extrabold text-sm text-rose-500">{oldemanResult.zona}</p>
                    <p className="text-xs opacity-80">{oldemanResult.tanam}</p>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">5. Kalkulator Titik Henti Wilayah (Breaking Point)</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Jarak A–B (km)</label>
                      <input type="number" value={bpJarakAB} onChange={e => setBpJarakAB(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penduduk A</label>
                      <input type="number" value={bpPendudukA} onChange={e => setBpPendudukA(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Penduduk B</label>
                      <input type="number" value={bpPendudukB} onChange={e => setBpPendudukB(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${liquidInner}`}>
                    <span className="text-xs font-semibold">Titik Henti dari Kota Kecil:</span>
                    <span className="font-mono font-black text-base text-rose-500">{titikHentiKm} km</span>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">6. Kalkulator Lokasi Industri Alfred Weber</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Berat Bahan Baku (ton)</label>
                      <input type="number" step="0.1" value={weberBahanBaku} onChange={e => setWeberBahanBaku(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Berat Produk Jadi (ton)</label>
                      <input type="number" step="0.1" value={weberProdukJadi} onChange={e => setWeberProdukJadi(e.target.value)}
                        className={`w-full px-3 py-2 text-sm font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl space-y-1 ${liquidInner}`}>
                    <p className="font-extrabold text-sm text-rose-500">Indeks Material (IM) = {indeksMaterial}</p>
                    <p className="text-xs opacity-80">{orientasiWeber}</p>
                  </div>
                </div>

                <div className={`rounded-[28px] p-5 space-y-3 ${liquidCard}`}>
                  <h3 className="font-extrabold text-sm text-rose-500">7. Kalkulator Rasio Ketergantungan (Dependency Ratio)</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia 0–14</label>
                      <input type="number" value={demoMuda} onChange={e => setDemoMuda(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia 15–64</label>
                      <input type="number" value={demoProduktif} onChange={e => setDemoProduktif(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono uppercase opacity-70 mb-1">Usia ≥65</label>
                      <input type="number" value={demoTua} onChange={e => setDemoTua(e.target.value)}
                        className={`w-full px-3 py-2 text-xs font-mono rounded-xl ${liquidInput}`} />
                    </div>
                  </div>
                  <div className={`p-3.5 rounded-2xl flex items-center justify-between ${liquidInner}`}>
                    <span className="text-xs font-semibold">Rasio Ketergantungan (per 100 produktif):</span>
                    <span className="font-mono font-black text-base text-sky-500">{dependencyRatio}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FLOATING iOS LIQUID GLASS PILL NAVBAR ALA ALFAR */}
      <nav className="fixed bottom-3 inset-x-0 z-30 px-2 sm:px-4">
        <div className={`max-w-lg mx-auto flex justify-around items-center px-2 py-2 rounded-full backdrop-blur-2xl border shadow-[0_12px_40px_rgba(31,38,135,0.16)] ${
          darkMode
            ? 'bg-slate-900/65 border-white/20'
            : 'bg-white/60 border-white/95'
        }`}>
          {[
            { id: 'markas', label: 'Markas', icon: Compass },
            { id: 'ekspedisi', label: 'Timer', icon: Clock },
            { id: 'latih', label: 'Scores', icon: BarChart3 },
            { id: 'kartu', label: 'Flash', icon: Layers },
            { id: 'silabus', label: 'Silabus', icon: ListChecks },
            { id: 'rencana', label: 'Jadwal', icon: CalendarDays },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all cursor-pointer ${
                  active
                    ? darkMode
                      ? 'bg-white/15 text-rose-400 font-extrabold shadow-inner border border-white/25'
                      : 'bg-white/90 text-rose-600 font-extrabold shadow-md border border-white'
                    : 'opacity-65 hover:opacity-100'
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
