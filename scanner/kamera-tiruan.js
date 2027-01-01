// Hanya untuk menguji alur kamera tanpa kamera: buka halaman dengan ?kamera=tiruan ?kamera=buram, atau ?kamera=foto (tombol contoh memakai jalur foto dari HP). Memakai sidik jari buatan (contoh.jpg).
{const m=new URLSearchParams(location.search).get('kamera');
if(m){const k=Object.assign(document.createElement('canvas'),{width:1080,height:1920}),x=k.getContext('2d'),g=new Image();g.src='contoh.jpg';let t=0;
  if(m==='foto')addEventListener('load',()=>{document.getElementById('contoh').onclick=()=>{x.filter='none';x.fillStyle='#222';x.fillRect(0,0,1080,1920);x.drawImage(g,150,500,780,1040);k.toBlob(b=>{const d=new DataTransfer();d.items.add(new File([b],'uji.jpg',{type:'image/jpeg'}));const i=document.getElementById('kameraHp');i.files=d.files;i.dispatchEvent(new Event('change'))},'image/jpeg',.95)}});
  setInterval(()=>{t++;if(m==='foto')return;const b=m==='buram'?14:Math.max(.5,6*Math.sin(t/25));x.filter='none';x.fillStyle='#222';x.fillRect(0,0,1080,1920);x.filter=`blur(${b}px)`;x.drawImage(g,360+6*Math.sin(t/9),720+6*Math.cos(t/7),360,480)},60);
  Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>k.captureStream(15),enumerateDevices:async()=>[]},configurable:true});
  addEventListener('DOMContentLoaded',()=>document.querySelector('.merek').textContent='Uji dengan kamera tiruan, bukan jari asli')}}
