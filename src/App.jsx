import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, MapPin, Award, BookOpen, Layers, Map,
  Flame, Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles,
  Pencil, Check, X, Navigation, Globe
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

const PANGKAT_LIST = [
  { lvl: 1, nama: 'Pengamat Cakrawala', min: 0, max: 500, elevasi: '120 mdpl' },
  { lvl: 2, nama: 'Kartografer Pemula', min: 501, max: 1500, elevasi: '450 mdpl' },
  { lvl: 3, nama: 'Surveyor Lapangan', min: 1501, max: 3000, elevasi: '890 mdpl' },
  { lvl: 4, nama: 'Analis Spasial', min: 3001, max: 5000, elevasi: '1.350 mdpl' },
  { lvl: 5, nama: 'Penjelajah Geosfer', min: 5001, max: 8000, elevasi: '1.920 mdpl' },
  { lvl: 6, nama: 'Ahli Klimatologi & Hidrosfer', min: 8001, max: 12000, elevasi: '2.480 mdpl' },
  { lvl: 7, nama: 'Geograf Regional', min: 12001, max: 17000, elevasi: '3.100 mdpl' },
  { lvl: 8, nama: 'Perencana Tata Ruang', min: 17001, max: 23000, elevasi: '3.676 mdpl' },
  { lvl: 9, nama: 'Komandan Ekspedisi', min: 23001, max: 30000, elevasi: '4.200 mdpl' },
  { lvl: 10, nama: 'Kandidat Elit OSN', min: 30001, max: 40000, elevasi: '4.884 mdpl' },
  { lvl: 11, nama: 'Calon Finalis Nasional', min: 40001, max: 55000, elevasi: '6.190 mdpl' },
  { lvl: 12, nama: 'Grand Geographer', min: 55001, max: 999999, elevasi: '8.848 mdpl' },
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

// Komponen Latar Belakang Garis Kontur Topografi & Grid Koordinat
function TopoBackdrop({ darkMode }) {
  const strokeColor = darkMode ? 'rgba(52, 211, 153, 0.08)' : 'rgba(6, 95, 70, 0.08)';
  const gridColor = darkMode ? 'rgba(148, 163, 184, 0.04)' : 'rgba(15, 23, 42, 0.04)';
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Glow Cahaya Ambient untuk Efek Glass */}
      <div className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-emerald-500/15' : 'bg-emerald-400/25'}`} />
      <div className={`absolute top-1/3 -right-32 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-cyan-500/15' : 'bg-amber-300/25'}`} />
      <div className={`absolute -bottom-32 left-1/4 w-96 h-96 rounded-full blur-3xl ${darkMode ? 'bg-indigo-500/15' : 'bg-teal-300/25'}`} />

      {/* Pola Peta Topografi & Grid Lintang-Bujur */}
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="topo-grid" width="160" height="160" patternUnits="userSpaceOnUse">
            <path d="M 160 0 L 0 0 0 160" fill="none" stroke={gridColor} strokeWidth="1" />
            <path d="M0,40 Q40,10 80,40 T160,40" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M0,80 Q50,50 90,85 T160,80" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <path d="M0,125 Q35,100 85,125 T160,125" fill="none" stroke={strokeColor} strokeWidth="1.2" />
            <ellipse cx="80" cy="80" rx="28" ry="16" fill="none" stroke={strokeColor} strokeWidth="1" strokeDasharray="3 3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#topo-grid)" />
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
  const [darkMode, setDarkMode] = useState(true); // Default mode Samudra Malam agar glass makin menonjol
  const [activeTab, setActiveTab] = useState('markas');
  const [toastMsg, setToastMsg] = useState('');

  // Data Aplikasi
  const [sessions, setSessions] = useState([]);
  const [events, setEvents] = useState([]);
  const [xpEvents, setXpEvents] = useState([]);
  const [dailySummaries, setDailySummaries] = useState([]);
  const [missions, setMissions] = useState([]);
  const [topicProgress, setTopicProgress] = useState([]);
  const [expandedMateri, setExpandedMateri] = useState('A');

  // State Tambah & Edit Countdown
  const [newEventName, setNewEventName] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [editingEventId, setEditingEventId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editStatus, setEditStatus] = useState('');

  // Timer Ekspedisi
  const [timerMode, setTimerMode] = useState('stopwatch');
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
    if (session) loadAllData();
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
      const defaultMissions = [
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_5m', judul: 'Pemanasan ekspedisi minimal 5 menit', xp_reward: 50, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_25m', judul: 'Selesaikan 1 sesi fokus minimal 25 menit', xp_reward: 100, selesai: false },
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
    showToast(`Misi selesai! +${targetMission.xp_reward} XP`);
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
      refleksi: refleksi || 'Sesi belajar rutin'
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

    await addXp(`Fokus [${materiObj.kode}] ${menitSesi} mnt${isComeback ? ' (Bonus Comeback 2x!)' : ''}`, xpEarned);

    if (menitSesi >= 5) await completeMission('misi_5m');
    if (menitSesi >= 25) await completeMission('misi_25m');

    setRefleksi('');
    await loadAllData();
    showToast(`Tersimpan! +${xpEarned} XP diperoleh!`);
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
  }

  // CRUD Countdown (Tambah, Edit Inline, Hapus)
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
      showToast('Jadwal berhasil diperbarui!');
    }
  }

  async function handleDeleteEvent(id) {
    await supabase.from('countdown_events').delete().eq('id', id);
    fetchEvents();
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
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  }

  function getDaysLeft(dateStr) {
    const diff = new Date(dateStr) - new Date();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  const totalDetikSemua = sessions.reduce((acc, item) => acc + item.durasi_detik, 0);
  const totalJam = (totalDetikSemua / 3600).toFixed(1);

  // Class Helper Glassmorphism
  const glassCard = darkMode
    ? 'bg-slate-900/55 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
    : 'bg-white/65 backdrop-blur-xl border border-emerald-950/10 shadow-[0_8px_32px_rgba(6,78,59,0.08)]';

  const glassSubCard = darkMode
    ? 'bg-white/5 backdrop-blur-md border border-white/10 hover:border-emerald-400/30'
    : 'bg-white/75 backdrop-blur-md border border-emerald-900/10 hover:border-emerald-600/30';

  const glassInput = darkMode
    ? 'bg-slate-950/60 border border-white/15 text-slate-100 placeholder-slate-400 focus:border-emerald-400 focus:outline-none'
    : 'bg-white/80 border border-emerald-900/15 text-slate-800 placeholder-slate-400 focus:border-emerald-700 focus:outline-none';

  // HALAMAN LOGIN GLASSMORPHISM
  if (!session) {
    return (
      <div className="min-h-screen bg-[#071318] text-slate-100 flex items-center justify-center p-4 relative overflow-hidden">
        <TopoBackdrop darkMode={true} />
        <div className="max-w-md w-full bg-slate-900/60 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/15 p-8 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3.5 bg-gradient-to-br from-emerald-600 to-teal-800 text-amber-300 rounded-2xl shadow-lg border border-white/15">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-white">LokaPeta</h1>
              <p className="text-xs text-emerald-300 font-mono">06°12'S 106°49'E • OSN GEOGRAFI</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 mt-6">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-emerald-300/80 mb-1.5">Koordinat Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-emerald-400" />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-widest text-emerald-300/80 mb-1.5">Kata Sandi</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-emerald-400" />
            </div>
            {authMsg && <p className="text-sm text-amber-300 bg-amber-500/15 border border-amber-400/30 p-3 rounded-xl">{authMsg}</p>}
            <button type="submit" disabled={authLoading}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-xl shadow-lg transition cursor-pointer">
