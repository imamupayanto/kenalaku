// Pembaca pola jari di HP: tanpa AI, tanpa kirim data. Masukan: piksel 360x480, ujung jari menghadap ke atas, foto langsung (bukan cap tinta).
// Cara: arah garis -> titik pusat (indeks Poincare +1/2) dan titik cabang (-1/2) -> busur, sangkutan, atau lingkaran.
const Pola=(()=>{
const L=6; // jarak titik ukur
function kotak(a,W,H,r){const b=new Float32Array(a.length),c=new Float32Array(a.length),n=2*r+1;
  for(let y=0;y<H;y++){let s=0;const o=y*W;for(let k=-r;k<=r;k++)s+=a[o+Math.min(W-1,Math.max(0,k))];for(let x=0;x<W;x++){b[o+x]=s/n;s+=a[o+Math.min(W-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  for(let x=0;x<W;x++){let s=0;for(let k=-r;k<=r;k++)s+=b[Math.min(H-1,Math.max(0,k))*W+x];for(let y=0;y<H;y++){c[y*W+x]=s/n;s+=b[Math.min(H-1,y+r+1)*W+x]-b[Math.max(0,y-r)*W+x]}}
  return c}
const halus=(a,W,H,r)=>kotak(kotak(a,W,H,r),W,H,r);
function tensor(d,W,H){
  const n=W*H,g=new Float32Array(n);for(let i=0;i<n;i++)g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];
  const h=halus(g,W,H,1),l=halus(g,W,H,6),p=new Float32Array(n),q=new Float32Array(n);
  for(let i=0;i<n;i++){p[i]=h[i]-l[i];q[i]=p[i]*p[i]}
  const e=halus(q,W,H,12);for(let i=0;i<n;i++)p[i]/=Math.sqrt(e[i])+.6; // ratakan kontras
  const a=new Float32Array(n),b=new Float32Array(n),t=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,u=p[i+1]-p[i-1],v=p[i+W]-p[i-W];a[i]=u*u-v*v;b[i]=2*u*v;t[i]=u*u+v*v}
  return{a,b,t}}
const selisih=(p,q)=>{let d=(q-p)/2;while(d>Math.PI/2)d-=Math.PI;while(d<-Math.PI/2)d+=Math.PI;return d};
function satu(T,W,H,r){
  const A=halus(T.a,W,H,r),B=halus(T.b,W,H,r),C=halus(T.t,W,H,r),w=Math.floor(W/L),h=Math.floor(H/L),s=new Float32Array(w*h),k=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*L+3)*W+x*L+3;s[y*w+x]=Math.atan2(-B[i],-A[i]);k[y*w+x]=Math.hypot(A[i],B[i])/(C[i]+1e-6)} // s = 2 x arah garis
  const cx=w/2,cy=h/2,dalam=(x,y,f)=>((x-cx)/(w*f))**2+((y-cy)/(h*f*1.05))**2<1,titik=[];let mutu=0,m=0;
  for(let y=1;y<h-2;y++)for(let x=1;x<w-2;x++){
    if(dalam(x,y,.36)){m++;if(k[y*w+x]>.3)mutu++}
    if(!dalam(x,y,.38))continue;
    const j=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([X,Y])=>s[Y*w+X]);let z=0;for(let i=0;i<4;i++)z+=selisih(j[i],j[(i+1)%4]);
    if(Math.abs(z)>2.5)titik.push({x:x+.5,y:y+.5,t:z>0?1:-1})}
  // pasangan pusat dan cabang yang berdempetan biasanya gangguan (atau busur runcing): coret, mulai dari yang terdekat
  for(;;){let b=null;for(const p of titik)if(p.t>0)for(const q of titik)if(q.t<0){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<7&&(!b||d<b.d))b={d,p,q}}
    if(!b)break;titik.splice(titik.indexOf(b.p),1);titik.splice(titik.indexOf(b.q),1)}
  const inti=titik.filter(p=>p.t>0&&dalam(p.x,p.y,.31)),del=titik.filter(p=>p.t<0);mutu/=m;
  let jenis,buka=null;
  if(inti.length>=2)jenis="lingkaran";
  else if(!inti.length)jenis="busur";
  else{ // arah bukaan sangkutan: arah dari pusat yang sejajar dengan garisnya
    const p=inti[0];let c=0,d=0;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=x-p.x,v=y-p.y,R=Math.hypot(u,v);if(R<2.5||R>8)continue;const f=s[y*w+x]-Math.atan2(v,u);c+=k[y*w+x]*Math.cos(f);d+=k[y*w+x]*Math.sin(f)}
    buka=Math.atan2(d,c)*180/Math.PI; // 90 = lurus ke bawah, >90 = ke kiri bawah
    const cab=del.length===1?del[0].x-p.x:0;
    if(buka<-10&&buka>-170)jenis="terbalik";
    else{const miring=(buka<-90?buka+360:buka)-90;jenis=Math.abs(miring)<7&&Math.abs(cab)<4?"ragu":(Math.abs(miring)<7?cab>0:miring>0)?"kiri":"kanan"}}
  return{jenis,mutu,buka,inti:inti.length,del:del.length,pusat:inti.length?[inti.reduce((a,p)=>a+p.x,0)/inti.length*L+3,inti.reduce((a,p)=>a+p.y,0)/inti.length*L+3]:null}}
// hasil.jenis: busur | kiri | kanan | lingkaran (kiri/kanan = sisi gambar tempat sangkutan membuka). yakin=false -> minta pengguna memilih.
function baca(d,W=360,H=480){const T=tensor(d,W,H),r=[7,10,13].map(x=>satu(T,W,H,x)),n={};r.forEach(x=>n[x.jenis]=(n[x.jenis]||0)+1);
  const jenis=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],mutu=r[1].mutu,sah=["busur","kiri","kanan","lingkaran"].includes(jenis);
  return{jenis:sah?jenis:null,yakin:sah&&n[jenis]===3&&mutu>=(jenis==="busur"?.93:.85),mutu,rinci:r}}
// Foto langsung telapak: kelingking tangan kanan ada di kiri gambar.
const arah=(jenis,tangan)=>jenis==="kiri"||jenis==="kanan"?((jenis==="kiri")===(tangan==="kanan")?"kelingking":"jempol"):null;
// pola terdekat walau pembacaannya lemah: suara terbanyak; satu pusat tanpa arah jelas tetap sangkutan
const dekat=h=>h.jenis||(h.rinci[1].inti>=2?"lingkaran":h.rinci[1].inti?"sangkutan":"busur");
// yakin bila foto asli dan foto yang sudah dibersihkan sama-sama bulat pada pola yang sama
const bulat=h=>h.jenis&&h.rinci.every(x=>x.jenis===h.jenis);
const pasti=(p,q)=>!!(bulat(p)&&bulat(q)&&p.jenis===q.jenis&&p.mutu>=(p.jenis==="busur"?.75:.65));
return{baca,arah,dekat,pasti}})();
if(typeof module!=="undefined")module.exports=Pola;
