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
              {authLoading ? 'Menghubungkan Satelit...' : isSignUp ? 'Daftarkan Penjelajah' : 'Masuk ke Markas'}
            </button>
          </form>

          <button onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-xs text-emerald-300 font-medium hover:underline cursor-pointer">
            {isSignUp ? 'Sudah terdaftar? Masuk ke Markas' : 'Penjelajah baru? Buat akun ekspedisi'}
          </button>
        </div>
      </div>
    );
  }

  // APLIKASI UTAMA (GLASSMORPHISM GEOSPATIAL)
  return (
    <div className={`min-h-screen pb-28 relative transition-colors duration-300 ${
      darkMode ? 'bg-[#07111A] text-slate-100' : 'bg-[#EAE6DC] text-slate-800'
    }`}>
      <TopoBackdrop darkMode={darkMode} />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-emerald-950/90 backdrop-blur-xl text-amber-300 border border-amber-400/40 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" /> {toastMsg}
          </div>
        </div>
      )}

      {/* Header Glassmorphism */}
      <header className={`sticky top-0 z-20 backdrop-blur-xl border-b px-4 py-3 ${
        darkMode ? 'bg-[#07111A]/75 border-white/10' : 'bg-[#F5F2EB]/75 border-emerald-950/10'
      }`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-emerald-600 to-teal-800 text-amber-300 rounded-xl shadow-md border border-white/15">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base tracking-tight leading-none">LokaPeta</h1>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-500 dark:text-emerald-300 border border-emerald-500/30">
                  {currentRank.elevasi}
                </span>
              </div>
              <span className="text-[11px] font-mono opacity-70">
                Lvl {currentRank.lvl} • {totalXP.toLocaleString('id-ID')} XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-bold text-xs">
              <Flame className="w-3.5 h-3.5 fill-current" /> {activeStreak}d
            </div>
            <button onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border backdrop-blur-md cursor-pointer transition ${
                darkMode ? 'border-white/10 bg-white/5 text-amber-300 hover:bg-white/10' : 'border-emerald-900/10 bg-white/70 text-slate-700 hover:bg-white'
              }`} title="Ganti Atmosfer">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => supabase.auth.signOut()}
              className={`p-2 rounded-xl border backdrop-blur-md cursor-pointer transition ${
                darkMode ? 'border-white/10 bg-white/5 text-rose-400 hover:bg-white/10' : 'border-emerald-900/10 bg-white/70 text-rose-600 hover:bg-white'
              }`} title="Keluar Markas">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-5 relative z-10">
        {/* TAB 1: MARKAS */}
        {activeTab === 'markas' && (
          <>
            {/* Kartu Utama Pangkat & Kartografi */}
            <div className="rounded-3xl p-6 relative overflow-hidden bg-gradient-to-br from-emerald-900/90 via-teal-950/90 to-slate-950/95 backdrop-blur-2xl text-white border border-emerald-400/25 shadow-2xl">
              {/* Kompas Mawar Angin Dekoratif */}
              <Globe className="w-44 h-44 text-emerald-400/10 absolute -right-8 -bottom-8 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 bg-amber-400/20 border border-amber-300/30 text-amber-300 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
                    <Navigation className="w-3 h-3" /> Tingkat {currentRank.lvl}: {currentRank.nama}
                  </span>
                  <span className="font-mono text-xs text-emerald-300/90">
                    07°33'S 109°40'E
                  </span>
                </div>

                {/* Progress Bar Elevasi XP */}
                <div className="w-full h-2.5 bg-black/40 rounded-full overflow-hidden my-3 border border-white/10">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-amber-400 transition-all duration-500" style={{ width: `${rankProgressPct}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-200/90">
                  <span>
                    {nextRank
                      ? `${(nextRank.min - totalXP).toLocaleString('id-ID')} XP menuju ${nextRank.nama}`
                      : 'Puncak Kartografi Tercapai!'}
                  </span>
                  <span>Fokus: <strong className="text-white">{totalJam} Jam</strong></span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button onClick={handleQuickStart5Min}
                    className="px-5 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-sm rounded-2xl inline-flex items-center gap-2 shadow-lg shadow-amber-500/20 transition cursor-pointer">
                    <Zap className="w-4 h-4 fill-current" /> Mulai 5 Menit
                  </button>
                  <button onClick={handleUseStrategicPause}
                    className="px-4 py-3 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 text-white font-semibold text-xs rounded-2xl inline-flex items-center gap-1.5 transition cursor-pointer">
                    <Shield className="w-4 h-4 text-amber-300" /> Jeda Strategis
                  </button>
                </div>
              </div>
            </div>

            {/* Hitung Mundur OSN (Bisa Edit Langsung!) */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-500" /> Target Ekspedisi OSN
                </h3>
                <span className="text-[11px] opacity-60">Klik pensil untuk ubah</span>
              </div>

              <div className="space-y-2.5">
                {events.map(ev => {
                  const days = getDaysLeft(ev.tanggal_target);
                  const isEditing = editingEventId === ev.id;

                  if (isEditing) {
                    return (
                      <div key={ev.id} className={`p-3.5 rounded-2xl space-y-2.5 ${glassSubCard} border-amber-400/50`}>
                        <input
                          type="text"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                          className={`w-full px-3 py-1.5 text-sm rounded-xl ${glassInput}`}
                          placeholder="Nama tahap OSN"
                        />
                        <div className="flex flex-wrap gap-2">
                          <input
                            type="date"
                            value={editDate}
                            onChange={e => setEditDate(e.target.value)}
                            className={`flex-1 px-3 py-1.5 text-xs rounded-xl ${glassInput}`}
                          />
                          <select
                            value={editStatus}
                            onChange={e => setEditStatus(e.target.value)}
                            className={`px-3 py-1.5 text-xs rounded-xl ${glassInput}`}
                          >
                            <option value="Perkiraan">Perkiraan</option>
                            <option value="Resmi">Resmi</option>
                            <option value="Target Pribadi">Target Pribadi</option>
                          </select>
                        </div>
                        <div className="flex justify-end gap-2 pt-1">
                          <button onClick={() => setEditingEventId(null)}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-500/20 hover:bg-slate-500/30 inline-flex items-center gap-1 cursor-pointer">
                            <X className="w-3.5 h-3.5" /> Batal
                          </button>
                          <button onClick={() => handleSaveEditEvent(ev.id)}
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center gap-1 cursor-pointer">
                            <Check className="w-3.5 h-3.5" /> Simpan
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={ev.id} className={`flex items-center justify-between p-3.5 rounded-2xl transition ${glassSubCard}`}>
                      <div>
                        <p className="font-bold text-sm">{ev.nama_event}</p>
                        <p className="text-xs font-mono opacity-65 mt-0.5">{ev.tanggal_target} • {ev.status}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-emerald-600/25 border border-emerald-500/30 text-emerald-700 dark:text-amber-300 font-mono font-bold text-xs rounded-xl">
                          {days > 0 ? `H-${days}` : days === 0 ? 'Hari H' : `H+${Math.abs(days)}`}
                        </span>
                        <button onClick={() => startEditingEvent(ev)}
                          className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-amber-500/20 hover:text-amber-500 transition cursor-pointer"
                          title="Edit Tanggal">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteEvent(ev.id)}
                          className="p-1.5 rounded-lg opacity-60 hover:opacity-100 hover:bg-rose-500/20 hover:text-rose-500 transition cursor-pointer"
                          title="Hapus">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Form Tambah Target Baru */}
              <form onSubmit={handleAddEvent} className="mt-4 pt-4 border-t border-slate-500/15 flex flex-col sm:flex-row gap-2">
                <input type="text" placeholder="Tambah target baru (misal: Tryout Nasional)" value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3.5 py-2 text-sm rounded-xl ${glassInput}`} />
                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3.5 py-2 text-sm rounded-xl ${glassInput}`} />
                <button type="submit" className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-1 shadow-md cursor-pointer transition">
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </form>
            </div>

            {/* 3 Misi Harian Otomatis */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-500" /> Misi Ekspedisi Hari Ini
              </h3>
              <div className="space-y-2.5">
                {missions.map(m => (
                  <div key={m.id} className={`flex items-center justify-between p-3 rounded-2xl transition ${
                    m.selesai
                      ? 'bg-emerald-500/15 border border-emerald-500/30 opacity-75'
                      : glassSubCard
                  }`}>
                    <div className="flex items-center gap-3">
                      {m.selesai
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        : <Circle className="w-5 h-5 opacity-40 shrink-0" />}
                      <span className={`text-xs sm:text-sm font-medium ${m.selesai ? 'line-through' : ''}`}>{m.judul}</span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-600 dark:text-amber-300 shrink-0">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap Aktivitas 84 Hari */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-500" /> Peta Konsistensi (84 Hari)
                </h3>
                <span className="text-[11px] font-mono opacity-60">≥20m = Streak</span>
              </div>
              <div className="grid grid-cols-14 gap-1.5">
                {getHeatmapDays().map(day => {
                  let color = darkMode ? 'bg-white/5 border border-white/5' : 'bg-emerald-950/10';
                  if (day.mins >= 120) color = 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]';
                  else if (day.mins >= 60) color = 'bg-emerald-500';
                  else if (day.mins >= 20) color = 'bg-emerald-600';
                  else if (day.mins > 0) color = 'bg-emerald-800/60';
                  return (
                    <div key={day.date} title={`${day.date}: ${day.mins} menit`}
                      className={`aspect-square rounded-[4px] transition-transform hover:scale-125 ${color}`} />
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: EKSPEDISI (TIMER) */}
        {activeTab === 'ekspedisi' && (
          <>
            <div className={`rounded-3xl p-6 text-center relative overflow-hidden ${glassCard}`}>
              <div className="inline-flex p-1 rounded-2xl bg-black/15 dark:bg-white/5 border border-white/10 mb-5">
                {[
                  { id: 'stopwatch', label: 'Stopwatch' },
                  { id: 'pomodoro', label: `Pomodoro (${pomodoroMins}m)` },
                  { id: '5menit', label: '5 Menit' },
                ].map(m => (
                  <button key={m.id}
                    onClick={() => { if (!isRunning) { setTimerMode(m.id); setAccumulatedSecs(0); } }}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      timerMode === m.id
                        ? 'bg-emerald-600 text-white shadow'
                        : 'opacity-70 hover:opacity-100'
                    }`}>
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="max-w-md mx-auto mb-6 text-left">
                <label className="block text-[11px] font-mono uppercase tracking-widest opacity-65 mb-1.5">
                  Sektor Materi (Silabus A–M)
                </label>
                <select disabled={isRunning || accumulatedSecs > 0} value={selectedKode} onChange={e => setSelectedKode(e.target.value)}
                  className={`w-full p-3 rounded-xl text-sm font-semibold ${glassInput}`}>
                  {SILABUS_LENGKAP.map(item => (
                    <option key={item.kode} value={item.kode} className="bg-slate-900 text-white">
                      [{item.kode}] {item.nama}
                    </option>
                  ))}
                </select>
              </div>

              {/* Display Timer Glass */}
              <div className={`max-w-sm mx-auto py-5 px-6 rounded-3xl my-5 border ${
                darkMode ? 'bg-black/30 border-emerald-400/20' : 'bg-white/60 border-emerald-900/15'
              }`}>
                <div className="font-mono text-5xl sm:text-6xl font-black tracking-wider text-emerald-700 dark:text-amber-300">
                  {formatTime(displaySecs)}
                </div>
                <p className="text-[11px] font-mono opacity-60 mt-2">
                  {isRunning ? '● PENCATATAN SATELIT AKTIF' : 'SIAP BERANGKAT EKSPEDISI'}
                </p>
              </div>

              <input type="text" placeholder="Catatan lapangan sesi ini (misal: Sirkulasi Walker & ENSO)" value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full max-w-md mx-auto mb-5 px-4 py-2.5 text-sm rounded-xl ${glassInput}`} />

              <div className="flex items-center justify-center gap-3">
                {!isRunning ? (
                  <button onClick={handleStartTimer}
                    className="px-7 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-lg cursor-pointer transition">
                    <Play className="w-5 h-5 fill-current" /> {accumulatedSecs > 0 ? 'Lanjut' : 'Mulai'}
                  </button>
                ) : (
                  <button onClick={handlePauseTimer}
                    className="px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl inline-flex items-center gap-2 shadow-lg cursor-pointer transition">
                    <Pause className="w-5 h-5 fill-current" /> Jeda
                  </button>
                )}

                {(isRunning || accumulatedSecs > 0) && (
                  <button onClick={() => handleStopTimer()}
                    className="px-6 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-lg cursor-pointer transition">
                    <Square className="w-4 h-4 fill-current" /> Selesai & Simpan
                  </button>
                )}
              </div>
            </div>

            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <h3 className="font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-500" /> Log Ekspedisi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-sm opacity-60 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl flex items-center justify-between ${glassSubCard}`}>
                      <div>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-emerald-600/25 text-emerald-700 dark:text-amber-300 mr-2">
                          {s.kode_materi}
                        </span>
                        <span className="font-bold text-sm">{s.nama_materi}</span>
                        <p className="text-xs opacity-65 mt-1">{s.refleksi}</p>
                      </div>
                      <span className="font-mono font-bold text-sm text-emerald-700 dark:text-amber-300">
                        {formatTime(s.durasi_detik)}
                      </span>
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
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <h2 className="font-bold text-base uppercase tracking-wider flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-500" /> Atlas Silabus OSN Geografi
              </h2>
              <p className="text-xs opacity-70 mt-1">
                Ketuk label status di kanan submateri untuk memperbarui penguasaan (+40 XP Reviewing, +100 XP Mastered).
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
                <div key={mat.kode} className={`rounded-3xl overflow-hidden ${glassCard}`}>
                  <button onClick={() => setExpandedMateri(isOpen ? '' : mat.kode)}
                    className="w-full p-4 flex items-center justify-between text-left cursor-pointer">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600/30 border border-emerald-500/30 text-emerald-700 dark:text-amber-300 font-mono font-bold text-xs">
                          {mat.kode}
                        </span>
                        <span className="font-bold text-sm">{mat.nama}</span>
                      </div>
                      <p className="text-xs opacity-65 mt-1">{doneSub}/{totalSub} submateri dikuasai • Target: {mat.targetJam} jam</p>
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xl bg-white/10 border border-white/10">
                      {Math.round((doneSub / totalSub) * 100)}%
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2 border-t border-white/10 pt-3">
                      {mat.submateri.map(sub => {
                        const prog = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                        const status = prog ? prog.status : 'Not Started';
                        const badgeColors = {
                          'Not Started': 'bg-slate-500/20 text-slate-400 border-slate-500/20',
                          'Learning': 'bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/30',
                          'Reviewing': 'bg-sky-500/20 text-sky-600 dark:text-sky-300 border-sky-500/30',
                          'Mastered': 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
                        };
                        return (
                          <div key={sub} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${glassSubCard}`}>
                            <span className="text-xs font-medium">{sub}</span>
                            <button onClick={() => handleCycleTopicStatus(mat.kode, sub)}
                              className={`px-3 py-1 rounded-xl text-[11px] font-bold border shrink-0 cursor-pointer transition ${badgeColors[status]}`}>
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

        {/* TAB 4 & 5 */}
        {(activeTab === 'kartu' || activeTab === 'latih') && (
          <div className={`rounded-3xl p-8 text-center ${glassCard}`}>
            <MapPin className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold capitalize">Wilayah {activeTab}</h3>
            <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
              Segera dibuka pada Rilis R2 (Flashcard Spaced Repetition Anki SM-2) dan Rilis R3 (Bank Soal & Kalkulator Geografi).
            </p>
          </div>
        )}
      </main>

      {/* Navigasi Bawah Floating Glass */}
      <nav className="fixed bottom-3 inset-x-0 z-30 px-4">
        <div className={`max-w-md mx-auto flex justify-around items-center p-2 rounded-3xl backdrop-blur-2xl border shadow-2xl ${
          darkMode ? 'bg-slate-900/80 border-white/15' : 'bg-white/80 border-emerald-950/15'
        }`}>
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
                className={`flex flex-col items-center gap-1 px-3.5 py-2 rounded-2xl transition cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-emerald-600 to-teal-800 text-amber-300 font-bold shadow-md border border-white/15'
                    : 'opacity-60 hover:opacity-100'
                }`}>
                <Icon className="w-4 h-4" />
                <span className="text-[10px] tracking-wide">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
