// Server perantara: menyimpan GEMINI_KEY di server, bukan di browser.
export default async (req) => {
  // ALLOWED_ORIGIN = alamat GitHub Pages Anda, contoh: https://username.github.io (tanpa garis miring di akhir)
  const cors = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
  const json = (obj, status = 200) =>
    new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors } });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const key = process.env.GEMINI_KEY;
  if (!key) return json({ error: "GEMINI_KEY belum diisi di Netlify" }, 500);

  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad request" }, 400); }

  const alamat = String(body.alamat || "").slice(0, 80).replace(/["\n\r]/g, " ");
  const minat = String(body.minat || "bebas").slice(0, 40).replace(/["\n\r]/g, " ");
  const modal = Math.max(0, Math.min(Number(body.modal) || 0, 1e10));
  if (!alamat.trim()) return json({ error: "Alamat kosong" }, 400);

  const prompt =
    `Kamu adalah Asisten Usaha AI pada aplikasi UMKM "dodola". Lokasi pengguna: "${alamat}". ` +
    `Modal awal: Rp${modal.toLocaleString("id-ID")}. Minat: "${minat}". ` +
    `Berikan dua kelompok analisis nyata di lokasi tersebut: (1) "sepi_pesaing": 3 jenis usaha yang pesaingnya masih sedikit atau belum ada; ` +
    `(2) "padat_pesaing": 3 jenis usaha yang sudah sangat padat pesaing. ` +
    `Balas HANYA JSON valid dengan bentuk: {"ringkasan_wilayah":"2 kalimat","sepi_pesaing":[{"judul":"","badge":"","alasan":"","saran_aksi":"","estimasi_modal":2000000,"persen":80,"keyword_gmaps":""}],` +
    `"padat_pesaing":[{"judul":"","badge":"","alasan":"","saran_aksi":"","estimasi_modal":4000000,"persen":85,"keyword_gmaps":""}],"info_dukungan":"info program modal atau legalitas NIB setempat"}. ` +
    `Isi "persen" dengan angka bulat 1-99: pada sepi_pesaing = perkiraan peluang usaha itu berhasil di lokasi tersebut (makin sedikit pesaing dan makin besar kebutuhan warga, makin tinggi), ` +
    `pada padat_pesaing = perkiraan tingkat kepadatan pesaing (makin padat, makin tinggi). Sesuaikan dengan modal dan minat pengguna, dan jangan memberi angka yang sama untuk semua item.`;

  const r = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );
  return new Response(await r.text(), { status: r.status, headers: { "Content-Type": "application/json", ...cors } });
};

export const config = { path: "/api/ai" };
