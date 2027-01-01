// Halaman uji versi 2: gambar disaring gerbang mutu, hanya yang tajam digabung, hasil yang kurang jelas ditolak, dan scan berulang dibandingkan. Tidak ada kode pengiriman; rekaman hanya ada di memori halaman.
{
const $=id=>document.getElementById(id),tidur=ms=>new Promise(r=>setTimeout(r,ms)),JW=540,JH=720,BATAS=32000;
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
let coba=0;const KATA={gelap:()=>$('kilat').hidden||S.kilat?'Terlalu gelap. Cari tempat terang.':'Terlalu gelap. Nyalakan kilat.',tiada:()=>'Arahkan kamera ke ujung jari',jauh:()=>'Dekatkan sedikit',silau:()=>'Terlalu silau. Miringkan jari sedikit.',goyang:()=>'Tahan diam',buram:()=>'Belum fokus. Jauhkan HP sedikit demi sedikit.'};
const bingkaiBaru=v=>new Promise(r=>{let s=false;const f=()=>{if(!s){s=true;r()}};v.requestVideoFrameCallback?.(f);setTimeout(f,v.requestVideoFrameCallback?250:60)});
// satu gambar dari sumber mana pun (kamera atau contoh) yang sudah dilukis di jx
function periksa(T,kini){kx.imageSmoothingQuality='high';kx.drawImage(jx.canvas,0,0,360,480);const d=kx.getImageData(0,0,360,480).data,r=T.G.masuk(d,()=>({d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH}),kini);
  // pembanding "satu gambar": seperti aplikasi sekarang, gambar pertama yang dinilai cukup, atau yang terbaik sejauh ini
  if(r.kulit>=.5&&r.terang>=45&&!(T.lama?.m>=Inti.OTOMATIS)&&r.garis>(T.lama?.m??-1))T.lama={m:r.garis,f:{d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH}};
  if(r.kulit>=.5&&(!T.best||r.tajam>T.best))T.best=r.tajam;return r}
async function pantau(p){const v=$('video'),T={G:Gerbang.baru()},t0=performance.now();let ganti=0,buram=0,sapu=false,lalu=t0;tulis('hitung','');
  const ambil=async()=>{await bingkaiBaru(v);if(p!==putaran||!v.videoWidth)return null;const c=potong();jx.imageSmoothingQuality='high';jx.drawImage(v,c.x,c.y,c.w,c.h,0,0,JW,JH);return periksa(T,performance.now()-t0)};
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
async function fotoPenuh(p){if(!window.ImageCapture||!trek)return{ket:'foto penuh tidak tersedia'};const v=$('video'),c=potong(),VL=Math.max(v.videoWidth,v.videoHeight);let bmp=null;
  try{const ic=new ImageCapture(trek),k=await batas(ic.getPhotoCapabilities(),1500),mw=k.imageWidth?.max||0,mh=k.imageHeight?.max||0;if(!mw)return{ket:"foto penuh tidak tersedia"};if(Math.max(mw,mh)<VL*1.2)return{ket:`foto penuh tidak lebih besar (${mw}x${mh})`};
    const s=Math.min(1,4640/Math.max(mw,mh));let b;try{b=await batas(ic.takePhoto({imageWidth:Math.round(mw*s),imageHeight:Math.round(mh*s)}),5000)}catch(e){if(e.message==='lama')throw e;b=await batas(ic.takePhoto(),5000)}
    if(p!==putaran)return{};bmp=await createImageBitmap(b);const w=bmp.width,h=bmp.height,z=Math.max(w,h)/VL;if((w>h)!==(v.videoWidth>v.videoHeight))return{ket:'foto penuh arahnya berbeda'};const cw=Math.min(w,h*3/4,c.w*z),ch=cw*4/3;
    jx.imageSmoothingQuality='high';jx.drawImage(bmp,(w-cw)/2,(h-ch)/2,cw,ch,0,0,JW,JH);const f={d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH},m=Gerbang.nilai(kecilkan(f));
    return{f:m.kulit>=.5&&m.terang>=45&&m.silau<=8&&m.tajam>=Gerbang.CUKUP?f:null,ket:`foto penuh ${w}x${h}, tajam ${m.tajam.toFixed(1)}`}
  }catch{return{ket:'foto penuh gagal diambil'}}finally{bmp?.close?.()}}
const ketKamera=lama=>{const v=$('video');return{info:`${v.videoWidth}x${v.videoHeight}`,lebar:Math.round(potong().w),lama,kilat:adaKilat(bisa)?S.kilat?'nyala':'mati':'tidak bisa'}};
async function selesaiKumpul(p,T,lama){const ket=ketKamera(lama);tulis('arahan','Satu foto lagi, tahan diam');const f=await fotoPenuh(p);if(p!==putaran)return;navigator.vibrate?.(60);await olah(T,{...ket,foto:f.ket},f.f,p)}

// ---- dua hasil dari rekaman yang sama ----
const kecilkan=(f,b)=>{jx.putImageData(new ImageData(f.d,f.w,f.h),0,0);kx.fillStyle='#000';kx.fillRect(0,0,360,480);kx.imageSmoothingQuality='high';const z=JW/360;b?kx.drawImage(jx.canvas,b.x*z,b.y*z,b.w*z,b.h*z,0,0,360,480):kx.drawImage(jx.canvas,0,0,360,480);return kx.getImageData(0,0,360,480).data};
const NAMA={busur:'busur',kiri:'sangkutan',kanan:'sangkutan',sangkutan:'sangkutan',lingkaran:'lingkaran'};
function telaah(f,b){const d=kecilkan(f,b),g=Garis.bersih(d),a=Pola.baca(d),c=Pola.baca(Garis.rgba(g));return{g,luas:g.luas,pola:g.luas<.35?null:NAMA[Pola.dekat(a.jenis?a:c)],pasti:Pola.pasti(a,c)&&g.luas>.5}}
let urut=0;
async function olah(T,ket,foto,p){const nomor=++urut;ke('olah');const maju=n=>$('maju').style.transform=`scaleX(${n})`,F=T.G.ambil();if(foto)F.push(foto);maju(0);tulis('ketOlah',`Menggabungkan ${F.length} gambar tajam…`);await tidur(40);const t0=performance.now();
  try{const luas=d=>Garis.bersih(kecilkan({d,w:JW,h:JH})).luas;let G=await Gabung.gabung(F,{maks:13,jeda:()=>tidur(0),kabar:maju,luas});if(nomor!==urut)return;
    if(foto&&luas(foto.d)>luas(G.d)+.02)G={...G,d:foto.d,sendiri:true,penuh:true};
    const b=Garis.bingkai(kecilkan(G)),B=telaah(G,b);ket={...ket,olah:performance.now()-t0,tajam:T.best,terpakai:G.dipakai};
    if(B.luas<Gerbang.LULUS){T.hasil=G;T.luas=B.luas;if(!ket.contoh&&++coba<2&&p===putaran&&trek){ke('kamera');pesan('Masih kurang jelas. Sekali lagi, ya.');atur();return pantau(p)}return tolak(T,ket)}
    const L=telaah(T.lama?.f||F[0],b);let sama=null;if(scan.length){tulis('ketOlah','Membandingkan dengan scan pertama…');await tidur(40);sama=(await Cocok.banding(scan[0].B.g,B.g,()=>tidur(0))).sama;if(nomor!==urut)return}
    tampil(T.lama?.f||F[0],G,L,B,b,ket,sama)
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Gambar gagal diolah. Coba scan lagi.')}}}
const SARAN={gelap:'Gambarnya terlalu gelap. Nyalakan kilat atau pindah ke tempat terang.',jauh:'Jarinya terlalu kecil di layar. Dekatkan sampai memenuhi oval, atau naikkan zoom.',silau:'Cahayanya memantul di jari. Lap jari sampai kering, lalu miringkan sedikit.',goyang:'Tangannya banyak bergerak. Sandarkan jari dan HP di meja.',buram:'Kameranya tidak mendapat fokus. Jauhkan HP sekitar 10 cm dari jari, pakai zoom 3x, lalu ketuk jari di layar. Lap juga lensanya.'};
function tolak(T,ket){const sebab=T.G.utama(),h=T.G.hitung;ke('tolak');$('saran').textContent=SARAN[h[sebab]?sebab:'jauh'];const g=T.hasil||T.G.ambil()[0]||T.lama?.f;$('fTolak').hidden=!g;if(g)lukisFoto($('fTolak'),g,null);
  $('rinciTolak').textContent=`${h.lolos} dari ${h.semua} gambar lolos. Ditolak karena buram ${h.buram}, goyang ${h.goyang}, silau ${h.silau}, gelap ${h.gelap}, kejauhan ${h.jauh}. Tajam terbaik ${(T.best||0).toFixed(1)}, perlu ${Gerbang.TAJAM}.${T.luas!==undefined?` Garis terbaca ${Math.round(T.luas*100)}%, perlu ${Gerbang.LULUS*100}%.`:''} ${ket.info?`Kamera ${ket.info}, bagian jari ${ket.lebar} piksel, kilat ${ket.kilat}. ${ket.foto||''}`:''}`;$('judulTolak').focus({preventScroll:true})}
function lukisFoto(k,o,b){jx.putImageData(new ImageData(o.d,o.w,o.h),0,0);const z=JW/360,q=b||{x:0,y:0,w:360,h:480},c=k.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,480,640);c.imageSmoothingQuality='high';c.drawImage(jx.canvas,(q.x+q.w/12)*z,(q.y+q.h/12)*z,q.w*z*5/6,q.h*z*5/6,0,0,480,640)}
const persen=x=>Math.round(x*100)+'%',pola=x=>x.pola?`${x.pasti?'':'mirip '}${x.pola}`:'belum terbaca';
function tampil(f,G,L,B,b,ket,sama){const no=scan.length+1,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},a=el('article'),dua=el('div','dua'),K={};
  a.append(el('h2','',`Scan ${no}${sama===null?'':`, ${persen(sama)} sama dengan scan 1`}`));
  for(const[x,judul,ketr,o,h]of[['L','Satu gambar','Tanpa penyaring',f,L],['B','Disaring dan digabung',G.penuh?'Foto penuh':G.sendiri?'Gambar tertajam':`${G.dipakai} gambar tajam`,G,B]]){const s=el('section'),g=el('canvas'),p=el('canvas');g.width=p.width=480;g.height=p.height=640;g.setAttribute('role','img');p.setAttribute('role','img');g.setAttribute('aria-label','Garis hitam putih, '+judul);p.setAttribute('aria-label','Foto, '+judul);
    Garis.lukis(g.getContext('2d'),h.g,[180,240],300);lukisFoto(p,o,b);s.append(el('p','',judul),el('p','redup',ketr),el('p','angka',persen(h.luas)),g,p);dua.append(s);K[x]=g}
  a.append(dua,el('p','redup',`Pola: ${pola(L)} dan ${pola(B)}. ${ket.contoh?'Contoh buatan komputer.':`Kamera ${ket.info}, bagian jari ${ket.lebar} piksel, kilat ${ket.kilat}, ${ket.foto}.`} Tajam ${(ket.tajam||0).toFixed(1)}. Kumpul ${(ket.lama/1000).toFixed(1)} detik, olah ${(ket.olah/1000).toFixed(1)} detik.`));
  if(no===1)$('daftar').replaceChildren();$('daftar').prepend(a);scan.push({L,B,K,sama,ket,nama:G.penuh?'foto penuh':`${G.dipakai} gambar`});
  $('capHasil').textContent=ket.contoh?'Contoh buatan komputer, bukan jari asli':'Hasil scan';
  $('putusan').textContent=sama===null?no===1?'Lolos, garisnya jelas':'Belum bisa dibandingkan':sama>=.75?`Konsisten, ${persen(sama)} garisnya sama`:sama>=.4?`Sebagian sama, ${persen(sama)}`:'Berbeda dari scan pertama';
  $('ketPutusan').textContent=sama===null?'Scan jari yang sama sekali lagi untuk melihat hasilnya konsisten atau tidak.':sama>=.75?`Pola scan 1: ${pola(scan[0].B)}. Pola scan ${no}: ${pola(B)}.`:'Pastikan jarinya sama dan posisinya mirip: ujung jari ke atas, memenuhi oval.';
  $('lagi').hidden=no>=4;siapkanBagi();ke('hasil');$('putusan').focus({preventScroll:true})}

// ---- gambar perbandingan: satu baris per scan ----
function siapkanBagi(){const TT=640,tinggi=190+scan.length*TT+70,[k,x]=kanvas(1080,tinggi);x.fillStyle='#070608';x.fillRect(0,0,1080,tinggi);const t=(s,a,b,u,w,f='Figtree,system-ui,sans-serif',m=1000)=>{x.font=`${u}px ${f}`;x.fillStyle=w;x.fillText(s,a,b,m)},J='Marcellus,Georgia,serif';
  t($('putusan').textContent,40,86,54,'#f6e9cd',J);t($('capHasil').textContent+' · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),40,134,28,'#b8ad9b');
  scan.forEach((s,i)=>{const y=190+i*TT;t(`Scan ${i+1}${s.sama===null?'':`, ${persen(s.sama)} sama dengan scan 1`}`,40,y+10,32,'#f1eadd');t(`Satu gambar: ${persen(s.L.luas)} terbaca`,40,y+56,28,'#b8ad9b',undefined,490);t(`Disaring, ${s.nama}: ${persen(s.B.luas)} terbaca`,550,y+56,28,'#dcb877',undefined,490);x.drawImage(s.K.L,0,60,480,520,40,y+74,490,531);x.drawImage(s.K.B,0,60,480,520,550,y+74,490,531)});
  const e=scan[scan.length-1].ket;t(e.contoh?'Contoh buatan komputer.':`Kamera ${e.info}, bagian jari ${e.lebar} piksel, kilat ${e.kilat}, ${e.foto}.`,40,tinggi-28,24,'#b8ad9b');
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
      jx.imageSmoothingQuality='high';jx.drawImage(sk,0,0,JW,JH);const r=periksa(T,i*150);$('maju').style.transform=`scaleX(${r.maju})`;if(r.siap)return await olah(T,{contoh:true,lama:i*150});if(i%3===2)await tidur(0)}
    if(nomor===urut)tolak(T,{contoh:true})
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Contoh gagal dibuka.')}}}

// ---- tombol ----
const ulang=()=>mode==='contoh'?contoh():buka();
$('mulai').onclick=()=>{if(!$('setuju').checked){$('salah').textContent='Centang persetujuannya dulu, ya.';$('setuju').focus();return}$('salah').textContent='';scan=[];mode='kamera';buka()};
$('setuju').onchange=()=>$('salah').textContent='';
$('contoh').onclick=$('contoh2').onclick=()=>{scan=[];contoh()};
$('cobaLagi').onclick=()=>{mode='kamera';buka()};$('batal').onclick=$('awalTolak').onclick=()=>ke('awal');$('lagi').onclick=$('ulangTolak').onclick=ulang;$('ganti').onclick=()=>{scan=[];$('daftar').replaceChildren();gambarBagi=null;ke('awal')};
$('kilat').onclick=()=>{S.kilat=!S.kilat;atur()};$('zoom').onclick=()=>{S.zoom={3:2,2:1,1:3}[S.zoom];atur()};
$('bingkai').onclick=e=>{const v=$('video');if(!v.videoWidth)return;const b=$('bingkai').getBoundingClientRect(),c=potong();atur({x:(c.x+(e.clientX-b.left)/b.width*c.w)/v.videoWidth,y:(c.y+(e.clientY-b.top)/b.height*c.h)/v.videoHeight})};
document.addEventListener('visibilitychange',()=>{if(S.layar!=='kamera')return;if(document.hidden)tutup();else buka()});
}
