export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, sectorContext } = req.body || {};
  const groqKey = process.env.GROQ_API_KEY;
  const openrouterKey = process.env.OPENROUTER_API_KEY;

  if (!groqKey && !openrouterKey) {
    return res.status(500).json({
      error: 'API Key belum dipasang di Vercel Environment Variables (GROQ_API_KEY atau OPENROUTER_API_KEY).'
    });
  }

  const systemPrompt = `Kamu adalah Mentor AI spesialis Olimpiade Sains Nasional (OSN) Geografi SMA tingkat nasional Indonesia di aplikasi LokaPeta.
Aturan menjawab:
1. Gunakan Bahasa Indonesia yang jelas, terstruktur, padat, dan mudah dipahami pelajar SMA.
2. Kaitkan penjelasan dengan konsep geografi fisik, manusia, regional, dan teknis (perpetaan/SIG/inderaja) sesuai standar silabus OSN (Bab A sampai M).
3. Jika siswa bertanya soal hitungan (skala, kontur, iklim Schmidt-Ferguson/Oldeman, demografi, Weber, titik henti), tuliskan langkah perhitungan secara sistematis.
4. Konteks bab yang sedang dipelajari siswa saat ini: ${sectorContext || 'Semua Bab OSN Geografi (A–M)'}.`;

  try {
    const useGroq = Boolean(groqKey);
    const endpoint = useGroq
      ? 'https://api.groq.com/openai/v1/chat/completions'
      : 'https://openrouter.ai/api/v1/chat/completions';

    const apiKey = useGroq ? groqKey : openrouterKey;
    const model = useGroq
      ? 'qwen/qwen3.8-27b'
      : 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free';

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        ...(useGroq ? {} : { 'HTTP-Referer': 'https://lokapeta.vercel.app', 'X-Title': 'LokaPeta OSN Geografi' })
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...(messages || []).slice(-10)
        ],
        temperature: 0.6,
        max_tokens: 1200
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || 'Gagal memanggil model AI' });
    }

    let reply = data.choices?.[0]?.message?.content || 'Maaf, tidak ada respons dari AI.';
    // Bersihkan tag <think>...</think> jika model reasoning mengeluarkan proses berpikir internal
    reply = reply.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

    return res.status(200).json({ reply, provider: useGroq ? 'Groq (Qwen 3.8 27B)' : 'OpenRouter (Nemotron)' });
  } catch (err) {
    return res.status(500).json({ error: 'Terjadi kesalahan server AI: ' + err.message });
  }
}
