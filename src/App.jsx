import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, MapPin, Award, BookOpen, Layers,
  Flame, Shield, Zap, CheckCircle2, Circle, ListChecks, Sparkles,
  Pencil, Check, X, Navigation, Crosshair, SkipForward, Coffee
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

// Latar Belakang Kartografi Dinamis: Berubah suasana saat mode Pomodoro Fokus / Short Break / Long Break
function CartographyBackdrop({ darkMode, activeTheme }) {
  // activeTheme: 'default' | 'focus' | 'shortBreak' | 'longBreak'
  const getBackgroundGradient = () => {
    if (activeTheme === 'focus') {
      // Tema Terakota / Punggungan Vulkanik (Hangat & Energik ala Pomofocus)
      return darkMode
        ? 'radial-gradient(circle at 20% 15%, rgba(239,68,68,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(245,158,11,0.25), transparent 50%), #1C0B0B'
        : 'radial-gradient(circle at 18% 18%, rgba(220,38,38,0.42), transparent 52%), radial-gradient(circle at 82% 25%, rgba(234,88,12,0.35), transparent 50%), radial-gradient(circle at 50% 85%, rgba(217,119,6,0.35), transparent 55%), #C96A63';
    }
    if (activeTheme === 'shortBreak') {
      // Tema Lagun Zamrud / Oase Tropis
      return darkMode
        ? 'radial-gradient(circle at 20% 15%, rgba(20,184,166,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(16,185,129,0.25), transparent 50%), #07191A'
        : 'radial-gradient(circle at 18% 18%, rgba(13,148,136,0.45), transparent 52%), radial-gradient(circle at 82% 25%, rgba(5,150,105,0.38), transparent 50%), radial-gradient(circle at 50% 85%, rgba(6,182,212,0.30), transparent 55%), #4E8B8E';
    }
    if (activeTheme === 'longBreak') {
      // Tema Palung Samudra Dalam
      return darkMode
        ? 'radial-gradient(circle at 20% 15%, rgba(59,130,246,0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(99,102,241,0.25), transparent 50%), #081224'
        : 'radial-gradient(circle at 18% 18%, rgba(37,99,235,0.42), transparent 52%), radial-gradient(circle at 82% 25%, rgba(2,132,199,0.38), transparent 50%), radial-gradient(circle at 50% 85%, rgba(79,70,229,0.28), transparent 55%), #4B799E';
    }
    // Tema Atlas Topografi Utama
    return darkMode
      ? 'radial-gradient(circle at 15% 15%, rgba(16,185,129,0.25), transparent 45%), radial-gradient(circle at 85% 30%, rgba(14,165,233,0.22), transparent 50%), radial-gradient(circle at 45% 85%, rgba(245,158,11,0.16), transparent 50%), #061018'
      : 'radial-gradient(circle at 12% 12%, rgba(16,185,129,0.38), transparent 45%), radial-gradient(circle at 88% 22%, rgba(14,165,233,0.34), transparent 48%), radial-gradient(circle at 50% 60%, rgba(217,119,6,0.24), transparent 52%), radial-gradient(circle at 20% 90%, rgba(20,184,166,0.32), transparent 45%), #CFE0D6';
  };

  const isColoredPomo = activeTheme !== 'default' && !darkMode;
  const contourMajor = isColoredPomo ? 'rgba(255, 255, 255, 0.22)' : darkMode ? 'rgba(52, 211, 153, 0.22)' : 'rgba(6, 95, 70, 0.24)';
  const contourMinor = isColoredPomo ? 'rgba(255, 255, 255, 0.12)' : darkMode ? 'rgba(56, 189, 248, 0.12)' : 'rgba(180, 83, 9, 0.18)';
  const gridLine = isColoredPomo ? 'rgba(255, 255, 255, 0.10)' : darkMode ? 'rgba(148, 163, 184, 0.08)' : 'rgba(15, 23, 42, 0.08)';
  const textFill = isColoredPomo ? 'rgba(255, 255, 255, 0.35)' : darkMode ? 'rgba(167, 243, 208, 0.28)' : 'rgba(6, 78, 59, 0.38)';

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 transition-all duration-700" style={{ background: getBackgroundGradient() }} />
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="rbi-map" width="240" height="240" patternUnits="userSpaceOnUse">
            <path d="M 240 0 L 0 0 0 240" fill="none" stroke={gridLine} strokeWidth="1" />
            <path d="M 120 0 L 120 240 M 0 120 L 240 120" fill="none" stroke={gridLine} strokeWidth="0.7" strokeDasharray="4 4" />
            <path d="M-20,50 C40,10 110,95 170,45 C205,15 230,45 260,35" fill="none" stroke={contourMajor} strokeWidth="1.5" />
            <path d="M-20,75 C45,35 105,115 170,70 C205,40 230,70 260,60" fill="none" stroke={contourMinor} strokeWidth="1.1" />
            <path d="M-20,165 C55,125 120,210 185,155 C215,130 235,155 260,145" fill="none" stroke={contourMajor} strokeWidth="1.5" />
            <path d="M-20,190 C55,150 120,235 185,180 C215,155 235,180 260,170" fill="none" stroke={contourMinor} strokeWidth="1.1" />
            <ellipse cx="120" cy="115" rx="46" ry="26" transform="rotate(-14 120 115)" fill="none" stroke={contourMajor} strokeWidth="1.4" />
            <ellipse cx="120" cy="115" rx="26" ry="13" transform="rotate(-14 120 115)" fill="none" stroke={contourMinor} strokeWidth="1.1" />
            <polygon points="120,110 116,118 124,118" fill={contourMajor} />
            <text x="8" y="14" fill={textFill} fontSize="9" fontFamily="monospace">07°30'S 110°00'E</text>
            <text x="148" y="106" fill={textFill} fontSize="8" fontFamily="monospace">▲ 2.930m</text>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#rbi-map)" />
      </svg>
      <div className={`absolute top-1/2 inset-x-0 border-t border-dashed flex justify-between px-4 text-[9px] font-mono tracking-widest ${
        isColoredPomo ? 'border-white/25 text-white/45' : darkMode ? 'border-amber-400/25 text-amber-300/40' : 'border-emerald-900/25 text-emerald-950/45'
      }`}>
        <span>0°00'00" EQUATOR</span>
        <span>WGS 84 • MERCATOR</span>
      </div>
      <svg viewBox="0 0 200 200" className={`w-80 h-80 fixed -bottom-16 -right-16 ${
        isColoredPomo ? 'text-white/15' : darkMode ? 'text-emerald-300/10' : 'text-emerald-950/12'
      }`}>
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="68" fill="none" stroke="currentColor" strokeWidth="1" />
        <polygon points="100,8 112,88 100,100 88,88" fill="currentColor" />
        <polygon points="100,192 112,112 100,100 88,112" fill="currentColor" opacity="0.5" />
        <polygon points="8,100 88,88 100,100 88,112" fill="currentColor" opacity="0.5" />
        <polygon points="192,100 112,88 100,100 112,112" fill="currentColor" opacity="0.5" />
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
  const [timerMode, setTimerMode] = useState('pomodoro'); // 'pomodoro' | 'stopwatch' | '5menit'
  const [pomoPhase, setPomoPhase] = useState('focus'); // 'focus' | 'shortBreak' | 'longBreak'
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

  // Tentukan tema latar dinamis saat berada di tab Ekspedisi mode Pomodoro
  const activeTheme = (activeTab === 'ekspedisi' && timerMode === 'pomodoro') ? pomoPhase : 'default';
  const isColoredPomo = activeTheme !== 'default' && !darkMode;

  // Kaca Bening (Frosted Glass) yang beradaptasi dengan latar warna fase
  const glassCard = isColoredPomo
    ? 'bg-white/20 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.18)] text-white'
    : darkMode
      ? 'bg-slate-900/45 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)] text-slate-100'
      : 'bg-white/35 backdrop-blur-2xl border border-white/75 shadow-[0_8px_32px_rgba(6,78,59,0.12)] ring-1 ring-emerald-950/5 text-slate-900';

  const glassSubCard = isColoredPomo
    ? 'bg-white/15 backdrop-blur-lg border border-white/30 hover:bg-white/25 text-white'
    : darkMode
      ? 'bg-white/5 backdrop-blur-lg border border-white/10 hover:border-emerald-400/40'
      : 'bg-white/45 backdrop-blur-lg border border-white/80 hover:border-emerald-600/40 shadow-sm';

  const glassInput = isColoredPomo
    ? 'bg-black/15 border border-white/35 text-white placeholder-white/70 focus:border-white focus:outline-none backdrop-blur-md'
    : darkMode
      ? 'bg-slate-950/50 border border-white/15 text-slate-100 placeholder-slate-400 focus:border-emerald-400 focus:outline-none backdrop-blur-md'
      : 'bg-white/55 border border-white/85 text-slate-900 placeholder-slate-500 focus:border-emerald-700 focus:outline-none backdrop-blur-md';

  // HALAMAN LOGIN
  if (!session) {
    return (
      <div className="min-h-screen text-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
        <CartographyBackdrop darkMode={false} activeTheme="default" />
        <div className="max-w-md w-full bg-white/40 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/80 p-8 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3.5 bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-300 rounded-2xl shadow-lg border border-white/30">
              <Compass className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950">LokaPeta</h1>
              <p className="text-xs text-emerald-800 font-mono">07°33'S 109°40'E • ATLAS OSN</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="space-y-4 mt-6">
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-900 mb-1.5">Koordinat Email</label>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/90 text-slate-900 focus:outline-none focus:border-emerald-700" />
            </div>
            <div>
              <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-900 mb-1.5">Kata Sandi</label>
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/90 text-slate-900 focus:outline-none focus:border-emerald-700" />
            </div>
            {authMsg && <p className="text-sm text-amber-900 bg-amber-400/30 border border-amber-500/40 p-3 rounded-xl">{authMsg}</p>}
            <button type="submit" disabled={authLoading}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white font-bold rounded-xl shadow-lg transition cursor-pointer">
              {authLoading ? 'Menghubungkan Satelit...' : isSignUp ? 'Daftarkan Penjelajah' : 'Masuk ke Markas'}
            </button>
          </form>

          <button onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-xs text-emerald-900 font-bold hover:underline cursor-pointer">
            {isSignUp ? 'Sudah terdaftar? Masuk ke Markas' : 'Penjelajah baru? Buat akun ekspedisi'}
          </button>
        </div>
      </div>
    );
  }

  // APLIKASI UTAMA
  return (
    <div className={`min-h-screen pb-28 relative transition-colors duration-500 ${
      isColoredPomo ? 'text-white' : darkMode ? 'text-slate-100' : 'text-slate-900'
    }`}>
      <CartographyBackdrop darkMode={darkMode} activeTheme={activeTheme} />

      {toastMsg && (
        <div className="fixed top-20 inset-x-0 z-50 flex justify-center px-4">
          <div className="bg-slate-950/85 backdrop-blur-xl text-amber-300 border border-amber-400/40 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" /> {toastMsg}
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 z-20 backdrop-blur-2xl border-b px-4 py-3 transition-colors duration-500 ${
        isColoredPomo
          ? 'bg-black/15 border-white/25 text-white'
          : darkMode
            ? 'bg-slate-950/50 border-white/10'
            : 'bg-white/40 border-white/70 shadow-sm'
      }`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl shadow-md border ${
              isColoredPomo
                ? 'bg-white/20 text-white border-white/40'
                : 'bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-300 border-white/30'
            }`}>
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base tracking-tight leading-none">LokaPeta</h1>
                <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                  isColoredPomo
                    ? 'bg-white/20 text-white border-white/35'
                    : 'bg-emerald-600/20 text-emerald-800 dark:text-emerald-300 border-emerald-600/30'
                }`}>
                  {currentRank.elevasi}
                </span>
              </div>
              <span className="text-[11px] font-mono opacity-80">
                Lvl {currentRank.lvl} • {totalXP.toLocaleString('id-ID')} XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-bold text-xs backdrop-blur-md ${
              isColoredPomo
                ? 'bg-white/20 border-white/35 text-white'
                : 'bg-amber-500/20 border-amber-500/35 text-amber-800 dark:text-amber-300'
            }`}>
              <Flame className="w-3.5 h-3.5 fill-current" /> {activeStreak}d
            </div>
            <button onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border backdrop-blur-md cursor-pointer transition ${
                isColoredPomo
                  ? 'border-white/35 bg-white/20 text-white hover:bg-white/30'
                  : darkMode
                    ? 'border-white/15 bg-white/10 text-amber-300'
                    : 'border-white/80 bg-white/50 text-slate-800 hover:bg-white/80'
              }`}>
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => supabase.auth.signOut()}
              className={`p-2 rounded-xl border backdrop-blur-md cursor-pointer transition ${
                isColoredPomo
                  ? 'border-white/35 bg-white/20 text-white hover:bg-white/30'
                  : darkMode
                    ? 'border-white/15 bg-white/10 text-rose-400'
                    : 'border-white/80 bg-white/50 text-rose-600 hover:bg-white/80'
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
            <div className={`rounded-3xl p-6 relative overflow-hidden ${
              darkMode
                ? 'bg-gradient-to-br from-emerald-900/75 via-teal-950/75 to-slate-950/80 backdrop-blur-2xl text-white border border-emerald-400/25 shadow-2xl'
                : 'bg-gradient-to-br from-emerald-800/85 via-teal-900/85 to-emerald-950/90 backdrop-blur-2xl text-white border border-white/50 shadow-xl'
            }`}>
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 bg-amber-400/25 border border-amber-300/40 text-amber-200 text-xs font-bold rounded-full inline-flex items-center gap-1.5">
                    <Navigation className="w-3 h-3" /> Tingkat {currentRank.lvl}: {currentRank.nama}
                  </span>
                  <span className="font-mono text-[11px] text-emerald-200 flex items-center gap-1">
                    <Crosshair className="w-3 h-3" /> 07°33'S 109°40'E
                  </span>
                </div>

                <div className="w-full h-2.5 bg-black/35 rounded-full overflow-hidden my-3 border border-white/15">
                  <div className="h-full bg-gradient-to-r from-emerald-300 to-amber-300 transition-all duration-500" style={{ width: `${rankProgressPct}%` }} />
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-100">
                  <span>
                    {nextRank
                      ? `${(nextRank.min - totalXP).toLocaleString('id-ID')} XP menuju ${nextRank.nama}`
                      : 'Puncak Kartografi Tercapai!'}
                  </span>
                  <span>Fokus: <strong className="text-white">{totalJam} Jam</strong></span>
                </div>

                <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={handleQuickStart5Min}
                      className="px-4 py-2.5 bg-gradient-to-r from-amber-300 to-amber-400 hover:from-amber-200 hover:to-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm rounded-2xl inline-flex items-center gap-1.5 shadow-lg transition cursor-pointer">
                      <Zap className="w-4 h-4 fill-current" /> Mulai 5 Menit
                    </button>
                    <button onClick={handleUseStrategicPause}
                      className="px-3.5 py-2.5 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white font-semibold text-xs rounded-2xl inline-flex items-center gap-1.5 transition cursor-pointer">
                      <Shield className="w-3.5 h-3.5 text-amber-300" /> Jeda Strategis
                    </button>
                  </div>

                  <div className="hidden sm:flex flex-col items-end opacity-75">
                    <div className="flex items-center text-[9px] font-mono gap-4 mb-0.5">
                      <span>0</span><span>25</span><span>50 km</span>
                    </div>
                    <div className="w-24 h-1.5 flex border border-white/60">
                      <div className="w-1/2 bg-white/80" />
                      <div className="w-1/2 bg-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hitung Mundur OSN */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Koordinat Target OSN
                </h3>
                <span className="text-[11px] font-mono opacity-65">Klik pensil untuk ubah</span>
              </div>

              <div className="space-y-2.5">
                {events.map(ev => {
                  const days = getDaysLeft(ev.tanggal_target);
                  const isEditing = editingEventId === ev.id;

                  if (isEditing) {
                    return (
                      <div key={ev.id} className={`p-3.5 rounded-2xl space-y-2.5 ${glassSubCard} border-amber-500/60`}>
                        <input type="text" value={editName} onChange={e => setEditName(e.target.value)}
                          className={`w-full px-3 py-1.5 text-sm rounded-xl ${glassInput}`} placeholder="Nama tahap OSN" />
                        <div className="flex flex-wrap gap-2">
                          <input type="date" value={editDate} onChange={e => setEditDate(e.target.value)}
                            className={`flex-1 px-3 py-1.5 text-xs rounded-xl ${glassInput}`} />
                          <select value={editStatus} onChange={e => setEditStatus(e.target.value)}
                            className={`px-3 py-1.5 text-xs rounded-xl ${glassInput}`}>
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
                            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-700 hover:bg-emerald-600 text-white inline-flex items-center gap-1 cursor-pointer">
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
                        <p className="text-xs font-mono opacity-70 mt-0.5">{ev.tanggal_target} • {ev.status}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-emerald-700/20 border border-emerald-700/30 text-emerald-900 dark:text-amber-300 font-mono font-bold text-xs rounded-xl">
                          {days > 0 ? `H-${days}` : days === 0 ? 'Hari H' : `H+${Math.abs(days)}`}
                        </span>
                        <button onClick={() => startEditingEvent(ev)}
                          className="p-1.5 rounded-lg opacity-65 hover:opacity-100 hover:bg-amber-500/20 hover:text-amber-600 transition cursor-pointer">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDeleteEvent(ev.id)}
                          className="p-1.5 rounded-lg opacity-65 hover:opacity-100 hover:bg-rose-500/20 hover:text-rose-600 transition cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddEvent} className="mt-4 pt-4 border-t border-slate-500/15 flex flex-col sm:flex-row gap-2">
                <input type="text" placeholder="Tambah target baru (misal: Tryout Nasional)" value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3.5 py-2 text-sm rounded-xl ${glassInput}`} />
                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3.5 py-2 text-sm rounded-xl ${glassInput}`} />
                <button type="submit" className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-1 shadow-md cursor-pointer transition">
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </form>
            </div>

            {/* Misi Harian */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <h3 className="font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700 dark:text-emerald-400" /> Misi Ekspedisi Hari Ini
              </h3>
              <div className="space-y-2.5">
                {missions.map(m => (
                  <div key={m.id} className={`flex items-center justify-between p-3 rounded-2xl transition ${
                    m.selesai ? 'bg-emerald-500/20 border border-emerald-500/40 opacity-75' : glassSubCard
                  }`}>
                    <div className="flex items-center gap-3">
                      {m.selesai
                        ? <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        : <Circle className="w-5 h-5 opacity-45 shrink-0" />}
                      <span className={`text-xs sm:text-sm font-semibold ${m.selesai ? 'line-through' : ''}`}>{m.judul}</span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/35 text-amber-800 dark:text-amber-300 shrink-0">
                      +{m.xp_reward} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Peta Konsistensi (84 Hari)
                </h3>
                <span className="text-[11px] font-mono opacity-65">≥20m = Streak</span>
              </div>
              <div className="grid grid-cols-14 gap-1.5">
                {getHeatmapDays().map(day => {
                  let color = darkMode ? 'bg-white/10 border border-white/10' : 'bg-white/50 border border-white/80';
                  if (day.mins >= 120) color = 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]';
                  else if (day.mins >= 60) color = 'bg-emerald-600';
                  else if (day.mins >= 20) color = 'bg-emerald-700';
                  else if (day.mins > 0) color = 'bg-emerald-700/40';
                  return (
                    <div key={day.date} title={`${day.date}: ${day.mins} menit`}
                      className={`aspect-square rounded-[4px] transition-transform hover:scale-125 ${color}`} />
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TAB 2: EKSPEDISI (POMODORO GLASSMORPHISM GEOSPATIAL) */}
        {activeTab === 'ekspedisi' && (
          <>
            {/* Mode Switcher */}
            <div className="flex justify-center">
              <div className={`inline-flex p-1 rounded-2xl backdrop-blur-xl border ${
                isColoredPomo
                  ? 'bg-black/20 border-white/30 text-white'
                  : darkMode
                    ? 'bg-white/5 border-white/15'
                    : 'bg-white/45 border-white/80'
              }`}>
                {[
                  { id: 'pomodoro', label: 'Pomodoro Siklus' },
                  { id: 'stopwatch', label: 'Stopwatch' },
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
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                      timerMode === m.id
                        ? isColoredPomo
                          ? 'bg-white/30 text-white shadow'
                          : 'bg-emerald-800 text-white shadow'
                        : 'opacity-75 hover:opacity-100'
                    }`}>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Kartu Timer Glass Utama */}
            <div className={`rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden ${glassCard}`}>
              {/* 3 Tab Fase Pomodoro ala Pomofocus */}
              {timerMode === 'pomodoro' && (
                <div className="inline-flex items-center justify-center gap-1 p-1 rounded-2xl bg-black/15 border border-white/20 mb-5">
                  {[
                    { id: 'focus', label: 'Pomodoro' },
                    { id: 'shortBreak', label: 'Short Break' },
                    { id: 'longBreak', label: 'Long Break' },
                  ].map(ph => (
                    <button key={ph.id}
                      onClick={() => switchPomoPhase(ph.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        pomoPhase === ph.id
                          ? 'bg-black/25 text-white shadow-sm border border-white/25'
                          : 'opacity-75 hover:opacity-100'
                      }`}>
                      {ph.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Pilih Sektor Materi OSN (A-M) */}
              <div className="max-w-md mx-auto mb-4 text-left">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-widest opacity-80 mb-1">
                  Sektor Wilayah Materi (Silabus A–M)
                </label>
                <select disabled={isRunning || accumulatedSecs > 0} value={selectedKode} onChange={e => setSelectedKode(e.target.value)}
                  className={`w-full p-2.5 rounded-xl text-xs sm:text-sm font-bold ${glassInput}`}>
                  {SILABUS_LENGKAP.map(item => (
                    <option key={item.kode} value={item.kode} className={darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>
                      [{item.kode}] {item.nama}
                    </option>
                  ))}
                </select>
              </div>

              {/* Angka Timer Besar */}
              <div className="my-6">
                <div className="font-mono text-6xl sm:text-7xl font-black tracking-wider drop-shadow-md">
                  {formatTime(displaySecs)}
                </div>
              </div>

              {/* Tombol Utama START / PAUSE Kaca */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {!isRunning ? (
                  <button onClick={handleStartTimer}
                    className={`px-10 py-3.5 font-extrabold text-base tracking-wider rounded-2xl inline-flex items-center gap-2 shadow-xl cursor-pointer transition active:translate-y-0.5 ${
                      isColoredPomo
                        ? 'bg-white/90 hover:bg-white text-slate-900 border-b-4 border-white/50'
                        : 'bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 text-white'
                    }`}>
                    {timerMode === 'pomodoro' && pomoPhase !== 'focus'
                      ? <><Coffee className="w-5 h-5" /> START BREAK</>
                      : <><Play className="w-5 h-5 fill-current" /> {accumulatedSecs > 0 ? 'RESUME' : 'START'}</>}
                  </button>
                ) : (
                  <button onClick={handlePauseTimer}
                    className={`px-10 py-3.5 font-extrabold text-base tracking-wider rounded-2xl inline-flex items-center gap-2 shadow-xl cursor-pointer transition ${
                      isColoredPomo
                        ? 'bg-white/90 hover:bg-white text-slate-900'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}>
                    <Pause className="w-5 h-5 fill-current" /> PAUSE
                  </button>
                )}

                {(isRunning || accumulatedSecs > 0) && (
                  <button onClick={handleManualStopAndSave}
                    className="px-5 py-3.5 bg-black/30 hover:bg-black/45 border border-white/30 text-white font-bold text-xs rounded-2xl inline-flex items-center gap-1.5 backdrop-blur-md cursor-pointer transition">
                    <Square className="w-4 h-4 fill-current" />
                    {timerMode === 'pomodoro' && pomoPhase !== 'focus' ? 'Akhiri Istirahat' : 'Simpan Sesi'}
                  </button>
                )}

                {timerMode === 'pomodoro' && (
                  <button onClick={() => handlePhaseComplete(getTargetSeconds())}
                    title="Lewati ke fase berikutnya"
                    className="p-3.5 rounded-2xl bg-black/20 hover:bg-black/35 border border-white/25 backdrop-blur-md cursor-pointer transition">
                    <SkipForward className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Indikator Siklus #1 & Pesan Fase ala Pomofocus */}
            <div className="text-center space-y-0.5 py-1">
              {timerMode === 'pomodoro' ? (
                <>
                  <p className="font-mono text-xs font-bold opacity-80">#{pomoCycleCount} (Siklus ke-{pomoCycleCount} dari 4)</p>
                  <p className="text-sm font-bold">
                    {pomoPhase === 'focus'
                      ? 'Waktunya fokus menaklukkan materi!'
                      : pomoPhase === 'shortBreak'
                        ? 'Waktunya istirahat sejenak (5 menit)!'
                        : 'Waktunya istirahat panjang (15 menit)!'}
                  </p>
                </>
              ) : (
                <p className="font-mono text-xs font-bold opacity-80">
                  {isRunning ? '● PENCATATAN SATELIT AKTIF' : 'SIAP BERANGKAT EKSPEDISI'}
                </p>
              )}
            </div>

            {/* Bagian Tasks ala Pomofocus dengan Border Putus-Putus Kaca */}
            <div className="max-w-lg mx-auto space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-current/20">
                <h3 className="font-bold text-sm tracking-wide flex items-center gap-2">
                  Tasks • Misi Sesi
                </h3>
                <span className="text-xs font-mono opacity-75">
                  {sessionTasks.filter(t => t.done).length}/{sessionTasks.length} selesai
                </span>
              </div>

              <div className="space-y-2">
                {sessionTasks.map(t => (
                  <div key={t.id} onClick={() => setSessionTasks(sessionTasks.map(item => item.id === t.id ? { ...item, done: !item.done } : item))}
                    className={`p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition ${glassSubCard} ${t.done ? 'opacity-60' : ''}`}>
                    <div className="flex items-center gap-3">
                      {t.done ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <Circle className="w-5 h-5 opacity-60 shrink-0" />}
                      <span className={`text-sm font-semibold ${t.done ? 'line-through' : ''}`}>{t.text}</span>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setSessionTasks(sessionTasks.filter(item => item.id !== t.id)); }}
                      className="opacity-55 hover:opacity-100 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {!showTaskForm ? (
                <button onClick={() => setShowTaskForm(true)}
                  className="w-full py-3.5 rounded-2xl border-2 border-dashed border-current/35 bg-black/10 hover:bg-black/20 font-bold text-sm flex items-center justify-center gap-2 backdrop-blur-md transition cursor-pointer">
                  <Plus className="w-4 h-4" /> Add Task
                </button>
              ) : (
                <form onSubmit={handleAddTask} className={`p-4 rounded-2xl space-y-3 ${glassCard}`}>
                  <input type="text" autoFocus placeholder="Apa target yang sedang dikerjakan?"
                    value={newTaskText} onChange={e => setNewTaskText(e.target.value)}
                    className={`w-full px-3.5 py-2.5 text-sm rounded-xl ${glassInput}`} />
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setShowTaskForm(false)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold opacity-75 hover:opacity-100 cursor-pointer">
                      Batal
                    </button>
                    <button type="submit"
                      className="px-4 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                      Simpan Task
                    </button>
                  </div>
                </form>
              )}

              {/* Input Refleksi Opsional */}
              <input type="text" placeholder="Catatan lapangan untuk log (opsional)..." value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full px-4 py-2.5 text-xs rounded-xl ${glassInput}`} />
            </div>

            {/* Riwayat Sesi */}
            <div className={`rounded-3xl p-5 ${glassCard}`}>
              <h3 className="font-bold text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Log Ekspedisi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-sm opacity-70 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.slice(0, 15).map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl flex items-center justify-between ${glassSubCard}`}>
                      <div>
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-black/20 mr-2">
                          {s.kode_materi}
                        </span>
                        <span className="font-bold text-sm">{s.nama_materi}</span>
                        <p className="text-xs opacity-75 mt-1">{s.refleksi}</p>
                      </div>
                      <span className="font-mono font-bold text-sm">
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
              <h2 className="font-bold text-sm uppercase tracking-widest flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-emerald-700 dark:text-emerald-400" /> Atlas Silabus OSN Geografi
              </h2>
              <p className="text-xs opacity-75 mt-1">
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
                        <span className="px-2.5 py-0.5 rounded-lg bg-emerald-700/20 border border-emerald-700/30 text-emerald-900 dark:text-amber-300 font-mono font-bold text-xs">
                          {mat.kode}
                        </span>
                        <span className="font-bold text-sm">{mat.nama}</span>
                      </div>
                      <p className="text-xs opacity-70 mt-1">{doneSub}/{totalSub} submateri dikuasai • Target: {mat.targetJam} jam</p>
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-xl bg-white/40 dark:bg-white/10 border border-white/60 dark:border-white/10">
                      {Math.round((doneSub / totalSub) * 100)}%
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 space-y-2 border-t border-white/40 dark:border-white/10 pt-3">
                      {mat.submateri.map(sub => {
                        const prog = topicProgress.find(t => t.kode_materi === mat.kode && t.nama_submateri === sub);
                        const status = prog ? prog.status : 'Not Started';
                        const badgeColors = {
                          'Not Started': 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/25',
                          'Learning': 'bg-amber-500/25 text-amber-900 dark:text-amber-300 border-amber-500/40',
                          'Reviewing': 'bg-sky-500/25 text-sky-900 dark:text-sky-300 border-sky-500/40',
                          'Mastered': 'bg-emerald-500/25 text-emerald-900 dark:text-emerald-300 border-emerald-500/40',
                        };
                        return (
                          <div key={sub} className={`p-3 rounded-2xl flex items-center justify-between gap-2 ${glassSubCard}`}>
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
          <div className={`rounded-3xl p-8 text-center ${glassCard}`}>
            <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold capitalize">Wilayah {activeTab}</h3>
            <p className="text-xs opacity-75 mt-1 max-w-sm mx-auto">
              Segera dibuka pada Rilis R2 (Flashcard Spaced Repetition Anki SM-2) dan Rilis R3 (Bank Soal & Kalkulator Geografi).
            </p>
          </div>
        )}
      </main>

      {/* Navigasi Bawah */}
      <nav className="fixed bottom-3 inset-x-0 z-30 px-4">
        <div className={`max-w-md mx-auto flex justify-around items-center p-2 rounded-3xl backdrop-blur-2xl border shadow-2xl transition-colors duration-500 ${
          isColoredPomo
            ? 'bg-black/25 border-white/30 text-white'
            : darkMode
              ? 'bg-slate-900/65 border-white/15'
              : 'bg-white/45 border-white/80 ring-1 ring-emerald-950/5'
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
                    ? isColoredPomo
                      ? 'bg-white/25 text-white font-bold shadow-md border border-white/40'
                      : 'bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-300 font-bold shadow-md border border-white/30'
                    : 'opacity-70 hover:opacity-100'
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
