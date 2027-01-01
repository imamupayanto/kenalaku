// Hanya untuk menguji alur kamera tanpa kamera: buka halaman dengan ?kamera=tiruan atau ?kamera=buram. Memakai sidik jari buatan (contoh.jpg).
{const m=new URLSearchParams(location.search).get('kamera');
if(m){const k=Object.assign(document.createElement('canvas'),{width:1080,height:1920}),x=k.getContext('2d'),g=new Image();g.src='contoh.jpg';let t=0;
  setInterval(()=>{t++;const b=m==='buram'?14:Math.max(.5,6*Math.sin(t/25));x.filter='none';x.fillStyle='#222';x.fillRect(0,0,1080,1920);x.filter=`blur(${b}px)`;x.drawImage(g,360+6*Math.sin(t/9),720+6*Math.cos(t/7),360,480)},60);
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>k.captureStream(15),enumerateDevices:async()=>[]},configurable:true});
  addEventListener('DOMContentLoaded',()=>document.querySelector('.merek').textContent='Uji dengan kamera tiruan, bukan jari asli')}}
