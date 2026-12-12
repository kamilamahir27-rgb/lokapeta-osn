import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import {
  Compass, Clock, Calendar, Moon, Sun, Play, Pause, Square,
  LogOut, Plus, Trash2, MapPin, Award, BookOpen, Layers, Map
} from 'lucide-react';

const SILABUS_OSN = [
  { kode: 'A', nama: 'Iklim & Perubahan Iklim' },
  { kode: 'B', nama: 'Kebencanaan & Manajemen Bencana' },
  { kode: 'C', nama: 'Sumber Daya & Manajemen SDA' },
  { kode: 'D', nama: 'Geografi Lingkungan & Pembangunan Berkelanjutan' },
  { kode: 'E', nama: 'Geologi, Geomorfologi & Penggunaan Lahan' },
  { kode: 'F', nama: 'Geografi Pertanian & Pangan' },
  { kode: 'G', nama: 'Kependudukan & Dinamika Penduduk' },
  { kode: 'H', nama: 'Geografi Ekonomi & Globalisasi' },
  { kode: 'I', nama: 'Pembangunan & Ketimpangan Spasial' },
  { kode: 'J', nama: 'Geografi Kota & Perencanaan Wilayah' },
  { kode: 'K', nama: 'Pariwisata & Manajemen Pariwisata' },
  { kode: 'L', nama: 'Geografi Budaya & Identitas Regional' },
  { kode: 'M', nama: 'Perpetaan & Interpretasi Geospasial' },
];

const DEFAULT_EVENTS = [
  { nama_event: 'OSN-S (Tingkat Sekolah)', tanggal_target: '2027-02-10', status: 'Perkiraan' },
  { nama_event: 'OSN-K (Kabupaten/Kota)', tanggal_target: '2027-06-18', status: 'Perkiraan' },
  { nama_event: 'OSN-P (Provinsi)', tanggal_target: '2027-07-28', status: 'Perkiraan' },
  { nama_event: 'OSN Nasional (Final)', tanggal_target: '2027-09-15', status: 'Perkiraan' },
];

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

  // Data Aplikasi
  const [sessions, setSessions] = useState([]);
  const [events, setEvents] = useState([]);
  const [newEventName, setNewEventName] = useState('');
  const [newEventDate, setNewEventDate] = useState('');

  // Timer Ekspedisi (Anti-Melenceng berbasis selisih waktu)
  const [timerMode, setTimerMode] = useState('stopwatch'); // 'stopwatch' | 'pomodoro'
  const [pomodoroMins, setPomodoroMins] = useState(25);
  const [selectedKode, setSelectedKode] = useState('A');
  const [isRunning, setIsRunning] = useState(false);
  const [accumulatedSecs, setAccumulatedSecs] = useState(0);
  const [displaySecs, setDisplaySecs] = useState(0);
  const [refleksi, setRefleksi] = useState('');
  const startTimeRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchSessions();
      fetchEvents();
    }
  }, [session]);

  // Interval Timer Akurat
  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        const now = Date.now();
        const currentElapsed = Math.floor((now - startTimeRef.current) / 1000) + accumulatedSecs;
        if (timerMode === 'stopwatch') {
          setDisplaySecs(currentElapsed);
        } else {
          const target = pomodoroMins * 60;
          const remaining = Math.max(0, target - currentElapsed);
          setDisplaySecs(remaining);
          if (remaining === 0) {
            handleStopTimer(target);
            alert('Sesi Pomodoro selesai! Kerja bagus, Penjelajah!');
          }
        }
      }, 500);
    } else {
      if (timerMode === 'stopwatch') {
        setDisplaySecs(accumulatedSecs);
      } else {
        setDisplaySecs(Math.max(0, pomodoroMins * 60 - accumulatedSecs));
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
    const { data } = await supabase
      .from('study_sessions')
      .select('*')
      .order('dibuat', { ascending: false });
    if (data) setSessions(data);
  }

  async function fetchEvents() {
    const { data } = await supabase
      .from('countdown_events')
      .select('*')
      .order('tanggal_target', { ascending: true });
    if (data && data.length > 0) {
      setEvents(data);
    } else if (data && data.length === 0 && session) {
      // Isi jadwal default pertama kali
      const toInsert = DEFAULT_EVENTS.map(ev => ({ ...ev, user_id: session.user.id }));
      const { data: inserted } = await supabase.from('countdown_events').insert(toInsert).select();
      if (inserted) setEvents(inserted);
    }
  }

  function handleStartTimer() {
    startTimeRef.current = Date.now();
    setIsRunning(true);
  }

  function handlePauseTimer() {
    const now = Date.now();
    const elapsed = Math.floor((now - startTimeRef.current) / 1000);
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
      alert('Sesi terlalu singkat (minimal 10 detik) untuk disimpan.');
      return;
    }

    const materiObj = SILABUS_OSN.find(m => m.kode === selectedKode);
    const { error } = await supabase.from('study_sessions').insert([{
      user_id: session.user.id,
      kode_materi: materiObj.kode,
      nama_materi: materiObj.nama,
      mode: timerMode,
      durasi_detik: totalSecs,
      refleksi: refleksi || 'Sesi belajar rutin'
    }]);

    if (!error) {
      setRefleksi('');
      fetchSessions();
    } else {
      alert('Gagal menyimpan sesi: ' + error.message);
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
    }
  }

  async function handleDeleteEvent(id) {
    await supabase.from('countdown_events').delete().eq('id', id);
    fetchEvents();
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
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="penjelajah@email.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-700"
              />
            </div>

            {authMsg && <p className="text-sm text-amber-700 bg-amber-50 p-3 rounded-xl">{authMsg}</p>}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-xl transition cursor-pointer"
            >
              {authLoading ? 'Memproses...' : isSignUp ? 'Daftar Akun Baru' : 'Masuk ke Markas'}
            </button>
          </form>

          <button
            onClick={() => { setIsSignUp(!isSignUp); setAuthMsg(''); }}
            className="w-full mt-4 text-sm text-emerald-800 font-medium hover:underline cursor-pointer"
          >
            {isSignUp ? 'Sudah punya akun? Masuk di sini' : 'Belum punya akun? Buat akun dulu'}
          </button>
        </div>
      </div>
    );
  }

  // APLIKASI UTAMA (R0)
  return (
    <div className={`min-h-screen pb-24 transition-colors ${darkMode ? 'bg-[#0B132B] text-slate-100' : 'bg-[#F5F2EB] text-slate-800'}`}>
      {/* Header Atas */}
      <header className={`sticky top-0 z-10 backdrop-blur-md border-b px-4 py-3 ${darkMode ? 'bg-[#0B132B]/90 border-slate-800' : 'bg-[#F5F2EB]/90 border-emerald-900/10'}`}>
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-800 text-amber-300 rounded-xl">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">LokaPeta</h1>
              <span className="text-[11px] opacity-70">OSN Geografi • Rilis R0</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border cursor-pointer ${darkMode ? 'border-slate-700 bg-slate-800 text-amber-300' : 'border-slate-200 bg-white text-slate-700'}`}
              title="Ganti Tema"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => supabase.auth.signOut()}
              className={`p-2 rounded-xl border cursor-pointer ${darkMode ? 'border-slate-700 bg-slate-800 text-rose-400' : 'border-slate-200 bg-white text-rose-600'}`}
              title="Keluar"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-2xl mx-auto p-4 space-y-5">
        {activeTab === 'markas' && (
          <>
            {/* Kartu Ringkasan Ekspedisi */}
            <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-amber-400/20 text-amber-300 text-xs font-semibold rounded-full mb-2">
                  Pangkat: Pengamat Cakrawala
                </span>
                <h2 className="text-2xl font-bold">Siap Menjelajah Hari Ini?</h2>
                <p className="text-emerald-200 text-sm mt-1">
                  Total waktu ekspedisi tercatat: <strong className="text-white">{totalJam} Jam</strong> ({sessions.length} sesi)
                </p>
                <button
                  onClick={() => setActiveTab('ekspedisi')}
                  className="mt-4 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" /> Mulai Ekspedisi Belajar
                </button>
              </div>
            </div>

            {/* Hitung Mundur OSN */}
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-amber-500" /> Hitung Mundur OSN
                </h3>
              </div>

              <div className="space-y-3">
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

              {/* Form Tambah Tanggal Target */}
              <form onSubmit={handleAddEvent} className="mt-4 pt-4 border-t border-slate-200/20 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Nama target (misal: Tryout Geografi)"
                  value={newEventName}
                  onChange={e => setNewEventName(e.target.value)}
                  className={`flex-1 px-3 py-2 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
                <input
                  type="date"
                  value={newEventDate}
                  onChange={e => setNewEventDate(e.target.value)}
                  className={`px-3 py-2 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                />
                <button type="submit" className="px-4 py-2 bg-emerald-800 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-1 cursor-pointer">
                  <Plus className="w-4 h-4" /> Tambah
                </button>
              </form>
            </div>
          </>
        )}

        {activeTab === 'ekspedisi' && (
          <>
            {/* Kartu Timer Utama */}
            <div className={`rounded-3xl p-6 border text-center ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              {/* Pilihan Mode */}
              <div className="inline-flex p-1 rounded-xl bg-slate-500/10 mb-5">
                <button
                  onClick={() => { if (!isRunning) { setTimerMode('stopwatch'); setAccumulatedSecs(0); } }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${timerMode === 'stopwatch' ? 'bg-emerald-800 text-white' : 'opacity-70'}`}
                >
                  Stopwatch
                </button>
                <button
                  onClick={() => { if (!isRunning) { setTimerMode('pomodoro'); setAccumulatedSecs(0); } }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${timerMode === 'pomodoro' ? 'bg-emerald-800 text-white' : 'opacity-70'}`}
                >
                  Pomodoro ({pomodoroMins}m)
                </button>
              </div>

              {/* Pilih Materi OSN (A-M) */}
              <div className="max-w-md mx-auto mb-6 text-left">
                <label className="block text-xs font-semibold uppercase tracking-wider opacity-60 mb-1.5">
                  Pilih Wilayah Materi (Silabus A–M)
                </label>
                <select
                  disabled={isRunning || accumulatedSecs > 0}
                  value={selectedKode}
                  onChange={e => setSelectedKode(e.target.value)}
                  className={`w-full p-3 rounded-xl border text-sm font-medium ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-[#F8F6F0] border-slate-200'}`}
                >
                  {SILABUS_OSN.map(item => (
                    <option key={item.kode} value={item.kode}>
                      [{item.kode}] {item.nama}
                    </option>
                  ))}
                </select>
              </div>

              {/* Angka Timer Monospace */}
              <div className="font-mono text-5xl sm:text-6xl font-bold tracking-wider my-6 text-emerald-600 dark:text-amber-400">
                {formatTime(displaySecs)}
              </div>

              {/* Catatan Singkat */}
              <input
                type="text"
                placeholder="Catatan singkat sesi ini (opsional, misal: Bab Iklim Koppen)"
                value={refleksi}
                onChange={e => setRefleksi(e.target.value)}
                className={`w-full max-w-md mx-auto mb-5 px-4 py-2.5 text-sm rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
              />

              {/* Tombol Kontrol */}
              <div className="flex items-center justify-center gap-3">
                {!isRunning ? (
                  <button
                    onClick={handleStartTimer}
                    className="px-6 py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current" /> {accumulatedSecs > 0 ? 'Lanjut' : 'Mulai'}
                  </button>
                ) : (
                  <button
                    onClick={handlePauseTimer}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Pause className="w-5 h-5 fill-current" /> Jeda
                  </button>
                )}

                {(isRunning || accumulatedSecs > 0) && (
                  <button
                    onClick={() => handleStopTimer()}
                    className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-2xl inline-flex items-center gap-2 shadow-md cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-current" /> Selesai & Simpan
                  </button>
                )}
              </div>
            </div>

            {/* Riwayat Sesi Belajar */}
            <div className={`rounded-3xl p-5 border ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" /> Log Ekspedisi Terbaru
              </h3>
              {sessions.length === 0 ? (
                <p className="text-sm opacity-60 text-center py-6">Belum ada catatan belajar. Mulai timer pertamamu di atas!</p>
              ) : (
                <div className="space-y-2.5">
                  {sessions.map(s => (
                    <div key={s.id} className={`p-3.5 rounded-2xl border flex items-center justify-between ${darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-[#F8F6F0] border-slate-200/70'}`}>
                      <div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-800 text-amber-300 mr-2">
                          Materi {s.kode_materi}
                        </span>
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

        {(activeTab === 'kartu' || activeTab === 'latih' || activeTab === 'peta') && (
          <div className={`rounded-3xl p-8 border text-center ${darkMode ? 'bg-[#1C2541] border-slate-800' : 'bg-white border-emerald-900/10'}`}>
            <MapPin className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold capitalize">Wilayah {activeTab}</h3>
            <p className="text-sm opacity-70 mt-1 max-w-sm mx-auto">
              Fitur ini masuk dalam jadwal pembangunan rilis berikutnya (R2–R4) sesuai Master Blueprint LokaPeta.
            </p>
          </div>
        )}
      </main>

      {/* Navigasi Bawah ala Aplikasi Mobile */}
      <nav className={`fixed bottom-0 inset-x-0 border-t px-2 py-2 backdrop-blur-lg ${darkMode ? 'bg-[#0B132B]/95 border-slate-800' : 'bg-white/95 border-slate-200'}`}>
        <div className="max-w-md mx-auto flex justify-around items-center">
          {[
            { id: 'markas', label: 'Markas', icon: Compass },
            { id: 'ekspedisi', label: 'Ekspedisi', icon: Clock },
            { id: 'kartu', label: 'Kartu', icon: Layers },
            { id: 'latih', label: 'Latih', icon: BookOpen },
            { id: 'peta', label: 'Peta', icon: Map },
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-2xl transition cursor-pointer ${
                  active
                    ? 'bg-emerald-800 text-amber-300 font-bold'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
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