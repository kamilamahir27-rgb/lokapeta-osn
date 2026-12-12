import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, MapPin, Award, BookOpen, Layers, Map,
  Flame, Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles
} from 'lucide-react';

// Data 13 Materi & Submateri Resmi OSN Geografi (Sesuai Master Blueprint)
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

// 12 Jenjang Pangkat Geografi (Sesuai Master Blueprint Bagian 4.2)
const PANGKAT_LIST = [
  { lvl: 1, nama: 'Pengamat Cakrawala', min: 0, max: 500, hiasan: 'Peta dasar, kompas ekspedisi, maskot Tukik' },
  { lvl: 2, nama: 'Kartografer Pemula', min: 501, max: 1500, hiasan: 'Grid lintang-bujur & skala peta' },
  { lvl: 3, nama: 'Surveyor Lapangan', min: 1501, max: 3000, hiasan: 'Lapisan garis kontur topografi' },
  { lvl: 4, nama: 'Analis Spasial', min: 3001, max: 5000, hiasan: 'Lapisan sebaran bioma dunia' },
  { lvl: 5, nama: 'Penjelajah Geosfer', min: 5001, max: 8000, hiasan: 'Lapisan lempeng tektonik & angin global' },
  { lvl: 6, nama: 'Ahli Klimatologi & Hidrosfer', min: 8001, max: 12000, hiasan: 'Lapisan zona Köppen & arus laut' },
  { lvl: 7, nama: 'Geograf Regional', min: 12001, max: 17000, hiasan: 'Bingkai avatar perunggu' },
  { lvl: 8, nama: 'Perencana Tata Ruang', min: 17001, max: 23000, hiasan: 'Lapisan citra lampu malam bumi' },
  { lvl: 9, nama: 'Komandan Ekspedisi', min: 23001, max: 30000, hiasan: 'Mode studi kasus geopolitik & ekonomi' },
  { lvl: 10, nama: 'Kandidat Elit OSN', min: 30001, max: 40000, hiasan: 'Bingkai avatar perak' },
  { lvl: 11, nama: 'Calon Finalis Nasional', min: 40001, max: 55000, hiasan: 'Seluruh benua tanpa kabut' },
  { lvl: 12, nama: 'Grand Geographer', min: 55001, max: 999999, hiasan: 'Mahkota kartografi emas & efek aurora' },
];

const DEFAULT_EVENTS = [
  { nama_event: 'OSN-S (Tingkat Sekolah)', tanggal_target: '2027-02-10', status: 'Perkiraan' },
  { nama_event: 'OSN-K (Kabupaten/Kota)', tanggal_target: '2027-06-18', status: 'Perkiraan' },
  { nama_event: 'OSN-P (Provinsi)', tanggal_target: '2027-07-28', status: 'Perkiraan' },
  { nama_event: 'OSN Nasional (Final)', tanggal_target: '2027-09-15', status: 'Perkiraan' },
];

// Helper tanggal WIB (Asia/Jakarta)
function getTodayWIB() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' });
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

  // Data R0 & R1
  const [sessions, setSessions] = useState([]);
  const [events, setEvents] = useState([]);
  const [xpEvents, setXpEvents] = useState([]);
  const [dailySummaries, setDailySummaries] = useState([]);
  const [missions, setMissions] = useState([]);
  const [topicProgress, setTopicProgress] = useState([]);
  const [expandedMateri, setExpandedMateri] = useState('A');

  const [newEventName, setNewEventName] = useState('');
  const [newEventDate, setNewEventDate] = useState('');

  // Timer Ekspedisi
  const [timerMode, setTimerMode] = useState('stopwatch'); // 'stopwatch' | 'pomodoro' | '5menit'
  const [pomodoroMins, setPomodoroMins] = useState(25);
  const [selectedKode, setSelectedKode] = useState('A');
  const [isRunning, setIsRunning] = useState(false);
  const [accumulatedSecs, setAccumulatedSecs] = useState(0);
  const [displaySecs, setDisplaySecs] = useState(0);
  const [refleksi, setRefleksi] = useState('');
  const startTimeRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      loadAllData();
    }
  }, [session]);

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  }

  async function loadAllData() {
    await Promise.all([
      fetchSessions(),
      fetchEvents(),
      fetchXpEvents(),
      fetchDailySummaries(),
      fetchOrInitMissions(),
      fetchTopicProgress(),
    ]);
  }

  // Interval Timer Akurat berbasis selisih jam
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        const now = Date.now();
        const currentElapsed = Math.floor((now - startTimeRef.current) / 1000) + accumulatedSecs;
        if (timerMode === 'stopwatch') {
          setDisplaySecs(currentElapsed);
        } else {
          const target = (timerMode === '5menit' ? 5 : pomodoroMins) * 60;
          const remaining = Math.max(0, target - currentElapsed);
          setDisplaySecs(remaining);
          if (remaining === 0) {
            if (timerMode === '5menit') {
              // Tanyakan apakah mau lanjut ke mode stopwatch setelah pemanasan 5 menit
              setIsRunning(false);
              setAccumulatedSecs(300);
              setTimerMode('stopwatch');
              showToast('5 menit pemanasan selesai! Lanjut terus atau klik Selesai & Simpan.');
            } else {
              handleStopTimer(target);
            }
          }
        }
      }, 500);
    } else {
      if (timerMode === 'stopwatch') {
        setDisplaySecs(accumulatedSecs);
      } else {
        const target = (timerMode === '5menit' ? 5 : pomodoroMins) * 60;
        setDisplaySecs(Math.max(0, target - accumulatedSecs));
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, accumulatedSecs, timerMode, pomodoroMins]);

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

  async function fetchOrInitMissions() {
    const today = getTodayWIB();
    const { data } = await supabase.from('daily_missions').select('*').eq('tanggal_wib', today);
    if (data && data.length > 0) {
      setMissions(data);
    } else if (session) {
      // Buat 3 Misi Harian otomatis setiap pagi
      const defaultMissions = [
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_5m', judul: 'Mulai pemanasan fokus minimal 5 menit', xp_reward: 50, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_25m', judul: 'Selesaikan 1 sesi fokus minimal 25 menit', xp_reward: 100, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_silabus', judul: 'Perbarui progres 1 submateri di Silabus', xp_reward: 75, selesai: false },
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
    showToast(`Misi selesai! +${targetMission.xp_reward} XP`);
  }

  // Mulai Cepat 5 Menit dari Markas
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

  async function handleStopTimer(forcedSeconds = null) {
    let totalSecs = forcedSeconds;
    if (totalSecs === null) {
      const extra = isRunning ? Math.floor((Date.now() - startTimeRef.current) / 1000) : 0;
      totalSecs = accumulatedSecs + extra;
    }
    setIsRunning(false);
    setAccumulatedSecs(0);
    setDisplaySecs(timerMode === 'pomodoro' ? pomodoroMins * 60 : 0);

    if (totalSecs < 10) {
      showToast('Sesi terlalu singkat (minimal 10 detik) untuk disimpan.');
      return;
    }

    const materiObj = SILABUS_LENGKAP.find(m => m.kode === selectedKode);
    const today = getTodayWIB();
    const menitSesi = Math.max(1, Math.round(totalSecs / 60));

    // Cek apakah ini sesi comeback (tidak belajar >= 3 hari terakhir)
    const lastActive = dailySummaries.find(d => d.menit_fokus >= 20 && d.tanggal_wib < today);
    let isComeback = false;
    if (lastActive) {
      const diffDays = Math.floor((new Date(today) - new Date(lastActive.tanggal_wib)) / (1000 * 60 * 60 * 24));
      if (diffDays >= 3) isComeback = true;
    }

    // Simpan sesi ke study_sessions
    const { error } = await supabase.from('study_sessions').insert([{
      user_id: session.user.id,
      kode_materi: materiObj.kode,
      nama_materi: materiObj.nama,
      mode: timerMode,
      durasi_detik: totalSecs,
      refleksi: refleksi || 'Sesi belajar rutin'
    }]);

    if (error) {
      alert('Gagal menyimpan sesi: ' + error.message);
      return;
    }

    // Hitung XP sesuai aturan Blueprint: 2 XP/menit untuk 4 jam (240 mnt) pertama hari ini, lalu 1 XP/menit
    const todaySum = dailySummaries.find(d => d.tanggal_wib === today);
    const menitSebelum = todaySum ? todaySum.menit_fokus : 0;
    const sisaKuota2x = Math.max(0, 240 - menitSebelum);
    const menitRate2 = Math.min(menitSesi, sisaKuota2x);
    const menitRate1 = Math.max(0, menitSesi - menitRate2);
    let xpEarned = (menitRate2 * 2) + (menitRate1 * 1);
    if (isComeback) xpEarned *= 2;

    // Update daily_summary
    const menitBaru = menitSebelum + menitSesi;
    await supabase.from('daily_summary').upsert({
      user_id: session.user.id,
      tanggal_wib: today,
      menit_fokus: menitBaru,
      jeda_dipakai: todaySum?.jeda_dipakai || false
    }, { onConflict: 'user_id,tanggal_wib' });

    await addXp(`Fokus [${materiObj.kode}] ${menitSesi} mnt${isComeback ? ' (Bonus Comeback 2x!)' : ''}`, xpEarned);

    // Cek penyelesaian Misi Harian otomatis
    if (menitSesi >= 5) await completeMission('misi_5m');
    if (menitSesi >= 25) await completeMission('misi_25m');

    setRefleksi('');
    await loadAllData();
    showToast(`Tersimpan! +${xpEarned} XP diperoleh!`);
  }

  // Jeda Strategis (Token pelindung streak)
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
    showToast('Jeda Strategis aktif! Streak-mu terlindungi hari ini.');
  }

  // Ubah Status Submateri di Halaman Silabus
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
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,kode_materi,nama_submateri' });

    // Bonus XP saat naik ke Reviewing (+40) atau Mastered (+100)
    if (nextStatus === 'Reviewing' && currentStatus !== 'Reviewing') {
      await addXp(`Submateri Reviewing: ${namaSubmateri}`, 40);
      showToast('Status Reviewing! +40 XP');
    } else if (nextStatus === 'Mastered' && currentStatus !== 'Mastered') {
      await addXp(`Submateri Mastered: ${namaSubmateri}`, 100);
      showToast('Submateri Mastered! +100 XP');
    }

    await completeMission('misi_silabus');
    fetchTopicProgress();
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
    }
  }

  async function handleDeleteEvent(id) {
    await supabase.from('countdown_events').delete().eq('id', id);
    fetchEvents();
  }

  // Kalkulasi Total XP & Pangkat Saat Ini
  const totalXP = xpEvents.reduce((acc, item) => acc + item.jumlah, 0);
  const currentRank = PANGKAT_LIST.find(p => totalXP >= p.min && totalXP <= p.max) || PANGKAT_LIST[PANGKAT_LIST.length - 1];
  const nextRank = PANGKAT_LIST.find(p => p.lvl === currentRank.lvl + 1);
  const rankProgressPct = nextRank
    ? Math.min(100, Math.round(((totalXP - currentRank.min) / (nextRank.min - currentRank.min)) * 100))
    : 100;

  // Kalkulasi Streak Aktif (Syarat: >= 20 menit fokus ATAU pakai Jeda Strategis)
  function calculateStreak() {
    let streak = 0;
    const map = {};
    dailySummaries.forEach(d => { map[d.tanggal_wib] = d; });
    const d = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));

    for (let i = 0; i < 365; i++) {
      const dateStr = d.toLocaleDateString('en-CA');
      const entry = map[dateStr];
      const isQualified = entry && (entry.menit_fokus >= 20 || entry.jeda_dipakai);
      if (isQualified) {
        streak++;
      } else if (i > 0) {
        // Hari ini belum 20 menit tidak memutus streak kemarin
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }
  const activeStreak = calculateStreak();

  // Data Heatmap 84 Hari Terakhir (12 Minggu gaya GitHub)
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
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function getDaysLeft(dateStr) {
    const diff = new Date(dateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  const totalDetikSemua = sessions.reduce((acc, item) => acc + item.durasi_detik, 0);
  const totalJam = (totalDetikSemua / 3600).toFixed(1);

  // HALAMAN LOGIN
  if (!session) {
    return (
      <div className="min-h-screen bg-[#F5F2EB] text-slate-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-emerald-900/10 p-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-emerald-800 text-amber-300 rounded-2xl">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-emerald-950">LokaPeta</h1>
              <p className="text-xs text-emerald-700 font-medium">Tracker Ekspedisi OSN Geografi</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 mt-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Email</label>
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Password</label>
              <input
                type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-700"
              />
            </div>
            {authMsg && <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded-xl">{authMsg}</p>}
            <button type="submit" disabled={authLoading}
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-xl transition cursor-pointer">
              {authLoading ? 'Memproses...' : isSignUp ? 'Daftar Akun Baru' : 'Masuk ke Markas'}
            </button>
          </form>

          <button onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-sm text-emerald-800 font-medium hover:underline cursor-pointer">
            {isSignUp ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun? Buat akun dulu'}
          </button>
        </div>
      </div>
    );
  }

  // APLIKASI UTAMA (R1)
  return (
    <div className={`min-h-screen pb-24 transition-colors ${darkMode ? 'bg-[#0B132B] text-slate-100' : 'bg-[#F5F2EB] text-slate-800'}`}>
      {/* Notifikasi Toast */}
      {toastMsg && (
        <div className="fixed top-16 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-emerald-900 text-amber-300 border border-amber-400/30 px-4 py-2.5 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> {toastMsg}
          </div>
        </div>
      )}

      {/* Header Atas */}
      <header className={`sticky top-0 z-10 backdrop-blur-md border-b px-4 py-3 ${darkMode ? 'bg-[#0B132B]/90 border-slate-800' : 'bg-[#F5F2EB]/90 border-emerald-900/10'}`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-800 text-amber-300 rounded-xl">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">LokaPeta</h1>
              <span className="text-[11px] opacity-70">Lvl {currentRank.lvl} • {totalXP.toLocaleString('id-ID')} XP</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Indikator Streak */}
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold text-xs">
              <Flame className="w-4 h-4 fill-current" /> {activeStreak} Hari
            </div>
            <button onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border cursor-pointer ${darkMode ? 'border-slate-700 bg-slate-800 text-amber-300' : 'border-slate-200 bg-white text-slate-700'}`}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => supabase.auth.signOut()}
              className={`p-2 rounded-xl border cursor-pointer ${darkMode ? 'border-slate-700 bg-slate-800 text-rose-400' : 'border-slate-200 bg-white text-rose-600'}`}>
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-5">
        {/* TAB 1: MARKAS */}
        {activeTab === 'markas' && (
          <>
            {/* Kartu Pangkat & XP */}
            <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-bold rounded-full">
                    Tingkat {currentRank.lvl}: {currentRank.nama}
                  </span>
                  <span className="font-mono text-xs text-emerald-200">{totalXP.toLocaleString('id-ID')} XP</span>
                </div>

                {/* Progress Bar Menuju Pangkat Berikutnya */}
                <div className="w-full h-2.5 bg-black/30 rounded-full overflow-hidden my-3">
                  <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: `${rankProgressPct}%` }} />
                </div>
                <p className="text-xs text-emerald-200">
                  {nextRank
                    ? `${(nextRank.min - totalXP).toLocaleString('id-ID')} XP lagi menuju ${nextRank.nama}`
                    : 'Pangkat Tertinggi Tercapai!'} • Total Fokus: <strong className="text-white">{totalJam} Jam</strong>
                </p>

                {/* Tombol Anti-Menunda: Mulai 5 Menit */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button onClick={handleQuickStart5Min}
                    className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-2xl inline-flex items-center gap-2 shadow-md transition cursor-pointer">
                    <Zap className="w-4 h-4 fill-current" /> Mulai 5 Menit Sekarang
                  </button>
                  <button onClick={handleUseStrategicPause}
                    className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-2xl inline-flex items-center gap-1.5 transition cursor-pointer">
                    <Shield className="w-4 h-4 text-amber-300" /> Jeda Strategis
                  </button>
                </div>
              </div>
            </div>

            {/* 3 Misi Harian Otomatis */}
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" /> Misi Ekspedisi Hari Ini
              </h3>
              <div className="space-y-2.5">
                {missions.map(m => (
                  <div key={m.id} className={`flex items-center justify-between p-3 rounded-2xl border ${
                    m.selesai
                      ? 'bg-emerald-500/10 border-emerald-500/30 opacity-75'
                      : darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#F8F6F0] border-slate-200/70'
                  }`}>
                    <div className="flex items-center gap-3">
                      {m.selesai
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        : <Circle className="w-5 h-5 text-slate-400 shrink-0" />}
                      <span className={`text-sm font-medium ${m.selesai ? 'line-through' : ''}`}>{m.judul}</span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400 shrink-0">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap Aktivitas 12 Minggu Terakhir */}
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" /> Jejak Aktivitas (84 Hari Terakhir)
                </h3>
                <span className="text-[11px] opacity-60">Min. 20m/hari = Streak</span>
              </div>
              <div className="grid grid-cols-14 gap-1.5">
                {getHeatmapDays().map(day => {
                  let color = darkMode ? 'bg-slate-800' : 'bg-slate-200/80';
                  if (day.mins >= 120) color = 'bg-emerald-500';
                  else if (day.mins >= 60) color = 'bg-emerald-600';
                  else if (day.mins >= 20) color = 'bg-emerald-700';
                  else if (day.mins > 0) color = 'bg-emerald-900/50';
                  return (
                    <div key={day.date} title={`${day.date}: ${day.mins} menit`}
                      className={`aspect-square rounded-sm ${color}`} />
                  );
                })}
              </div>
            </div>

            {/* Hitung Mundur OSN */}
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" /> Hitung Mundur OSN
              </h3>
              <div className="space-y-2.5">
                {events.map(ev => {
                  const days = getDaysLeft(ev.tanggal_target);
                  return (
                    <div key={ev.id} className={`flex items-center justify-between p-3.5 rounded-2xl border ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#F8F6F0] border-slate-200/70'}`}>
                      <div>
                        <p className="font-semibold text-sm">{ev.nama_event}</p>
                        <p className="text-xs opacity-60">{ev.tanggal_target} • {ev.status}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-emerald-800 text-amber-300 font-mono font-bold text-sm rounded-xl">
                          {days > 0 ? `H-${days}` : 'Hari H'}
                        </span>
                        <button onClick={() => handleDeleteEvent(ev.id)} className="text-slate-400 hover:text-rose-500 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddEvent} className="mt-4 pt-4 border-t border-slate-200/20 flex flex-col sm:flex-row gap-2">
                <input type="text" placeholder="Nama target baru..." value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3 py-2 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3 py-2 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />
                <button type="submit" className="px-4 py-2 bg-emerald-800 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-1 cursor-pointer">
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </form>
            </div>
          </>
        )}

        {/* TAB 2: EKSPEDISI (TIMER) */}
        {activeTab === 'ekspedisi' && (
          <>
            <div className={`rounded-3xl p-6 border text-center ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <div className="inline-flex p-1 rounded-xl bg-slate-500/10 mb-5">
                <button onClick={() => { if (!isRunning) { setTimerMode('stopwatch'); setAccumulatedSecs(0); } }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${timerMode === 'stopwatch' ? 'bg-emerald-800 text-white' : 'opacity-70'}`}>
                  Stopwatch
                </button>
                <button onClick={() => { if (!isRunning) { setTimerMode('pomodoro'); setAccumulatedSecs(0); } }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${timerMode === 'pomodoro' ? 'bg-emerald-800 text-white' : 'opacity-70'}`}>
                  Pomodoro ({pomodoroMins}m)
                </button>
                <button onClick={() => { if (!isRunning) { setTimerMode('5menit'); setAccumulatedSecs(0); } }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${timerMode === '5menit' ? 'bg-amber-500 text-slate-950' : 'opacity-70'}`}>
                  5 Menit
                </button>
              </div>

              <div className="max-w-md mx-auto mb-6 text-left">
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-60 mb-1.5">
                  Pilih Wilayah Materi (Silabus A–M)
                </label>
                <select disabled={isRunning || accumulatedSecs > 0} value={selectedKode} onChange={e => setSelectedKode(e.target.value)}
                  className={`w-full p-3 rounded-xl border text-sm font-medium ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-[#F8F6F0] border-slate-200'}`}>
                  {SILABUS_LENGKAP.map(item => (
                    <option key={item.kode} value={item.kode}>[{item.kode}] {item.nama}</option>
                  ))}
                </select>
              </div>

              <div className="font-mono text-5xl sm:text-6xl font-bold tracking-wider my-6 text-emerald-600 dark:text-amber-400">
                {formatTime(displaySecs)}
              </div>

              <input type="text" placeholder="Apa yang kamu pelajari hari ini? (Refleksi singkat)" value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full max-w-md mx-auto mb-5 px-4 py-2.5 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`} />

              <div className="flex items-center justify-center gap-3">
                {!isRunning ? (
                  <button onClick={handleStartTimer}
                    className="px-6 py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer">
                    <Play className="w-5 h-5 fill-current" /> {accumulatedSecs > 0 ? 'Lanjut' : 'Mulai'}
                  </button>
                ) : (
                  <button onClick={handlePauseTimer}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer">
                    <Pause className="w-5 h-5 fill-current" /> Jeda
                  </button>
                )}

                {(isRunning || accumulatedSecs > 0) && (
                  <button onClick={() => handleStopTimer()}
                    className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer">
                    <Square className="w-4 h-4 fill-current" /> Selesai & Simpan
                  </button>
                )}
              </div>
            </div>

            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" /> Log Ekspedisi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-sm opacity-60 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl border flex items-center justify-between ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#F8F6F0] border-slate-200/70'}`}>
                      <div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-800 text-amber-300 mr-2">Materi {s.kode_materi}</span>
                        <span className="font-semibold text-sm">{s.nama_materi}</span>
                        <p className="text-xs opacity-65 mt-1">{s.refleksi}</p>
                      </div>
                      <span className="font-mono font-bold text-sm text-emerald-600 dark:text-amber-400">
                        {formatTime(s.durasi_detik)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* TAB 3: SILABUS INTERAKTIF 13 MATERI */}
        {activeTab === 'silabus' && (
          <div className="space-y-3">
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <h2 className="font-bold text-lg flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-600" /> Silabus Resmi OSN Geografi
              </h2>
              <p className="text-xs opacity-70 mt-1">
                Ketuk status di sebelah kanan submateri untuk mengubah tahap penguasaan (Not Started → Learning → Reviewing → Mastered).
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
                <div key={mat.kode} className={`rounded-3xl border overflow-hidden ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
                  <button onClick={() => setExpandedMateri(isOpen ? '' : mat.kode)}
                    className="w-full p-4 flex items-center justify-between text-left cursor-pointer">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-800 text-amber-300 font-bold text-xs">{mat.kode}</span>
                        <span className="font-bold text-sm">{mat.nama}</span>
                      </div>
                      <p className="text-xs opacity-60 mt-1">{doneSub} dari {totalSub} submateri dikuasai • Target: {mat.targetJam} jam</p>
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xl bg-slate-500/10">
                      {Math.round((doneSub / totalSub) * 100)}%
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2 border-t border-slate-500/10 pt-3">
                      {mat.submateri.map(sub => {
                        const prog = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                        const status = prog ? prog.status : 'Not Started';
                        const badgeColors = {
                          'Not Started': 'bg-slate-500/15 text-slate-500',
                          'Learning': 'bg-amber-500/20 text-amber-600 dark:text-amber-300',
                          'Reviewing': 'bg-sky-500/20 text-sky-600 dark:text-sky-300',
                          'Mastered': 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300',
                        };
                        return (
                          <div key={sub} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${darkMode ? 'bg-slate-900/60' : 'bg-[#F8F6F0]'}`}>
                            <span className="text-xs font-medium">{sub}</span>
                            <button onClick={() => handleCycleTopicStatus(mat.kode, sub)}
                              className={`px-3 py-1 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer transition ${badgeColors[status]}`}>
                              {status}
                            </button>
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

        {/* TAB 4 & 5: PLACEHOLDER R2-R4 */}
        {(activeTab === 'kartu' || activeTab === 'latih') && (
          <div className={`rounded-3xl p-8 border text-center ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
            <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold capitalize">Wilayah {activeTab}</h3>
            <p className="text-sm opacity-70 mt-1 max-w-sm mx-auto">
              Segera hadir di Rilis R2 (Kartu Anki SM-2) dan Rilis R3 (Bank Soal & Latihan Hitungan Geografi)!
            </p>
          </div>
        )}
      </main>

      {/* Navigasi Bawah */}
      <nav className={`fixed bottom-0 inset-x-0 border-t px-2 py-2 backdrop-blur-lg ${darkMode ? 'bg-[#0B132B]/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
        <div className="max-w-md mx-auto flex justify-around items-center">
          {[
            { id: 'markas', label: 'Markas', icon: Compass },
            { id: 'ekspedisi', label: 'Ekspedisi', icon: Clock },
            { id: 'silabus', label: 'Silabus', icon: ListChecks },
            { id: 'kartu', label: 'Kartu', icon: Layers },
            { id: 'latih', label: 'Latih', icon: BookOpen },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition cursor-pointer ${
                  active ? 'bg-emerald-800 text-amber-300 font-bold' : 'opacity-60 hover:opacity-100'
                }`}>
                <Icon className="w-5 h-5" />
                <span className="text-[11px]">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
