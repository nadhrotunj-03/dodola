<?php
// Penghubung ke AI Gemini untuk XAMPP (versi PHP dari netlify/functions/ai.js).
// API key TIDAK ditulis di sini. Simpan di file gemini-key.txt, di luar htdocs:  C:\xampp\gemini-key.txt
header('Content-Type: application/json; charset=utf-8');
set_time_limit(90);

function jawab($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function tanyaGemini($key, $prompt) {
    $ch = curl_init('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent');
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 60,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'x-goog-api-key: ' . $key],
        CURLOPT_POSTFIELDS => json_encode([
            'contents' => [['parts' => [['text' => $prompt]]]],
            'generationConfig' => ['responseMimeType' => 'application/json'],
        ]),
    ]);
    $isi = curl_exec($ch);
    if ($isi === false) jawab(['error' => 'Gagal menghubungi Google: ' . curl_error($ch)], 502);
    return [curl_getinfo($ch, CURLINFO_RESPONSE_CODE), $isi];
}

$file = dirname($_SERVER['DOCUMENT_ROOT']) . '/gemini-key.txt';
$key = is_file($file) ? trim(file_get_contents($file)) : '';
if ($key === '') jawab(['error' => 'API key belum ada. Simpan di: ' . $file], 500);
if (!function_exists('curl_init')) jawab(['error' => 'Ekstensi curl PHP belum aktif'], 500);

// Dibuka langsung di browser = tes sambungan (hanya dari laptop sendiri)
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true)) jawab(['error' => 'Tes sambungan hanya dari localhost'], 403);
    [$status, $isi] = tanyaGemini($key, 'Balas JSON: {"ok":true}');
    if ($status === 200) jawab(['status' => 'AI TERSAMBUNG']);
    jawab(['status' => 'BELUM TERSAMBUNG', 'pesan_google' => json_decode($isi, true)], $status ?: 502);
}

$body = json_decode(file_get_contents('php://input'), true) ?: [];
$bersih = function ($t, $n) { return trim(preg_replace('/["\r\n]/', ' ', substr((string) $t, 0, $n))); };
$alamat = $bersih($body['alamat'] ?? '', 80);
$minat = $bersih($body['minat'] ?? '', 40) ?: 'bebas';
$rupiah = number_format(max(0, min((float) ($body['modal'] ?? 0), 1e10)), 0, ',', '.');
if ($alamat === '') jawab(['error' => 'Alamat kosong'], 400);

$prompt = <<<PROMPT
Kamu adalah Asisten Usaha AI pada aplikasi UMKM "dodola". Lokasi pengguna: "{$alamat}". Modal awal: Rp{$rupiah}. Minat: "{$minat}". Berikan dua kelompok analisis nyata di lokasi tersebut: (1) "sepi_pesaing": 3 jenis usaha yang pesaingnya masih sedikit atau belum ada; (2) "padat_pesaing": 3 jenis usaha yang sudah sangat padat pesaing. Balas HANYA JSON valid dengan bentuk: {"ringkasan_wilayah":"2 kalimat","sepi_pesaing":[{"judul":"","badge":"","alasan":"","saran_aksi":"","estimasi_modal":2000000,"persen":80,"keyword_gmaps":""}],"padat_pesaing":[{"judul":"","badge":"","alasan":"","saran_aksi":"","estimasi_modal":4000000,"persen":85,"keyword_gmaps":""}],"info_dukungan":"info program modal atau legalitas NIB setempat"}. Isi "persen" dengan angka bulat 1-99: pada sepi_pesaing = perkiraan peluang usaha itu berhasil di lokasi tersebut (makin sedikit pesaing dan makin besar kebutuhan warga, makin tinggi), pada padat_pesaing = perkiraan tingkat kepadatan pesaing (makin padat, makin tinggi). Sesuaikan dengan modal dan minat pengguna, dan jangan memberi angka yang sama untuk semua item.
PROMPT;

[$status, $isi] = tanyaGemini($key, $prompt);
http_response_code($status ?: 502);
echo $isi;
