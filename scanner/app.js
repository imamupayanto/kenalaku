// Halaman uji versi 3: gambar disaring, jari dicari dan dipotong sendiri, yang terbaik dipilih (gabungan atau satu gambar), pusat pola harus terbaca, dan scan berulang dibandingkan. Bisa juga memakai foto dari kamera HP. Tidak ada kode pengiriman; rekaman hanya ada di memori halaman.
{
const $=id=>document.getElementById(id),tidur=ms=>new Promise(r=>setTimeout(r,ms)),JW=720,JH=960,BATAS=32000;
const S={kilat:true,zoom:3,layar:'awal'};let scan=[];let arus=null,trek=null,bisa={},digital=1,putaran=0,tp,gambarBagi=null;
const pesan=t=>{$('pesan').textContent=t;$('pesan').hidden=false;clearTimeout(tp);tp=setTimeout(()=>$('pesan').hidden=true,4500)};
const ke=l=>{if(l!=='kamera'&&l!=='olah')tutup();S.layar=l;document.querySelectorAll('.layar').forEach(m=>m.hidden=m.id!==l);scrollTo(0,0)};
const kanvas=(w,h,o)=>{const k=Object.assign(document.createElement('canvas'),{width:w,height:h});return[k,k.getContext('2d',o)]};
const[,kx]=kanvas(360,480,{willReadFrequently:true}),[,jx]=kanvas(JW,JH,{willReadFrequently:true}),cincin=n=>$('cincin').style.strokeDasharray=`${n} 100`;
const tulis=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};

// ---- kamera (dari halaman foto jari yang sudah jalan di HP) ----
const adaKilat=c=>c.torch===true||Array.isArray(c.torch)&&c.torch.includes(true);
function tutup(){putaran++;arus?.getTracks().forEach(t=>t.stop());arus=trek=null;$('video').srcObject=null}
async function nyalakan(v){arus?.getTracks().forEach(t=>t.stop());const p=putaran,a=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:4096},height:{ideal:2160},...v}});if(p!==putaran){a.getTracks().forEach(t=>t.stop());return}
  arus=a;trek=arus.getVideoTracks()[0];$('video').srcObject=arus;await $('video').play().catch(()=>{});for(let i=0;i<12&&p===putaran;i++){bisa=trek.getCapabilities?.()||{};if(bisa.torch!==undefined||bisa.zoom)break;await tidur(100)}}
let dasar={};async function atur(titik){if(!trek)return;const z=Inti.aturZoom(S.zoom,bisa.zoom),s={};digital=z.digital;
  if(adaKilat(bisa))s.torch=S.kilat;if(z.nilai!==null)s.zoom=z.nilai;
  if(titik&&bisa.focusMode?.includes('single-shot')){s.focusMode='single-shot';s.pointsOfInterest=[titik]}else if(bisa.focusMode?.includes('continuous'))s.focusMode='continuous';
  dasar={...s};const t=trek,pasang=x=>t.applyConstraints({advanced:[x]});
  try{if(Object.keys(s).length)await pasang(s)}catch{const{pointsOfInterest,...aman}=s;try{await pasang(aman)}catch{if(s.zoom)try{await pasang(s.torch===undefined?{zoom:s.zoom}:{zoom:s.zoom,torch:s.torch})}catch{digital=S.zoom;if(s.torch!==undefined)await pasang({torch:s.torch}).catch(()=>{})}}}
  $('video').style.transform=digital>1?`scale(${digital})`:'';const k=adaKilat(bisa),n=trek?.getSettings?.()||{};
  $('kilat').hidden=!k;$('kilat').setAttribute('aria-pressed',S.kilat);$('kilat').textContent=S.kilat?'Kilat nyala':'Kilat mati';$('zoom').textContent=`Zoom ${S.zoom}x`;
  $('alat').textContent=!k?'Kilat tidak bisa dinyalakan dari browser ini. Cari tempat terang, atau sorot dengan senter lain.':S.kilat&&n.torch===false?'Kilat belum menyala. Ketuk tombol Kilat dua kali.':'Ketuk ujung jari di layar untuk mencari fokus.'}
async function buka(){
  if(!navigator.mediaDevices?.getUserMedia)return gagal('Browser ini tidak bisa membuka kamera di dalam halaman.');
  ke('kamera');tulis('arahan','Membuka kamera…');$('alat').textContent='';cincin(0);const p=++putaran;
  try{await nyalakan({facingMode:{ideal:'environment'}});if(p!==putaran)return;
    if(!adaKilat(bisa)){const satu=trek.getSettings?.().deviceId,lain=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId&&d.deviceId!==satu&&/back|rear|belakang/i.test(d.label)).sort((a,b)=>a.label.localeCompare(b.label,'en',{numeric:true})).slice(0,3);
      for(const d of lain){if(p!==putaran)return;try{await nyalakan({deviceId:{exact:d.deviceId}})}catch{continue}if(p!==putaran)return;if(adaKilat(bisa))break}
      if(lain.length&&!adaKilat(bisa))await nyalakan(satu?{deviceId:{exact:satu}}:{facingMode:{ideal:'environment'}});if(p!==putaran)return}
    coba=0;await atur();if(p!==putaran)return;trek.onended=()=>{if(S.layar==='kamera')gagal('Kamera terputus.')};pantau(p)
  }catch(e){if(p!==putaran)return;gagal(e?.name==='NotAllowedError'?'Izin kamera belum diberikan.':e?.name==='NotReadableError'?'Kamera sedang dipakai aplikasi lain.':'Kamera di halaman ini tidak bisa dibuka.')}}
function gagal(t){$('sebab').textContent=t;ke('tanpa')}
const potong=()=>{const v=$('video');return Inti.potong(v.videoWidth,v.videoHeight,digital)};

// ---- gerbang mutu: satu petunjuk, hanya gambar tajam yang disimpan ----
let coba=0;const KATA={gelap:()=>$('kilat').hidden||S.kilat?'Terlalu gelap. Cari tempat terang.':'Terlalu gelap. Nyalakan kilat.',tiada:()=>'Arahkan kamera ke ujung jari',jauh:()=>'Dekatkan sedikit',ujung:()=>'Ujung jari terpotong. Turunkan jari sedikit.',silau:()=>'Terlalu silau. Miringkan jari sedikit.',goyang:()=>'Tahan diam',buram:()=>'Belum fokus. Jauhkan HP sedikit demi sedikit.'};
const bingkaiBaru=v=>new Promise(r=>{let s=false;const f=()=>{if(!s){s=true;r()}};v.requestVideoFrameCallback?.(f);setTimeout(f,v.requestVideoFrameCallback?250:60)});
// sumber: gambar penuh berukuran (w,h). Jarinya dicari di gambar kecil, lalu bagian itu saja yang diambil sebesar 720x960.
// Selama mengumpulkan, bingkainya tetap supaya gambar-gambarnya sama besar; kalau jari pindah jauh, mulai lagi.
const lk=kanvas(360,640,{willReadFrequently:true});
function cari(src,w,h){const H=Math.max(90,Math.min(640,Math.round(360*h/w)));lk[1].imageSmoothingQuality='high';lk[1].drawImage(src,0,0,360,H);const r=Alir.letak(lk[1].getImageData(0,0,360,H).data,360,H),z=w/360;return r&&{x:r.x*z,y:r.y*z,w:r.w*z,h:r.h*z,ujung:r.ujung,lebar:r.lebar}}
function potongKe(src,b){jx.fillStyle='#000';jx.fillRect(0,0,JW,JH);jx.imageSmoothingQuality='high';jx.drawImage(src,b.x,b.y,b.w,b.h,0,0,JW,JH)}
function periksa(T,src,w,h,c,kini){const s=c?kanvasCrop(src,c):src,sw=c?s.width:w,sh=c?s.height:h,r0=cari(s,sw,sh),semua={x:0,y:0,w:sw,h:sw*4/3};
  const pindah=r0&&T.b&&(Math.abs(r0.x+r0.w/2-T.b.x-T.b.w/2)>T.b.w*.1||Math.abs(r0.y-T.b.y)>T.b.w*.14||Math.abs(r0.w/T.b.w-1)>.13);if(r0&&(!T.b||pindah)){T.pindah=(T.pindah||0)+1;if(!T.b||T.pindah>1){T.b={...r0};T.G.kosongkan();T.pindah=0}}else T.pindah=0;
  const b=T.b||semua;potongKe(s,b);kx.imageSmoothingQuality='high';kx.drawImage(jx.canvas,0,0,360,480);const d=kx.getImageData(0,0,360,480).data,r=T.G.masuk(d,()=>({d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH}),kini,!r0?'tiada':pindah?'goyang':r0.lebar<.42?'jauh':!r0.ujung?'ujung':null);
  T.px=Math.round(b.w);if(!T.best||r.tajam>T.best)T.best=r.tajam;if(r0&&r.terang>=45&&(!T.cadang||r.tajam>T.cadang.tajam))T.cadang={d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH,tajam:r.tajam};return r}
let ck=null;function kanvasCrop(v,c){const z=Math.min(1,1400/c.w),w=Math.round(c.w*z),h=Math.round(c.h*z);if(!ck||ck[0].width!==w||ck[0].height!==h)ck=kanvas(w,h);ck[1].imageSmoothingQuality='high';ck[1].drawImage(v,c.x,c.y,c.w,c.h,0,0,w,h);return ck[0]}
async function pantau(p){const v=$('video'),T={G:Gerbang.baru()},t0=performance.now();let ganti=0,buram=0,sapu=false,lalu=t0;tulis('hitung','');
  const ambil=async()=>{await bingkaiBaru(v);if(p!==putaran||!v.videoWidth)return null;return periksa(T,v,v.videoWidth,v.videoHeight,potong(),performance.now()-t0)};
  while(p===putaran){const r=await ambil();if(p!==putaran)return;const kini=performance.now();
    if(r){const kata=r.sebab?KATA[r.sebab]():'Bagus, tahan diam';if(kini-ganti>900&&(r.tetap||r.lolos)&&$('arahan').textContent!==kata){tulis('arahan',kata);ganti=kini}
      cincin(r.maju*100);tulis('hitung',T.G.jumlah()?`${Math.round(r.maju*Gerbang.PERLU)} dari ${Gerbang.PERLU} gambar tajam`:'');
      if(r.siap)return selesaiKumpul(p,T,kini-t0);
      buram=r.sebab==='buram'?buram+kini-lalu:r.lolos?0:buram;if(buram>2500&&!sapu){sapu=true;tulis('arahan','Mencari fokus… tahan diam');await cariFokus(p,ambil);ganti=0}}
    lalu=kini;if(kini-t0>BATAS)return tolak(T,ketKamera(kini-t0));await tidur(60)}}
const batas=(j,ms)=>Promise.race([j,new Promise((_,n)=>setTimeout(()=>n(new Error('lama')),ms))]);
// kamera yang jarak fokusnya bisa diatur: coba beberapa jarak dekat, pakai yang garisnya paling tajam
async function cariFokus(p,ambil){const f=bisa.focusDistance,t=trek;
  if(!(bisa.focusMode?.includes('manual')&&f&&f.max>f.min)){if(bisa.focusMode?.includes('single-shot')){const{focusMode,...d}=dasar;await t.applyConstraints({advanced:[{...d,focusMode:'single-shot',pointsOfInterest:[{x:.5,y:.5}]}]}).catch(()=>{});await tidur(500)}return}
  const{focusMode,pointsOfInterest,...d}=dasar,awal=(await ambil())?.tajam||0,m=Math.max(f.min,f.step||0,.04);let b={n:awal,j:null};const setel=j=>batas(t.applyConstraints({advanced:[{...d,focusMode:'manual',focusDistance:j}]}),1500);
  try{for(const k of[1,1.25,1.6,2,2.6,3.4]){const j=m*k;if(j>f.max)break;await setel(j);await tidur(260);const r=await ambil();if(p!==putaran)return;if(r&&r.tajam>b.n*1.1)b={n:r.tajam,j}}if(b.j)await setel(b.j);else await atur()}catch{if(p===putaran)await atur()}}
// foto diam memakai seluruh sensor, sering jauh lebih rinci daripada video; kalau HP tidak bisa, dilewati
async function fotoPenuh(p,T){if(!window.ImageCapture||!trek)return{ket:'foto penuh tidak tersedia'};const v=$('video'),c=potong(),VL=Math.max(v.videoWidth,v.videoHeight);let bmp=null;
  try{const ic=new ImageCapture(trek),k=await batas(ic.getPhotoCapabilities(),1500),mw=k.imageWidth?.max||0,mh=k.imageHeight?.max||0;if(!mw)return{ket:"foto penuh tidak tersedia"};if(Math.max(mw,mh)<VL*1.2)return{ket:`foto penuh tidak lebih besar (${mw}x${mh})`};
    const s=Math.min(1,4640/Math.max(mw,mh));let b;try{b=await batas(ic.takePhoto({imageWidth:Math.round(mw*s),imageHeight:Math.round(mh*s)}),5000)}catch(e){if(e.message==='lama')throw e;b=await batas(ic.takePhoto(),5000)}
    if(p!==putaran)return{};bmp=await createImageBitmap(b);const w=bmp.width,h=bmp.height,z=Math.max(w,h)/VL;if((w>h)!==(v.videoWidth>v.videoHeight))return{ket:'foto penuh arahnya berbeda'};const cw=Math.min(w,h*3/4,c.w*z),ch=cw*4/3;
    const kk=kanvasCrop(bmp,{x:(w-cw)/2,y:(h-ch)/2,w:cw,h:ch}),q=cari(kk,kk.width,kk.height);if(!q)return{ket:'foto penuh tanpa jari'};potongKe(kk,q);const f={d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH},m=Gerbang.nilai(kecilkan(f));
    return{f:m.kulit>=.5&&m.terang>=45&&m.silau<=8&&m.tajam>=Gerbang.CUKUP?f:null,ket:`foto penuh ${w}x${h}, tajam ${m.tajam.toFixed(1)}`}
  }catch{return{ket:'foto penuh gagal diambil'}}finally{bmp?.close?.()}}
const ketKamera=lama=>{const v=$('video');return{info:`${v.videoWidth}x${v.videoHeight}`,lebar:Math.round(potong().w),lama,kilat:adaKilat(bisa)?S.kilat?'nyala':'mati':'tidak bisa'}};
async function selesaiKumpul(p,T,lama){const ket=ketKamera(lama);tulis('arahan','Satu foto lagi, tahan diam');const f=await fotoPenuh(p,T);if(p!==putaran)return;navigator.vibrate?.(60);await olah(T,{...ket,foto:f.ket},f.f,p)}

// ---- pilih yang terbaik, baca garisnya, nilai pusat polanya ----
const kecilkan=f=>{jx.putImageData(new ImageData(f.d,f.w,f.h),0,0);kx.imageSmoothingQuality='high';kx.drawImage(jx.canvas,0,0,360,480);return kx.getImageData(0,0,360,480).data};
const skor=f=>{const h=Alir.bersih(kecilkan(f),360,480),v=Alir.nilai(h);return v.inti*1.2+h.jelas+h.luas*.5-v.lubang*.6};
const SARAN={gelap:'Gambarnya terlalu gelap. Nyalakan kilat atau pindah ke tempat terang.',jauh:'Jarinya terlalu kecil di layar. Dekatkan, atau naikkan zoom.',ujung:'Ujung jarinya terpotong. Turunkan jari sampai ujungnya kelihatan.',silau:'Cahayanya memantul di jari. Lap jari sampai kering, lalu miringkan sedikit.',goyang:'Tangannya banyak bergerak. Sandarkan jari dan HP di meja.',buram:'Kameranya tidak mendapat fokus. Jauhkan HP sekitar 10 cm dari jari, pakai zoom 3x, lalu ketuk jari di layar. Lap juga lensanya.'};
let urut=0,berkas=null;
async function olah(T,ket,foto,p){const nomor=++urut;ke('olah');const maju=n=>$('maju').style.transform=`scaleX(${n})`,F=T.G.ambil();maju(0);tulis('ketOlah',`Menggabungkan ${F.length} gambar tajam…`);await tidur(40);const t0=performance.now();
  try{const G=await Gabung.gabung(F,{maks:12,jeda:()=>tidur(0),kabar:n=>maju(n*.6)});if(nomor!==urut)return;
    // gabungan tidak selalu menang, jadi dibandingkan dengan satu gambar tertajam dan foto penuh
    const calon=[{f:G,nama:`gabungan ${G.dipakai} gambar`},{f:F[G.acuan],nama:'satu gambar tertajam'}];if(foto)calon.push({f:foto,nama:'foto penuh'});let b=null;
    for(const[i,c]of calon.entries()){tulis('ketOlah','Memilih gambar terbaik…');c.s=skor(c.f);if(!b||c.s>b.s+.01)b=c;maju(.6+.2*(i+1)/calon.length);await tidur(0);if(nomor!==urut)return}
    await baca(b,{...ket,olah0:t0,tajam:T.best,px:T.px},nomor,async v=>{if(v.lolos||ket.contoh||++coba>=2||p!==putaran||!trek)return false;ke('kamera');pesan('Pusatnya belum jelas. Sekali lagi, ya.');atur();pantau(p);return true})
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Gambar gagal diolah. Coba scan lagi.')}}}
async function baca(c,ket,nomor,ulangi){tulis('ketOlah','Membaca garis dan pusat pola…');$('maju').style.transform='scaleX(.82)';await tidur(40);const h=Alir.bersih(c.f.d,JW,JH),v=Alir.nilai(h);if(nomor!==urut)return;if(ulangi&&await ulangi(v))return;
  let sama=null;if(scan.length){tulis('ketOlah','Membandingkan dengan scan pertama…');$('maju').style.transform='scaleX(.92)';await tidur(40);sama=await Cocok.banding(scan[0].h,h,()=>tidur(0));if(nomor!==urut)return}
  tampil(c,h,v,{...ket,olah:performance.now()-ket.olah0},sama)}

// ---- foto dari kamera HP atau galeri ----
async function dariBerkas(blob,putar=0){const nomor=++urut;berkas={blob,putar};ke('olah');tulis('ketOlah','Mencari jari di foto…');$('maju').style.transform='scaleX(.1)';await tidur(40);const t0=performance.now();let bmp=null;
  try{bmp=await createImageBitmap(blob,{imageOrientation:'from-image'});const z=Math.min(1,2800/Math.max(bmp.width,bmp.height)),W=Math.round(bmp.width*z),H=Math.round(bmp.height*z),tegak=putar%2===0,[k,x]=kanvas(tegak?W:H,tegak?H:W);x.imageSmoothingQuality='high';x.translate(k.width/2,k.height/2);x.rotate(putar*Math.PI/2);x.drawImage(bmp,-W/2,-H/2,W,H);
    const r=cari(k,k.width,k.height);if(nomor!==urut)return;if(!r){ke('awal');return pesan('Jarinya tidak ketemu di foto itu. Taruh ujung jari di tengah foto.')}
    potongKe(k,r);const f={d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH},m=Gerbang.nilai(kecilkan(f));k.width=0;await baca({f,nama:'foto kamera HP'},{olah0:t0,lama:0,tajam:m.tajam,px:Math.round(r.w),foto:`foto ${bmp.width}x${bmp.height}`,berkas:true},nomor)
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Foto itu tidak bisa dibuka. Pakai foto JPG atau PNG.')}}finally{bmp?.close?.()}}
function tolak(T,ket){const sebab=T.G.utama(),h=T.G.hitung;ke('tolak');$('saran').textContent=SARAN[h[sebab]?sebab:'jauh'];const g=T.cadang;$('fTolak').hidden=!g;if(g)lukisFoto($('fTolak'),g);
  $('rinciTolak').textContent=`${h.lolos} dari ${h.semua} gambar lolos. Ditolak karena buram ${h.buram}, goyang ${h.goyang}, silau ${h.silau}, gelap ${h.gelap}, kejauhan ${h.jauh}, ujung terpotong ${h.ujung}. Tajam terbaik ${(T.best||0).toFixed(1)}, perlu ${Gerbang.TAJAM}. ${ket.info?`Kamera ${ket.info}, lebar jari ${T.px||0} piksel, kilat ${ket.kilat}.`:''}`;$('judulTolak').focus({preventScroll:true})}
function lukisFoto(k,o){jx.putImageData(new ImageData(o.d,o.w,o.h),0,0);const c=k.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(jx.canvas,0,0,k.width,k.height)}
const persen=x=>Math.round(x*100)+'%';
const tulisBagian=(n,b)=>`${n}: jelas ${persen(b.jelas)}, samar ${persen(b.samar)}`;
const pasti=v=>!/pasti|mungkin/.test(v.label),namaPola=v=>v.lolos?v.label.replace('pasti: ','pasti, '):'belum bisa ditentukan';
// dua scan jari yang sama bertemu di bagian yang luas; jari berbeda hanya bertemu di sepotong kecil
const cocokKah=s=>!s||s.sama===null?null:s.luas>=.3?'sama':s.luas>=.15?'ragu':'beda';
function tampil(c,h,v,ket,sama){const no=scan.length+1,el=(t,k,x)=>{const e=document.createElement(t);if(k)e.className=k;if(x!==undefined)e.textContent=x;return e},a=el('article'),dua=el('div','dua'),f=el('canvas'),g=el('canvas'),ck=cocokKah(sama),ketSama=ck==='sama'?`, cocok dengan scan 1 di ${persen(sama.luas)} bagian`:ck?`, ${ck==='ragu'?'belum pasti cocok':'belum cocok'} dengan scan 1`:'';
  f.width=540;f.height=720;f.setAttribute('role','img');g.setAttribute('role','img');f.setAttribute('aria-label','Foto jari');g.setAttribute('aria-label','Garis yang terbaca');lukisFoto(f,c.f);Alir.lukis(g,h);
  a.append(el('h2','',`Scan ${no}${ketSama}`));for(const[j,k,x]of[['Foto',c.nama[0].toUpperCase()+c.nama.slice(1),f],['Garis terbaca',tulisBagian('Pusat',v.pusat),g]]){const s=el('section');s.append(el('p','',j),el('p','redup',k),x);dua.append(s)}
  a.append(dua,el('p','',`Pola: ${namaPola(v)}.`),el('p','redup',`${tulisBagian('Seluruh jari',v.seluruh)}.`),el('p','redup',`${ket.contoh?'Contoh buatan komputer.':ket.berkas?`${ket.foto[0].toUpperCase()+ket.foto.slice(1)}, lebar jari ${ket.px} piksel.`:`Kamera ${ket.info}, lebar jari ${ket.px} piksel, kilat ${ket.kilat}, ${ket.foto}.`} Tajam ${(ket.tajam||0).toFixed(1)}, lubang ${persen(v.lubang)}.${ket.lama?` Kumpul ${(ket.lama/1000).toFixed(1)} detik.`:''} Olah ${(ket.olah/1000).toFixed(1)} detik.`));
  if(no===1)$('daftar').replaceChildren();$('daftar').prepend(a);scan.push({h,v,f,g,ket,nama:c.nama,ketSama});
  $('capHasil').textContent=ket.contoh?'Contoh buatan komputer, bukan jari asli':'Hasil scan';
  const lolos='Garisnya terbaca';$('putusan').textContent=!v.lolos?'Belum lolos, pusat polanya belum terbaca':ck==='sama'?`${lolos}, dan cocok dengan scan pertama`:ck==='beda'?`${lolos}, tapi belum cocok dengan scan pertama`:ck==='ragu'?`${lolos}, kecocokannya belum pasti`:pasti(v)?'Garis dan pusat polanya terbaca':'Garisnya terbaca, polanya belum pasti';
  $('ketPutusan').textContent=!v.lolos?(ket.berkas?'Foto lebih dekat ke perut jari, kilat nyala, dan ketuk bagian tengah jari supaya fokusnya di situ.':'Coba tombol Foto pakai kamera HP: dekatkan ke perut jari, kilat nyala, ketuk bagian tengah jari.'):ck==='sama'?`Garisnya bertemu di ${persen(sama.luas)} bagian jari. Jari yang berbeda biasanya di bawah 15%.`:ck?'Pastikan jarinya sama dan seluruh ujungnya kelihatan.':!pasti(v)?'Garis samar di dekat pusat bisa menyembunyikan lekukan kecil. Scan lagi dengan fokus di tengah jari.':'Scan jari yang sama sekali lagi untuk melihat hasilnya cocok atau tidak.';
  $('lagi').hidden=no>=4;$('lagi').textContent=ket.berkas?'Scan jari ini lewat halaman':'Scan jari ini lagi';$('putar').hidden=!ket.berkas;siapkanBagi();ke('hasil');$('putusan').focus({preventScroll:true})}

// ---- gambar perbandingan: satu baris per scan ----
function siapkanBagi(){const TT=836,tinggi=180+scan.length*TT+90,[k,x]=kanvas(1080,tinggi);x.fillStyle='#070608';x.fillRect(0,0,1080,tinggi);const t=(s,a,b,u,w,f='Figtree,system-ui,sans-serif',m=1000)=>{x.font=`${u}px ${f}`;x.fillStyle=w;x.fillText(s,a,b,m)},J='Marcellus,Georgia,serif';
  t($('putusan').textContent,40,86,50,'#f6e9cd',J);t($('capHasil').textContent+' · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),40,134,28,'#b8ad9b');
  scan.forEach((s,i)=>{const y=180+i*TT;t(`Scan ${i+1}${s.ketSama}`,40,y+10,32,'#f1eadd');t(`Dari ${s.nama}`,40,y+54,26,'#b8ad9b',undefined,490);t(tulisBagian('Pusat',s.v.pusat),550,y+54,26,'#dcb877',undefined,490);x.drawImage(s.f,40,y+72,490,653);x.drawImage(s.g,550,y+72,490,653);t(`Pola: ${namaPola(s.v)}.`,40,y+762,26,'#f1eadd');t(`${tulisBagian('Seluruh jari',s.v.seluruh)}.`,40,y+796,24,'#b8ad9b')});
  const e=scan[scan.length-1].ket;t('Hitam = terbaca jelas, jingga = samar, kosong = tidak terbaca.',40,tinggi-56,24,'#b8ad9b');t(e.contoh?'Contoh buatan komputer.':`${e.berkas?e.foto:`Kamera ${e.info}, kilat ${e.kilat}, ${e.foto}`}, lebar jari ${e.px} piksel, tajam ${(e.tajam||0).toFixed(1)}.`,40,tinggi-22,24,'#b8ad9b');
  gambarBagi=null;$('bagi').disabled=$('simpan').disabled=true;k.toBlob(b=>{gambarBagi=b&&new File([b],'perbandingan-scan-jari.jpg',{type:'image/jpeg'});$('simpan').disabled=!b;let ok=false;try{ok=!!b&&!!navigator.canShare?.({files:[gambarBagi]})}catch{}$('bagi').hidden=!ok;$('bagi').disabled=!ok},'image/jpeg',.92)}
$('bagi').onclick=async()=>{try{await navigator.share({files:[gambarBagi],title:'Perbandingan scan jari'})}catch(e){if(e.name!=='AbortError')pesan('Belum bisa dibagikan. Pakai Simpan gambar.')}};
$('simpan').onclick=()=>{const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(gambarBagi),download:gambarBagi.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);pesan('Gambar tersimpan di folder Unduhan.')};

// ---- contoh: sidik jari buatan, kamera tiruan yang berbintik, bergoyang, dan fokusnya hilang timbul ----
let mode='kamera';
async function contoh(){mode='contoh';ke('olah');const nomor=++urut;tulis('ketOlah','Menyaring rekaman contoh…');$('maju').style.transform='scaleX(0)';
  try{const g=new Image();g.src='contoh.jpg';await g.decode();const[sk,sx]=kanvas(250,333,{willReadFrequently:true}),T={G:Gerbang.baru()},q=()=>Math.random()-.5,miring=q()*.16,besar=.74*(1+q()*.08),x0=q()*10,y0=q()*10;let a=0,b=0,va=0,vb=0,fk=Math.random()*3;
    for(let i=0;i<150&&nomor===urut;i++){va=.7*va+q()*3;vb=.7*vb+q()*3;a+=va-.05*a;b+=vb-.05*b;fk=Math.max(0,Math.min(3.2,fk+q()*1.6));
      sx.setTransform(1,0,0,1,0,0);sx.fillStyle='#222';sx.fillRect(0,0,250,333);sx.filter=`blur(${Math.max(.3,fk).toFixed(2)}px)`;sx.translate(125+a+x0,166+b+y0);sx.rotate(miring+Math.sin(i/7)*.02);sx.scale(besar,besar);sx.drawImage(g,-180,-240);sx.filter='none';
      const m=sx.getImageData(0,0,250,333),d=m.data;for(let j=0;j<d.length;j+=4){const e=(Math.random()+Math.random()+Math.random()-1.5)*26;d[j]+=e;d[j+1]+=e;d[j+2]+=e}sx.putImageData(m,0,0);
      const r=periksa(T,sk,250,333,null,i*150);$('maju').style.transform=`scaleX(${r.maju})`;if(r.siap)return await olah(T,{contoh:true,lama:i*150});if(i%3===2)await tidur(0)}
    if(nomor===urut)tolak(T,{contoh:true})
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Contoh gagal dibuka.')}}}

// ---- tombol ----
$('putar').onclick=()=>{if(!berkas)return;scan.pop();$('daftar').firstElementChild?.remove();dariBerkas(berkas.blob,(berkas.putar+1)%4)};
for(const id of['kameraHp','kameraHp2','galeri'])$(id).onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(id!=='kameraHp2'){if(!$('setuju').checked){$('salah').textContent='Centang persetujuannya dulu, ya.';$('setuju').focus();return}scan=[]}$('salah').textContent='';mode='kamera';dariBerkas(f)};
// persetujuan dulu, baru kamera HP terbuka
for(const id of['kameraHp','galeri'])$(id).onclick=e=>{if(!$('setuju').checked){e.preventDefault();$('salah').textContent='Centang persetujuannya dulu, ya.';$('setuju').focus()}};
const ulang=()=>mode==='contoh'?contoh():buka();
$('mulai').onclick=()=>{if(!$('setuju').checked){$('salah').textContent='Centang persetujuannya dulu, ya.';$('setuju').focus();return}$('salah').textContent='';scan=[];mode='kamera';buka()};
$('setuju').onchange=()=>$('salah').textContent='';
$('contoh').onclick=$('contoh2').onclick=()=>{scan=[];contoh()};
$('cobaLagi').onclick=()=>{mode='kamera';buka()};$('batal').onclick=$('awalTolak').onclick=()=>ke('awal');$('lagi').onclick=$('ulangTolak').onclick=ulang;$('ganti').onclick=()=>{scan=[];$('daftar').replaceChildren();gambarBagi=null;ke('awal')};
$('kilat').onclick=()=>{S.kilat=!S.kilat;atur()};$('zoom').onclick=()=>{S.zoom={3:2,2:1,1:3}[S.zoom];atur()};
$('bingkai').onclick=e=>{const v=$('video');if(!v.videoWidth)return;const b=$('bingkai').getBoundingClientRect(),c=potong();atur({x:(c.x+(e.clientX-b.left)/b.width*c.w)/v.videoWidth,y:(c.y+(e.clientY-b.top)/b.height*c.h)/v.videoHeight})};
document.addEventListener('visibilitychange',()=>{if(S.layar!=='kamera')return;if(document.hidden)tutup();else buka()});
}
