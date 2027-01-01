// Gambar hitam putih dari foto jari: garis yang memang ada di foto diperjelas menurut arahnya, bagian yang tidak terbaca dibiarkan kosong.
// Bagian kosong boleh diisi garis PREDIKSI (tebak): sambungan dari garis di sekitarnya, digambar lebih tipis. Prediksi hanya untuk gambar, tidak pernah dibaca pola.js.
// Tidak ada pola contoh. Semua dihitung di HP.
const Garis=(()=>{
function kotak(a,W,H,r){const b=new Float32Array(a.length),c=new Float32Array(a.length),n=2*r+1;
  for(let y=0;y<H;y++){let s=0;const o=y*W;for(let k=-r;k<=r;k++)s+=a[o+Math.min(W-1,Math.max(0,k))];for(let x=0;x<W;x++){b[o+x]=s/n;s+=a[o+Math.min(W-1,x+r+1)]-a[o+Math.max(0,x-r)]}}
  for(let x=0;x<W;x++){let s=0;for(let k=-r;k<=r;k++)s+=b[Math.min(H-1,Math.max(0,k))*W+x];for(let y=0;y<H;y++){c[y*W+x]=s/n;s+=b[Math.min(H-1,y+r+1)*W+x]-b[Math.max(0,y-r)*W+x]}}
  return c}
const halus=(a,W,H,r)=>kotak(kotak(a,W,H,r),W,H,r),jepit=(v,a,b)=>v<a?a:v>b?b:v,lembut=(v,a,b)=>{v=jepit((v-a)/(b-a),0,1);return v*v*(3-2*v)};
// g: garis (+ terang, - gelap), j: kejelasan 0..1 tiap piksel
function bersih(d,W=360,H=480){
  const n=W*H,g=new Float32Array(n),kl=new Float32Array(n);
  for(let i=0;i<n;i++){const r=d[i*4],h=d[i*4+1],b=d[i*4+2];g[i]=.3*r+.59*h+.11*b;kl[i]=r>45&&r>b*1.08?1:0}
  const h=halus(g,W,H,1),l=halus(g,W,H,6),p=new Float32Array(n),q=new Float32Array(n);
  for(let i=0;i<n;i++){p[i]=(h[i]-l[i])/Math.max(20,l[i])*100;q[i]=p[i]*p[i]}
  const e=halus(q,W,H,12);for(let i=0;i<n;i++)if(!(e[i]>0))e[i]=0;for(let i=0;i<n;i++)p[i]=jepit(p[i]/(Math.sqrt(e[i])+.35),-2.5,2.5);
  const a=new Float32Array(n),b=new Float32Array(n),t=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,u=p[i+1]-p[i-1],v=p[i+W]-p[i-W];a[i]=u*u-v*v;b[i]=2*u*v;t[i]=u*u+v*v}
  const A=halus(a,W,H,6),B=halus(b,W,H,6),C=halus(t,W,H,6),K=halus(kl,W,H,7),j=new Float32Array(n),c=new Float32Array(n),s=new Float32Array(n);
  for(let i=0;i<n;i++){const f=Math.atan2(-B[i],-A[i])/2;c[i]=Math.cos(f);s[i]=Math.sin(f);j[i]=lembut(Math.hypot(A[i],B[i])/(C[i]+1e-6),.28,.5)*lembut(Math.sqrt(e[i]),.35,.8)*(1-lembut(Math.sqrt(e[i]),18,28))*lembut(K[i],.9,.995)}
  const tapis=(z,ker,dx,dy)=>{const o=new Float32Array(n),r=ker.length-1,m=r+2;for(let y=m;y<H-m;y++)for(let x=m;x<W-m;x++){const i=y*W+x;if(j[i]<.01)continue;const u=dx?c[i]:-s[i],v=dx?s[i]:c[i];let w=ker[0]*z[i];
    for(let k=1;k<=r;k++)for(const S of[k,-k]){const X=x+S*u,Y=y+S*v,X0=X|0,Y0=Y|0,fx=X-X0,fy=Y-Y0,q=Y0*W+X0;w+=ker[k]*((z[q]*(1-fx)+z[q+1]*fx)*(1-fy)+(z[q+W]*(1-fx)+z[q+W+1]*fx)*fy)}o[i]=w}return o};
  const gs=(m,s)=>{const k=[];let t=0;for(let i=0;i<=m;i++){k.push(Math.exp(-i*i/2/s/s));t+=k[i]*(i?2:1)}return k.map(v=>v/t)},sempit=gs(7,1.1),lebar=gs(7,3.4);
  const o=tapis(tapis(p,gs(7,3.4),true),sempit.map((v,i)=>v-lebar[i]),false); // sepanjang garis dihaluskan, melintang garis dipertajam
  const E=halus(o.map(v=>v*v),W,H,8);for(let i=0;i<n;i++)o[i]/=Math.sqrt(Math.max(0,E[i]))+.04;
  let u=0,v=0;for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)if(((x-W/2)/(W*.36))**2+((y-H/2)/(H*.38))**2<1){u++;v+=j[y*W+x]}
  return{g:o,j,W,H,c,s,kl,luas:v/u}} // luas: bagian oval yang garisnya terbaca, 0..1
// kotak jari di foto (dari warna kulit), untuk memusatkan jari yang kecil atau tergeser. null = sudah pas
function bingkai(d,W=360,H=480){const kx=new Float32Array(W/6),ky=new Float32Array(H/6);let n=0;
  for(let y=0;y<H;y+=6)for(let x=0;x<W;x+=6){const i=(y*W+x)*4;if(d[i]>45&&d[i]>d[i+2]*1.12&&d[i]>d[i+1]*1.04){kx[x/6]++;ky[y/6]++;n++}}
  if(n<400)return null;const batas=(a,m)=>{const q=Math.max(...a)*m;let i=0,j=a.length-1;while(a[i]<q)i++;while(a[j]<q)j--;return[i*6,j*6+6]};
  const[x0,x1]=batas(kx,.3),[y0,y1]=batas(ky,.3),z=jepit(Math.min(W*.93/(x1-x0),H*.95/(y1-y0)),1,1.7),cx=(x0+x1)/2,cy=(y0+y1)/2;
  return z<1.08&&Math.abs(cx-W/2)<14&&Math.abs(cy-H/2)<18?null:{x:cx-W/2/z,y:cy-H/2/z,w:W/z,h:H/z}}
// Garis prediksi: arah dan jarak garis di sekitar bagian kosong diteruskan ke dalamnya, lalu garis asli ditumbuhkan sepanjang arah itu.
// Hanya sejauh sekitar lima garis dari bagian yang terbaca, jadi bagian kosong yang besar tetap kosong di tengahnya; kalau separuh jari lebih tidak terbaca, tidak menebak sama sekali.
function tebak(h){const{W,H,g,c,s,kl}=h,n=W*H,t=new Float32Array(n);if(h.luas<.45)return h;h.t=t;
  // tepi bagian kosong sering berisi garis semu, jadi ikut dianggap kosong
  const j=new Float32Array(n);{const a=halus(h.j,W,H,4);for(let i=0;i<n;i++)j[i]=h.j[i]*lembut(a[i],.62,.93)}h.p=j;
  const X=new Float32Array(n),Y=new Float32Array(n),P=new Float32Array(n),Q=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,w=j[i];if(w<.05)continue;X[i]=w*(c[i]*c[i]-s[i]*s[i]);Y[i]=w*2*c[i]*s[i];if(w>.6){const a=(g[i+1]-g[i-1])/2,b=(g[i+W]-g[i-W])/2;P[i]=a*a+b*b;Q[i]=g[i]*g[i]}}
  const m=(a,r)=>halus(a,W,H,r),X1=m(X,8),Y1=m(Y,8),X2=m(X,17),Y2=m(Y,17),X3=m(X,34),Y3=m(Y,34),P2=m(P,30),Q2=m(Q,30),K=m(kl,16),k4=m(kl,5),px=[];
  // jarak ke garis asli terdekat, dari bagian yang terbaca utuh (bukan bintik)
  const J=m(j,6),D=new Float32Array(n);for(let i=0;i<n;i++)D[i]=J[i]>.55?0:999;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;D[i]=Math.min(D[i],D[i-1]+1,D[i-W]+1,D[i-W-1]+1.41,D[i-W+1]+1.41)}
  for(let y=H-2;y>0;y--)for(let x=W-2;x>0;x--){const i=y*W+x;D[i]=Math.min(D[i],D[i+1]+1,D[i+W]+1,D[i+W+1]+1.41,D[i+W-1]+1.41)}
  const u=new Float32Array(n),ar=new Uint8Array(n),pr=new Uint8Array(n);
  for(let y=16;y<H-16;y++)for(let x=16;x<W-16;x++){const i=y*W+x;u[i]=jepit(g[i],-1.4,1.4)*j[i];if(j[i]>.93)continue;
    const d=(1-lembut(D[i],34,50))*Math.max(lembut(k4[i],.9,.995),lembut(K[i],.88,.96));if(d<.05)continue;t[i]=d;
    let f=Math.atan2(Y1[i]+.05*Y2[i]+.002*Y3[i],X1[i]+.05*X2[i]+.002*X3[i])/2;if(f<0)f+=Math.PI;ar[i]=Math.round(f/Math.PI*32)%32;
    pr[i]=jepit(Math.round(2*Math.PI*Math.sqrt((Q2[i]+1e-6)/(P2[i]+1e-6))),5,15);px.push(i)}
  const bank={},inti=(p,k)=>bank[p*32+k]||(bank[p*32+k]=(()=>{const r=Math.min(15,Math.ceil(p*1.15)),sg=p*.5,a=k*Math.PI/32,o=[],w=[];let sum=0,abs=0;for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const e=x*x+y*y;if(e>r*r||x+y&1)continue;const v=Math.exp(-e/2/sg/sg)*Math.cos(2*Math.PI*(-x*Math.sin(a)+y*Math.cos(a))/p);o.push(y*W+x);w.push(v);sum+=v}for(let i=0;i<w.length;i++){w[i]-=sum/w.length;abs+=Math.abs(w[i])}return{o:Int32Array.from(o),w:Float32Array.from(w,v=>v/abs*3.4)}})());
  for(let q=0;q<6;q++)for(let z=0;z<px.length;z++){const i=px[q&1?px.length-1-z:z],{o,w}=inti(pr[i],ar[i]);let v=0;for(let k=0;k<o.length;k++)v+=w[k]*u[i+o[k]];v=v/(1+Math.abs(v)*.55);u[i]=jepit(g[i],-1.4,1.4)*j[i]+v*(1-j[i])}
  let y=0;for(const i of px)if(t[i]*(1-j[i])>.4)y++;h.u=u;h.isi=y/n;return h}
// lukis bagian di sekitar pusat ke kanvas 2D: garis hitam di atas putih gading
function lukis(x,h,pusat,lebar=250){const{width:w,height:t}=x.canvas,im=x.createImageData(w,t),z=lebar/w,W=h.W,H=h.H,cx=jepit(pusat[0],lebar*.42,W-lebar*.42),cy=jepit(pusat[1],t*z*.42,H-t*z*.42);
  const amb=(a,X,Y)=>{if(X<0||Y<0||X>=W-1||Y>=H-1)return 0;const x0=X|0,y0=Y|0,u=X-x0,v=Y-y0,q=y0*W+x0;return(a[q]*(1-u)+a[q+1]*u)*(1-v)+(a[q+W]*(1-u)+a[q+W+1]*u)*v};
  for(let y=0;y<t;y++)for(let i=0;i<w;i++){const X=cx+(i-w/2)*z,Y=cy+(y-t/2)*z,j=lembut(amb(h.t?h.p:h.j,X,Y),.15,.6),d=h.t?amb(h.t,X,Y)*(1-j):0,v=lembut(amb(h.g,X,Y),-.28,.28)*j+(d>.01?lembut(amb(h.u,X,Y),-.2,.2)*d*.42:0),k=(y*w+i)*4;im.data[k]=246-v*232;im.data[k+1]=241-v*229;im.data[k+2]=230-v*219;im.data[k+3]=255}
  x.putImageData(im,0,0)}
// untuk uji: hasil bersih sebagai foto kulit lagi
const rgba=h=>{const d=new Uint8ClampedArray(h.g.length*4);for(let i=0;i<h.g.length;i++){const v=150+jepit(h.g[i],-1.5,1.5)*14*h.j[i];d[i*4]=v*1.12;d[i*4+1]=v*.85;d[i*4+2]=v*.72;d[i*4+3]=255}return d};
// titik tengah bagian yang terbaca, dan luasnya (0..1)
function tengah(h){let a=0,x0=0,y0=0;for(let y=0;y<h.H;y+=4)for(let x=0;x<h.W;x+=4){const v=h.j[y*h.W+x];a+=v;x0+=v*x;y0+=v*y}return a?[x0/a,y0/a]:[h.W/2,h.H/2]}
return{bersih,tebak,bingkai,tengah,lukis,rgba}})();
if(typeof module!=="undefined")module.exports=Garis;
