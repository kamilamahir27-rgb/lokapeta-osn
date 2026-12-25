import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, Layers,
  Shield, CheckCircle2, Circle, Sparkles,
  Pencil, X, SkipForward,
  Trophy, BarChart3,
  FileText, Bot, Send,
  Palette, ChevronLeft, ChevronRight, Image as ImageIcon, Target,
  Paperclip, MessageSquare, GraduationCap, Lightbulb, Download, Upload, Award, Share2,
  Flame, Zap, Medal, Star, BookOpen, CalendarDays, Flag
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
    kode: 'N', nama: 'Pengetahuan Umum Geografi', targetJam: 6, color: '#A855F7',
    submateri: ['Isu & berita geografi terkini', 'Fakta negara, ibu kota & batas wilayah', 'Rekor & bentang alam unik dunia']
  },
];

const MAPEL_SEKOLAH = [
  'Pendidikan Agama Islam dan Budi Pekerti',
  'Pendidikan Pancasila',
  'Bahasa Indonesia',
  'Matematika',
  'Fisika',
  'Kimia',
  'Biologi',
  'Sosiologi',
  'Ekonomi',
  'Sejarah',
  'Geografi',
  'Bahasa Inggris',
  'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)',
  'Informatika',
  'Seni, Budaya, dan Prakarya',
  'Bahasa Jawa',
  'Koding dan Kecerdasan Artifisial',
];

const HARI_LIST = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const BG_PRESETS = [
  { id: 'kontur', nama: 'Peta Kontur', url: '' },
  { id: 'bromo', nama: 'Puncak Bromo', url: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1400&q=80' },
  { id: 'kelimutu', nama: 'Danau Kelimutu', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80' },
  { id: 'jayawijaya', nama: 'Peg. Jayawijaya', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80' },
];

const STARTER_FLASHCARDS = [
  { kode_materi: 'A', depan: 'Apa perbedaan utama kondisi El Niño vs La Niña di wilayah Indonesia?', belakang: 'El Niño: Suhu muka laut Pasifik Timur menghangat, tekanan udara di Indonesia naik → kemarau panjang / kekeringan. La Niña: Pasifik Timur mendingin, uap air menumpuk di Indonesia → curah hujan tinggi / banjir.' },
  { kode_materi: 'A', depan: 'Sebutkan rumus & kriteria klasifikasi iklim Schmidt-Ferguson!', belakang: 'Q = (Rata-rata bulan kering ÷ Rata-rata bulan basah) × 100%. Bulan kering: CH < 60 mm; Bulan lembab: 60–100 mm; Bulan basah: CH > 100 mm.' },
  { kode_materi: 'B', depan: 'Tuliskan persamaan dasar Risiko Bencana (Disaster Risk)!', belakang: 'R = (H × V) ÷ C — Risiko berbanding lurus dengan Bahaya (Hazard) dan Kerentanan (Vulnerability), serta berbanding terbalik dengan Kapasitas (Capacity).' },
  { kode_materi: 'B', depan: 'Apa perbedaan mitigasi struktural dan non-struktural?', belakang: 'Struktural: pembangunan fisik (tanggul, seawall, bangunan tahan gempa). Non-struktural: kebijakan tata ruang, sistem peringatan dini (EWS), dan edukasi masyarakat.' },
  { kode_materi: 'C', depan: 'Apa yang dimaksud dengan Konsep Ekonomi Sirkular dalam pengelolaan SDA?', belakang: 'Siklus tertutup (closed-loop) di mana limbah satu proses industri diolah menjadi bahan baku atau energi industri lain sehingga ekstraksi SDA baru minimal.' },
  { kode_materi: 'C', depan: 'Mengapa air tanah di wilayah pesisir rentan mengalami intrusi air laut?', belakang: 'Penyedotan air tanah berlebih menurunkan muka air tanah tawar (piezometrik), sehingga tekanan hidrostatik air laut mendorong air asin masuk ke akuifer daratan.' },
  { kode_materi: 'D', depan: 'Apa perbedaan Daya Dukung Lingkungan dan Jejak Ekologis?', belakang: 'Daya Dukung (Carrying Capacity): batas maksimum populasi yang dapat ditopang lingkungan. Jejak Ekologis (Ecological Footprint): luas lahan produktif yang dibutuhkan untuk memenuhi konsumsi & menyerap limbah populasi.' },
  { kode_materi: 'D', depan: 'Sebutkan karakteristik utama Bioma Taiga (Hutan Boreal)!', belakang: 'Didominasi tumbuhan konifer / berdaun jarum (pinus, cemara), musim dingin panjang dan ekstrem, tanah podsol asam, tersebar di lintang tinggi belahan bumi utara.' },
  { kode_materi: 'E', depan: 'Sebutkan urutan 3 bentang alam karst dari ukuran terkecil ke terbesar!', belakang: 'Dolina (cekungan bulat kecil) → Uvala (gabungan beberapa dolina) → Polje (lembah karst sangat luas dengan dasar datar dan aliran sungai bawah tanah).' },
  { kode_materi: 'E', depan: 'Apa perbedaan stalaktit, stalagmit, dan pilar (tiang kapur)?', belakang: 'Stalaktit: endapan kalsit menggantung di atap gua. Stalagmit: endapan kalsit tumbuh dari lantai gua. Pilar / kolom: penyatuan stalaktit dan stalagmit.' },
  { kode_materi: 'F', depan: 'Urutkan cincin penggunaan lahan Teori Von Thünen dari pusat pasar ke luar!', belakang: '1) Pasar pusat, 2) Pertanian intensif & peternakan perah (cepat busuk), 3) Hutan produksi (kayu bakar/bangunan berat), 4) Pertanian biji-bijian/gandum, 5) Peternakan ekstensif (ranching).' },
  { kode_materi: 'F', depan: 'Apa dampak negatif Revolusi Hijau terhadap ekosistem pertanian?', belakang: 'Penurunan keanekaragaman hayati (monokultur), resistensi hama akibat pestisida berlebih, eutrofikasi perairan dari pupuk kimia, dan ketergantungan pada bibit pabrikan.' },
  { kode_materi: 'G', depan: 'Kapan suatu negara mengalami Bonus Demografi?', belakang: 'Ketika proporsi penduduk usia produktif (15–64 tahun) mencapai puncak (>65–70%) sehingga Rasio Ketergantungan (Dependency Ratio) berada di titik terendah (<50).' },
  { kode_materi: 'G', depan: 'Sebutkan 3 tipe Piramida Penduduk dan karakteristiknya!', belakang: '1) Ekspansif (muda): kelahiran tinggi, negara berkembang. 2) Stasioner (granat): kelahiran & kematian seimbang, negara maju. 3) Konstruktif (batu nisan): kelahiran sangat rendah, penduduk menua.' },
  { kode_materi: 'H', depan: 'Dalam Teori Alfred Weber, kapan industri berorientasi pada bahan baku?', belakang: 'Ketika Indeks Material (IM = Berat bahan baku lokal ÷ Berat produk jadi) bernilai > 1 (bahan baku menyusut drastis saat diolah, contoh: industri gula tebu atau semen).' },
  { kode_materi: 'H', depan: 'Apa perbedaan ekonomi aglomerasi lokalisasi dan urbanisasi?', belakang: 'Ekonomi lokalisasi: penghematan biaya karena berkumpulnya industri sejenis (misal klaster tekstil). Ekonomi urbanisasi: penghematan karena fasilitas perkotaan umum (pelabuhan, bank, universitas).' },
  { kode_materi: 'I', depan: 'Apa yang diukur oleh Koefisien Gini (Gini Ratio)?', belakang: 'Tingkat ketimpangan distribusi pendapatan / kekayaan dalam suatu wilayah (rentang 0 hingga 1; makin mendekati 1 berarti ketimpangan makin tinggi).' },
  { kode_materi: 'I', depan: 'Jelaskan konsep Backwash Effect dan Spread Effect menurut Gunnar Myrdal!', belakang: 'Backwash Effect: pusat pertumbuhan menyedot modal & tenaga kerja terampil dari pinggiran. Spread Effect: kemajuan pusat menetes dan memajukan wilayah sekitarnya.' },
  { kode_materi: 'J', depan: 'Sebutkan 3 teori klasik struktur ruang kota beserta pencetusnya!', belakang: '1) Teori Konsentris — Ernest W. Burgess. 2) Teori Sektoral — Homer Hoyt. 3) Teori Inti Ganda (Multiple Nuclei) — Chauncy Harris & Edward Ullman.' },
  { kode_materi: 'J', depan: 'Apa yang dimaksud dengan Urban Heat Island (Pulau Bahang Perkotaan)?', belakang: 'Fenomena suhu udara di pusat kota lebih hangat dibanding pedesaan sekitarnya akibat dominasi beton/aspal (albedo rendah), minim vegetasi, dan panas buangan kendaraan/AC.' },
  { kode_materi: 'K', depan: 'Urutkan 6 tahap Siklus Hidup Destinasi Wisata (TALC) menurut Richard Butler!', belakang: '1) Exploration, 2) Involvement, 3) Development, 4) Consolidation, 5) Stagnation, 6) Post-Stagnation (Decline atau Rejuvenation).' },
  { kode_materi: 'K', depan: 'Apa 3 pilar utama Ekowisata (Ecotourism)?', belakang: 'Berbasis alam dengan mengedepankan konservasi lingkungan, edukasi ekologi kepada wisatawan, serta pemberdayaan ekonomi dan budaya masyarakat lokal.' },
  { kode_materi: 'L', depan: 'Apa perbedaan Difusi Ekspansi dan Difusi Relokasi dalam geografi budaya?', belakang: 'Difusi Ekspansi: inovasi menyebar ke wilayah sekitar sementara di daerah asal tetap bertahan. Difusi Relokasi: penyebaran melalui perpindahan fisik pembawa budaya (migrasi).' },
  { kode_materi: 'L', depan: 'Apa perbedaan konsep Nation (Bangsa) dan State (Negara)?', belakang: 'Nation: kelompok budaya dengan identitas, sejarah, bahasa, dan keterikatan wilayah bersama. State: entitas politik berdaulat dengan batas wilayah tegas dan pemerintahan yang diakui.' },
  { kode_materi: 'M', depan: 'Bagaimana rumus mencari Contour Interval (CI) pada peta topografi standar Indonesia (RBI)?', belakang: 'CI = (1 ÷ 2000) × Penyebut Skala Peta (dalam satuan meter). Contoh: peta skala 1:50.000 memiliki CI = 25 meter.' },
  { kode_materi: 'M', depan: 'Bagaimana cara membedakan lembah sungai dan punggungan bukit pada garis kontur?', belakang: 'Garis kontur berbentuk huruf V: jika ujung lancip V mengarah ke elevasi lebih TINGGI (hulu), itu LEMBAH / SUNGAI. Jika ujung V mengarah ke elevasi lebih RENDAH, itu PUNGGUNGAN.' },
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
    id: 'C1', kode: 'C',
    tanya: 'Indonesia memiliki cadangan nikel laterit terbesar di dunia yang terbentuk dari pelapukan kimia intensif di daerah tropis basah pada batuan induk jenis...',
    opsi: ['Batu gamping (karst) berumur Tersier', 'Batuan beku ultrabasa seperti peridotit dan dunit', 'Batuan sedimen klastik batu pasir kuarsa', 'Batuan metamorf marmer dan kuarsit'],
    jawaban: 1,
    bahas: 'Endapan nikel laterit di Sulawesi dan Maluku Utara berasal dari pelapukan batuan beku ultrabasa (kaya olivin/piroksen) pada iklim tropis dengan curah hujan tinggi.'
  },
  {
    id: 'D1', kode: 'D',
    tanya: 'Fenomena eutrofikasi pada danau seperti Danau Rawa Pening atau Danau Maninjau ditandai oleh ledakan populasi eceng gondok dan alga yang dipicu oleh...',
    opsi: ['Penurunan suhu air permukaan secara drastis akibat angin gunung', 'Akumulasi nutrien fosfat dan nitrat dari limbah pertanian serta pakan keramba jaring apung', 'Meningkatnya salinitas air danau akibat intrusi air laut', 'Berkurangnya intensitas penyinaran matahari sepanjang tahun'],
    jawaban: 1,
    bahas: 'Eutrofikasi adalah pengayaan unsur hara (N dan P) berlebih di perairan tawar dari limpasan pupuk dan sisa pakan ikan, menyebabkan blooming alga dan deplesi oksigen terlarut.'
  },
  {
    id: 'E1', kode: 'E',
    tanya: 'Pada kelokan sungai (meander), proses erosi lateral paling intensif dan pembentukan tebing curam (cut bank) terjadi pada bagian...',
    opsi: ['Sisi dalam kelokan karena kecepatan arus paling lambat', 'Sisi luar kelokan karena kecepatan arus dan gaya sentrifugal paling besar', 'Bagian tengah dasar alur sungai yang lurus', 'Area dataran banjir di belakang tanggul alam (natural levee)'],
    jawaban: 1,
    bahas: 'Di sisi luar kelokan meander arus mengalir paling cepat sehingga mengikis tebing (cut bank), sedangkan di sisi dalam arus melambat dan mengendapkan sedimen (point bar).'
  },
  {
    id: 'F1', kode: 'F',
    tanya: 'Menurut model lokasi pertanian Johann Heinrich von Thünen, komoditas kayu bakar dan kayu bangunan ditempatkan pada cincin kedua (lebih dekat ke pusat kota dibanding gandum) karena...',
    opsi: ['Pohon hanya dapat tumbuh subur di tanah dekat pusat kota', 'Volume kayu sangat berat dan ongkos angkutnya mahal per satuan jarak', 'Kayu lebih cepat membusuk dibandingkan susu segar dan sayuran', 'Harga jual kayu lebih tinggi daripada produk peternakan intensif'],
    jawaban: 1,
    bahas: 'Pada masa Von Thünen (abad ke-19), transportasi masih menggunakan kereta kuda sehingga kayu yang berat dan memakan ruang memiliki biaya transportasi sangat tinggi.'
  },
  {
    id: 'G1', kode: 'G',
    tanya: 'Suatu wilayah memiliki jumlah penduduk usia 0–14 tahun sebanyak 250.000 jiwa, usia 15–64 tahun sebanyak 650.000 jiwa, dan usia ≥65 tahun sebanyak 100.000 jiwa. Berapakah Rasio Ketergantungan (Dependency Ratio) wilayah tersebut?',
    opsi: ['38,5', '53,8', '65,0', '185,7'],
    jawaban: 1,
    bahas: 'DR = [(Penduduk 0–14 + Penduduk ≥65) ÷ Penduduk 15–64] × 100 = [(250.000 + 100.000) ÷ 650.000] × 100 = 53,85.'
  },
  {
    id: 'H1', kode: 'H',
    tanya: 'Sebuah pabrik pengolahan tebu membutuhkan 8 ton tebu segar untuk menghasilkan 1 ton gula pasir. Berdasarkan Teori Lokasi Industri Alfred Weber, pabrik tersebut sebaiknya didirikan di dekat...',
    opsi: ['Pasar konsumen utama karena Indeks Material < 1', 'Perkebunan tebu (sumber bahan baku) karena Indeks Material = 8 (> 1)', 'Titik tengah geometris antara kebun dan pelabuhan', 'Pusat kota besar untuk menekan upah tenaga kerja'],
    jawaban: 1,
    bahas: 'Indeks Material (IM) = Berat bahan baku terlokalisasi ÷ Berat produk jadi = 8 ÷ 1 = 8. Karena IM > 1 (weight-losing industry), lokasi optimal mendekati sumber bahan baku.'
  },
  {
    id: 'I1', kode: 'I',
    tanya: 'Dalam diagram Kurva Lorenz, semakin jauh garis kurva melengkung menjauhi garis diagonal pemerataan sempurna (garis 45°), maka...',
    opsi: ['Koefisien Gini mendekati 0 dan distribusi pendapatan makin merata', 'Koefisien Gini mendekati 1 dan ketimpangan pendapatan makin tinggi', 'Pertumbuhan ekonomi wilayah mengalami resesi', 'Pendapatan per kapita penduduk meningkat merata'],
    jawaban: 1,
    bahas: 'Kurva Lorenz memetakan persentase kumulatif penduduk terhadap pendapatan. Makin besar luas area antara garis diagonal dan kurva Lorenz, makin tinggi Koefisien Gini (ketimpangan besar).'
  },
  {
    id: 'J1', kode: 'J',
    tanya: 'Model struktur ruang kota Homer Hoyt (Teori Sektoral) menyatakan bahwa perkembangan zona permukiman kelas atas cenderung memanjang mengikuti...',
    opsi: ['Lingkaran konsentris mengelilingi CBD di segala arah', 'Jalur transportasi utama, koridor sungai/pantai indah, atau dataran tinggi yang bebas polusi', 'Zona industri berat di pinggir pelabuhan', 'Area kumuh (slum) di sekitar stasiun kereta'],
    jawaban: 1,
    bahas: 'Homer Hoyt mengamati bahwa kota berkembang dalam bentuk sektor-sektor (irisan kue) yang mengikuti jalur transportasi utama atau koridor lingkungan yang nyaman bagi kelas atas.'
  },
  {
    id: 'K1', kode: 'K',
    tanya: 'Pada tahap "Stagnation" dalam model Siklus Hidup Destinasi Wisata (TALC) Richard Butler, kondisi yang dialami destinasi wisata adalah...',
    opsi: ['Wisatawan baru mulai datang dalam jumlah sangat kecil tanpa fasilitas khusus', 'Jumlah kunjungan mencapai puncak kapasitas dukung, fasilitas mulai jenuh, dan daya tarik alami menurun', 'Masyarakat lokal baru mulai membangun penginapan sederhana', 'Destinasi ditutup total untuk pemulihan ekosistem'],
    jawaban: 1,
    bahas: 'Pada fase Stagnation, angka kunjungan telah mencapai batas maksimum daya dukung lingkungan/sosial sehingga destinasi rentan mengalami penurunan (decline) jika tidak diremajakan (rejuvenation).'
  },
  {
    id: 'L1', kode: 'L',
    tanya: 'Penyebaran tren budaya atau inovasi dari kota metropolitan besar (seperti Jakarta) ke kota provinsi, lalu ke kota kabupaten tanpa harus melewati desa-desa di antaranya merupakan contoh...',
    opsi: ['Difusi Relokasi', 'Difusi Hierarkis (Hierarchical Diffusion)', 'Difusi Menular (Contagious Diffusion)', 'Akulturasi paksa'],
    jawaban: 1,
    bahas: 'Difusi hierarkis menyebar melompat mengikuti tingkatan hierarki pusat kekuasaan, ukuran kota, atau status sosial.'
  },
  {
    id: 'M1', kode: 'M',
    tanya: 'Pada peta topografi Rupa Bumi Indonesia (RBI) berskala 1 : 25.000, jarak titik P dan Q di peta adalah 4 cm. Titik P berada pada garis kontur ke-2 di atas pantai (0 mdpl), sedangkan Q berada pada garis kontur ke-6. Berapakah kemiringan lereng PQ dalam persen?',
    opsi: ['2,5%', '5,0%', '10,0%', '12,5%'],
    jawaban: 1,
    bahas: 'CI = (1 ÷ 2000) × 25.000 = 12,5 m. Beda tinggi (Δh) = (6 - 2) × 12,5 m = 50 m. Jarak datar (d) = 4 cm × 25.000 = 100.000 cm = 1.000 m. Kemiringan lereng = (50 ÷ 1.000) × 100% = 5,0%.'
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

const EXPEDITION_ZONES = [
  {
    id: 1,
    region: 'Nusantara',
    name: 'Gumuk Pasir Parangtritis',
    location: 'DIY • 120 mdpl',
    minXp: 0,
    x: 28,
    y: 74,
    topic: 'Geomorfologi Eolin & Pesisir',
    summary: 'Satu-satunya gumuk pasir tipe barchan di Asia Tenggara yang terbentuk dari suplai material vulkanik Merapi, arus sejajar pantai (longshore drift), dan angin muson tenggara.',
    keyConcept: 'Rumus transportasi sedimen pantai & arah angin dominan membentuk tanduk barchan menghadap searah angin.'
  },
  {
    id: 2,
    region: 'Nusantara',
    name: 'Karst Pegunungan Sewu',
    location: 'Gunungkidul • 450 mdpl',
    minXp: 501,
    x: 33,
    y: 76,
    topic: 'Topografi Karst & Hidrologi',
    summary: 'Kawasan bentang alam batu gamping berumur Miosen dengan ribuan bukit kerucut (conical hills), dolina, uvala, dan sistem sungai bawah tanah.',
    keyConcept: 'Pelapukan karbonasi: CaCO₃ + H₂O + CO₂ ⇌ Ca²⁺ + 2HCO₃⁻.'
  },
  {
    id: 3,
    region: 'Nusantara',
    name: 'Selat Makassar & Arlindo',
    location: 'Sulawesi • 890 mdpl',
    minXp: 1501,
    x: 52,
    y: 52,
    topic: 'Oseanografi & Sirkulasi Termohalin',
    summary: 'Jalur utama Arus Lintas Indonesia (Arlindo) yang mengalirkan massa air hangat bersalinitas rendah dari Samudra Pasifik menuju Samudra Hindia.',
    keyConcept: 'Dipicu perbedaan tinggi muka laut (pressure gradient) antara Pasifik Barat dan Hindia Timur.'
  },
  {
    id: 4,
    region: 'Nusantara',
    name: 'Megapolitan Jabodetabek',
    location: 'Jawa Barat • 1.350 mdpl',
    minXp: 3001,
    x: 22,
    y: 68,
    topic: 'Geografi Kota & Tata Ruang',
    summary: 'Contoh konurbasi dan urban sprawl di Indonesia yang memicu fenomena Urban Heat Island (UHI) serta penurunan muka tanah (land subsidence).',
    keyConcept: 'Teori Tempat Sentral (Christaller) & model sektor Hoyt pada struktur ruang kota.'
  },
  {
    id: 5,
    region: 'Nusantara',
    name: 'Kaldera Tengger – Bromo',
    location: 'Jawa Timur • 1.920 mdpl',
    minXp: 5001,
    x: 38,
    y: 73,
    topic: 'Vulkanisme Strato & Kaldera',
    summary: 'Kompleks kaldera raksasa berdiameter ±10 km dengan lautan pasir dan kerucut cinder cone Gunung Bromo serta stratovolcano aktif Semeru.',
    keyConcept: 'Erupsi eksplosif & runtuhnya puncak gunung api purba membentuk depresi kaldera.'
  },
  {
    id: 6,
    region: 'Nusantara',
    name: 'Kaldera Toba & Sesar Semangko',
    location: 'Sumatra Utara • 2.480 mdpl',
    minXp: 8001,
    x: 12,
    y: 44,
    topic: 'Tektonik Subduksi & Supervolcano',
    summary: 'Danau vulkano-tektonik terbesar di dunia yang terbentuk akibat letusan supervolcano 74.000 tahun lalu di atas zona Sesar Besar Sumatra.',
    keyConcept: 'Subduksi miring (oblique) Lempeng Indo-Australia menghasilkan sesar geser menganan (dekstral).'
  },
  {
    id: 7,
    region: 'Nusantara',
    name: 'Segitiga Terumbu Raja Ampat',
    location: 'Papua Barat • 3.100 mdpl',
    minXp: 12001,
    x: 74,
    y: 56,
    topic: 'Biogeografi & Ekosistem Laut',
    summary: 'Pusat keanekaragaman hayati laut tertinggi di dunia yang berada di zona transisi biogeografi Australis dan Paparan Sahul.',
    keyConcept: 'Garis Wallace, Weber, dan Lydekker membagi persebaran fauna endemik Nusantara.'
  },
  {
    id: 8,
    region: 'Nusantara',
    name: 'Gletser Puncak Jaya',
    location: 'Papua Tengah • 3.676 mdpl',
    minXp: 17001,
    x: 82,
    y: 62,
    topic: 'Glasiasi Tropis & Perubahan Iklim',
    summary: 'Satu-satunya tutupan salju abadi dan gletser tropis di Indonesia (Carstensz Pyramid) yang mengalami penyusutan drastis akibat pemanasan global.',
    keyConcept: 'Lapse rate temperatur atmosfer rata-rata turun 0,6°C setiap kenaikan ketinggian 100 meter.'
  },
  {
    id: 9,
    region: 'Global (IGeO)',
    name: 'Gurun Atacama',
    location: 'Amerika Selatan • 4.200 mdpl',
    minXp: 23001,
    x: 24,
    y: 26,
    topic: 'Klimatologi & Efek Bayangan Hujan',
    summary: 'Gurun non-kutub terkering di Bumi akibat kombinasi efek bayangan hujan Pegunungan Andes dan arus dingin Humboldt di Samudra Pasifik.',
    keyConcept: 'Inversi suhu menahan konveksi awan hujan di sepanjang pesisir barat Amerika Selatan.'
  },
  {
    id: 10,
    region: 'Global (IGeO)',
    name: 'Lembah Rift Afrika Timur',
    location: 'Afrika Timur • 4.884 mdpl',
    minXp: 30001,
    x: 50,
    y: 24,
    topic: 'Divergensi Lempeng Benua',
    summary: 'Zona pemekaran kerak benua aktif tempat Lempeng Afrika terbelah menjadi Lempeng Nubia dan Somalia, membentuk deretan danau graben dalam.',
    keyConcept: 'Rifting benua membentuk struktur horst-graben dan vulkanisme alkali (Kilimanjaro).'
  },
  {
    id: 11,
    region: 'Global (IGeO)',
    name: 'Pegunungan Himalaya',
    location: 'Asia Selatan • 6.190 mdpl',
    minXp: 40001,
    x: 68,
    y: 18,
    topic: 'Orogenesa & Monsun Asia',
    summary: 'Rangkaian pegunungan tertinggi dunia hasil tumbukan benua-benua antara Lempeng India dan Eurasia yang mengatur sirkulasi angin monsun Asia.',
    keyConcept: 'Kolisi benua tanpa subduksi dalam menghasilkan lipatan raksasa (fold mountain) dan dataran tinggi Tibet.'
  },
  {
    id: 12,
    region: 'Global (IGeO)',
    name: 'Palung Mariana',
    location: 'Samudra Pasifik • 8.848 mdpl',
    minXp: 55001,
    x: 88,
    y: 22,
    topic: 'Batimetri & Subduksi Samudra',
    summary: 'Titik terdalam kerak samudra Bumi (Challenger Deep ±10.994 m) akibat penunjaman Lempeng Pasifik tua di bawah Lempeng Filipina.',
    keyConcept: 'Kerak samudra yang lebih tua memiliki densitas lebih tinggi sehingga menunjam dengan sudut curam.'
  }
];

const EXPEDITION_WALLPAPERS = {
  1: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
  2: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
  3: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=80',
  4: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80',
  5: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1600&q=80',
  6: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
  7: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=1600&q=80',
  8: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80',
  9: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1600&q=80',
  10: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80',
  11: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1600&q=80',
  12: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1600&q=80'
};

function getLocalDateStr(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getHitungMundur(targetDateStr) {
  const target = new Date(`${targetDateStr}T00:00:00`);
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) return { lewat: true, hari: 0, jam: 0 };
  const hari = Math.floor(diff / (1000 * 60 * 60 * 24));
  const jam = Math.floor((diff / (1000 * 60 * 60)) % 24);
  return { lewat: false, hari, jam };
}

function getStreakTier(days) {
  if (days <= 0) return { label: 'Belum Menyala', c1: '#94a3b8', c2: '#64748b', core: '#cbd5e1', glow: 'rgba(148,163,184,0.2)', tier: 0 };
  if (days <= 2) return { label: 'Api Perintis', c1: '#fb923c', c2: '#f97316', core: '#fef08a', glow: 'rgba(249,115,22,0.35)', tier: 1 };
  if (days <= 9) return { label: 'Api Membara', c1: '#f43f5e', c2: '#ea580c', core: '#fde047', glow: 'rgba(244,63,94,0.4)', tier: 2 };
  if (days <= 29) return { label: 'Api Petualang', c1: '#ec4899', c2: '#d946ef', core: '#fbcfe8', glow: 'rgba(236,72,153,0.48)', tier: 3 };
  if (days <= 99) return { label: 'Api Inti Bumi', c1: '#38bdf8', c2: '#2563eb', core: '#e0f2fe', glow: 'rgba(56,189,248,0.48)', tier: 4 };
  return { label: 'Api Legenda OSN', c1: '#a855f7', c2: '#4f46e5', core: '#f3e8ff', glow: 'rgba(168,85,247,0.55)', tier: 5 };
}

function TikTokStreakMascot({ days = 0, size = 46 }) {
  const info = getStreakTier(days);
  const gradId = `flameGrad-${info.tier}-${size}`;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ filter: `drop-shadow(0 4px 10px ${info.glow})` }}>
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id={gradId} x1="16" y1="8" x2="48" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={info.c1} />
            <stop offset="100%" stopColor={info.c2} />
          </linearGradient>
        </defs>
        {info.tier >= 3 && (
          <path
            d="M32 4C37 14 52 21 52 37C52 49 43 58 32 58C21 58 12 49 12 37C12 24 22 17 25 11C26 16 30 16 32 4Z"
            stroke={info.c1}
            strokeWidth="2"
            strokeDasharray="4 3"
            opacity="0.65"
          />
        )}
        <path
          d="M33.5 7C33.5 7 49 19.5 49 36.5C49 47.2 41.4 56 32 56C22.6 56 15 47.2 15 36.5C15 28.5 19.8 22 23.2 18.2C22.8 22.4 25.4 25 27.5 25C25.5 18.5 29.5 11.2 33.5 7Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M32 27C32 27 40 33.5 40 41.5C40 46.8 36.4 51 32 51C27.6 51 24 46.8 24 41.5C24 36.5 28 31.5 32 27Z"
          fill={info.core}
          opacity="0.9"
        />
        <circle cx="28" cy="41" r="2.1" fill="#1e1b2e" />
        <circle cx="36" cy="41" r="2.1" fill="#1e1b2e" />
        <circle cx="28.7" cy="40.3" r="0.7" fill="#ffffff" />
        <circle cx="36.7" cy="40.3" r="0.7" fill="#ffffff" />
        {days > 0 ? (
          <path d="M29.8 44.5Q32 46.8 34.2 44.5" stroke="#1e1b2e" strokeWidth="1.8" strokeLinecap="round" />
        ) : (
          <line x1="29.5" y1="45" x2="34.5" y2="45" stroke="#1e1b2e" strokeWidth="1.8" strokeLinecap="round" />
        )}
      </svg>
    </div>
  );
}

function DonutChartSVG({ items, totalMenit, size = 150, strokeWidth = 22, darkMode = false }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const hrs = Math.floor(totalMenit / 60);
  const mins = totalMenit % 60;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(148,163,184,0.22)'}
          strokeWidth={strokeWidth}
        />
        {totalMenit > 0 && items.map((seg) => {
          const pct = seg.menit / totalMenit;
          const dashArray = `${pct * circumference} ${circumference}`;
          const dashOffset = -cumulativePercent * circumference;
          cumulativePercent += pct;
          return (
            <circle
              key={seg.kode}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-base sm:text-lg font-black font-mono leading-none">
          {hrs > 0 ? `${hrs}j ${mins}m` : `${mins}m`}
        </span>
        <span className="text-[10px] font-bold opacity-65 mt-0.5">Total Fokus</span>
      </div>
    </div>
  );
}

function Sparkline({ values, color = '#ec4899' }) {
  if (!values || values.length === 0) return <span className="text-[11px] opacity-40">—</span>;
  const pts = values.length === 1 ? [values[0], values[0]] : values;
  const min = Math.min(...pts);
  const max = Math.max(...pts);
  const range = max - min || 1;
  const width = 88;
  const height = 26;
  const coords = pts.map((v, idx) => {
    const x = (idx / (pts.length - 1)) * (width - 8) + 4;
    const y = height - 4 - ((v - min) / range) * (height - 8);
    return { x, y };
  });
  const pathD = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const last = coords[coords.length - 1];
  return (
    <svg width={width} height={height} className="overflow-visible shrink-0">
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last.x} cy={last.y} r="3" fill={color} />
    </svg>
  );
}

function renderInlineFormat(text, darkMode) {
  if (!text) return null;
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className={`font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i} className="italic opacity-90">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className={`px-1.5 py-0.5 rounded-md font-mono text-[12px] font-bold ${darkMode ? 'bg-pink-500/20 text-pink-300 border border-pink-400/20' : 'bg-pink-100/90 text-pink-700 border border-pink-200'}`}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function FormattedAIMessage({ content, darkMode }) {
  if (!content) return null;

  const rawLines = content.split('\n');
  const mergedLines = [];
  let bufferTableRow = '';

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i].trim();
    if (bufferTableRow) {
      bufferTableRow += ' ' + line;
      if (line.endsWith('|')) {
        mergedLines.push(bufferTableRow);
        bufferTableRow = '';
      }
    } else if (line.startsWith('|') && !line.endsWith('|') && line.split('|').length >= 2) {
      bufferTableRow = line;
    } else {
      mergedLines.push(rawLines[i]);
    }
  }
  if (bufferTableRow) mergedLines.push(bufferTableRow);

  const blocks = [];
  let i = 0;

  while (i < mergedLines.length) {
    const line = mergedLines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith('|') && line.includes('|', 1)) {
      const tableRows = [];
      while (i < mergedLines.length && mergedLines[i].trim().startsWith('|')) {
        const rowStr = mergedLines[i].trim();
        if (!/^\|[\s\-:|]+\|$/.test(rowStr)) {
          const cells = rowStr
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map(c => c.trim());
          tableRows.push(cells);
        }
        i++;
      }
      if (tableRows.length > 0) blocks.push({ type: 'table', rows: tableRows });
      continue;
    }

    if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
      blocks.push({ type: 'heading', text: line.replace(/^#+\s*/, '') });
      i++;
      continue;
    }

    if (/^(\-|\*|•)\s+/.test(line)) {
      const items = [];
      while (i < mergedLines.length && /^(\-|\*|•)\s+/.test(mergedLines[i].trim())) {
        items.push(mergedLines[i].trim().replace(/^(\-|\*|•)\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < mergedLines.length && /^\d+\.\s+/.test(mergedLines[i].trim())) {
        items.push(mergedLines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    if ((line.startsWith('Rumus:') || line.startsWith('Formula:') || /^[A-Za-zΔ∂]+\s*(\([^)]+\))?\s*=\s*.+/.test(line)) && line.length < 130) {
      blocks.push({ type: 'formula', text: line });
      i++;
      continue;
    }

    blocks.push({ type: 'p', text: line });
    i++;
  }

  return (
    <div className="space-y-3 text-[13.5px] leading-relaxed">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          return (
            <h4 key={idx} className={`text-sm font-black pt-1.5 pb-0.5 flex items-center gap-2 ${darkMode ? 'text-pink-300' : 'text-pink-600'}`}>
              <span className="w-1.5 h-4 rounded-full bg-gradient-to-b from-pink-500 to-violet-500 inline-block" />
              {renderInlineFormat(block.text, darkMode)}
            </h4>
          );
        }

        if (block.type === 'formula') {
          return (
            <div key={idx} className={`px-3.5 py-2.5 rounded-2xl font-mono text-xs font-bold overflow-x-auto border ${darkMode ? 'bg-indigo-950/70 border-indigo-400/30 text-cyan-300' : 'bg-gradient-to-r from-pink-50 to-violet-50 border-pink-200/80 text-indigo-950 shadow-sm'}`}>
              {renderInlineFormat(block.text, darkMode)}
            </div>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul key={idx} className="space-y-1.5 pl-1">
              {block.items.map((item, k) => (
                <li key={k} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-2 shrink-0" />
                  <span className="flex-1">{renderInlineFormat(item, darkMode)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol key={idx} className="space-y-2 pl-0.5">
              {block.items.map((item, k) => (
                <li key={k} className="flex items-start gap-2.5">
                  <span className={`w-5 h-5 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 mt-0.5 ${darkMode ? 'bg-pink-500/25 text-pink-300 border border-pink-400/30' : 'bg-pink-100 text-pink-700 border border-pink-200'}`}>
                    {k + 1}
                  </span>
                  <span className="flex-1">{renderInlineFormat(item, darkMode)}</span>
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === 'table') {
          const header = block.rows[0] || [];
          const bodyRows = block.rows.slice(1);
          return (
            <div key={idx} className={`my-2 rounded-2xl overflow-hidden border shadow-sm ${darkMode ? 'border-white/15 bg-slate-900/60' : 'border-pink-200/80 bg-white/80'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className={darkMode ? 'bg-gradient-to-r from-pink-500/25 to-violet-500/25 text-pink-200 border-b border-white/15' : 'bg-gradient-to-r from-pink-100/90 to-violet-100/90 text-slate-900 border-b border-pink-200'}>
                      {header.map((cell, cIdx) => (
                        <th key={cIdx} className="py-2.5 px-3 font-black uppercase tracking-wider text-[11px] whitespace-nowrap">
                          {renderInlineFormat(cell, darkMode)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${darkMode ? 'divide-white/10' : 'divide-slate-200/70'}`}>
                    {bodyRows.map((row, rIdx) => (
                      <tr key={rIdx} className={darkMode ? 'hover:bg-white/5' : 'hover:bg-pink-50/50'}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={`py-2.5 px-3 align-top leading-relaxed ${cIdx === 0 ? 'font-bold' : ''}`}>
                            {renderInlineFormat(cell, darkMode)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderInlineFormat(block.text, darkMode)}
          </p>
        );
      })}
    </div>
  );
}

export default function App() {
  // 1. AUTENTIKASI & TEMA LIQUID GLASS + WALLPAPER
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('lokapeta_theme');
    return saved ? saved === 'dark' : false;
  });
  const [bgTheme, setBgTheme] = useState(() => localStorage.getItem('lokapeta_bg') || 'kontur');
  const [customBgDataUrl, setCustomBgDataUrl] = useState(() => localStorage.getItem('lokapeta_custom_bg_file') || '');
  const [bgBlurLevel, setBgBlurLevel] = useState(() => Number(localStorage.getItem('lokapeta_bg_blur') ?? 3));
  const [showBgPicker, setShowBgPicker] = useState(false);
  const bgUploadInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('markas');
  const [activeToolTab, setActiveToolTab] = useState('lab');
  const [syncStatus, setSyncStatus] = useState('Tersinkronisasi');

  useEffect(() => {
    localStorage.setItem('lokapeta_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('lokapeta_bg', bgTheme);
  }, [bgTheme]);

  useEffect(() => {
    localStorage.setItem('lokapeta_bg_blur', String(bgBlurLevel));
  }, [bgBlurLevel]);

  const handleBgFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar (JPG, PNG, WEBP) ya!');
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 1440;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
        try {
          localStorage.setItem('lokapeta_custom_bg_file', compressedDataUrl);
          setCustomBgDataUrl(compressedDataUrl);
          setBgTheme('custom');
        } catch {
          alert('Ukuran gambar terlalu besar untuk penyimpanan browser. Coba gambar lain.');
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // 2. DATA SUPABASE & LOCAL STORAGE
  const [logs, setLogs] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [jadwalMingguan, setJadwalMingguan] = useState([]);
  const [eventsOsn, setEventsOsn] = useState([]);
  const [submateriDone, setSubmateriDone] = useState([]);
  const [flashcards, setFlashcards] = useState([]);
  const [riwayatLatihan, setRiwayatLatihan] = useState([]);
  const [materiNotes, setMateriNotes] = useState([]);

  const [tryoutList, setTryoutList] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_tryouts') || '[]'); } catch { return []; }
  });
  const [targetSkorOsn, setTargetSkorOsn] = useState(() => Number(localStorage.getItem('lokapeta_target_skor') || 85));

  const [flashDailyLog, setFlashDailyLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_flash_daily') || '{}'); } catch { return {}; }
  });

  // Jadwal Tryout Mendatang & Tanggal Penting di Schedule
  const [upcomingTryouts, setUpcomingTryouts] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lokapeta_upcoming_tryouts') || '[]');
      if (saved.length > 0) return saved;
    } catch {}
    return [
      { id: 'to-1', nama: 'Simulasi OSN-K Geografi #1', tanggal: '2026-12-20', jam: '08:00', penyelenggara: 'Pelatnas Mandiri' },
      { id: 'to-2', nama: 'Tryout Nasional Geosfer #2', tanggal: '2027-01-10', jam: '09:00', penyelenggara: 'Forum Olimpiade' },
    ];
  });
  const [importantDates, setImportantDates] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_important_dates') || '[]'); } catch { return []; }
  });

  const [donutFilter, setDonutFilter] = useState('hari_ini');
  const [calendarMonthDate, setCalendarMonthDate] = useState(() => new Date());
  const [showShareModal, setShowShareModal] = useState(false);
  const [explorerName, setExplorerName] = useState(() => localStorage.getItem('lokapeta_explorer_name') || 'Penjelajah OSN');
  const [shareCardTheme, setShareCardTheme] = useState('aktif');
  const [shareCardDark, setShareCardDark] = useState(false);
  const [shareRatio, setShareRatio] = useState('story'); // 'story' = 9:16 (1080x1920), 'feeds' = 4:5 (1080x1350)
  const [showAllBadges, setShowAllBadges] = useState(false);
 const [selectedZone, setSelectedZone] = useState(null);
  const [zoneQuizAnswer, setZoneQuizAnswer] = useState(null);
  const [zoneQuizClaimed, setZoneQuizClaimed] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_zone_quiz_claimed') || '[]'); } catch { return []; }
  });
  const [zoneQuizAttempted, setZoneQuizAttempted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_zone_quiz_attempted') || '[]'); } catch { return []; }
  });
  const [mistakes, setMistakes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_mistakes') || '[]'); } catch { return []; }
  });
  const [mistakeForm, setMistakeForm] = useState({
    kode_materi: 'A',
    soal: '',
    jawaban_salah: '',
    jawaban_benar: '',
    catatan: ''
  });
  const [mistakeFilter, setMistakeFilter] = useState('ALL');
const [roadmapDone, setRoadmapDone] = useState(() => {
    try { return JSON.parse(localStorage.getItem('lokapeta_roadmap_done') || '[]'); } catch { return []; }
  });
  const [openMilestone, setOpenMilestone] = useState('m1');

  useEffect(() => {
    localStorage.setItem('lokapeta_roadmap_done', JSON.stringify(roadmapDone));
  }, [roadmapDone]);

  const toggleRoadmapItem = (itemKey) => {
    setRoadmapDone((prev) =>
      prev.includes(itemKey) ? prev.filter((k) => k !== itemKey) : [...prev, itemKey]
    );
  };
  
  useEffect(() => {
    localStorage.setItem('lokapeta_zone_quiz_claimed', JSON.stringify(zoneQuizClaimed));
  }, [zoneQuizClaimed]);

  useEffect(() => {
    localStorage.setItem('lokapeta_zone_quiz_attempted', JSON.stringify(zoneQuizAttempted));
  }, [zoneQuizAttempted]);

  useEffect(() => {
    localStorage.setItem('lokapeta_mistakes', JSON.stringify(mistakes));
  }, [mistakes]);

const ROADMAP_OSN = [
  {
    id: 'm1',
    judul: 'Milestone 1',
    fokus: 'Iklim, Oseanografi & Latihan 2015–2016',
    color: '#F97316',
    items: [
      'Iklim & Perubahan Iklim: Struktur Atmosfer & elemen cuaca',
      'Iklim & Perubahan Iklim: Sirkulasi umum atmosfer dan angin dunia',
      'Iklim & Perubahan Iklim: Awan, hujan, El Nino-La Nina',
      'Oseanografi: Arus laut, pasang-surut, upwelling',
      'Oseanografi: Dampak laut terhadap iklim',
      'Latihan soal OSK-OSP 2015-2016'
    ]
  },
  {
    id: 'm2',
    judul: 'Milestone 2',
    fokus: 'Geologi, Kebencanaan & Latihan 2017–2018',
    color: '#EF4444',
    items: [
      'Geologi & Geomorfologi: Proses Endogen-Eksogen',
      'Geologi & Geomorfologi: Bentang alam fluvial, Karst, pantai, vulkanik',
      'Manajemen Kebencanaan: Jenis dan klasifikasi bencana (geologi, meteorologi, sosial)',
      'Manajemen Kebencanaan: Analisis risiko: Risk = Hazard x Vulnerability / Capacity',
      'Latihan soal OSK-OSP 2017-2018'
    ]
  },
  {
    id: 'm3',
    judul: 'Milestone 3',
    fokus: 'Lingkungan, SDA, Perpetaan & Latihan 2019–2020',
    color: '#10B981',
    items: [
      'Geografi Lingkungan: Konsep ekosistem dan daur biogeokimia',
      'Geografi Lingkungan: Pencemaran air, udara, tanah',
      'Geografi Sumber Daya: Sumber Daya Air, Hutan, Energi',
      'Geografi Sumber Daya: Pembangunan Berkelanjutan',
      'Perpetaan: Perhitungan Jarak, azimuth, kontur',
      'Perpetaan: Kelerengan, proyeksi, dan sumbu bumi',
      'Latihan soal OSK-OSP 2019-2020'
    ]
  },
  {
    id: 'm4',
    judul: 'Milestone 4',
    fokus: 'Kependudukan, Budaya & Latihan 2021',
    color: '#EC4899',
    items: [
      'Geografi Kependudukan: Sensus, Sex Ratio, Dependency Ratio',
      'Geografi Kependudukan: Teori Malthus, Marx, Boserup',
      'Geografi Kependudukan: Migrasi, Urbanisasi, Transisi Demografi',
      'Geografi Budaya: Persebaran budaya dan adaptasi manusia terhadap lingkungan',
      'Latihan soal OSK-OSP 2021'
    ]
  },
  {
    id: 'm5',
    judul: 'Milestone 5',
    fokus: 'Ekonomi, Perkotaan & Latihan 2022',
    color: '#3B82F6',
    items: [
      'Geografi Ekonomi & Globalisasi: Aktivitas Ekonomi Primer-Kuartener',
      'Geografi Ekonomi & Globalisasi: Teori lokasi',
      'Geografi Ekonomi & Globalisasi: Pembangunan & Ketimpangan Wilayah',
      'Geografi Ekonomi & Globalisasi: Globalisasi, Geopolitik, dan Isu lingkungan Sosial',
      'Geografi Perkotaan: Teori dan struktur kota',
      'Geografi Perkotaan: Urbanisasi & Isu perkotaan',
      'Latihan soal OSK-OSP 2022'
    ]
  },
  {
    id: 'm6',
    judul: 'Milestone 6',
    fokus: 'Pertanian, Pariwisata & Latihan 2023–2025',
    color: '#84CC16',
    items: [
      'Geografi Pertanian & Pangan: Pola Pertanian Dunia, irigasi, tanah & degradasi',
      'Geografi Pertanian & Pangan: Diversifikasi dan Ketahanan Pangan',
      'Geografi Pariwisata: Manajemen Pariwisata, Faktor penarik dan pendorong',
      'Geografi Pariwisata: Analisis Pariwisata',
      'Geografi Pariwisata: Perencanaan dan Pemasaran Wisata',
      'Latihan soal OSK-OSP 2023-2025'
    ]
  }
];
  
  const ZONE_QUIZZES = {
    1: {
      kode: 'C',
      fakta: 'Gumuk Pasir Parangtritis di Yogyakarta merupakan satu-satunya gumuk pasir tipe barchan (bulan sabit) di Asia Tenggara yang terbentuk dari suplai material vulkanik Merapi melalui Sungai Opak dan angin muson tenggara.',
      tanya: 'Bentuk gumuk pasir bulan sabit dengan dua tanduk mengarah searah hembusan angin di Parangtritis disebut tipe...',
      opsi: ['Transversal', 'Barchan', 'Parabolik', 'Star dune'],
      benar: 1
    },
    2: {
      kode: 'C',
      fakta: 'Kaldera Tengger–Bromo merupakan kompleks vulkanik berpasir (Lautan Pasir) hasil runtuhan puncak gunung api purba dengan kerucut-kerucut baru di dalamnya.',
      tanya: 'Fenomena lautan pasir dengan kerucut gunung api baru di dalam kawah raksasa Tengger secara geomorfologis disebut...',
      opsi: ['Sand dunes barchan', 'Kaldera bertingkat (nested caldera)', 'Maar vulkanik', 'Graben tektonik'],
      benar: 1
    },
    3: {
      kode: 'C',
      fakta: 'Karst Maros-Pangkep di Sulawesi Selatan merupakan kawasan karst menara (tower karst) tropis terluas kedua di dunia setelah Tiongkok Selatan.',
      tanya: 'Bentuk bukit batu gamping curam terisolasi pada karst Maros-Pangkep dikenal dengan istilah...',
      opsi: ['Dolina', 'Mogote / Tower Karst', 'Polje', 'Uvala'],
      benar: 1
    },
    4: {
      kode: 'C',
      fakta: 'Danau Toba adalah kaldera supervolcano terbesar di dunia yang meletus sekitar 74.000 tahun lalu dan memiliki Pulau Samosir di bagian tengahnya.',
      tanya: 'Pulau Samosir di tengah Danau Toba terbentuk akibat proses...',
      opsi: ['Pengangkatan kubah magma (resurgent dome)', 'Erosi glasial', 'Endapan aluvial sungai', 'Atol karang terangkat'],
      benar: 0
    },
    5: {
      kode: 'C',
      fakta: 'Kawah Ijen memiliki danau kawah paling asam di dunia (pH < 0,5) dengan fenomena api biru (blue fire) dari pembakaran gas belerang bersuhu tinggi.',
      tanya: 'Warna hijau toska pada Danau Kawah Ijen disebabkan oleh...',
      opsi: ['Alga biru-hijau', 'Kandungan logam & asam sulfat terlarut tinggi', 'Pantulan langit cerah', 'Endapan batu gamping'],
      benar: 1
    },
    6: {
      kode: 'D',
      fakta: 'Kepulauan Derawan dan Maratua di Kalimantan Timur merupakan ekosistem atol dan terumbu karang penghalang yang menjadi habitat utama penyu hijau.',
      tanya: 'Struktur terumbu karang berbentuk cincin yang mengelilingi laguna seperti di Pulau Maratua disebut...',
      opsi: ['Fringing reef', 'Atol', 'Guyot', 'Tombolo'],
      benar: 1
    },
    7: {
      kode: 'A',
      fakta: 'Taman Nasional Komodo berada di zona transisi Wallacea (NTT) yang beriklim sabana tropis (Aw) dengan musim kemarau panjang.',
      tanya: 'Menurut klasifikasi iklim Köppen, tipe iklim utama di Kepulauan Komodo adalah...',
      opsi: ['Af (Hutan hujan tropis)', 'Am (Muson tropis)', 'Aw (Sabana tropis)', 'Cfa (Subtropis lembap)'],
      benar: 2
    },
    8: {
      kode: 'A',
      fakta: 'Kawasan Pegunungan Tengah Papua (Lorentz & Lembah Baliem) berada pada ketinggian >1.600 mdpl dengan variasi iklim pegunungan tinggi.',
      tanya: 'Penurunan suhu udara rata-rata setiap kenaikan ketinggian 100 meter mengikuti normal lapse rate sebesar...',
      opsi: ['0,1°C', '0,65°C', '1,5°C', '2,5°C'],
      benar: 1
    },
    9: {
      kode: 'C',
      fakta: 'Danau Kelimutu di Flores memiliki tiga danau kawah vulkanik (Tiwu Ata Mbupu, Tiwu Nuwa Muri Koo Fai, Tiwu Ata Polo) yang warnanya berubah-ubah.',
      tanya: 'Perubahan warna air pada ketiga danau kawah Kelimutu terutama dipengaruhi oleh...',
      opsi: ['Pasang surut air laut', 'Reaksi oksidasi-reduksi mineral & aktivitas gas vulkanik', 'Erosi angin muson', 'Pertumbuhan fitoplankton musiman'],
      benar: 1
    },
    10: {
      kode: 'D',
      fakta: 'Wakatobi terletak di perairan Laut Banda yang merupakan cekungan laut dalam akibat pertemuan tiga lempeng tektonik aktif dunia.',
      tanya: 'Tiga lempeng utama yang mengapit dan memengaruhi tektonik kawasan Laut Banda adalah...',
      opsi: ['Eurasia, Indo-Australia, Pasifik', 'Amerika Utara, Nazca, Pasifik', 'Afrika, Eurasia, Arab', 'Antarktika, Indo-Australia, Nazca'],
      benar: 0
    },
    11: {
      kode: 'D',
      fakta: 'Raja Ampat memiliki keanekaragaman hayati laut tertinggi di dunia karena berada di jantung Segitiga Terumbu Karang (Coral Triangle).',
      tanya: 'Arus lintas samudra utama yang membawa massa air hangat dari Pasifik ke Hindia melintasi perairan Raja Ampat adalah...',
      opsi: ['Arus Lintas Indonesia (Arlindo)', 'Arus Humboldt', 'Arus Benguela', 'Arus Labrador'],
      benar: 0
    },
    12: {
      kode: 'A',
      fakta: 'Puncak Carstensz / Puncak Jaya (4.884 mdpl) adalah titik tertinggi di Indonesia dan satu-satunya lokasi gletser tropis di Nusantara.',
      tanya: 'Penyebab utama menyusutnya gletser Puncak Jaya secara drastis dalam beberapa dekade terakhir adalah...',
      opsi: ['Letusan gunung api di puncak', 'Pemanasan global & anomali El Niño', 'Penurunan ketinggian tektonik', 'Hujan asam lokal'],
      benar: 1
    }
  };

  useEffect(() => { localStorage.setItem('lokapeta_explorer_name', explorerName); }, [explorerName]);
  useEffect(() => { localStorage.setItem('lokapeta_tryouts', JSON.stringify(tryoutList)); }, [tryoutList]);
  useEffect(() => { localStorage.setItem('lokapeta_target_skor', String(targetSkorOsn)); }, [targetSkorOsn]);
  useEffect(() => { localStorage.setItem('lokapeta_flash_daily', JSON.stringify(flashDailyLog)); }, [flashDailyLog]);
  useEffect(() => { localStorage.setItem('lokapeta_upcoming_tryouts', JSON.stringify(upcomingTryouts)); }, [upcomingTryouts]);
  useEffect(() => { localStorage.setItem('lokapeta_important_dates', JSON.stringify(importantDates)); }, [importantDates]);

  // 3. TIMER ENGINE + POMODORO 25/5/15 WARNA & VIBES + CUSTOM COUNTDOWN
  const [timerMode, setTimerMode] = useState('stopwatch');
  const [pomoPhase, setPomoPhase] = useState('focus');
  const [pomoFocusMin] = useState(25);
  const [pomoBreakMin] = useState(5);
  const [pomoLongBreakMin] = useState(15);
  const [pomoCycleCount, setPomoCycleCount] = useState(0);

  const [countdownInputMin, setCountdownInputMin] = useState(45);
  const [countdownInputSec, setCountdownInputSec] = useState(0);

  const [selectedKode, setSelectedKode] = useState('A');
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  
  const timerStartRef = useRef(null);
  const timerEndRef = useRef(null);

  const [manualMenit, setManualMenit] = useState('');
  const [manualCatatan, setManualCatatan] = useState('');

  const [studyCategory, setStudyCategory] = useState('OSN'); // 'OSN' | 'SCHOOL'
  const [selectedSchoolMapel, setSelectedSchoolMapel] = useState(MAPEL_SEKOLAH[0]);
  const [sessionTopicNote, setSessionTopicNote] = useState('');
  const [schoolStudyLogs, setSchoolStudyLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('lokapeta_study_history') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('lokapeta_study_history', JSON.stringify(schoolStudyLogs));
  }, [schoolStudyLogs]);

  // 4. FORM & MODAL STATE
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskKode, setNewTaskKode] = useState('A');
  const [newTaskRepeat, setNewTaskRepeat] = useState('Sekali');

  const [scheduleSubTab, setScheduleSubTab] = useState('jadwal');
  const [showScheduleCalendar, setShowScheduleCalendar] = useState(false);
  const [scheduleCalMonth, setScheduleCalMonth] = useState(() => new Date());
  const [selectedHari, setSelectedHari] = useState(() => {
    const idx = (new Date().getDay() + 6) % 7;
    return HARI_LIST[idx] || 'Senin';
  });
  const [newJadwalKode, setNewJadwalKode] = useState('A');
  const [newJadwalJam, setNewJadwalJam] = useState('19:30');
  const [newJadwalTopik, setNewJadwalTopik] = useState('');
  const [completedJadwalToday, setCompletedJadwalToday] = useState({});

  const [showAddUpcomingTo, setShowAddUpcomingTo] = useState(false);
  const [upToNama, setUpToNama] = useState('');
  const [upToTanggal, setUpToTanggal] = useState(getLocalDateStr());
  const [upToJam, setUpToJam] = useState('08:00');
  const [upToPenyelenggara, setUpToPenyelenggara] = useState('');
  const [upToMentor, setUpToMentor] = useState('');
  const [upToJamSelesai, setUpToJamSelesai] = useState('10:00');
  const [upToTipe, setUpToTipe] = useState('tryout'); // 'tryout' | 'pelatihan'
  const [tryoutScheduleView, setTryoutScheduleView] = useState('jadwal');

  const [showAddImportantModal, setShowAddImportantModal] = useState(false);
  const [impDateTitle, setImpDateTitle] = useState('');
  const [impDateVal, setImpDateVal] = useState(getLocalDateStr());

  const [editingEventId, setEditingEventId] = useState(null);
  const [editEventTanggal, setEditEventTanggal] = useState('');

  const [expandedSilabus, setExpandedSilabus] = useState('A');
  const [activeNoteKode, setActiveNoteKode] = useState('A');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteSummary, setNoteSummary] = useState('');

  // 5. STATE MENU SCORES
  const [scoresSubTab, setScoresSubTab] = useState('overview');
  const [showAddTryout, setShowAddTryout] = useState(false);
  const [toNama, setToNama] = useState('');
  const [toSumber] = useState('Pelatnas / Simulasi OSN');
  const [toTanggal, setToTanggal] = useState(getLocalDateStr());
  const [toSkorTotal, setToSkorTotal] = useState('');
  const [toSkalaMax, setToSkalaMax] = useState(100);
  const [toSubtestScores, setToSubtestScores] = useState({});

  // 6. STATE FLASHCARD ANKIDROID + KUIS
  const [flashSubTab, setFlashSubTab] = useState('belajar');
  const [fcFilterKode, setFcFilterKode] = useState('SEMUA');
  const [fcDailyLimit, setFcDailyLimit] = useState(25);
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [newFcKode, setNewFcKode] = useState('A');
  const [newFcKategori, setNewFcKategori] = useState('Konsep');
  const [newFcDepan, setNewFcDepan] = useState('');
  const [newFcBelakang, setNewFcBelakang] = useState('');

  const [fcQuizKode, setFcQuizKode] = useState('SEMUA');
  const [fcQuizCount, setFcQuizCount] = useState(10);
  const [fcQuizActive, setFcQuizActive] = useState(false);
  const [fcQuizQuestions, setFcQuizQuestions] = useState([]);
  const [fcQuizIdx, setFcQuizIdx] = useState(0);
  const [fcQuizSelected, setFcQuizSelected] = useState(null);
  const [fcQuizScore, setFcQuizScore] = useState(0);
  const [fcQuizDone, setFcQuizDone] = useState(false);

  // 7. STATE LATIHAN SOAL & AI TUTOR
  const [quizFilterKode, setQuizFilterKode] = useState('SEMUA');
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizCurrentIdx, setQuizCurrentIdx] = useState(0);
  const [quizSelectedOpt, setQuizSelectedOpt] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('lokapeta_gemini_key') || '');
  const [showApiModal, setShowApiModal] = useState(false);
  const [tutorSocraticMode, setTutorSocraticMode] = useState(true);
  const [showChatHistoryDrawer, setShowChatHistoryDrawer] = useState(false);

  const [chatSessions, setChatSessions] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lokapeta_ai_sessions') || '[]');
      if (saved.length > 0) return saved;
    } catch {}
    return [{
      id: 'default-session',
      judul: 'Diskusi OSN Geografi #1',
      updatedAt: new Date().toISOString(),
      messages: [
        {
          role: 'ai',
          text: 'Halo! Aku **AI Tutor OSN Geografi** di LokaPeta.\n\nSaat ini **Mode Tutor (Step-by-Step)** aktif — aku akan membimbingmu langkah demi langkah agar kamu paham konsep dan rumusnya, bukan langsung memberi jawaban instan.\n\nKamu juga bisa **melampirkan foto soal, peta topografi, atau diagram** lewat tombol klip di bawah!'
        }
      ]
    }];
  });
  const [activeChatId, setActiveChatId] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lokapeta_ai_sessions') || '[]');
      return saved[0]?.id || 'default-session';
    } catch {
      return 'default-session';
    }
  });

  const [chatInput, setChatInput] = useState('');
  const [chatAttachment, setChatAttachment] = useState(null);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('lokapeta_ai_sessions', JSON.stringify(chatSessions));
  }, [chatSessions]);

  const currentChatSession = chatSessions.find(s => s.id === activeChatId) || chatSessions[0];
  const chatMessages = currentChatSession?.messages || [];

  const createNewChatSession = () => {
    const newId = `chat-${Date.now()}`;
    const newSess = {
      id: newId,
      judul: `Sesi Belajar #${chatSessions.length + 1}`,
      updatedAt: new Date().toISOString(),
      messages: [
        {
          role: 'ai',
          text: tutorSocraticMode
            ? 'Sesi baru dimulai dengan **Mode Tutor (Step-by-Step)**! Kirim soal, konsep, atau foto peta yang ingin kita bedah bersama langkah demi langkah.'
            : 'Sesi baru dimulai dengan **Mode Jawaban Lengkap**! Tanyakan materi, rumus, atau upload soal OSN Geografi yang ingin dibahas tuntas.'
        }
      ]
    };
    setChatSessions(prev => [newSess, ...prev]);
    setActiveChatId(newId);
    setShowChatHistoryDrawer(false);
  };

  const deleteChatSession = (id) => {
    setChatSessions(prev => {
      const filtered = prev.filter(s => s.id !== id);
      if (filtered.length === 0) {
        const fallback = {
          id: `chat-${Date.now()}`,
          judul: 'Sesi Belajar #1',
          updatedAt: new Date().toISOString(),
          messages: [{ role: 'ai', text: 'Halo! Siap lanjut belajar OSN Geografi hari ini?' }]
        };
        setActiveChatId(fallback.id);
        return [fallback];
      }
      if (activeChatId === id) setActiveChatId(filtered[0].id);
      return filtered;
    });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      alert('Ukuran file maksimal 4 MB ya!');
      return;
    }

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        const base64 = dataUrl.split(',')[1];
        setChatAttachment({
          name: file.name,
          mimeType: file.type,
          isImage: true,
          previewUrl: dataUrl,
          base64Data: base64,
        });
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        setChatAttachment({
          name: file.name,
          mimeType: file.type || 'text/plain',
          isImage: false,
          textContent: String(reader.result || '').slice(0, 6000),
        });
      };
      reader.readAsText(file);
    }
    e.target.value = '';
  };

  // 8. STATE 7 KALKULATOR GEOGRAFI
  const [calcSubTab, setCalcSubTab] = useState('skala');
  const [skalaPenyebut, setSkalaPenyebut] = useState(50000);
  const [jarakPetaCm, setJarakPetaCm] = useState(4);
  const [konturAwal, setKonturAwal] = useState(100);
  const [konturAkhir, setKonturAkhir] = useState(250);
  const [jarakKonturCm, setJarakKonturCm] = useState(3);
  const [elevasiAwal, setElevasiAwal] = useState(50);
  const [suhuAwal, setSuhuAwal] = useState(28);
  const [elevasiTarget, setElevasiTarget] = useState(1550);
  const [sfBulanKering, setSfBulanKering] = useState(3);
  const [sfBulanBasah, setSfBulanBasah] = useState(7);
  const [pendudukMuda, setPendudukMuda] = useState(250000);
  const [pendudukProduktif, setPendudukProduktif] = useState(650000);
  const [pendudukTua, setPendudukTua] = useState(100000);
  const [beratBahanBaku, setBeratBahanBaku] = useState(8);
  const [beratProdukJadi, setBeratProdukJadi] = useState(1);
  const [popKotaA, setPopKotaA] = useState(900000);
  const [popKotaB, setPopKotaB] = useState(100000);
  const [jarakABKm, setJarakABKm] = useState(60);

  // 9. AUTH & FETCH DATA SUPABASE
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
      if (session) fetchAllData(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchAllData(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, []);

  const fetchAllData = async (userId) => {
    setSyncStatus('Memuat cloud...');
    try {
      const [
        logsRes, tasksRes, jadwalRes, eventsRes, subRes,
        fcRes, latRes, notesRes
      ] = await Promise.all([
        supabase.from('study_logs').select('*').order('created_at', { ascending: false }),
        supabase.from('daily_tasks').select('*').order('created_at', { ascending: true }),
        supabase.from('jadwal_mingguan').select('*').order('jam_mulai', { ascending: true }),
        supabase.from('osn_events').select('*').order('tanggal_target', { ascending: true }),
        supabase.from('silabus_progress').select('*'),
        supabase.from('flashcards').select('*').order('next_review', { ascending: true }),
        supabase.from('riwayat_latihan').select('*').order('created_at', { ascending: false }),
        supabase.from('materi_notes').select('*').order('created_at', { ascending: false }),
      ]);

      if (logsRes.data) setLogs(logsRes.data);
      if (tasksRes.data) setTasks(tasksRes.data);
      if (jadwalRes.data) setJadwalMingguan(jadwalRes.data);
      if (subRes.data) setSubmateriDone(subRes.data);
      if (latRes.data) setRiwayatLatihan(latRes.data);
      if (notesRes.data) setMateriNotes(notesRes.data);

      if (eventsRes.data && eventsRes.data.length > 0) {
        setEventsOsn(eventsRes.data);
      } else if (userId) {
        const initEvents = DEFAULT_EVENTS.map(ev => ({ ...ev, user_id: userId }));
        const { data: inserted } = await supabase.from('osn_events').insert(initEvents).select();
        if (inserted) setEventsOsn(inserted);
        else setEventsOsn(DEFAULT_EVENTS.map((ev, i) => ({ ...ev, id: `local-ev-${i}` })));
      }

      if (fcRes.data && fcRes.data.length > 0) {
        setFlashcards(fcRes.data);
      } else if (userId) {
        const todayStr = getLocalDateStr();
        const initCards = STARTER_FLASHCARDS.map(c => ({
          ...c,
          user_id: userId,
          ease_factor: 2.5,
          interval_days: 0,
          next_review: todayStr
        }));
        const { data: insertedFc } = await supabase.from('flashcards').insert(initCards).select();
        if (insertedFc) setFlashcards(insertedFc);
      }

if (userId) {
        const { data: settingsData } = await supabase
          .from('user_settings')
          .select('gemini_api_key')
          .eq('user_id', userId)
          .maybeSingle();

        if (settingsData?.gemini_api_key) {
          setGeminiApiKey(settingsData.gemini_api_key);
          localStorage.setItem('lokapeta_gemini_key', settingsData.gemini_api_key);
        }
      }
      
      const nowStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setSyncStatus(`Tersimpan ${nowStr}`);
    } catch (err) {
      console.error('Error fetching:', err);
      setSyncStatus('Mode Offline');
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    if (authMode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setAuthError('Email atau kata sandi salah.');
    } else {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) setAuthError(error.message);
      else setAuthSuccess('Akun berhasil dibuat! Silakan masuk.');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  // 10. HITUNG STREAK HARIAN
  const computeStreakDays = () => {
    const activeDates = new Set(logs.filter(l => (l.durasi_menit || 0) > 0).map(l => l.tanggal));
    if (activeDates.size === 0) return 0;

    let streak = 0;
    const cursor = new Date();
    const todayKey = getLocalDateStr(cursor);
    if (!activeDates.has(todayKey)) {
      cursor.setDate(cursor.getDate() - 1);
      if (!activeDates.has(getLocalDateStr(cursor))) return 0;
    }

    while (activeDates.has(getLocalDateStr(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  };

  const streakDays = computeStreakDays();
  const streakInfo = getStreakTier(streakDays);

  // 11. STATISTIK UMUM, LEVEL & BADGES (LENCANA PENCAPAIAN)
  const totalMenit = logs.reduce((acc, log) => acc + (log.durasi_menit || 0), 0);
  const totalJam = (totalMenit / 60).toFixed(1);
  const totalFlashReviewed = Object.values(flashDailyLog).reduce(
    (acc, day) => acc + (day.baru || 0) + (day.ulang || 0),
    0
  );
  const flashXpBonus = Math.floor(totalFlashReviewed / 10) * 15;
  const tasksXpBonus = tasks.filter(t => t.selesai).length * 50;
  const zoneQuizXpBonus = zoneQuizClaimed.length * 30;
  const mistakeXpBonus = mistakes.filter(m => m.paham).length * 25;

  const safeXp =
    (totalMenit * 10) +
    (submateriDone.length * 50) +
    riwayatLatihan.reduce((a, b) => a + (b.skor * 20), 0) +
    (tryoutList.length * 100) +
    tasksXpBonus +
    flashXpBonus +
    zoneQuizXpBonus +
    mistakeXpBonus;

  const currentPangkat = PANGKAT_LIST.find(p => safeXp >= p.min && safeXp <= p.max) || PANGKAT_LIST[0];
  const nextPangkat = PANGKAT_LIST.find(p => p.lvl === currentPangkat.lvl + 1) || currentPangkat;
  const xpProgressPercent = currentPangkat.lvl === 12
    ? 100
    : Math.min(100, Math.round(((safeXp - currentPangkat.min) / (nextPangkat.min - currentPangkat.min)) * 100));

  const BADGES_ACHIEVEMENTS = [
    {
      id: 'first_step',
      nama: 'Langkah Perintis',
      deskripsi: 'Selesaikan sesi belajar pertama',
      unlocked: logs.length >= 1,
      progress: `${Math.min(1, logs.length)}/1 sesi`,
      color: 'from-amber-400 to-orange-500'
    },
    {
      id: 'streak_3',
      nama: 'Api Konsisten',
      deskripsi: 'Pertahankan streak belajar 3 hari berturut-turut',
      unlocked: streakDays >= 3,
      progress: `${Math.min(3, streakDays)}/3 hari`,
      color: 'from-rose-500 to-orange-500'
    },
    {
      id: 'streak_7',
      nama: 'Penjelajah Sepekan',
      deskripsi: 'Streak belajar 7 hari tanpa putus',
      unlocked: streakDays >= 7,
      progress: `${Math.min(7, streakDays)}/7 hari`,
      color: 'from-pink-500 to-purple-600'
    },
    {
      id: 'hours_10',
      nama: 'Maraton 10 Jam',
      deskripsi: 'Kumpulkan total 10 jam fokus belajar',
      unlocked: totalMenit >= 600,
      progress: `${Math.min(10, Number(totalJam))}/10 jam`,
      color: 'from-emerald-400 to-teal-600'
    },
    {
      id: 'submateri_15',
      nama: 'Pemeta Silabus',
      deskripsi: 'Tuntaskan 15 submateri OSN Geografi',
      unlocked: submateriDone.length >= 15,
      progress: `${Math.min(15, submateriDone.length)}/15 bab`,
      color: 'from-sky-400 to-blue-600'
    },
    {
      id: 'flash_20',
      nama: 'Memori Geospasial',
      deskripsi: 'Pelajari minimal 20 flashcard aktif',
      unlocked: flashcards.filter(c => (c.interval_days || 0) > 0).length >= 20,
      progress: `${Math.min(20, flashcards.filter(c => (c.interval_days || 0) > 0).length)}/20 kartu`,
      color: 'from-violet-500 to-indigo-600'
    },
    {
      id: 'tryout_1',
      nama: 'Uji Medan OSN',
      deskripsi: 'Catat hasil tryout OSN pertamamu',
      unlocked: tryoutList.length >= 1,
      progress: `${Math.min(1, tryoutList.length)}/1 tryout`,
      color: 'from-fuchsia-500 to-pink-600'
    },
    {
      id: 'xp_5000',
      nama: 'Kandidat Medalis',
      deskripsi: 'Capai 5.000 XP (Penjelajah Geosfer)',
      unlocked: safeXp >= 5000,
      progress: `${Math.min(5000, safeXp)}/5.000 XP`,
      color: 'from-amber-500 to-yellow-500'
    }
  ];
  const unlockedBadgesCount = BADGES_ACHIEVEMENTS.filter(b => b.unlocked).length;

 // 12. RENDER & DOWNLOAD KARTU PROGRES PNG (STORY IG 9:16 & FEEDS IG 4:5)
  const handleDownloadSharePng = async () => {
    const isFeeds = shareRatio === 'feeds';
    const canvas = document.createElement('canvas');
    const W = 1080;
    const H = isFeeds ? 1350 : 1920; // 1080x1350 (Feeds IG 4:5) atau 1080x1920 (Story IG 9:16)
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const activePresetObj = BG_PRESETS.find((p) => p.id === shareCardTheme);
    const resolvedBgUrl =
      shareCardTheme === 'aktif'
        ? customBgDataUrl || BG_PRESETS.find((p) => p.id === bgTheme)?.url || ''
        : activePresetObj?.url || '';

    // 1. Background Dasar
    if (shareCardDark) {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#090d1f');
      grad.addColorStop(0.5, '#191438');
      grad.addColorStop(1, '#0b1829');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    } else {
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#fce7f3');
      grad.addColorStop(0.5, '#e0f2fe');
      grad.addColorStop(1, '#d1fae5');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Gambar Latar Belakang (Foto Upload / Preset)
    if (resolvedBgUrl) {
      try {
        const bgImg = await new Promise((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = resolvedBgUrl;
        });

        const scale = Math.max(W / bgImg.width, H / bgImg.height);
        const drawW = bgImg.width * scale;
        const drawH = bgImg.height * scale;
        const offsetX = (W - drawW) / 2;
        const offsetY = (H - drawH) / 2;
        ctx.drawImage(bgImg, offsetX, offsetY, drawW, drawH);

        ctx.fillStyle = shareCardDark ? 'rgba(15, 23, 42, 0.52)' : 'rgba(255, 255, 255, 0.38)';
        ctx.fillRect(0, 0, W, H);
      } catch (err) {
        console.warn('Gagal memuat gambar latar ke kanvas:', err);
      }
    }

    // Garis Kontur Dekoratif
    ctx.strokeStyle = shareCardDark ? 'rgba(255,255,255,0.06)' : 'rgba(236,72,153,0.12)';
    ctx.lineWidth = 3;
    for (let r = 160; r <= 900; r += 130) {
      ctx.beginPath();
      ctx.arc(W * 0.85, H * 0.14, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    const textPrimary = shareCardDark ? '#f8fafc' : '#1e1b2e';
    const textMuted = shareCardDark ? '#94a3b8' : '#64748b';
    const glassFill = shareCardDark ? 'rgba(30, 41, 59, 0.78)' : 'rgba(255, 255, 255, 0.84)';
    const glassStroke = shareCardDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.96)';

    const roundRect = (x, y, w, h, rad) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, rad);
      ctx.fillStyle = glassFill;
      ctx.fill();
      ctx.strokeStyle = glassStroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    };

    // Data Real-Time Sinkron 100%
    const todayMins = logs.filter(l => l.tanggal === getLocalDateStr()).reduce((a, b) => a + (b.durasi_menit || 0), 0);
    const tH = Math.floor(todayMins / 60);
    const tM = todayMins % 60;
    const unlockedZonesCount = EXPEDITION_ZONES.filter((z) => safeXp >= z.minXp).length;
    const completedTasksCount = tasks.filter(t => t.selesai).length;
    const totalTasksCount = tasks.length;

    // Header
    const topY = isFeeds ? 85 : 125;
    ctx.fillStyle = '#ec4899';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('LOKAPETA • OSN GEOGRAFI', 75, topY);

    ctx.fillStyle = textMuted;
    ctx.font = '600 24px monospace';
    ctx.fillText(`06°12'S 106°49'E • ${new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}`, 75, topY + 42);

    ctx.fillStyle = textPrimary;
    ctx.font = '900 54px sans-serif';
    ctx.fillText(explorerName || 'Penjelajah OSN', 75, topY + 115);

    ctx.fillStyle = '#ec4899';
    ctx.font = '800 26px monospace';
    ctx.fillText(`LVL ${currentPangkat.lvl} • ${currentPangkat.nama} • ${safeXp.toLocaleString('id-ID')} XP`, 75, topY + 160);

    // Kotak 1: Fokus Belajar Hari Ini & Streak
    const box1Y = isFeeds ? 290 : 350;
    const box1H = isFeeds ? 225 : 260;
    roundRect(65, box1Y, W - 130, box1H, 40);

    ctx.fillStyle = textMuted;
    ctx.font = '700 24px sans-serif';
    ctx.fillText('FOKUS BELAJAR HARI INI', 110, box1Y + 55);

    ctx.fillStyle = textPrimary;
    ctx.font = '900 78px monospace';
    ctx.fillText(`${tH}j ${tM}m`, 110, box1Y + 145);

    ctx.fillStyle = textMuted;
    ctx.font = '600 24px sans-serif';
    ctx.fillText(`Total: ${totalJam} Jam • Zona ${unlockedZonesCount}/12 (${currentPangkat.elevasi})`, 110, box1Y + 195);

    ctx.fillStyle = streakInfo.c1;
    ctx.font = '900 52px sans-serif';
    ctx.fillText(`🔥 ${streakDays} Hari`, W - 365, box1Y + 125);
    ctx.fillStyle = textMuted;
    ctx.font = '700 23px sans-serif';
    ctx.fillText(streakInfo.label, W - 365, box1Y + 168);

    // Kotak 2: Proporsi Sektor Hari Ini
    const box2Y = isFeeds ? 545 : 650;
    const box2H = isFeeds ? 360 : 520;
    roundRect(65, box2Y, W - 130, box2H, 40);

    ctx.fillStyle = textPrimary;
    ctx.font = '800 30px sans-serif';
    ctx.fillText('Proporsi Sektor Hari Ini', 110, box2Y + 60);

    const cx = 285;
    const cy = box2Y + (isFeeds ? 210 : 275);
    const rad = isFeeds ? 105 : 140;
    ctx.lineWidth = isFeeds ? 34 : 42;
    ctx.strokeStyle = shareCardDark ? 'rgba(255,255,255,0.12)' : 'rgba(148,163,184,0.25)';
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();

    const todayBreakdown = SILABUS_LENGKAP.map(m => ({
      ...m,
      menit: logs.filter(l => l.tanggal === getLocalDateStr() && l.kode_materi === m.kode).reduce((a, b) => a + (b.durasi_menit || 0), 0)
    })).filter(m => m.menit > 0);

    let startAng = -Math.PI / 2;
    todayBreakdown.forEach(item => {
      const slice = (item.menit / (todayMins || 1)) * Math.PI * 2;
      ctx.strokeStyle = item.color;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, startAng, startAng + slice);
      ctx.stroke();
      startAng += slice;
    });

    ctx.fillStyle = textPrimary;
    ctx.font = '900 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${todayMins}m`, cx, cy + 12);
    ctx.textAlign = 'left';

    if (todayBreakdown.length === 0) {
      ctx.fillStyle = textMuted;
      ctx.font = '600 25px sans-serif';
      ctx.fillText('Belum ada sesi tercatat hari ini.', 465, cy + 8);
    } else {
      const maxSectors = isFeeds ? 4 : 6;
      const stepY = isFeeds ? 48 : 56;
      todayBreakdown.slice(0, maxSectors).forEach((item, idx) => {
        const ly = box2Y + (isFeeds ? 130 : 145) + idx * stepY;
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(475, ly - 8, 11, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = textPrimary;
        ctx.font = '700 24px sans-serif';
        const shortName = item.nama.length > 22 ? item.nama.slice(0, 22) + '…' : item.nama;
        ctx.fillText(`Bab ${item.kode} (${shortName}): ${item.menit}m`, 502, ly);
      });
    }

    // Kotak 3: Target Misi Hari Ini
    const box3Y = isFeeds ? 935 : 1210;
    const box3H = isFeeds ? 310 : 520;
    roundRect(65, box3Y, W - 130, box3H, 40);

    ctx.fillStyle = textPrimary;
    ctx.font = '800 30px sans-serif';
    ctx.fillText(`Target Misi Hari Ini (${completedTasksCount}/${totalTasksCount})`, 110, box3Y + 60);

    if (tasks.length === 0) {
      ctx.fillStyle = textMuted;
      ctx.font = '600 25px sans-serif';
      ctx.fillText('• Fokus memperdalam konsep & latihan soal OSN Geografi.', 110, box3Y + 125);
    } else {
      const maxTasks = isFeeds ? 3 : 6;
      const taskStep = isFeeds ? 52 : 58;
      tasks.slice(0, maxTasks).forEach((t, idx) => {
        const ty = box3Y + 125 + idx * taskStep;
        ctx.fillStyle = t.selesai ? '#10b981' : '#ec4899';
        ctx.font = '800 25px monospace';
        ctx.fillText(`${t.selesai ? '✓' : '○'} [${t.kode_materi}]`, 110, ty);

        ctx.fillStyle = textPrimary;
        ctx.font = '600 25px sans-serif';
        const titleShort = t.judul.length > 34 ? t.judul.slice(0, 34) + '...' : t.judul;
        ctx.fillText(titleShort, 245, ty);
      });
    }

    // Footer Watermark
    ctx.fillStyle = textMuted;
    ctx.font = '700 22px monospace';
    ctx.fillText(`Generated by LokaPeta • ${isFeeds ? 'IG Feeds 4:5' : 'IG Story 9:16'}`, 75, H - 45);

    const link = document.createElement('a');
    link.download = `LokaPeta_${isFeeds ? 'FeedsIG_4x5' : 'StoryIG_9x16'}_${getLocalDateStr()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // 13. LOGIKA TIMER, POMODORO 25/5/15 WARNA & VIBES + CUSTOM COUNTDOWN
  const applyCustomCountdown = (minVal, secVal) => {
    const m = Math.max(0, Math.min(600, Number(minVal) || 0));
    const s = Math.max(0, Math.min(59, Number(secVal) || 0));
    const total = m * 60 + s;
    setCountdownInputMin(m);
    setCountdownInputSec(s);
    setIsRunning(false);
    setSeconds(total > 0 ? total : 60);
  };

  const switchTimerMode = (newMode) => {
    setIsRunning(false);
    setTimerMode(newMode);
    if (newMode === 'stopwatch') {
      setSeconds(0);
    } else if (newMode === 'countdown') {
      const total = countdownInputMin * 60 + countdownInputSec;
      setSeconds(total > 0 ? total : 45 * 60);
    } else if (newMode === 'pomodoro') {
      setPomoPhase('focus');
      setSeconds(pomoFocusMin * 60);
    }
  };

  const saveStudySession = async (durasiMenit, catatanText) => {
    const topikFinal = sessionTopicNote.trim() || catatanText || 'Sesi belajar fokus';
    const isOsn = studyCategory === 'OSN';
    const materiObj = SILABUS_LENGKAP.find(m => m.kode === selectedKode);
    const labelMapel = isOsn
      ? `${selectedKode} - ${materiObj ? materiObj.nama : 'Geografi Umum'}`
      : selectedSchoolMapel;
    const tanggal = getLocalDateStr();
    const waktuStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    // Simpan ke Riwayat Belajar lokal (OSN & School)
    const newHistoryItem = {
      id: Date.now(),
      kategori: studyCategory,
      mapel: labelMapel,
      keterangan: topikFinal,
      durasi_menit: durasiMenit,
      tanggal,
      waktu: waktuStr,
    };
    setSchoolStudyLogs(prev => [newHistoryItem, ...prev]);

    // Tetap simpan ke Supabase study_logs agar XP, Streak & Kalender tetap jalan
    if (session?.user) {
      const { data } = await supabase.from('study_logs').insert([{
        user_id: session.user.id,
        kode_materi: isOsn ? selectedKode : 'SCH',
        nama_materi: labelMapel,
        durasi_menit: durasiMenit,
        catatan: isOsn ? topikFinal : `[School] ${selectedSchoolMapel} — ${topikFinal}`,
        tanggal
      }]).select();
      if (data) setLogs(prev => [data[0], ...prev]);
    }

    setSessionTopicNote('');
  };

  const handleTimerComplete = async () => {
    setIsRunning(false);
    if (timerMode === 'countdown') {
      const totalDetik = countdownInputMin * 60 + countdownInputSec;
      const durasiMenit = Math.max(1, Math.round(totalDetik / 60));
      await saveStudySession(durasiMenit, `Target hitung mundur (${durasiMenit} mnt) selesai`);
      alert(`Target ${durasiMenit} menit selesai! Tersimpan ke log.`);
      setSeconds(totalDetik);
    } else if (timerMode === 'pomodoro') {
      if (pomoPhase === 'focus') {
        const nextCount = pomoCycleCount + 1;
        await saveStudySession(pomoFocusMin, `Sesi Pomodoro Fokus #${nextCount}`);
        setPomoCycleCount(nextCount);
        if (nextCount % 4 === 0) {
          setPomoPhase('long_break');
          setSeconds(pomoLongBreakMin * 60);
          alert(`4 Siklus Fokus Selesai! Time for a Long Break (${pomoLongBreakMin} menit).`);
        } else {
          setPomoPhase('short_break');
          setSeconds(pomoBreakMin * 60);
          alert(`Sesi Fokus ${pomoFocusMin} menit selesai! Time to break (${pomoBreakMin} menit).`);
        }
      } else {
        setPomoPhase('focus');
        setSeconds(pomoFocusMin * 60);
        alert('Istirahat selesai! Time to focus kembali.');
      }
    }
  };

useEffect(() => {
    if (!isRunning) {
      timerStartRef.current = null;
      timerEndRef.current = null;
      return;
    }

    if (timerMode === 'stopwatch') {
      timerStartRef.current = Date.now() - seconds * 1000;
    } else {
      timerEndRef.current = Date.now() + seconds * 1000;
    }

    const tick = () => {
      if (timerMode === 'stopwatch') {
        const elapsed = Math.floor((Date.now() - timerStartRef.current) / 1000);
        setSeconds(elapsed);
      } else {
        const remaining = Math.max(0, Math.ceil((timerEndRef.current - Date.now()) / 1000));
        setSeconds(remaining);
        if (remaining <= 0) {
          handleTimerComplete();
        }
      }
    };

    const interval = setInterval(tick, 500);
    const onVisibilityChange = () => {
      if (!document.hidden) tick();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isRunning, timerMode, pomoPhase]);
  
  const skipPomodoroPhase = () => {
    setIsRunning(false);
    if (pomoPhase === 'focus') {
      setPomoPhase('short_break');
      setSeconds(pomoBreakMin * 60);
    } else if (pomoPhase === 'short_break') {
      setPomoPhase('long_break');
      setSeconds(pomoLongBreakMin * 60);
    } else {
      setPomoPhase('focus');
      setSeconds(pomoFocusMin * 60);
    }
  };

  const handleStopAndSave = async () => {
    setIsRunning(false);
    let elapsedSec = 0;
    if (timerMode === 'stopwatch') {
      elapsedSec = seconds;
    } else if (timerMode === 'countdown') {
      const totalAwal = countdownInputMin * 60 + countdownInputSec;
      elapsedSec = totalAwal - seconds;
    } else if (timerMode === 'pomodoro' && pomoPhase === 'focus') {
      elapsedSec = (pomoFocusMin * 60) - seconds;
    }

    const durasiMenit = Math.round(elapsedSec / 60);
    if (durasiMenit < 1) {
      alert('Minimal 1 menit untuk dicatat ke log belajar.');
      return;
    }
    await saveStudySession(durasiMenit, `Sesi ${timerMode} (${durasiMenit} menit)`);
    if (timerMode === 'stopwatch') setSeconds(0);
    else if (timerMode === 'countdown') setSeconds(countdownInputMin * 60 + countdownInputSec);
    else setSeconds(pomoFocusMin * 60);
  };

  const handleManualLog = async (e) => {
    e.preventDefault();
    const durasi = parseInt(manualMenit, 10);
    if (!durasi || durasi <= 0) return;
    await saveStudySession(durasi, manualCatatan || 'Input sesi manual');
    setManualMenit('');
    setManualCatatan('');
  };

  const formatTime = (totalSecs) => {
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Konfigurasi Vibes & Warna Tiap Fase Pomodoro
  const getPomodoroVibe = () => {
    if (pomoPhase === 'short_break') {
      return {
        badge: 'SHORT BREAK • 5 MENIT',
        headline: 'Time to break!',
        subtext: 'Tarik napas dalam, minum air putih, dan istirahatkan mata sejenak.',
        cardTint: darkMode
          ? 'bg-emerald-950/60 border-emerald-400/35 shadow-[0_12px_40px_rgba(16,185,129,0.28)]'
          : 'bg-emerald-50/75 border-emerald-300/90 shadow-[0_12px_36px_rgba(16,185,129,0.18)]',
        timerColor: darkMode ? 'text-emerald-300' : 'text-emerald-700',
        btnGrad: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold shadow-[0_8px_24px_rgba(16,185,129,0.35)]',
        pillColor: 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/30',
      };
    }
    if (pomoPhase === 'long_break') {
      return {
        badge: 'LONG BREAK • 15 MENIT',
        headline: 'Time for a long break!',
        subtext: 'Kerja bagus! Isi ulang energi, jalan santai, atau camilan sehat dulu.',
        cardTint: darkMode
          ? 'bg-indigo-950/65 border-indigo-400/35 shadow-[0_12px_40px_rgba(99,102,241,0.32)]'
          : 'bg-indigo-50/80 border-indigo-300/90 shadow-[0_12px_36px_rgba(99,102,241,0.2)]',
        timerColor: darkMode ? 'text-indigo-300' : 'text-indigo-700',
        btnGrad: 'bg-gradient-to-r from-indigo-500 via-blue-500 to-sky-500 text-white font-bold shadow-[0_8px_24px_rgba(99,102,241,0.35)]',
        pillColor: 'bg-indigo-500/20 text-indigo-500 border border-indigo-500/30',
      };
    }
    return {
      badge: 'SESI FOKUS • 25 MENIT',
      headline: 'Time to focus!',
      subtext: 'Singkirkan distraksi & selami konsep geografi secara mendalam.',
      cardTint: darkMode
        ? 'bg-rose-950/55 border-pink-400/35 shadow-[0_12px_40px_rgba(244,63,94,0.28)]'
        : 'bg-rose-50/75 border-pink-300/90 shadow-[0_12px_36px_rgba(244,63,94,0.18)]',
      timerColor: darkMode ? 'text-pink-300' : 'text-rose-600',
      btnGrad: 'bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 text-white font-bold shadow-[0_8px_24px_rgba(244,63,94,0.35)]',
      pillColor: 'bg-pink-500/20 text-pink-500 border border-pink-500/30',
    };
  };
  const pomoVibe = getPomodoroVibe();

  // 14. HANDLERS AGENDA, SCHEDULE, SILABUS, CATATAN
  const recordAutoMistake = ({ kode_materi, soal, jawaban_salah, jawaban_benar, catatan }) => {
    if (!soal) return;
    setMistakes((prev) => {
      const sudahAda = prev.some((m) => m.soal.trim().toLowerCase() === soal.trim().toLowerCase() && !m.paham);
      if (sudahAda) return prev;
      return [
        {
          id: Date.now() + Math.random(),
          tanggal: getLocalDateStr(),
          kode_materi: kode_materi || 'A',
          soal: soal.trim(),
          jawaban_salah: jawaban_salah || '',
          jawaban_benar: jawaban_benar || '',
          catatan: catatan || '',
          paham: false,
          sumber: 'Otomatis'
        },
        ...prev
      ];
    });
  };
  const handleAddMistake = (e) => {
    e.preventDefault();
    if (!mistakeForm.soal.trim()) return;
    const newItem = {
      id: Date.now(),
      tanggal: getLocalDateStr(),
      kode_materi: mistakeForm.kode_materi,
      soal: mistakeForm.soal.trim(),
      jawaban_salah: mistakeForm.jawaban_salah.trim(),
      jawaban_benar: mistakeForm.jawaban_benar.trim(),
      catatan: mistakeForm.catatan.trim(),
      paham: false
    };
    setMistakes(prev => [newItem, ...prev]);
    setMistakeForm({ ...mistakeForm, soal: '', jawaban_salah: '', jawaban_benar: '', catatan: '' });
  };

  const handleToggleMistakePaham = (id) => {
    setMistakes(prev => prev.map(m => m.id === id ? { ...m, paham: !m.paham } : m));
  };

  const handleDeleteMistake = (id) => {
    setMistakes(prev => prev.filter(m => m.id !== id));
  };

  const handleMistakeToFlashcard = (m) => {
    const newCard = {
      id: `fc-mistake-${Date.now()}`,
      kode: m.kode_materi,
      depan: `[Evaluasi Soal Bab ${m.kode_materi}] ${m.soal}`,
      belakang: `Jawaban Benar: ${m.jawaban_benar || '-'}\nKonsep Kunci: ${m.catatan || 'Perhatikan konsep dasar materi ini.'}`,
      box: 1,
      nextReview: getLocalDateStr()
    };
    if (typeof setCustomFlashcards === 'function') {
      setCustomFlashcards(prev => [newCard, ...prev]);
      alert('Berhasil diubah menjadi Flashcard! Cek di tab Flash.');
    } else {
      alert('Catat ke Flashcard: ' + newCard.depan);
    }
  };
const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const tempTask = {
      id: `temp-${Date.now()}`,
      judul: newTaskText.trim(),
      kode_materi: newTaskKode,
      jenis: newTaskRepeat,
      selesai: false,
      tanggal: getLocalDateStr()
    };
    setTasks(prev => [...prev, tempTask]);
    setNewTaskText('');

    if (session?.user) {
      const { data, error } = await supabase.from('daily_tasks').insert([{
        user_id: session.user.id,
        judul: tempTask.judul,
        kode_materi: tempTask.kode_materi,
        selesai: false
      }]).select();
      if (data && data[0]) {
        setTasks(prev => prev.map(t => t.id === tempTask.id ? data[0] : t));
      } else if (error) {
        console.error('Gagal simpan task ke Supabase:', error.message);
      }
    }
  };
  
  const toggleTask = async (task) => {
    const updated = !task.selesai;
    setTasks(tasks.map(t => t.id === task.id ? { ...t, selesai: updated } : t));
    await supabase.from('daily_tasks').update({ selesai: updated }).eq('id', task.id);
  };

  const deleteTask = async (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    await supabase.from('daily_tasks').delete().eq('id', id);
  };

  const handleAddJadwal = async (e) => {
    e.preventDefault();
    if (!session?.user) return;
    const materiObj = SILABUS_LENGKAP.find(m => m.kode === newJadwalKode);
    const { data } = await supabase.from('jadwal_mingguan').insert([{
      user_id: session.user.id,
      hari: selectedHari,
      kode_materi: newJadwalKode,
      nama_materi: materiObj ? materiObj.nama : '',
      jam_mulai: newJadwalJam,
      topik_fokus: newJadwalTopik || materiObj.nama,
      target_menit: 60
    }]).select();
    if (data) setJadwalMingguan([...jadwalMingguan, data[0]]);
    setNewJadwalTopik('');
  };

  const deleteJadwal = async (id) => {
    setJadwalMingguan(jadwalMingguan.filter(j => j.id !== id));
    await supabase.from('jadwal_mingguan').delete().eq('id', id);
  };

  const startEditEvent = (ev) => {
    setEditingEventId(ev.id);
    setEditEventTanggal(ev.tanggal_target);
  };

  const saveEditEvent = async (id) => {
    setEventsOsn(eventsOsn.map(ev => ev.id === id ? { ...ev, tanggal_target: editEventTanggal } : ev));
    setEditingEventId(null);
    if (!String(id).startsWith('local-')) {
      await supabase.from('osn_events').update({ tanggal_target: editEventTanggal }).eq('id', id);
    }
  };

const handleAddUpcomingTryout = (e) => {
    e.preventDefault();
    if (!upToNama.trim()) return;
    const item = {
      id: `up-${Date.now()}`,
      tipe: upToTipe,
      nama: upToNama.trim(),
      tanggal: upToTanggal,
      jam: upToJam,
      jamSelesai: upToJamSelesai,
      penyelenggara: upToPenyelenggara.trim() || (upToTipe === 'pelatihan' ? 'Pelatihan OSN' : 'Simulasi OSN'),
      mentor: upToMentor.trim()
    };
    setUpcomingTryouts(prev => [...prev, item].sort((a, b) => a.tanggal.localeCompare(b.tanggal)));
    setUpToNama('');
    setUpToPenyelenggara('');
    setUpToMentor('');
    setShowAddUpcomingTo(false);
  };
  const deleteUpcomingTryout = (id) => {
    setUpcomingTryouts(prev => prev.filter(t => t.id !== id));
  };

  const handleAddImportantDate = (e) => {
    e.preventDefault();
    if (!impDateTitle.trim()) return;
    setImportantDates(prev => [...prev, { id: `imp-${Date.now()}`, judul: impDateTitle.trim(), tanggal: impDateVal }]);
    setImpDateTitle('');
    setShowAddImportantModal(false);
  };

  const toggleSubmateri = async (kodeMateri, subJudul) => {
    if (!session?.user) return;
    const existing = submateriDone.find(s => s.kode_materi === kodeMateri && s.submateri_judul === subJudul);
    if (existing) {
      setSubmateriDone(submateriDone.filter(s => s.id !== existing.id));
      await supabase.from('silabus_progress').delete().eq('id', existing.id);
    } else {
      const { data } = await supabase.from('silabus_progress').insert([{
        user_id: session.user.id,
        kode_materi: kodeMateri,
        submateri_judul: subJudul,
        selesai: true
      }]).select();
      if (data) setSubmateriDone([...submateriDone, data[0]]);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !session?.user) return;
    const { data } = await supabase.from('materi_notes').insert([{
      user_id: session.user.id,
      kode_materi: activeNoteKode,
      judul: noteTitle,
      url_referensi: '',
      ringkasan: noteSummary
    }]).select();
    if (data) setMateriNotes([data[0], ...materiNotes]);
    setNoteTitle('');
    setNoteSummary('');
  };

  const deleteNote = async (id) => {
    setMateriNotes(materiNotes.filter(n => n.id !== id));
    await supabase.from('materi_notes').delete().eq('id', id);
  };

  // 15. HANDLER MENU SCORES (TRYOUT & PREDIKSI)
  const handleAddTryout = (e) => {
    e.preventDefault();
    const skorNum = parseFloat(toSkorTotal);
    const skala = Number(toSkalaMax) || 100;
    if (isNaN(skorNum) || skorNum < 0 || skorNum > skala) {
      alert(`Masukkan skor valid antara 0 sampai ${skala}.`);
      return;
    }
    const normalizedScore = Math.round((skorNum / skala) * 1000) / 10;
    const subtestsClean = {};
    SILABUS_LENGKAP.forEach((m) => {
      const val = parseFloat(toSubtestScores[m.kode]);
      if (!isNaN(val) && val >= 0) {
        subtestsClean[m.kode] = Math.min(100, Math.round((val / skala) * 100));
      }
    });

    const newItem = {
      id: Date.now(),
      nama: toNama.trim() || `Tryout OSN #${tryoutList.length + 1}`,
      sumber: toSumber,
      tanggal: toTanggal,
      skorAsli: skorNum,
      skalaMax: skala,
      skor: normalizedScore,
      subtests: subtestsClean
    };

    const updated = [...tryoutList, newItem].sort((a, b) => a.tanggal.localeCompare(b.tanggal));
    setTryoutList(updated);
    setToNama('');
    setToSkorTotal('');
    setToSubtestScores({});
    setShowAddTryout(false);
  };

  const deleteTryout = (id) => {
    setTryoutList(tryoutList.filter(t => t.id !== id));
  };

  const skorHistory = tryoutList.length > 0
    ? tryoutList.map(t => t.skor)
    : [...riwayatLatihan].reverse().map(r => Math.round((r.skor / (r.total_soal || 10)) * 100));

  const nTryout = skorHistory.length;
  const skorTerakhir = nTryout > 0 ? skorHistory[nTryout - 1] : 0;
  const skorSebelumnya = nTryout > 1 ? skorHistory[nTryout - 2] : skorTerakhir;
  const selisihTerakhir = Math.round((skorTerakhir - skorSebelumnya) * 10) / 10;

  const last5Scores = skorHistory.slice(-5);
  const rataRata5 = last5Scores.length > 0
    ? Math.round((last5Scores.reduce((a, b) => a + b, 0) / last5Scores.length) * 10) / 10
    : 0;

  const skorTerbaik = nTryout > 0 ? Math.max(...skorHistory) : 0;
  const skorTerendah = nTryout > 0 ? Math.min(...skorHistory) : 0;

  let slopeTren = 0;
  let interceptTren = skorTerakhir;
  let stdDevResidual = 6.5;

  if (nTryout >= 2) {
    const xMean = (nTryout - 1) / 2;
    const yMean = skorHistory.reduce((a, b) => a + b, 0) / nTryout;
    let num = 0;
    let den = 0;
    for (let i = 0; i < nTryout; i++) {
      num += (i - xMean) * (skorHistory[i] - yMean);
      den += (i - xMean) * (i - xMean);
    }
    slopeTren = den !== 0 ? num / den : 0;
    interceptTren = yMean - slopeTren * xMean;
    const residuals = skorHistory.map((y, i) => y - (interceptTren + slopeTren * i));
    const variance = residuals.reduce((acc, r) => acc + r * r, 0) / nTryout;
    stdDevResidual = Math.max(2.5, Math.min(18, Math.sqrt(variance)));
  }

  const trenPerTryout = Math.round(slopeTren * 10) / 10;
  const rawNextPred = nTryout >= 2 ? interceptTren + slopeTren * nTryout : skorTerakhir;
  const prediksiNext = Math.max(0, Math.min(100, Math.round(rawNextPred * 10) / 10));
  const marginNext = Math.round(stdDevResidual * 10) / 10;

  const displayEventsOsn = eventsOsn.length > 0
    ? eventsOsn
    : DEFAULT_EVENTS.map((ev, i) => ({ ...ev, id: `local-ev-${i}` }));

  const nearestEvent = displayEventsOsn.find(ev => !getHitungMundur(ev.tanggal_target).lewat) || displayEventsOsn[0];
  const sisaHariOsn = nearestEvent ? getHitungMundur(nearestEvent.tanggal_target).hari : 90;
  const estimasiSisaTryout = Math.min(12, Math.max(1, Math.round(sisaHariOsn / 14)));
  const dampedSlope = slopeTren * 0.72;
  const rawHariH = nTryout >= 2 ? skorTerakhir + dampedSlope * estimasiSisaTryout : skorTerakhir;
  const proyeksiHariH = Math.max(0, Math.min(100, Math.round(rawHariH * 10) / 10));
  const marginHariH = Math.round((stdDevResidual * 1.35) * 10) / 10;

  const jarakKeTarget = Math.round((skorTerakhir - targetSkorOsn) * 10) / 10;
  const progresTargetPersen = Math.min(100, Math.max(0, Math.round((skorTerakhir / (targetSkorOsn || 100)) * 100)));
  const keyakinanPrediksi = nTryout >= 6 && stdDevResidual < 6 ? 'tinggi' : nTryout >= 3 ? 'sedang' : 'rendah';

  const last3 = skorHistory.slice(-3);
  const prev3 = skorHistory.slice(-6, -3);
  const avgLast3 = last3.length > 0 ? Math.round(last3.reduce((a, b) => a + b, 0) / last3.length) : 0;
  const avgPrev3 = prev3.length > 0 ? Math.round(prev3.reduce((a, b) => a + b, 0) / prev3.length) : avgLast3;

  let naikCount = 0;
  let turunCount = 0;
  for (let i = Math.max(1, nTryout - 6); i < nTryout; i++) {
    if (skorHistory[i] > skorHistory[i - 1]) naikCount++;
    else turunCount++;
  }

  const subtestAnalysis = SILABUS_LENGKAP.map((m) => {
    const series = tryoutList
      .map(t => t.subtests?.[m.kode])
      .filter(v => typeof v === 'number');
    const latest = series.length > 0 ? series[series.length - 1] : null;
    const prev = series.length > 1 ? series[series.length - 2] : latest;
    const delta = latest !== null && prev !== null ? Math.round(latest - prev) : 0;
    return { ...m, series, latest, delta };
  });

  const subtestsWithData = subtestAnalysis.filter(s => s.latest !== null);
  const subtestTerkuat = [...subtestsWithData].sort((a, b) => b.latest - a.latest)[0];
  const subtestTerlemah = [...subtestsWithData].sort((a, b) => a.latest - b.latest)[0];

  // 16. FLASHCARD ANKIDROID + KUIS HAFALAN
  const todayStr = getLocalDateStr();
  const filteredCards = fcFilterKode === 'SEMUA'
    ? flashcards
    : flashcards.filter(c => c.kode_materi === fcFilterKode);

  const kartuBaruList = filteredCards.filter(c => (c.interval_days || 0) === 0);
  const kartuUlangList = filteredCards.filter(c => (c.interval_days || 0) > 0 && (c.interval_days || 0) < 3 && c.next_review <= todayStr);
  const kartuJatuhTempoList = filteredCards.filter(c => (c.interval_days || 0) >= 3 && c.next_review <= todayStr);

  const dueCards = [
    ...kartuUlangList,
    ...kartuJatuhTempoList,
    ...kartuBaruList.slice(0, fcDailyLimit)
  ];

  const handleAddFlashcard = async (e) => {
    e.preventDefault();
    if (!newFcDepan.trim() || !newFcBelakang.trim() || !session?.user) return;
    const depanFormatted = newFcKategori !== 'Konsep' ? `[${newFcKategori}] ${newFcDepan.trim()}` : newFcDepan.trim();
    const { data } = await supabase.from('flashcards').insert([{
      user_id: session.user.id,
      kode_materi: newFcKode,
      depan: depanFormatted,
      belakang: newFcBelakang.trim(),
      ease_factor: 2.5,
      interval_days: 0,
      next_review: todayStr
    }]).select();
    if (data) setFlashcards([data[0], ...flashcards]);
    setNewFcDepan('');
    setNewFcBelakang('');
  };

  const deleteFlashcard = async (id) => {
    setFlashcards(flashcards.filter(c => c.id !== id));
    await supabase.from('flashcards').delete().eq('id', id);
  };

  const rateFlashcard = async (card, rating) => {
    let ease = card.ease_factor || 2.5;
    let interval = card.interval_days || 0;
    const isNew = interval === 0;

    if (rating === 'lagi') {
      interval = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (rating === 'sulit') {
      interval = interval === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      ease = Math.max(1.3, ease - 0.15);
    } else if (rating === 'baik') {
      interval = interval === 0 ? 1 : interval === 1 ? 3 : Math.round(interval * ease);
    } else if (rating === 'mudah') {
      interval = interval === 0 ? 4 : Math.round(interval * ease * 1.3);
      ease += 0.15;
    }

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + interval);
    const nextReviewStr = getLocalDateStr(nextDate);

    setFlashDailyLog(prev => {
      const curr = prev[todayStr] || { baru: 0, ulang: 0, benar: 0, lagi: 0 };
      return {
        ...prev,
        [todayStr]: {
          baru: curr.baru + (isNew ? 1 : 0),
          ulang: curr.ulang + (!isNew ? 1 : 0),
          benar: curr.benar + (rating !== 'lagi' ? 1 : 0),
          lagi: curr.lagi + (rating === 'lagi' ? 1 : 0),
        }
      };
    });

    setFlashcards(flashcards.map(c => c.id === card.id ? {
      ...c, ease_factor: ease, interval_days: interval, next_review: nextReviewStr
    } : c));
    setFcFlipped(false);
    setFcIndex(0);

    await supabase.from('flashcards').update({
      ease_factor: ease,
      interval_days: interval,
      next_review: nextReviewStr
    }).eq('id', card.id);
  };

  const startFlashcardQuiz = () => {
    const pool = fcQuizKode === 'SEMUA'
      ? flashcards
      : flashcards.filter(c => c.kode_materi === fcQuizKode);

    if (pool.length < 4) {
      alert('Minimal butuh 4 kartu di sektor ini untuk membuat pilihan ganda.');
      return;
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(fcQuizCount, pool.length));
    const built = shuffled.map((card) => {
      const uniqueDistractors = Array.from(
        new Set(
          flashcards
            .filter(other => other.id !== card.id && other.belakang !== card.belakang)
            .sort(() => Math.random() - 0.5)
            .map(d => d.belakang)
        )
      ).slice(0, 4);

      const allOptions = [card.belakang, ...uniqueDistractors].sort(() => Math.random() - 0.5);
      return {
        id: card.id,
        kode: card.kode_materi,
        tanya: card.depan,
        opsi: allOptions,
        jawaban: allOptions.indexOf(card.belakang)
      };
    });

    setFcQuizQuestions(built);
    setFcQuizIdx(0);
    setFcQuizSelected(null);
    setFcQuizScore(0);
    setFcQuizDone(false);
    setFcQuizActive(true);
  };

  // 17. LATIHAN SOAL & AI TUTOR
  const startQuiz = () => {
    const pool = quizFilterKode === 'SEMUA'
      ? BANK_SOAL_OSN
      : BANK_SOAL_OSN.filter(s => s.kode === quizFilterKode);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled);
    setQuizCurrentIdx(0);
    setQuizSelectedOpt(null);
    setQuizAnswers([]);
    setQuizFinished(false);
    setQuizStarted(true);
  };

  const handleQuizAnswer = (optIdx) => {
    if (quizSelectedOpt !== null) return;
    setQuizSelectedOpt(optIdx);
    const currentQ = quizQuestions[quizCurrentIdx];
    const isCorrect = optIdx === currentQ.jawaban;
    setQuizAnswers([...quizAnswers, { q: currentQ, chosen: optIdx, isCorrect }]);
  };

  const nextQuizQuestion = async () => {
    if (quizCurrentIdx + 1 < quizQuestions.length) {
      setQuizCurrentIdx(quizCurrentIdx + 1);
      setQuizSelectedOpt(null);
    } else {
      setQuizFinished(true);
      const skor = quizAnswers.filter(a => a.isCorrect).length;
      if (session?.user) {
        const { data } = await supabase.from('riwayat_latihan').insert([{
          user_id: session.user.id,
          kode_materi: quizFilterKode,
          skor: skor,
          total_soal: quizQuestions.length
        }]).select();
        if (data) setRiwayatLatihan([data[0], ...riwayatLatihan]);
      }
    }
  };

  const saveGeminiKey = async (e) => {
    e.preventDefault();
    const cleanKey = geminiApiKey.trim();
    localStorage.setItem('lokapeta_gemini_key', cleanKey);
    setShowApiModal(false);

    if (session?.user && cleanKey) {
      await supabase.from('user_settings').upsert({
        user_id: session.user.id,
        gemini_api_key: cleanKey,
        updated_at: new Date().toISOString()
      });
    }
  };

  const sendChatToAI = async (e) => {
    e.preventDefault();
    if ((!chatInput.trim() && !chatAttachment) || chatLoading) return;

    const userText = chatInput.trim() || (chatAttachment ? `Tolong bantu analisis lampiran ini (${chatAttachment.name}).` : '');
    const attachedNow = chatAttachment;

    const newUserMsg = {
      role: 'user',
      text: userText,
      attachmentName: attachedNow?.name || null,
      attachmentPreview: attachedNow?.isImage ? attachedNow.previewUrl : null,
      modeUsed: tutorSocraticMode ? 'Tutor' : 'Langsung'
    };

    const updatedHistory = [...chatMessages, newUserMsg];

    setChatSessions(prev => prev.map(s => {
      if (s.id !== currentChatSession.id) return s;
      const autoTitle = s.messages.length <= 1 ? userText.slice(0, 34) + (userText.length > 34 ? '...' : '') : s.judul;
      return { ...s, judul: autoTitle, updatedAt: new Date().toISOString(), messages: updatedHistory };
    }));

    setChatInput('');
    setChatAttachment(null);
    setChatLoading(true);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);

    try {
      const apiKey = geminiApiKey.trim() || import.meta.env.VITE_GEMINI_API_KEY;
      let replyText = '';

      if (apiKey) {
        const modeInstruction = tutorSocraticMode
          ? `ATURAN MODE TUTOR AKTIF (WAJIB):
1. JANGAN langsung memberikan jawaban akhir atau hasil hitung akhir!
2. Bimbing siswa langkah demi langkah (Socratic Tutoring): pecah masalah menjadi Langkah 1, Langkah 2, dst.
3. Pada balasan ini, jelaskan konsep dasarnya, tuliskan rumus yang relevan, berikan Langkah 1 secara jelas, lalu ajukan 1 pertanyaan pancingan kecil agar siswa mencoba menghitung/menjawab Langkah 1 terlebih dahulu.
4. Jika siswa sudah menjawab langkah sebelumnya pada chat riwayat, evaluasi jawaban siswa (apresiasi jika benar, koreksi lembut jika keliru) lalu lanjutkan ke langkah berikutnya.`
          : `ATURAN MODE PENJELASAN LENGKAP AKTIF:
Berikan pembahasan tuntas, sistematis, lengkap dengan konsep geografi, rumus, langkah perhitungan, dan kesimpulan akhir yang jelas.`;

        const formatInstruction = `ATURAN FORMAT TAMPILAN (SANGAT PENTING):
- Gunakan Bahasa Indonesia yang ramah, cerdas, dan terstruktur.
- Jika membuat tabel perbandingan, pastikan setiap baris tabel ditulis dalam SATU BARIS tunggal (JANGAN menekan Enter/newline di dalam sel tabel!) dengan format Markdown standar:
| Kolom 1 | Kolom 2 |
| --- | --- |
| Isi 1 | Isi 2 |
- Gunakan bullet points (- ) atau nomor urut (1. ) untuk poin-poin penjelasan, serta **teks tebal** untuk istilah kunci.`;

        const systemInstruction = `Kamu adalah AI Tutor khusus Olimpiade Sains Nasional (OSN) Geografi SMA di platform LokaPeta.\n${modeInstruction}\n${formatInstruction}`;

        const contentsPayload = updatedHistory.slice(-8).map((msg, idx, arr) => {
          const isLast = idx === arr.length - 1;
          const parts = [];
          if (isLast && attachedNow?.textContent) {
            parts.push({ text: `[Isi File Lampiran: ${attachedNow.name}]\n${attachedNow.textContent}\n\nPertanyaan Siswa: ${msg.text}` });
          } else {
            parts.push({ text: msg.text });
          }
          if (isLast && attachedNow?.isImage && attachedNow?.base64Data) {
            parts.push({
              inlineData: {
                mimeType: attachedNow.mimeType,
                data: attachedNow.base64Data
              }
            });
          }
          return {
            role: msg.role === 'ai' ? 'model' : 'user',
            parts
          };
        });

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: systemInstruction }] },
            contents: contentsPayload
          })
        });
        const data = await res.json();
        replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Maaf, API Gemini tidak mengembalikan jawaban. Pastikan API Key valid.';
      } else {
        const q = userText.toLowerCase();
        if (tutorSocraticMode) {
          if (q.includes('kontur') || q.includes('lereng') || q.includes('skala') || q.includes('ci')) {
            replyText = '### Langkah 1: Menentukan Contour Interval (CI)\n\nKita bedah pelan-pelan ya! Untuk menghitung kemiringan lereng di peta topografi RBI, kita butuh dua data: **beda tinggi (ΔE)** dan **jarak mendatar sebenarnya (ΔX)**.\n\nRumus: CI = (1 ÷ 2000) × Penyebut Skala Peta\n\n- **Langkah 1:** Coba cek berapa **skala peta** pada soalmu, lalu hitung nilai **CI (dalam meter)** terlebih dahulu!\n- **Langkah 2:** Hitung jarak sebenarnya di lapangan (`Jarak Peta × Skala`, ubah ke meter).\n\nKetik hasil hitungan **CI** dan **jarak lapangan** versi kamu di bawah, nanti kita lanjut ke Langkah 3!';
          } else {
            replyText = `### Mode Tutor Aktif: Mari Kita Bedah Bertahap!\n\nPertanyaanmu tentang **"${userText}"** sangat menarik untuk persiapan OSN Geografi.\n\n1. **Identifikasi Variabel:** Tuliskan dulu besaran atau fakta wilayah apa saja yang sudah diketahui dari soal.\n2. **Tentukan Konsep / Rumus:** Kira-kira konsep geografi fisik atau manusia mana yang paling berkaitan dengan soal ini?\n\nCoba tuliskan langkah awalamu dulu di bawah! *(Tips: Klik tombol **API Key** di kanan atas untuk menghubungkan Google Gemini gratis sehingga fitur analisis foto/file & bimbingan cerdas aktif 100%).*`;
          }
        } else {
          replyText = `### Pembahasan Ringkas OSN Geografi\n\n| Aspek | Kondisi A (El Niño / Hulu) | Kondisi B (La Niña / Hilir) |\n| --- | --- | --- |\n| Karakteristik Utama | Tekanan udara tinggi, curah hujan berkurang | Tekanan udara rendah, curah hujan meningkat |\n| Dampak Spasial | Kekeringan & risiko kebakaran lahan | Banjir & tanah longsor di lereng curam |\n\n*(Hubungkan **Gemini API Key** gratis di tombol **API Key** kanan atas agar AI dapat menjawab semua soal OSN & membaca gambar secara penuh!)*`;
        }
      }

      setChatSessions(prev => prev.map(s => {
        if (s.id !== currentChatSession.id) return s;
        return {
          ...s,
          updatedAt: new Date().toISOString(),
          messages: [...updatedHistory, { role: 'ai', text: replyText }]
        };
      }));
    } catch {
      setChatSessions(prev => prev.map(s => {
        if (s.id !== currentChatSession.id) return s;
        return {
          ...s,
          messages: [...updatedHistory, { role: 'ai', text: 'Gagal terhubung ke server AI. Periksa koneksi internet atau API Key kamu.' }]
        };
      }));
    }
    setChatLoading(false);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  // 18. PERHITUNGAN SILABUS, DONUT & KALENDER
  const jamPerMateri = SILABUS_LENGKAP.map(m => {
    const menitMateri = logs.filter(l => l.kode_materi === m.kode).reduce((acc, l) => acc + l.durasi_menit, 0);
    const jam = +(menitMateri / 60).toFixed(1);
    const subTotal = m.submateri.length;
    const subSelesai = submateriDone.filter(s => s.kode_materi === m.kode).length;
    const persen = Math.min(100, Math.round((jam / m.targetJam) * 100));
    return { ...m, jam, persen, subTotal, subSelesai };
  });

  const nowObj = new Date();
  const filteredDonutLogs = logs.filter((l) => {
    if (donutFilter === 'hari_ini') return l.tanggal === todayStr;
    if (donutFilter === 'minggu') {
      const d = new Date(`${l.tanggal}T00:00:00`);
      return (nowObj - d) <= 7 * 24 * 60 * 60 * 1000;
    }
    if (donutFilter === 'bulan') {
      return l.tanggal?.startsWith(todayStr.slice(0, 7));
    }
    return true;
  });

  const donutTotalMenit = filteredDonutLogs.reduce((a, b) => a + (b.durasi_menit || 0), 0);
  const donutSegments = SILABUS_LENGKAP.map((m) => ({
    ...m,
    menit: filteredDonutLogs.filter(l => l.kode_materi === m.kode).reduce((a, b) => a + (b.durasi_menit || 0), 0)
  })).filter(s => s.menit > 0).sort((a, b) => b.menit - a.menit);

  const todayLogs = logs.filter(l => l.tanggal === todayStr);
  const todayTotalMenit = todayLogs.reduce((a, b) => a + (b.durasi_menit || 0), 0);
  const todayDonutSegments = SILABUS_LENGKAP.map((m) => ({
    ...m,
    menit: todayLogs.filter(l => l.kode_materi === m.kode).reduce((a, b) => a + (b.durasi_menit || 0), 0)
  })).filter(s => s.menit > 0).sort((a, b) => b.menit - a.menit);

  const calYear = calendarMonthDate.getFullYear();
  const calMonth = calendarMonthDate.getMonth();
  const firstDayWeekday = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const menitByDateMap = {};
  logs.forEach((l) => {
    if (l.tanggal) menitByDateMap[l.tanggal] = (menitByDateMap[l.tanggal] || 0) + (l.durasi_menit || 0);
  });

  const getHeatmapColor = (mins) => {
    if (!mins || mins <= 0) return darkMode ? 'bg-white/[0.04] text-slate-400' : 'bg-white/40 text-slate-500';
    if (mins < 20) return 'bg-pink-300/45 text-pink-900 dark:text-pink-100';
    if (mins < 60) return 'bg-pink-400/65 text-white';
    if (mins < 120) return 'bg-rose-500/80 text-white';
    if (mins < 240) return 'bg-fuchsia-600/90 text-white';
    return 'bg-gradient-to-br from-pink-500 to-amber-500 text-white shadow-sm';
  };

  const activeMateri = SILABUS_LENGKAP.find(m => m.kode === selectedKode);
  const activeBgObj = BG_PRESETS.find(b => b.id === bgTheme) || BG_PRESETS[0];
  const activeBgUrl = bgTheme === 'custom' ? customBgDataUrl : activeBgObj.url;

  const fcTodayStat = flashDailyLog[todayStr] || { baru: 0, ulang: 0, benar: 0, lagi: 0 };
  const last14DaysChart = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const key = getLocalDateStr(d);
    const stat = flashDailyLog[key] || { benar: 0, lagi: 0 };
    return { dayLabel: d.getDate(), benar: stat.benar, lagi: stat.lagi, total: stat.benar + stat.lagi };
  });
  const maxBar14 = Math.max(10, ...last14DaysChart.map(d => d.total));

  const last7Total = last14DaysChart.slice(-7).reduce((a, b) => a + b.total, 0);
  const last7Benar = last14DaysChart.slice(-7).reduce((a, b) => a + b.benar, 0);
  const retensi7Hari = last7Total > 0 ? Math.round((last7Benar / last7Total) * 100) : 100;

  // 19. STYLING TRUE iOS LIQUID GLASS — VIBES BERBEDA ANTARA LIGHT MODE & DARK MODE
  const glassCard = darkMode
    ? 'bg-[#10162b]/65 backdrop-blur-2xl border border-cyan-400/15 shadow-[0_12px_40px_rgba(2,6,23,0.65),inset_0_1px_1px_rgba(125,211,252,0.18)] rounded-[30px]'
    : 'bg-white/60 backdrop-blur-2xl border border-white/95 shadow-[0_12px_36px_rgba(219,39,119,0.10),inset_0_1.5px_1px_rgba(255,255,255,1)] rounded-[30px]';

  const glassSubCard = darkMode
    ? 'bg-slate-900/55 backdrop-blur-xl border border-indigo-400/15 shadow-[inset_0_1px_0_rgba(148,163,184,0.12)] rounded-2xl'
    : 'bg-white/75 backdrop-blur-xl border border-white/95 shadow-[0_4px_16px_rgba(236,72,153,0.06),inset_0_1px_0_rgba(255,255,255,1)] rounded-2xl';

  const glassPillGroup = darkMode
    ? 'bg-slate-950/60 backdrop-blur-xl border border-cyan-400/15 p-1.5 rounded-full shadow-inner'
    : 'bg-white/70 backdrop-blur-xl border border-white/95 p-1.5 rounded-full shadow-[0_4px_20px_rgba(219,39,119,0.08),inset_0_1px_1px_rgba(255,255,255,1)]';

  const glassInput = darkMode
    ? 'bg-slate-900/75 border border-cyan-400/20 text-slate-100 placeholder-slate-400 focus:border-cyan-400 focus:bg-slate-900 rounded-2xl'
    : 'bg-white/90 border border-pink-200/80 text-[#1e1b2e] placeholder-slate-400 focus:border-pink-500 focus:bg-white rounded-2xl shadow-sm';

  const primaryGradBtn = darkMode
    ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 hover:brightness-110 text-white font-bold shadow-[0_8px_24px_rgba(6,182,212,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)] active:scale-[0.98] transition-all'
    : 'bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:brightness-105 text-white font-bold shadow-[0_8px_24px_rgba(244,63,94,0.32),inset_0_1px_1px_rgba(255,255,255,0.55)] active:scale-[0.98] transition-all';

  const getDynamicAuroraBg = () => {
    if (activeTab === 'timer' && timerMode === 'pomodoro') {
      if (pomoPhase === 'short_break') {
        return darkMode
          ? 'radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.38) 0%, transparent 52%), radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.34) 0%, transparent 52%)'
          : 'radial-gradient(circle at 20% 20%, rgba(167, 243, 208, 0.92) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(186, 230, 253, 0.92) 0%, transparent 55%)';
      }
      if (pomoPhase === 'long_break') {
        return darkMode
          ? 'radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.42) 0%, transparent 52%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.35) 0%, transparent 52%)'
          : 'radial-gradient(circle at 20% 20%, rgba(199, 210, 254, 0.94) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(221, 214, 254, 0.94) 0%, transparent 55%)';
      }
      return darkMode
        ? 'radial-gradient(circle at 20% 20%, rgba(244, 63, 94, 0.36) 0%, transparent 52%), radial-gradient(circle at 80% 80%, rgba(249, 115, 22, 0.28) 0%, transparent 52%)'
        : 'radial-gradient(circle at 20% 20%, rgba(254, 205, 211, 0.92) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(254, 215, 170, 0.9) 0%, transparent 55%)';
    }
    return darkMode
      ? `radial-gradient(circle at 12% 16%, rgba(6, 182, 212, 0.26) 0%, transparent 44%),
         radial-gradient(circle at 86% 14%, rgba(99, 102, 241, 0.28) 0%, transparent 46%),
         radial-gradient(circle at 75% 84%, rgba(16, 185, 129, 0.20) 0%, transparent 46%),
         radial-gradient(circle at 22% 85%, rgba(56, 189, 248, 0.20) 0%, transparent 42%),
         repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 34px, rgba(56,189,248,0.035) 35px, transparent 36px)`
      : `radial-gradient(circle at 10% 15%, rgba(251, 207, 232, 0.85) 0%, transparent 48%),
         radial-gradient(circle at 88% 12%, rgba(254, 215, 170, 0.78) 0%, transparent 46%),
         radial-gradient(circle at 80% 85%, rgba(245, 208, 254, 0.75) 0%, transparent 48%),
         radial-gradient(circle at 18% 82%, rgba(186, 230, 253, 0.76) 0%, transparent 46%),
         repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 34px, rgba(236,72,153,0.045) 35px, transparent 36px)`;
  };

  if (authLoading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${darkMode ? 'bg-[#060918] text-cyan-100' : 'bg-[#fff5f9] text-[#1e1b2e]'}`} style={{ backgroundImage: getDynamicAuroraBg() }}>
        <Compass className={`w-12 h-12 animate-spin mb-3 ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`} />
        <p className="font-mono text-xs tracking-widest uppercase font-bold">Mengkalibrasi Koordinat LokaPeta...</p>
      </div>
    );
  }

  // 20. HALAMAN LOGIN
  if (!session) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${darkMode ? 'bg-[#060918] text-slate-100' : 'bg-[#fff5f9] text-[#1e1b2e]'}`}
        style={{ backgroundImage: getDynamicAuroraBg() }}
      >
        <div className={`w-full max-w-md p-8 ${glassCard}`}>
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl text-white shadow-lg ${darkMode ? 'bg-gradient-to-br from-cyan-500 to-indigo-600' : 'bg-gradient-to-br from-pink-500 via-rose-500 to-amber-400'}`}>
                <Compass className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight">LokaPeta</h1>
                <p className={`text-[11px] font-mono font-bold ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}>06°12'S 106°49'E • OSN GEOGRAFI</p>
              </div>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className={`p-2.5 rounded-full transition ${glassSubCard}`}>
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>

          <div className={`flex mb-6 ${glassPillGroup}`}>
            <button onClick={() => { setAuthMode('login'); setAuthError(''); }} className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${authMode === 'login' ? primaryGradBtn : 'opacity-70'}`}>Masuk</button>
            <button onClick={() => { setAuthMode('register'); setAuthError(''); }} className={`flex-1 py-2 text-xs font-bold rounded-full transition-all ${authMode === 'register' ? primaryGradBtn : 'opacity-70'}`}>Daftar Baru</button>
          </div>

          {authError && <div className="mb-4 p-3 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-500 text-xs font-semibold">{authError}</div>}
          {authSuccess && <div className="mb-4 p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-semibold">{authSuccess}</div>}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 opacity-75">Email Peserta</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className={`w-full px-4 py-3 text-sm outline-none transition ${glassInput}`} />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5 opacity-75">Kata Sandi</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 6 karakter" className={`w-full px-4 py-3 text-sm outline-none transition ${glassInput}`} />
            </div>
            <button type="submit" className={`w-full py-3.5 rounded-full text-sm mt-2 ${primaryGradBtn}`}>
              {authMode === 'login' ? 'Masuk ke LokaPeta' : 'Buat Akun Sekarang'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 21. DASHBOARD UTAMA LIQUID GLASS
  const scheduleHariList = jadwalMingguan.filter(j => j.hari === selectedHari);
  const scheduleTotalMins = scheduleHariList.reduce((acc, item) => acc + (item.target_menit || 60), 0);

  return (
    <div className={`min-h-screen relative transition-colors duration-500 pb-28 ${darkMode ? 'bg-[#060918] text-slate-100' : 'bg-[#fff5f9] text-[#1e1b2e]'}`}>
      {activeBgUrl ? (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img
            src={activeBgUrl}
            alt="Latar Geografi"
            className="w-full h-full object-cover scale-105 transition-all duration-500"
            style={{ filter: `blur(${bgBlurLevel}px)` }}
          />
          <div className={`absolute inset-0 transition-colors duration-500 ${darkMode ? 'bg-gradient-to-b from-[#060918]/80 via-[#090e24]/70 to-[#060918]/90' : 'bg-gradient-to-b from-white/40 via-pink-50/30 to-white/50'}`} />
        </div>
      ) : (
        <div className="fixed inset-0 z-0 pointer-events-none transition-all duration-700" style={{ backgroundImage: getDynamicAuroraBg() }} />
      )}

      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-5 space-y-5">
        <header className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm sm:text-base font-black tracking-tight">
              {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full ${glassSubCard}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {syncStatus}
            </span>
          </div>

          <div className="flex items-center gap-2 relative">
            <button
              onClick={() => setShowBgPicker(!showBgPicker)}
              title="Custom Wallpaper & Tingkat Blur"
              className={`p-2.5 rounded-full transition ${glassSubCard} ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}
            >
              <Palette className="w-4 h-4" />
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition ${glassSubCard}`}
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-rose-500" />}
              <span>{darkMode ? 'Light' : 'Dark'}</span>
            </button>

            <button onClick={handleLogout} title="Keluar" className={`p-2.5 rounded-full transition ${glassSubCard} opacity-80 hover:opacity-100`}>
              <LogOut className="w-4 h-4" />
            </button>

            {showBgPicker && (
              <div className={`absolute right-0 top-12 w-72 p-4 z-50 space-y-3 ${glassCard}`}>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black uppercase tracking-wider opacity-80">Custom Wallpaper Geografi</p>
                  <button onClick={() => setShowBgPicker(false)} className="opacity-60 hover:opacity-100"><X className="w-3.5 h-3.5" /></button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {BG_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setBgTheme(preset.id)}
                      className={`p-2 rounded-xl text-xs font-bold text-left border transition ${bgTheme === preset.id ? 'border-pink-500 bg-pink-500/20 text-pink-500' : 'border-transparent hover:bg-white/15'}`}
                    >
                      {preset.nama}
                    </button>
                  ))}
                </div>

                <input
                  ref={bgUploadInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleBgFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => bgUploadInputRef.current?.click()}
                  className={`w-full py-2.5 px-3 rounded-2xl text-xs flex items-center justify-center gap-2 ${primaryGradBtn}`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Foto Galeri Sendiri</span>
                </button>

                {customBgDataUrl && (
                  <button
                    type="button"
                    onClick={() => setBgTheme('custom')}
                    className={`w-full py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 ${glassSubCard} ${bgTheme === 'custom' ? 'text-pink-500 border-pink-400' : ''}`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Pakai Foto Galeri Tersimpan</span>
                  </button>
                )}

                <div className="pt-1 border-t border-slate-400/20">
                  <div className="flex justify-between text-[11px] font-bold mb-1">
                    <span>Tingkat Blur Wallpaper</span>
                    <span className="font-mono text-pink-500">{bgBlurLevel}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="20"
                    value={bgBlurLevel}
                    onChange={(e) => setBgBlurLevel(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </header>

        {/* TAB 0: MARKAS */}
        {activeTab === 'markas' && (
          <div className="space-y-4 animate-fadeIn">
            {/* 3 KARTU RINGKASAN ATAS */}
            <div className="grid grid-cols-3 gap-2.5">
              <div onClick={() => setActiveTab('jadwal')} className={`p-3.5 cursor-pointer hover:scale-[1.02] transition ${glassCard}`}>
                <p className="text-[10px] font-black uppercase tracking-wider opacity-65">Countdown</p>
                <p className={`text-xl sm:text-2xl font-black font-mono mt-1 ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}>
                  {sisaHariOsn} Hari
                </p>
                <p className="text-[10px] font-bold opacity-70 truncate mt-0.5">
                  {nearestEvent?.nama_event?.split(' ')[0] || 'OSN-S'}
                </p>
              </div>

              <div className={`p-3 flex flex-col items-center justify-center text-center relative overflow-hidden ${glassCard}`}>
                <TikTokStreakMascot days={streakDays} size={42} />
                <p className="text-sm sm:text-base font-black leading-tight mt-0.5">{streakDays} Hari</p>
                <p className="text-[9.5px] font-extrabold tracking-tight" style={{ color: streakInfo.c1 }}>
                  {streakInfo.label}
                </p>
              </div>

              <div className={`p-3.5 text-right ${glassCard}`}>
                <p className="text-[10px] font-black uppercase tracking-wider opacity-65">Total XP</p>
                <p className="text-xl sm:text-2xl font-black font-mono text-amber-500 mt-1 flex items-center justify-end gap-1">
                  <Zap className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0" />
                  <span>{safeXp.toLocaleString('id-ID')}</span>
                </p>
                <p className="text-[10px] font-bold opacity-70 mt-0.5">{totalJam}j total</p>
              </div>
            </div>

            {/* BANNER LEVEL & XP */}
            <div className={`p-4 sm:p-5 rounded-[30px] text-white shadow-lg relative overflow-hidden ${darkMode ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 border border-cyan-300/30' : 'bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 border border-white/60'}`}>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest opacity-90">
                  TINGKAT {currentPangkat.lvl}: {currentPangkat.nama} • {currentPangkat.elevasi}
                </span>
                <span className="text-[11px] font-mono font-black bg-black/20 px-2.5 py-0.5 rounded-full">
                  {xpProgressPercent}%
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2 flex-wrap my-1.5">
                <h3 className="text-lg sm:text-xl font-black tracking-tight">{currentPangkat.nama}</h3>
                <p className="text-xs sm:text-sm font-mono font-extrabold">
                  {safeXp.toLocaleString('id-ID')} / {currentPangkat.max.toLocaleString('id-ID')} XP
                </p>
              </div>
              <div className="w-full h-2.5 rounded-full bg-black/25 overflow-hidden mt-2">
                <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${xpProgressPercent}%` }} />
              </div>
            </div>

            {/* KARTU PETA KABUT EKSPEDISI (FOG OF WAR) */}
{(() => {
  const unlockedZones = EXPEDITION_ZONES.filter((z) => safeXp >= z.minXp);
  const nextZone = EXPEDITION_ZONES.find((z) => safeXp < z.minXp);
  const activeZone = selectedZone || unlockedZones[unlockedZones.length - 1];

  return (
    <>
      <div className="rounded-3xl p-5 backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-white/10 shadow-xl space-y-4">
      {/* Header Kartu */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
            Peta Ekspedisi • {unlockedZones.length}/{EXPEDITION_ZONES.length} Tersibak
          </p>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
            {activeZone.name}
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-500/15 text-pink-600 dark:text-pink-300 border border-pink-500/20">
          {activeZone.region}
        </span>
      </div>

      {/* Kanvas Peta Interaktif dengan Efek Kabut */}
      <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-gradient-to-br from-sky-900 via-indigo-950 to-slate-900 border border-white/15">
        {/* Grid Koordinat Kartografi */}
        <svg className="absolute inset-0 w-full h-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="geoGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38bdf8" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geoGrid)" />
          {/* Garis Rute Ekspedisi */}
          <polyline
            fill="none"
            stroke="#f472b6"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            points={EXPEDITION_ZONES.map((z) => `${z.x * 3.4},${z.y * 2.0}`).join(' ')}
          />
        </svg>

        {/* Label Zona Peta */}
        <span className="absolute top-2.5 left-3 text-[10px] font-semibold tracking-widest uppercase text-sky-300/60">
          Zona Ekspedisi Global (IGeO)
        </span>
        <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold tracking-widest uppercase text-emerald-300/60">
          Kepulauan Nusantara (OSN)
        </span>

        {/* Lapisan Kabut (Fog of War) menutupi area yang belum terbuka */}
        {nextZone && (
          <div
            className="absolute inset-x-0 top-0 pointer-events-none transition-all duration-700 backdrop-blur-[3px] bg-gradient-to-b from-slate-200/45 via-slate-300/30 to-transparent"
            style={{
              height: `${Math.max(15, 100 - (unlockedZones.length / EXPEDITION_ZONES.length) * 100)}%`
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-900/70 text-slate-200 border border-white/15 shadow">
                ☁️ Kabut Tebal • Butuh {nextZone.minXp.toLocaleString('id-ID')} XP untuk menyibak
              </span>
            </div>
          </div>
        )}

        {/* Titik Pin 12 Kawasan */}
        {EXPEDITION_ZONES.map((zone) => {
          const isUnlocked = safeXp >= zone.minXp;
          const isNext = nextZone && nextZone.id === zone.id;
          const isSelected = activeZone.id === zone.id;

          return (
            <button
              key={zone.id}
              type="button"
             onClick={() => { if (isUnlocked) { setSelectedZone(zone); setZoneQuizAnswer(null); } }}
              style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
              title={isUnlocked ? zone.name : `Terkunci (${zone.minXp} XP)`}
              className={`-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center rounded-full transition-all ${
                isUnlocked
                  ? isSelected
                    ? 'w-7 h-7 bg-amber-400 text-slate-950 ring-4 ring-amber-300/50 scale-110 z-20 font-black text-xs cursor-pointer'
                    : 'w-5 h-5 bg-pink-500 text-white hover:scale-110 z-10 text-[10px] font-bold cursor-pointer'
                  : isNext
                  ? 'w-5 h-5 bg-slate-700/90 text-amber-300 ring-2 ring-amber-400/70 animate-pulse z-10 text-[10px] cursor-not-allowed'
                  : 'w-4 h-4 bg-slate-800/80 text-slate-400 border border-white/20 text-[9px] cursor-not-allowed'
              }`}
            >
              {isUnlocked ? zone.id : '🔒'}
            </button>
          );
        })}
      </div>

      {/* Detail Field Notes Kawasan Terpilih */}
      <div className="rounded-2xl p-3.5 bg-white/50 dark:bg-slate-800/60 border border-white/30 dark:border-white/10 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            📍 {activeZone.location}
          </span>
          <span className="font-semibold text-pink-600 dark:text-pink-400">
            {activeZone.topic}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {activeZone.summary}
        </p>
        <div className="pt-1.5 mt-1 border-t border-slate-200/60 dark:border-white/10 text-[11px] font-medium text-amber-700 dark:text-amber-300">
          💡 <strong>Kunci OSN:</strong> {activeZone.keyConcept}
          <button
  type="button"
  onClick={() => {
    const wpUrl = EXPEDITION_WALLPAPERS[activeZone.id];
    if (wpUrl) {
      setCustomBgDataUrl(wpUrl);
      setBgTheme('custom');
      localStorage.setItem('lokapeta_custom_bg', wpUrl);
      localStorage.setItem('lokapeta_bg_theme', 'custom');
    }
  }}
  className="mt-2.5 w-full py-2 px-3 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow hover:opacity-95 transition flex items-center justify-center gap-1.5"
>
  🖼️ Pasang Wallpaper {activeZone.name}
</button>
        </div>
      </div>
      </div>

                    {activeZone && ZONE_QUIZZES[activeZone.id] && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-white/75 dark:bg-slate-800/75 border border-white/40 dark:border-white/10 space-y-2.5 text-left">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-black text-pink-500 uppercase tracking-wider">
                            🧭 Fakta &amp; Kuis Zona: {activeZone.name} (+30 XP)
                          </p>
                          {zoneQuizClaimed.includes(activeZone.id) && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/15 text-emerald-500">
                              ✓ +30 XP Diklaim
                            </span>
                          )}
                        </div>
                        <p className="text-xs leading-relaxed opacity-85">
                          {ZONE_QUIZZES[activeZone.id].fakta}
                        </p>
                        <p className="text-xs font-bold pt-0.5">
                          {ZONE_QUIZZES[activeZone.id].tanya}
                        </p>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {ZONE_QUIZZES[activeZone.id].opsi.map((opt, i) => {
                      const qData = ZONE_QUIZZES[activeZone.id];
                      const isCorrect = i === qData.benar;
                      const isPicked = zoneQuizAnswer === i;
                      const alreadyClaimed = zoneQuizClaimed.includes(activeZone.id);
                      const isLocked = alreadyClaimed || zoneQuizAttempted.includes(activeZone.id) || zoneQuizAnswer !== null;

                      return (
                        <button
                          key={i}
                          type="button"
                          disabled={isLocked}
                          onClick={() => {
                            if (isLocked) return;
                            setZoneQuizAnswer(i);
                            setZoneQuizAttempted((prev) =>
                              prev.includes(activeZone.id) ? prev : [...prev, activeZone.id]
                            );
                            if (isCorrect) {
                              setZoneQuizClaimed((prev) =>
                                prev.includes(activeZone.id) ? prev : [...prev, activeZone.id]
                              );
                            } else {
                              recordAutoMistake({
                                kode_materi: qData.kode || 'A',
                                soal: `[Kuis Zona ${activeZone.name}] ${qData.tanya}`,
                                jawaban_salah: qData.opsi[i],
                                jawaban_benar: qData.opsi[qData.benar],
                                catatan: qData.fakta
                              });
                            }
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition border ${
                            isLocked && isCorrect
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-600 dark:text-emerald-300 font-bold'
                              : isPicked && !isCorrect
                              ? 'bg-rose-500/20 border-rose-500 text-rose-500 font-bold'
                              : isLocked
                              ? 'border-slate-300/30 dark:border-white/10 opacity-55 cursor-not-allowed'
                              : 'border-slate-300/50 dark:border-white/15 hover:bg-pink-500/10 cursor-pointer'
                          }`}
                        >
                          {String.fromCharCode(65 + i)}. {opt}
                        </button>
                      );
                    })}
                  </div>
                  {!zoneQuizClaimed.includes(activeZone.id) &&
                    (zoneQuizAttempted.includes(activeZone.id) || zoneQuizAnswer !== null) && (
                      <p className="text-[11px] font-bold text-rose-500 pt-1">
                        ✗ Kesempatan 1x habis! Jawaban salahmu otomatis masuk ke Mistake Notebook (+25 XP saat dipahami).
                      </p>
                    )}
                </div>
              )}
  </>
);
})()}
            
            {/* KARTU D-DAY 4 TAHAP OSN (OSN-S, OSN-K, OSN-P, OSN) BISA DIEDIT */}
            <div className={`p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black flex items-center gap-1.5">
                    <Flag className={`w-4 h-4 ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`} />
                    <span>D-Day Tahapan OSN Geografi</span>
                  </h3>
                  <p className="text-[11px] opacity-70">Klik ikon pensil untuk menyesuaikan tanggal resmi</p>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500">
                  Editable
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {displayEventsOsn.map((ev) => {
                  const cd = getHitungMundur(ev.tanggal_target);
                  const shortCode = ev.nama_event.split(' ')[0];
                  return (
                    <div key={ev.id} className={`p-3 flex flex-col justify-between ${glassSubCard}`}>
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-xs font-black ${darkMode ? 'text-cyan-400' : 'text-pink-600'}`}>{shortCode}</span>
                        <button onClick={() => startEditEvent(ev)} title="Edit tanggal" className="opacity-60 hover:opacity-100 hover:text-pink-500 p-0.5">
                          <Pencil className="w-3 h-3" />
                        </button>
                      </div>

                      {editingEventId === ev.id ? (
                        <div className="mt-1.5 space-y-1">
                          <input
                            type="date"
                            value={editEventTanggal}
                            onChange={(e) => setEditEventTanggal(e.target.value)}
                            className={`w-full px-1.5 py-1 text-[10px] font-mono ${glassInput}`}
                          />
                          <button
                            onClick={() => saveEditEvent(ev.id)}
                            className="w-full py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold"
                          >
                            Simpan
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="text-lg font-black font-mono mt-1 leading-tight">
                            {cd.lewat ? 'Selesai' : `H-${cd.hari}`}
                          </p>
                          <p className="text-[9.5px] opacity-65 truncate mt-0.5">{ev.tanggal_target}</p>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* LENCANA & PENCAPAIAN (BADGES) */}
            <div className={`p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Medal className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-black">Lencana & Pencapaian</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-amber-500">
                    {unlockedBadgesCount}/{BADGES_ACHIEVEMENTS.length} Terbuka
                  </span>
                  <button
                    onClick={() => setShowAllBadges(!showAllBadges)}
                    className={`text-xs font-extrabold ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}
                  >
                    {showAllBadges ? 'Tutup' : 'Semua'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(showAllBadges ? BADGES_ACHIEVEMENTS : BADGES_ACHIEVEMENTS.slice(0, 4)).map((b) => (
                  <div
                    key={b.id}
                    className={`p-3 text-center transition ${glassSubCard} ${b.unlocked ? 'ring-1 ring-amber-400/50' : 'opacity-55 grayscale'}`}
                  >
                    <div className={`w-9 h-9 mx-auto rounded-2xl bg-gradient-to-br ${b.color} text-white flex items-center justify-center shadow mb-2`}>
                      {b.unlocked ? <Star className="w-4 h-4 fill-current" /> : <Award className="w-4 h-4" />}
                    </div>
                    <p className="text-[11px] font-black leading-tight">{b.nama}</p>
                    <p className="text-[9.5px] opacity-70 mt-0.5 line-clamp-2">{b.deskripsi}</p>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-black/10">
                      {b.unlocked ? '✓ Tercapai' : b.progress}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* GRAFIK RIWAYAT TRYOUT */}
            <div className={`p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black">Grafik Riwayat Tryout</h3>
                  <p className="text-[11px] opacity-70">
                    {nTryout > 0 ? `Terakhir: ${skorTerakhir} (${selisihTerakhir >= 0 ? `+${selisihTerakhir}` : selisihTerakhir})` : 'Belum ada data tryout'}
                  </p>
                </div>
                <button onClick={() => setActiveTab('scores')} className={`text-xs font-extrabold ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}>
                  Selengkapnya →
                </button>
              </div>

              {nTryout === 0 ? (
                <div className={`p-4 text-center text-xs opacity-70 ${glassSubCard}`}>
                  Input skor tryout di tab <strong>Scores</strong> untuk melihat kurva tren & prediksi Hari-H OSN!
                </div>
              ) : (
                <div className="pt-1">
                  <svg viewBox="0 0 320 95" className="w-full h-24 overflow-visible">
                    <defs>
                      <linearGradient id="toLineGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={darkMode ? '#22d3ee' : '#ec4899'} />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                    {(() => {
                      const pts = skorHistory.length === 1 ? [skorHistory[0], skorHistory[0]] : skorHistory;
                      const coords = pts.map((v, idx) => ({
                        x: 16 + (idx / (pts.length - 1)) * 288,
                        y: 78 - (v / 100) * 62,
                        val: v
                      }));
                      const d = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
                      return (
                        <>
                          <path d={d} fill="none" stroke="url(#toLineGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          {coords.map((p, i) => (
                            <g key={i}>
                              <circle cx={p.x} cy={p.y} r="4" fill={darkMode ? '#22d3ee' : '#ec4899'} />
                              <text x={p.x} y={p.y - 8} textAnchor="middle" fontSize="9" fontWeight="bold" fill={darkMode ? '#f8fafc' : '#1e1b2e'}>
                                {p.val}
                              </text>
                            </g>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              )}
            </div>

            {/* TARGET HARI INI RINGKASAN DI MARKAS */}
            <div className={`p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black">Target hari ini</h3>
                <span className="text-xs font-mono font-bold opacity-75">
                  {tasks.filter(t => t.selesai).length} dari {tasks.length} selesai
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${darkMode ? 'bg-cyan-400' : 'bg-pink-500'}`}
                  style={{ width: `${tasks.length > 0 ? Math.round((tasks.filter(t => t.selesai).length / tasks.length) * 100) : 0}%` }}
                />
              </div>
              {tasks.slice(0, 3).map(t => (
                <div key={t.id} onClick={() => toggleTask(t)} className={`p-3 flex items-center gap-2.5 cursor-pointer ${glassSubCard}`}>
                  {t.selesai ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : <Circle className="w-4 h-4 text-pink-500 shrink-0" />}
                  <span className={`text-xs font-bold flex-1 truncate ${t.selesai ? 'line-through opacity-50' : ''}`}>{t.judul}</span>
                  <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded bg-pink-500/15 text-pink-500">{t.kode_materi}</span>
                </div>
              ))}
              <button onClick={() => { setActiveTab('jadwal'); setScheduleSubTab('target'); }} className={`text-xs font-extrabold ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}>
                Atur di Schedule →
              </button>
            </div>

            {/* KALENDER AKTIVITAS HARIAN */}
            <div className={`p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black">Kalender Aktivitas Harian</h3>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => setCalendarMonthDate(new Date(calYear, calMonth - 1, 1))} className={`p-1.5 rounded-full ${glassSubCard}`}>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-extrabold min-w-[110px] text-center">
                    {calendarMonthDate.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                  </span>
                  <button onClick={() => setCalendarMonthDate(new Date(calYear, calMonth + 1, 1))} className={`p-1.5 rounded-full ${glassSubCard}`}>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black opacity-60">
                {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => <div key={d}>{d}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: firstDayWeekday }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const dayNum = i + 1;
                  const dateKey = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const mins = menitByDateMap[dateKey] || 0;
                  const jamLabel = mins >= 60 ? `${(mins / 60).toFixed(1)}j` : mins > 0 ? `${mins}m` : '';
                  return (
                    <div
                      key={dayNum}
                      className={`h-11 rounded-xl flex flex-col items-center justify-center border border-white/20 transition ${getHeatmapColor(mins)}`}
                    >
                      <span className="text-[11px] font-black leading-none">{dayNum}</span>
                      <span className="text-[8.5px] font-mono font-bold mt-0.5 leading-none">{jamLabel}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-1.5 pt-1 text-[10px] font-bold opacity-75">
                <span>0</span>
                <span className="w-3.5 h-3.5 rounded bg-white/40 border border-white/40" />
                <span>20m+</span>
                <span className="w-3.5 h-3.5 rounded bg-pink-300/60" />
                <span>1j+</span>
                <span className="w-3.5 h-3.5 rounded bg-pink-400/80" />
                <span>2j+</span>
                <span className="w-3.5 h-3.5 rounded bg-rose-500" />
                <span>4j+</span>
                <span className="w-3.5 h-3.5 rounded bg-gradient-to-br from-pink-500 to-amber-500" />
              </div>
            </div>

            {/* PROPORSI WAKTU PER SEKTOR */}
            <div className={`p-5 space-y-4 ${glassCard}`}>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-sm font-black">Proporsi Waktu Per Sektor</h3>
                <div className={`flex text-[10px] font-extrabold ${glassPillGroup}`}>
                  {[
                    { id: 'hari_ini', label: 'Hari Ini' },
                    { id: 'minggu', label: 'Minggu' },
                    { id: 'bulan', label: 'Bulan' },
                    { id: 'semua', label: 'Semua' },
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setDonutFilter(f.id)}
                      className={`px-2.5 py-1 rounded-full transition ${donutFilter === f.id ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-pink-500 text-white shadow') : 'opacity-70'}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-5">
                <DonutChartSVG items={donutSegments} totalMenit={donutTotalMenit} size={148} strokeWidth={22} darkMode={darkMode} />
                <div className="flex-1 w-full space-y-1.5 max-h-40 overflow-y-auto">
                  {donutSegments.length === 0 ? (
                    <p className="text-xs opacity-65 text-center sm:text-left">Belum ada durasi belajar pada rentang waktu ini.</p>
                  ) : (
                    donutSegments.map(seg => (
                      <div key={seg.kode} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: seg.color }} />
                          <span className="font-bold truncate">Bab {seg.kode} · {seg.nama}</span>
                        </div>
                        <span className="font-mono font-black text-[11px] shrink-0 ml-2">
                          {seg.menit}m ({Math.round((seg.menit / donutTotalMenit) * 100)}%)
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => { setShareCardDark(darkMode); setShowShareModal(true); }}
              className={`w-full py-4 px-6 rounded-full text-sm flex items-center justify-center gap-2.5 ${primaryGradBtn}`}
            >
              <Share2 className="w-4 h-4" />
              <span>Unduh Progres Belajar (Kartu 9:16)</span>
            </button>
          </div>
        )}

       {/* MODAL SHARE PNG INSTAGRAM (STORY 9:16 & FEEDS 4:5) */}
        {showShareModal && (() => {
          const todayMinsReal = logs
            .filter((l) => l.tanggal === getLocalDateStr())
            .reduce((a, b) => a + (b.durasi_menit || 0), 0);
          const unlockedCountReal = EXPEDITION_ZONES.filter((z) => safeXp >= z.minXp).length;
          const doneTasksReal = tasks.filter((t) => t.selesai).length;
          const totalTasksReal = tasks.length;
          const targetPctReal =
            totalTasksReal > 0
              ? Math.round((doneTasksReal / totalTasksReal) * 100)
              : Math.min(100, Math.round((todayMinsReal / 120) * 100));

          const activePresetObj = BG_PRESETS.find((p) => p.id === shareCardTheme);
          const resolvedShareBgUrl =
            shareCardTheme === 'aktif'
              ? customBgDataUrl || BG_PRESETS.find((p) => p.id === bgTheme)?.url || ''
              : activePresetObj?.url || '';

          const isFeeds = shareRatio === 'feeds';

          return (
            <div className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-md flex items-center justify-center p-3 overflow-y-auto">
              <div className={`w-full max-w-md p-5 rounded-3xl space-y-3 my-auto shadow-2xl ${glassCard}`}>
                {/* Header Modal */}
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-black tracking-tight">Unduh Progres Belajar</h3>
                  <button
                    onClick={() => setShowShareModal(false)}
                    className={`p-1.5 rounded-full transition hover:scale-105 ${glassSubCard}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Input Nama */}
                <input
                  type="text"
                  value={explorerName}
                  onChange={(e) => setExplorerName(e.target.value)}
                  placeholder="Nama Penjelajah OSN"
                  className={`w-full px-3.5 py-2 rounded-2xl text-sm font-bold outline-none border ${
                    darkMode
                      ? 'bg-slate-800/80 border-white/15 text-white'
                      : 'bg-white/85 border-slate-200 text-slate-900'
                  }`}
                />

                {/* Pilihan Ukuran Instagram: Story IG (9:16) vs Feeds IG (4:5) */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold opacity-80">Ukuran &amp; Rasio Instagram</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShareRatio('story')}
                      className={`py-2 px-3 rounded-2xl text-xs font-black transition flex flex-col items-center ${
                        shareRatio === 'story' ? 'bg-pink-500 text-white shadow' : glassSubCard
                      }`}
                    >
                      <span>📱 Story IG (9:16)</span>
                      <span className="text-[10px] font-mono opacity-80">1080 × 1920 px</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShareRatio('feeds')}
                      className={`py-2 px-3 rounded-2xl text-xs font-black transition flex flex-col items-center ${
                        shareRatio === 'feeds' ? 'bg-pink-500 text-white shadow' : glassSubCard
                      }`}
                    >
                      <span>🖼️ Feeds IG (4:5)</span>
                      <span className="text-[10px] font-mono opacity-80">1080 × 1350 px</span>
                    </button>
                  </div>
                </div>

                {/* Pilihan Tema & Latar Kartu */}
                <div className="space-y-2">
                  <p className="text-xs font-bold opacity-80">Tema &amp; Latar Kartu</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShareCardTheme('aktif')}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                        shareCardTheme === 'aktif'
                          ? 'bg-pink-500 text-white shadow'
                          : glassSubCard
                      }`}
                    >
                      🖼️ Latar Aktif {customBgDataUrl ? '(Foto Kamu)' : ''}
                    </button>
                    {BG_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setShareCardTheme(preset.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                          shareCardTheme === preset.id
                            ? 'bg-pink-500 text-white shadow'
                            : glassSubCard
                        }`}
                      >
                        {preset.nama}
                      </button>
                    ))}
                  </div>

                  {/* Toggle Gelap / Terang */}
                  <div className="flex gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => setShareCardDark(true)}
                      className={`px-3.5 py-1 rounded-full text-xs font-bold transition ${
                        shareCardDark ? 'bg-pink-500 text-white shadow' : glassSubCard
                      }`}
                    >
                      Gelap
                    </button>
                    <button
                      type="button"
                      onClick={() => setShareCardDark(false)}
                      className={`px-3.5 py-1 rounded-full text-xs font-bold transition ${
                        !shareCardDark ? 'bg-pink-500 text-white shadow' : glassSubCard
                      }`}
                    >
                      Terang
                    </button>
                  </div>
                </div>

                {/* PREVIEW KARTU REAL-TIME (MENYESUAIKAN RASIO 9:16 ATAU 4:5) */}
                <div className="flex justify-center">
                  <div
                    className={`relative rounded-3xl p-4 flex flex-col justify-between shadow-2xl border overflow-hidden transition-all bg-cover bg-center ${
                      isFeeds ? 'w-[300px] aspect-[4/5]' : 'w-[260px] aspect-[9/16]'
                    } ${
                      shareCardDark
                        ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white border-white/20'
                        : 'bg-gradient-to-br from-pink-100 via-sky-100 to-indigo-100 text-slate-900 border-white/80'
                    }`}
                    style={
                      resolvedShareBgUrl
                        ? {
                            backgroundImage: shareCardDark
                              ? `linear-gradient(to bottom, rgba(15,23,42,0.48), rgba(15,23,42,0.78)), url('${resolvedShareBgUrl}')`
                              : `linear-gradient(to bottom, rgba(255,255,255,0.38), rgba(255,255,255,0.55)), url('${resolvedShareBgUrl}')`
                          }
                        : undefined
                    }
                  >
                    {/* Header Kartu */}
                    <div className="flex items-start justify-between">
                      <div>
                        <p
                          className={`text-[8.5px] font-extrabold tracking-widest uppercase ${
                            shareCardDark ? 'text-pink-300' : 'text-pink-600'
                          }`}
                        >
                          PROGRES BELAJAR HARI INI
                        </p>
                        <h4 className="text-base font-black leading-tight truncate max-w-[155px]">
                          {explorerName || 'Penjelajah OSN'}
                        </h4>
                      </div>
                      <div className="text-right">
                        <p className="text-[8.5px] font-bold opacity-80">
                          {new Date().toLocaleDateString('id-ID', {
                            weekday: 'short',
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </p>
                        <p className="text-xs font-black mt-0.5">
                          🔥 {streakDays} hari
                        </p>
                      </div>
                    </div>

                    {/* Kotak 1: Total Waktu Belajar Hari Ini */}
                    <div
                      className={`rounded-2xl p-2.5 shadow-sm backdrop-blur-md ${
                        shareCardDark
                          ? 'bg-slate-900/80 border border-white/15 text-white'
                          : 'bg-white/88 border border-white text-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-0.5 gap-1">
                        <span className="text-[9.5px] font-bold opacity-70">Waktu belajar hari ini</span>
                        <span className="px-1.5 py-0.5 rounded-full text-[8px] font-extrabold bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 truncate">
                          Lvl {currentPangkat.lvl} • {currentPangkat.nama}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black text-pink-500">
                            {Math.floor(todayMinsReal / 60)}
                          </span>
                          <span className="text-[11px] font-bold opacity-75">jam</span>
                          <span className="text-xl font-black text-pink-500 ml-1">
                            {todayMinsReal % 60}
                          </span>
                          <span className="text-[11px] font-bold opacity-75">menit</span>
                        </div>
                        <span className="text-[9px] font-mono opacity-65">Total {totalJam}j</span>
                      </div>
                    </div>

                    {/* Kotak 2: Ringkasan Sektor OSN & Total XP */}
                    <div
                      className={`rounded-2xl p-2.5 shadow-sm backdrop-blur-md flex items-center justify-between gap-2.5 ${
                        shareCardDark
                          ? 'bg-slate-900/80 border border-white/15 text-white'
                          : 'bg-white/88 border border-white text-slate-900'
                      }`}
                    >
                      <div className="relative w-14 h-14 rounded-full flex items-center justify-center shrink-0 bg-gradient-to-tr from-pink-500 via-amber-400 to-sky-400 p-1.5">
                        <div
                          className={`w-full h-full rounded-full flex flex-col items-center justify-center ${
                            shareCardDark ? 'bg-slate-900' : 'bg-white'
                          }`}
                        >
                          <span className="text-xs font-black leading-none">{unlockedCountReal}</span>
                          <span className="text-[7.5px] font-bold opacity-65">zona</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-1 text-[9.5px]">
                        <div className="flex justify-between font-bold">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-pink-500 inline-block" /> Total XP
                          </span>
                          <span>{safeXp.toLocaleString('id-ID')} XP</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Kawasan
                          </span>
                          <span>{unlockedCountReal}/12</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-sky-400 inline-block" /> Elevasi
                          </span>
                          <span>{currentPangkat.elevasi}</span>
                        </div>
                      </div>
                    </div>

                    {/* Kotak 3: Target Hari Ini */}
                    <div
                      className={`rounded-2xl p-2.5 shadow-sm backdrop-blur-md space-y-1.5 ${
                        shareCardDark
                          ? 'bg-slate-900/80 border border-white/15 text-white'
                          : 'bg-white/88 border border-white text-slate-900'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[9.5px] font-bold">
                        <span>Target hari ini</span>
                        <span className="opacity-75">
                          {totalTasksReal > 0
                            ? `${doneTasksReal}/${totalTasksReal} selesai (${targetPctReal}%)`
                            : `${targetPctReal}% tercapai`}
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-pink-500 to-rose-400 transition-all"
                          style={{ width: `${targetPctReal}%` }}
                        />
                      </div>
                      <p className="text-[9.5px] font-semibold opacity-80 truncate">
                        {tasks[0]
                          ? `${tasks[0].selesai ? '✅' : '🎯'} [${tasks[0].kode_materi}] ${tasks[0].judul}`
                          : '✅ Fokus Persiapan OSN Geografi • LokaPeta'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tombol Unduh PNG */}
                <button
                  onClick={handleDownloadSharePng}
                  className={`w-full py-3.5 rounded-full text-xs font-black flex items-center justify-center gap-2 shadow-lg ${primaryGradBtn}`}
                >
                  <Download className="w-4 h-4" />
                  <span>
                    Unduh PNG ({shareRatio === 'feeds' ? 'Feeds IG 4:5 • 1080×1350' : 'Story IG 9:16 • 1080×1920'})
                  </span>
                </button>
              </div>
            </div>
          );
        })()}

        {/* TAB 1: TIMER & POMODORO (25 / 5 / 15 MENIT + BEDA WARNA & VIBES) */}
        {activeTab === 'timer' && (
          <div className="space-y-5 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">Sesi Belajar & Timer</h2>
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-500 border border-emerald-500/25">
                {currentPangkat.elevasi}
              </span>
            </div>

            <div className={`grid grid-cols-2 ${glassPillGroup}`}>
              <button
                onClick={() => switchTimerMode('stopwatch')}
                className={`py-2.5 text-xs font-extrabold rounded-full transition-all ${timerMode !== 'pomodoro' ? (darkMode ? 'bg-cyan-500 text-white shadow-md' : 'bg-white text-pink-600 shadow-md') : 'opacity-70'}`}
              >
                Timer Biasa
              </button>
              <button
                onClick={() => switchTimerMode('pomodoro')}
                className={`py-2.5 text-xs font-extrabold rounded-full transition-all ${timerMode === 'pomodoro' ? (darkMode ? 'bg-cyan-500 text-white shadow-md' : 'bg-white text-pink-600 shadow-md') : 'opacity-70'}`}
              >
                Pomodoro (25/5/15)
              </button>
            </div>

            {timerMode !== 'pomodoro' && (
              <div className={`grid grid-cols-3 ${glassPillGroup}`}>
                <button
                  onClick={() => switchTimerMode('stopwatch')}
                  className={`py-2 text-xs font-bold rounded-full transition-all ${timerMode === 'stopwatch' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
                >
                  Hitung Maju
                </button>
                <button
                  onClick={() => switchTimerMode('countdown')}
                  className={`py-2 text-xs font-bold rounded-full transition-all ${timerMode === 'countdown' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
                >
                  Hitung Mundur
                </button>
                <button
                  onClick={() => switchTimerMode('manual')}
                  className={`py-2 text-xs font-bold rounded-full transition-all ${timerMode === 'manual' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
                >
                  + Waktu Manual
                </button>
              </div>
            )}

            <div className={`p-6 sm:p-8 text-center relative overflow-hidden transition-all duration-500 backdrop-blur-2xl border rounded-[30px] ${timerMode === 'pomodoro' ? pomoVibe.cardTint : glassCard}`}>
              {timerMode === 'manual' ? (
                <form onSubmit={handleManualLog} className="max-w-sm mx-auto space-y-4 py-2 relative z-10">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-pink-500">Catat Sesi Belajar Manual</p>
                  <input
                    type="number"
                    min="1"
                    max="600"
                    required
                    value={manualMenit}
                    onChange={(e) => setManualMenit(e.target.value)}
                    placeholder="Durasi (menit), misal: 60"
                    className={`w-full px-4 py-3.5 text-center font-mono text-lg font-bold outline-none ${glassInput}`}
                  />
                  <input
                    type="text"
                    value={manualCatatan}
                    onChange={(e) => setManualCatatan(e.target.value)}
                    placeholder="Topik yang dipelajari (opsional)..."
                    className={`w-full px-4 py-3 text-sm outline-none ${glassInput}`}
                  />
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setStudyCategory('OSN')}
                      className={`py-2 rounded-2xl text-xs font-black transition ${
                        studyCategory === 'OSN'
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow'
                          : `${glassSubCard} opacity-75`
                      }`}
                    >
                      OSN ({SILABUS_LENGKAP.length} Materi)
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyCategory('SCHOOL')}
                      className={`py-2 rounded-2xl text-xs font-black transition ${
                        studyCategory === 'SCHOOL'
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow'
                          : `${glassSubCard} opacity-75`
                      }`}
                    >
                      School (Mapel)
                    </button>
                  </div>

                  {studyCategory === 'OSN' ? (
                    <>
                      <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                        {SILABUS_LENGKAP.map((m) => (
                          <button
                            type="button"
                            key={m.kode}
                            onClick={() => setSelectedKode(m.kode)}
                            className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${selectedKode === m.kode ? 'bg-gradient-to-tr from-pink-500 to-amber-400 text-white scale-110 shadow' : `${glassSubCard} opacity-75`}`}
                          >
                            {m.kode}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs font-semibold opacity-75">{activeMateri?.nama}</p>
                    </>
                  ) : (
                    <select
                      value={selectedSchoolMapel}
                      onChange={(e) => setSelectedSchoolMapel(e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold outline-none ${glassInput}`}
                    >
                      {MAPEL_SEKOLAH.map((mapel) => (
                        <option key={mapel} value={mapel} className="text-slate-900">
                          {mapel}
                        </option>
                      ))}
                    </select>
                  )}
                  <button type="submit" className={`w-full py-3.5 rounded-full text-sm ${primaryGradBtn}`}>
                    Simpan ke Log Belajar
                  </button>
                </form>
              ) : (
                <div className="relative z-10">
                  {timerMode === 'countdown' && (
                    <div className="space-y-2.5 mb-4">
                      <div className="flex flex-wrap items-center justify-center gap-1.5">
                        <span className="text-xs font-bold opacity-75 mr-1">Target Cepat:</span>
                        {[25, 45, 60, 90].map((m) => (
                          <button
                            key={m}
                            onClick={() => applyCustomCountdown(m, 0)}
                            className={`px-3 py-1 rounded-full text-xs font-extrabold transition ${countdownInputMin === m && countdownInputSec === 0 ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow' : glassSubCard}`}
                          >
                            {m}m
                          </button>
                        ))}
                      </div>

                      <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs ${glassSubCard}`}>
                        <span className="font-bold opacity-75">Atur Sendiri:</span>
                        <input
                          type="number"
                          min="0"
                          max="600"
                          disabled={isRunning}
                          value={countdownInputMin}
                          onChange={(e) => applyCustomCountdown(e.target.value, countdownInputSec)}
                          className="w-12 text-center font-mono font-black bg-transparent border-b border-pink-400 outline-none"
                        />
                        <span className="opacity-70 font-semibold">mnt</span>
                        <input
                          type="number"
                          min="0"
                          max="59"
                          disabled={isRunning}
                          value={countdownInputSec}
                          onChange={(e) => applyCustomCountdown(countdownInputMin, e.target.value)}
                          className="w-10 text-center font-mono font-black bg-transparent border-b border-pink-400 outline-none"
                        />
                        <span className="opacity-70 font-semibold">dtk</span>
                      </div>
                    </div>
                  )}

                  {timerMode === 'pomodoro' && (
                    <div className="space-y-3 mb-3">
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          onClick={() => { setIsRunning(false); setPomoPhase('focus'); setSeconds(pomoFocusMin * 60); }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${pomoPhase === 'focus' ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md scale-105' : glassSubCard}`}
                        >
                          Fokus ({pomoFocusMin}m)
                        </button>
                        <button
                          onClick={() => { setIsRunning(false); setPomoPhase('short_break'); setSeconds(pomoBreakMin * 60); }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${pomoPhase === 'short_break' ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md scale-105' : glassSubCard}`}
                        >
                          Short Break ({pomoBreakMin}m)
                        </button>
                        <button
                          onClick={() => { setIsRunning(false); setPomoPhase('long_break'); setSeconds(pomoLongBreakMin * 60); }}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition ${pomoPhase === 'long_break' ? 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md scale-105' : glassSubCard}`}
                        >
                          Long Break ({pomoLongBreakMin}m)
                        </button>
                      </div>

                      <div className="pt-1">
                        <span className={`inline-block text-[10px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-full ${pomoVibe.pillColor}`}>
                          {pomoVibe.badge} • Siklus #{pomoCycleCount + 1}
                        </span>
                        <h3 className={`text-xl sm:text-2xl font-black mt-2 tracking-tight ${pomoVibe.timerColor}`}>
                          {pomoVibe.headline}
                        </h3>
                        <p className="text-xs opacity-75 mt-0.5">{pomoVibe.subtext}</p>
                      </div>
                    </div>
                  )}

                  <div className={`font-mono text-5xl sm:text-7xl font-black tracking-tight my-3 select-none transition-colors ${timerMode === 'pomodoro' ? pomoVibe.timerColor : ''}`}>
                    {formatTime(seconds)}
                  </div>

                 {/* PILIH KATEGORI OSN / SCHOOL + MATERI + KETERANGAN */}
                  <div className="max-w-md mx-auto space-y-2.5 mb-5 text-left">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setStudyCategory('OSN')}
                        className={`py-2 rounded-2xl text-xs font-black transition ${
                          studyCategory === 'OSN'
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow'
                            : `${glassSubCard} opacity-75`
                        }`}
                      >
                        OSN (13 Materi)
                      </button>
                      <button
                        type="button"
                        onClick={() => setStudyCategory('SCHOOL')}
                        className={`py-2 rounded-2xl text-xs font-black transition ${
                          studyCategory === 'SCHOOL'
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow'
                            : `${glassSubCard} opacity-75`
                        }`}
                      >
                        School (Mapel)
                      </button>
                    </div>

                    {studyCategory === 'OSN' ? (
                      <select
                        value={selectedKode}
                        onChange={(e) => setSelectedKode(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold outline-none ${glassInput}`}
                      >
                        {SILABUS_LENGKAP.map((m) => (
                          <option key={m.kode} value={m.kode} className="text-slate-900">
                            {m.kode} — {m.nama}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <select
                        value={selectedSchoolMapel}
                        onChange={(e) => setSelectedSchoolMapel(e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-xs font-bold outline-none ${glassInput}`}
                      >
                        {MAPEL_SEKOLAH.map((mapel) => (
                          <option key={mapel} value={mapel} className="text-slate-900">
                            {mapel}
                          </option>
                        ))}
                      </select>
                    )}

                    <input
                      type="text"
                      value={sessionTopicNote}
                      onChange={(e) => setSessionTopicNote(e.target.value)}
                      placeholder="Lagi pelajari materi/bab apa? (misal: El Nino / Trigonometri)"
                      className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <button
                      onClick={() => setIsRunning(!isRunning)}
                      className={`w-full max-w-xs py-3.5 px-6 rounded-full text-sm flex items-center justify-center gap-2 ${timerMode === 'pomodoro' ? pomoVibe.btnGrad : primaryGradBtn}`}
                    >
                      {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                      <span>
                        {isRunning
                          ? 'Jeda Sesi'
                          : timerMode === 'pomodoro' && pomoPhase !== 'focus'
                          ? 'Mulai Istirahat'
                          : 'Mulai Fokus'}
                      </span>
                    </button>

                    {(seconds > 0 && timerMode === 'stopwatch') || isRunning ? (
                      <button
                        onClick={handleStopAndSave}
                        title="Selesai & Simpan ke Log"
                        className={`p-3.5 rounded-full text-emerald-500 hover:scale-105 transition ${glassSubCard}`}
                      >
                        <Square className="w-4 h-4 fill-current" />
                      </button>
                    ) : null}

                    {timerMode === 'pomodoro' && (
                      <button onClick={skipPomodoroPhase} title="Pindah Fase Pomodoro" className={`p-3.5 rounded-full transition ${glassSubCard}`}>
                        <SkipForward className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-base font-black">Target Tugas Sesi</h3>
                <span className="text-xs font-mono font-bold opacity-75">
                  {tasks.filter(t => t.selesai).length}/{tasks.length} selesai
                </span>
              </div>

              <div className={`p-5 space-y-3 ${glassCard}`}>
                <form onSubmit={handleAddTask} className="flex gap-2">
                  <select
                    value={newTaskKode}
                    onChange={(e) => setNewTaskKode(e.target.value)}
                    className={`px-3 py-2.5 text-xs font-extrabold outline-none ${glassInput}`}
                  >
                    {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">{m.kode}</option>)}
                  </select>
                  <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="Tambah target soal / bab hari ini..."
                    className={`flex-1 px-4 py-2.5 text-xs sm:text-sm outline-none ${glassInput}`}
                  />
                  <button type="submit" className={`p-2.5 rounded-2xl ${primaryGradBtn}`}>
                    <Plus className="w-4 h-4" />
                  </button>
                </form>

                {tasks.length === 0 ? (
                  <p className="text-center text-xs opacity-60 py-4">Belum ada target tugas. Tambahkan misi OSN pertamamu!</p>
                ) : (
                  <div className="space-y-2">
                    {tasks.map(t => (
                      <div key={t.id} className={`flex items-center justify-between p-3 ${glassSubCard}`}>
                        <button onClick={() => toggleTask(t)} className="flex items-center gap-3 text-left flex-1">
                          {t.selesai
                            ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            : <Circle className="w-4 h-4 text-pink-500 shrink-0" />}
                          <span className={`text-xs sm:text-sm font-medium ${t.selesai ? 'line-through opacity-50' : ''}`}>
                            <strong className="text-pink-500 font-mono mr-1.5">[{t.kode_materi}]</strong>
                            {t.judul}
                          </span>
                        </button>
                        <button onClick={() => deleteTask(t.id)} className="opacity-50 hover:text-rose-500 p-1">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
        
{/* RIWAYAT BELAJAR (OSN & SCHOOL) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-base font-black">Riwayat Belajar ({schoolStudyLogs.length})</h3>
                {schoolStudyLogs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Hapus semua riwayat belajar lokal?')) setSchoolStudyLogs([]);
                    }}
                    className="text-xs font-bold text-rose-500"
                  >
                    Hapus Semua
                  </button>
                )}
              </div>

              <div className={`p-5 space-y-2.5 ${glassCard}`}>
                {schoolStudyLogs.length === 0 ? (
                  <p className="text-center text-xs opacity-60 py-3">
                    Belum ada riwayat. Jalankan timer lalu klik Simpan/Stop untuk mencatat sesi belajar!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {schoolStudyLogs.map((item) => (
                      <div key={item.id} className={`p-3 flex items-start justify-between gap-2 ${glassSubCard}`}>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                                item.kategori === 'OSN'
                                  ? 'bg-pink-500/15 text-pink-500'
                                  : 'bg-emerald-500/15 text-emerald-500'
                              }`}
                            >
                              {item.kategori}
                            </span>
                            <span className="text-xs font-extrabold truncate">{item.mapel}</span>
                          </div>
                          <p className="text-xs opacity-85">{item.keterangan}</p>
                          <p className="text-[10px] font-mono opacity-55 mt-0.5">
                            {item.tanggal} • {item.waktu}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-black text-pink-500 shrink-0">
                          {item.durasi_menit} mnt
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
              </div>
        )}

        {/* TAB 2: SCORES */}
        {activeTab === 'scores' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black tracking-tight">Evaluasi &amp; Prediksi Skor</h2>
                <p className="text-xs opacity-70">Analisis tren tryout, kelemahan bab &amp; mistake notebook</p>
              </div>
              <button
                onClick={() => setShowAddTryout(!showAddTryout)}
                className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-1.5 ${primaryGradBtn}`}
              >
                <Plus className="w-3.5 h-3.5" /> Input Tryout
              </button>
            </div>

            {showAddTryout && (
              <form onSubmit={handleAddTryout} className={`p-5 space-y-3.5 ${glassCard}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-pink-500">Catat Hasil Tryout OSN</h3>
                  <button type="button" onClick={() => setShowAddTryout(false)} className="p-1 opacity-70"><X className="w-4 h-4" /></button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
  <input type="text" value={toNama} onChange={(e) => setToNama(e.target.value)} placeholder="Nama Tryout (misal: TO Nasional #3)" className={`px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
  <input type="date" value={toTanggal} onChange={(e) => setToTanggal(e.target.value)} className={`px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
  <input type="number" step="0.1" required value={toSkorTotal} onChange={(e) => setToSkorTotal(e.target.value)} placeholder="Skor Total yang Didapat" className={`px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
  <input
    type="number"
    min="1"
    required
    value={toSkalaMax}
    onChange={(e) => setToSkalaMax(e.target.value)}
    placeholder="Skala Maksimal (misal: 400)"
    className={`px-3.5 py-2.5 text-xs font-bold outline-none ${glassInput}`}
  />
</div>

                <div>
                  <p className="text-[11px] font-bold opacity-75 mb-2">Skor Per Bab Geografi A–M (Opsional):</p>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {SILABUS_LENGKAP.map((m) => (
                      <div key={m.kode} className={`p-1.5 text-center ${glassSubCard}`}>
                        <label className="block text-[10px] font-black text-pink-500">{m.kode}</label>
                        <input
                          type="number"
                          min="0"
                          max={toSkalaMax}
                          value={toSubtestScores[m.kode] || ''}
                          onChange={(e) => setToSubtestScores({ ...toSubtestScores, [m.kode]: e.target.value })}
                          placeholder="-"
                          className="w-full text-center text-xs font-mono font-bold bg-transparent outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button type="submit" className={`w-full py-3 rounded-full text-xs ${primaryGradBtn}`}>
                  Simpan &amp; Evaluasi Otomatis
                </button>
              </form>
            )}

            <div className={`p-4 flex items-center justify-between ${glassCard}`}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-pink-500/20 text-pink-500">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs opacity-75 font-semibold">Prediksi tryout berikutnya</p>
                  <p className="text-lg font-black">
                    {nTryout > 0 ? prediksiNext : '—'} <span className="text-xs font-normal opacity-70">± {marginNext} · target</span>{' '}
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={targetSkorOsn}
                      onChange={(e) => setTargetSkorOsn(Number(e.target.value) || 85)}
                      className="w-10 bg-transparent border-b border-pink-400 text-center font-black text-pink-500 outline-none"
                    />
                  </p>
                </div>
              </div>
              <button
                onClick={() => setScoresSubTab(scoresSubTab === 'subtest' ? 'overview' : 'subtest')}
                className="text-xs font-extrabold text-pink-500 flex items-center gap-1"
              >
                <span>{scoresSubTab === 'subtest' ? 'Ringkasan' : 'Per Bab'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className={`grid grid-cols-3 ${glassPillGroup}`}>
              <button onClick={() => setScoresSubTab('overview')} className={`py-2 text-xs font-bold rounded-full transition ${scoresSubTab === 'overview' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}>
                Prediksi &amp; Target
              </button>
              <button onClick={() => setScoresSubTab('evaluasi')} className={`py-2 text-xs font-bold rounded-full transition ${scoresSubTab === 'evaluasi' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}>
                Evaluasi Sistem
              </button>
              <button onClick={() => setScoresSubTab('subtest')} className={`py-2 text-xs font-bold rounded-full transition ${scoresSubTab === 'subtest' ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}>
                Per Bab (A–M)
              </button>
            </div>

            {scoresSubTab === 'overview' && (
              <div className={`p-5 space-y-4 ${glassCard}`}>
                <div>
                  <h3 className="text-base font-black">Prediksi &amp; Target OSN</h3>
                  <p className="text-xs opacity-70">Mengacu pada target skor: <strong>{targetSkorOsn}</strong> · {nearestEvent?.nama_event || 'OSN Geografi'}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black">{nTryout > 0 ? skorTerakhir : '—'}</p>
                    <p className="text-xs opacity-70 mt-1">Tryout terakhir</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black">{nTryout > 0 ? rataRata5 : '—'}</p>
                    <p className="text-xs opacity-70 mt-1">Rata-rata 5 terakhir</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className={`text-2xl font-black ${trenPerTryout >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {nTryout >= 2 ? `${trenPerTryout >= 0 ? '+' : ''}${trenPerTryout}` : '—'}
                    </p>
                    <p className="text-xs opacity-70 mt-1">Tren per tryout</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black">
                      {nTryout > 0 ? prediksiNext : '—'}{' '}
                      {nTryout > 0 && (
                        <span className="text-[11px] font-normal opacity-65">
                          ({Math.max(0, Math.round(prediksiNext - marginNext))}–{Math.min(100, Math.round(prediksiNext + marginNext))})
                        </span>
                      )}
                    </p>
                    <p className="text-xs opacity-70 mt-1">Prediksi tryout berikutnya</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className={`text-2xl font-black ${jarakKeTarget >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {nTryout > 0 ? `${jarakKeTarget >= 0 ? '+' : ''}${jarakKeTarget}` : '—'}
                    </p>
                    <p className="text-xs opacity-70 mt-1">Jarak ke target</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black text-pink-500">
                      {nTryout > 0 ? proyeksiHariH : '—'}{' '}
                      {nTryout > 0 && (
                        <span className="text-[11px] font-normal opacity-65">
                          ({Math.max(0, Math.round(proyeksiHariH - marginHariH))}–{Math.min(100, Math.round(proyeksiHariH + marginHariH))})
                        </span>
                      )}
                    </p>
                    <p className="text-xs opacity-70 mt-1">Proyeksi Hari-H OSN</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black">{nTryout > 0 ? skorTerbaik : '—'}</p>
                    <p className="text-xs opacity-70 mt-1">Skor terbaik</p>
                  </div>
                  <div className={`p-4 ${glassSubCard}`}>
                    <p className="text-2xl font-black">{nTryout > 0 ? skorTerendah : '—'}</p>
                    <p className="text-xs opacity-70 mt-1">Skor terendah</p>
                  </div>
                </div>

                <p className="text-[11px] opacity-65 leading-relaxed">
                  *Catatan: Proyeksi Hari-H dihitung dari regresi tren {nTryout} sesi &amp; sisa {sisaHariOsn} hari menuju OSN. Keyakinan prediksi: <strong>{keyakinanPrediksi}</strong> (estimasi statistik, tidak 100% akurat).
                </p>

                {tryoutList.length > 0 && (
                  <div className="pt-2 space-y-2">
                    <p className="text-xs font-black uppercase tracking-wider opacity-75">Riwayat Tryout Tersimpan</p>
                    {[...tryoutList].reverse().map(t => (
                      <div key={t.id} className={`p-3 flex items-center justify-between ${glassSubCard}`}>
                        <div>
                          <p className="text-xs font-extrabold">{t.nama}</p>
                          <p className="text-[10px] opacity-65">{t.tanggal} • Skor asli: {t.skorAsli}/{t.skalaMax}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-black text-pink-500">{t.skor}</span>
                          <button onClick={() => deleteTryout(t.id)} className="opacity-50 hover:text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {scoresSubTab === 'evaluasi' && (
              <div className={`p-5 space-y-3 ${glassCard}`}>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>Progres skor terakhir menuju target</span>
                  <span className="text-pink-500">{progresTargetPersen}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all" style={{ width: `${progresTargetPersen}%` }} />
                </div>

                {nTryout === 0 ? (
                  <p className="text-xs opacity-70 py-4 text-center">Belum ada data tryout. Klik tombol <strong>+ Input Tryout</strong> di atas agar sistem dapat mengevaluasi grafik naik/turunmu!</p>
                ) : (
                  <div className="space-y-2.5 pt-2">
                    <div className={`p-4 border-l-4 border-l-pink-500 text-xs leading-relaxed ${glassSubCard}`}>
                      {proyeksiHariH >= targetSkorOsn
                        ? `Dengan laju kenaikan sekarang (+${trenPerTryout}/sesi), skormu berpotensi menembus target ${targetSkorOsn} pada Hari-H OSN. Pertahankan konsistensi latihan soal analisis spasial!`
                        : `Dengan laju kenaikan sekarang, skor proyeksi (${proyeksiHariH}) masih di bawah target ${targetSkorOsn}. Menambah jumlah tryout saja tidak cukup; fokus bedah soal salah pada bab terlemah.`}
                    </div>

                    <div className={`p-4 border-l-4 border-l-amber-400 text-xs leading-relaxed ${glassSubCard}`}>
                      Sampai Hari-H OSN skor diperkirakan <strong>{proyeksiHariH}</strong> (kisaran {Math.max(0, Math.round(proyeksiHariH - marginHariH))}–{Math.min(100, Math.round(proyeksiHariH + marginHariH))}), {jarakKeTarget >= 0 ? `unggul ${jarakKeTarget} poin di atas` : `kurang ${Math.abs(jarakKeTarget)} poin dari`} target {targetSkorOsn}.
                    </div>

                    {nTryout >= 2 && (
                      <div className={`p-4 border-l-4 ${selisihTerakhir >= 0 ? 'border-l-emerald-500' : 'border-l-rose-500'} text-xs leading-relaxed ${glassSubCard}`}>
                        Skor {selisihTerakhir >= 0 ? 'naik' : 'turun'} <strong>{Math.abs(selisihTerakhir)} poin</strong> dari tryout sebelumnya ({skorSebelumnya} → {skorTerakhir}).
                      </div>
                    )}

                    <div className={`p-4 border-l-4 border-l-violet-500 text-xs leading-relaxed ${glassSubCard}`}>
                      Rata-rata 3 tryout terakhir (<strong>{avgLast3}</strong>) vs rata-rata 3 tryout sebelumnya (<strong>{avgPrev3}</strong>). Dalam {Math.min(6, Math.max(0, nTryout - 1))} pergantian tryout terakhir, skor naik <strong>{naikCount} kali</strong> dan turun/tetap <strong>{turunCount} kali</strong>.
                    </div>

                    {subtestTerkuat && subtestTerlemah && (
                      <div className={`p-4 border-l-4 border-l-emerald-500 text-xs leading-relaxed ${glassSubCard}`}>
                        Bab terkuat: <strong>{subtestTerkuat.kode} — {subtestTerkuat.nama} ({subtestTerkuat.latest})</strong>, terlemah: <strong>{subtestTerlemah.kode} — {subtestTerlemah.nama} ({subtestTerlemah.latest})</strong>.
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {scoresSubTab === 'subtest' && (
              <div className={`p-5 space-y-3 ${glassCard}`}>
                <h3 className="text-base font-black">Performa Per Bab (A–M)</h3>
                <div className="divide-y divide-slate-400/15">
                  {subtestAnalysis.map((sub) => (
                    <div key={sub.kode} className="py-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <span
                          className="px-2.5 py-1 rounded-xl text-xs font-black shrink-0"
                          style={{ backgroundColor: `${sub.color}22`, color: sub.color }}
                        >
                          Bab {sub.kode}
                        </span>
                        <span className="text-xs font-bold truncate">{sub.nama}</span>
                      </div>

                      <Sparkline values={sub.series} color={sub.color} />

                      <div className="flex items-center gap-2 shrink-0 w-24 justify-end">
                        <span className="text-sm font-black font-mono">{sub.latest !== null ? sub.latest : '—'}</span>
                        {sub.series.length > 1 && (
                          <span className={`text-[11px] font-bold font-mono ${sub.delta >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {sub.delta >= 0 ? `↑${sub.delta}` : `↓${Math.abs(sub.delta)}`}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FITUR #4: ANALISIS KELEMAHAN BAB OTOMATIS */}
            {(() => {
              const babStats = SILABUS_LENGKAP.map((bab) => {
                const latihanBab = riwayatLatihan.filter((r) => r.kode_materi === bab.kode);
                const totalSoal = latihanBab.reduce((a, b) => a + (b.total || 0), 0);
                const totalBenar = latihanBab.reduce((a, b) => a + (b.skor || 0), 0);
                const akurasiLatihan = totalSoal > 0 ? Math.round((totalBenar / totalSoal) * 100) : null;
                const subTryout = subtestAnalysis.find((s) => s.kode === bab.kode);
                const skorRef = akurasiLatihan !== null ? akurasiLatihan : subTryout?.latest ?? null;
                const jumlahSalah = mistakes.filter((m) => m.kode_materi === bab.kode && !m.paham).length;
                return { ...bab, skorRef, jumlahSalah };
              });

              const prioritasBab = [...babStats]
                .filter((b) => (b.skorRef !== null && b.skorRef < targetSkorOsn) || b.jumlahSalah > 0)
                .sort((a, b) => {
                  const scoreA = (a.skorRef ?? 80) - a.jumlahSalah * 15;
                  const scoreB = (b.skorRef ?? 80) - b.jumlahSalah * 15;
                  return scoreA - scoreB;
                })
                .slice(0, 3);

              return (
                <div className={`p-5 rounded-3xl space-y-3 ${glassCard}`}>
                  <div>
                    <h3 className="text-base font-black">🎯 Analisis Kelemahan Bab Otomatis</h3>
                    <p className="text-xs opacity-70">Prioritas belajar minggu ini berdasarkan akurasi latihan, tryout &amp; catatan salah</p>
                  </div>

                  {prioritasBab.length === 0 ? (
                    <p className="text-xs opacity-70 py-1">
                      Belum ada bab terdeteksi lemah. Kerjakan latihan soal di tab <strong>Lab</strong>, isi skor per bab tryout, atau catat soal salah di <strong>Mistake Notebook</strong> di bawah!
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                      {prioritasBab.map((bab, idx) => (
                        <div key={bab.kode} className={`p-3.5 rounded-2xl space-y-1.5 ${glassSubCard}`}>
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-500/15 text-rose-500">
                              Prioritas #{idx + 1} • Bab {bab.kode}
                            </span>
                            <span className="text-xs font-black font-mono">
                              {bab.skorRef !== null ? `${bab.skorRef}%` : `${bab.jumlahSalah} salah`}
                            </span>
                          </div>
                          <p className="text-xs font-bold leading-snug">{bab.nama}</p>
                          <p className="text-[11px] opacity-75 leading-relaxed">
                            {bab.jumlahSalah > 0
                              ? `${bab.jumlahSalah} soal belum dikuasai di Mistake Notebook.`
                              : `Performa bab (${bab.skorRef}) masih di bawah target ${targetSkorOsn}; fokus review konsep & flashcard.`}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* MISTAKE NOTEBOOK (BUKU EVALUASI KESALAHAN) */}
            <div className={`p-5 rounded-3xl space-y-4 ${glassCard}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black">📓 Mistake Notebook</h3>
                  <p className="text-xs opacity-70">Catat soal yang salah, bedah konsepnya (+25 XP saat dikuasai)</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-pink-500/15 text-pink-500">
                  {mistakes.filter((m) => m.paham).length}/{mistakes.length} Dikuasai
                </span>
              </div>

              <form onSubmit={handleAddMistake} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                  <select
                    value={mistakeForm.kode_materi}
                    onChange={(e) => setMistakeForm({ ...mistakeForm, kode_materi: e.target.value })}
                    className={`px-3 py-2 text-xs font-bold outline-none ${glassInput}`}
                  >
                    {SILABUS_LENGKAP.map((s) => (
                      <option key={s.kode} value={s.kode} className="text-slate-900">Bab {s.kode} • {s.nama}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Tulis inti soal yang salah..."
                    value={mistakeForm.soal}
                    onChange={(e) => setMistakeForm({ ...mistakeForm, soal: e.target.value })}
                    className={`sm:col-span-3 px-3.5 py-2 text-xs font-semibold outline-none ${glassInput}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Jawabanku kemarin (salah)"
                    value={mistakeForm.jawaban_salah}
                    onChange={(e) => setMistakeForm({ ...mistakeForm, jawaban_salah: e.target.value })}
                    className={`px-3 py-2 text-xs outline-none ${glassInput}`}
                  />
                  <input
                    type="text"
                    placeholder="Jawaban seharusnya"
                    value={mistakeForm.jawaban_benar}
                    onChange={(e) => setMistakeForm({ ...mistakeForm, jawaban_benar: e.target.value })}
                    className={`px-3 py-2 text-xs outline-none ${glassInput}`}
                  />
                  <input
                    type="text"
                    placeholder="Kenapa salah? (Konsep kunci)"
                    value={mistakeForm.catatan}
                    onChange={(e) => setMistakeForm({ ...mistakeForm, catatan: e.target.value })}
                    className={`px-3 py-2 text-xs outline-none ${glassInput}`}
                  />
                </div>

                <button
                  type="submit"
                  className={`px-4 py-2 rounded-full text-xs font-black shadow ${primaryGradBtn}`}
                >
                  + Simpan ke Mistake Notebook
                </button>
              </form>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => setMistakeFilter('ALL')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    mistakeFilter === 'ALL' ? 'bg-pink-500 text-white' : glassSubCard
                  }`}
                >
                  Semua ({mistakes.length})
                </button>
                <button
                  type="button"
                  onClick={() => setMistakeFilter('BELUM')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    mistakeFilter === 'BELUM' ? 'bg-pink-500 text-white' : glassSubCard
                  }`}
                >
                  Perlu Review ({mistakes.filter((m) => !m.paham).length})
                </button>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {mistakes
                  .filter((m) => (mistakeFilter === 'BELUM' ? !m.paham : true))
                  .map((m) => (
                    <div key={m.id} className={`p-3.5 rounded-2xl space-y-2 border ${m.paham ? 'border-emerald-500/30 opacity-75' : 'border-rose-500/25'} ${glassSubCard}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-pink-500/15 text-pink-500">
                            Bab {m.kode_materi} • {m.tanggal}
                          </span>
                          <p className="text-xs font-bold">{m.soal}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMistakeToFlashcard(m)}
                            className="px-2.5 py-1 rounded-full text-[10px] font-black bg-sky-500/15 text-sky-500 hover:bg-sky-500/25 transition"
                          >
                            + Flashcard
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleMistakePaham(m.id)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-black transition ${
                              m.paham ? 'bg-emerald-500 text-white' : 'bg-slate-500/20 hover:bg-emerald-500/20'
                            }`}
                          >
                            {m.paham ? '✓ Dikuasai (+25 XP)' : 'Tandai Paham'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteMistake(m.id)}
                            className="p-1 rounded-lg opacity-60 hover:opacity-100 text-rose-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                        {m.jawaban_salah && (
                          <p className="text-rose-500 font-semibold">✗ Jawaban salah: {m.jawaban_salah}</p>
                        )}
                        {m.jawaban_benar && (
                          <p className="text-emerald-500 font-semibold">✓ Seharusnya: {m.jawaban_benar}</p>
                        )}
                      </div>

                      {m.catatan && (
                        <p className="text-[11px] opacity-80 bg-black/5 dark:bg-white/5 px-2.5 py-1.5 rounded-xl">
                          💡 <strong>Konsep:</strong> {m.catatan}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FLASHCARD */}
        {activeTab === 'flash' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">Flashcard Geografi</h2>
              <span className="text-xs font-mono font-bold text-pink-500">{flashcards.length} kartu</span>
            </div>

            <div className={`grid grid-cols-4 ${glassPillGroup}`}>
              {[
                { id: 'belajar', label: 'Belajar' },
                { id: 'kartu', label: 'Kartu' },
                { id: 'kuis', label: 'Kuis' },
                { id: 'statistik', label: 'Statistik' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setFlashSubTab(t.id)}
                  className={`py-2 text-xs font-extrabold rounded-full transition-all ${flashSubTab === t.id ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {flashSubTab === 'belajar' && (
              <div className="space-y-4">
                <div className={`p-5 space-y-3 ${glassCard}`}>
                  <p className="text-xs font-extrabold opacity-80">Pilih sektor deck materi</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => { setFcFilterKode('SEMUA'); setFcIndex(0); setFcFlipped(false); }}
                      className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition ${fcFilterKode === 'SEMUA' ? 'bg-pink-500 text-white shadow' : glassSubCard}`}
                    >
                      Semua ({flashcards.length})
                    </button>
                    {SILABUS_LENGKAP.map(m => (
                      <button
                        key={m.kode}
                        onClick={() => { setFcFilterKode(m.kode); setFcIndex(0); setFcFlipped(false); }}
                        className={`px-2.5 py-1.5 rounded-full text-xs font-extrabold transition ${fcFilterKode === m.kode ? 'bg-pink-500 text-white shadow' : glassSubCard}`}
                      >
                        {m.kode}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold opacity-80">Kartu baru per hari</span>
                    <select
                      value={fcDailyLimit}
                      onChange={(e) => setFcDailyLimit(Number(e.target.value))}
                      className={`px-3 py-1.5 text-xs font-extrabold outline-none ${glassInput}`}
                    >
                      {[10, 20, 30, 50].map(n => <option key={n} value={n} className="text-slate-900">{n} kartu</option>)}
                    </select>
                  </div>
                </div>

                <div className={`p-4 flex items-center justify-between ${glassCard}`}>
                  <div>
                    <h3 className="text-sm font-black">
                      {fcFilterKode === 'SEMUA' ? 'Deck Geografi OSN Lengkap' : `Bab ${fcFilterKode} — ${SILABUS_LENGKAP.find(m => m.kode === fcFilterKode)?.nama}`}
                    </h3>
                    <p className="text-[11px] opacity-70 mt-0.5">
                      {filteredCards.filter(c => (c.interval_days || 0) > 0).length} dari {filteredCards.length} kartu dipelajari
                    </p>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-sm font-black">
                    <span className="text-blue-500" title="Baru">{Math.min(fcDailyLimit, kartuBaruList.length)}</span>
                    <span className="text-rose-500" title="Ulang">{kartuUlangList.length}</span>
                    <span className="text-emerald-500" title="Jatuh Tempo">{kartuJatuhTempoList.length}</span>
                  </div>
                </div>

                {dueCards.length === 0 ? (
                  <div className={`p-8 text-center space-y-3 ${glassCard}`}>
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="text-base font-black">Semua Kartu Hari Ini Tuntas!</h4>
                    <p className="text-xs opacity-75">Sistem Spaced Repetition telah menjadwalkan ulang kartumu untuk beberapa hari ke depan.</p>
                    <button onClick={() => setFlashSubTab('kuis')} className={`px-5 py-2.5 rounded-full text-xs ${primaryGradBtn}`}>
                      Uji Hafalan di Mode Kuis
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div
                      onClick={() => setFcFlipped(!fcFlipped)}
                      className={`min-h-[240px] p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:scale-[1.01] ${glassCard}`}
                    >
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-55 mb-3">
                        {fcFlipped ? 'JAWABAN / KONSEP' : 'KETUK UNTUK MEMBALIK'}
                      </span>
                      <p className="text-base sm:text-xl font-black leading-relaxed">
                        {fcFlipped ? dueCards[fcIndex % dueCards.length].belakang : dueCards[fcIndex % dueCards.length].depan}
                      </p>
                      <span className="mt-4 px-3 py-1 rounded-full text-[11px] font-bold bg-pink-500/15 text-pink-500">
                        Bab {dueCards[fcIndex % dueCards.length].kode_materi} • Interval: {dueCards[fcIndex % dueCards.length].interval_days || 0} hari
                      </span>
                    </div>

                    {!fcFlipped ? (
                      <button onClick={() => setFcFlipped(true)} className={`w-full py-3.5 rounded-full text-sm ${primaryGradBtn}`}>
                        Tampilkan Jawaban
                      </button>
                    ) : (
                      <div className="grid grid-cols-4 gap-2">
                        <button onClick={() => rateFlashcard(dueCards[fcIndex % dueCards.length], 'lagi')} className={`py-3 px-2 rounded-2xl text-center transition hover:scale-105 ${glassSubCard} border-rose-400/50`}>
                          <span className="block text-xs font-black text-rose-500">Lagi</span>
                          <span className="block text-[10px] opacity-70">1 mnt</span>
                        </button>
                        <button onClick={() => rateFlashcard(dueCards[fcIndex % dueCards.length], 'sulit')} className={`py-3 px-2 rounded-2xl text-center transition hover:scale-105 ${glassSubCard} border-amber-400/50`}>
                          <span className="block text-xs font-black text-amber-500">Sulit</span>
                          <span className="block text-[10px] opacity-70">1 hari</span>
                        </button>
                        <button onClick={() => rateFlashcard(dueCards[fcIndex % dueCards.length], 'baik')} className={`py-3 px-2 rounded-2xl text-center transition hover:scale-105 ${glassSubCard} border-emerald-400/50`}>
                          <span className="block text-xs font-black text-emerald-500">Baik</span>
                          <span className="block text-[10px] opacity-70">{(dueCards[fcIndex % dueCards.length].interval_days || 0) === 0 ? '1 hari' : '3 hari'}</span>
                        </button>
                        <button onClick={() => rateFlashcard(dueCards[fcIndex % dueCards.length], 'mudah')} className={`py-3 px-2 rounded-2xl text-center transition hover:scale-105 ${glassSubCard} border-blue-400/50`}>
                          <span className="block text-xs font-black text-blue-500">Mudah</span>
                          <span className="block text-[10px] opacity-70">4+ hari</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {flashSubTab === 'kartu' && (
              <div className="space-y-4">
                <form onSubmit={handleAddFlashcard} className={`p-5 space-y-3 ${glassCard}`}>
                  <h3 className="text-sm font-black text-pink-500">Buat Flashcard Baru</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <select value={newFcKode} onChange={(e) => setNewFcKode(e.target.value)} className={`px-3 py-2.5 text-xs font-bold outline-none ${glassInput}`}>
                      {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">Bab {m.kode} - {m.nama}</option>)}
                    </select>
                    <select value={newFcKategori} onChange={(e) => setNewFcKategori(e.target.value)} className={`px-3 py-2.5 text-xs font-bold outline-none ${glassInput}`}>
                      <option value="Konsep" className="text-slate-900">Tipe: Konsep / Istilah</option>
                      <option value="Perbedaan X vs Y" className="text-slate-900">Tipe: Perbedaan X vs Y</option>
                      <option value="Rumus" className="text-slate-900">Tipe: Rumus & Hitungan</option>
                      <option value="Fenomena" className="text-slate-900">Tipe: Fenomena & Teori</option>
                    </select>
                  </div>
                  <input type="text" required value={newFcDepan} onChange={(e) => setNewFcDepan(e.target.value)} placeholder="Sisi Depan: Pertanyaan / Istilah / Perbedaan X dan Y..." className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
                  <textarea rows="2" required value={newFcBelakang} onChange={(e) => setNewFcBelakang(e.target.value)} placeholder="Sisi Belakang: Definisi, rumus, atau penjelasan lengkap..." className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
                  <button type="submit" className={`w-full py-3 rounded-full text-xs ${primaryGradBtn}`}>
                    + Tambahkan ke Deck AnkiDroid
                  </button>
                </form>

                <div className={`p-5 space-y-2.5 max-h-[380px] overflow-y-auto ${glassCard}`}>
                  <p className="text-xs font-black uppercase tracking-wider opacity-70">Daftar Semua Kartu ({flashcards.length})</p>
                  {flashcards.map(c => (
                    <div key={c.id} className={`p-3 flex items-start justify-between gap-2 ${glassSubCard}`}>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-pink-500">Bab {c.kode_materi} • Review: {c.next_review}</span>
                        <p className="text-xs font-bold mt-0.5">{c.depan}</p>
                        <p className="text-[11px] opacity-75 mt-1">{c.belakang}</p>
                      </div>
                      <button onClick={() => deleteFlashcard(c.id)} className="opacity-50 hover:text-rose-500 p-1 shrink-0">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {flashSubTab === 'kuis' && (
              <div className={`p-5 space-y-4 ${glassCard}`}>
                {!fcQuizActive ? (
                  <>
                    <h3 className="text-base font-black">Kuis Hafalan Flashcard</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs font-bold opacity-75 block mb-1">Sumber kartu</label>
                        <select value={fcQuizKode} onChange={(e) => setFcQuizKode(e.target.value)} className={`w-full px-3.5 py-3 text-xs font-bold outline-none ${glassInput}`}>
                          <option value="SEMUA" className="text-slate-900">Semua Bab ({flashcards.length} kartu)</option>
                          {SILABUS_LENGKAP.map(m => (
                            <option key={m.kode} value={m.kode} className="text-slate-900">
                              Bab {m.kode} - {m.nama} ({flashcards.filter(c => c.kode_materi === m.kode).length} kartu)
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-bold opacity-75 block mb-1">Jumlah soal</label>
                        <input type="number" min="3" max="50" value={fcQuizCount} onChange={(e) => setFcQuizCount(Number(e.target.value) || 10)} className={`w-full px-3.5 py-3 text-xs font-bold outline-none ${glassInput}`} />
                      </div>
                      <button onClick={startFlashcardQuiz} className={`w-full py-3.5 rounded-full text-sm ${primaryGradBtn}`}>
                        Mulai Kuis Hafalan
                      </button>
                    </div>
                  </>
                ) : fcQuizDone ? (
                  <div className="text-center py-6 space-y-3">
                    <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
                    <h4 className="text-lg font-black">Kuis Hafalan Selesai!</h4>
                    <p className="text-3xl font-black text-pink-500">{fcQuizScore} / {fcQuizQuestions.length}</p>
                    <button onClick={() => setFcQuizActive(false)} className={`px-6 py-2.5 rounded-full text-xs ${primaryGradBtn}`}>
                      Kembali ke Pengaturan Kuis
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs font-bold opacity-75">
                      <span>Soal {fcQuizIdx + 1} dari {fcQuizQuestions.length}</span>
                      <span className="text-emerald-500">Benar: {fcQuizScore}</span>
                    </div>
                    <div className="py-2">
                      <p className="text-[11px] font-bold opacity-65 mb-1">Apa definisi / penjelasan yang tepat untuk kartu ini?</p>
                      <h4 className="text-base sm:text-lg font-black">{fcQuizQuestions[fcQuizIdx].tanya}</h4>
                    </div>
                    <div className="space-y-2">
                      {fcQuizQuestions[fcQuizIdx].opsi.map((opt, idx) => {
                        const letters = ['A', 'B', 'C', 'D', 'E'];
                        const isPicked = fcQuizSelected === idx;
                        const isRight = idx === fcQuizQuestions[fcQuizIdx].jawaban;
                        let style = glassSubCard;
                        if (fcQuizSelected !== null) {
                          if (isRight) style = 'bg-emerald-500/20 border border-emerald-500 text-emerald-500 rounded-2xl';
                          else if (isPicked) style = 'bg-rose-500/20 border border-rose-500 text-rose-500 rounded-2xl';
                        }
                        return (
                          <button
                            key={idx}
                            disabled={fcQuizSelected !== null}
                            onClick={() => {
                              setFcQuizSelected(idx);
                              if (isRight) setFcQuizScore(s => s + 1);
                            }}
                            className={`w-full p-3.5 text-left text-xs flex items-start gap-3 transition ${style}`}
                          >
                            <span className="font-black font-mono shrink-0">{letters[idx]}</span>
                            <span className="leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <button onClick={() => setFcQuizActive(false)} className="text-xs underline opacity-65">Berhenti kuis</button>
                      {fcQuizSelected !== null && (
                        <button
                          onClick={() => {
                            if (fcQuizIdx + 1 < fcQuizQuestions.length) {
                              setFcQuizIdx(i => i + 1);
                              setFcQuizSelected(null);
                            } else {
                              setFcQuizDone(true);
                            }
                          }}
                          className={`px-5 py-2.5 rounded-full text-xs ${primaryGradBtn}`}
                        >
                          {fcQuizIdx + 1 < fcQuizQuestions.length ? 'Lanjut →' : 'Lihat Hasil'}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {flashSubTab === 'statistik' && (
              <div className="space-y-4">
                <div className={`p-5 ${glassCard}`}>
                  <p className="text-xs font-black uppercase tracking-wider opacity-70 mb-3">Hari Ini</p>
                  <div className="grid grid-cols-4 text-center">
                    <div>
                      <p className="text-2xl font-black text-blue-500">{fcTodayStat.baru}</p>
                      <p className="text-[11px] opacity-70">Baru</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black">{fcTodayStat.ulang}</p>
                      <p className="text-[11px] opacity-70">Ulang</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black text-emerald-500">{fcTodayStat.benar}</p>
                      <p className="text-[11px] opacity-70">Benar</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black text-rose-500">{fcTodayStat.lagi}</p>
                      <p className="text-[11px] opacity-70">Lagi</p>
                    </div>
                  </div>
                </div>

                <div className={`p-5 ${glassCard}`}>
                  <p className="text-xs font-black uppercase tracking-wider opacity-70 mb-2">Retensi Memori</p>
                  <div className="grid grid-cols-2 gap-4 text-center my-2">
                    <div>
                      <p className="text-2xl font-black">{retensi7Hari}%</p>
                      <p className="text-[11px] opacity-70">7 hari terakhir</p>
                    </div>
                    <div>
                      <p className="text-2xl font-black">{retensi7Hari}%</p>
                      <p className="text-[11px] opacity-70">30 hari terakhir</p>
                    </div>
                  </div>
                </div>

                <div className={`p-5 ${glassCard}`}>
                  <p className="text-xs font-black uppercase tracking-wider opacity-70 mb-4">Jawaban Per Hari (14 Hari)</p>
                  <div className="h-32 flex items-end justify-between gap-1.5 pt-4">
                    {last14DaysChart.map((bar, idx) => {
                      const hBenar = Math.round((bar.benar / maxBar14) * 90);
                      const hLagi = Math.round((bar.lagi / maxBar14) * 90);
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                          <span className="text-[9px] font-mono opacity-65">{bar.total > 0 ? bar.total : '·'}</span>
                          <div className="w-full max-w-[18px] flex flex-col justify-end rounded-t-md overflow-hidden">
                            {hLagi > 0 && <div className="w-full bg-rose-500" style={{ height: `${hLagi}px` }} />}
                            {hBenar > 0 && <div className="w-full bg-emerald-500" style={{ height: `${hBenar}px` }} />}
                          </div>
                          <span className="text-[10px] font-mono opacity-75">{bar.dayLabel}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: AI TUTOR */}
        {activeTab === 'ai' && (
          <div className="space-y-3 animate-fadeIn">
            <div className={`p-4 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 text-white shadow shrink-0">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-base font-black leading-tight">AI Tutor OSN Geografi</h2>
                    <p className="text-[11px] opacity-70 truncate">{currentChatSession?.judul}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => setShowChatHistoryDrawer(!showChatHistoryDrawer)}
                    title="Riwayat Percakapan"
                    className={`px-2.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 ${glassSubCard}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-pink-500" />
                    <span className="text-[10px] font-mono opacity-75">{chatSessions.length}</span>
                  </button>
                  <button
                    onClick={() => setShowApiModal(true)}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 ${glassSubCard}`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{geminiApiKey ? 'API Aktif' : 'API Key'}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-400/15">
                <div className="flex items-center gap-2">
                  {tutorSocraticMode
                    ? <GraduationCap className="w-4 h-4 text-emerald-500 shrink-0" />
                    : <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />}
                  <span className="text-xs font-extrabold">
                    {tutorSocraticMode ? 'Mode Tutor: Bimbing Step-by-Step' : 'Mode Langsung: Pembahasan Tuntas'}
                  </span>
                </div>
                <button
                  onClick={() => setTutorSocraticMode(!tutorSocraticMode)}
                  className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition ${tutorSocraticMode ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/35' : 'bg-amber-500/20 text-amber-500 border border-amber-500/35'}`}
                >
                  {tutorSocraticMode ? 'Tutor ON' : 'Langsung ON'}
                </button>
              </div>
            </div>

            {showChatHistoryDrawer && (
              <div className={`p-4 space-y-2.5 ${glassCard}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider opacity-75">Riwayat Sesi Chat Tersimpan</span>
                  <button onClick={createNewChatSession} className={`px-3 py-1.5 rounded-full text-xs flex items-center gap-1 ${primaryGradBtn}`}>
                    <Plus className="w-3.5 h-3.5" /> Chat Baru
                  </button>
                </div>
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {chatSessions.map((sess) => (
                    <div
                      key={sess.id}
                      className={`p-2.5 flex items-center justify-between gap-2 cursor-pointer transition ${sess.id === currentChatSession.id ? 'bg-pink-500/20 border border-pink-500/40 rounded-2xl' : glassSubCard}`}
                      onClick={() => { setActiveChatId(sess.id); setShowChatHistoryDrawer(false); }}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate">{sess.judul}</p>
                        <p className="text-[10px] opacity-60">{sess.messages.length} pesan</p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteChatSession(sess.id); }}
                        className="p-1 opacity-50 hover:text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className={`p-4 h-[430px] overflow-y-auto space-y-4 ${glassCard}`}>
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'user' ? (
                    <div className="max-w-[85%] p-3.5 rounded-3xl rounded-br-md bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md space-y-2">
                      {msg.attachmentPreview && (
                        <img src={msg.attachmentPreview} alt="Lampiran soal" className="max-h-44 rounded-2xl border border-white/30 object-contain" />
                      )}
                      {msg.attachmentName && !msg.attachmentPreview && (
                        <div className="px-2.5 py-1.5 rounded-xl bg-white/20 text-[11px] font-bold flex items-center gap-1.5">
                          <Paperclip className="w-3 h-3" /> {msg.attachmentName}
                        </div>
                      )}
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  ) : (
                    <div className={`max-w-[94%] p-4 rounded-3xl rounded-bl-md ${glassSubCard}`}>
                      <FormattedAIMessage content={msg.text} darkMode={darkMode} />
                    </div>
                  )}
                </div>
              ))}

              {chatLoading && (
                <div className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-pink-500 ${glassSubCard}`}>
                  <Compass className="w-4 h-4 animate-spin" />
                  <span>{tutorSocraticMode ? 'AI Tutor sedang menyiapkan langkah bimbingan...' : 'AI sedang menyusun pembahasan...'}</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {chatAttachment && (
              <div className={`px-4 py-2.5 flex items-center justify-between ${glassSubCard}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  {chatAttachment.isImage ? (
                    <img src={chatAttachment.previewUrl} alt="Preview" className="w-10 h-10 rounded-xl object-cover border border-pink-400/40" />
                  ) : (
                    <FileText className="w-5 h-5 text-pink-500 shrink-0" />
                  )}
                  <span className="text-xs font-bold truncate">{chatAttachment.name}</span>
                </div>
                <button onClick={() => setChatAttachment(null)} className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-full">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <form onSubmit={sendChatToAI} className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.txt,.csv,.md"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload Foto Soal / Peta / File"
                className={`p-3.5 rounded-full transition hover:scale-105 ${glassCard} text-pink-500`}
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={tutorSocraticMode ? 'Tulis soal / jawaban langkahmu...' : 'Tanya materi atau soal OSN Geografi...'}
                className={`flex-1 px-4 py-3.5 text-xs sm:text-sm outline-none ${glassInput}`}
              />
              <button type="submit" disabled={chatLoading} className={`p-3.5 rounded-full ${primaryGradBtn}`}>
                <Send className="w-4 h-4" />
              </button>
            </form>

            {showApiModal && (
              <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                <form onSubmit={saveGeminiKey} className={`w-full max-w-md p-6 space-y-4 ${glassCard}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-black">Google Gemini API Key</h3>
                    <button type="button" onClick={() => setShowApiModal(false)}><X className="w-4 h-4" /></button>
                  </div>
                  <p className="text-xs opacity-75">Masukkan API Key gratis dari Google AI Studio agar AI Tutor dapat menganalisis foto peta/soal dan membimbing semua topik OSN.</p>
                  <input type="password" value={geminiApiKey} onChange={(e) => setGeminiApiKey(e.target.value)} placeholder="AIzaSy..." className={`w-full px-4 py-3 text-xs font-mono outline-none ${glassInput}`} />
                  <button type="submit" className={`w-full py-3 rounded-full text-xs ${primaryGradBtn}`}>Simpan API Key</button>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: SILABUS & LAB */}
        {activeTab === 'silabus' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">Lab Geografi & Silabus</h2>
              <span className="text-xs font-mono font-bold text-emerald-500">{totalJam} Jam Total</span>
            </div>

            <div className={`grid grid-cols-5 ${glassPillGroup}`}>
              {[
                { id: 'silabus', label: 'Silabus' },
                { id: 'roadmap', label: 'Roadmap' },
                { id: 'latihan', label: 'Latihan' },
                { id: 'lab', label: '7 Rumus' },
                { id: 'catatan', label: 'Catatan' },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveToolTab(t.id)}
                  className={`py-2 text-xs font-extrabold rounded-full transition-all ${activeToolTab === t.id ? (darkMode ? 'bg-white text-slate-900 shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeToolTab === 'roadmap' && (
              <div className="space-y-3">
                {(() => {
                  const totalAll = ROADMAP_OSN.reduce((a, b) => a + b.items.length, 0);
                  const doneAll = roadmapDone.length;
                  const pctAll = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;
                  return (
                    <div className={`p-4 space-y-2 ${glassCard}`}>
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-black">Roadmap OSN Geografi</h3>
                        <span className="text-xs font-mono font-black text-pink-500">{doneAll}/{totalAll} ({pctAll}%)</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-black/10 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-pink-500 to-amber-400 rounded-full transition-all" style={{ width: `${pctAll}%` }} />
                      </div>
                    </div>
                  );
                })()}

                {ROADMAP_OSN.map((ms) => {
                  const isOpen = openMilestone === ms.id;
                  const doneCount = ms.items.filter((_, idx) => roadmapDone.includes(`${ms.id}-${idx}`)).length;
                  const pct = Math.round((doneCount / ms.items.length) * 100);
                  return (
                    <div key={ms.id} className={`overflow-hidden ${glassCard}`}>
                      <button
                        type="button"
                        onClick={() => setOpenMilestone(isOpen ? null : ms.id)}
                        className="w-full p-4 flex items-center justify-between text-left"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-8 h-8 rounded-2xl flex items-center justify-center text-xs font-black text-white shadow shrink-0"
                            style={{ backgroundColor: ms.color }}
                          >
                            {ms.judul.replace('Milestone ', 'M')}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-extrabold">{ms.judul}</p>
                            <p className="text-[11px] opacity-70 truncate">{ms.fokus} • {doneCount}/{ms.items.length} selesai</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black text-pink-500 shrink-0 ml-2">{pct}%</span>
                      </button>

                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-400/15 space-y-2">
                          {ms.items.map((item, idx) => {
                            const key = `${ms.id}-${idx}`;
                            const checked = roadmapDone.includes(key);
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => toggleRoadmapItem(key)}
                                className="w-full flex items-start gap-2.5 text-left text-xs py-1"
                              >
                                {checked
                                  ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                  : <Circle className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />}
                                <span className={checked ? 'line-through opacity-50' : 'leading-relaxed'}>{item}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            
            {activeToolTab === 'silabus' && (
              <div className="space-y-2.5">
                {jamPerMateri.map(m => {
                  const isOpen = expandedSilabus === m.kode;
                  return (
                    <div key={m.kode} className={`overflow-hidden ${glassCard}`}>
                      <button onClick={() => setExpandedSilabus(isOpen ? null : m.kode)} className="w-full p-4 flex items-center justify-between text-left">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-2xl flex items-center justify-center text-xs font-black text-white shadow" style={{ backgroundColor: m.color }}>
                            {m.kode}
                          </span>
                          <div>
                            <p className="text-xs sm:text-sm font-extrabold">{m.nama}</p>
                            <p className="text-[11px] opacity-70">{m.subSelesai}/{m.subTotal} submateri • {m.jam}j / {m.targetJam}j</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black text-pink-500">{m.persen}%</span>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-2 border-t border-slate-400/15 space-y-2">
                          {m.submateri.map((sub, i) => {
                            const checked = submateriDone.some(s => s.kode_materi === m.kode && s.submateri_judul === sub);
                            return (
                              <button key={i} onClick={() => toggleSubmateri(m.kode, sub)} className="w-full flex items-center gap-2.5 text-left text-xs py-1">
                                {checked ? <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> : <Circle className="w-4 h-4 text-pink-500 shrink-0" />}
                                <span className={checked ? 'line-through opacity-50' : ''}>{sub}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeToolTab === 'latihan' && (
              <div className={`p-5 space-y-4 ${glassCard}`}>
                {!quizStarted ? (
                  <>
                    <h3 className="text-base font-black">Bank Soal Latihan OSN</h3>
                    <select value={quizFilterKode} onChange={(e) => setQuizFilterKode(e.target.value)} className={`w-full px-3.5 py-3 text-xs font-bold outline-none ${glassInput}`}>
                      <option value="SEMUA" className="text-slate-900">Semua Sektor (A - M)</option>
                      {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">Bab {m.kode} - {m.nama}</option>)}
                    </select>
                    <button onClick={startQuiz} className={`w-full py-3.5 rounded-full text-sm ${primaryGradBtn}`}>Mulai Simulasi Soal</button>
                  </>
                ) : quizFinished ? (
                  <div className="text-center py-6 space-y-3">
                    <Trophy className="w-12 h-12 text-amber-400 mx-auto" />
                    <p className="text-3xl font-black text-pink-500">{quizAnswers.filter(a => a.isCorrect).length} / {quizQuestions.length}</p>
                    <button onClick={() => setQuizStarted(false)} className={`px-6 py-2.5 rounded-full text-xs ${primaryGradBtn}`}>Selesai</button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold text-pink-500">Soal {quizCurrentIdx + 1}/{quizQuestions.length} • Bab {quizQuestions[quizCurrentIdx].kode}</span>
                    <p className="text-xs sm:text-sm font-bold leading-relaxed">{quizQuestions[quizCurrentIdx].tanya}</p>
                    <div className="space-y-2">
                      {quizQuestions[quizCurrentIdx].opsi.map((opt, idx) => {
                        const isPicked = quizSelectedOpt === idx;
                        const isRight = idx === quizQuestions[quizCurrentIdx].jawaban;
                        let cls = glassSubCard;
                        if (quizSelectedOpt !== null) {
                          if (isRight) cls = 'bg-emerald-500/20 border border-emerald-500 text-emerald-500 rounded-2xl';
                          else if (isPicked) cls = 'bg-rose-500/20 border border-rose-500 text-rose-500 rounded-2xl';
                        }
                        return (
                          <button key={idx} disabled={quizSelectedOpt !== null} onClick={() => handleQuizAnswer(idx)} className={`w-full p-3 text-left text-xs ${cls}`}>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSelectedOpt !== null && (
                      <div className={`p-3 text-xs ${glassSubCard}`}>
                        <p className="font-bold text-emerald-500 mb-1">Pembahasan:</p>
                        <p>{quizQuestions[quizCurrentIdx].bahas}</p>
                        <button onClick={nextQuizQuestion} className={`mt-3 w-full py-2.5 rounded-full text-xs ${primaryGradBtn}`}>Lanjut →</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeToolTab === 'lab' && (
              <div className={`p-5 space-y-4 ${glassCard}`}>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'skala', label: 'Skala & CI' },
                    { id: 'lereng', label: 'Lereng' },
                    { id: 'braak', label: 'Suhu Ketinggian' },
                    { id: 'iklim', label: 'Schmidt-Ferguson' },
                    { id: 'demografi', label: 'Dependency Ratio' },
                    { id: 'weber', label: 'Indeks Weber' },
                    { id: 'titikhenti', label: 'Titik Henti' },
                  ].map(c => (
                    <button key={c.id} onClick={() => setCalcSubTab(c.id)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${calcSubTab === c.id ? 'bg-pink-500 text-white shadow' : glassSubCard}`}>
                      {c.label}
                    </button>
                  ))}
                </div>

                {calcSubTab === 'skala' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="font-bold opacity-70 block mb-1">Penyebut Skala</label>
                        <input type="number" value={skalaPenyebut} onChange={(e) => setSkalaPenyebut(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} />
                      </div>
                      <div>
                        <label className="font-bold opacity-70 block mb-1">Jarak di Peta (cm)</label>
                        <input type="number" value={jarakPetaCm} onChange={(e) => setJarakPetaCm(Number(e.target.value) || 0)} className={`w-full px-3 py-2 font-mono ${glassInput}`} />
                      </div>
                    </div>
                    <div className={`p-4 space-y-1 font-mono ${glassSubCard}`}>
                      <p>Jarak Lapangan: <strong className="text-pink-500">{((jarakPetaCm * skalaPenyebut) / 100000).toFixed(2)} km</strong></p>
                      <p>Contour Interval (CI): <strong className="text-emerald-500">{(skalaPenyebut / 2000).toFixed(1)} meter</strong></p>
                    </div>
                  </div>
                )}

                {calcSubTab === 'lereng' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">Kontur 1 (m)</label><input type="number" value={konturAwal} onChange={(e) => setKonturAwal(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Kontur 2 (m)</label><input type="number" value={konturAkhir} onChange={(e) => setKonturAkhir(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Jarak (cm)</label><input type="number" value={jarakKonturCm} onChange={(e) => setJarakKonturCm(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      {(() => {
                        const dh = Math.abs(konturAkhir - konturAwal);
                        const d = (jarakKonturCm * skalaPenyebut) / 100;
                        const persen = d > 0 ? ((dh / d) * 100).toFixed(2) : 0;
                        return <p>Kemiringan Lereng: <strong className="text-pink-500">{persen}%</strong> (Δh = {dh}m, d = {d}m)</p>;
                      })()}
                    </div>
                  </div>
                )}

                {calcSubTab === 'braak' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">Tinggi Awal (m)</label><input type="number" value={elevasiAwal} onChange={(e) => setElevasiAwal(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Suhu Awal (°C)</label><input type="number" value={suhuAwal} onChange={(e) => setSuhuAwal(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Tinggi Target (m)</label><input type="number" value={elevasiTarget} onChange={(e) => setElevasiTarget(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      <p>Suhu Target: <strong className="text-pink-500">{(suhuAwal - 0.6 * ((elevasiTarget - elevasiAwal) / 100)).toFixed(2)} °C</strong></p>
                    </div>
                  </div>
                )}

                {calcSubTab === 'iklim' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">Bulan Kering (&lt;60mm)</label><input type="number" value={sfBulanKering} onChange={(e) => setSfBulanKering(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Bulan Basah (&gt;100mm)</label><input type="number" value={sfBulanBasah} onChange={(e) => setSfBulanBasah(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      <p>Nilai Q: <strong className="text-pink-500">{((sfBulanKering / (sfBulanBasah || 1)) * 100).toFixed(1)}%</strong></p>
                    </div>
                  </div>
                )}

                {calcSubTab === 'demografi' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">0-14 Thn</label><input type="number" value={pendudukMuda} onChange={(e) => setPendudukMuda(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">15-64 Thn</label><input type="number" value={pendudukProduktif} onChange={(e) => setPendudukProduktif(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">&ge;65 Thn</label><input type="number" value={pendudukTua} onChange={(e) => setPendudukTua(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      <p>Dependency Ratio: <strong className="text-pink-500">{(((pendudukMuda + pendudukTua) / (pendudukProduktif || 1)) * 100).toFixed(2)}</strong></p>
                    </div>
                  </div>
                )}

                {calcSubTab === 'weber' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">Berat Bahan Baku</label><input type="number" value={beratBahanBaku} onChange={(e) => setBeratBahanBaku(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Berat Produk Jadi</label><input type="number" value={beratProdukJadi} onChange={(e) => setBeratProdukJadi(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      {(() => {
                        const im = (beratBahanBaku / (beratProdukJadi || 1)).toFixed(2);
                        return <p>Indeks Material: <strong className="text-pink-500">{im}</strong> ({im > 1 ? 'Dekat Bahan Baku' : 'Dekat Pasar'})</p>;
                      })()}
                    </div>
                  </div>
                )}

                {calcSubTab === 'titikhenti' && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <div><label className="font-bold opacity-70 block mb-1">Pop. Besar (A)</label><input type="number" value={popKotaA} onChange={(e) => setPopKotaA(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Pop. Kecil (B)</label><input type="number" value={popKotaB} onChange={(e) => setPopKotaB(Number(e.target.value) || 1)} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                      <div><label className="font-bold opacity-70 block mb-1">Jarak (km)</label><input type="number" value={jarakABKm} onChange={(e) => setJarakABKm(Number(e.target.value))} className={`w-full px-3 py-2 font-mono ${glassInput}`} /></div>
                    </div>
                    <div className={`p-4 font-mono ${glassSubCard}`}>
                      <p>Titik Henti dari Kota B: <strong className="text-pink-500">{(jarakABKm / (1 + Math.sqrt(popKotaA / (popKotaB || 1)))).toFixed(2)} km</strong></p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeToolTab === 'catatan' && (
              <div className={`p-5 space-y-3 ${glassCard}`}>
                <form onSubmit={handleAddNote} className="space-y-2">
                  <div className="flex gap-2">
                    <select value={activeNoteKode} onChange={(e) => setActiveNoteKode(e.target.value)} className={`px-3 py-2 text-xs font-bold outline-none ${glassInput}`}>
                      {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">{m.kode}</option>)}
                    </select>
                    <input type="text" required value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="Judul catatan / ringkasan..." className={`flex-1 px-3 py-2 text-xs outline-none ${glassInput}`} />
                  </div>
                  <textarea rows="2" value={noteSummary} onChange={(e) => setNoteSummary(e.target.value)} placeholder="Tulis poin penting..." className={`w-full px-3 py-2 text-xs outline-none ${glassInput}`} />
                  <button type="submit" className={`w-full py-2.5 rounded-full text-xs ${primaryGradBtn}`}>Simpan Catatan</button>
                </form>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {materiNotes.map(n => (
                    <div key={n.id} className={`p-3 flex justify-between items-start ${glassSubCard}`}>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-pink-500">Bab {n.kode_materi}</span>
                        <p className="text-xs font-extrabold">{n.judul}</p>
                        <p className="text-[11px] opacity-75 mt-0.5">{n.ringkasan}</p>
                      </div>
                      <button onClick={() => deleteNote(n.id)} className="opacity-50 hover:text-rose-500 p-1"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: SCHEDULE (JADWAL BELAJAR, TARGET HARIAN, JADWAL TRYOUT) */}
        {activeTab === 'jadwal' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black tracking-tight">Schedule & Agenda OSN</h2>
              <button
                onClick={() => setShowScheduleCalendar(!showScheduleCalendar)}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 ${glassSubCard}`}
              >
                <CalendarDays className="w-3.5 h-3.5 text-pink-500" />
                <span>{showScheduleCalendar ? 'Sembunyikan Kalender' : 'Buka Kalender'}</span>
              </button>
            </div>

            {/* 3 SUB-TAB SCHEDULE */}
            <div className={`grid grid-cols-3 ${glassPillGroup}`}>
              <button
                onClick={() => setScheduleSubTab('jadwal')}
                className={`py-2 text-xs font-extrabold rounded-full transition-all ${scheduleSubTab === 'jadwal' ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
              >
                Jadwal Belajar
              </button>
              <button
                onClick={() => setScheduleSubTab('target')}
                className={`py-2 text-xs font-extrabold rounded-full transition-all ${scheduleSubTab === 'target' ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
              >
                Target Harian
              </button>
              <button
                onClick={() => setScheduleSubTab('tryout')}
                className={`py-2 text-xs font-extrabold rounded-full transition-all ${scheduleSubTab === 'tryout' ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-white text-pink-600 shadow') : 'opacity-75'}`}
              >
                Upcoming Event
              </button>
            </div>

            {/* KALENDER BULANAN TERINTEGRASI (DENGAN LEGENDA) */}
            {showScheduleCalendar && (
              <div className={`p-5 space-y-3 ${glassCard}`}>
                <div className="flex items-center justify-between">
                  <button onClick={() => setScheduleCalMonth(new Date(scheduleCalMonth.getFullYear(), scheduleCalMonth.getMonth() - 1, 1))} className={`p-1.5 rounded-full ${glassSubCard}`}>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-black">
                    {scheduleCalMonth.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                  </span>
                  <button onClick={() => setScheduleCalMonth(new Date(scheduleCalMonth.getFullYear(), scheduleCalMonth.getMonth() + 1, 1))} className={`p-1.5 rounded-full ${glassSubCard}`}>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-black opacity-60">
                  {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map(d => <div key={d}>{d}</div>)}
                </div>

                {(() => {
                  const y = scheduleCalMonth.getFullYear();
                  const m = scheduleCalMonth.getMonth();
                  const firstDay = new Date(y, m, 1).getDay();
                  const totalDays = new Date(y, m + 1, 0).getDate();
                  return (
                    <div className="grid grid-cols-7 gap-1.5">
                      {Array.from({ length: firstDay }).map((_, idx) => <div key={`e-${idx}`} />)}
                      {Array.from({ length: totalDays }, (_, idx) => {
                        const dNum = idx + 1;
                        const dStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
                        const isToday = dStr === todayStr;
                        const hasTryout = upcomingTryouts.some(t => t.tanggal === dStr && (!t.tipe || t.tipe === 'tryout'));
                        const hasPelatihan = upcomingTryouts.some(t => t.tanggal === dStr && t.tipe === 'pelatihan');
                        const hasImportant = importantDates.some(im => im.tanggal === dStr) || displayEventsOsn.some(ev => ev.tanggal_target === dStr);
                        const hasStudy = (menitByDateMap[dStr] || 0) > 0;
                        return (
                          <div
                            key={dNum}
                            className={`h-10 rounded-xl flex flex-col items-center justify-center relative border ${
                              isToday
                                ? (darkMode ? 'bg-cyan-500 text-white border-cyan-300 font-black' : 'bg-pink-500 text-white border-pink-300 font-black')
                                : hasTryout
                                ? 'bg-amber-500/25 border-amber-500/50 font-bold'
                                : hasPelatihan
                                ? 'bg-emerald-500/25 border-emerald-500/50 font-bold'
                               : `${glassSubCard} font-semibold`
                            }`}
                          >
                            <span className="text-xs">{dNum}</span>
                            <div className="flex items-center gap-0.5 mt-0.5">
                              {hasStudy && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                              {hasImportant && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-slate-400/15 text-[10px] font-bold">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Ada sesi</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Tanggal penting</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-amber-500/40" /> Hari tryout</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-emerald-500/40" /> Pelatihan</span>
                  </div>
                  <button
                    onClick={() => setShowAddImportantModal(true)}
                    className={`font-extrabold ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}
                  >
                    + Tanggal penting
                  </button>
                </div>
              </div>
            )}

            {/* SUB-TAB 1: JADWAL BELAJAR */}
            {scheduleSubTab === 'jadwal' && (
              <div className="space-y-4">
                {/* KARTU SESI BERIKUTNYA */}
                <div className={`p-4 flex items-center justify-between gap-3 ${glassCard}`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2.5 rounded-2xl shrink-0 ${darkMode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-pink-500/15 text-pink-500'}`}>
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] opacity-70 font-semibold">Sesi berikutnya • {selectedHari}</p>
                      <p className="text-sm font-black truncate">
                        {scheduleHariList[0] ? `${scheduleHariList[0].topik_fokus}` : 'Belum ada sesi terjadwal'}
                      </p>
                      <p className="text-[11px] font-mono opacity-75">
                        {scheduleHariList[0] ? `Pukul ${scheduleHariList[0].jam_mulai} • Bab ${scheduleHariList[0].kode_materi}` : 'Tambahkan jadwal rutinmu di bawah'}
                      </p>
                    </div>
                  </div>
                  {scheduleHariList[0] && (
                    <button
                      onClick={() => { setSelectedKode(scheduleHariList[0].kode_materi); setActiveTab('timer'); }}
                      className={`px-4 py-2 rounded-full text-xs shrink-0 ${primaryGradBtn}`}
                    >
                      Mulai
                    </button>
                  )}
                </div>

                {/* STRIP MINGGUAN SEN - MIN */}
                <div className={`p-4 space-y-3 ${glassCard}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black">Pilih Hari Rutin</span>
                    <span className="text-xs font-mono opacity-70">
                      {scheduleHariList.length} sesi • {scheduleTotalMins} mnt
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {HARI_LIST.map((h) => {
                      const count = jadwalMingguan.filter(j => j.hari === h).length;
                      const active = selectedHari === h;
                      return (
                        <button
                          key={h}
                          onClick={() => setSelectedHari(h)}
                          className={`py-2.5 rounded-2xl flex flex-col items-center justify-center transition ${
                            active
                              ? (darkMode ? 'bg-cyan-500 text-white shadow-md scale-105' : 'bg-pink-500 text-white shadow-md scale-105')
                              : glassSubCard
                          }`}
                        >
                          <span className="text-[10px] font-bold">{h.slice(0, 3)}</span>
                          <span className="text-xs font-black font-mono mt-0.5">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* FORM TAMBAH JADWAL BELAJAR */}
                <form onSubmit={handleAddJadwal} className={`p-4 space-y-2.5 ${glassCard}`}>
                  <p className="text-xs font-black">Tambah Jadwal Belajar ({selectedHari})</p>
                  <div className="grid grid-cols-3 gap-2">
                    <select value={newJadwalKode} onChange={(e) => setNewJadwalKode(e.target.value)} className={`px-3 py-2.5 text-xs font-bold outline-none ${glassInput}`}>
                      {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">Bab {m.kode}</option>)}
                    </select>
                    <input type="time" value={newJadwalJam} onChange={(e) => setNewJadwalJam(e.target.value)} className={`px-3 py-2.5 text-xs font-mono font-bold outline-none ${glassInput}`} />
                    <button type="submit" className={`rounded-2xl text-xs flex items-center justify-center gap-1 ${primaryGradBtn}`}>
                      <Plus className="w-3.5 h-3.5" /> Tambah
                    </button>
                  </div>
                  <input
                    type="text"
                    value={newJadwalTopik}
                    onChange={(e) => setNewJadwalTopik(e.target.value)}
                    placeholder="Topik belajar / latihan soal (opsional)..."
                    className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                  />
                </form>

                {/* DAFTAR SESI BELAJAR HARI TERPILIH */}
                <div className="space-y-2.5">
                  {scheduleHariList.length === 0 ? (
                    <div className={`p-6 text-center text-xs opacity-65 ${glassCard}`}>
                      Belum ada jadwal belajar pada hari <strong>{selectedHari}</strong>.
                    </div>
                  ) : (
                    scheduleHariList.map((item) => {
                      const isDone = !!completedJadwalToday[item.id];
                      return (
                        <div key={item.id} className={`p-4 flex items-center justify-between gap-3 ${glassCard}`}>
                          <button
                            onClick={() => setCompletedJadwalToday(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
                            className="flex items-center gap-3 text-left flex-1 min-w-0"
                          >
                            {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <Circle className="w-5 h-5 text-pink-500 shrink-0" />}
                            <div className="min-w-0">
                              <p className={`text-sm font-black truncate ${isDone ? 'line-through opacity-50' : ''}`}>
                                {item.topik_fokus}
                              </p>
                              <p className="text-[11px] opacity-70 mt-0.5">
                                {item.jam_mulai} • <strong className="text-pink-500">Bab {item.kode_materi}</strong> · {item.target_menit || 60} menit
                              </p>
                            </div>
                          </button>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => { setSelectedKode(item.kode_materi); setActiveTab('timer'); }}
                              className={`p-2 rounded-full ${glassSubCard} text-emerald-500`}
                              title="Mulai Timer Bab Ini"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                            </button>
                            <button onClick={() => deleteJadwal(item.id)} className="p-1.5 opacity-50 hover:text-rose-500">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB 2: TARGET HARIAN */}
            {scheduleSubTab === 'target' && (
              <div className="space-y-4">
                {(() => {
                  const doneCount = tasks.filter(t => t.selesai).length;
                  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
                  return (
                    <div className={`p-5 flex items-center gap-4 ${glassCard}`}>
                      <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-mono font-black text-sm shrink-0 ${darkMode ? 'border-cyan-400 text-cyan-300' : 'border-pink-500 text-pink-600'}`}>
                        {pct}%
                      </div>
                      <div>
                        <h3 className="text-base font-black">Target hari ini</h3>
                        <p className="text-xs opacity-75 mt-0.5">
                          {doneCount} dari {tasks.length} target selesai
                        </p>
                      </div>
                    </div>
                  );
                })()}

                <form onSubmit={handleAddTask} className={`p-4 space-y-2.5 ${glassCard}`}>
                  <div className="flex gap-2">
                    <select value={newTaskKode} onChange={(e) => setNewTaskKode(e.target.value)} className={`px-3 py-2.5 text-xs font-bold outline-none ${glassInput}`}>
                      {SILABUS_LENGKAP.map(m => <option key={m.kode} value={m.kode} className="text-slate-900">Bab {m.kode}</option>)}
                    </select>
                    <input
                      type="text"
                      value={newTaskText}
                      onChange={(e) => setNewTaskText(e.target.value)}
                      placeholder="Tambah target hari ini..."
                      className={`flex-1 px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1.5">
                      {['Sekali', 'Setiap hari', 'Hari tertentu'].map(rep => (
                        <button
                          type="button"
                          key={rep}
                          onClick={() => setNewTaskRepeat(rep)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${newTaskRepeat === rep ? (darkMode ? 'bg-cyan-500 text-white' : 'bg-pink-500 text-white') : glassSubCard}`}
                        >
                          {rep}
                        </button>
                      ))}
                    </div>
                    <button type="submit" className={`px-4 py-2 rounded-full text-xs ${primaryGradBtn}`}>
                      Tambah
                    </button>
                  </div>
                </form>

                <div className="space-y-2">
                  {tasks.length === 0 ? (
                    <div className={`p-6 text-center text-xs opacity-65 ${glassCard}`}>
                      Belum ada target harian. Buat target pertamamu di atas!
                    </div>
                  ) : (
                    tasks.map(t => (
                      <div key={t.id} className={`p-3.5 flex items-center justify-between gap-2 ${glassCard}`}>
                        <button onClick={() => toggleTask(t)} className="flex items-center gap-3 text-left flex-1 min-w-0">
                          {t.selesai ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> : <Circle className="w-5 h-5 text-pink-500 shrink-0" />}
                          <div className="min-w-0 flex-1">
                            <p className={`text-xs sm:text-sm font-bold truncate ${t.selesai ? 'line-through opacity-55' : ''}`}>{t.judul}</p>
                            <p className="text-[10px] opacity-65">{t.jenis || 'Sekali'} • Bab {t.kode_materi}</p>
                          </div>
                        </button>
                        <div className="flex items-center gap-2 shrink-0">
                          {t.selesai && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-black bg-emerald-500/20 text-emerald-500">
                              +50 XP
                            </span>
                          )}
                          <button onClick={() => deleteTask(t.id)} className="opacity-50 hover:text-rose-500 p-1">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* SUB-TAB 3: JADWAL TRYOUT, PELATIHAN & D-DAY OSN */}
            {scheduleSubTab === 'tryout' && (
              <div className="space-y-4">
                {(() => {
                  const nextTo = upcomingTryouts.find(t => !getHitungMundur(t.tanggal).lewat) || upcomingTryouts[0];
                  const cdTo = nextTo ? getHitungMundur(nextTo.tanggal) : null;
                  const isPelatihan = nextTo?.tipe === 'pelatihan';
                  return (
                    <div className={`p-4 flex items-center justify-between gap-3 ${glassCard}`}>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`p-2.5 rounded-2xl shrink-0 ${isPelatihan ? 'bg-emerald-500/20 text-emerald-500' : 'bg-amber-500/20 text-amber-500'}`}>
                          {isPelatihan ? <GraduationCap className="w-5 h-5" /> : <Trophy className="w-5 h-5" />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] opacity-70 font-semibold">
                            {isPelatihan ? 'Pelatihan berikutnya' : 'Agenda berikutnya'}
                          </p>
                          <p className="text-sm font-black truncate">{nextTo ? nextTo.nama : 'Belum ada jadwal'}</p>
                         <p className="text-[11px] font-mono opacity-75">
                            {nextTo ? `${nextTo.tanggal} • ${nextTo.jam}${nextTo.jamSelesai ? `–${nextTo.jamSelesai}` : ''}` : 'Klik + Jadwal'}
                          </p>
                        </div>
                      </div>
                      {cdTo && (
                        <span className={`text-base font-black font-mono shrink-0 ${isPelatihan ? 'text-emerald-500' : 'text-amber-500'}`}>
                          {cdTo.lewat ? 'Hari Ini' : `${cdTo.hari} hari`}
                        </span>
                      )}
                    </div>
                  );
                })()}

                <div className="flex items-center justify-between gap-2">
                  <div className={`flex text-xs font-extrabold ${glassPillGroup}`}>
                    <button
                      onClick={() => setTryoutScheduleView('jadwal')}
                      className={`px-3.5 py-1.5 rounded-full transition ${tryoutScheduleView === 'jadwal' ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-white text-pink-600 shadow') : 'opacity-70'}`}
                    >
                      Jadwal ({upcomingTryouts.length})
                    </button>
                    <button
                      onClick={() => setTryoutScheduleView('riwayat')}
                      className={`px-3.5 py-1.5 rounded-full transition ${tryoutScheduleView === 'riwayat' ? (darkMode ? 'bg-cyan-500 text-white shadow' : 'bg-white text-pink-600 shadow') : 'opacity-70'}`}
                    >
                      Riwayat ({tryoutList.length})
                    </button>
                  </div>

                  <button
                    onClick={() => setShowAddUpcomingTo(!showAddUpcomingTo)}
                    className={`px-3.5 py-2 rounded-full text-xs flex items-center gap-1 ${primaryGradBtn}`}
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Jadwal
                  </button>
                </div>

                {showAddUpcomingTo && (
                  <form onSubmit={handleAddUpcomingTryout} className={`p-4 space-y-2.5 ${glassCard}`}>
                   <p className="text-xs font-black text-pink-500">Tambah Upcoming Event</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUpToTipe('tryout')}
                        className={`py-2 rounded-2xl text-xs font-black transition ${
                          upToTipe === 'tryout'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow'
                            : glassSubCard
                        }`}
                      >
                        Tryout
                      </button>
                      <button
                        type="button"
                        onClick={() => setUpToTipe('pelatihan')}
                        className={`py-2 rounded-2xl text-xs font-black transition ${
                          upToTipe === 'pelatihan'
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow'
                            : glassSubCard
                        }`}
                      >
                        Pelatihan
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={upToNama}
                      onChange={(e) => setUpToNama(e.target.value)}
                      placeholder={upToTipe === 'pelatihan' ? 'Nama Pelatihan (misal: Pelatda Geografi #2)' : 'Nama Tryout (misal: Tryout OSN-K #4)'}
                      className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                    />
                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      <input
                        type="date"
                        required
                        value={upToTanggal}
                        onChange={(e) => setUpToTanggal(e.target.value)}
                        className={`px-3 py-2 text-xs outline-none ${glassInput}`}
                      />
                      <input
                        type="time"
                        value={upToJam}
                        onChange={(e) => setUpToJam(e.target.value)}
                        title="Jam Mulai"
                        className={`px-3 py-2 text-xs font-mono outline-none ${glassInput}`}
                      />
                      <input
                        type="time"
                        value={upToJamSelesai}
                        onChange={(e) => setUpToJamSelesai(e.target.value)}
                        title="Jam Selesai"
                        className={`px-3 py-2 text-xs font-mono outline-none ${glassInput}`}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={upToPenyelenggara}
                        onChange={(e) => setUpToPenyelenggara(e.target.value)}
                        placeholder="Penyelenggara / Lembaga (misal: ALC, HijrahGeograph)"
                        className={`px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                      />
                      <input
                        type="text"
                        value={upToMentor}
                        onChange={(e) => setUpToMentor(e.target.value)}
                        placeholder="Nama Mentor / Tutor / Tentor (opsional)"
                        className={`px-3.5 py-2.5 text-xs outline-none ${glassInput}`}
                      />
                    </div>
                    <button type="submit" className={`w-full py-2.5 rounded-full text-xs ${primaryGradBtn}`}>
                      Simpan Jadwal {upToTipe === 'pelatihan' ? 'Pelatihan' : 'Tryout'}
                    </button>
                  </form>
                )}

                {tryoutScheduleView === 'jadwal' ? (
                  <div className="space-y-2.5">
                    {upcomingTryouts.map((to) => {
                      const cd = getHitungMundur(to.tanggal);
                      const isPelatihan = to.tipe === 'pelatihan';
                      return (
                        <div key={to.id} className={`p-4 flex items-center justify-between gap-2 ${glassCard}`}>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-black ${
                                  isPelatihan
                                    ? 'bg-emerald-500/15 text-emerald-500'
                                    : 'bg-amber-500/15 text-amber-500'
                                }`}
                              >
                                {isPelatihan ? 'Pelatihan' : 'Tryout'}
                              </span>
                              <p className="text-sm font-black truncate">{to.nama}</p>
                            </div>
                         <p className="text-[11px] opacity-70 mt-0.5">
                              {to.tanggal} • {to.jam}{to.jamSelesai ? `–${to.jamSelesai}` : ''} • {to.penyelenggara}
                              {to.mentor ? ` • Mentor: ${to.mentor}` : ''}
                            </p>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-mono font-black ${
                                isPelatihan
                                  ? 'bg-emerald-500/20 text-emerald-500'
                                  : 'bg-amber-500/20 text-amber-500'
                              }`}
                            >
                              {cd.lewat ? 'Selesai' : `H-${cd.hari}`}
                            </span>
                            <button onClick={() => deleteUpcomingTryout(to.id)} className="opacity-50 hover:text-rose-500 p-1">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {/* DAFTAR D-DAY RESMI OSN-S, OSN-K, OSN-P, OSN */}
                    <div className={`p-4 space-y-2.5 ${glassCard}`}>
                      <p className="text-xs font-black uppercase tracking-wider opacity-75">Kalender Resmi Tahapan OSN (Edit Tanggal)</p>
                      {displayEventsOsn.map((ev) => {
                        const cd = getHitungMundur(ev.tanggal_target);
                        return (
                          <div key={ev.id} className={`p-3 flex items-center justify-between gap-2 ${glassSubCard}`}>
                            <div>
                              <p className="text-xs font-extrabold">{ev.nama_event}</p>
                              {editingEventId === ev.id ? (
                                <div className="flex items-center gap-1.5 mt-1">
                                  <input type="date" value={editEventTanggal} onChange={(e) => setEditEventTanggal(e.target.value)} className={`px-2 py-1 text-xs font-mono ${glassInput}`} />
                                  <button onClick={() => saveEditEvent(ev.id)} className="px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold">Simpan</button>
                                </div>
                              ) : (
                                <p className="text-[11px] font-mono opacity-70">{ev.tanggal_target}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className={`text-xs font-mono font-black ${darkMode ? 'text-cyan-400' : 'text-pink-500'}`}>
                                {cd.lewat ? 'Selesai' : `H-${cd.hari}`}
                              </span>
                              <button onClick={() => startEditEvent(ev)} className="p-1.5 opacity-60 hover:opacity-100">
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {tryoutList.length === 0 ? (
                      <div className={`p-6 text-center text-xs opacity-65 ${glassCard}`}>
                        Belum ada riwayat tryout yang selesai. Catat hasil tryoutmu di menu <strong>Scores</strong>!
                      </div>
                    ) : (
                      [...tryoutList].reverse().map(t => (
                        <div key={t.id} className={`p-4 flex items-center justify-between ${glassCard}`}>
                          <div>
                            <p className="text-xs sm:text-sm font-black">{t.nama}</p>
                            <p className="text-[11px] opacity-65">{t.tanggal}</p>
                          </div>
                          <span className="text-base font-black font-mono text-pink-500">{t.skor}</span>
                        </div>
                      ))
                    )}
                  </div>
               )}
              </div>
            )}
          </div>
        )}
        
        {/* MODAL TAMBAH TANGGAL PENTING */}
        {showAddImportantModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <form onSubmit={handleAddImportantDate} className={`w-full max-w-sm p-5 space-y-3 ${glassCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black">Tambah Tanggal Penting</h3>
                <button type="button" onClick={() => setShowAddImportantModal(false)}><X className="w-4 h-4" /></button>
              </div>
              <input type="text" required value={impDateTitle} onChange={(e) => setImpDateTitle(e.target.value)} placeholder="Contoh: Pengumuman Peserta OSN-K" className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
              <input type="date" required value={impDateVal} onChange={(e) => setImpDateVal(e.target.value)} className={`w-full px-3.5 py-2.5 text-xs outline-none ${glassInput}`} />
              <button type="submit" className={`w-full py-2.5 rounded-full text-xs ${primaryGradBtn}`}>Simpan ke Kalender</button>
            </form>
          </div>
        )}
      </div>

{/* MINI-TIMER MELAYANG SAAT PINDAH TAB */}
      {(isRunning || (timerMode === 'stopwatch' && seconds > 0)) && activeTab !== 'timer' && (
        <div className="fixed bottom-20 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
          <div className={`pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-full shadow-xl border ${glassCard}`}>
            <button
              onClick={() => setActiveTab('timer')}
              className="flex items-center gap-2 text-xs font-black font-mono"
            >
              <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span>{formatTime(seconds)}</span>
              <span className="text-[10px] font-sans font-bold opacity-70">
                {timerMode === 'pomodoro' ? (pomoPhase === 'focus' ? 'Fokus' : 'Break') : `Bab ${selectedKode}`}
              </span>
            </button>
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="p-1.5 rounded-full bg-pink-500 text-white"
              title={isRunning ? 'Jeda' : 'Lanjut'}
            >
              {isRunning ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>
          </div>
        </div>
      )}
      
      {/* BOTTOM FLOATING GLASS DOCK (6 MENU) */}
      <nav className="fixed bottom-4 inset-x-0 z-40 px-3 flex justify-center pointer-events-none">
        <div
          className={`pointer-events-auto flex items-center gap-0.5 sm:gap-1 px-2 py-2 rounded-full backdrop-blur-2xl border transition-all ${
            darkMode
              ? 'bg-[#0c1226]/85 border-cyan-400/25 shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(125,211,252,0.2)]'
              : 'bg-white/75 border-white/95 shadow-[0_12px_36px_rgba(219,39,119,0.16),inset_0_1.5px_1px_rgba(255,255,255,1)]'
          }`}
        >
          {[
            { id: 'markas', label: 'Markas', icon: Shield },
            { id: 'timer', label: 'Timer', icon: Clock },
            { id: 'scores', label: 'Scores', icon: BarChart3 },
            { id: 'flash', label: 'Flash', icon: Layers },
            { id: 'ai', label: 'AI Tutor', icon: Bot },
            { id: 'silabus', label: 'Lab', icon: Compass },
            { id: 'jadwal', label: 'Schedule', icon: Calendar },
          ].map((nav) => {
            const Icon = nav.icon;
            const active = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => setActiveTab(nav.id)}
                className={`flex flex-col sm:flex-row items-center gap-1 px-2.5 sm:px-3.5 py-2 rounded-full text-[10px] sm:text-xs font-extrabold transition-all ${
                  active
                    ? `${primaryGradBtn} scale-105`
                    : darkMode
                    ? 'text-slate-300 hover:bg-white/10'
                    : 'text-[#3b3355] hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
