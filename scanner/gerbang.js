// Gerbang mutu: menilai tiap gambar dari kamera, memberi SATU petunjuk, dan hanya menyimpan gambar yang lolos.
// Nilai "tajam" berasal dari tenaga garis yang searah (Gabung.siapkan), jadi bintik kamera murah tidak menurunkannya, sedangkan buram menurunkannya.
const Gerbang=(()=>{
const W=360,H=480,TAJAM=1.6,CUKUP=1,PERLU=10,SABAR=8000,LULUS=.7; // LULUS: bagian jari yang garisnya harus terbaca supaya hasil boleh ditampilkan
function nilai(d){const m=Inti_.nilai(d,W,H),s=Gabung_.siapkan(Gabung_.abu(d,W,H));return{terang:m.terang,silau:m.silau,kulit:m.kulit,garis:m.garis,tajam:s.nilai}}
const Inti_=typeof Inti!=='undefined'?Inti:require('./foto-inti.js'),Gabung_=typeof Gabung!=='undefined'?Gabung:require('./gabung.js');
function baru(){let simpan=[],mulai=null,lama=null,puncak=0,hitung={gelap:0,jauh:0,ujung:0,silau:0,buram:0,goyang:0,lolos:0,semua:0},jejak=[];
  const gerak=d=>{const n=[];for(let y=120;y<360;y+=12)for(let x=90;x<270;x+=12)n.push(d[(y*W+x)*4+1]);const r=n.reduce((a,x)=>a+x,0)/n.length,g=lama?n.reduce((a,x,i)=>a+Math.abs(x-r-lama[i]),0)/n.length:0;lama=n.map(x=>x-r);return g};
  // kecil: piksel 360x480; penuh(): piksel besar, dipanggil hanya kalau gambar lolos; kini: milidetik
  return{hitung,kosongkan(){simpan=[];puncak=0},masuk(kecil,penuh,kini,paksa=null){const m=nilai(kecil),g=gerak(kecil);mulai??=kini;hitung.semua++;let sebab=null;
      if(m.terang<45)sebab='gelap';else if(paksa)sebab=paksa;else if(m.kulit<.5)sebab=m.kulit<.2?'tiada':'jauh';else if(m.silau>8)sebab='silau';else if(m.tajam<CUKUP)sebab=g>24?'goyang':'buram';
      if(sebab){if(sebab in hitung)hitung[sebab]++}else{hitung.lolos++;if(simpan.length<14||m.tajam>simpan[simpan.length-1].tajam){simpan.push({...penuh(),tajam:m.tajam,garis:m.garis});simpan.sort((a,b)=>b.tajam-a.tajam);if(simpan.length>14)simpan.pop()}}
      puncak=simpan[0]?.tajam||0;const baik=simpan.filter(f=>f.tajam>=Math.max(TAJAM,puncak*.55)).length,bolehlah=simpan.filter(f=>f.tajam>=puncak*.6).length,lamanya=kini-mulai;
      jejak.push(sebab||'ok');if(jejak.length>4)jejak.shift();
      const siap=baik>=PERLU||lamanya>SABAR&&bolehlah>=PERLU;
      return{...m,gerak:g,sebab,tetap:jejak.filter(x=>x===sebab).length>1,maju:Math.min(1,(lamanya>SABAR?Math.max(baik,bolehlah):baik)/PERLU),siap,lolos:!sebab}},
    ambil:()=>simpan.slice(0,12),jumlah:()=>simpan.length,
    // penyebab terbanyak selama mencoba, untuk saran saat gagal
    utama(){return['gelap','jauh','ujung','silau','goyang','buram'].sort((a,b)=>hitung[b]-hitung[a])[0]}}}
return{baru,nilai,TAJAM,CUKUP,PERLU,LULUS}})();
if(typeof module!=='undefined')module.exports=Gerbang;
