// Bagian inti: daftar jari, pemeriksaan mutu foto, zoom, dan pembuat ZIP. Tidak menyentuh halaman dan tidak mengirim apa pun.
const Inti = (() => {
  const NAMA = ['jempol', 'telunjuk', 'jari tengah', 'jari manis', 'kelingking'];
  const JARI = ['kanan', 'kiri'].flatMap(t => NAMA.map((n, i) => ({ id: t + (i + 1), tangan: t, no: i, pendek: n.replace('jari ', ''), nama: n[0].toUpperCase() + n.slice(1) + ' ' + t, berkas: `${t}-${i + 1}-${n.replace('jari ', '')}.jpg` })));
// Nilai garis 0-100. Foto asli yang ujung jarinya terbaca bernilai sekitar 75-99; foto buram paling tinggi 72 (di ruas bawah), ujung jarinya 17.
  // 31 Des: dilonggarkan (dulu 75 dan 78) setelah uji alat/uji-longgar.js: di atas 55 polanya tetap terbaca benar. Nilai kini dihitung dari bagian yang berkulit saja.
  const BAIK = 45, OTOMATIS = 55, DEKAT = 35;

  function abu(d, n) { const g = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2]; return g; }
  function kotak(a, W, H, r) { // rata-rata kotak, dua arah
    const b = new Float32Array(a.length), c = new Float32Array(a.length), n = 2 * r + 1;
    for (let y = 0; y < H; y++) { let s = 0; const o = y * W; for (let k = -r; k <= r; k++) s += a[o + Math.min(W - 1, Math.max(0, k))];
      for (let x = 0; x < W; x++) { b[o + x] = s / n; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let s = 0; for (let k = -r; k <= r; k++) s += b[Math.min(H - 1, Math.max(0, k)) * W + x];
      for (let y = 0; y < H; y++) { c[y * W + x] = s / n; s += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
    return c;
  }
  // Mutu diukur pada potongan 360x480. Garis sidik jari = getaran halus yang searah di tiap petak kecil.
  function mutu(d, W, H, cara) {
    const tinta = cara === 'tinta';
    const n = W * H, g = abu(d, n), h = kotak(kotak(g, W, H, 1), W, H, 1), l = kotak(kotak(g, W, H, 5), W, H, 5);
    let rata = 0, silau = 0, m = 0; const p = new Float32Array(n);
    const dalam = (x, y) => ((x - W / 2) / (W * .36)) ** 2 + ((y - H / 2) / (H * .38)) ** 2 < 1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; p[i] = (h[i] - l[i]) / Math.max(20, l[i]) * 100; if (dalam(x, y)) { m++; rata += g[i]; if (g[i] > 247) silau++; } }
    rata /= m; silau = silau / m;
    const B = 24; let petak = 0, baik = 0, petakKulit = 0, baikKulit = 0;
    for (let by = 0; by + B <= H; by += B / 2) for (let bx = 0; bx + B <= W; bx += B / 2) {
      if (!dalam(bx + B / 2, by + B / 2)) continue; petak++; let kk = 0; for (let y = by + 4; y < by + B; y += 8) for (let x = bx + 4; x < bx + B; x += 8) { const i = (y * W + x) * 4; if (d[i] > d[i + 2] * 1.12 && d[i] > d[i + 1] * 1.04 && d[i] > 45) kk++; } const kl = kk >= 7; if (kl) petakKulit++;
      let xx = 0, yy = 0, xy = 0, e = 0, zx = 0, zy = 0;
      for (let y = Math.max(1, by); y < Math.min(H - 1, by + B); y++) for (let x = Math.max(1, bx); x < Math.min(W - 1, bx + B); x++) {
        const i = y * W + x, a = p[i + 1] - p[i - 1], b = p[i + W] - p[i - W]; xx += a * a; yy += b * b; xy += a * b; e += p[i] * p[i]; if (p[i] * p[i - 1] < 0) zx++; if (p[i] * p[i - W] < 0) zy++; }
      const koh = Math.hypot(xx - yy, 2 * xy) / (xx + yy + 1e-6), kuat = Math.sqrt(e / (B * B));
      // tepi jari atau bayangan hanya berganti gelap-terang sekali per petak; garis sidik jari berkali-kali
      if (koh > .45 && kuat > .8 && kuat < (tinta ? 95 : 25) && Math.max(zx, zy) / B > 1.6) { baik++; if (kl) baikKulit++; }
    }
    const garis = Math.round(100 * baik / Math.max(1, petak));
    const status = rata < 45 ? 'gelap' : !tinta && silau > .12 ? 'silau' : garis >= 55 ? 'baik' : garis >= 30 ? 'cukup' : 'buram';
    return { garis, garisKulit: petakKulit < petak * .3 ? 0 : Math.round(100 * baikKulit / petakKulit), terang: Math.round(rata), silau: Math.round(silau * 100), status };
  }

  // Bagian oval yang tampak seperti kulit (lebih merah daripada hijau dan biru), supaya pola di meja atau kain tidak dikira garis jari.
  function kulit(d, W, H) {
    let n = 0, k = 0;
    for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) {
      if (((x - W / 2) / (W * .36)) ** 2 + ((y - H / 2) / (H * .38)) ** 2 >= 1) continue;
      n++; const i = (y * W + x) * 4; if (d[i] > d[i + 2] * 1.12 && d[i] > d[i + 1] * 1.04) k++;
    }
    return k / n;
  }
  function nilai(d, W, H) { // status akhir: baik, buram, jauh, gelap, silau
    const m = mutu(d, W, H); m.garis = m.garisKulit; m.kulit = kulit(d, W, H);
    if (m.status !== 'gelap' && m.status !== 'silau') m.status = m.kulit < .5 ? 'jauh' : m.garis >= BAIK ? 'baik' : 'buram';
    return m;
  }
  // Zoom perangkat memakai 1..8 atau 100..800, tergantung HP. Kekurangannya ditutup dengan memotong gambar.
  function aturZoom(mau, z) {
    if (!z || !(z.max > z.min)) return { nilai: null, digital: mau };
    const dasar = z.min >= 50 ? 100 : 1, nilai = Math.min(z.max, Math.max(z.min, mau * dasar));
    return { nilai, digital: Math.max(1, mau * dasar / nilai) };
  }
  function potong(vw, vh, digital) { const w = Math.min(vw, vh * 3 / 4) / digital, h = w * 4 / 3; return { x: (vw - w) / 2, y: (vh - h) / 2, w, h }; }

  const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = u => { let c = ~0; for (const b of u) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
  function zip(berkas, kini = new Date()) { // [{nama, data: Uint8Array}] tanpa kompresi, karena JPEG sudah padat
    const bagian = [], pusat = []; let letak = 0;
    const jam = kini.getHours() << 11 | kini.getMinutes() << 5 | kini.getSeconds() >> 1, hari = (kini.getFullYear() - 1980) << 9 | (kini.getMonth() + 1) << 5 | kini.getDate();
    for (const { nama, data } of berkas) {
      const n = new TextEncoder().encode(nama), c = crc(data), k = new DataView(new ArrayBuffer(30)), p = new DataView(new ArrayBuffer(46));
      k.setUint32(0, 0x04034b50, true); k.setUint16(4, 20, true); k.setUint16(10, jam, true); k.setUint16(12, hari, true); k.setUint32(14, c, true); k.setUint32(18, data.length, true); k.setUint32(22, data.length, true); k.setUint16(26, n.length, true);
      p.setUint32(0, 0x02014b50, true); p.setUint16(4, 20, true); p.setUint16(6, 20, true); p.setUint16(12, jam, true); p.setUint16(14, hari, true); p.setUint32(16, c, true); p.setUint32(20, data.length, true); p.setUint32(24, data.length, true); p.setUint16(28, n.length, true); p.setUint32(42, letak, true);
      bagian.push(new Uint8Array(k.buffer), n, data); pusat.push(new Uint8Array(p.buffer), n); letak += 30 + n.length + data.length;
    }
    const besar = pusat.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, berkas.length, true); e.setUint16(10, berkas.length, true); e.setUint32(12, besar, true); e.setUint32(16, letak, true);
    return new Blob([...bagian, ...pusat, new Uint8Array(e.buffer)], { type: 'application/zip' });
  }
  return { JARI, BAIK, OTOMATIS, DEKAT, nilai, aturZoom, potong, zip };
})();
if (typeof module !== 'undefined') module.exports = Inti;
