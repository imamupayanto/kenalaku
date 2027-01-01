// Membandingkan dua hasil scan jari yang sama. Satu petak kecil dicari letaknya dulu, lalu kecocokan ditumbuhkan petak demi petak ke sekitarnya,
// sehingga jari yang bergeser, berputar, atau melengkung berbeda tetap bisa bertemu. Angka sudah dikurangi kebetulan (dua jari beda mendekati 0).
const Cocok=(()=>{
const W=360,H=480,N=W*H,jepit=(v,a,b)=>v<a?a:v>b?b:v,NX=13,NY=17,DX=(W-1)/(NX-1),DY=(H-1)/(NY-1);
// hasil boleh berukuran lain; dibaca di bidang 360x480
const peta=h=>{const o=new Float32Array(N),z=h.W?h.W/W:1,w=h.W||W;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(z===1){const i=y*W+x;o[i]=jepit(h.g[i],-1.5,1.5)*h.j[i];continue}let s=0,n=0;for(let b=Math.floor(y*z);b<Math.ceil((y+1)*z);b++)for(let a=Math.floor(x*z);a<Math.ceil((x+1)*z);a++){const i=b*w+a;s+=jepit(h.g[i],-1.5,1.5)*h.j[i];n++}o[y*W+x]=s/n}return o};
function putar(a,t,z){const o=new Float32Array(N),c=Math.cos(t)/z,s=Math.sin(t)/z;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x-W/2,v=y-H/2,X=c*u-s*v+W/2,Y=s*u+c*v+H/2;if(X<0||Y<0||X>=W-1||Y>=H-1)continue;const x0=X|0,y0=Y|0,f=X-x0,g=Y-y0,q=y0*W+x0;o[y*W+x]=(a[q]*(1-f)+a[q+1]*f)*(1-g)+(a[q+W]*(1-f)+a[q+W+1]*f)*g}return o}
function petak(a,cx,cy,R,L){const o=[];let e=0,n=0;for(let y=-R;y<=R;y+=L)for(let x=-R+((y/L)&1);x<=R;x+=L){if(x*x+y*y>R*R)continue;n++;const X=cx+x,Y=cy+y;if(X<0||Y<0||X>=W||Y>=H)continue;const v=a[Y*W+X];if(v){o.push(x,y,v);e+=v*v}}return{t:o,e,isi:o.length/3/n}}
function kena(p,b,X,Y){let s=0,e=0;const t=p.t;for(let i=0;i<t.length;i+=3){const x=X+t[i],y=Y+t[i+1];if(x<0||y<0||x>=W||y>=H)continue;const v=b[y*W+x];s+=t[i+2]*v;e+=v*v}return e<p.e*.3?0:s/Math.sqrt(p.e*e+1e-6)}
async function banding(h1,h2,jeda=async()=>{}){
  const a=peta(h1),b=peta(h2),benih=[];for(const[x,y]of[[.5,.3],[.34,.4],[.66,.4],[.5,.5],[.36,.62],[.64,.62],[.5,.72]]){const p=petak(a,Math.round(x*W),Math.round(y*H),34,4);if(p.isi>.7)benih.push({p,x:Math.round(x*W),y:Math.round(y*H)})}
  const calon=[];for(const z of[1,.9,1.11]){for(let t=-24;t<=24;t+=4){const r=putar(b,t*Math.PI/180,z);for(const s of benih){let m={k:0};for(let dy=-44;dy<=44;dy+=2)for(let dx=-38;dx<=38;dx+=2){const k=kena(s.p,r,s.x+dx,s.y+dy);if(k>m.k)m={k,dx,dy}}if(m.k>.25)calon.push({...m,t,z,s})}await jeda()}}
  calon.sort((x,y)=>y.k-x.k);let top=null;const simpul=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=Math.round(i*DX),y=Math.round(j*DY);simpul.push({x,y,p:petak(a,x,y,23,2)})}
  const cache={};for(const c of calon.slice(0,30)){const key=c.t+'_'+c.z,r=cache[key]||(cache[key]=putar(b,c.t*Math.PI/180,c.z)),U=new Float32Array(NX*NY),V=new Float32Array(NX*NY),K=new Float32Array(NX*NY),coba=new Uint8Array(NX*NY);
    const cari=(q,dx,dy,S)=>{const n=simpul[q];let m={k:-1};for(let v=-S;v<=S;v++)for(let u=-S;u<=S;u++){const k=kena(n.p,r,n.x+Math.round(dx)+u,n.y+Math.round(dy)+v);if(k>m.k)m={k,u:Math.round(dx)+u,v:Math.round(dy)+v}}return m};
    let q0=Math.round(c.s.y/DY)*NX+Math.round(c.s.x/DX),m=cari(q0,c.dx,c.dy,3);if(m.k<.5)continue;U[q0]=m.u;V[q0]=m.v;K[q0]=m.k;coba[q0]=1;
    for(;;){let pilih=-1,pu=0,pv=0,skor=0;for(let q=0;q<NX*NY;q++){if(coba[q]||simpul[q].p.isi<.5)continue;const x=q%NX,y=q/NX|0;let t=0,u=0,v=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=NX||Y>=NY)continue;const k=K[Y*NX+X];if(!k)continue;const w=k/(a*a+b*b);t+=w;u+=w*U[Y*NX+X];v+=w*V[Y*NX+X]}if(t>skor){skor=t;pilih=q;pu=u/t;pv=v/t}}
      if(pilih<0||skor<.45)break;coba[pilih]=1;const g=cari(pilih,pu,pv,2);if(g.k>.5){U[pilih]=g.u;V[pilih]=g.v;K[pilih]=g.k}}
    let n=0,s=0;for(const k of K)if(k){n++;s+=k}if(!top||s>top.s)top={s,n,U,V,K,r,c};await jeda()}
  let tot=0;for(const s of simpul)if(s.p.isi>=.5)tot++;if(!top||tot<12)return{sama:top||tot>=12?0:null,luas:0,k:0,t:0,z:1};
  // bagian jari yang bertemu, dikali seberapa sama garisnya di situ
  let sm=0,l=0;for(let q=0;q<NX*NY;q++)if(top.K[q]){const n=simpul[q],t=n.p.t;for(let i=0;i<t.length;i+=3){if(Math.abs(t[i])>15||Math.abs(t[i+1])>15||Math.abs(t[i+2])<.3)continue;const x=n.x+t[i]+top.U[q],y=n.y+t[i+1]+top.V[q];if(x<0||y<0||x>=W||y>=H)continue;const v=top.r[y*W+x];if(Math.abs(v)<.3)continue;l++;if(v*t[i+2]>0)sm++}}
  return{sama:l?jepit(2*sm/l-1,0,1):0,luas:top.n/tot,n:top.n,k:top.c.k,t:top.c.t,z:top.c.z}}
return{banding}})();
if(typeof module!=='undefined')module.exports=Cocok;
