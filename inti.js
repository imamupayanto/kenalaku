// Aturan penilaian karakter. Murni hitungan dari kuis, tanpa acak, tidak memakai pola jari. Penjelasan di README.md.
// Tiap situasi memuat 4 karakter; tiap karakter muncul 4 kali, sekali di tiap posisi pilihan.
const BLOK={A0:[0,1,2,4],A1:[1,2,3,5],A2:[2,3,4,6],A3:[3,4,5,7],A4:[4,5,6,8],A5:[5,6,7,0],A6:[6,7,8,1],A7:[7,8,0,2],A8:[8,0,1,3]};
const URUT=["A0","A4","A8","A3","A7","A2","A6","A1","A5"],AWAL=9,JUMLAH=12,MAKS=7;
function peringkat(jawaban){
  const n=Array(9).fill(0),akhir=Array(9).fill(-1);
  jawaban.forEach((k,i)=>{n[k]++;akhir[k]=i});
  return [...n.keys()].sort((a,b)=>n[b]-n[a]||akhir[b]-akhir[a]||a-b).map(k=>({k,n:n[k]}));
}
// Empat calon untuk pertanyaan 10-12: empat teratas dari 9 jawaban pertama; letaknya digeser tiap pertanyaan.
const calon=jawaban=>peringkat(jawaban.slice(0,AWAL)).slice(0,4).map(x=>x.k).sort((a,b)=>a-b);
function pilihan(i,jawaban){
  if(i<AWAL)return BLOK[URUT[i]].map((k,p)=>({k,p}));
  const c=calon(jawaban),g=i-AWAL;return c.map((_,j)=>({k:c[(j+g)%4],p:g}));
}
if(typeof module!=="undefined")module.exports={BLOK,URUT,AWAL,JUMLAH,MAKS,peringkat,calon,pilihan};
