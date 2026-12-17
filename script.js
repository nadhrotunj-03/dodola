/* ============================================================
   dodola | script.js  (JavaScript = LOGIKA: hitungan, tombol, isi halaman)
   ============================================================ */

/* ==== [0] INTRO LOGO ==== */
(function() {
    var el = document.getElementById('intro'),
        done = false;

    function end() {
        if (done) return;
        done = true;
        el.classList.add('off');
        setTimeout(function() {
            el.hidden = true
        }, 900)
    }
    setTimeout(end, 4200);
})();

(function() {

    /* ==== [1] FUNGSI BANTU (rupiah, angka, teks) ==== */
    var titik = function(n) {
        return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    };
    var rp = function(n) {
        return (n < 0 ? '-' : '') + 'Rp' + titik(Math.abs(n))
    };
    var num = function(el) {
        return parseInt(String(el && el.value || '').replace(/\D/g, ''), 10) || 0
    };
    var rin = function(id, val, extra) {
        return '<input id="' + id + '" type="text" inputmode="numeric" autocomplete="off" class="rupiah" placeholder="0" value="' + (val === '' || val == null ? '' : titik(val)) + '"' + (extra || '') + '>'
    };
    document.addEventListener('input', function(e) {
        var t = e.target;
        if (t && t.classList && t.classList.contains('rupiah')) {
            var d = t.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
            t.value = d ? titik(d) : ''
        }
    });
    var esc = function(s) {
        return String(s).replace(/[&<>"']/g, function(c) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            } [c]
        })
    };
    var $ = function(id) {
        return document.getElementById(id)
    };

    function dayAgo(n) {
        var d = new Date();
        d.setDate(d.getDate() - n);
        return d.toISOString().slice(0, 10)
    }


    /* ==== [2] DATA CONTOH ==== */
    /* Contoh data. Semua angka wilayah adalah estimasi untuk demo. */
    var WILAYAH = {
        'Tembalang, Semarang': {
            penduduk: 190000,
            ket: 'Area kampus dengan ribuan mahasiswa dan kos-kosan.',
            kat: [{
                    n: 'Kuliner siap saji',
                    usaha: 420,
                    modal: 5000000,
                    tip: 'Banyak pembeli, tetapi pesaing sangat rapat. Cari menu yang belum ada.'
                },
                {
                    n: 'Laundry kiloan',
                    usaha: 38,
                    modal: 12000000,
                    tip: 'Mahasiswa dan pekerja kos butuh layanan cepat dan antar jemput.'
                },
                {
                    n: 'Percetakan dan fotokopi tugas',
                    usaha: 22,
                    modal: 8000000,
                    tip: 'Kebutuhan cetak skripsi dan poster padat di musim ujian.'
                },
                {
                    n: 'Minuman kekinian',
                    usaha: 160,
                    modal: 6000000,
                    tip: 'Pasar besar, margin baik, tetapi mulai jenuh.'
                },
                {
                    n: 'Jasa kebersihan kos',
                    usaha: 9,
                    modal: 2000000,
                    tip: 'Hampir belum ada penyedia terorganisir.'
                }
            ]
        },
        'Semarang Tengah': {
            penduduk: 60000,
            ket: 'Pusat kota dengan pasar, perkantoran, dan wisata kota lama.',
            kat: [{
                    n: 'Kuliner siap saji',
                    usaha: 510,
                    modal: 5000000,
                    tip: 'Persaingan tinggi, andalkan menu khas.'
                },
                {
                    n: 'Suvenir dan oleh-oleh',
                    usaha: 45,
                    modal: 7000000,
                    tip: 'Wisatawan kota lama mencari produk khas yang dikemas rapi.'
                },
                {
                    n: 'Fotografi produk',
                    usaha: 6,
                    modal: 4000000,
                    tip: 'UMKM sekitar butuh foto katalog yang menarik.'
                },
                {
                    n: 'Fashion dan konveksi',
                    usaha: 130,
                    modal: 15000000,
                    tip: 'Ada pasar kain, tetapi butuh modal bahan.'
                }
            ]
        },
        'Pedurungan, Semarang': {
            penduduk: 180000,
            ket: 'Kawasan permukiman padat dengan banyak keluarga muda.',
            kat: [{
                    n: 'Katering harian',
                    usaha: 25,
                    modal: 6000000,
                    tip: 'Keluarga muda dan pekerja pabrik butuh makan siang rutin.'
                },
                {
                    n: 'Kuliner siap saji',
                    usaha: 380,
                    modal: 5000000,
                    tip: 'Banyak pesaing di jalan utama.'
                },
                {
                    n: 'Les dan bimbingan belajar',
                    usaha: 14,
                    modal: 3000000,
                    tip: 'Banyak anak usia sekolah, penyedia masih sedikit.'
                },
                {
                    n: 'Pangkas rambut',
                    usaha: 70,
                    modal: 9000000,
                    tip: 'Stabil dan berulang, tetapi butuh lokasi strategis.'
                }
            ]
        }
    };

    var CEK = {
        'Baru mulai': ['Cari ide usaha di menu Peluang wilayah', 'Hitung modal dan harga jual di Kalkulator HPP', 'Simpan hasil hitungan sebagai produk, lalu ganti namanya', 'Pasang logo dan bagikan katalog di Katalog online'],
        'Sudah berjalan': ['Masukkan produk yang dijual di menu Produk', 'Catat pemasukan dan pengeluaran di menu Keuangan', 'Cek produk dengan margin terendah di menu Produk', 'Bagikan link atau QR code di Katalog online'],
        'Siap berkembang': ['Unduh laporan keuangan di menu Keuangan', 'Cek laba dan margin tiap produk di menu Produk', 'Tambah foto produk lewat tombol Edit di menu Produk', 'Cari peluang usaha baru di menu Peluang wilayah']
    };
    var TUJU = {
        'Peluang wilayah': 'peluang',
        'Kalkulator HPP': 'hpp',
        'Simpan hasil': 'hpp',
        'Katalog online': 'toko',
        'menu Keuangan': 'keuangan',
        'menu Produk': 'produk'
    };

    function tuju(t) {
        for (var k in TUJU)
            if (t.indexOf(k) > -1) return TUJU[k];
        return 'beranda'
    }

    var S = {
        usaha: {
            user: 'Rina',
            pemilik: 'Rina',
            nama: 'Kopi Kampung Rina',
            jenis: 'Kuliner',
            tahap: 'Baru mulai',
            wilayah: 'Tembalang, Semarang',
            alamat: 'Jl. Setia Budi No. 12, Tembalang, Semarang',
            wa: '08xx-xxxx-xxxx'
        },
        cek: {},
        produk: [{
                n: 'Kopi susu gula aren',
                harga: 15000,
                hpp: 7800
            },
            {
                n: 'Es teh lemon',
                harga: 8000,
                hpp: 3200
            },
            {
                n: 'Roti bakar cokelat keju',
                harga: 14000,
                hpp: 9500
            }
        ],
        trx: [{
                t: 'in',
                n: 'Penjualan harian',
                v: 420000,
                d: dayAgo(6)
            }, {
                t: 'out',
                n: 'Belanja bahan',
                v: 210000,
                d: dayAgo(6)
            },
            {
                t: 'in',
                n: 'Penjualan harian',
                v: 515000,
                d: dayAgo(5)
            }, {
                t: 'out',
                n: 'Gas dan listrik',
                v: 60000,
                d: dayAgo(5)
            },
            {
                t: 'in',
                n: 'Penjualan harian',
                v: 380000,
                d: dayAgo(4)
            }, {
                t: 'out',
                n: 'Belanja bahan',
                v: 190000,
                d: dayAgo(3)
            },
            {
                t: 'in',
                n: 'Penjualan harian',
                v: 610000,
                d: dayAgo(3)
            }, {
                t: 'in',
                n: 'Penjualan harian',
                v: 560000,
                d: dayAgo(2)
            },
            {
                t: 'out',
                n: 'Kemasan gelas',
                v: 95000,
                d: dayAgo(2)
            }, {
                t: 'in',
                n: 'Penjualan harian',
                v: 700000,
                d: dayAgo(1)
            },
            {
                t: 'out',
                n: 'Belanja bahan',
                v: 240000,
                d: dayAgo(1)
            }, {
                t: 'in',
                n: 'Penjualan harian',
                v: 455000,
                d: dayAgo(0)
            }
        ],
        auth: false,
        mode: 'masuk',
        modal: 5000000,
        onb: null,
        wil: 'Tembalang, Semarang',
        pick: null,
        bahan: [{
            n: 'Kopi bubuk',
            q: 1,
            u: 'kg',
            v: 140000
        }, {
            n: 'Gula aren',
            q: 1,
            u: 'kg',
            v: 40000
        }, {
            n: 'Susu',
            q: 2,
            u: 'liter',
            v: 60000
        }, {
            n: 'Gelas dan tutup',
            q: 60,
            u: 'set',
            v: 90000
        }],
        porsi: 60,
        margin: 40
    };
    var DASAR = JSON.parse(JSON.stringify(S));


    /* ==== [3] PILIHAN JENIS USAHA & MENU ==== */
    var JENIS = ['Kuliner', 'Fashion', 'Jasa', 'Kerajinan', 'Pertanian', 'Lainnya'];

    function jenisHTML(id, v) {
        var lain = JENIS.indexOf(v) < 0 || v === 'Lainnya',
            pilih = lain ? 'Lainnya' : v;
        return '<label>Jenis usaha<select id="' + id + '">' + JENIS.map(function(a) {
                return '<option' + (a === pilih ? ' selected' : '') + '>' + a + '</option>'
            }).join('') + '</select></label>' +
            '<label id="' + id + '-w"' + (lain ? '' : ' hidden style="display:none"') + '>Tulis jenis usahamu<input id="' + id + '-t" maxlength="40" placeholder="Contoh: Bengkel" value="' + esc(lain && v !== 'Lainnya' ? v : '') + '"></label>'
    }

    function jenisNilai(id) {
        return $(id).value === 'Lainnya' ? ($(id + '-t').value.trim() || 'Lainnya') : $(id).value
    }

    function jenisBuka(id) {
        var w = $(id + '-w'),
            l = $(id).value === 'Lainnya';
        w.hidden = !l;
        w.style.display = l ? '' : 'none';
        if (l) $(id + '-t').focus()
    }
    var TABS = [
        ['beranda', 'Beranda'],
        ['peluang', 'Peluang wilayah'],
        ['produk', 'Produk'],
        ['keuangan', 'Keuangan'],
        ['hpp', 'Kalkulator HPP'],
        ['toko', 'Katalog online']
    ];
    $('nav').innerHTML = TABS.map(function(t) {
        return '<a href="#' + t[0] + '" data-t="' + t[0] + '">' + t[1] + '</a>'
    }).join('');

    function totals() {
        var i = 0,
            o = 0;
        S.trx.forEach(function(x) {
            x.t === 'in' ? i += x.v : o += x.v
        });
        return {
            i: i,
            o: o,
            l: i - o
        }
    }


    /* ==== [4] HALAMAN BERANDA PENGGUNA ==== */
    function beranda() {
        var T = totals(),
            list = CEK[S.usaha.tahap],
            done = list.filter(function(x) {
                return S.cek[x]
            }).length,
            pct = Math.round(done / list.length * 100);
        var opts = function(arr, sel) {
            return arr.map(function(a) {
                return '<option' + (a === sel ? ' selected' : '') + '>' + esc(a) + '</option>'
            }).join('')
        };
        $('v-beranda').innerHTML =
            '<div class="head"><h2>Halo, ' + esc(S.usaha.user.charAt(0).toUpperCase() + S.usaha.user.slice(1)) + '</h2><p>Ruang kerja untuk memulai dan merapikan usaha kecil. Data di bawah adalah contoh agar kamu bisa langsung mencoba.</p></div>' +
            '<div class="stats"><div class="stat"><small>Pemasukan</small><b>' + rp(T.i) + '</b></div><div class="stat"><small>Pengeluaran</small><b>' + rp(T.o) + '</b></div><div class="stat"><small>Laba</small><b class="' + (T.l >= 0 ? 'pos' : 'neg') + '">' + rp(T.l) + '</b></div><div class="stat"><small>Produk aktif</small><b>' + S.produk.length + '</b></div>' + (S.modal ? '<div class="stat"><small>Modal awal</small><b>' + rp(S.modal) + '</b></div><div class="stat"><small>Balik modal</small><b>' + (S.modal ? Math.max(0, Math.min(100, Math.round(T.l / S.modal * 100))) : 0) + '%</b></div>' : '') + '</div>' +
            '<div class="grid"><div class="panel"><h3>Profil usaha</h3><div class="form" style="margin-top:12px">' +
            '<label>Nama usaha<input id="f-nama" value="' + esc(S.usaha.nama) + '"></label>' +
            jenisHTML('f-jenis', S.usaha.jenis) +
            '<label>Tahap usaha<select id="f-tahap">' + opts(Object.keys(CEK), S.usaha.tahap) + '</select></label>' +
            '<label>WhatsApp usaha (opsional)<input id="f-wa" value="' + esc(S.usaha.wa) + '"></label>' +
            '<label style="grid-column:1/-1">Alamat usaha<input id="f-alamat" maxlength="120" placeholder="Contoh: Jl. Mawar No. 5, Tembalang, Semarang" value="' + esc(S.usaha.alamat || '') + '"></label></div>' +
            '<p class="note">Tahap usaha menentukan panduan di sebelah kanan.</p></div>' +
            '<div class="panel"><h3>Panduan tahap "' + esc(S.usaha.tahap) + '"</h3><div class="progress" style="margin:10px 0"><i style="width:' + pct + '%"></i></div><div class="note">' + done + ' dari ' + list.length + ' langkah selesai</div>' +
            list.map(function(x, i) {
                return '<label class="check' + (S.cek[x] ? ' done' : '') + '" style="flex-direction:row;color:inherit;font-size:.95rem"><input type="checkbox" data-c="' + i + '"' + (S.cek[x] ? ' checked' : '') + '><span style="flex:1">' + esc(x) + '</span><a href="#' + tuju(x) + '" style="color:var(--accent);font-weight:600">Buka</a></label>'
            }).join('') + '</div></div>';
        ['nama', 'tahap', 'wa', 'alamat'].forEach(function(k) {
            $('f-' + k).onchange = function(e) {
                S.usaha[k] = e.target.value;
                if (k === 'tahap' || k === 'nama') beranda();
                if (k === 'wa' || k === 'nama' || k === 'jenis' || k === 'alamat') toko()
            }
        });
        $('f-jenis').onchange = function() {
            jenisBuka('f-jenis');
            S.usaha.jenis = jenisNilai('f-jenis');
            toko()
        };
        $('f-jenis-t').onchange = function() {
            S.usaha.jenis = jenisNilai('f-jenis');
            toko()
        };
        $('v-beranda').querySelectorAll('[data-c]').forEach(function(c) {
            c.onchange = function() {
                S.cek[list[c.dataset.c]] = c.checked;
                beranda()
            }
        });
    }


    /* ==== [5] PELUANG WILAYAH ==== */
    function addWil(n) {
        n = (n || '').trim().replace(/\s+/g, ' ').slice(0, 60);
        if (!n) return null;
        for (var k in WILAYAH) {
            if (k.toLowerCase() === n.toLowerCase()) return k
        }
        var b = WILAYAH[Object.keys(WILAYAH)[0]];
        WILAYAH[n] = {
            penduduk: 100000,
            ket: 'Wilayah yang kamu tambahkan sendiri. Angka di bawah memakai estimasi umum, ganti dengan data lokal bila ada.',
            custom: true,
            kat: b.kat.map(function(k) {
                return {
                    n: k.n,
                    usaha: Math.max(20, Math.round(k.usaha * 0.5)),
                    modal: k.modal,
                    tip: k.tip
                }
            })
        };
        return n;
    }
    var AI_MINAT = ['Kuliner', 'Jasa harian', 'Pendidikan', 'Digital dan kreatif', 'Produk dan fashion'];
    var AI_WAKTU = ['Akhir pekan saja', 'Paruh waktu', 'Penuh waktu'];

    function aiMinat(n) {
        n = n.toLowerCase();
        if (/kuliner|katering|minuman/.test(n)) return 'Kuliner';
        if (/laundry|kebersihan|pangkas/.test(n)) return 'Jasa harian';
        if (/les|belajar/.test(n)) return 'Pendidikan';
        if (/foto|percetakan|fotokopi/.test(n)) return 'Digital dan kreatif';
        return 'Produk dan fashion'
    }

    function aiBeban(n) {
        n = n.toLowerCase();
        if (/kuliner|katering|minuman|laundry|pangkas/.test(n)) return 2;
        if (/percetakan|fotokopi|fashion|konveksi/.test(n)) return 1;
        return 0
    }
    var AI_SKILL = {
        foto: ['fotografi'],
        kamera: ['fotografi'],
        desain: ['percetakan', 'fotografi'],
        cetak: ['percetakan'],
        masak: ['kuliner', 'katering', 'minuman'],
        kue: ['katering', 'kuliner'],
        jahit: ['fashion'],
        ajar: ['les'],
        guru: ['les'],
        les: ['les'],
        cukur: ['pangkas'],
        rambut: ['pangkas'],
        cuci: ['laundry'],
        bersih: ['kebersihan', 'laundry'],
        kopi: ['minuman'],
        barista: ['minuman'],
        kriya: ['suvenir'],
        kerajinan: ['suvenir']
    };

    function aiCocokSkill(txt, nama) {
        txt = (txt || '').toLowerCase().trim();
        if (!txt) return false;
        nama = nama.toLowerCase();
        var ok = false;
        Object.keys(AI_SKILL).forEach(function(k) {
            if (txt.indexOf(k) > -1 && AI_SKILL[k].some(function(v) {
                    return nama.indexOf(v) > -1
                })) ok = true
        });
        txt.split(/[^a-z]+/).forEach(function(w) {
            if (w.length >= 5 && nama.indexOf(w) > -1) ok = true
        });
        return ok
    }

    function aiSaran(rows, a) {
        var res = rows.map(function(k) {
            var sk = 0,
                alasan = [],
                mi = aiMinat(k.n),
                beban = aiBeban(k.n),
                wi = AI_WAKTU.indexOf(a.waktu);
            sk += k.s * 0.45;
            alasan.push(k.s >= 60 ? 'Pesaing masih sedikit untuk jumlah penduduknya (skor ' + k.s + ')' : k.s >= 25 ? 'Persaingan sedang (skor ' + k.s + ')' : 'Pesaing padat (skor ' + k.s + '), kamu perlu pembeda yang jelas');
            if (a.modal >= k.modal) {
                sk += 15;
                alasan.push('Modalmu cukup, kebutuhan awal sekitar ' + rp(k.modal))
            } else {
                sk -= Math.min(30, Math.round((k.modal - a.modal) / k.modal * 30));
                alasan.push('Modalmu kurang ' + rp(k.modal - a.modal) + ' dari kebutuhan awal, mulai dengan skala kecil dulu')
            }
            if (mi === a.minat) {
                sk += 30;
                alasan.push('Sesuai minatmu di bidang ' + a.minat.toLowerCase())
            }
            if (aiCocokSkill(a.skill, k.n)) {
                sk += 25;
                alasan.push('Nyambung dengan keahlianmu')
            }
            if (beban > wi + 0) {
                sk -= (beban - wi) * 12;
                alasan.push('Butuh waktu cukup banyak, perlu diatur dengan waktu luangmu')
            } else alasan.push('Jam kerjanya muat dengan waktu luangmu');
            return {
                k: k,
                skor: Math.max(5, Math.min(99, Math.round(sk))),
                alasan: alasan
            }
        });
        res.sort(function(x, y) {
            return y.skor - x.skor
        });
        return res.slice(0, 3)
    }

    function aiPanel(rows) {
        var a = S.ai;
        var opt = function(arr, v) {
            return arr.map(function(o) {
                return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'
            }).join('')
        };
        var hasil = '';
        if (a.done) {
            hasil = '<div class="grid" style="margin-top:16px">' + aiSaran(rows, a).map(function(r, i) {
                return '<div style="background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:8px"><div class="row"><b>' + (i + 1) + '. ' + esc(r.k.n) + '</b><span class="chip ' + (r.skor >= 70 ? 'good' : r.skor >= 45 ? 'warn' : 'bad') + '">Cocok ' + r.skor + '%</span></div><ul style="margin:0;padding-left:18px;display:grid;gap:4px;color:var(--muted);font-size:.9rem">' + r.alasan.map(function(t) {
                    return '<li>' + esc(t) + '</li>'
                }).join('') + '</ul><div class="note">' + esc(r.k.tip) + '</div><button type="button" class="ghost small" data-ai="' + esc(r.k.n) + '" style="align-self:flex-start">Lihat detail</button></div>'
            }).join('') + '</div><p class="note" style="margin:12px 0 0">Ini simulasi: saran dihitung dari aturan sederhana pada data estimasi wilayah, bukan model AI sungguhan.</p>'
        }
        return '<div class="panel" id="ai-p"><h3 style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">Asisten Usaha AI</h3><p style="margin:6px 0 14px">Isi data singkat untuk mendapat 3 saran usaha di ' + esc(S.wil) + '.</p><div class="form"><label>Modal (Rp)' + rin('ai-m', a.modal) + '</label><label>Minat<select id="ai-i">' + opt(AI_MINAT, a.minat) + '</select></label><label>Keahlian (opsional)<input id="ai-s" maxlength="40" placeholder="Contoh: fotografi" value="' + esc(a.skill) + '"></label><label>Waktu luang<select id="ai-w">' + opt(AI_WAKTU, a.waktu) + '</select></label><button type="button" id="ai-go">Minta saran AI</button></div>' + hasil + '</div>'
    }

    function aiBind() {
        var sync = function() {
            S.ai.modal = num($('ai-m'));
            S.ai.minat = $('ai-i').value;
            S.ai.skill = $('ai-s').value;
            S.ai.waktu = $('ai-w').value
        };
        ['ai-m', 'ai-i', 'ai-s', 'ai-w'].forEach(function(id) {
            $(id).onchange = $(id).oninput = sync
        });
        $('ai-go').onclick = function() {
            sync();
            S.modal = S.ai.modal;
            S.ai.done = true;
            peluang();
            var el = $('ai-p');
            if (el && el.scrollIntoView) el.scrollIntoView({
                block: 'nearest'
            })
        };
        $('v-peluang').querySelectorAll('[data-ai]').forEach(function(b) {
            b.onclick = function() {
                S.pick = b.dataset.ai;
                peluang();
                window.scrollTo(0, 0)
            }
        })
    }
    /* Peluang wilayah: analisis usaha sepi vs padat pesaing (dari dodola-peluang-sepi-padat) */
    function plRp(n) {
        return 'Rp' + titik(n)
    }

    function plGmaps(k, a) {
        return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(k + ' dekat ' + a)
    }

    function plBuiltin(alamat, modal, minat) {
        var lower = (alamat + ' ' + minat).toLowerCase();
        if (/situbondo|banyuputih|sumberejo|asembagus|panji/.test(lower)) {
            return {
                ringkasan_wilayah: 'Di wilayah ' + alamat + ' (koridor jalur Pantura Situbondo), usaha konsumsi harian seperti warung makan, es teh/kopi, dan toko kelontong sudah sangat menjamur di pinggir jalan. Sebaliknya, jasa pendukung rumah tangga, logistik lokal, dan olahan khas kemasan masih sangat jarang.',
                sepi_pesaing: [{
                        judul: 'Jasa Logistik Lokal, Kurir Antar-Kecamatan & Titip Belanja',
                        badge: '0 Pesaing Terorganisir',
                        alasan: 'Warga desa di sekitar Banyuputih/Sumberejo sering butuh barang atau dokumen dari pusat kota Situbondo tanpa harus menempuh jarak jauh.',
                        saran_aksi: 'Buka layanan jastip belanja kota & kurir paket harian via grup WhatsApp desa tanpa perlu sewa ruko.',
                        estimasi_modal: Math.min(modal, 1000000),
                        keyword_gmaps: 'jasa kurir antar barang'
                    },
                    {
                        judul: 'Pengolahan & Pengemasan Hasil Laut / Pertanian (Oleh-Oleh)',
                        badge: 'Pesaing Sedikit',
                        alasan: 'Hasil laut (ikan/udang) dan mangga Situbondo melimpah tapi mayoritas dijual mentah. Kemasan modern dicari pelintas Pantura & wisatawan Baluran.',
                        saran_aksi: 'Buat abon ikan tongkol/kerapu, sambal pedas kemasan, atau keripik mangga dengan stiker merek rapi.',
                        estimasi_modal: Math.min(modal, 2500000),
                        keyword_gmaps: 'toko oleh oleh khas'
                    },
                    {
                        judul: 'Jasa Servis Panggilan Alat Rumah Tangga & Mesin Pertanian',
                        badge: 'Pesaing Jarang',
                        alasan: 'Bengkel motor sudah banyak, tapi teknisi spesialis pompa air sawah, mesin perahu, dan servis AC/kulkas panggilan di tingkat desa masih langka.',
                        saran_aksi: 'Tawarkan servis panggilan ke rumah/sawah dan pasang titik lokasi di Google Maps.',
                        estimasi_modal: Math.min(modal, 2000000),
                        keyword_gmaps: 'servis elektronik pompa air'
                    }
                ],
                padat_pesaing: [{
                        judul: 'Kedai Es Teh, Kopi Kekinian & Minuman Pinggir Jalan',
                        badge: 'Sangat Padat Pesaing',
                        alasan: 'Hampir di setiap pertigaan desa maupun jalur Pantura sudah berdiri banyak gerobak es teh dan warkop dengan harga bersaing ketat.',
                        saran_aksi: 'Hindari buka menu standar yang sama; jika tetap berjualan, fokuskan pada minuman sehat/herbal atau paket bundling camilan.',
                        estimasi_modal: 3500000,
                        keyword_gmaps: 'kedai kopi es teh'
                    },
                    {
                        judul: 'Toko Kelontong & Sembako Skala Kecil',
                        badge: 'Padat Pesaing',
                        alasan: 'Jumlah warung sembako rumahan hingga toko modern berjaringan di sepanjang jalan utama kecamatan sudah sangat rapat.',
                        saran_aksi: 'Jika sudah punya warung, menangkan persaingan lewat layanan pesan-antar gratis ke tetangga sekitar.',
                        estimasi_modal: 5000000,
                        keyword_gmaps: 'toko sembako kelontong'
                    },
                    {
                        judul: 'Warung Makan Harian & Bakso / Mie Ayam Standar',
                        badge: 'Padat Pesaing',
                        alasan: 'Pilihan warung nasi campur, lalapan, dan bakso sudah sangat banyak sehingga margin keuntungan mudah tergerus perang harga.',
                        saran_aksi: 'Pilih spesialisasi menu unik yang belum ada di sekitar atau targetkan pesanan nasi kotak acara/kantor.',
                        estimasi_modal: 4500000,
                        keyword_gmaps: 'warung makan bakso'
                    }
                ],
                info_dukungan: 'Info modal lokal Situbondo: pelaku usaha mikro bisa mengajukan pinjaman modal tanpa bunga lewat program Vorsa UMKM dan mengurus NIB gratis di OSS.'
            };
        }
        if (/kampus|tembalang|semarang|mahasiswa/.test(lower)) {
            return {
                ringkasan_wilayah: 'Di kawasan kampus seperti ' + alamat + ', perputaran uang sangat cepat tetapi persaingan kuliner mahasiswa, kedai kopi, dan laundry kiloan sudah berada di titik jenuh.',
                sepi_pesaing: [{
                        judul: 'Jasa Bersih Kamar Kos & Cuci Sepatu Antar-Jemput',
                        badge: 'Hampir Belum Ada',
                        alasan: 'Mahasiswa sering tidak sempat membersihkan kamar atau mencuci sepatu saat musim ujian/skripsi, namun penyedia jasanya masih sangat sedikit.',
                        saran_aksi: 'Tawarkan paket bersih kos 1 jam & cuci sepatu kilat pesan lewat WhatsApp.',
                        estimasi_modal: Math.min(modal, 1500000),
                        keyword_gmaps: 'jasa bersih kos cuci sepatu'
                    },
                    {
                        judul: 'Katering Lauk Sayur Rumahan Sistem Langganan Mingguan',
                        badge: 'Pesaing Sedikit',
                        alasan: 'Mayoritas warung sekitar menjual ayam geprek/gorengan. Lauk sayur sehat sistem langganan mingguan masih jarang.',
                        saran_aksi: 'Buka kuota 20 sampai 30 pelanggan langganan mingguan agar bahan belanja terukur dan tidak rugi sisa.',
                        estimasi_modal: Math.min(modal, 2500000),
                        keyword_gmaps: 'katering harian mahasiswa'
                    }
                ],
                padat_pesaing: [{
                        judul: 'Kedai Kopi / Kafe Nugas & Minuman Kekinian',
                        badge: 'Sangat Padat Pesaing',
                        alasan: 'Ratusan kedai kopi sudah mengepung area kampus dengan biaya sewa tempat dan promo yang berat bagi pemula bermodal kecil.',
                        saran_aksi: 'Jangan menyewa ruko mahal di awal; jika minat di kopi, mulai dari kopi literan botolan.',
                        estimasi_modal: 15000000,
                        keyword_gmaps: 'kedai kopi cafe'
                    },
                    {
                        judul: 'Warung Ayam Geprek & Penyetan',
                        badge: 'Sangat Padat Pesaing',
                        alasan: 'Menu ayam geprek sudah dijual oleh puluhan warung dalam radius 1 km dengan perang harga murah.',
                        saran_aksi: 'Cari variasi lauk lain yang belum ada di gang kos tersebut.',
                        estimasi_modal: 5000000,
                        keyword_gmaps: 'ayam geprek'
                    }
                ],
                info_dukungan: 'Tips memulai: pakai Kalkulator HPP di menu ini agar harga jualmu tidak ikut-ikutan murah tapi merugi.'
            };
        }
        return {
            ringkasan_wilayah: 'Analisis untuk wilayah ' + alamat + ': sektor makanan berat, minuman kekinian, dan toko sembako umumnya sudah sangat padat pesaing. Peluang terbaik ada pada layanan jasa rumah tangga dan produk praktis.',
            sepi_pesaing: [{
                    judul: 'Jasa Kebersihan Rumah & Perawatan Elektronik Panggilan',
                    badge: 'Pesaing Sangat Sedikit',
                    alasan: 'Keluarga sibuk sering kesulitan mencari teknisi servis alat rumah tangga atau jasa bersih rumah terpercaya.',
                    saran_aksi: 'Mulai dari jasa panggilan per jam dan daftarkan titik usahamu di Google Maps.',
                    estimasi_modal: Math.min(modal, 2000000),
                    keyword_gmaps: 'jasa bersih rumah servis ac'
                },
                {
                    judul: 'Layanan Print Online via WhatsApp & Cetak Label UMKM',
                    badge: 'Pesaing Jarang',
                    alasan: 'Pelajar dan tetangga yang berjualan online butuh cetak dokumen atau stiker kemasan cepat tanpa ke pusat kota.',
                    saran_aksi: 'Buka layanan kirim file lewat WhatsApp dari ruang depan rumah.',
                    estimasi_modal: Math.min(modal, 2800000),
                    keyword_gmaps: 'percetakan dan print'
                }
            ],
            padat_pesaing: [{
                    judul: 'Minuman Kekinian, Boba & Es Teh Pinggir Jalan',
                    badge: 'Sangat Padat Pesaing',
                    alasan: 'Hampir setiap sudut jalan sudah memiliki penjual minuman serupa sehingga sulit mendapat pelanggan tetap.',
                    saran_aksi: 'Hindari produk tiruan tanpa keunikan rasa atau kemasan.',
                    estimasi_modal: 3500000,
                    keyword_gmaps: 'minuman kekinian es teh'
                },
                {
                    judul: 'Toko Kelontong & Sembako Biasa',
                    badge: 'Padat Pesaing',
                    alasan: 'Persaingan ketat dengan warung tetangga dan minimarket modern.',
                    saran_aksi: 'Fokus pada barang spesifik yang tidak dijual minimarket sekitar.',
                    estimasi_modal: 5000000,
                    keyword_gmaps: 'toko kelontong sembako'
                }
            ],
            info_dukungan: 'Tips memulai: daftarkan NIB secara daring (gratis lewat OSS) agar usahamu mudah mengakses bantuan modal pemerintah.'
        };
    }

    /* ==== [6] SAMBUNGAN KE AI GEMINI (lihat juga netlify/functions/ai.js) ==== */
    /* Isi dengan alamat function Netlify Anda jika halaman ini di-hosting di GitHub Pages,
       contoh: 'https://nama-situs-anda.netlify.app/api/ai'. Kosongkan jika halaman ada di Netlify. */
    // Di XAMPP (localhost) memakai api/ai.php. Di Netlify dan Netlify Dev (port 8888) memakai /api/ai.
    var AI_ENDPOINT = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && location.port !== '8888' ? 'api/ai.php' : '';

    function plGemini(alamat, modal, minat) {
        return fetch(AI_ENDPOINT || '/api/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    alamat: alamat,
                    modal: modal,
                    minat: minat
                })
            })
            .then(function(r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json()
            })
            .then(function(d) {
                var t = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0].text) || '';
                if (!t) throw new Error('Kosong');
                var j = JSON.parse(t.replace(/```json|```/g, '').trim());
                if (!j || !j.sepi_pesaing || !j.padat_pesaing) throw new Error('Format');
                return j
            });
    }

    function plPersen(it, padat, modal) {
        var v = Number(it.persen);
        if (isFinite(v) && it.persen !== '' && it.persen != null) return Math.max(1, Math.min(99, Math.round(v)));
        var b = String(it.badge || '').toLowerCase(),
            x;
        if (padat) {
            x = /sangat/.test(b) ? 90 : 78
        } else {
            x = /(0 |nol|belum ada|hampir belum)/.test(b) ? 86 : /sangat sedikit/.test(b) ? 82 : /sedikit/.test(b) ? 76 : /jarang/.test(b) ? 70 : 72;
            if (modal < Number(it.estimasi_modal || 0)) x -= 12
        }
        return Math.max(1, Math.min(99, x))
    }

    function plChart(d, P) {
        var rows = [];
        if (P.filter === 'all' || P.filter === 'sepi')(d.sepi_pesaing || []).forEach(function(it) {
            rows.push({
                n: it.judul || '',
                v: plPersen(it, false, P.modal),
                padat: false
            })
        });
        if (P.filter === 'all' || P.filter === 'padat')(d.padat_pesaing || []).forEach(function(it) {
            rows.push({
                n: it.judul || '',
                v: plPersen(it, true, P.modal),
                padat: true
            })
        });
        if (!rows.length) return '';
        return '<div class="pl-chart" role="img" aria-label="Diagram persentase hasil analisis AI"><div class="pl-chart-h"><b>Diagram analisis AI</b><span class="pl-leg"><i class="good"></i>Peluang berhasil <i class="bad"></i>Tingkat kepadatan pesaing</span></div>' +
            rows.map(function(r) {
                return '<div class="pl-crow"><span class="pl-cn" title="' + esc(r.n) + '">' + esc(r.n) + '</span><span class="bar-track"><i class="' + (r.padat ? 'bad' : 'good') + '" style="width:' + r.v + '%"></i></span><b class="pl-cv">' + r.v + '%</b></div>'
            }).join('') +
            '<p class="note" style="margin:8px 0 0">Persentase adalah perkiraan AI dari data wilayah, bukan jaminan hasil usaha.</p></div>'
    }

    function plCards(list, padat, alamat, modal) {
        return (list || []).map(function(it) {
            var cukup = modal >= Number(it.estimasi_modal || 0);
            return '<div class="pl-card' + (padat ? ' padat' : '') + '"><div class="row"><b>' + esc(it.judul || '') + '</b><span class="chip ' + (padat ? 'bad' : 'good') + '">' + esc(it.badge || (padat ? 'Padat Pesaing' : 'Sepi Pesaing')) + '</span></div>' +
                (function() {
                    var pv = plPersen(it, padat, modal);
                    return '<div class="pl-pct"><span>' + (padat ? 'Tingkat kepadatan' : 'Peluang berhasil') + '</span><b>' + pv + '%</b><span class="bar-track"><i class="' + (padat ? 'bad' : 'good') + '" style="width:' + pv + '%"></i></span></div>'
                })() +
                '<p><b>' + (padat ? 'Kenapa padat:' : 'Mengapa berpeluang:') + '</b> ' + esc(it.alasan || '') + '</p>' +
                '<p><b>' + (padat ? 'Saran jika tetap masuk:' : 'Bentuk usaha:') + '</b> ' + esc(it.saran_aksi || '') + '</p>' +
                '<div class="pl-foot"><span class="pl-modal">Est. modal: ' + plRp(it.estimasi_modal || 0) + (!padat && cukup ? ' (modalmu cukup)' : '') + '</span><span class="pl-acts">' +
                '<a class="pl-map" href="' + esc(plGmaps(it.keyword_gmaps || it.judul || 'usaha', alamat)) + '" target="_blank" rel="noopener">Cek di Google Maps</a>' +
                (padat ? '' : '<button type="button" class="ghost small" data-pl-go>Hitung HPP</button>') + '</span></div></div>'
        }).join('');
    }

    function plOut() {
        var P = S.pl,
            box = $('pl-out');
        if (!box) return;
        if (P.loading) {
            box.innerHTML = '<p class="empty">AI sedang memetakan sektor sepi dan padat pesaing di <b>' + esc(P.alamat) + '</b>...</p>';
            return
        }
        var d = P.data;
        if (!d) {
            box.innerHTML = '<p class="empty">' + (P.tried && !(P.modal > 0) ? 'Isi <b>modal awal</b> dulu (angka rupiah), lalu tekan <b>Analisa peluang</b>.' : 'Ketik alamat usahamu dan isi modal awal di kolom atas, lalu tekan <b>Analisa peluang</b>.') + '</p>';
            return
        }
        var h = '<div class="pl-sum"><b>Ringkasan peta persaingan: ' + esc(P.alamat) + '</b>' + esc(d.ringkasan_wilayah || '') + '</div>' + (P.src === 'gemini' ? '<p class="note"><span class="chip good">Hasil dari Gemini AI</span></p>' : '<p class="note"><span class="chip bad">Memakai analisis bawaan</span> AI online sedang tidak tersambung' + (P.err ? ' (' + esc(P.err) + ')' : '') + '.</p>');
        h += plChart(d, P);
        if (P.filter === 'all' || P.filter === 'sepi') h += '<div class="pl-lab good">Tidak padat pesaing (peluang terbaik)</div>' + plCards(d.sepi_pesaing, false, P.alamat, P.modal);
        if (P.filter === 'all' || P.filter === 'padat') h += '<div class="pl-lab bad">Sudah padat pesaing (waspada ikut-ikutan)</div>' + plCards(d.padat_pesaing, true, P.alamat, P.modal);
        if (d.info_dukungan) h += '<div class="pl-info">' + esc(d.info_dukungan) + '</div>';
        box.innerHTML = h;
        box.querySelectorAll('[data-pl-go]').forEach(function(b) {
            b.onclick = function() {
                S.modal = P.modal;
                S.usaha.tahap = 'Baru mulai';
                location.hash = 'hpp'
            }
        });
    }

    function plRun() {
        var P = S.pl;
        P.alamat = (P.alamat || '').trim();
        P.tried = true;
        if (!P.alamat || !(P.modal > 0)) {
            P.data = null;
            P.loading = false;
            plOut();
            return
        }
        var tok = P.tok = (P.tok || 0) + 1;
        P.loading = true;
        plOut();
        var done = function(d, src, err) {
            if (P.tok !== tok) return;
            P.data = d;
            P.src = src;
            P.err = err || '';
            P.loading = false;
            plOut()
        };
        var local = function(e) {
            setTimeout(function() {
                done(plBuiltin(P.alamat, P.modal, P.minat), 'bawaan', e && e.message ? e.message : '')
            }, 350)
        };
        plGemini(P.alamat, P.modal, P.minat).then(function(d) {
            done(d, 'gemini')
        }).catch(local);
    }

    function peluang() {
        if (!S.pl) S.pl = {
            alamat: '',
            modal: '',
            minat: '',
            filter: 'all',
            data: null,
            loading: false,
            api: false
        };
        var P = S.pl;
        $('v-peluang').innerHTML =
            '<div class="head"><h2>Peluang usaha di wilayahmu</h2><p>AI memetakan usaha yang masih sepi pesaing sekaligus memperingatkan kategori yang sudah padat pesaing di alamatmu.</p></div>' +
            '<div class="panel"><div class="form"><label>Alamat / desa / kecamatan / kota<input id="pl-a" maxlength="80" value="' + esc(P.alamat) + '" placeholder="Ketik lokasi usahamu"></label>' +
            '<label>Modal awal (Rp)' + rin('pl-m', P.modal) + '</label>' +
            '<label>Minat / keahlian<input id="pl-i" maxlength="40" placeholder="Bebas, jasa, kuliner" value="' + esc(P.minat) + '"></label>' +
            '<button type="button" id="pl-go">Analisa peluang</button></div>' +
            '</div>' +
            '<div class="panel"><div id="pl-out"></div></div>';
        var sync = function() {
            P.alamat = $('pl-a').value;
            P.modal = num($('pl-m'));
            P.minat = $('pl-i').value
        };
        ['pl-a', 'pl-m', 'pl-i'].forEach(function(id) {
            $(id).oninput = sync
        });
        $('pl-a').onkeydown = function(e) {
            if (e.key === 'Enter') {
                sync();
                plRun()
            }
        };
        $('pl-go').onclick = function() {
            sync();
            plRun()
        };
        plOut();
    }


    /* ==== [7] PRODUK & EDIT FOTO ==== */
    var pendFoto = '',
        pendNew = '';

    function fotoEditor(src, done) {
        var W = 640,
            H = 480,
            im = new Image();
        im.onerror = function() {
            alert('Gambar tidak bisa dibuka.')
        };
        im.onload = function() {
            var rot = 0,
                zoom = 1,
                ox = 0,
                oy = 0,
                br = 100;
            var ov = document.createElement('div');
            ov.className = 'fe';
            ov.innerHTML = '<div class="fe-box" role="dialog" aria-label="Edit foto"><h3>Edit foto</h3><canvas width="' + W + '" height="' + H + '"></canvas><p class="note" style="margin:6px 0 10px">Geser gambar untuk mengatur posisi.</p><label>Zoom<input type="range" id="fe-z" min="1" max="3" step="0.01" value="1"></label><label>Kecerahan<input type="range" id="fe-b" min="60" max="140" value="100"></label><div class="fe-act"><button type="button" class="ghost small" id="fe-r">Putar 90&deg;</button><button type="button" class="ghost small" id="fe-reset">Reset</button><span style="flex:1"></span><button type="button" class="ghost small" id="fe-c">Batal</button><button type="button" class="small" id="fe-ok">Terapkan</button></div></div>';
            document.body.appendChild(ov);
            var cv = ov.querySelector('canvas'),
                cx = cv.getContext('2d');

            function dims() {
                var sw = rot % 2 ? im.height : im.width,
                    sh = rot % 2 ? im.width : im.height;
                return {
                    sw: sw,
                    sh: sh,
                    s: Math.max(W / sw, H / sh) * zoom
                }
            }

            function draw() {
                var d = dims(),
                    mx = Math.max(0, (d.sw * d.s - W) / 2),
                    my = Math.max(0, (d.sh * d.s - H) / 2);
                ox = Math.max(-mx, Math.min(mx, ox));
                oy = Math.max(-my, Math.min(my, oy));
                cx.fillStyle = '#000';
                cx.fillRect(0, 0, W, H);
                cx.save();
                cx.translate(W / 2 + ox, H / 2 + oy);
                cx.rotate(rot * Math.PI / 2);
                cx.scale(d.s, d.s);
                cx.drawImage(im, -im.width / 2, -im.height / 2);
                cx.restore();
                if (br > 100) {
                    cx.fillStyle = 'rgba(255,255,255,' + ((br - 100) / 100 * .6) + ')';
                    cx.fillRect(0, 0, W, H)
                } else if (br < 100) {
                    cx.fillStyle = 'rgba(0,0,0,' + ((100 - br) / 100) + ')';
                    cx.fillRect(0, 0, W, H)
                }
            }

            function close() {
                document.removeEventListener('keydown', key);
                ov.remove()
            }

            function key(e) {
                if (e.key === 'Escape') close()
            }
            document.addEventListener('keydown', key);
            var dr = null;
            cv.onpointerdown = function(e) {
                dr = {
                    x: e.clientX,
                    y: e.clientY
                };
                cv.setPointerCapture(e.pointerId);
                cv.style.cursor = 'grabbing'
            };
            cv.onpointermove = function(e) {
                if (!dr) return;
                var k = W / cv.getBoundingClientRect().width;
                ox += (e.clientX - dr.x) * k;
                oy += (e.clientY - dr.y) * k;
                dr = {
                    x: e.clientX,
                    y: e.clientY
                };
                draw()
            };
            cv.onpointerup = cv.onpointercancel = function() {
                dr = null;
                cv.style.cursor = 'grab'
            };
            ov.querySelector('#fe-z').oninput = function() {
                zoom = +this.value;
                draw()
            };
            ov.querySelector('#fe-b').oninput = function() {
                br = +this.value;
                draw()
            };
            ov.querySelector('#fe-r').onclick = function() {
                rot = (rot + 1) % 4;
                ox = oy = 0;
                draw()
            };
            ov.querySelector('#fe-reset').onclick = function() {
                rot = 0;
                zoom = 1;
                ox = oy = 0;
                br = 100;
                ov.querySelector('#fe-z').value = 1;
                ov.querySelector('#fe-b').value = 100;
                draw()
            };
            ov.querySelector('#fe-c').onclick = close;
            ov.onclick = function(e) {
                if (e.target === ov) close()
            };
            ov.querySelector('#fe-ok').onclick = function() {
                var out = cv.toDataURL('image/jpeg', .85);
                close();
                done(out)
            };
            draw();
        };
        im.src = src;
    }

    function produk() {
        var ed = S.editIdx != null && S.produk[S.editIdx] ? S.editIdx : null;
        if (ed === null) S.editIdx = null;
        var ep = ed !== null ? S.produk[ed] : null;

        function formHTML(k, e, pend, judul) {
            var vv = function(v) {
                return e ? ' value="' + esc(v) + '"' : ''
            };
            return '<div class="panel">' + judul + '<form class="form" id="pf' + k + '"><label>Nama produk<input id="p-n' + k + '" required placeholder="Contoh: Kopi susu"' + vv(e && e.n) + '></label><label>Harga jual (Rp)' + rin('p-h' + k, e ? e.harga : '', ' required') + '</label><label>Modal per unit (Rp)' + rin('p-m' + k, e ? e.hpp : '', ' required') + '</label><label>Foto produk (opsional)<input id="p-f' + k + '" type="file" accept="image/*"></label><div id="p-prev' + k + '" class="fprev" ' + (pend ? '' : 'hidden') + '><img alt="Pratinjau foto" ' + (pend ? 'src="' + pend + '"' : '') + '><button type="button" class="ghost small" id="p-ed' + k + '">Edit foto</button><button type="button" class="ghost small" id="p-fx' + k + '">Hapus foto</button></div><button type="button" id="p-add' + k + '">' + (e ? 'Simpan perubahan' : 'Tambah produk') + '</button>' + (e ? '<button type="button" class="ghost" id="p-cancel">Batal</button>' : '') + '</form></div>';
        }
        $('v-produk').innerHTML =
            '<div class="head"><h2>Katalog produk</h2><p>Isi nama, harga jual, dan modal per unit. Laba (harga jual dikurangi modal) dan margin (laba dibagi harga jual) dihitung otomatis. Produk muncul di katalog onlinemu.</p></div>' +
            formHTML('', ep, pendFoto, ep ? '<p class="note" style="margin:0 0 10px">Mengedit: <b style="color:var(--ink)">' + esc(ep.n) + '</b></p>' : '') +
            '<div class="panel tablewrap"><table><thead><tr><th>Produk</th><th class="r">Harga</th><th class="r">Modal</th><th class="r">Laba per unit</th><th class="r">Margin</th><th class="r">Aksi</th></tr></thead><tbody>' +
            (S.produk.length ? S.produk.map(function(p, i) {
                var m = p.harga ? Math.round((p.harga - p.hpp) / p.harga * 100) : 0,
                    c = m >= 40 ? 'good' : m >= 20 ? 'warn' : 'bad';
                return '<tr' + (i === ed ? ' style="background:var(--accent-soft)"' : '') + '><td>' + (p.foto ? '<img class="thumb" src="' + p.foto + '" alt=""> ' : '') + esc(p.n) + '</td><td class="r">' + rp(p.harga) + '</td><td class="r">' + rp(p.hpp) + '</td><td class="r">' + rp(p.harga - p.hpp) + '</td><td class="r"><span class="chip ' + c + '">' + m + '%</span></td><td class="r" style="white-space:nowrap"><button class="ghost small" data-e="' + i + '">Edit</button> <button class="ghost small" data-d="' + i + '">Hapus</button></td></tr>'
            }).join('') : '<tr><td colspan="5" class="empty">Belum ada produk.</td></tr>') + '</tbody></table></div>';

        function bind(k, isEdit) {
            var get = function() {
                    return k ? pendNew : pendFoto
                },
                set = function(v) {
                    if (k) pendNew = v;
                    else pendFoto = v
                };
            var pv = function() {
                $('p-prev' + k).hidden = !get();
                $('p-prev' + k).querySelector('img').src = get() || ''
            };
            var go = function(e) {
                if (e) e.preventDefault();
                var f = $('pf' + k);
                if (f.reportValidity && !f.reportValidity()) return;
                var n = $('p-n' + k).value.trim();
                if (!n) {
                    $('p-n' + k).focus();
                    return
                }
                var d = {
                    n: n,
                    harga: num($('p-h' + k)),
                    hpp: num($('p-m' + k)),
                    foto: get()
                };
                if (isEdit) {
                    S.produk[ed] = d;
                    S.editIdx = null;
                    pendFoto = ''
                } else {
                    S.produk.push(d);
                    set('')
                }
                produk();
                toko()
            };
            $('pf' + k).onsubmit = go;
            $('p-add' + k).onclick = go;
            $('p-f' + k).onchange = function() {
                var f = this.files[0];
                if (!f) return;
                if (!/^image\//.test(f.type)) {
                    alert('Pilih file gambar.');
                    this.value = '';
                    return
                }
                var r = new FileReader();
                r.onload = function() {
                    var im = new Image();
                    im.onload = function() {
                        var M = 900,
                            q = Math.min(1, M / Math.max(im.width, im.height)),
                            c = document.createElement('canvas');
                        c.width = Math.round(im.width * q);
                        c.height = Math.round(im.height * q);
                        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
                        set(c.toDataURL('image/jpeg', .85));
                        pv()
                    };
                    im.onerror = function() {
                        alert('Gambar tidak bisa dibaca.')
                    };
                    im.src = r.result
                };
                r.readAsDataURL(f)
            };
            $('p-ed' + k).onclick = function() {
                if (get()) fotoEditor(get(), function(v) {
                    set(v);
                    pv()
                })
            };
            $('p-fx' + k).onclick = function() {
                set('');
                $('p-f' + k).value = '';
                pv()
            };
        }
        bind('', ed !== null);
        $('v-produk').querySelectorAll('[data-d]').forEach(function(b) {
            b.onclick = function() {
                S.produk.splice(+b.dataset.d, 1);
                S.editIdx = null;
                pendFoto = '';
                produk();
                toko()
            }
        });
        $('v-produk').querySelectorAll('[data-e]').forEach(function(b) {
            b.onclick = function() {
                var i = +b.dataset.e;
                S.editIdx = i;
                pendFoto = S.produk[i].foto || '';
                produk();
                $('pf').scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
                $('p-n').focus()
            }
        });
        if ($('p-cancel')) $('p-cancel').onclick = function() {
            S.editIdx = null;
            pendFoto = '';
            pendNew = '';
            produk()
        };
    }


    /* ==== [8] KEUANGAN & UNDUH LAPORAN ==== */
    function chart() {
        var days = [];
        for (var i = 6; i >= 0; i--) days.push(dayAgo(i));
        var data = days.map(function(d) {
            var a = 0,
                b = 0;
            S.trx.forEach(function(x) {
                if (x.d === d) {
                    x.t === 'in' ? a += x.v : b += x.v
                }
            });
            return {
                d: d,
                a: a,
                b: b
            }
        });
        var mx = Math.max.apply(null, data.map(function(x) {
            return Math.max(x.a, x.b)
        }).concat([1]));
        var step = Math.pow(10, Math.floor(Math.log10(mx))),
            top = Math.ceil(mx / step) * step;
        var W = 640,
            H = 220,
            L = 48,
            B = 28,
            T = 10,
            ph = H - B - T,
            bw = (W - L) / 7;
        var g = '';
        for (var k = 0; k <= 4; k++) {
            var y = T + ph - ph * k / 4;
            g += '<line x1="' + L + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="var(--line)"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + Math.round(top * k / 4 / 1000) + 'rb</text>'
        }
        var bars = data.map(function(x, i) {
            var cx = L + bw * i + bw / 2,
                ha = x.a / top * ph,
                hb = x.b / top * ph,
                lab = x.d.slice(8) + '/' + x.d.slice(5, 7);
            return '<rect x="' + (cx - 16) + '" y="' + (T + ph - ha) + '" width="15" height="' + ha + '" rx="2" fill="var(--accent)"><title>Masuk ' + rp(x.a) + '</title></rect><rect x="' + (cx + 1) + '" y="' + (T + ph - hb) + '" width="15" height="' + hb + '" rx="2" fill="var(--warn)"><title>Keluar ' + rp(x.b) + '</title></rect><text x="' + cx + '" y="' + (H - 8) + '" text-anchor="middle">' + lab + '</text>'
        }).join('');
        return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Pemasukan dan pengeluaran 7 hari terakhir">' + g + bars + '</svg>';
    }

    var editTrx = null;

    function unduhLaporan() {
        var T = totals(),
            bersih = function(t) {
                return String(t).replace(/[^\x20-\x7e]/g, '?')
            };
        var kanan = function(t, n) {
                t = String(t);
                while (t.length < n) t = ' ' + t;
                return t
            },
            kiri = function(t, n) {
                t = bersih(t).slice(0, n);
                while (t.length < n) t += ' ';
                return t
            };
        var baris = ['LAPORAN KEUANGAN', bersih(S.usaha.nama), 'Dicetak: ' + dayAgo(0), '',
            'Total masuk  : ' + rp(T.i), 'Total keluar : ' + rp(T.o), 'Laba bersih  : ' + rp(T.l), '',
            kiri('Tanggal', 12) + kiri('Jenis', 9) + kiri('Keterangan', 34) + kanan('Nominal', 16), new Array(72).join('-')
        ];
        S.trx.slice().sort(function(a, b) {
            return a.d < b.d ? -1 : 1
        }).forEach(function(x) {
            baris.push(kiri(x.d, 12) + kiri(x.t === 'in' ? 'Masuk' : 'Keluar', 9) + kiri(x.n, 33) + ' ' + kanan(rp(x.v), 16))
        });
        var hal = [];
        while (baris.length) hal.push(baris.splice(0, 55));
        var obj = ['<</Type/Catalog/Pages 2 0 R>>', '', '<</Type/Font/Subtype/Type1/BaseFont/Courier>>'],
            kids = [];
        hal.forEach(function(h) {
            var isi = 'BT /F1 11 Tf 13 TL 50 790 Td ' + h.map(function(l) {
                return '(' + l.replace(/[\\()]/g, '\\$&') + ') Tj T*'
            }).join(' ') + ' ET';
            var no = obj.length + 1;
            kids.push(no + ' 0 R');
            obj.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ' + (no + 1) + ' 0 R>>', '<</Length ' + isi.length + '>>\nstream\n' + isi + '\nendstream')
        });
        obj[1] = '<</Type/Pages/Kids[' + kids.join(' ') + ']/Count ' + kids.length + '>>';
        var pdf = '%PDF-1.4\n',
            pos = [];
        obj.forEach(function(o, i) {
            pos.push(pdf.length);
            pdf += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'
        });
        var xr = pdf.length;
        pdf += 'xref\n0 ' + (obj.length + 1) + '\n0000000000 65535 f \n' + pos.map(function(p) {
            return ('000000000' + p).slice(-10) + ' 00000 n \n'
        }).join('') + 'trailer\n<</Size ' + (obj.length + 1) + '/Root 1 0 R>>\nstartxref\n' + xr + '\n%%EOF';
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([pdf], {
            type: 'application/pdf'
        }));
        a.download = 'laporan-keuangan-' + dayAgo(0) + '.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    function keuangan() {
        if (S.trx.indexOf(editTrx) < 0) editTrx = null;
        var urut = S.trx.slice().sort(function(a, b) {
            return a.d < b.d ? 1 : -1
        });
        var T = totals();
        $('v-keuangan').innerHTML =
            '<div class="head"><h2>Catatan keuangan</h2><p>Catat uang masuk dan keluar setiap hari. Laba dihitung otomatis.</p></div>' +
            '<div class="stats"><div class="stat"><small>Total masuk</small><b>' + rp(T.i) + '</b></div><div class="stat"><small>Total keluar</small><b>' + rp(T.o) + '</b></div><div class="stat"><small>Laba bersih</small><b class="' + (T.l >= 0 ? 'pos' : 'neg') + '">' + rp(T.l) + '</b></div></div>' +
            '<div class="panel"><h3>7 hari terakhir</h3><div class="note" style="margin:4px 0 8px"><span style="color:var(--accent)">■</span> Masuk &nbsp; <span style="color:var(--warn)">■</span> Keluar</div>' + chart() + '</div>' +
            '<div class="panel"><form class="form" id="tf"><label>Jenis<select id="t-t"><option value="in">Pemasukan</option><option value="out">Pengeluaran</option></select></label><label>Keterangan<input id="t-n" required placeholder="Contoh: Belanja bahan"></label><label>Nominal (Rp)' + rin('t-v', '', ' required') + '</label><label>Tanggal<input id="t-d" type="date" value="' + dayAgo(0) + '"></label><button>Simpan</button></form></div>' +
            '<div class="panel tablewrap"><table><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="r">Nominal</th><th class="r">Aksi</th></tr></thead><tbody>' +
            urut.map(function(x, i) {
                return '<tr' + (x === editTrx ? ' style="background:var(--accent-soft)"' : '') + '><td>' + x.d + '</td><td>' + esc(x.n) + '</td><td class="r ' + (x.t === 'in' ? 'pos' : 'neg') + '">' + (x.t === 'in' ? '+' : '−') + rp(x.v) + '</td><td class="r" style="white-space:nowrap"><button type="button" class="ghost small" data-ubah="' + i + '">Edit</button> <button type="button" class="ghost small" data-hapus="' + i + '">Hapus</button></td></tr>'
            }).join('') + '</tbody></table></div>';
        var un = document.createElement('button');
        un.type = 'button';
        un.id = 'unduh';
        un.textContent = 'Unduh laporan (PDF)';
        un.style.alignSelf = 'flex-start';
        un.disabled = !S.trx.length;
        if (un.disabled) {
            un.style.opacity = '.5';
            un.title = 'Simpan minimal satu catatan dulu'
        }
        un.onclick = unduhLaporan;
        $('v-keuangan').appendChild(un);
        if (editTrx) {
            $('t-t').value = editTrx.t;
            $('t-n').value = editTrx.n;
            $('t-v').value = titik(editTrx.v);
            $('t-d').value = editTrx.d;
            var btn = $('tf').querySelector('button');
            btn.textContent = 'Simpan perubahan';
            var batal = document.createElement('button');
            batal.type = 'button';
            batal.textContent = 'Batal';
            batal.onclick = function() {
                editTrx = null;
                keuangan()
            };
            $('tf').appendChild(batal)
        }
        $('v-keuangan').querySelectorAll('[data-ubah]').forEach(function(b) {
            b.onclick = function() {
                editTrx = urut[b.dataset.ubah];
                keuangan();
                $('tf').scrollIntoView({
                    block: 'center'
                });
                $('t-n').focus({
                    preventScroll: true
                })
            }
        });
        $('v-keuangan').querySelectorAll('[data-hapus]').forEach(function(b) {
            b.onclick = function() {
                if (b.textContent !== 'Yakin?') {
                    b.textContent = 'Yakin?';
                    return
                }
                S.trx.splice(S.trx.indexOf(urut[b.dataset.hapus]), 1);
                keuangan();
                beranda()
            }
        });
        $('tf').onsubmit = function(e) {
            e.preventDefault();
            var d = {
                t: $('t-t').value,
                n: $('t-n').value.trim(),
                v: num($('t-v')),
                d: $('t-d').value || dayAgo(0)
            };
            if (editTrx) {
                Object.assign(editTrx, d);
                editTrx = null
            } else S.trx.push(d);
            keuangan();
            beranda()
        };
    }


    /* ==== [9] KALKULATOR HPP ==== */
    function hpp() {
        var total = S.bahan.reduce(function(a, b) {
                return a + b.v
            }, 0),
            per = S.porsi ? total / S.porsi : 0,
            rounded = Math.ceil(Math.round(per) * 100 / (100 - Math.min(99, S.margin)));
        $('v-hpp').innerHTML =
            '<div class="head"><h2>Kalkulator HPP dan harga jual</h2><p>Masukkan biaya bahan untuk satu kali produksi. Aplikasi menghitung modal per unit dan harga jual yang disarankan.</p></div>' +
            '<div class="grid"><div class="panel"><h3>Biaya produksi</h3><div class="tablewrap"><table><tbody>' +
            S.bahan.map(function(b, i) {
                return '<tr><td>' + esc(b.n) + '</td><td>' + (b.q ? String(b.q).replace('.', ',') + ' ' + esc(b.u) : '') + '</td><td class="r">' + rp(b.v) + '</td><td><button class="ghost small" data-b="' + i + '">Hapus</button></td></tr>'
            }).join('') + '</tbody></table></div>' +
            '<form class="form" id="bf" style="margin-top:12px"><label>Bahan atau biaya<input id="b-n" required placeholder="Contoh: Tepung"></label><label>Jumlah<input id="b-q" type="number" min="0" step="any" required placeholder="1"></label><label>Satuan<select id="b-u">' + ['kg', 'gram', 'liter', 'ml', 'saset', 'pcs', 'set', 'watt', 'kWh', 'jam'].map(function(x) {
                return '<option>' + x + '</option>'
            }).join('') + '</select></label><label>Biaya (Rp)' + rin('b-v', '', ' required') + '</label><button>Tambah</button></form></div>' +
            '<div class="panel"><h3>Hasil</h3><div class="form" style="margin:12px 0"><label>Jumlah unit dihasilkan<input id="b-p" type="number" min="1" value="' + S.porsi + '"></label><label>Target margin dari harga jual (%)<input id="b-m" type="number" min="0" max="99" value="' + S.margin + '"></label></div>' +
            '<div class="stat"><small>Total biaya</small><b>' + rp(total) + '</b></div><div class="stat" style="margin-top:10px"><small>HPP per unit</small><b>' + rp(per) + '</b></div>' +
            '<div class="stat" style="margin-top:10px;border-color:var(--accent)"><small>Harga jual disarankan</small><div class="big">' + rp(rounded) + '</div><div class="note">Laba ± ' + rp(rounded - per) + ' per unit, margin ' + (rounded ? Math.round((rounded - Math.round(per)) / rounded * 100) : 0) + '% dari harga jual</div></div>' +
            '<button id="addp" style="margin-top:12px">Simpan sebagai produk</button></div></div>';
        $('bf').onsubmit = function(e) {
            e.preventDefault();
            S.bahan.push({
                n: $('b-n').value.trim(),
                q: +$('b-q').value || 0,
                u: $('b-u').value,
                v: num($('b-v'))
            });
            hpp()
        };
        $('v-hpp').querySelectorAll('[data-b]').forEach(function(b) {
            b.onclick = function() {
                S.bahan.splice(+b.dataset.b, 1);
                hpp()
            }
        });
        $('b-p').onchange = function(e) {
            S.porsi = Math.max(1, +e.target.value || 1);
            hpp()
        };
        $('b-m').onchange = function(e) {
            S.margin = Math.min(99, Math.max(0, +e.target.value || 0));
            hpp()
        };
        $('addp').onclick = function() {
            S.produk.push({
                n: 'Produk baru',
                harga: rounded,
                hpp: Math.round(per)
            });
            location.hash = 'produk'
        };
    }


    /* ==== [10] KATALOG ONLINE & QR CODE ==== */
    function enc(o) {
        return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    }

    function dec(t) {
        t = t.replace(/-/g, '+').replace(/_/g, '/');
        while (t.length % 4) t += '=';
        return JSON.parse(decodeURIComponent(escape(atob(t))))
    }

    function tokoKode() {
        return enc({
            u: {
                n: S.usaha.nama,
                j: S.usaha.jenis,
                w: S.usaha.wilayah,
                a: S.usaha.alamat || '',
                wa: S.usaha.wa,
                l: S.usaha.logoMini || ''
            },
            p: S.produk.map(function(p) {
                return {
                    n: p.n,
                    h: p.harga
                }
            })
        })
    }

    function tokoLink() {
        return location.href.split('#')[0] + '#toko=' + tokoKode()
    }

    function pembeli(d, owner) {
        var v = $('v-pembeli');
        if (!d || !d.u) {
            v.innerHTML = '<div class="panel"><h3>Link katalog tidak valid</h3><p class="note">Minta penjual mengirim ulang link katalognya.</p></div>';
            return
        }
        var u = d.u,
            list = d.p || [],
            raw = String(u.wa || ''),
            wa = raw.replace(/\D/g, '');
        if (wa.charAt(0) === '0') wa = '62' + wa.slice(1);
        var waOk = wa.length >= 10 && wa.length <= 15 && !/[a-z]/i.test(raw);
        v.innerHTML = (owner ? '<div><button type="button" class="ghost small" id="pb-back">Kembali ke dashboard</button></div>' : '') +
            '<div class="shop"><div class="shop-hero">' + (u.l ? '<img class="logo" src="' + u.l + '" alt="Logo">' : '') + '<div class="hero-txt"><span class="chip" style="background:#ffffff22;color:#fff">' + esc(u.j || '') + '</span><h2 style="margin-top:10px">' + esc(u.n || '') + '</h2><p>' + esc(u.a || u.w || '') + '</p></div></div>' +
            '<div class="shop-body">' + (list.length ? list.map(function(p) {
                var h = +p.h || 0;
                return '<div class="item">' + (p.f ? '<img class="ph" src="' + p.f + '" alt="' + esc(p.n) + '">' : '<div class="ph">' + esc(String(p.n).charAt(0).toUpperCase()) + '</div>') + '<b>' + esc(p.n) + '</b><span class="big" style="font-size:1.2rem">' + rp(h) + '</span></div>'
            }).join('') : '<p class="empty">Belum ada produk.</p>') + '</div>' +
            '<div style="padding:0 18px 18px">' + (waOk ? '<a class="buy-wa" target="_blank" rel="noopener" href="https://wa.me/' + wa + '?text=' + encodeURIComponent('Halo, saya mau pesan dari ' + (u.n || 'katalog kamu')) + '">Pesan lewat WhatsApp</a>' : (raw ? '<div class="note">Pesan lewat WhatsApp: <b style="color:var(--ink)">' + esc(raw) + '</b></div>' : '')) + '</div></div>';
        if ($('pb-back')) $('pb-back').onclick = function() {
            location.hash = 'toko'
        };
    }

    function qrBuka() {
        var link = location.href.split('#')[0] + '#toko=' + enc({
            u: {
                n: S.usaha.nama,
                j: S.usaha.jenis,
                w: S.usaha.wilayah,
                a: S.usaha.alamat || '',
                wa: S.usaha.wa
            },
            p: S.produk.map(function(p) {
                return {
                    n: p.n,
                    h: p.harga
                }
            })
        });
        var q;
        try {
            q = qrcode(0, 'M');
            q.addData(link);
            q.make()
        } catch (e) {
            alert('Produk terlalu banyak untuk satu QR code. Pakai tombol Salin link.');
            return
        }
        var n = q.getModuleCount(),
            k = Math.max(3, Math.floor(720 / (n + 8))),
            c = document.createElement('canvas'),
            x = c.getContext('2d');
        c.width = c.height = (n + 8) * k;
        x.fillStyle = '#fff';
        x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#000';
        for (var r = 0; r < n; r++)
            for (var i = 0; i < n; i++)
                if (q.isDark(r, i)) x.fillRect((i + 4) * k, (r + 4) * k, k, k);
        var url = c.toDataURL('image/png'),
            ov = document.createElement('div'),
            lokal = !/^https?:/.test(location.protocol);
        ov.className = 'fe';
        ov.innerHTML = '<div class="fe-box" role="dialog" aria-label="QR code katalog" style="max-width:380px;text-align:center;margin:auto"><h3>QR code katalog</h3><img src="' + url + '" alt="QR code katalog" style="width:100%;height:auto;border-radius:12px"><p class="note">' + (lokal ? 'Ini masih pratinjau, jadi QR belum bisa dibuka dari HP lain. Buat ulang setelah web online.' : 'Pelanggan cukup memindai dengan kamera HP. Buat ulang kalau produk atau harga berubah.') + '</p><div class="fe-act" style="justify-content:center"><a class="buy-wa" download="qr-katalog.png" href="' + url + '">Unduh QR</a><button type="button" class="ghost">Tutup</button></div></div>';
        document.body.appendChild(ov);
        ov.querySelector('button').onclick = function() {
            ov.remove()
        };
        ov.onclick = function(e) {
            if (e.target === ov) ov.remove()
        };
    }

    function toko() {
        $('v-toko').innerHTML =
            '<div class="head"><h2>Katalog online</h2><p>Inilah tampilan katalog yang dilihat pelangganmu. Pesanan masuk lewat WhatsApp. Isinya mengikuti profil dan katalog produkmu.</p></div>' +
            '<div class="panel"><h3 style="font-size:1.15rem;margin-bottom:10px">Logo usaha</h3><div class="logo-slot"><div class="logo-box' + (S.usaha.logo ? ' has' : '') + '" id="lg-box">' + (S.usaha.logo ? '<img src="' + S.usaha.logo + '" alt="Logo usaha">' : 'Tempat<br>logo') + '</div><div><div class="logo-act"><label class="btnlike" for="lg-f">' + (S.usaha.logo ? 'Ganti logo' : 'Unggah logo') + '</label><input id="lg-f" type="file" accept="image/*">' + (S.usaha.logo ? '<button type="button" class="ghost small" id="lg-x">Hapus logo</button>' : '') + '</div><p class="note" style="margin:8px 0 0">Gambar persegi (PNG atau JPG) paling pas. Logo tampil di kepala katalogmu.</p></div></div></div>' +
            '<div class="panel share"><h3>Bagikan ke pelanggan</h3><p>Tempel link ini di story, status WhatsApp, atau grup. Pelanggan membukanya tanpa login dan langsung melihat produkmu.</p><div class="share-row"><input id="sh-l" readonly aria-label="Link katalog" value="' + esc(tokoLink()) + '"><button type="button" id="sh-c">Salin link</button></div><div class="share-acts"><button type="button" class="ghost" id="sh-v">Lihat sebagai pembeli</button><button type="button" class="ghost" id="sh-w">Bagikan ke WhatsApp</button><button type="button" class="ghost" id="sh-q">Bagikan QR code</button></div></div>' +
            '<div class="shop"><div class="shop-hero">' + (S.usaha.logo ? '<img class="logo" src="' + S.usaha.logo + '" alt="Logo ' + esc(S.usaha.nama) + '">' : '') + '<div class="hero-txt"><span class="chip" style="background:#ffffff22;color:#fff">' + esc(S.usaha.jenis) + '</span><h2 style="margin-top:10px">' + esc(S.usaha.nama) + '</h2><p>' + esc(S.usaha.alamat || S.usaha.wilayah) + '</p></div></div>' +
            '<div class="shop-body">' + (S.produk.length ? S.produk.map(function(p) {
                return '<div class="item">' + (p.foto ? '<img class="ph" src="' + p.foto + '" alt="' + esc(p.n) + '">' : '<div class="ph">' + esc(p.n.charAt(0).toUpperCase()) + '</div>') + '<b>' + esc(p.n) + '</b><span class="big" style="font-size:1.2rem">' + rp(p.harga) + '</span></div>'
            }).join('') : '<p class="empty">Tambahkan produk agar muncul di sini.</p>') + '</div>' +
            (S.usaha.wa ? '<div style="padding:0 18px 18px"><div class="note">Pesan lewat WhatsApp: <b style="color:var(--ink)">' + esc(S.usaha.wa) + '</b></div></div>' : '') + '</div>';
        $('sh-c').onclick = function() {
            var b = this,
                i = $('sh-l'),
                ok = function() {
                    b.textContent = 'Tersalin';
                    setTimeout(function() {
                        b.textContent = 'Salin link'
                    }, 1800)
                },
                fb = function() {
                    try {
                        if (document.execCommand('copy')) ok()
                    } catch (e) {}
                };
            i.focus();
            i.select();
            i.setSelectionRange(0, i.value.length);
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(i.value).then(ok, fb)
            } else fb()
        };
        $('sh-w').onclick = function() {
            var u = 'https://wa.me/?text=' + encodeURIComponent('Halo! Lihat produk ' + S.usaha.nama + ' di sini: ' + tokoLink());
            var w = window.open(u, '_blank');
            if (w) {
                try {
                    w.opener = null
                } catch (e) {}
            } else location.href = u
        };
        $('sh-q').onclick = qrBuka;
        $('sh-v').onclick = function() {
            location.hash = 'toko=' + tokoKode()
        };
        $('lg-f').onchange = function() {
            var f = this.files[0];
            if (!f) return;
            if (!/^image\//.test(f.type)) {
                alert('Pilih file gambar.');
                this.value = '';
                return
            }
            var r = new FileReader();
            r.onload = function() {
                var im = new Image();
                im.onload = function() {
                    var M = 256,
                        k = Math.min(1, M / Math.max(im.width, im.height)),
                        c = document.createElement('canvas');
                    c.width = Math.round(im.width * k);
                    c.height = Math.round(im.height * k);
                    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
                    S.usaha.logo = f.type === 'image/png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .85);
                    var k2 = Math.min(1, 88 / Math.max(im.width, im.height)),
                        m = document.createElement('canvas'),
                        x = m.getContext('2d');
                    m.width = Math.max(1, Math.round(im.width * k2));
                    m.height = Math.max(1, Math.round(im.height * k2));
                    x.fillStyle = '#fff';
                    x.fillRect(0, 0, m.width, m.height);
                    x.drawImage(im, 0, 0, m.width, m.height);
                    S.usaha.logoMini = m.toDataURL('image/jpeg', .7);
                    toko()
                };
                im.onerror = function() {
                    alert('Gambar tidak bisa dibaca.')
                };
                im.src = r.result
            };
            r.readAsDataURL(f)
        };
        if ($('lg-x')) $('lg-x').onclick = function() {
            S.usaha.logo = '';
            S.usaha.logoMini = '';
            toko()
        };
    }


    /* ==== [10b] PENYIMPANAN DI BROWSER (akun dan data usaha, localStorage) ==== */
    /* Tanpa database server: akun dan data usaha disimpan di browser perangkat ini.
       Kata sandi tidak disimpan polos, hanya hash-nya (SHA-256 dengan garam). */
    var KUNCI_AKUN = 'dodola-akun',
        KUNCI_SESI = 'dodola-sesi',
        KUNCI_DATA = 'dodola-data:',
        FIELD = ['usaha', 'cek', 'produk', 'trx', 'modal', 'bahan', 'porsi', 'margin', 'wil', 'pick'],
        terakhir = '';

    function bacaJSON(k, cadangan) {
        try {
            var v = localStorage.getItem(k);
            return v ? JSON.parse(v) : cadangan
        } catch (e) {
            return cadangan
        }
    }

    function tulisJSON(k, v) {
        try {
            localStorage.setItem(k, JSON.stringify(v));
            return true
        } catch (e) {
            return false
        }
    }

    function ambil() {
        var d = {};
        FIELD.forEach(function(f) {
            d[f] = S[f]
        });
        return d
    }

    function simpan() {
        if (!S.auth || S.demo || S.onb || !S.usaha || !S.usaha.user) return;
        var teks = JSON.stringify(ambil());
        if (teks === terakhir) return;
        try {
            localStorage.setItem(KUNCI_DATA + S.usaha.user.toLowerCase(), teks);
            terakhir = teks
        } catch (e) {}
    }

    function muat(user) {
        var d = bacaJSON(KUNCI_DATA + String(user).toLowerCase(), null);
        if (!d || !d.usaha) return false;
        FIELD.forEach(function(f) {
            if (d[f] !== undefined) S[f] = d[f]
        });
        return true
    }

    function resetS() {
        FIELD.forEach(function(f) {
            S[f] = JSON.parse(JSON.stringify(DASAR[f]))
        });
        S.pl = null;
        S.editIdx = null;
        S.onb = null;
        S.demo = false;
        terakhir = ''
    }

    function hash(teks, garam) {
        var gabung = garam + ':' + teks;
        if (window.crypto && crypto.subtle && window.TextEncoder) {
            return crypto.subtle.digest('SHA-256', new TextEncoder().encode(gabung)).then(function(b) {
                return Array.prototype.map.call(new Uint8Array(b), function(x) {
                    return ('0' + x.toString(16)).slice(-2)
                }).join('')
            })
        }
        var h1 = 0xdeadbeef,
            h2 = 0x41c6ce57;
        for (var i = 0; i < gabung.length; i++) {
            var c = gabung.charCodeAt(i);
            h1 = Math.imul(h1 ^ c, 2654435761);
            h2 = Math.imul(h2 ^ c, 1597334677)
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return Promise.resolve('f' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16))
    }

    setInterval(simpan, 1000);
    window.addEventListener('pagehide', simpan);
    window.addEventListener('beforeunload', simpan);
    document.addEventListener('visibilitychange', simpan);

    function mulaiOnboarding(user) {
        S.auth = true;
        S.demo = false;
        S.onb = {
            step: 1,
            user: user,
            pemilik: '',
            nama: '',
            jenis: 'Kuliner',
            wil: Object.keys(WILAYAH)[0],
            modal: 0,
            sumber: 'Tabungan pribadi',
            tahap: 'Baru mulai',
            wa: ''
        };
        if (location.hash === '#mulai') route();
        else location.hash = 'mulai'
    }

    function daftarAkun(user, email, pw, salah) {
        var akun = bacaJSON(KUNCI_AKUN, {}),
            u = user.toLowerCase(),
            em = email.toLowerCase();
        if (akun[u]) return salah('Username itu sudah dipakai di perangkat ini. Pilih username lain atau masuk.');
        for (var k in akun)
            if (akun[k].email === em) return salah('Email itu sudah terdaftar. Silakan masuk.');
        var garam = String(Date.now()) + Math.random().toString(36).slice(2);
        hash(pw, garam).then(function(h) {
            akun[u] = {
                user: user,
                email: em,
                garam: garam,
                sandi: h
            };
            if (!tulisJSON(KUNCI_AKUN, akun)) return salah('Browser menolak menyimpan akun. Matikan mode privat lalu coba lagi.');
            resetS();
            mulaiOnboarding(user)
        })
    }

    function masukAkun(id, pw, salah) {
        var akun = bacaJSON(KUNCI_AKUN, {}),
            q = id.toLowerCase(),
            a = akun[q];
        if (!a)
            for (var k in akun)
                if (akun[k].email === q) a = akun[k];
        if (!a) return salah('Akun tidak ditemukan di perangkat ini. Pilih tab Daftar dulu.');
        hash(pw, a.garam).then(function(h) {
            if (h !== a.sandi) return salah('Kata sandi salah.');
            resetS();
            tulisJSON(KUNCI_SESI, a.user);
            if (!muat(a.user)) {
                mulaiOnboarding(a.user);
                return
            }
            terakhir = JSON.stringify(ambil());
            enter()
        })
    }

    /* ==== [11] MASUK & DAFTAR ==== */
    function masuk() {
        var daftar = S.mode === 'daftar';
        $('v-masuk').innerHTML = '<div class="auth"><div><h2>' + (daftar ? 'Buat akun dodola' : 'Masuk ke dodola') + '</h2><p class="note" style="margin-top:6px">Satu tempat untuk memulai dan mengelola usaha kecilmu.</p></div>' +
            '<div class="panel"><div class="tabs"><button type="button" data-m="masuk" aria-pressed="' + (!daftar) + '">Masuk</button><button type="button" data-m="daftar" aria-pressed="' + daftar + '">Daftar</button></div>' +
            '<form id="af" style="margin-top:14px">' + (daftar ? '<label>Username<input id="a-n" type="text" required minlength="3" maxlength="30" autocomplete="username" autocapitalize="none" placeholder="Contoh: rina_kopi"></label>' : '') +
            '<label>' + (daftar ? 'Email' : 'Username atau email') + '<input id="a-e" type="' + (daftar ? 'email' : 'text') + '" required autocomplete="' + (daftar ? 'email' : 'off') + '" autocapitalize="none"></label><label>Kata sandi<input id="a-p" type="password" required minlength="6" autocomplete="' + (daftar ? 'new-password' : 'new-password') + '"></label>' +
            '<p id="a-err" class="note neg" role="alert" hidden></p><button>' + (daftar ? 'Daftar dan mulai' : 'Masuk') + '</button></form></div>' +
            '<button type="button" class="ghost" id="demo">Coba tanpa akun (data contoh)</button>' +
            '<p class="note">Masuk membuka usaha yang sudah kamu daftarkan. Daftar memulai dari awal: username (sekaligus nama pemilik), lalu nama usaha dan tahap usaha. Akun dan data usahamu disimpan di browser perangkat ini saja, kata sandinya dalam bentuk acak (hash), dan tidak dikirim ke server. Data tidak berpindah otomatis ke perangkat lain.</p></div>';
        $('v-masuk').querySelectorAll('[data-m]').forEach(function(b) {
            b.onclick = function() {
                S.mode = b.dataset.m;
                masuk()
            }
        });
        var salah = function(t) {
            var p = $('a-err');
            p.textContent = t;
            p.hidden = false
        };
        $('af').onsubmit = function(e) {
            e.preventDefault();
            var id = $('a-e').value.trim(),
                pw = $('a-p').value;
            if (!daftar) {
                masukAkun(id, pw, salah);
                return
            }
            daftarAkun($('a-n').value.trim(), id, pw, salah)
        };
        $('demo').onclick = function() {
            resetS();
            S.demo = true;
            enter()
        };
    }

    function mulai() {
        var o = S.onb,
            st = o.step,
            op = function(a, s) {
                return a.map(function(x) {
                    return '<option' + (x === s ? ' selected' : '') + '>' + esc(x) + '</option>'
                }).join('')
            };
        var judul = ['Kenalkan usahamu', 'Tahap usahamu'][st - 1],
            body = '';
        if (st === 1) body = '<label>Nama usaha<input id="o-n" required value="' + esc(o.nama) + '"></label>' + jenisHTML('o-j', o.jenis);
        if (st === 2) body = '<label>Tahap usaha<select id="o-t">' + op(Object.keys(CEK), o.tahap) + '</select></label><label>WhatsApp usaha (boleh dikosongkan)<input id="o-wa" type="tel" pattern="\\+?[0-9][0-9 \\-]{8,17}" title="Isi nomor aktif, contoh 081234567890" value="' + esc(o.wa) + '" placeholder="Contoh: 081234567890"></label>';
        $('v-mulai').innerHTML = '<div class="auth"><div><span class="chip">Langkah ' + st + ' dari 2</span><h2 style="margin-top:8px">' + judul + '</h2></div><div class="progress"><i style="width:' + Math.round(st / 2 * 100) + '%"></i></div><div class="panel"><form id="of">' + body + '<div style="display:flex;gap:8px">' + (st > 1 ? '<button type="button" class="ghost" id="ob">Kembali</button>' : '') + '<button style="flex:1">' + (st < 2 ? 'Lanjut' : 'Selesai') + '</button></div></form></div></div>';
        if ($('o-w')) $('o-w').onchange = function() {
            $('o-lw').hidden = $('o-w').value !== '__lain';
            if (!$('o-lw').hidden) $('o-lain').focus()
        };
        if ($('o-j')) $('o-j').onchange = function() {
            jenisBuka('o-j')
        };
        if ($('ob')) $('ob').onclick = function() {
            o.step--;
            mulai()
        };
        $('of').onsubmit = function(e) {
            e.preventDefault();
            if (st === 1) {
                o.nama = $('o-n').value.trim();
                if (!o.nama) return;
                o.jenis = jenisNilai('o-j')
            }
            if (st === 2) {
                o.tahap = $('o-t').value;
                o.wa = $('o-wa').value.trim()
            }
            if (st < 2) {
                o.step++;
                mulai();
                return
            }
            S.usaha = {
                user: o.user,
                pemilik: o.user.charAt(0).toUpperCase() + o.user.slice(1),
                nama: o.nama,
                jenis: o.jenis,
                tahap: o.tahap,
                wilayah: '',
                alamat: '',
                wa: o.wa
            };
            S.wil = Object.keys(WILAYAH)[0];
            S.pick = null;
            S.modal = o.modal;
            S.produk = [];
            S.cek = {};
            S.bahan = [];
            S.porsi = 1;
            S.margin = 40;
            S.trx = [];
            S.onb = null;
            S.demo = false;
            terakhir = '';
            tulisJSON(KUNCI_SESI, S.usaha.user);
            simpan();
            if (location.hash === '#beranda') route();
            else location.hash = 'beranda';
        };
    }

    function enter() {
        S.auth = true;
        S.onb = null;
        if (location.hash === '#beranda') route();
        else location.hash = 'beranda'
    }
    $('out').onclick = function() {
        simpan();
        try {
            localStorage.removeItem(KUNCI_SESI)
        } catch (e) {}
        resetS();
        S.auth = false;
        S.onb = null;
        S.mode = 'masuk';
        if (location.hash === '#masuk') route();
        else location.hash = 'masuk'
    };

    /* ==== [12] HALAMAN AWAL ==== */
    var CUP = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="48" cy="82" rx="38" ry="7" fill="#fff"/><path d="M20 42h56v10c0 18-12 28-28 28S20 70 20 52z" fill="#0d9da4"/><path d="M75 48c18-2 16 22-4 20" fill="none" stroke="#0d9da4" stroke-width="6"/><ellipse cx="48" cy="42" rx="28" ry="8" fill="#b9773f"/><path d="M38 28c-6-8 6-10 0-18M54 28c-6-8 6-10 0-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
    var ES = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M60 40L70 6" stroke="#05292c" stroke-width="4"/><path d="M28 26h44l-6 64H34z" fill="#fff" opacity=".8"/><path d="M31 44h38l-4 43H35z" fill="#c98a3d"/><path d="M38 50h12v12H38zM52 62h11v11H52z" fill="#fce688" opacity=".8"/></svg>';
    var ROTI = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="76" rx="42" ry="10" fill="#fff"/><path d="M20 40c0-24 60-24 60 0 0 6-4 8-6 9v24H26V49c-2-1-6-3-6-9z" fill="#c98a3d"/><path d="M28 42c0-15 44-15 44 0v25H28z" fill="#f6d58b"/><path d="M34 46c8 8 14-4 22 4s8 0 10-2" stroke="#6b3a1f" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';

    function daftarkan(m, uname) {
        S.mode = m;
        if (location.hash === '#masuk') route();
        else location.hash = 'masuk';
        if (uname) setTimeout(function() {
            if ($('a-n')) $('a-n').value = uname
        }, 50)
    }

    function home() {
        var SHOTS = ['img/fitur-peluang.webp', 'img/fitur-hpp.webp', 'img/fitur-keuangan.webp'];
        var card = function(t, img, d) {
            return '<article class="card shot"><h3>' + t + '</h3><img src="' + img + '" alt="Tampilan ' + t + '" loading="lazy"><p>' + d + '</p></article>'
        };
        $('v-home').innerHTML =
            '<div class="hero"><div><h1>Usaha kecil, dikelola dengan cara baru</h1><p>Cari peluang di wilayahmu, hitung harga jual, catat keuangan, dan bagikan katalog onlinemu dari satu tempat.</p><div class="acts"><button id="h-d">Mulai usaha</button></div></div>' +
            '<img class="hero-img" src="' + HERO + '" alt="Tampilan dodola di tiga ponsel"></div>' +
            '<div class="center" id="fitur"><h2>Fitur utama</h2></div><div class="cards">' + card('Peluang wilayah', SHOTS[0], 'Ketik alamat usahamu, lalu AI memetakan jenis usaha yang masih sepi pesaing dan yang sudah padat. Setiap hasil dilengkapi persentase peluang, estimasi modal, dan tautan cek di Google Maps.') + card('Kalkulator HPP', SHOTS[1], 'Masukkan biaya bahan untuk satu kali produksi. Aplikasi menghitung modal per unit, lalu menyarankan harga jual sesuai target margin supaya usahamu tidak rugi.') + card('Catatan keuangan', SHOTS[2], 'Catat uang masuk dan keluar setiap hari. Laba bersih dan grafik tujuh hari terakhir dihitung otomatis, jadi kamu langsung tahu usahamu untung atau belum.') + '</div>' +
            '<div class="center"><h2>Dibuat untuk pelaku UMKM pemula</h2><p>Mulai dari username dan nama usaha. Panduan langkah demi langkah menyesuaikan tahap usahamu.</p><button id="h-d2">Daftar sekarang</button></div>' +
            '<footer id="kontak"><div class="ft-brand"><div class="brand"><img src="' + LOGO + '" alt="" width="48" height="48" style="border-radius:14px">dodola</div><p>Dodola membantu pelaku UMKM pemula mencari peluang wilayah dengan AI, menghitung harga jual, mencatat keuangan, serta membuat katalog online untuk memperkenalkan produk. Pesanan tetap lewat WhatsApp.</p></div>' +
            '<div class="ft-col"><b>Fitur</b><span>Peluang wilayah (AI)</span><span>Kalkulator HPP</span><span>Catatan keuangan</span><span>Katalog online</span></div>' +
            '<div class="ft-copy">&copy; 2026 dodola. Prototipe untuk lomba. Angka wilayah pada analisis bawaan adalah estimasi.</div></footer>';
        $('h-d').onclick = $('h-d2').onclick = function() {
            daftarkan('daftar')
        };
    }
    $('cta').onclick = function() {
        daftarkan('masuk')
    };
    /* Geser halaman pelan-pelan (easing), tidak melompat. */
    var geserId = 0;

    function geserKe(tujuan) {
        var awal = window.pageYOffset,
            maks = document.documentElement.scrollHeight - window.innerHeight;
        tujuan = Math.max(0, Math.min(tujuan, maks));
        var jarak = tujuan - awal;
        if (Math.abs(jarak) < 2) return;
        var dur = Math.min(1400, Math.max(700, Math.abs(jarak) * 0.8)),
            t0 = null,
            id = ++geserId;

        function ease(t) {
            return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
        }

        function langkah(now) {
            if (id !== geserId) return;
            if (t0 === null) t0 = now;
            var t = Math.min(1, (now - t0) / dur);
            window.scrollTo(0, awal + jarak * ease(t));
            if (t < 1) requestAnimationFrame(langkah)
        }
        requestAnimationFrame(langkah)
    }
    ['wheel', 'touchstart', 'keydown'].forEach(function(e) {
        window.addEventListener(e, function() {
            geserId++
        }, {
            passive: true
        })
    });
    var tahan = false;

    function setPub(id) {
        document.querySelectorAll('#pub [data-go]').forEach(function(b) {
            b.classList.toggle('on', b.dataset.go === id)
        })
    }
    document.querySelectorAll('[data-go]').forEach(function(b) {
        b.onclick = function() {
            if (location.hash !== '#home') {
                tahan = true;
                location.hash = 'home';
                route()
            }
            if (b.dataset.go === 'v-home') geserKe(0);
            else if (b.dataset.go === 'fitur') {
                /* judul "Fitur utama" berhenti tepat di bawah bar atas */
                var jd = $('fitur').querySelector('h2') || $('fitur');
                var hd = document.querySelector('header');
                var tinggi = hd ? hd.getBoundingClientRect().bottom : 0;
                geserKe(jd.getBoundingClientRect().top + window.pageYOffset - tinggi - 16)
            } else $(b.dataset.go).scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            setPub(b.dataset.go)
        }
    });
    var LOGO = 'img/logo.svg';
    var root = document.documentElement;

    function setTema(t) {
        root.setAttribute('data-theme', t);
        $('tema').innerHTML = t === 'dark' ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5 8.6 8.6 0 1 0 20.5 14.6z"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>';
        $('tema').classList.toggle('dk', t === 'dark');
        $('tema').setAttribute('aria-label', 'Ganti ke tema ' + (t === 'dark' ? 'terang' : 'gelap'))
    }
    var awal = null;
    try {
        awal = localStorage.getItem('ru-tema')
    } catch (e) {}
    setTema(awal || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    $('tema').onclick = function() {
        var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTema(t);
        try {
            localStorage.setItem('ru-tema', t)
        } catch (e) {}
    };
    var HERO = 'img/hero.webp';

    /* ==== [13] PINDAH HALAMAN ==== */
    var R = {
        home: home,
        beranda: beranda,
        peluang: peluang,
        produk: produk,
        keuangan: keuangan,
        hpp: hpp,
        toko: toko,
        masuk: masuk,
        mulai: mulai
    };

    function route() {
        var h = (location.hash || '#home').slice(1);
        if (h.indexOf('toko=') === 0) {
            var d = null;
            if (S.auth) {
                d = {
                    u: {
                        n: S.usaha.nama,
                        j: S.usaha.jenis,
                        w: S.usaha.wilayah,
                        a: S.usaha.alamat || '',
                        wa: S.usaha.wa,
                        l: S.usaha.logo
                    },
                    p: S.produk.map(function(p) {
                        return {
                            n: p.n,
                            h: p.harga,
                            f: p.foto
                        }
                    })
                }
            } else {
                try {
                    d = dec(h.slice(5))
                } catch (e) {
                    d = null
                }
            }
            $('nav').hidden = $('out').hidden = $('pub').hidden = $('cta').hidden = true;
            pembeli(d, S.auth);
            document.querySelectorAll('.view').forEach(function(v) {
                v.classList.toggle('on', v.id === 'v-pembeli')
            });
            window.scrollTo(0, 0);
            return
        }
        if (!R[h]) h = 'home';
        if (!S.auth) h = h === 'masuk' ? 'masuk' : 'home';
        else if (S.onb) h = 'mulai';
        else if (h === 'home' || h === 'masuk' || h === 'mulai') h = 'beranda';
        $('nav').hidden = !S.auth || !!S.onb;
        $('out').hidden = !S.auth;
        $('pub').hidden = $('cta').hidden = S.auth;
        R[h]();
        document.querySelectorAll('.view').forEach(function(v) {
            v.classList.toggle('on', v.id === 'v-' + h)
        });
        document.querySelectorAll('nav a').forEach(function(a) {
            if (a.dataset.t === h) a.setAttribute('aria-current', 'page');
            else a.removeAttribute('aria-current')
        });
        window.scrollTo(0, 0);
        if (h === 'home') setPub('v-home');
    }
    window.addEventListener('hashchange', function() {
        if (tahan) {
            tahan = false;
            return
        }
        route()
    });
    var sesi0 = bacaJSON(KUNCI_SESI, null);
    if (sesi0 && muat(sesi0)) {
        S.auth = true;
        S.demo = false;
        terakhir = JSON.stringify(ambil())
    }
    route();
})();
