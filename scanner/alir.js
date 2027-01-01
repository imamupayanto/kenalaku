// Pembaca garis versi 3. Bedanya dengan garis.js: lipatan kulit (garis lurus panjang yang memotong arus sidik jari) tidak ikut menentukan arah,
// dan garis dangkal di sekitarnya dicari menurut arah arus tetangganya. Garis itu hanya dipakai kalau getarannya memang terekam
// lebih kuat di arah itu daripada di arah lain; kalau tidak, bagiannya dibiarkan kosong.
// Hasil: g garis; j jelas terbaca langsung; r terbaca lemah (arah dari sekitarnya, garis dari foto). Tidak ada garis karangan.
const Alir=(()=>{
const jepit=(v,a,b)=>v<a?a:v>b?b:v,lembut=(v,a,b)=>{v=jepit((v-a)/(b-a),0,1);return v*v*(3-2*v)};
function kotak(a,W,H,r){const b=new Float32Array(a.length),c=new Float32Array(a.length),n=2*r+1;
  for(let y=0;y<H;y++){let s=0;const o=y*W;for(let k=-r;k<=r;k++)s+=a[o+Math.min(W-1,Math.max(0,k))];for(let x=0;x<W;x++){b[o+x]=s/n;s+=a[o+Math.min(W-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  const s=new Float32Array(W);for(let k=-r;k<=r;k++){const o=Math.min(H-1,Math.max(0,k))*W;for(let x=0;x<W;x++)s[x]+=b[o+x]}
  for(let y=0;y<H;y++){const o=y*W,p=Math.min(H-1,y+r+1)*W,q=Math.max(0,y-r)*W;for(let x=0;x<W;x++){c[o+x]=s[x]/n;s[x]+=b[p+x]-b[q+x]}}return c}
const halus=(a,W,H,r)=>kotak(kotak(a,W,H,r),W,H,r);
const sel=(p,q)=>{let d=(q-p)/2;while(d>Math.PI/2)d-=Math.PI;while(d<-Math.PI/2)d+=Math.PI;return d};
// ---- arah di sekitar pusat pola ----
// Di dekat inti, arah garis berbalik dalam beberapa garis saja, jadi perataan yang lebar meluruskannya menjadi busur.
// Di sini arah diukur langsung dari getaran selebar jarak garis (16 arah); lipatan kulit hampir tidak ikut karena tidak berulang.
function medan(g0,kl,W,H,T){const z=T/6,w=Math.round(W/z),h=Math.round(H/z),g=new Float32Array(w*h),m=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.min(W-1,Math.round(x*z)),b=Math.max(a+1,Math.min(W,Math.round((x+1)*z))),c=Math.min(H-1,Math.round(y*z)),e=Math.max(c+1,Math.min(H,Math.round((y+1)*z)));let s=0,n=0,k=0;for(let Y=c;Y<e;Y++)for(let X=a;X<b;X++){s+=g0[Y*W+X];k+=kl[Y*W+X];n++}g[y*w+x]=s/n;m[y*w+x]=k/n}
  const r=7,ker=[];for(let k=0;k<16;k++){const a=k*Math.PI/16,G=[],e=[],o=[];let t=0,q=0;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const u=Math.exp(-(x*x+y*y)/19.2),f=Math.PI*(y*Math.cos(a)-x*Math.sin(a))/3;G.push(u);e.push(u*Math.cos(f));o.push(u*Math.sin(f));t+=u;q+=u*Math.cos(f)}ker.push([Float32Array.from(e,(v,i)=>v-G[i]*q/t),Float32Array.from(o),Math.cos(2*a),Math.sin(2*a)])}
  const gw=w>>1,gh=h>>1,A=new Float32Array(gw*gh),B=new Float32Array(gw*gh),ada=new Uint8Array(gw*gh);
  for(let y=4;y<gh-4;y++)for(let x=4;x<gw-4;x++){const X=2*x,Y=2*y;if(m[Y*w+X]<.5)continue;let a=0,b=0,t=1e-9;for(const[e,o,c,s]of ker){let p=0,q=0,j=0;for(let v=-r;v<=r;v++){let i=(Y+v)*w+X-r;for(let u=-r;u<=r;u++,j++,i++){p+=e[j]*g[i];q+=o[j]*g[i]}}const n=p*p+q*q;a+=n*c;b+=n*s;t+=n}const i=y*gw+x;A[i]=a/t;B[i]=b/t;ada[i]=1}
  return{w:gw,h:gh,A,B,ada,L:2*z,T}}
function gaus(a,w,h,s){const r=Math.ceil(s*2.6),k=[];let t=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/2/s/s);k.push(v);t+=v}const o=new Float32Array(a.length),q=new Float32Array(a.length);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(let i=Math.max(-r,-x);i<=r&&x+i<w;i++)v+=k[i+r]*a[y*w+x+i];o[y*w+x]=v/t}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(let i=Math.max(-r,-y);i<=r&&y+i<h;i++)v+=k[i+r]*o[(y+i)*w+x];q[y*w+x]=v/t}return q}
// inti (+) dan cabang (-) pada satu tingkat kehalusan s (dalam jarak garis). Pasangan yang lebih rapat dari 1,3 jarak garis adalah derau.
function tunggal(M,s,W,H){const{w,h,L,T}=M,A=gaus(M.A,w,h,s*3),B=gaus(M.B,w,h,s*3),t=[];for(let y=5;y<h-6;y++)for(let x=5;x<w-6;x++){const X=(x+.5)*L,Y=(y+.5)*L;if(((X-W/2)/(W*.4))**2+((Y-H/2)/(H*.43))**2>1)continue;const q=[y*w+x,y*w+x+1,y*w+w+x+1,y*w+w+x];if(q.some(i=>!M.ada[i]))continue;const f=q.map(i=>Math.atan2(B[i],A[i]));let z=0;for(let i=0;i<4;i++)z+=sel(f[i],f[(i+1)%4]);if(Math.abs(z)>2.5)t.push({x:X,y:Y,t:z>0?1:-1})}
  for(;;){let m=null;for(const p of t)if(p.t>0)for(const q of t)if(q.t<0){const d=Math.hypot(p.x-q.x,p.y-q.y)/T;if(d<1.3&&(!m||d<m.d))m={d,p,q}}if(!m)break;t.splice(t.indexOf(m.p),1);t.splice(t.indexOf(m.q),1)}
  return{A,B,inti:t.filter(p=>p.t>0&&((p.x-W/2)/(W*.35))**2+((p.y-H/2)/(H*.4))**2<1),del:t.filter(p=>p.t<0)}}
const TINGKAT=[.55,.77,1.07];
// kesimpulan pola: jenisnya hanya disebut kalau ketiga tingkat kehalusan sepakat
function pusatPola(M,W,H){const S=TINGKAT.map(s=>tunggal(M,s,W,H)),ada=S.map(x=>x.inti.length>1?'lingkaran':x.inti.length?'sangkutan':'busur'),ac=S[1],sepakat=ada.filter(v=>v===ada[1]).length,{w,h,L,T}=M;let buka=null,kecil=false,sudut=null,jauh=null,pusat=null;
  if(ada[1]==='sangkutan'){const p=ac.inti[0];let C=0,D=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=(x+.5)*L-p.x,v=(y+.5)*L-p.y,R=Math.hypot(u,v)/T;if(R<.8||R>2.2)continue;const i=y*w+x,e=Math.atan2(ac.B[i],ac.A[i])-Math.atan2(v,u);C+=Math.cos(e);D+=Math.sin(e)}
    buka=Math.atan2(D,C)*180/Math.PI;let q=null;for(const d of ac.del){const r=Math.hypot(d.x-p.x,d.y-p.y)/T;if(!q||r<jauh){q=d;jauh=r}}if(q){let e=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI-buka;e=((e+540)%360)-180;sudut=Math.abs(e);kecil=jauh<9}}
  if(ac.inti.length)pusat=[ac.inti.reduce((t,p)=>t+p.x,0)/ac.inti.length,ac.inti.reduce((t,p)=>t+p.y,0)/ac.inti.length];
  // tanpa inti: pusatnya tempat garis paling melengkung
  let lengkung=null,mx=0;{const{A,B}=S[2];for(let y=6;y<h-6;y++)for(let x=6;x<w-6;x++){const i=y*w+x,X=(x+.5)*L,Y=(y+.5)*L;if(!M.ada[i]||((X-W/2)/(W*.3))**2+((Y-H/2)/(H*.34))**2>1)continue;const f=k=>Math.atan2(B[k],A[k]),v=Math.hypot(sel(f(i-2),f(i+2)),sel(f(i-2*w),f(i+2*w)));if(v>mx){mx=v;lengkung=[X,Y]}}}
  return{jenis:ada[1],sepakat,ada,inti:ac.inti,del:ac.del,pusat,lengkung,buka,kecil,sudut,jauh,T,S}}
// daerah jari: warna kulit, dan lubang di dalamnya (kilap putih, lipatan) ikut dihitung jari
function jari(d,W,H){const q=Math.max(1,Math.round(W/90)),w=W/q|0,h=H/q|0,m=new Uint8Array(w*h),T=[[],[],[]];
  // warna acuan dari tengah gambar, tempat jari berada; latar meja atau baju yang warnanya beda tidak ikut
  for(let y=.35;y<.65;y+=.015)for(let x=.38;x<.62;x+=.015){const i=((y*H|0)*W+(x*W|0))*4;for(let k=0;k<3;k++)T[k].push(d[i+k])}const[R0,G0,B0]=T.map(v=>v.sort((a,b)=>a-b)[v.length>>1]+1),rg=Math.log(R0/G0),rb=Math.log(R0/B0),L0=R0+G0+B0;if(R0<B0*1.06||L0<110)return new Float32Array(W*H);
  const o4=[0,q>>1,q-1];for(let y=0;y<h;y++)for(let x=0;x<w;x++){let r=3,g=3,b=3;for(const v of o4)for(const u of o4){const i=((y*q+v)*W+x*q+u)*4;r+=d[i];g+=d[i+1];b+=d[i+2]}const t=(r+g+b)/9/L0,a=Math.log(r/g)-rg,c=Math.log(r/b)-rb;m[y*w+x]=t>.3&&(t>1.25?c>-.5:Math.abs(a)<.2&&c>-.32&&c<.45)?1:0}
  const luar=new Uint8Array(w*h),t=[];for(let x=0;x<w;x++)t.push(x,(h-1)*w+x);for(let y=0;y<h;y++)t.push(y*w,y*w+w-1);while(t.length){const i=t.pop();if(luar[i]||m[i])continue;luar[i]=1;const x=i%w,y=i/w|0;if(x)t.push(i-1);if(x<w-1)t.push(i+1);if(y)t.push(i-w);if(y<h-1)t.push(i+w)}
  const o=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)o[y*W+x]=luar[Math.min(h-1,y/q|0)*w+Math.min(w-1,x/q|0)]?0:1;return o}
// permukaan pangkat empat untuk arah (cos 2a, sin 2a)
const UMUM=[];for(let i=0;i<=4;i++)for(let j=0;i+j<=4;j++)UMUM.push([i,j]);
function bidangDasar(W,H){return(x,y)=>{const u=2*x/W-1,v=2*y/H-1,a=[1,u,u*u,u*u*u,u*u*u*u],b=[1,v,v*v,v*v*v,v*v*v*v];return UMUM.map(([i,j])=>a[i]*b[j])}}
const titik=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};
function cocok(ti,wt,X,Y){const m=UMUM.length,M=Array.from({length:m},(_,i)=>{const r=new Float64Array(m+2);r[i]=1e-3*ti.length;return r});ti.forEach(([i,f,w0],t)=>{const w=wt[t];if(!w)return;const L=Math.hypot(X[i],Y[i])+1e-9;for(let a=0;a<m;a++){const q=w*f[a];for(let b=0;b<m;b++)M[a][b]+=q*f[b];M[a][m]+=q*X[i]/L;M[a][m+1]+=q*Y[i]/L}});
  for(let c=0;c<m;c++){let p=c;for(let r=c+1;r<m;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];if(Math.abs(M[c][c])<1e-9)return null;for(let r=0;r<m;r++)if(r!==c){const q=M[r][c]/M[c][c];for(let k=c;k<m+2;k++)M[r][k]-=q*M[c][k]}}
  return[M.map((r,i)=>r[m]/r[i]),M.map((r,i)=>r[m+1]/r[i])]}
function bersih(d,W=360,H=480,rinci=W>=600){
  const basis=bidangDasar(W,H),n=W*H,z=1,R=v=>v,g=new Float32Array(n);for(let i=0;i<n;i++)g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];
  const kl=jari(d,W,H),h=halus(g,W,H,1),l=halus(g,W,H,R(6)),p=new Float32Array(n),q=new Float32Array(n);
  for(let i=0;i<n;i++){p[i]=kl[i]?(h[i]-l[i])/Math.max(20,l[i])*100:0;if(p[i]<-9)p[i]=-9;q[i]=p[i]*p[i]}
  const e=halus(q,W,H,R(11));for(let i=0;i<n;i++)p[i]=jepit(p[i]/(Math.sqrt(Math.max(0,e[i]))+.3),-1.8,1.8);
  const a=new Float32Array(n),b=new Float32Array(n),t=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,u=p[i+1]-p[i-1],v=p[i+W]-p[i-W];a[i]=v*v-u*u;b[i]=-2*u*v;t[i]=u*u+v*v}
  const A=halus(a,W,H,R(6)),B=halus(b,W,H,R(6)),C=halus(t,W,H,R(6)),K=halus(kl,W,H,R(5)),A4=halus(a,W,H,3),B4=halus(b,W,H,3),C4=halus(t,W,H,3),S2=halus(p.map(v=>v*v),W,H,R(6)),per=new Float32Array(n),koh=new Float32Array(n),X=new Float32Array(n),Y=new Float32Array(n);
  for(let i=0;i<n;i++){const m=Math.hypot(A[i],B[i]);koh[i]=m/(C[i]+1e-6);per[i]=Math.sqrt(Math.max(0,S2[i])/(Math.max(0,C[i])+1e-3));}
  // jarak garis yang lazim di jari ini; getaran yang jauh lebih renggang adalah lipatan, bukan garis sidik jari
  const sm=[];for(let y=0;y<H;y+=5)for(let x=0;x<W;x+=5){const i=y*W+x;if(K[i]>.98&&koh[i]>.4)sm.push(per[i])}sm.sort((a,b)=>a-b);const lazim=sm[sm.length*.4|0]||1;
  for(let i=0;i<n;i++){const m=Math.hypot(A[i],B[i]),w=koh[i]*koh[i]*K[i]*(1-lembut(per[i]/lazim,1.12,1.4))/(m+1e-6);X[i]=A[i]*w;Y[i]=B[i]*w}
  // arus: permukaan mulus dicocokkan ke semua arah yang dipercaya (yang melenceng makin tidak didengar), lalu dirinci dari tetangga terdekat
  let P=new Float32Array(n),Q=new Float32Array(n);{const ti=[];for(let y=6;y<H;y+=8)for(let x=6;x<W;x+=8){const i=y*W+x,w=Math.hypot(X[i],Y[i]);if(w>.05)ti.push([i,basis(x,y),w])}
    let k=null;for(let u=0;u<7;u++){const wt=ti.map(([i,f,w])=>{if(!k)return w;const a=titik(k[0],f),b=titik(k[1],f),c=(a*X[i]+b*Y[i])/(Math.hypot(a,b)*w+1e-9);return w*(c>0?c*c*c:0)});k=cocok(ti,wt,X,Y);if(!k)break}
    if(k)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const f=basis(x,y),i=y*W+x,a=titik(k[0],f),b=titik(k[1],f),m=Math.hypot(a,b)+1e-6;P[i]=a/m;Q[i]=b/m}}
  const curiga=new Float32Array(n);for(let i=0;i<n;i++)curiga[i]=lembut(per[i]/lazim,1.1,1.35);
  for(const r of[24,18,13]){const x=new Float32Array(n),y=new Float32Array(n);for(let i=0;i<n;i++){const m=Math.hypot(P[i],Q[i])*Math.hypot(X[i],Y[i])+1e-9,c=(P[i]*X[i]+Q[i]*Y[i])/m,s=c>.3?(c-.3)/.7:0,w=s+(1-s)*(1-curiga[i])*.8;x[i]=X[i]*w;y[i]=Y[i]*w}
    const u=halus(x,W,H,R(r)),v=halus(y,W,H,R(r));for(let i=0;i<n;i++){const m=Math.hypot(P[i],Q[i])+1e-6;P[i]=u[i]+P[i]/m*.05;Q[i]=v[i]+Q[i]/m*.05}}
  const c2=new Float32Array(n),s2=new Float32Array(n),beda=new Float32Array(n);
  // arah akhir: arah setempat kalau jelas dan bukan lipatan (supaya lengkung kecil di inti tidak diluruskan), selain itu arah arus
  const lawan=new Float32Array(n);
  for(let i=0;i<n;i++){const m=Math.hypot(P[i],Q[i])+1e-6,m4=Math.hypot(A4[i],B4[i])+1e-9,k4=m4/(C4[i]+1e-3),f=Math.atan2(B[i],A[i])/2,f0=Math.atan2(Q[i],P[i])/2;beda[i]=Math.abs(Math.sin(f-f0));
    const sl=curiga[i]*lembut(beda[i],.35,.6),s=lembut(k4,.3,.6)*(1-sl),x=P[i]/m*(1-s)+A4[i]/m4*s,y=Q[i]/m*(1-s)+B4[i]/m4*s,k=Math.atan2(y,x)/2;c2[i]=Math.cos(k);s2[i]=Math.sin(k);
    lawan[i]=lembut(k4,.3,.55)*(1-curiga[i])*lembut(Math.abs(Math.sin(Math.atan2(B4[i],A4[i])/2-k)),.3,.6)}
  // di sekitar inti dan cabang yang muncul di semua tingkat, arah rinci yang dipakai supaya lekukan kecil tidak diluruskan
  let md=null;if(rinci){const m=medan(g,kl,W,H,jepit(lazim*4*Math.PI,7,24));md=pusatPola(m,W,H);const{A:a1,B:b1}=md.S[0],r1=3*m.T,t1=[...md.inti,...md.del];
    for(const q of t1)for(let y=Math.max(0,q.y-r1|0);y<Math.min(H,q.y+r1);y++)for(let x=Math.max(0,q.x-r1|0);x<Math.min(W,q.x+r1);x++){const D=Math.hypot(x-q.x,y-q.y)/r1;if(D>=1)continue;const i=y*W+x,gx=jepit(x/m.L,0,m.w-1.01),gy=jepit(y/m.L,0,m.h-1.01),x0=gx|0,y0=gy|0,fx=gx-x0,fy=gy-y0,k=y0*m.w+x0,I=v=>(v[k]*(1-fx)+v[k+1]*fx)*(1-fy)+(v[k+m.w]*(1-fx)+v[k+m.w+1]*fx)*fy,u=I(a1),v=I(b1),l=Math.hypot(u,v);if(l<1e-4)continue;
      const s=1-lembut(D,.6,1),c=c2[i]*c2[i]-s2[i]*s2[i],e=2*c2[i]*s2[i],f=Math.atan2(e*(1-s)+v/l*s,c*(1-s)+u/l*s)/2;c2[i]=Math.cos(f);s2[i]=Math.sin(f);beda[i]*=1-s;lawan[i]*=1-s}md.S=null}
  const M=Math.round(7*(1+(z-1)*.6)),gs=(m,s)=>{const k=[];let t=0;for(let i=0;i<=m;i++){k.push(Math.exp(-i*i/2/s/s));t+=k[i]*(i?2:1)}return k.map(v=>v/t)},S=M/7,sempit=gs(M,1.15*S),lebar=gs(M,3.4*S),panjang=gs(Math.round(M*1.3),4.6*S),beda2=sempit.map((v,i)=>v-lebar[i]);
  const tapis=(zz,ker,co,si,ada)=>{const o=new Float32Array(n),r=ker.length-1,m=r+2;for(let y=m;y<H-m;y++)for(let x=m;x<W-m;x++){const i=y*W+x;if(!ada[i])continue;const u=co[i],v=si[i];let w=ker[0]*zz[i];
    for(let k=1;k<=r;k++)for(const T of[k,-k]){const Xx=x+T*u,Yy=y+T*v,X0=Xx|0,Y0=Yy|0,fx=Xx-X0,fy=Yy-Y0,q=Y0*W+X0;w+=ker[k]*((zz[q]*(1-fx)+zz[q+1]*fx)*(1-fy)+(zz[q+W]*(1-fx)+zz[q+W+1]*fx)*fy)}o[i]=w}return o};
  const arah=(co,si,ada)=>{const ns=si.map(v=>-v);return tapis(tapis(p,panjang,co,si,ada),beda2,ns,co,ada)};
  const jk=new Float32Array(n),semua=new Uint8Array(n),perlu=new Uint8Array(n);
  for(let i=0;i<n;i++){jk[i]=lembut(koh[i],.28,.5)*lembut(Math.sqrt(Math.max(0,e[i])),.3,.7)*lembut(K[i],.9,.995)*(1-lembut(beda[i],.5,.75)*Math.max(.15,curiga[i]));semua[i]=kl[i]}
  // bagian yang perlu dibaca ulang: tidak jelas, atau arahnya melawan arus
  {const x=halus(jk,W,H,R(4));for(let i=0;i<n;i++)perlu[i]=kl[i]&&x[i]<.97?1:0}
  const o1=arah(c2,s2,semua),sw=(co,si,a)=>[co.map((v,i)=>v*Math.cos(a)-si[i]*Math.sin(a)),co.map((v,i)=>v*Math.sin(a)+si[i]*Math.cos(a))];
  const kon=[.96,-.96].map(a=>{const[x,y]=sw(c2,s2,a);return halus(arah(x,y,perlu).map(v=>v*v),W,H,R(8))}),E=halus(o1.map(v=>v*v),W,H,R(8));
  const E4=halus(o1.map(v=>v*v),W,H,R(4)),o=new Float32Array(n),r=new Float32Array(n),du=new Float32Array(n);
  for(let i=0;i<n;i++){const s=Math.sqrt(Math.max(0,E[i]));o[i]=o1[i]/(s+.03);const dekat=lembut(Math.sqrt(Math.max(0,E4[i])),.08,.17);jk[i]*=dekat;if(!perlu[i])continue;du[i]=E[i]/(Math.min(kon[0][i],kon[1][i])+1e-4);r[i]=lembut(du[i],1.5,2.6)*lembut(s,.05,.1)*lembut(Math.sqrt(Math.max(0,e[i])),.2,.45)*lembut(K[i],.9,.995)*dekat*(1-lawan[i])*(1-jk[i])}
  let u=0,v=0,w=0,cu=0,cv=0;for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const i=y*W+x,D=((x-W/2)/(W*.36))**2+((y-H/2)/(H*.38))**2;if(D<1){u++;v+=jk[i];w+=Math.min(1,jk[i]+r[i]);if(D<.25){cu++;cv+=Math.min(1,jk[i]+r[i])}}}
  return{md,g:o,j:jk.map((v,i)=>Math.min(1,v+r[i])),langsung:jk,lemah:r,W,H,kl,c:c2,s:s2,du,per,lazim,luas:w/u,jelas:v/u,tengah:cv/cu}}
// cadangan untuk gambar kecil (memilih gambar): pola dari arah akhir, titik pusat (+1/2) dan titik cabang (-1/2) di tiga tingkat kehalusan. Sangkutan sekecil beberapa garis tetap dihitung.
function pola(h){const{W,H,c,s,j}=h,n=W*H,T=jarak(h),a=new Float32Array(n),b=new Float32Array(n);for(let i=0;i<n;i++){const w=.03+j[i];a[i]=w*(c[i]*c[i]-s[i]*s[i]);b[i]=w*2*c[i]*s[i]}
  const L=6,w=W/L|0,hh=H/L|0,hasil=[.45,.65,.95].map(k=>{const r=Math.max(2,Math.round(T*k)),A=halus(a,W,H,r),B=halus(b,W,H,r),f=new Float32Array(w*hh),t=[];for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const i=(y*L+3)*W+x*L+3;f[y*w+x]=Math.atan2(B[i],A[i])}
    for(let y=1;y<hh-2;y++)for(let x=1;x<w-2;x++){const X=(x+.5)*L+3,Y=(y+.5)*L+3;if(((X-W/2)/(W*.38))**2+((Y-H/2)/(H*.4))**2>1||!h.kl[(Y|0)*W+(X|0)])continue;const q=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([u,v])=>f[v*w+u]);let z=0;for(let i=0;i<4;i++)z+=sel(q[i],q[(i+1)%4]);if(Math.abs(z)>2.5)t.push({x:X,y:Y,t:z>0?1:-1})}
    for(;;){let m=null;for(const p of t)if(p.t>0)for(const q of t)if(q.t<0){const d=Math.hypot(p.x-q.x,p.y-q.y)/T;if(d<1.5&&(!m||d<m.d))m={d,p,q}}if(!m)break;t.splice(t.indexOf(m.p),1);t.splice(t.indexOf(m.q),1)}
    const inti=t.filter(p=>p.t>0&&((p.x-W/2)/(W*.33))**2+((p.y-H/2)/(H*.36))**2<1),del=t.filter(p=>p.t<0);let jenis="busur",buka=null,kecil=false;
    if(inti.length>=2)jenis="lingkaran";else if(inti.length){const p=inti[0];let C=0,D=0;for(let y=0;y<hh;y++)for(let x=0;x<w;x++){const u=x*L+3-p.x,v=y*L+3-p.y,R=Math.hypot(u,v)/T;if(R<1.5||R>4)continue;const e=f[y*w+x]-Math.atan2(v,u);C+=Math.cos(e);D+=Math.sin(e)}
      buka=Math.atan2(D,C)*180/Math.PI;jenis="sangkutan";if(del.length)kecil=Math.min(...del.map(q=>Math.hypot(q.x-p.x,q.y-p.y)))/T<9}
    return{jenis,inti,del,buka,kecil}}),hit={};hasil.forEach(x=>hit[x.jenis]=(hit[x.jenis]||0)+1);const jenis=Object.keys(hit).sort((x,y)=>hit[y]-hit[x]||(x==="busur"?1:-1))[0],ac=hasil.find(x=>x.jenis===jenis);
  const pusat=ac.inti.length?[ac.inti.reduce((t,p)=>t+p.x,0)/ac.inti.length,ac.inti.reduce((t,p)=>t+p.y,0)/ac.inti.length]:null;
  return{jenis,sepakat:hit[jenis],kecil:!!ac.kecil,buka:ac.buka,pusat,T,inti:ac.inti,del:ac.del,ada:hasil.map(x=>x.jenis)}}
// jarak antargaris (piksel) dari garis yang sudah jelas
function jarak(h){let a=0,b=0;const{W,H,g,langsung:j}=h;for(let y=4;y<H-4;y+=2)for(let x=4;x<W-4;x+=2){const i=y*W+x;if(j[i]<.9)continue;const u=(g[i+1]-g[i-1])/2,v=(g[i+W]-g[i-W])/2;a+=g[i]*g[i];b+=u*u+v*v}return b?jepit(2*Math.PI*Math.sqrt(a/b),4,24):9}
// batas hitam dan jingga, sama dengan yang dilukis: di atasnya garis terbaca jelas
const JELAS=.425,MUTU=.7;
// nama pola yang jujur: pasti hanya kalau semua tingkat sepakat dan garis di sekitar pusatnya jelas
// inti yang garis di sekelilingnya terputus (lipatan, bagian kosong) bisa jadi derau, jadi tidak dipakai untuk memastikan
function sebut(p,hati,ragu){const a=new Set(p.ada),satu=a.size===1,n=p.inti.length;
  if(satu&&p.jenis==='busur'&&!hati)return'busur';
  if(satu&&p.jenis==='sangkutan'&&!ragu)return p.kecil&&p.sudut<50?'belum pasti: sangkutan kecil atau busur runcing':(hati?'mungkin ':'')+(p.kecil?'sangkutan kecil':'sangkutan');
  if(satu&&p.jenis==='lingkaran'&&!ragu&&n===2)return(hati?'mungkin ':'')+'lingkaran';
  const atas=Math.max(n>1?2:n,p.ada.filter(v=>v==='lingkaran').length>1?2:a.size>1?1:0),bawah=Math.min(n-ragu,a.has('busur')?0:a.has('sangkutan')?1:2);
  return satu&&p.jenis==='sangkutan'?'belum pasti: lebih mirip sangkutan'+(p.kecil?' kecil':'')+' daripada busur':atas<2?'belum pasti: busur atau sangkutan kecil':bawah<1?'belum pasti: garis di pusatnya terputus':'belum pasti: sangkutan atau lingkaran'}
// bolehkah hasil ini diloloskan? yang terpenting pusat pola, bukan rata-rata seluruh jari
function nilai(h){const p=h.md||pola(h),{W,H,j}=h,n=W*H,bol=new Float32Array(n);for(let i=0;i<n;i++)bol[i]=h.kl[i]?1-Math.min(1,j[i]*1.3):0;const B=halus(bol,W,H,Math.round(p.T*1.1));let m=0,mx=0,my=0;
  const[cx,cy]=p.pusat||p.lengkung||[W/2,H/2],rx=p.pusat?p.T*6:W*.2,ry=p.pusat?p.T*6:H*.22;let s=0,t=0,jp=0,sp=0,nj=0,js=0,ss=0;for(let y=0;y<H;y+=3)for(let x=0;x<W;x+=3){const i=y*W+x;if(((x-W/2)/(W*.27))**2+((y-H/2)/(H*.3))**2<1&&B[i]>m){m=B[i];mx=x;my=y}const hitam=h.langsung[i]>=JELAS,jingga=!hitam&&j[i]>=JELAS;if(((x-W/2)/(W*.36))**2+((y-H/2)/(H*.38))**2<1){nj++;js+=hitam;ss+=jingga}if(h.kl[i]&&((x-cx)/rx)**2+((y-cy)/ry)**2<1){t++;s+=j[i];jp+=hitam;sp+=jingga}}
  // gumpalan samar terluas di sekitar pusat: garis samar yang berkumpul bisa menyembunyikan lekukan kecil, walau rata-ratanya kecil
  let gumpal=0;const R=Math.round(p.T*3.5),l=Math.max(2,Math.round(W/180));for(let y=Math.round(H*.25);y<H*.78;y+=2*l)for(let x=Math.round(W*.2);x<W*.8;x+=2*l){if(((x-cx)/(W*.27))**2+((y-cy)/(H*.27))**2>1)continue;let a=0,b=0;for(let v=-R;v<=R;v+=l)for(let u=-R;u<=R;u+=l){const X=x+u,Y=y+v;if(u*u+v*v>R*R||X<0||Y<0||X>=W||Y>=H||!h.kl[Y*W+X])continue;a++;if(h.langsung[Y*W+X]<JELAS)b++}if(a)gumpal=Math.max(gumpal,b/a)}
  const inti=t?s/t:0,pusat={jelas:t?jp/t:0,samar:t?sp/t:0},seluruh={jelas:nj?js/nj:0,samar:nj?ss/nj:0};const hati=pusat.jelas<.85||gumpal>=.5;
  const mutu=(p.inti||[]).map(q=>{let a=0,b=0;const r=p.T*2.5;for(let y=Math.max(0,q.y-r|0);y<Math.min(H,q.y+r);y+=2)for(let x=Math.max(0,q.x-r|0);x<Math.min(W,q.x+r);x+=2){if(Math.hypot(x-q.x,y-q.y)>r)continue;a++;if(h.langsung[y*W+x]>=JELAS)b++}return b/a}),ragu=mutu.filter(v=>v<MUTU).length;return{pola:p,inti,pusat,seluruh,gumpal,hati,mutu,label:sebut(p,hati,ragu),lubang:m,letak:[mx,my],luas:h.luas,lolos:h.luas>=.7&&inti>=.8&&m<.75}}
// letak ujung jari di gambar (ukuran berapa pun): bingkai 3:4 selebar jari, mulai dari ujungnya. ujung=false kalau ujungnya terpotong tepi gambar.
function letak(d,W,H){const m=jari(d,W,H),br=[];let maks=0;for(let y=0;y<H;y+=2){let a=-1,b=0,best=0,x0=0;for(let x=0;x<=W;x++){const k=x<W&&m[y*W+x];if(k&&a<0)a=x;if(!k&&a>=0){if(x-a>best){best=x-a;x0=a}a=-1}}br.push([best,x0+best/2]);maks=Math.max(maks,best)}
  if(maks<W*.12)return null;let i=br.findIndex(([l],k)=>l>maks*.35&&k+4<br.length&&br[k+4][0]>maks*.35);if(i<0)return null;const atas=i*2,tinggi=Math.min(br.length,i+Math.round(maks*1.15/2)),isi=br.slice(i+Math.round(maks*.25/2),tinggi).filter(v=>v[0]>maks*.4);if(isi.length<5)return null;
  const l=isi.map(v=>v[0]).sort((a,b)=>a-b)[isi.length*.7|0],cx=isi.map(v=>v[1]).sort((a,b)=>a-b)[isi.length>>1],w=l*1.06,h=w*4/3,ujung=br[1][0]<maks*.62;return{x:cx-w/2,y:ujung?atas-h*.03:0,w,h,ujung,lebar:l/W}}
// lukis hasil: hitam = terbaca jelas, jingga = samar, kosong = tidak terbaca
function lukis(k,h){k.width=h.W;k.height=h.H;const x=k.getContext('2d'),im=x.createImageData(h.W,h.H),n=h.W*h.H;for(let i=0;i<n;i++){const v=lembut(h.g[i],-.3,.3),a=lembut(h.langsung[i],.25,.6),b=(1-a)*lembut(h.lemah[i],.25,.6),q=i*4;im.data[q]=246-v*(a*232+b*46);im.data[q+1]=241-v*(a*229+b*141);im.data[q+2]=230-v*(a*219+b*200);im.data[q+3]=255}x.putImageData(im,0,0)}
return{bersih,jari,pola,jarak,nilai,letak,lukis}})();
if(typeof module!=="undefined")module.exports=Alir;
