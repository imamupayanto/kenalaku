{
const $=i=>document.getElementById(i),KUNCI="kenalaku2b",LAYAR=[...document.querySelectorAll(".layar")].map(l=>l.id),FOTO=["daftar","kamera","tanpaKamera","paskan","lihat"];
// nama, keterangan, sebutan, judul bidang
const USIA={anak:["Anak","4–12 tahun, diisi orang tua","Anak","Kegiatan yang cocok dicoba"],remaja:["Remaja","13–17 tahun","Kamu","Jurusan atau bidang untuk dijajaki"],dewasa:["Dewasa","18–59 tahun","Kamu","Bidang yang cocok dijajaki"],lansia:["Lansia","60 tahun ke atas","Anda","Kegiatan yang cocok"]};
// perkiraan kasar: WebPath, materi forensik (sangkutan 60%, lingkaran 35%, busur 5%)
const UMUM={sangkutan:"sekitar 60%",lingkaran:"sekitar 35%",busur:"sekitar 5%"};
const kosong=()=>({layar:"awal",usia:"",jawab:[],posisi:0,lihat:-1,buka:false,usia2:"dewasa"});
let s=kosong(),kunciKetuk=false,yakinHapus=false;
try{const x=JSON.parse(sessionStorage.getItem(KUNCI));if(x&&LAYAR.includes(x.layar)&&(x.layar==="awal"||x.layar==="semua"||x.usia||x.lihat>=0))s={...kosong(),...x}}catch{}
if(FOTO.includes(s.layar))s.layar="daftar"; // memberi izin kamera bisa memuat ulang halaman
const simpan=()=>{try{sessionStorage.setItem(KUNCI,JSON.stringify(s))}catch{}};
const sebut=(t,u)=>t.replaceAll("{K}",USIA[u][2]).replaceAll("{k}",u==="lansia"?"Anda":USIA[u][2].toLowerCase());
const li=a=>a.map(t=>`<li>${t}</li>`).join("");
const tombolUsia=u=>`<button data-u="${u}">${USIA[u][0]}<small>${USIA[u][1]}</small></button>`;
const isiLayar={kuis,hasil,semua,izin};

function buka(layar,fokus){
  if(!FOTO.includes(layar)){Foto.tutup();Foto.layar(layar)}
  s.layar=layar;for(const l of LAYAR)$(l).hidden=l!==layar;
  isiLayar[layar]?.();simpan();scrollTo(0,0);
  if(fokus)({kuis:$("tanya"),hasil:$("nama")})[layar]?.focus({preventScroll:true});
}
Foto.aturPindah(l=>buka(l));
function izin(){const a=s.usia==="anak";
  $("judulIzin").textContent=a?"Potret 10 ujung jari anak":"Potret 10 ujung jari";
  $("kataSetuju").textContent=a?"Saya orang tua atau wali anak ini, dan saya mengizinkan jarinya difoto di halaman ini.":"Saya setuju jari saya difoto di halaman ini.";
  $("kataRiset").textContent=a?"Bolehkan pola jari anak saya, tanpa fotonya, dipakai untuk penelitian KenalAku.":"Bolehkan foto jari saya dipakai untuk penelitian KenalAku."}
function kuis(){
  const i=s.posisi,u=s.usia,awal=i<AWAL,q=awal?URUT[i]:"Z"+(i-AWAL);
  $("adegan").style.background=ADEGAN[q][0];$("lukis").innerHTML=svgAdegan(q);
  $("ke").textContent=`${i+1} dari ${JUMLAH}`;$("maju").setAttribute("aria-valuenow",i+1);
  $("maju").innerHTML=Array.from({length:JUMLAH},(_,j)=>`<i${j<=i?' class="sudah"':""}></i>`).join("");
  const siapa=u==="anak"?"anak":u==="lansia"?"Anda":"kamu";
  $("tanya").textContent=awal?SOAL[u][q][0]:[`Mana yang paling mirip ${siapa}?`,u==="anak"?"Orang sering bilang anak ini…":u==="lansia"?"Orang sering bilang saya…":"Orang sering bilang aku…",`Terakhir, mana yang paling khas dari ${siapa}?`][i-AWAL];
  $("petunjuk").hidden=i>0;
  $("pilihan").innerHTML=pilihan(i,s.jawab).map(o=>`<button data-k="${o.k}"${s.jawab[i]===o.k?' class="ini" aria-pressed="true"':""}>${awal?SOAL[u][q][o.p+1]:KARAKTER[o.k].akhir[o.p]}</button>`).join("");
}
function hasil(){
  const contoh=s.lihat>=0,u=contoh?s.usia2:s.usia,r=contoh?null:peringkat(s.jawab),k=contoh?s.lihat:r[0].k,c=KARAKTER[k],d=c[u];
  $("kepala").style.background=c.w;$("potret").innerHTML=svg(k,"Gambar "+c.n);
  $("untuk").textContent=contoh?"Contoh laporan "+USIA[u][0].toLowerCase():u==="anak"?"Karakter yang menonjol saat ini":u==="lansia"?"Karakter Anda":"Karaktermu";
  $("nama").textContent=c.n;$("slogan").textContent=c.t;$("inti").textContent=sebut(c.i,u);
  $("kuat").innerHTML=li(c.kuat);$("jaga").innerHTML=li(c.jaga);$("belajar").textContent=d[0];$("j-bidang").textContent=USIA[u][3];$("bidang").textContent=d[1];$("langkah").textContent=d[2];
  $("kotak-skor").hidden=$("bagi").hidden=$("kartuPola").hidden=contoh;$("kunci").hidden=contoh||s.buka;$("lengkap").hidden=!(contoh||s.buka);
  yakinHapus=false;$("ulang").textContent=contoh?"Kembali ke 9 karakter":"Mulai lagi dari awal";$("kabar").textContent=$("kabar2").textContent="";
  $("ingat").textContent=(u==="anak"?"Ini kecenderungan dari jawaban orang tua, dan anak masih bisa banyak berubah. ":"Hasil ini dari jawaban kuis, untuk mengenal diri. ")+"Bukan diagnosis psikologis.";
  if(contoh)return;
  $("skor").innerHTML=r.slice(0,3).map(x=>`<div class="baris"><span><b>${KARAKTER[x.k].n}</b>${x.n} dari ${MAKS}</span><i style="width:${x.n/MAKS*100}%;background:${KARAKTER[x.k].w}"></i></div>`).join("");
  const dua=KARAKTER[r[1].k].n;$("catatan").textContent=r[0].n-r[1].n<=1?`Dua sisi teratas hampir seimbang, jadi baca juga ${dua}.`:`Sisi kedua: ${dua}.`;
  kartuPola();$("wa").href="https://wa.me/?text="+encodeURIComponent(ringkasan());
}
const hitungPola=()=>{const n={};for(const j of Foto.pola())if(j.pola?.jenis)n[j.pola.jenis]=(n[j.pola.jenis]||0)+1;return n};
function kartuPola(){
  const p=Foto.pola(),ada=p.some(j=>j.ada),n=hitungPola(),sendiri=p.some(j=>j.pola?.oleh==="pengguna");
  if(!ada){$("polaIsi").innerHTML="<p>Belum ada jari yang difoto. Hasil kuis tetap lengkap tanpa foto.</p>";const b=document.createElement("button");b.className="b2";b.style.cssText="border-color:#fff;margin-top:12px";b.textContent="Potret jari sekarang";b.onclick=()=>buka("izin");$("polaIsi").append(b)}
  else $("polaIsi").innerHTML=["kanan","kiri"].map(t=>`<p class="tebal">Tangan ${t}</p><div class="tgn">${p.filter(j=>j.tangan===t).map(j=>{const q=j.pola;
    // digambar dari sisi yang sama dengan foto: kelingking tangan kanan ada di kiri
    const kiri=q?.arah?(q.arah==="kelingking")===(t==="kanan"):t==="kanan";
    return`<div>${svgPola(q?.jenis,!kiri)}<b>${j.pendek[0].toUpperCase()+j.pendek.slice(1)}</b>${!j.ada?"belum difoto":q?.jenis?q.jenis+(q.oleh==="pengguna"?" *":""):"belum terbaca"}</div>`}).join("")}</div>`).join("")+(sendiri?'<p class="kecil">* dicocokkan sendiri, bukan dibaca HP</p>':"");
  $("umum").innerHTML=Object.keys(UMUM).filter(j=>n[j]).map(j=>`<p><b>${j[0].toUpperCase()+j.slice(1)}: ${n[j]} jari</b><span>umumnya ${UMUM[j]}</span></p>`).join("");
  $("ketUmum").hidden=!Object.keys(n).length;
}
function ringkasan(){
  const r=peringkat(s.jawab),c=KARAKTER[r[0].k],n=hitungPola(),pola=Object.keys(UMUM).filter(j=>n[j]).map(j=>`${n[j]} ${j}`).join(", ");
  return `${s.usia==="anak"?"Karakter anakku":s.usia==="lansia"?"Karakter saya":"Karakterku"} di KenalAku: *${c.n}*\n${c.t}\n\nKekuatan:\n${c.kuat.map(x=>"- "+x).join("\n")}\n\nSisi kedua: ${KARAKTER[r[1].k].n}${pola?`\nPola jari: ${pola}`:""}`;
}
function semua(){$("usia2").innerHTML=Object.keys(USIA).map(tombolUsia).join("");for(const b of $("usia2").children)b.setAttribute("aria-pressed",b.dataset.u===s.usia2)}

$("besarJari").innerHTML=jariBesar();$("tigaPola").innerHTML=svgPola("busur")+svgPola("sangkutan")+svgPola("lingkaran");
$("pilihPola").innerHTML=[["busur","Busur, seperti bukit"],["sangkutan","Sangkutan, berbelok balik"],["lingkaran","Lingkaran, berputar"]].map(([j,t])=>`<button data-p="${j}">${svgPola(j)}${t}</button>`).join("")+'<button class="b3" data-p="">Tidak tahu, lewati</button>';
$("usia").innerHTML=Object.keys(USIA).map(tombolUsia).join("");
$("katalog").innerHTML=KARAKTER.map((c,k)=>`<button data-k="${k}" style="background:${c.w}">${svg(k)}${c.n}</button>`).join("");
$("usia").onclick=async e=>{const b=e.target.closest("button");if(!b)return;await Foto.siap;
  if(Foto.pola().some(j=>j.ada)&&b.dataset.yakin!=="1"){for(const x of $("usia").children)x.dataset.yakin="";b.dataset.yakin="1";b.querySelector("small").textContent="Ketuk lagi: foto lama dihapus";return}
  await Foto.hapus();$("usia").innerHTML=Object.keys(USIA).map(tombolUsia).join("");$("lanjutkan").hidden=true;$("setuju").checked=false;$("salah").textContent="";s={...kosong(),usia:b.dataset.u};buka("izin")};
const mulaiKuis=()=>s.jawab.length===JUMLAH?buka("hasil",true):buka("kuis",true);
$("izinMundur").onclick=()=>buka("awal");$("lewati").onclick=mulaiKuis;$("keKuis").onclick=mulaiKuis;
$("mulaiFoto").onclick=()=>{if(!$("setuju").checked){$("salah").textContent="Centang persetujuannya dulu, ya.";$("setuju").focus();return}Foto.mulai()};
$("setuju").onchange=()=>$("salah").textContent="";
$("pilihan").onclick=e=>{const b=e.target.closest("button");if(!b||kunciKetuk)return;kunciKetuk=true;const k=+b.dataset.k,i=s.posisi;
  // jawaban lama diganti: pertanyaan akhir dihitung ulang karena calonnya bisa berubah
  if(s.jawab[i]!==k){s.jawab[i]=k;if(i<AWAL)s.jawab.length=Math.min(s.jawab.length,AWAL)}
  for(const x of $("pilihan").children)x.className=x===b?"ini":"";
  setTimeout(()=>{kunciKetuk=false;if(i===JUMLAH-1)buka("hasil",true);else{s.posisi++;buka("kuis",true)}},200)};
$("mundur").onclick=()=>{if(kunciKetuk)return;if(s.posisi){s.posisi--;buka("kuis",true)}else buka("izin")};
$("buka").onclick=()=>{s.buka=true;simpan();$("kunci").hidden=true;$("lengkap").hidden=false;$("j-jaga").focus()};
$("salin").onclick=()=>{const gagal=()=>$("kabar").textContent="Belum bisa menyalin di sini. Coba tombol WhatsApp.";try{navigator.clipboard.writeText(ringkasan()).then(()=>$("kabar").textContent="Ringkasan tersalin.",gagal)}catch{gagal()}};
$("konsul").onclick=()=>$("kabar2").textContent="Ini contoh tombol. Nanti tersambung ke ahli kami.";
$("ulang").onclick=async()=>{if(s.lihat>=0){s.lihat=-1;return buka("semua")}
  if(!yakinHapus&&Foto.pola().some(j=>j.ada)){yakinHapus=true;$("ulang").textContent="Ketuk lagi untuk menghapus foto dan mulai lagi";return}
  await Foto.hapus();s=kosong();buka("awal")};
$("buka-semua").onclick=()=>buka("semua");$("pulang").onclick=()=>buka("awal");$("lanjutkan").onclick=()=>s.jawab.length?mulaiKuis():buka("daftar");
$("usia2").onclick=e=>{const b=e.target.closest("button");if(b){s.usia2=b.dataset.u;semua();simpan()}};
$("katalog").onclick=e=>{const b=e.target.closest("button");if(b){s.lihat=+b.dataset.k;buka("hasil",true)}};
Foto.siap.then(()=>{const ada=Foto.pola().some(j=>j.ada);$("lanjutkan").hidden=!(ada&&s.usia);if(s.layar==="daftar")Foto.daftar();buka(s.layar)});
}
