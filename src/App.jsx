import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, MapPin, Award, BookOpen, Layers,
  Flame, Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles,
  Pencil, Check, X, Navigation, Crosshair, SkipForward, Coffee,
  Trophy, CloudCheck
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

function formatTanggalHariIni() {
  return new Date().toLocaleDateString('id-ID', {
    timeZone: 'Asia/Jakarta',
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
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

// Latar Belakang Ceramic Atlas Topografi (Lembut, Berwarna Geospasial, dan Tembus di Balik Kartu Kaca)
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
    // Tema Utama: Ceramic Atlas Kepulauan Indonesia (Biru Laut Dangkal, Hijau Dataran, & Pasir Terakota Lembut)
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

      {/* Kontur Topografi RBI + Gratikul Lintang-Bujur */}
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

      {/* Garis Khatulistiwa Tipis */}
      <div className={`absolute top-[48%] inset-x-0 border-t border-dashed flex justify-between px-4 text-[8.5px] font-mono tracking-widest ${
        darkMode ? 'border-emerald-400/20 text-emerald-300/35' : 'border-emerald-900/20 text-emerald-950/35'
      }`}>
        <span>0°00'00" EQUATOR • NUSANTARA</span>
        <span>PROYEKSI MERCATOR</span>
      </div>

      {/* Mawar Angin Kartografi Halus */}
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
  const [selectedKode, setSelectedKode] = useState('A');
  const [isRunning, setIsRunning] = useState(false);
  const [accumulatedSecs, setAccumulatedSecs] = useState(0);
  const [displaySecs, setDisplaySecs] = useState(25 * 60);
  const [refleksi, setRefleksi] = useState('');
  const startTimeRef = useRef(null);

  // Daftar Tugas Sesi (Tasks)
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
    ]);
    updateSyncTimestamp();
  }

  function getTargetSeconds() {
    if (timerMode === '5menit') return 5 * 60;
    if (pomoPhase === 'focus') return 25 * 60;
    if (pomoPhase === 'shortBreak') return 5 * 60;
    return 15 * 60;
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
  }, [isRunning, accumulatedSecs, timerMode, pomoPhase, pomoCycleCount]);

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
        setDisplaySecs(15 * 60);
        showToast(`Siklus #${pomoCycleCount} selesai! Istirahat Panjang 15 menit.`);
      } else {
        setPomoPhase('shortBreak');
        setDisplaySecs(5 * 60);
        showToast(`Siklus #${pomoCycleCount} selesai! Istirahat Pendek 5 menit.`);
      }
    } else {
      const nextCycle = pomoPhase === 'longBreak' ? 1 : pomoCycleCount + 1;
      setPomoCycleCount(nextCycle);
      setPomoPhase('focus');
      setDisplaySecs(25 * 60);
      showToast(`Istirahat selesai! Siap masuk Siklus Fokus #${nextCycle}.`);
    }
  }

  function switchPomoPhase(phase) {
    if (isRunning) return;
    setAccumulatedSecs(0);
    setPomoPhase(phase);
    if (phase === 'focus') setDisplaySecs(25 * 60);
    else if (phase === 'shortBreak') setDisplaySecs(5 * 60);
    else setDisplaySecs(15 * 60);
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

  async function fetchOrInitMissions() {
    const today = getTodayWIB();
    const { data } = await supabase.from('daily_missions').select('*').eq('tanggal_wib', today);
    if (data && data.length > 0) {
      setMissions(data);
    } else if (session) {
      const defaultMissions = [
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_5m', judul: 'Pemanasan ekspedisi minimal 5 menit', xp_reward: 50, selesai: false },
        { user_id: session.user.id, tanggal_wib: today, kode_misi: 'misi_25m', judul: 'Selesaikan 1 siklus Pomodoro fokus (25 menit)', xp_reward: 100, selesai: false },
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

  const totalDetikSemua = sessions.reduce((acc, item) => acc + item.durasi_detik, 0);
  const totalJam = (totalDetikSemua / 3600).toFixed(1);
  const nearestEvent = events[0];
  const nearestDaysLeft = nearestEvent ? Math.max(0, getDaysLeft(nearestEvent.tanggal_target)) : 0;
  const completedMissionsCount = missions.filter(m => m.selesai).length;
  const missionPct = missions.length > 0 ? Math.round((completedMissionsCount / missions.length) * 100) : 0;

  const activeTheme = (activeTab === 'ekspedisi' && timerMode === 'pomodoro') ? pomoPhase : 'default';

  // CERAMIC FROSTED GLASS STYLES (Persis referensi web21.pdf: kartu kaca putih susu mengilap dengan highlight putih)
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
    <div className={`min-h-screen pb-28 relative transition-colors duration-500 ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
      <CeramicGeoBackdrop darkMode={darkMode} activeTheme={activeTheme} />

      {toastMsg && (
        <div className="fixed top-20 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-slate-900/90 backdrop-blur-xl text-amber-300 border border-white/20 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" /> {toastMsg}
          </div>
        </div>
      )}

      {/* Header Ceramic Glass dengan Tanggal Hari Ini */}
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
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25">
                  {currentRank.elevasi}
                </span>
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
        {/* TAB 1: MARKAS (Gaya Ceramic Glass Dashboard ala web21.pdf hal. 21) */}
        {activeTab === 'markas' && (
          <>
            {/* Kartu Utama: Tanggal, 3 Pilar Statistik (Countdown, Streak, Total XP) & Pangkat Geografi */}
            <div className={`rounded-3xl p-5 sm:p-6 ${ceramicCard}`}>
              {/* Baris Atas: Tanggal Hari Ini & Status Tersimpan */}
              <div className="flex items-center justify-between text-xs pb-3 mb-4 border-b border-slate-500/10">
                <span className="font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  {formatTanggalHariIni()}
                </span>
                <span className="text-[11px] font-mono opacity-60">
                  Tersimpan {lastSyncedTime || 'Baru saja'} • 07°33'S 109°40'E
                </span>
              </div>

              {/* 3 Pilar Statistik Besar (Countdown • Streak • Total XP) */}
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

                <div className={`p-3 rounded-2xl ${ceramicInner}`}>
                  <p className="text-[11px] font-semibold opacity-65">Total XP</p>
                  <p className="text-xl sm:text-2xl font-black text-sky-700 dark:text-sky-300 mt-0.5">
                    {totalXP.toLocaleString('id-ID')}
                  </p>
                  <p className="text-[10px] font-mono opacity-60 mt-0.5">{totalJam} Jam Fokus</p>
                </div>
              </div>

              {/* Kartu Pangkat & Progres Elevasi */}
              <div className={`mt-4 p-4 rounded-2xl ${ceramicInner}`}>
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
                  <span>Elevasi: <strong>{currentRank.elevasi}</strong></span>
                  <span>
                    {nextRank ? `${(nextRank.min - totalXP).toLocaleString('id-ID')} XP menuju ${nextRank.nama}` : 'Puncak Tertinggi!'}
                  </span>
                </div>
              </div>

              {/* Kartu Target Ekspedisi Utama (Gaya Target Kampus Impian di PDF hal. 21) */}
              <div className="mt-4 pt-4 border-t border-slate-500/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono font-bold uppercase tracking-wider opacity-60">TARGET EKSPEDISI UTAMA</p>
                    <p className="text-sm font-extrabold">Medali Emas OSN Geografi</p>
                    <p className="text-xs opacity-70">Pelatnas IESO • Selesaikan 13 Silabus (A–M)</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={handleQuickStart5Min}
                    className="px-4 py-2.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 shadow-md transition cursor-pointer">
                    <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" /> Mulai 5 Menit
                  </button>
                  <button onClick={handleUseStrategicPause}
                    className={`px-3 py-2.5 text-xs font-bold rounded-2xl inline-flex items-center gap-1.5 transition cursor-pointer ${ceramicInner}`}>
                    <Shield className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" /> Jeda
                  </button>
                </div>
              </div>
            </div>

            {/* Target Hari Ini dengan Badge Persentase Selesai (ala web21.pdf hal. 2 & 20) */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-extrabold text-sm flex items-center gap-2">
                    Target hari ini
                  </h3>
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
                    m.selesai
                      ? 'bg-emerald-500/15 border border-emerald-500/35'
                      : ceramicInner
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

            {/* Hitung Mundur OSN (Bisa Edit Langsung) */}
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

            {/* Aktivitas Harian Heatmap (ala web21.pdf hal. 19) */}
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

        {/* TAB 2: EKSPEDISI (TIMER POMODORO SIKLUS + STOPWATCH CERAMIC GLASS) */}
        {activeTab === 'ekspedisi' && (
          <>
            <div className="flex justify-center">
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
            </div>

            <div className={`rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden ${ceramicCard}`}>
              {timerMode === 'pomodoro' && (
                <div className={`inline-flex items-center justify-center gap-1 p-1 rounded-2xl mb-5 border ${
                  darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-900/5 border-white'
                }`}>
                  {[
                    { id: 'focus', label: 'Fokus (25m)' },
                    { id: 'shortBreak', label: 'Short Break (5m)' },
                    { id: 'longBreak', label: 'Long Break (15m)' },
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

              {/* Pill Sektor Materi ala Pilihan Subtes di web21.pdf hal. 16 */}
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

              {/* Angka Timer Besar */}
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
                    {pomoPhase === 'focus' ? 'Waktunya fokus!' : pomoPhase === 'shortBreak' ? 'Istirahat pendek 5 menit' : 'Istirahat panjang 15 menit'}
                  </p>
                )}
              </div>

              {/* Tombol Utama */}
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

            {/* Tasks Sesi */}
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

            {/* Riwayat Sesi */}
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <h3 className="font-extrabold text-sm mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Riwayat Sesi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-xs opacity-65 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl flex items-center justify-between ${ceramicInner}`}>
                      <div>
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 mr-2">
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
            <div className={`rounded-3xl p-5 ${ceramicCard}`}>
              <h2 className="font-extrabold text-base flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Atlas Silabus OSN Geografi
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
                    <div className="px-4 pb-4 space-y-2 border-t border-slate-500/10 pt-3">
                      {mat.submateri.map(sub => {
                        const prog = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                        const status = prog ? prog.status : 'Not Started';
                        const badgeColors = {
                          'Not Started': 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
                          'Learning': 'bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-500/35',
                          'Reviewing': 'bg-sky-500/20 text-sky-900 dark:text-sky-300 border-sky-500/35',
                          'Mastered': 'bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border-emerald-500/35',
                        };
                        return (
                          <div key={sub} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${ceramicInner}`}>
                            <span className="text-xs font-semibold">{sub}</span>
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
          <div className={`rounded-3xl p-8 text-center ${ceramicCard}`}>
            <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold capitalize">Wilayah {activeTab}</h3>
            <p className="text-xs opacity-70 mt-1 max-w-sm mx-auto">
              Segera dibuka pada Rilis R2 (Flashcard Spaced Repetition Anki SM-2) dan Rilis R3 (Bank Soal & Kalkulator Geografi).
            </p>
          </div>
        )}
      </main>

      {/* Floating Pill Navbar ala web21.pdf dengan Tombol Aktif Bulat Bercahaya */}
      <nav className="fixed bottom-3 inset-x-0 z-30 px-4">
        <div className={`max-w-md mx-auto flex justify-around items-center px-2 py-2 rounded-full backdrop-blur-2xl border shadow-[0_10px_35px_rgba(15,23,42,0.12)] ${
          darkMode
            ? 'bg-slate-900/75 border-white/15'
            : 'bg-white/75 border-white ring-1 ring-slate-900/5'
        }`}>
          {[
            { id: 'markas', label: 'Markas', icon: Compass },
            { id: 'ekspedisi', label: 'Timer', icon: Clock },
            { id: 'silabus', label: 'Silabus', icon: ListChecks },
            { id: 'kartu', label: 'Flash', icon: Layers },
            { id: 'latih', label: 'Latih', icon: BookOpen },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold shadow-lg -translate-y-1.5 border-2 border-white/80'
                    : 'opacity-60 hover:opacity-100'
                }`}>
                <Icon className="w-4 h-4" />
                <span className="text-[10px] mt-0.5 tracking-tight">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
