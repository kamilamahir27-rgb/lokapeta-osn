export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, contextInfo } = req.body || {};
  const openrouterKey = process.env.OPENROUTER_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;

  if (!openrouterKey && !groqKey) {
    return res.status(500).json({
      error: 'API Key belum dipasang di Vercel. Tambahkan OPENROUTER_API_KEY atau GROQ_API_KEY di Settings -> Environment Variables Vercel.'
    });
  }

  const systemPrompt = `Kamu adalah Mentor OSN Geografi LokaPeta, pembimbing olimpiade geografi tingkat SMA di Indonesia yang cerdas, suportif, terstruktur, dan akurat secara ilmiah.
Konteks siswa saat ini: ${contextInfo || 'Persiapan OSN Geografi (Silabus A-M)'}.
Aturan menjawab:
1. Jelaskan konsep geografi (fisik, manusia, regional, perpetaan/SIG) secara jelas, runtut, dan gunakan contoh nyata di Indonesia bila relevan.
2. Jika diminta membahas soal hitung-hitungan (skala, kontur, iklim Schmidt-Ferguson/Oldeman, demografi, Weber, titik henti), tuliskan rumus dan langkah perhitungannya step-by-step.
3. Gunakan Bahasa Indonesia yang enak dibaca, ringkas namun padat konsep.`;

  const fullMessages = [
    { role: 'system', content: systemPrompt },
    ...(Array.isArray(messages) ? messages.slice(-10) : [])
  ];

  // Prioritas 1: OpenRouter (Gratis)
  if (openrouterKey) {
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openrouterKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://lokapeta.vercel.app',
          'X-Title': 'LokaPeta OSN Geografi'
        },
        body: JSON.stringify({
          model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
          messages: fullMessages,
          temperature: 0.6,
          max_tokens: 1024
        })
      });

      const data = await response.json();
      if (response.ok && data.choices?.[0]?.message?.content) {
        return res.status(200).json({
          reply: data.choices[0].message.content,
          provider: 'OpenRouter • Nemotron 30B'
        });
      }
    } catch (err) {
      // Lanjut ke fallback Groq jika OpenRouter sedang sibuk
    }
  }

  // Prioritas 2: Groq (Gratis & Super Cepat)
  if (groqKey) {
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${groqKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'qwen/qwen3.8-27b',
          messages: fullMessages,
          temperature: 0.6,
          max_tokens: 1024
        })
      });

      const data = await response.json();
      if (response.ok && data.choices?.[0]?.message?.content) {
        return res.status(200).json({
          reply: data.choices[0].message.content,
          provider: 'Groq • Qwen3 27B'
        });
      }
      return res.status(500).json({ error: data.error?.message || 'Gagal memanggil API Groq.' });
    } catch (err) {
      return res.status(500).json({ error: 'Koneksi ke server AI gagal: ' + err.message });
    }
  }

  return res.status(500).json({ error: 'Model AI sedang sibuk. Coba kirim ulang pertanyaanmu.' });
}
