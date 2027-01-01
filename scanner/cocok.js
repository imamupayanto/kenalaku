// Membandingkan dua hasil scan jari yang sama: diputar, diperbesar, digeser, dan dilenturkan sedikit sampai garisnya bertemu, lalu dihitung berapa bagian garis yang sama.
// Garis dari dua jari berbeda tetap bertemu sekitar separuhnya karena kebetulan, jadi yang dilaporkan sudah dikurangi kebetulan itu.
const Cocok=(()=>{
const G=typeof Gabung!=='undefined'?Gabung:require('./gabung.js'),{W,H}=G,N=W*H;
const jepit=(v,a,b)=>v<a?a:v>b?b:v;
const peta=h=>{const o=new Float32Array(N);for(let i=0;i<N;i++)o[i]=jepit(h.g[i],-1.5,1.5)*h.j[i];return o};
function putar(a,t,z){const o=new Float32Array(N),c=Math.cos(t)/z,s=Math.sin(t)/z;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x-W/2,v=y-H/2,X=c*u-s*v+W/2,Y=s*u+c*v+H/2;if(X<0||Y<0||X>=W-1||Y>=H-1)continue;const x0=X|0,y0=Y|0,f=X-x0,g=Y-y0,q=y0*W+x0;o[y*W+x]=(a[q]*(1-f)+a[q+1]*f)*(1-g)+(a[q+W]*(1-f)+a[q+W+1]*f)*g}return o}
async function banding(h1,h2,jeda=async()=>{}){
  const a=peta(h1),b=peta(h2),A=G.setengah(a);let m={k:-9};
  for(const z of[1,.93,1.07,.87,1.14]){for(let t=-16;t<=16;t+=4){const r=putar(b,t*Math.PI/180,z),g=G.geser(A,G.setengah(r),24,8);if(g.k>m.k)m={...g,t,z}}await jeda()}
  const c=m;for(const dz of[-.03,0,.03]){for(const dt of[-2,0,2]){const r=putar(b,(c.t+dt)*Math.PI/180,c.z+dz),g=G.geser(A,G.setengah(r),24,7);if(g.k>m.k)m={...g,t:c.t+dt,z:c.z+dz}}await jeda()}
  const r=putar(b,m.t*Math.PI/180,m.z);let f=G.lentur(a,r,G.bidang(2,2,m.x,m.y),5,7,60,6,3);f=G.lentur(a,r,f,5,7,50,3,2);
  const p=G.tarik(r,G.lebar(f,f.u),G.lebar(f,f.v));let s=0,n=0,l=0;
  for(let y=50;y<H-50;y+=2)for(let x=40;x<W-40;x+=2){if(((x-W/2)/(W*.36))**2+((y-H/2)/(H*.38))**2>1)continue;n++;const i=y*W+x;if(Math.abs(a[i])<.3||Math.abs(p[i])<.3)continue;l++;if(a[i]*p[i]>0)s++}
  return{sama:l>n*.2?jepit(2*s/l-1,0,1):null,luas:l/n,k:m.k,t:m.t,z:m.z}}
return{banding}})();
if(typeof module!=='undefined')module.exports=Cocok;
