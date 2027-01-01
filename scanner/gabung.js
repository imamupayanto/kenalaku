// Menggabungkan beberapa bingkai video satu jari menjadi satu foto yang lebih bersih. Semua dihitung di HP.
// Cara: nilai ketajaman tiap bingkai -> pilih yang tajam -> luruskan (geser besar, lalu lentur per petak) -> rata-rata berbobot.
// Tidak ada garis yang dikarang: setiap piksel hasil adalah rata-rata piksel yang benar-benar terekam.
const Gabung=(()=>{
const W=360,H=480,N=W*H; // bidang hitung; foto hasil boleh lebih besar dengan perbandingan sama
const jepit=(v,a,b)=>v<a?a:v>b?b:v;
function kotak(a,W,H,r){const b=new Float32Array(a.length),c=new Float32Array(a.length),n=2*r+1;
  for(let y=0;y<H;y++){let s=0;const o=y*W;for(let k=-r;k<=r;k++)s+=a[o+Math.min(W-1,Math.max(0,k))];for(let x=0;x<W;x++){b[o+x]=s/n;s+=a[o+Math.min(W-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  const s=new Float32Array(W);for(let k=-r;k<=r;k++){const o=Math.min(H-1,Math.max(0,k))*W;for(let x=0;x<W;x++)s[x]+=b[o+x]}
  for(let y=0;y<H;y++){const o=y*W,p=Math.min(H-1,y+r+1)*W,q=Math.max(0,y-r)*W;for(let x=0;x<W;x++){c[o+x]=s[x]/n;s[x]+=b[p+x]-b[q+x]}}
  return c}
const halus=(a,W,H,r)=>kotak(kotak(a,W,H,r),W,H,r);
// RGBA ukuran berapa pun -> kecerahan 360x480
function abu(d,w,h){const g=new Float32Array(N);if(w===W){for(let i=0;i<N;i++)g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];return g}
  const z=w/W;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=Math.min(w-1.001,(x+.5)*z-.5),Y=Math.min(h-1.001,(y+.5)*z-.5),a=X|0,b=Y|0,u=X-a,v=Y-b;let t=0;
    for(const[i,q]of[[(b*w+a)*4,(1-u)*(1-v)],[(b*w+a+1)*4,u*(1-v)],[((b+1)*w+a)*4,(1-u)*v],[((b+1)*w+a+1)*4,u*v]])t+=q*(.3*d[i]+.59*d[i+1]+.11*d[i+2]);g[y*W+x]=t}return g}
// p: getaran garis dengan kontras diratakan; s: tenaga garis yang searah (derau acak saling meniadakan, jadi tidak dikira tajam)
function siapkan(g){
  const h=halus(g,W,H,1),l=halus(g,W,H,6),p=new Float32Array(N),q=new Float32Array(N),a=new Float32Array(N),b=new Float32Array(N);
  for(let i=0;i<N;i++){p[i]=(h[i]-l[i])/Math.max(20,l[i])*100;q[i]=p[i]*p[i]}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,u=p[i+1]-p[i-1],v=p[i+W]-p[i-W];a[i]=u*u-v*v;b[i]=2*u*v}
  const A=halus(a,W,H,7),B=halus(b,W,H,7),e=halus(q,W,H,12),s=new Float32Array(N);let t=0,n=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;s[i]=Math.hypot(A[i],B[i]);p[i]=jepit(p[i]/(Math.sqrt(Math.max(0,e[i]))+.5),-2.5,2.5);if(g[i]>247)p[i]=0;
    if(((x-W/2)/(W*.36))**2+((y-H/2)/(H*.38))**2<1){t+=Math.sqrt(s[i]);n++}}
  return{p,s,nilai:t/n}}
// geser besar: cari di gambar setengah ukuran, lalu perhalus
function setengah(p){const w=W/2,h=H/2,o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=2*y*W+2*x;o[y*w+x]=(p[i]+p[i+1]+p[i+W]+p[i+W+1])/4}return o}
function geser(a,b,S=22,L0=5){const w=W/2,h=H/2;let m={k:-9,x:0,y:0};const cek=(dx,dy,L)=>{let t=0,A=0,B=0;for(let y=34;y<h-34;y+=L)for(let x=28+(y/L&1);x<w-28;x+=L){const u=a[y*w+x],Y=y+dy,X=x+dx;if(X<0||Y<0||X>=w||Y>=h)continue;const v=b[Y*w+X];t+=u*v;A+=u*u;B+=v*v}const k=t/Math.sqrt(A*B+1e-6);if(k>m.k)m={k,x:dx,y:dy}};
  for(let dy=-S;dy<=S;dy++)for(let dx=-S;dx<=S;dx++)cek(dx,dy,L0);const c=m;m={k:-9,x:c.x,y:c.y};for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)cek(c.x+dx,c.y+dy,2);return{k:m.k,x:m.x*2,y:m.y*2}}
// bidang geser di kisi nx x ny, dibaca lurus antartitik
const bidang=(nx,ny,x=0,y=0)=>({nx,ny,u:new Float32Array(nx*ny).fill(x),v:new Float32Array(nx*ny).fill(y),k:new Float32Array(nx*ny)});
const lebar=(f,a)=>{const o=new Float32Array(N),sx=(f.nx-1)/(W-1),sy=(f.ny-1)/(H-1);for(let y=0;y<H;y++){const Y=Math.min(f.ny-1.001,y*sy),b=Y|0,v=Y-b;for(let x=0;x<W;x++){const X=Math.min(f.nx-1.001,x*sx),c=X|0,u=X-c,q=b*f.nx+c;o[y*W+x]=(a[q]*(1-u)+a[q+1]*u)*(1-v)+(a[q+f.nx]*(1-u)+a[q+f.nx+1]*u)*v}}return o};
function tarik(p,U,V){const o=new Float32Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,X=x+U[i],Y=y+V[i];if(X<0||Y<0||X>=W-1||Y>=H-1)continue;const a=X|0,b=Y|0,u=X-a,v=Y-b,q=b*W+a;o[i]=(p[q]*(1-u)+p[q+1]*u)*(1-v)+(p[q+W]*(1-u)+p[q+W+1]*u)*v}return o}
// cocokkan petak demi petak di sekitar geser yang sudah ada
function lentur(a,p,f,nx,ny,R,S,L){
  const U=lebar(f,f.u),V=lebar(f,f.v),b=tarik(p,U,V),h=bidang(nx,ny),K=new Float32Array((2*S+1)**2),T=2*S+1;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const cx=Math.round(i*(W-1)/(nx-1)),cy=Math.round(j*(H-1)/(ny-1)),x0=Math.max(S,cx-R),x1=Math.min(W-1-S,cx+R),y0=Math.max(S,cy-R),y1=Math.min(H-1-S,cy+R);let m=0;
    for(let dy=-S;dy<=S;dy++)for(let dx=-S;dx<=S;dx++){let t=0,A=0,B=0;for(let y=y0;y<=y1;y+=L)for(let x=x0+(y&1);x<=x1;x+=L){const q=y*W+x,u=a[q],v=b[q+dy*W+dx];t+=u*v;A+=u*u;B+=v*v}const z=(dy+S)*T+dx+S;K[z]=t/Math.sqrt(A*B+1);if(K[z]>K[m])m=z}
    const mx=m%T,my=m/T|0,halusin=(l,c,r)=>{const q=l-2*c+r;return q<-1e-6?jepit((l-r)/q/2,-.5,.5):0};let sx=0,sy=0;if(mx>0&&mx<T-1)sx=halusin(K[m-1],K[m],K[m+1]);if(my>0&&my<T-1)sy=halusin(K[m-T],K[m],K[m+T]);
    const o=j*nx+i,c=cy*W+cx,pinggir=mx===0||my===0||mx===T-1||my===T-1;h.u[o]=U[c]+mx-S+sx;h.v[o]=V[c]+my-S+sy;h.k[o]=pinggir?K[m]*.3:K[m]}
  // petak yang melompat sendiri dibandingkan tetangganya tidak dipercaya; bidang dihaluskan menurut kepercayaan
  const o=bidang(nx,ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const q=j*nx+i,tu=[],tv=[];for(let y=Math.max(0,j-1);y<=Math.min(ny-1,j+1);y++)for(let x=Math.max(0,i-1);x<=Math.min(nx-1,i+1);x++)if(h.k[y*nx+x]>.15){tu.push(h.u[y*nx+x]);tv.push(h.v[y*nx+x])}
    if(tu.length>2){tu.sort((a,b)=>a-b);tv.sort((a,b)=>a-b);const d=Math.hypot(h.u[q]-tu[tu.length>>1],h.v[q]-tv[tv.length>>1]);o.k[q]=d>2.5?0:h.k[q]}else o.k[q]=h.k[q]*.5}
  const k=o.k.slice();for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let t=1e-4,u=0,v=0,g=0,z=0;const q0=j*nx+i;for(let y=Math.max(0,j-2);y<=Math.min(ny-1,j+2);y++)for(let x=Math.max(0,i-2);x<=Math.min(nx-1,i+2);x++){const q=y*nx+x,d=Math.exp(-((x-i)**2+(y-j)**2)/1.1),w=d*k[q]*k[q];t+=w;u+=w*h.u[q];v+=w*h.v[q];g+=d;z+=d*k[q]}
    if(t<.003){const X=Math.round(i*(W-1)/(nx-1)),Y=Math.round(j*(H-1)/(ny-1));u=U[Y*W+X];v=V[Y*W+X];t=1}o.u[q0]=u/t;o.v[q0]=v/t;o.k[q0]=z/g}
  return o}
// bingkai: [{d: RGBA, w, h}] ukuran sama. jeda(): memberi kesempatan layar bergerak.
async function gabung(bingkai,{maks=12,jeda=async()=>{},kabar=()=>{},luas=null}={}){
  const{w,h}=bingkai[0],z=w/W,B=[];
  for(const[i,f]of bingkai.entries()){const g=abu(f.d,w,h);B.push({i,d:f.d,...siapkan(g)});kabar(.3*(i+1)/bingkai.length);if(i&1)await jeda()}
  const urut=[...B].sort((a,b)=>b.nilai-a.nilai),acuan=urut[0],pakai=urut.filter(b=>b.nilai>=acuan.nilai*.6).slice(0,maks);B.forEach(b=>{if(!pakai.includes(b))b.p=b.s=null});
  const w0=acuan.s,A=setengah(acuan.p);let ikut=[];acuan.f=bidang(11,15);acuan.f.k.fill(1);ikut.push(acuan);
  for(const[i,b]of pakai.entries()){if(b===acuan)continue;const G=geser(A,setengah(b.p));b.g=G;if(G.k>.06){b.f=lentur(acuan.p,b.p,bidang(2,2,G.x,G.y),5,7,60,6,3);b.f=lentur(acuan.p,b.p,b.f,11,15,30,3,2);b.mirip=b.f.k.reduce((a,x)=>a+x)/b.f.k.length;ikut.push(b)}kabar(.3+.35*(i+1)/pakai.length);await jeda()}
  // putaran kedua: luruskan ke gabungan pertama, yang deraunya sudah lebih sedikit
  const pj=()=>{const t=new Float32Array(N),q=new Float32Array(N);for(const b of ikut){const U=lebar(b.f,b.f.u),V=lebar(b.f,b.f.v),k=lebar(b.f,b.f.k),p=tarik(b.p,U,V);for(let i=0;i<N;i++){const w=b===acuan?1:k[i]>.2?k[i]:0;t[i]+=w*p[i];q[i]+=w}}for(let i=0;i<N;i++)t[i]/=q[i]+1e-6;return t};
  if(ikut.length>2){const r=pj();for(const[i,b]of ikut.entries()){if(b!==acuan){b.f=lentur(r,b.p,b.f,11,15,26,2,2);b.mirip=b.f.k.reduce((a,x)=>a+x)/b.f.k.length}kabar(.65+.15*(i+1)/ikut.length);await jeda()}}
  ikut=ikut.filter(b=>b===acuan||b.mirip>.2);
  // rata-rata berbobot: bagian yang tajam dan lurus lebih didengar, bagian silau tidak dipakai
  const n=w*h,S=new Float32Array(n*3),T=new Float32Array(n);
  for(const[e,b]of ikut.entries()){const U=lebar(b.f,b.f.u),V=lebar(b.f,b.f.v),k=lebar(b.f,b.f.k),s=tarik(b.s,U,V),d=b.d,bb=new Float32Array(N);
    for(let i=0;i<N;i++)bb[i]=(b===acuan?1:jepit((k[i]-.2)/.3,0,1))*jepit((s[i]+.3)/(w0[i]+.3),.0,2.2);const hb=kotak(bb,W,H,3);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X0=(x+.5)/z-.5,Y0=(y+.5)/z-.5,q=jepit(Math.round(Y0),0,H-1)*W+jepit(Math.round(X0),0,W-1);let bo=hb[q];if(bo<.01)continue;
      // bidang geser halus, jadi cukup diambil lurus antartitik di bidang hitung
      const xa=jepit(X0,0,W-1.001),ya=jepit(Y0,0,H-1.001),a=xa|0,c=ya|0,u=xa-a,v=ya-c,o=c*W+a,du=(U[o]*(1-u)+U[o+1]*u)*(1-v)+(U[o+W]*(1-u)+U[o+W+1]*u)*v,dv=(V[o]*(1-u)+V[o+1]*u)*(1-v)+(V[o+W]*(1-u)+V[o+W+1]*u)*v;
      const X=x+du*z,Y=y+dv*z;if(X<0||Y<0||X>=w-1||Y>=h-1)continue;const x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,i=(y0*w+x0)*4,j=i+w*4,p=(1-fx)*(1-fy),r=fx*(1-fy),t=(1-fx)*fy,m=fx*fy,G=p*d[i+1]+r*d[i+5]+t*d[j+1]+m*d[j+5],R=p*d[i]+r*d[i+4]+t*d[j]+m*d[j+4],L=p*d[i+2]+r*d[i+6]+t*d[j+2]+m*d[j+6];
      if(G>236)bo*=Math.max(.02,(252-G)/16);const l=y*w+x;S[l*3]+=bo*R;S[l*3+1]+=bo*G;S[l*3+2]+=bo*L;T[l]+=bo}
    kabar(.8+.18*(e+1)/ikut.length);await jeda()}
  const o=new Uint8ClampedArray(n*4),D=acuan.d;for(let i=0;i<n;i++){const t=T[i];for(let c=0;c<3;c++)o[i*4+c]=t>.01?S[i*3+c]/t:D[i*4+c];o[i*4+3]=255}
  // kalau gabungan malah lebih sedikit garis terbacanya daripada bingkai tertajam, pakai bingkai itu saja
  let d=o,sendiri=false;if(luas&&luas(o)<luas(acuan.d)-.01){d=acuan.d;sendiri=true}
  return{d,sendiri,w,h,acuan:acuan.i,dipakai:ikut.length,direkam:bingkai.length,mirip:ikut.length>1?ikut.slice(1).reduce((a,b)=>a+b.mirip,0)/(ikut.length-1):0,nilai:B.map(b=>b.nilai),bidang:ikut.map(b=>({i:b.i,f:b.f}))}}
return{W,H,gabung,abu,siapkan,setengah,geser,bidang,lebar,tarik,lentur}})();
if(typeof module!=="undefined")module.exports=Gabung;
