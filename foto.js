// Kamera dan galeri, disalin dari ../foto/app.js (halaman foto yang sudah jalan) lalu ditambah pembacaan pola.
// Tidak ada kode pengiriman: foto hanya ada di HP pemakainya, dibuang setelah sehari.
const Foto = (() => {
const { JARI, BAIK, OTOMATIS } = Inti;
const $ = id => document.getElementById(id);
const tidur = ms => new Promise(r => setTimeout(r, ms));
const S = { layar: 'awal', ke: 0, foto: {}, kilat: true, zoom: 3, calon: null };
const url = {};
let tp, pindah = () => { };
const pesan = t => { $('pesan').textContent = t; $('pesan').hidden = false; clearTimeout(tp); tp = setTimeout(() => $('pesan').hidden = true, 4500); };
const jari = () => JARI[S.ke];
const berikut = (dari = S.ke) => { for (let i = 0; i < 10; i++) { const k = (dari + i) % 10; if (!S.foto[JARI[k].id]) return k; } return -1; };

// ---- simpanan sementara di HP ini, dibuang setelah sehari ----
const gudang = (mode, f) => new Promise((ok, no) => {
  const b = indexedDB.open('kenalaku2-foto', 1); b.onerror = () => no(b.error);
  b.onupgradeneeded = () => b.result.createObjectStore('foto', { keyPath: 'id' });
  b.onsuccess = () => { const t = b.result.transaction('foto', mode), r = f(t.objectStore('foto')); t.oncomplete = () => { b.result.close(); ok(r?.result); }; t.onerror = t.onabort = () => { b.result.close(); no(t.error); }; };
});
const taruh = f => gudang('readwrite', g => g.put(f)).catch(() => { });
const kosongkan = () => gudang('readwrite', g => g.clear());
const buangLama = async () => { try { const s = await gudang('readonly', g => g.getAll()); if (s.some(f => Date.now() - f.waktu > 864e5)) { await kosongkan(); return []; } return s; } catch { return []; } };

function ke(layar) { if (layar !== 'kamera') tutupKamera(); S.layar = layar; if (layar === 'daftar') lukisDaftar(); pindah(layar); }
function lukisDaftar() {
  const n = Object.keys(S.foto).length, kurang = JARI.filter(j => S.foto[j.id]?.skor < BAIK);
  $('judulDaftar').textContent = n === 10 ? 'Sepuluh jari lengkap' : n ? `${n} dari 10 jari sudah difoto` : 'Mulai dari jempol kanan';
  $('ketDaftar').textContent = kurang.length ? `Foto ulang yang bergaris merah: ${kurang.map(j => j.nama.toLowerCase()).join(', ')}.` : n === 10 ? 'Semua fotonya jelas.' : 'Ketuk jari mana saja. Boleh lanjut kuis walau belum lengkap.';
  $('tangan').replaceChildren(...['kanan', 'kiri'].map(t => {
    const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div'); h.textContent = 'Tangan ' + t; d.className = 'jari';
    d.append(...JARI.filter(j => j.tangan === t).map(j => {
      const f = S.foto[j.id], b = document.createElement('button'), i = document.createElement('i');
      b.className = f ? f.skor < BAIK ? 'kurang' : 'ada' : ''; b.setAttribute('aria-label', j.nama + (f ? f.skor < BAIK ? ', kurang jelas, foto ulang' : ', sudah jelas' : ', belum difoto'));
      if (f) i.style.backgroundImage = `url(${url[j.id] ||= URL.createObjectURL(f.blob)})`;
      b.append(i, j.pendek[0].toUpperCase() + j.pendek.slice(1)); b.onclick = () => { S.ke = JARI.indexOf(j); potret(); }; return b;
    })); s.append(h, d); return s;
  }));
  $('teruskan').hidden = n === 10; $('keKuis').className = n === 10 ? 'b' : 'b2'; $('keKuis').textContent = n ? 'Lanjut ke kuis' : 'Lewati, langsung kuis';
}

// ---- kamera ----
let arus = null, trek = null, bisa = {}, digital = 1, putaran = 0, tahan = 0, lama = null, sibuk = false;
const kecil = Object.assign(document.createElement('canvas'), { width: 360, height: 480 }), kx = kecil.getContext('2d', { willReadFrequently: true });
const adaKilat = c => c.torch === true || Array.isArray(c.torch) && c.torch.includes(true);
function tutupKamera() { putaran++; arus?.getTracks().forEach(t => t.stop()); arus = trek = null; $('video').srcObject = null; }
async function nyalakan(video) {
  arus?.getTracks().forEach(t => t.stop());
  arus = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 3840 }, height: { ideal: 2160 }, ...video } });
  trek = arus.getVideoTracks()[0]; const v = $('video'); v.srcObject = arus; await v.play().catch(() => { });
  for (let i = 0; i < 12; i++) { bisa = trek.getCapabilities?.() || {}; if (bisa.torch !== undefined || bisa.zoom) break; await tidur(100); } // sebagian HP baru melaporkan kemampuan setelah gambar berjalan
}
async function atur(titik) {
  if (!trek) return;
  const z = Inti.aturZoom(S.zoom, bisa.zoom), s = {}; digital = z.digital;
  if (adaKilat(bisa)) s.torch = S.kilat;
  if (z.nilai !== null) s.zoom = z.nilai;
  if (titik && bisa.focusMode?.includes('single-shot')) { s.focusMode = 'single-shot'; s.pointsOfInterest = [titik]; }
  else if (bisa.focusMode?.includes('continuous')) s.focusMode = 'continuous';
  const pasang = x => trek.applyConstraints({ advanced: [x] });
  try { if (Object.keys(s).length) await pasang(s); }
  catch { // kalau satu pengaturan ditolak, sisanya tetap dipasang
    const { pointsOfInterest, ...aman } = s;
    try { await pasang(aman); } catch { if (s.zoom) { try { await pasang(s.torch === undefined ? { zoom: s.zoom } : { zoom: s.zoom, torch: s.torch }); } catch { digital = S.zoom; if (s.torch !== undefined) await pasang({ torch: s.torch }).catch(() => { }); } } }
  }
  $('video').style.transform = digital > 1 ? `scale(${digital})` : '';
  const nyata = trek?.getSettings?.() || {}, k = adaKilat(bisa);
  $('kilat').hidden = !k; $('kilat').setAttribute('aria-pressed', S.kilat); $('kilat').textContent = S.kilat ? 'Kilat nyala' : 'Kilat mati'; $('zoom').textContent = `Zoom ${S.zoom}x`;
  $('alat').textContent = !k ? 'Kilat tidak bisa dinyalakan dari browser ini. Sorot jari dengan senter lain, atau pakai kamera HP biasa.' : S.kilat && nyata.torch === false ? 'Kilat belum menyala. Ketuk tombol Kilat dua kali.' : 'Garis tidak kunjung tajam? Ketuk ujung jari di layar.';
}
async function potret() {
  const j = jari(); $('namaJari').textContent = $('namaJari2').textContent = j.nama;
  if (!navigator.mediaDevices?.getUserMedia) return tanpa('Browser ini tidak bisa membuka kamera di dalam halaman.');
  ke('kamera'); $('arahan').textContent = 'Membuka kamera…'; $('alat').textContent = ''; cincin(0);
  const p = ++putaran;
  try {
    await nyalakan({ facingMode: { ideal: 'environment' } });
    if (p !== putaran) return;
    if (!adaKilat(bisa)) { // cari kamera belakang yang punya kilat, biasanya kamera utama
      const pertama = trek.getSettings?.().deviceId, lain = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput' && d.deviceId && d.deviceId !== pertama && /back|rear|belakang/i.test(d.label)).sort((a, b) => a.label.localeCompare(b.label, 'en', { numeric: true })).slice(0, 3);
      for (const d of lain) { try { await nyalakan({ deviceId: { exact: d.deviceId } }); } catch { continue; } if (p !== putaran) return; if (adaKilat(bisa)) break; }
      if (lain.length && !adaKilat(bisa)) await nyalakan(pertama ? { deviceId: { exact: pertama } } : { facingMode: { ideal: 'environment' } });
      if (p !== putaran) return;
    }
    await atur(); trek.onended = () => { if (S.layar === 'kamera') tanpa('Kamera terputus.'); };
    tahan = 0; lama = null; sibuk = false; pantau(p);
  } catch (e) {
    if (p !== putaran) return;
    tanpa(e?.name === 'NotAllowedError' ? 'Izin kamera belum diberikan.' : e?.name === 'NotReadableError' ? 'Kamera sedang dipakai aplikasi lain.' : 'Kamera di halaman ini tidak bisa dibuka.');
  }
}
function tanpa(sebab) { $('sebab').textContent = sebab; ke('tanpaKamera'); }
const cincin = n => $('cincin').style.strokeDasharray = `${n} 100`;
function ambilKecil() {
  const v = $('video'); if (!v.videoWidth) return null;
  const c = Inti.potong(v.videoWidth, v.videoHeight, digital); kx.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, 360, 480);
  const d = kx.getImageData(0, 0, 360, 480).data; return { d, m: Inti.nilai(d, 360, 480) };
}
function gerakan(d) { const n = []; for (let y = 120; y < 360; y += 12) for (let x = 90; x < 270; x += 12) n.push(d[(y * 360 + x) * 4 + 1]); const g = lama ? n.reduce((a, x, i) => a + Math.abs(x - lama[i]), 0) / n.length : 99; lama = n; return g; }
async function pantau(p) {
  while (p === putaran) {
    if (!sibuk) {
      const a = ambilKecil();
      if (a) {
        const g = gerakan(a.d), ada = a.m.kulit > .35; let kata;
        if (a.m.status === 'gelap') kata = S.kilat && !$('kilat').hidden ? 'Terlalu gelap. Dekatkan jari.' : 'Terlalu gelap. Nyalakan kilat.';
        else if (!ada) kata = 'Isi oval dengan ujung jari';
        else if (a.m.status === 'silau') kata = 'Terlalu silau. Jauhkan sedikit.';
        else if (a.m.status === 'jauh') kata = 'Dekatkan sampai jari memenuhi oval';
        else if (a.m.garis < 35) kata = 'Belum tajam. Maju mundurkan HP pelan-pelan.';
        else if (a.m.garis < OTOMATIS) kata = 'Hampir tajam. Tahan diam.';
        else kata = g > 14 ? 'Sudah tajam. Tahan diam.' : 'Tajam! Jangan bergerak.';
        const siap = a.m.garis >= OTOMATIS && a.m.status === 'baik' && g <= 14; tahan = siap ? tahan + 1 : 0;
        if ($('arahan').textContent !== kata) $('arahan').textContent = kata;
        cincin(ada ? Math.min(100, a.m.garis / OTOMATIS * 100) : 0);
        if (tahan >= 3) jepret(p);
      }
    }
    await tidur(180);
  }
}
async function jepret(p = putaran) { // beberapa bingkai berturut-turut, lalu simpan yang paling tajam
  if (sibuk || !$('video').videoWidth) return; sibuk = true; $('arahan').textContent = 'Memotret…';
  let baik = null;
  for (let i = 0; i < 5 && p === putaran; i++) {
    const v = $('video'), c = Inti.potong(v.videoWidth, v.videoHeight, digital), w = Math.round(Math.min(1500, Math.max(900, c.w))), k = Object.assign(document.createElement('canvas'), { width: w, height: Math.round(w * 4 / 3) }), x = k.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, k.width, k.height);
    kx.drawImage(k, 0, 0, 360, 480); const m = Inti.nilai(kx.getImageData(0, 0, 360, 480).data, 360, 480);
    if (!baik || m.garis > baik.m.garis) { if (baik) baik.k.width = 0; baik = { k, m }; } else k.width = 0;
    await tidur(90);
  }
  if (p !== putaran || !baik) { sibuk = false; return; }
  navigator.vibrate?.(60); await periksa(baik.k, baik.m, 'kamera'); sibuk = false;
}

// ---- hasil ----
const POLA = { busur: 'Busur', sangkutan: 'Sangkutan', lingkaran: 'Lingkaran' };
const namaPola = p => !p?.jenis ? 'Belum terbaca' : POLA[p.jenis];
const ketPola = p => !p.arah ? '' : `Membuka ke arah ${p.arah}.`;
async function periksa(kanvas, m, cara) {
  const blob = await new Promise(r => kanvas.toBlob(r, 'image/jpeg', .94)); if (!blob) return pesan('Foto gagal dibuat. Coba lagi.');
  kx.drawImage(kanvas, 0, 0, 360, 480);
  const jelas = m.status === 'baik', b = Pola.baca(kx.getImageData(0, 0, 360, 480).data), arah = Pola.arah(b.jenis, jari().tangan);
  const tebak = { jenis: arah ? 'sangkutan' : b.jenis, arah, oleh: 'hp' }, yakin = jelas && b.yakin;
  S.calon = { id: jari().id, blob, skor: jelas ? m.garis : Math.min(m.garis, BAIK - 1), waktu: Date.now(), cara, pola: yakin ? tebak : null };
  if ($('cuplik').src) URL.revokeObjectURL($('cuplik').src); $('cuplik').src = URL.createObjectURL(blob);
  $('lihatJari').textContent = jari().nama;
  const lagi = JARI.findIndex((j, i) => i !== S.ke && !S.foto[j.id]), lanjut = lagi < 0 ? 'Selesai' : `Lanjut ${JARI[berikut(S.ke + 1)].nama.toLowerCase()}`;
  const tampil = pilih => {
    const p = S.calon.pola; $('pilihPola').hidden = !pilih; $('bukanIni').hidden = pilih;
    $('judulLihat').textContent = !jelas ? 'Garisnya belum jelas' : pilih ? 'Yang mana paling mirip?' : namaPola(p);
    $('ketLihat').textContent = !jelas ? (m.status === 'gelap' ? 'Fotonya terlalu gelap. ' : m.status === 'silau' ? 'Fotonya terlalu silau. ' : m.status === 'jauh' ? 'Jarinya belum memenuhi oval. ' : '') + 'Foto ulang, atau cocokkan sendiri di bawah.' : pilih ? 'HP belum yakin membaca pola ini. Bantu cocokkan, ya.' : p.jenis === 'sangkutan' ? ketPola(p) : p.jenis === 'busur' ? 'Garisnya naik lalu turun seperti bukit.' : 'Garisnya berputar di tengah.';
    $('utama').hidden = pilih; $('utama').textContent = lanjut;
  };
  $('bukanIni').onclick = () => { tampil(true); $('ketLihat').textContent = 'Pilih gambar yang paling mirip.'; };
  $('pilihPola').onclick = e => { const k = e.target.closest('button'); if (!k) return; const j = k.dataset.p || null; S.calon.pola = { jenis: j, arah: j === 'sangkutan' ? arah : null, oleh: 'pengguna' }; pakai(); };
  $('utama').onclick = pakai; $('kedua').onclick = potret; tampil(!yakin); ke('lihat');
}
async function pakai() {
  const f = S.calon; if (!f) return; S.calon = null; S.foto[f.id] = f; if (url[f.id]) { URL.revokeObjectURL(url[f.id]); delete url[f.id]; }
  await taruh(f); const k = berikut(); if (k < 0) return ke('daftar'); S.ke = k; potret();
}

// ---- dari galeri atau kamera HP ----
const P = { img: null, rot: 0, z: 1, cx: 0, cy: 0 }; const px = $('kanvas').getContext('2d', { willReadFrequently: true });
const ukuran = () => P.rot % 2 ? [P.img.height, P.img.width] : [P.img.width, P.img.height];
function gambar(x, W, H) {
  const [iw, ih] = ukuran(), s = Math.max(W / iw, H / ih) * P.z, bx = W / 2 / s, by = H / 2 / s;
  P.cx = Math.min(iw - bx, Math.max(bx, P.cx)); P.cy = Math.min(ih - by, Math.max(by, P.cy));
  x.save(); x.imageSmoothingQuality = 'high'; x.translate(W / 2, H / 2); x.scale(s, s); x.translate(iw / 2 - P.cx, ih / 2 - P.cy); x.rotate(P.rot * Math.PI / 2); x.drawImage(P.img, -P.img.width / 2, -P.img.height / 2); x.restore(); return s;
}
function nilai() { gambar(kx, 360, 480); return Inti.nilai(kx.getImageData(0, 0, 360, 480).data, 360, 480); }
let tn; function lukisPas() {
  gambar(px, 360, 480); px.save(); px.fillStyle = '#140a1899'; px.beginPath(); px.rect(0, 0, 360, 480); px.moveTo(310, 240); px.ellipse(180, 240, 130, 182, 0, 0, Math.PI * 2); px.fill('evenodd'); px.strokeStyle = '#fff'; px.lineWidth = 4; px.beginPath(); px.ellipse(180, 240, 130, 182, 0, 0, 7); px.stroke(); px.restore();
  clearTimeout(tn); tn = setTimeout(() => { const m = nilai(), b = m.status === 'baik'; $('nilaiPas').className = b ? 'ok' : 'awas'; $('nilaiPas').textContent = b ? `Garisnya terbaca, nilai ${m.garis} dari 100.` : m.status === 'gelap' ? 'Terlalu gelap.' : m.status === 'silau' ? 'Terlalu silau.' : m.status === 'jauh' ? 'Jarinya belum memenuhi oval. Perbesar atau geser.' : `Belum terbaca, nilai ${m.garis} dari 100. Perbesar atau geser ke ujung jari.`; }, 120);
}
async function cariPas() { // coba beberapa ukuran dan letak, pilih yang terluas dengan garis jelas
  const [iw, ih] = ukuran(), hasil = []; $('nilaiPas').className = 'kecil'; $('nilaiPas').textContent = 'Mencari ujung jari…';
  for (const z of [1, 1.35, 1.8, 2.5]) { P.z = z; for (const fy of z === 1 ? [.5] : [.25, .4, .55, .7]) for (const fx of z === 1 ? [.5] : [.35, .5, .65]) { P.cx = iw * fx; P.cy = ih * fy; const m = nilai(); hasil.push({ z, cx: P.cx, cy: P.cy, g: m.garis * (m.kulit >= .75 ? 1 : .3) }); } await tidur(0); }
  const top = Math.max(...hasil.map(h => h.g)), pilih = hasil.filter(h => h.g >= top * .9).sort((a, b) => a.z - b.z || b.g - a.g)[0];
  if (top < 30) Object.assign(P, { z: 1, cx: iw / 2, cy: ih / 2 }); else Object.assign(P, { z: pilih.z, cx: pilih.cx, cy: pilih.cy });
  $('besar').value = P.z; lukisPas();
}
async function dariBerkas(e) {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { P.img?.close?.(); P.img = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch { return pesan('Berkas ini tidak bisa dibuka. Pilih foto JPG atau PNG.'); }
  P.rot = 0; ke('paskan'); await cariPas();
}
$('galeri1').onchange = $('galeri2').onchange = $('kameraHp').onchange = dariBerkas;
$('besar').oninput = e => { P.z = +e.target.value; lukisPas(); };
$('putar').onclick = () => { P.rot = (P.rot + 1) % 4; cariPas(); };
$('batalPas').onclick = () => ke('daftar');
{ const k = $('kanvas'), jejak = new Map(); let jarak = 0;
  k.onpointerdown = e => { k.setPointerCapture(e.pointerId); jejak.set(e.pointerId, e); jarak = 0; };
  k.onpointermove = e => {
    const a = jejak.get(e.pointerId); if (!a || !P.img) return; const [iw, ih] = ukuran(), s = Math.max(360 / iw, 480 / ih) * P.z * k.clientWidth / 360;
    jejak.set(e.pointerId, e);
    if (jejak.size === 1) { P.cx -= (e.clientX - a.clientX) / s; P.cy -= (e.clientY - a.clientY) / s; }
    else { const [m, n] = [...jejak.values()], d = Math.hypot(m.clientX - n.clientX, m.clientY - n.clientY); if (jarak) { P.z = Math.min(8, Math.max(1, P.z * d / jarak)); $('besar').value = P.z; } jarak = d; }
    lukisPas();
  };
  k.onpointerup = k.onpointercancel = e => { jejak.delete(e.pointerId); jarak = 0; }; }
$('pakaiPas').onclick = async () => {
  const [iw, ih] = ukuran(), s = Math.max(360 / iw, 480 / ih) * P.z, w = Math.round(Math.min(1500, Math.max(600, 360 / s))), c = Object.assign(document.createElement('canvas'), { width: w, height: Math.round(w * 4 / 3) });
  gambar(c.getContext('2d'), c.width, c.height); await periksa(c, nilai(), 'galeri');
};

// ---- tombol ----
$('kilat').onclick = () => { S.kilat = !S.kilat; atur(); };
$('zoom').onclick = () => { S.zoom = { 3: 2, 2: 1, 1: 3 }[S.zoom]; atur(); };
$('rana').onclick = () => jepret();
$('bingkai').onclick = e => { const b = $('bingkai').getBoundingClientRect(), v = $('video'); if (!v.videoWidth) return; const c = Inti.potong(v.videoWidth, v.videoHeight, digital); atur({ x: (c.x + (e.clientX - b.left) / b.width * c.w) / v.videoWidth, y: (c.y + (e.clientY - b.top) / b.height * c.h) / v.videoHeight }); };
$('cobaLagi').onclick = potret;
$('teruskan').onclick = () => { S.ke = Math.max(0, berikut()); potret(); };
document.querySelectorAll('[data-ke]').forEach(b => b.onclick = () => ke(b.dataset.ke));
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S.layar === 'kamera') tutupKamera(); } else if (S.layar === 'kamera') potret(); });
async function hapus() { Object.keys(url).forEach(k => { URL.revokeObjectURL(url[k]); delete url[k]; }); S.foto = {}; S.ke = 0; S.calon = null; await kosongkan().catch(() => { }); }
const siap = buangLama().then(s => { for (const f of s) if (JARI.some(j => j.id === f.id)) S.foto[f.id] = f; });
return { JARI, siap, hapus, namaPola, mulai() { S.ke = Math.max(0, berikut(0)); potret(); }, daftar: lukisDaftar, tutup: tutupKamera, aturPindah(f) { pindah = f; }, layar(l) { S.layar = l; }, pola: () => JARI.map(j => ({ ...j, ada: !!S.foto[j.id], pola: S.foto[j.id]?.pola || null })) };
})();
