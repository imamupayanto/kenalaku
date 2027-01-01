// Halaman uji: satu rekaman dua detik -> cara lama (satu bingkai) dan cara baru (gabungan). Tidak ada kode pengiriman; rekaman hanya ada di memori halaman.
{
const $=id=>document.getElementById(id),tidur=ms=>new Promise(r=>setTimeout(r,ms)),JW=540,JH=720,MAKS=24,LAMA=2200;
const S={kilat:true,zoom:3,layar:'awal'};let arus=null,trek=null,bisa={},digital=1,putaran=0,sibuk=false,tp,gambarBagi=null;
const pesan=t=>{$('pesan').textContent=t;$('pesan').hidden=false;clearTimeout(tp);tp=setTimeout(()=>$('pesan').hidden=true,4500)};
const ke=l=>{if(l!=='kamera')tutup();S.layar=l;document.querySelectorAll('.layar').forEach(m=>m.hidden=m.id!==l);scrollTo(0,0)};
const kanvas=(w,h,o)=>{const k=Object.assign(document.createElement('canvas'),{width:w,height:h});return[k,k.getContext('2d',o)]};
const[,kx]=kanvas(360,480,{willReadFrequently:true}),[,jx]=kanvas(JW,JH,{willReadFrequently:true}),cincin=n=>$('cincin').style.strokeDasharray=`${n} 100`;
const tulis=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};

// ---- kamera (dari halaman foto jari yang sudah jalan di HP) ----
const adaKilat=c=>c.torch===true||Array.isArray(c.torch)&&c.torch.includes(true);
function tutup(){putaran++;sibuk=false;arus?.getTracks().forEach(t=>t.stop());arus=trek=null;$('video').srcObject=null}
async function nyalakan(v){arus?.getTracks().forEach(t=>t.stop());const p=putaran,a=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:3840},height:{ideal:2160},...v}});if(p!==putaran){a.getTracks().forEach(t=>t.stop());return}
  arus=a;trek=arus.getVideoTracks()[0];$('video').srcObject=arus;await $('video').play().catch(()=>{});for(let i=0;i<12&&p===putaran;i++){bisa=trek.getCapabilities?.()||{};if(bisa.torch!==undefined||bisa.zoom)break;await tidur(100)}}
async function atur(titik){if(!trek)return;const z=Inti.aturZoom(S.zoom,bisa.zoom),s={};digital=z.digital;
  if(adaKilat(bisa))s.torch=S.kilat;if(z.nilai!==null)s.zoom=z.nilai;
  if(titik&&bisa.focusMode?.includes('single-shot')){s.focusMode='single-shot';s.pointsOfInterest=[titik]}else if(bisa.focusMode?.includes('continuous'))s.focusMode='continuous';
  const t=trek,pasang=x=>t.applyConstraints({advanced:[x]});
  try{if(Object.keys(s).length)await pasang(s)}catch{const{pointsOfInterest,...aman}=s;try{await pasang(aman)}catch{if(s.zoom)try{await pasang(s.torch===undefined?{zoom:s.zoom}:{zoom:s.zoom,torch:s.torch})}catch{digital=S.zoom;if(s.torch!==undefined)await pasang({torch:s.torch}).catch(()=>{})}}}
  $('video').style.transform=digital>1?`scale(${digital})`:'';const k=adaKilat(bisa),n=trek?.getSettings?.()||{};
  $('kilat').hidden=!k;$('kilat').setAttribute('aria-pressed',S.kilat);$('kilat').textContent=S.kilat?'Kilat nyala':'Kilat mati';$('zoom').textContent=`Zoom ${S.zoom}x`;
  $('alat').textContent=!k?'Kilat tidak bisa dinyalakan dari browser ini. Cari tempat terang, atau sorot dengan senter lain.':S.kilat&&n.torch===false?'Kilat belum menyala. Ketuk tombol Kilat dua kali.':'Belum tajam? Ketuk ujung jari di layar. Tombol emas untuk merekam sendiri.'}
async function buka(){
  if(!navigator.mediaDevices?.getUserMedia)return gagal('Browser ini tidak bisa membuka kamera di dalam halaman.');
  ke('kamera');tulis('arahan','Membuka kamera…');$('alat').textContent='';cincin(0);const p=++putaran;
  try{await nyalakan({facingMode:{ideal:'environment'}});if(p!==putaran)return;
    if(!adaKilat(bisa)){const satu=trek.getSettings?.().deviceId,lain=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='videoinput'&&d.deviceId&&d.deviceId!==satu&&/back|rear|belakang/i.test(d.label)).sort((a,b)=>a.label.localeCompare(b.label,'en',{numeric:true})).slice(0,3);
      for(const d of lain){if(p!==putaran)return;try{await nyalakan({deviceId:{exact:d.deviceId}})}catch{continue}if(p!==putaran)return;if(adaKilat(bisa))break}
      if(lain.length&&!adaKilat(bisa))await nyalakan(satu?{deviceId:{exact:satu}}:{facingMode:{ideal:'environment'}});if(p!==putaran)return}
    await atur();if(p!==putaran)return;trek.onended=()=>{if(S.layar==='kamera')gagal('Kamera terputus.')};sibuk=false;pantau(p)
  }catch(e){if(p!==putaran)return;gagal(e?.name==='NotAllowedError'?'Izin kamera belum diberikan.':e?.name==='NotReadableError'?'Kamera sedang dipakai aplikasi lain.':'Kamera di halaman ini tidak bisa dibuka.')}}
function gagal(t){$('sebab').textContent=t;ke('tanpa')}
const potong=()=>{const v=$('video');return Inti.potong(v.videoWidth,v.videoHeight,digital)};

// ---- arahan sebelum merekam ----
let lalu=null;const gerak=d=>{const n=[];for(let y=120;y<360;y+=12)for(let x=90;x<270;x+=12)n.push(d[(y*360+x)*4+1]);const g=lalu?n.reduce((a,x,i)=>a+Math.abs(x-lalu[i]),0)/n.length:99;lalu=n;return g};
async function pantau(p){let tahan=0,sejak=0;lalu=null;
  while(p===putaran&&!sibuk){const v=$('video');
    if(v.videoWidth){const c=potong();kx.drawImage(v,c.x,c.y,c.w,c.h,0,0,360,480);const d=kx.getImageData(0,0,360,480).data,m=Inti.nilai(d,360,480),g=gerak(d),ada=m.kulit>.5;let kata,siap=false;
      if(m.status==='gelap')kata=$('kilat').hidden||S.kilat?'Terlalu gelap. Cari tempat terang.':'Terlalu gelap. Nyalakan kilat.';
      else if(m.kulit<.25)kata='Arahkan ke ujung jari';
      else if(!ada)kata='Dekatkan sedikit, penuhi oval';
      else if(m.status==='silau')kata='Terlalu silau. Jauhkan atau miringkan sedikit.';
      else if(m.garis<12)kata='Belum tajam. Maju mundurkan HP pelan-pelan.';
      else if(g>26)kata='Tahan diam';
      else{siap=true;kata='Bagus, tahan diam'}
      tahan=siap?tahan+1:0;// kamera lemah: garis bisa belum tampak di satu gambar padahal tampak setelah digabung, jadi sesudah lima detik tetap direkam
      if(ada&&m.status!=='gelap'&&m.status!=='silau')sejak||=performance.now();else sejak=0;tulis('arahan',kata);cincin(ada?Math.min(100,m.garis*1.8):0);if(tahan>=4||sejak&&performance.now()-sejak>5000)return rekam(p)}
    await tidur(180)}}

// ---- rekam sekitar dua detik ----
const bingkaiBaru=v=>new Promise(r=>{let s=false;const f=()=>{if(!s){s=true;r()}};v.requestVideoFrameCallback?.(f);setTimeout(f,v.requestVideoFrameCallback?250:60)});
async function rekam(p=putaran){const v=$('video');if(sibuk||!v.videoWidth)return;sibuk=true;tulis('arahan','Merekam… jangan bergerak');cincin(0);
  const F=[],t0=performance.now(),c=potong(),info=`${v.videoWidth}x${v.videoHeight}`,lebar=Math.round(c.w);let t=0;
  while(p===putaran&&F.length<MAKS&&((t=performance.now()-t0)<LAMA||F.length<6&&t<6000)){const mulai=performance.now();await bingkaiBaru(v);if(p!==putaran)return;
    jx.drawImage(v,c.x,c.y,c.w,c.h,0,0,JW,JH);F.push({d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH});cincin(Math.min(100,Math.max(F.length/MAKS,t/LAMA)*100));await tidur(Math.max(0,LAMA/MAKS-(performance.now()-mulai)))}
  if(p!==putaran)return;if(F.length<2){sibuk=false;return pantau(p)}
  navigator.vibrate?.(60);await olah(F,{info,lebar,lama:Math.round(performance.now()-t0),kilat:adaKilat(bisa)?S.kilat?'nyala':'mati':'tidak bisa'})}

// ---- dua hasil dari rekaman yang sama ----
const kecilkan=(f,b)=>{jx.putImageData(new ImageData(f.d,f.w,f.h),0,0);kx.fillStyle='#000';kx.fillRect(0,0,360,480);kx.imageSmoothingQuality='high';const z=JW/360;b?kx.drawImage(jx.canvas,b.x*z,b.y*z,b.w*z,b.h*z,0,0,360,480):kx.drawImage(jx.canvas,0,0,360,480);return kx.getImageData(0,0,360,480).data};
const NAMA={busur:'busur',kiri:'sangkutan',kanan:'sangkutan',sangkutan:'sangkutan',lingkaran:'lingkaran'};
function telaah(f,b){const d=kecilkan(f,b),g=Garis.bersih(d),a=Pola.baca(d),c=Pola.baca(Garis.rgba(g));return{g,luas:g.luas,pola:g.luas<.35?null:NAMA[Pola.dekat(a.jenis?a:c)],pasti:Pola.pasti(a,c)&&g.luas>.5}}
async function olah(F,ket){const nomor=++urut;ke('olah');const maju=n=>$('maju').style.transform=`scaleX(${n})`;maju(0);tulis('ketOlah',`Menggabungkan ${F.length} gambar…`);await tidur(40);const t0=performance.now();
  try{
    // cara lama: bingkai paling tajam dari lima yang pertama, sama seperti aplikasi sekarang
    let lama=null;for(const f of F.slice(0,5)){const m=Inti.nilai(kecilkan(f),360,480);if(!lama||m.garis>lama.m)lama={m:m.garis,f};await tidur(0)}
    const luas=d=>Garis.bersih(kecilkan({d,w:JW,h:JH})).luas,G=await Gabung.gabung(F,{jeda:()=>tidur(0),kabar:maju,luas});if(nomor!==urut)return;
    const b=Garis.bingkai(kecilkan(G)),L=telaah(lama.f,b),B=telaah(G,b);
    tampil(lama.f,G,L,B,b,{...ket,olah:performance.now()-t0})
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Rekaman gagal diolah. Coba scan lagi.')}}}
let urut=0;
function tampil(f,G,L,B,b,ket){const l=Math.round(L.luas*100),n=Math.round(B.luas*100),s=n-l,z=JW/360;
  for(const[x,o,h]of[['Lama',f,L],['Baru',G,B]]){Garis.lukis($('g'+x).getContext('2d'),h.g,[180,240],300);
    jx.putImageData(new ImageData(o.d,o.w,o.h),0,0);const q=b||{x:0,y:0,w:360,h:480},c=$('f'+x).getContext('2d');c.fillStyle='#000';c.fillRect(0,0,480,640);c.imageSmoothingQuality='high';c.drawImage(jx.canvas,(q.x+q.w/12)*z,(q.y+q.h/12)*z,q.w*z*5/6,q.h*z*5/6,0,0,480,640);tulis('a'+x,Math.round(h.luas*100)+'%')}
  const pola=x=>x.pola?`${x.pasti?'':'mirip '}${x.pola}`:'belum terbaca';
  $('capHasil').textContent=ket.contoh?'Contoh buatan komputer, bukan jari asli':'Hasil scan';
  $('putusan').textContent=n<25&&l<25?'Dua-duanya belum terbaca':s>=5?'Cara baru lebih jelas':s<=-5?'Cara lama lebih jelas kali ini':'Hasilnya kurang lebih sama';
  $('ketPutusan').textContent=n<25&&l<25?'Nyalakan kilat, lalu maju mundurkan HP sampai garisnya tajam sebelum merekam.':`Pola cara lama: ${pola(L)}. Cara baru: ${pola(B)}.`;
  $('kBaru').textContent=G.sendiri?'Satu foto tertajam':`Gabungan ${G.dipakai} gambar`;
  $('rinci').textContent=`${ket.contoh?'Contoh':`Kamera ${ket.info}, bagian jari ${ket.lebar} piksel, kilat ${ket.kilat}`}. ${G.direkam} gambar direkam dalam ${(ket.lama/1000).toFixed(1)} detik, ${G.sendiri?'gabungannya tidak lebih baik jadi tidak dipakai':`${G.dipakai} dipakai`}, diolah ${(ket.olah/1000).toFixed(1)} detik.`;
  siapkanBagi();ke('hasil');$('putusan').focus({preventScroll:true})}

// ---- gambar perbandingan ----
function siapkanBagi(){const[k,x]=kanvas(1080,1760);x.fillStyle='#070608';x.fillRect(0,0,1080,1760);const t=(s,a,b,u,w,f='Figtree,system-ui,sans-serif',m=1000)=>{x.font=`${u}px ${f}`;x.fillStyle=w;x.fillText(s,a,b,m)},J='Marcellus,Georgia,serif';
  t($('putusan').textContent,40,86,54,'#f6e9cd',J);t($('capHasil').textContent+' · '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),40,134,28,'#b8ad9b');
  ['Lama','Baru'].forEach((n,i)=>{const a=40+i*510,w=i?'#dcb877':'#f1eadd';t('Cara '+n.toLowerCase(),a,204,40,w,J,490);t($('a'+n).textContent,a,276,72,w,J,490);t(i?$('kBaru').textContent:'Satu foto',a+190,272,27,'#b8ad9b',undefined,300);x.drawImage($('g'+n),a,304,490,653);x.drawImage($('f'+n),a,975,490,653)});
  t('Angka = bagian jari yang garisnya terbaca HP.',40,1676,27,'#b8ad9b');t($('rinci').textContent,40,1716,24,'#b8ad9b');
  gambarBagi=null;$('bagi').disabled=$('simpan').disabled=true;k.toBlob(b=>{gambarBagi=b&&new File([b],'perbandingan-scan-jari.jpg',{type:'image/jpeg'});$('simpan').disabled=!b;let ok=false;try{ok=!!b&&!!navigator.canShare?.({files:[gambarBagi]})}catch{}$('bagi').hidden=!ok;$('bagi').disabled=!ok},'image/jpeg',.92)}
$('bagi').onclick=async()=>{try{await navigator.share({files:[gambarBagi],title:'Perbandingan scan jari'})}catch(e){if(e.name!=='AbortError')pesan('Belum bisa dibagikan. Pakai Simpan gambar.')}};
$('simpan').onclick=()=>{const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(gambarBagi),download:gambarBagi.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);pesan('Gambar tersimpan di folder Unduhan.')};

// ---- contoh: sidik jari buatan, direkam kamera tiruan yang berderau dan bergoyang ----
async function contoh(){ke('olah');const nomor=++urut;tulis('ketOlah','Membuat rekaman contoh…');$('maju').style.transform='scaleX(0)';
  try{const g=new Image();g.src='contoh.jpg';await g.decode();const[sk,sx]=kanvas(250,333,{willReadFrequently:true}),F=[];let a=0,b=0,va=0,vb=0;
    for(let i=0;i<MAKS;i++){va=.7*va+(Math.random()-.5)*3;vb=.7*vb+(Math.random()-.5)*3;a+=va-.05*a;b+=vb-.05*b;const r=Math.sin(i/7)*.02;
      sx.setTransform(1,0,0,1,0,0);sx.fillStyle='#222';sx.fillRect(0,0,250,333);sx.translate(125+a,166+b);sx.rotate(r);sx.scale(.74,.74);sx.drawImage(g,-180,-240);
      const m=sx.getImageData(0,0,250,333),d=m.data;for(let j=0;j<d.length;j+=4){const e=(Math.random()+Math.random()+Math.random()-1.5)*26;d[j]+=e;d[j+1]+=e;d[j+2]+=e}sx.putImageData(m,0,0);
      jx.imageSmoothingQuality='high';jx.drawImage(sk,0,0,JW,JH);F.push({d:jx.getImageData(0,0,JW,JH).data,w:JW,h:JH});if(i%4===3)await tidur(0)}
    if(nomor===urut)await olah(F,{contoh:true,lama:LAMA})
  }catch(e){console.error(e);if(nomor===urut){ke('awal');pesan('Contoh gagal dibuka.')}}}

// ---- tombol ----
let terakhirContoh=false;
$('mulai').onclick=()=>{if(!$('setuju').checked){$('salah').textContent='Centang persetujuannya dulu, ya.';$('setuju').focus();return}$('salah').textContent='';terakhirContoh=false;buka()};
$('setuju').onchange=()=>$('salah').textContent='';
$('contoh').onclick=$('contoh2').onclick=()=>{terakhirContoh=true;contoh()};
$('cobaLagi').onclick=buka;$('batal').onclick=()=>ke('awal');$('lagi').onclick=()=>terakhirContoh?ke('awal'):buka();
$('kilat').onclick=()=>{S.kilat=!S.kilat;atur()};$('zoom').onclick=()=>{S.zoom={3:2,2:1,1:3}[S.zoom];atur()};$('rana').onclick=()=>rekam();
$('bingkai').onclick=e=>{const v=$('video');if(!v.videoWidth||sibuk)return;const b=$('bingkai').getBoundingClientRect(),c=potong();atur({x:(c.x+(e.clientX-b.left)/b.width*c.w)/v.videoWidth,y:(c.y+(e.clientY-b.top)/b.height*c.h)/v.videoHeight})};
document.addEventListener('visibilitychange',()=>{if(S.layar!=='kamera')return;if(document.hidden)tutup();else buka()});
}
