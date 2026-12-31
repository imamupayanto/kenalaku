// Mesin gabungan KenalAku: 60% jawaban + 30% pola jari + 10% golongan darah. Rumus percobaan sendiri, belum terbukti ilmiah.
// Sumbu: kv (+ konkret, - visioner), ar (+ analitis, - relasional), ie (+ ke dalam, - ke luar).
// Pembaca pola hanya membedakan busur, sangkutan (dua arah), dan lingkaran, jadi hanya itu yang dinilai.
// Nilai = angka blueprint v3.0 dirata-rata menurut perkiraan sebaran anak polanya; angka sebaran itu asumsi kasar.
const SEBAR={kelingking:.61,jempol:.04,lingkaran:.30,busur:.05};
const MENTAH={kelingking:[.10,-.10,-.15],jempol:[-.45,.30,.05],lingkaran:[.035,.24,.27],busur:[.35,.13,.17]};
const TENGAH=[0,1,2].map(i=>Object.keys(SEBAR).reduce((a,k)=>a+SEBAR[k]*MENTAH[k][i],0));
const NILAI=Object.fromEntries(Object.keys(MENTAH).map(k=>[k,MENTAH[k].map((v,i)=>v-TENGAH[i])])); // dipusatkan: orang rata-rata bernilai 0
NILAI.sangkutan=[0,1,2].map(i=>(NILAI.kelingking[i]*SEBAR.kelingking+NILAI.jempol[i]*SEBAR.jempol)/(SEBAR.kelingking+SEBAR.jempol)); // arah tidak terbaca
const SKALA=[.45,.45,.35],BOBOT={tes:.6,jari:.3,darah:.1},AMBANG=.17,NAMA_KODE=["Ki","Ke","Ai","Ae","Vi","Ve","Ri","Re","N"];
// Golongan darah: gagasan populer dari Jepang (A rapi, B bebas dan kreatif, O luwes dan memimpin, AB rasional) dipindah ke sumbu kita. Pilihan kami sendiri, bukan bukti.
// Diseimbangkan dengan perkiraan sebaran golongan darah di Indonesia (O .37, B .29, A .26, AB .08) supaya tidak memihak satu karakter.
const DARAH_MENTAH={A:[.8,.35,.6],B:[-.9,-.1,.3],O:[.2,-.5,-.7],AB:[-.1,1,.2]},DARAH_SEBAR={A:.26,B:.29,O:.37,AB:.08};
const KUAT_DARAH=.7; // ditahan supaya darah terutama menentukan saat hasilnya hampir seri
const NILAI_DARAH=Object.fromEntries(Object.entries(DARAH_MENTAH).map(([g,v])=>[g,v.map((x,i)=>KUAT_DARAH*(x-Object.keys(DARAH_MENTAH).reduce((a,k)=>a+DARAH_SEBAR[k]*DARAH_MENTAH[k][i],0)))]));
const jepit=v=>Math.max(-1,Math.min(1,v));
// 8 pertanyaan dua sisi. s = sumbu, a = arah bila condong ke pernyataan pertama.
const SOAL=[
{t:"Belajar hal baru",p:["Langsung praktik dengan contoh nyata","Pahami dulu ide besarnya"],s:0,a:1},
{t:"Mengambil keputusan penting",p:["Perasaan orang yang utama","Data dan logika yang utama"],s:1,a:-1},
{t:"Memulihkan tenaga",p:["Sendirian, dengan caraku sendiri","Bersama orang, di tempat ramai"],s:2,a:1},
{t:"Yang sering kamu pikirkan",p:["Kemungkinan dan ide masa depan","Hal nyata yang perlu beres hari ini"],s:0,a:-1},
{t:"Yang membuatmu semangat bekerja",p:["Tugas yang jelas dan tertata","Hubungan yang rukun dan hangat"],s:1,a:1},
{t:"Yang paling memacumu",p:["Pujian dan suasana nyaman","Tantangan dan target tinggi"],s:2,a:-1},
{t:"Cara bekerja",p:["Alur rutin yang sudah teruji","Cara baru yang belum pernah dicoba"],s:0,a:1},
{t:"Menghadapi masalah rumit",p:["Kubicarakan dengan yang terlibat","Kupecah jadi langkah-langkah"],s:1,a:-1}];
const BANYAK=SOAL.length;
// jawab: 8 angka 0..4 (0 = sangat condong ke pernyataan pertama). jari: [{no 0-4, jenis, arah}] yang terbaca saja.
// darah: "A", "B", "AB", "O", atau kosong (tidak tahu). Bagian yang kosong dibagi ke bagian lain sebanding bobotnya.
function hitung(jawab,jari,darah){
  const q=[0,0,0],m=[0,0,0];jawab.forEach((x,i)=>{q[SOAL[i].s]+=SOAL[i].a*(2-x)/2;m[SOAL[i].s]++});q.forEach((v,i)=>q[i]=v/m[i]);
  const b=[0,0,0];let w=0;for(const j of jari){const v=NILAI[j.jenis==="sangkutan"?j.arah||"sangkutan":j.jenis],p=j.no<2?1.2:.9;w+=p;v.forEach((x,i)=>b[i]+=x*p)}
  if(w)b.forEach((v,i)=>b[i]=jepit(v/w/SKALA[i]));
  const g=NILAI_DARAH[darah],B=[BOBOT.tes,BOBOT.jari*jari.length/10,g?BOBOT.darah:0],n=B[0]+B[1]+B[2],[bt,bj,bd]=B.map(v=>v/n),campur=(x,y,w)=>q.map((v,i)=>(1-x-y)*v+x*b[i]+y*(w?w[i]:0)),z=campur(bj,bd,g),tb=bt+bj;
  return{kode:pilih(z,jawab),hanyaTes:pilih(q,jawab),tanpaDarah:pilih(campur(bj/tb,0),jawab),z,q,b,bobot:{tes:bt,jari:bj,darah:bd}}}
function pilih(z,jawab){
  if(Math.hypot(z[0],z[1])<AMBANG)return 8;
  const genap=jawab.reduce((a,b)=>a+b,0)%2===0,d=Math.abs(z[0])-Math.abs(z[1]); // seri persis (biasanya tanpa jari): jangan selalu memihak satu sisi
  const kv=Math.abs(d)<1e-9?genap:d>0,ke=kv?(z[0]>0?0:4):(z[1]>0?2:6);
  let ie=z[2];if(Math.abs(ie)<1e-9)ie=SOAL.reduce((a,o,i)=>a||(o.s===2?o.a*(2-jawab[i]):0),0)||(genap?1:-1);
  return ke+(ie>0?0:1)}
if(typeof module!=="undefined")module.exports={SOAL,BANYAK,NILAI,SEBAR,DARAH_SEBAR,hitung,NAMA_KODE};

// Isi laporan dewasa, tulisan sendiri. g = latar, a = garis. l = lambang (garis, kotak 100x100).
const ISI=[
{n:"Eksekutor Disiplin",r:"Konkret, mengarah ke dalam",g:"#38260b",a:"#f2c75c",t:"Tekun setiap hari, rapi sampai selesai.",kunci:["Telaten","Teratur","Setia","Tahan lama"],
inti:"Kamu percaya pada yang nyata dan terbukti. Hal kecil yang kamu kerjakan dengan disiplin setiap hari pelan-pelan jadi hasil besar, dan orang merasa aman karena kamu bisa diandalkan.",
kuat:[["Bisa dipegang","Kalau kamu sudah mengiyakan, pekerjaan itu sampai selesai."],["Ingat hal kecil","Tanggal, janji, letak barang. Yang orang lain lupa, kamu masih simpan."],["Tahan mengulang","Kamu sabar berlatih sampai tanganmu hafal sendiri."]],
jaga:[["Gelisah saat rencana berubah","Siapkan satu rencana cadangan sejak awal."],["Lama mencoba cara baru","Coba di urusan kecil dulu, seminggu saja."],["Lupa istirahat","Tulis waktu istirahat di jadwal, seperti janji lain."]],
belajar:["Kamu cepat mahir kalau ada contoh, langkah, dan jam yang tetap.",["Ikuti satu panduan sampai tuntas","Catat langkahnya dengan tangan","Ulangi besok di jam yang sama"]],
gerak:"Hasil yang terlihat bertambah sedikit setiap hari.",
kerja:[["Keuangan dan kas","Administrasi","Produksi rumahan","Layanan kesehatan","Usaha pesanan rutin"],"Tempat yang jelas tugasnya, jelas waktunya, dan menghargai ketelitian."],
relasi:["Kamu menunjukkan sayang lewat perbuatan: menyiapkan, mengingatkan, membereskan. Orang kadang tidak sadar itu tanda cinta, jadi sesekali ucapkan.","Beri tahu perubahan lebih awal, dan hargai usaha yang kamu lakukan diam-diam."],
tips:["Pilih satu kebiasaan dan jaga tujuh hari.","Coba satu cara baru untuk satu urusan kecil.","Ucapkan terima kasih pada diri sendiri malam ini."],
l:"M50 14v8M50 78v8M14 50h8M78 50h8M50 22a28 28 0 1 0 .1 0M50 34v17l11 8"},
{n:"Penggerak Lapangan",r:"Konkret, mengarah ke luar",g:"#4a1b10",a:"#ff9f78",t:"Turun tangan dulu, hasilnya terlihat.",kunci:["Gesit","Berani","Praktis","Penuh tenaga"],
inti:"Kamu paling hidup di lapangan. Ketika orang lain masih membahas, kamu sudah melihat peluang di depan mata dan mulai mengerjakannya.",
kuat:[["Cepat bertindak","Kamu tidak menunggu sempurna untuk memulai."],["Peka pada peluang","Kamu melihat kesempatan yang orang lain lewati begitu saja."],["Membawa tenaga","Kehadiranmu membuat suasana lesu jadi hidup."]],
jaga:[["Cepat bosan","Pecah pekerjaan panjang jadi babak pendek."],["Memutuskan terlalu cepat","Untuk hal besar, tunggu satu malam."],["Belanja spontan","Pisahkan uang kebutuhan sebelum uang senang-senang."]],
belajar:["Kamu paham lewat tangan, bukan lewat teori panjang.",["Tonton sebentar, lalu langsung tiru","Belajar 20 menit, jeda 5 menit","Minta koreksi setelah mencoba"]],
gerak:"Tantangan yang hasilnya langsung terasa.",
kerja:[["Penjualan","Jualan online","Acara dan wisata","Kuliner","Pekerjaan lapangan"],"Tempat yang ramai, bergerak, dan memberi ruang untuk memutuskan sendiri."],
relasi:["Kamu mengajak orang menikmati hari ini. Teman mencarimu saat butuh hiburan atau butuh orang yang siap berangkat.","Bicaralah singkat dan langsung, lalu ajak kamu melakukan sesuatu bersama."],
tips:["Tuntaskan satu hal yang tertunda sebelum memulai yang baru.","Tunda satu pembelian sampai besok.","Ajak satu orang terdekat jalan pagi."],
l:"M50 12 57 41 86 50 57 59 50 88 43 59 14 50 43 41z"},
{n:"Spesialis Strategis",r:"Analitis, mengarah ke dalam",g:"#0e2a47",a:"#93cbf2",t:"Satu keahlian, dikuasai sampai dasar.",kunci:["Mendalam","Teliti","Tenang","Mandiri"],
inti:"Kamu tidak puas dengan jawaban di permukaan. Beri kamu ruang yang tenang, dan kamu akan kembali membawa pemahaman yang utuh.",
kuat:[["Tahan berkonsentrasi","Kamu bisa menekuni satu hal lebih lama dari kebanyakan orang."],["Berpikir runtut","Pendapatmu punya alasan, bukan sekadar perasaan sesaat."],["Mandiri","Kamu mencari jawabannya sendiri sebelum bertanya."]],
jaga:[["Terlihat menjauh","Bilang saja: aku sedang berpikir, nanti kita lanjut."],["Menunggu terlalu yakin","Tetapkan batas waktu untuk memutuskan."],["Kritik terdengar tajam","Sebut dulu yang sudah baik, baru yang kurang."]],
belajar:["Kamu perlu tahu alasannya dulu, baru caranya melekat.",["Pilih satu topik saja","Matikan notifikasi selama 40 menit","Jelaskan ulang dengan kata sendiri"]],
gerak:"Pertanyaan sulit dan waktu untuk memecahkannya.",
kerja:[["Teknologi dan data","Riset","Pajak dan pembukuan","Teknik dan perbaikan","Farmasi dan laboratorium"],"Tempat yang tenang, menghargai keahlian, dan tidak banyak rapat."],
relasi:["Lingkaranmu mungkin kecil, tetapi dalam. Kamu setia pada orang yang mengerti bahwa diam bukan berarti marah.","Beri waktu untuk berpikir, dan sampaikan maksud dengan jelas tanpa menekan."],
tips:["Sediakan satu jam tanpa gangguan.","Ceritakan satu hal yang sedang kamu dalami.","Putuskan satu hal hari ini walau belum yakin penuh."],
l:"M50 16a34 34 0 1 0 .1 0M50 30a20 20 0 1 0 .1 0M50 44a6 6 0 1 0 .1 0"},
{n:"Arsitek Sistem",r:"Analitis, mengarah ke luar",g:"#252057",a:"#c3bdf8",t:"Yang ruwet jadi teratur dan berjalan.",kunci:["Terarah","Tegas","Teratur","Menuntaskan"],
inti:"Kamu cepat melihat urutan: apa dulu, siapa mengerjakan apa, kapan selesai. Urusan yang ruwet jadi terasa ringan setelah kamu susun.",
kuat:[["Pandai membagi tugas","Kamu tahu siapa cocok mengerjakan apa."],["Memutuskan dengan hitungan","Kamu menimbang untung rugi sebelum melangkah."],["Menjaga sampai selesai","Target bagimu adalah janji, bukan hiasan."]],
jaga:[["Terkesan mengatur","Tanya pendapat orang sebelum membagi tugas."],["Sulit santai","Jadwalkan waktu tanpa target, dan patuhi."],["Perasaan orang terlewat","Tanya kabarnya dulu, baru pekerjaannya."]],
belajar:["Kamu cepat menangkap kalau melihat gambaran besarnya dulu.",["Baca ringkasannya lebih dulu","Buat daftar langkah dan tenggat","Cek hasilnya setiap akhir pekan"]],
gerak:"Tujuan yang jelas dan kepercayaan untuk memimpin jalannya.",
kerja:[["Mengelola usaha","Proyek dan operasional","Keuangan","Logistik","Pengurus organisasi"],"Tempat yang punya target nyata dan memberi wewenang."],
relasi:["Kamu melindungi orang terdekat dengan memastikan semuanya siap. Mereka tenang karena kamu sudah memikirkan langkah berikutnya.","Bicara dengan alasan yang jelas, tepati janji, dan jangan mendadak."],
tips:["Tulis tiga prioritas minggu ini, bukan sepuluh.","Serahkan satu tugas sepenuhnya pada orang lain.","Sisihkan satu sore tanpa rencana untuk keluarga."],
l:"M22 78V58h20V40h20V22h18M22 78h58V22M42 58v20M62 40v38"},
{n:"Konseptor Murni",r:"Visioner, mengarah ke dalam",g:"#451535",a:"#f7aecb",t:"Gagasannya matang sebelum diucapkan.",kunci:["Kreatif","Peka rasa","Sabar","Khas"],
inti:"Di kepalamu selalu ada gagasan yang sedang dibentuk. Kamu menyimpannya, mengolahnya, dan baru puas saat bentuknya benar-benar utuh dan punya ciri sendiri.",
kuat:[["Gagasan yang khas","Kamu melihat bentuk sebelum orang lain bisa membayangkannya."],["Peduli mutu","Detail kecil yang indah tidak lolos dari matamu."],["Sabar mengolah","Kamu rela mengulang demi hasil yang berkesan."]],
jaga:[["Sulit merasa cukup","Tetapkan kapan sebuah karya dianggap selesai."],["Menunggu ide sempurna","Mulai dari versi kasar, perbaiki sambil jalan."],["Kecil hati saat dikritik","Pisahkan kritik pada karya dari nilai dirimu."]],
belajar:["Kamu ingat lewat gambar, cerita, dan membuat sendiri.",["Kumpulkan contoh yang kamu suka","Ubah catatan jadi gambar","Buat versimu sendiri"]],
gerak:"Kebebasan berkarya dan orang yang benar-benar memperhatikan hasilnya.",
kerja:[["Desain","Kerajinan dan busana","Kuliner khas","Menulis","Foto dan video produk"],"Tempat yang memberi waktu, kepercayaan, dan ruang untuk gaya sendiri."],
relasi:["Kamu memberi perhatian dengan cara yang istimewa: kado buatan sendiri, pesan yang dipikirkan lama, tempat yang punya cerita.","Hargai prosesnya, dan sampaikan masukan dengan lembut serta jelas."],
tips:["Selesaikan satu karya kecil dalam satu hari.","Tunjukkan satu karya yang menurutmu belum sempurna.","Simpan tiga ide di satu buku, pilih satu."],
l:"M50 14 72 52 58 80H42L28 52zM50 14v34M50 48a6 6 0 1 0 .1 0M40 88h20"},
{n:"Inovator Peluang",r:"Visioner, mengarah ke luar",g:"#0c3b36",a:"#98dccb",t:"Ide baru yang dibawa sampai jadi nilai.",kunci:["Penasaran","Banyak akal","Terbuka","Berani beda"],
inti:"Kamu cepat menghubungkan satu ide dengan ide lain. Saat orang melihat jalan buntu, kamu mulai bertanya: bagaimana kalau lewat sini?",
kuat:[["Kaya sudut pandang","Satu masalah, kamu punya lima cara melihatnya."],["Berani mencoba","Hal baru membuatmu bersemangat, bukan takut."],["Cepat membaca arah","Kamu merasakan perubahan sebelum ramai dibicarakan."]],
jaga:[["Banyak memulai, sedikit selesai","Selesaikan satu ide sebelum membuka yang ketiga."],["Bosan pada rutinitas","Ubah caranya, bukan tujuannya."],["Ide sulit diikuti","Jelaskan dengan satu contoh sederhana."]],
belajar:["Kamu belajar dengan menjelajah lalu menggabungkan.",["Lihat banyak contoh sebentar","Hubungkan dengan hal yang kamu kenal","Uji satu gabungan kecil"]],
gerak:"Hal baru dan kebebasan mencari jalan sendiri.",
kerja:[["Pengembangan usaha","Pemasaran dan konten","Produk baru","Pelatihan","Konsultan"],"Tempat yang terbuka pada usulan dan tidak terpaku pada cara lama."],
relasi:["Bersamamu, obrolan tidak pernah habis. Kamu mengajak orang melihat kemungkinan yang belum mereka bayangkan.","Dengarkan idemu dulu sampai selesai, baru bahas mana yang bisa dijalankan."],
tips:["Pilih satu ide, selesaikan versi paling sederhananya.","Cari satu rekan yang telaten.","Coba satu rute atau resep baru minggu ini."],
l:"M50 14a36 36 0 1 0 .1 0M66 34 56 56 34 66 44 44z"},
{n:"Pemimpin Bervisi",r:"Relasional, mengarah ke dalam",g:"#560f17",a:"#ff9a8e",t:"Menggerakkan orang lewat teladan.",kunci:["Berprinsip","Meyakinkan","Memberi teladan","Penuh harapan"],
inti:"Kamu memegang nilai yang kamu yakini dan menjalankannya lebih dulu. Dari situlah orang percaya, lalu ikut melangkah bersamamu.",
kuat:[["Menggerakkan orang","Kamu tahu kata yang tepat untuk membuat orang percaya diri."],["Berani bersuara","Kamu membela yang kamu yakini walau sendirian."],["Menularkan harapan","Orang pulang dari obrolan denganmu merasa lebih kuat."]],
jaga:[["Kecewa kalau tak ditanggapi","Ingat, sebagian orang butuh waktu untuk tergerak."],["Memutuskan saat emosi","Tunggu tenang sebelum menjawab hal penting."],["Lupa memberi giliran","Setelah bicara, tanya satu orang yang diam."]],
belajar:["Kamu paling paham saat menjelaskan kepada orang lain.",["Belajar bersama kelompok kecil","Ajarkan ulang hari itu juga","Rekam penjelasanmu sendiri"]],
gerak:"Tujuan yang berarti dan orang yang ikut bergerak bersamamu.",
kerja:[["Memimpin tim","Mengajar dan melatih","Organisasi sosial","Pembinaan","Pembicara"],"Tempat yang banyak bertemu orang dan punya cita-cita bersama."],
relasi:["Kamu pendukung paling lantang bagi orang yang kamu sayangi. Mereka berani mencoba karena tahu kamu ada di barisan depan.","Tanggapi dengan tulus, dan jangan menertawakan hal yang kamu perjuangkan."],
tips:["Kirim satu pesan penyemangat untuk satu orang.","Dengarkan seseorang sampai selesai tanpa menyela.","Tulis satu hal yang sedang kamu perjuangkan."],
l:"M50 12c4 18 24 24 24 46a24 24 0 0 1-48 0c0-12 8-16 10-28 6 4 8 8 8 14 6-8 8-18 6-32M50 82a11 11 0 0 1-11-11c0-8 8-10 11-18 3 8 11 10 11 18a11 11 0 0 1-11 11"},
{n:"Penghubung Hangat",r:"Relasional, mengarah ke luar",g:"#3d2416",a:"#f0c8a0",t:"Di mana pun, orang merasa disambut.",kunci:["Ramah","Peka","Mudah akrab","Suka bekerja sama"],
inti:"Kamu cepat akrab dan peka pada perasaan orang. Lewat obrolanmu, orang yang tadinya asing jadi saling kenal dan mau bekerja sama.",
kuat:[["Peka membaca rasa","Dari nada suara saja kamu tahu ada yang berbeda."],["Menyambungkan orang","Kamu tahu siapa perlu bertemu siapa."],["Menjaga kedekatan","Kamu ingat cerita orang dan menanyakannya lagi."]],
jaga:[["Sulit berkata tidak","Latih kalimat ini: aku pikirkan dulu, ya."],["Ikut memikul masalah orang","Membantu boleh, menanggung semuanya jangan."],["Menyimpan perasaan sendiri","Pilih satu orang tepercaya untuk bercerita."]],
belajar:["Kamu belajar lebih baik bersama orang yang kamu percaya.",["Cari teman belajar yang akrab","Bertanya tanpa sungkan","Hubungkan dengan cerita nyata"]],
gerak:"Merasa dibutuhkan dan dihargai dengan tulus.",
kerja:[["Layanan pelanggan","Hubungan masyarakat","Pendidikan","Penjualan lewat jejaring","Kegiatan sosial"],"Tempat yang hangat, saling percaya, dan tidak saling menjatuhkan."],
relasi:["Temanmu ada di mana-mana, dan kamu ingat cerita mereka. Orang datang kepadamu untuk mengobrol, minta dikenalkan, atau sekadar merasa diterima.","Tanyakan juga kabarmu, dan jangan menganggap diammu berarti baik-baik saja."],
tips:["Sisihkan satu jam hanya untuk dirimu.","Tolak satu permintaan dengan sopan.","Ceritakan satu perasaanmu kepada orang tepercaya."],
l:"M50 84C22 64 14 48 18 34c4-14 24-16 32 0 8-16 28-14 32 0 4 14-4 30-32 50M50 66C36 56 32 48 34 42c3-7 12-7 16 1 4-8 13-8 16-1 2 6-2 14-16 24"},
{n:"Penyeimbang Serbabisa",r:"Adaptor, seimbang di tengah",g:"#1b3a22",a:"#b9e2af",t:"Luwes membaca keadaan, siap di mana saja.",kunci:["Luwes","Serbabisa","Cepat tanggap","Penengah"],
inti:"Empat sisimu hampir seimbang, jadi kamu bisa masuk ke banyak keadaan. Saat orang lain tegang, kamu mencari titik temu dan mengerjakan yang paling dibutuhkan.",
kuat:[["Mudah menyesuaikan diri","Di kelompok mana pun, kamu cepat menemukan tempat."],["Mencari jalan tengah","Kamu bisa memahami dua pihak sekaligus."],["Ringan tangan","Kamu membantu sebelum diminta."]],
jaga:[["Menghindari obrolan sulit","Sampaikan satu hal jujur dengan kalimat pendek."],["Terlalu sering mengiyakan","Beri jeda sebelum menjawab ya."],["Urusan sendiri tertunda","Dahulukan satu urusanmu di pagi hari."]],
belajar:["Kamu belajar enak dalam suasana santai dan bercampur cara.",["Tonton, coba, lalu ngobrol","Sedikit demi sedikit saja","Belajar sambil membantu orang"]],
gerak:"Suasana yang rukun dan manfaat yang terasa bagi sekitar.",
kerja:[["Pelayanan","Koordinasi warga","Usaha keluarga","Perhotelan","Kegiatan sosial"],"Tempat yang akrab, saling bantu, dan tidak penuh persaingan."],
relasi:["Kamu perekat keluarga dan pertemanan. Orang merasa diterima apa adanya saat bersamamu.","Tanyakan keinginanmu secara khusus, karena kamu jarang mengatakannya lebih dulu."],
tips:["Katakan satu keinginanmu hari ini.","Selesaikan satu urusan sendiri sebelum membantu.","Ajak dua orang yang lama tak bertegur sapa makan bersama."],
l:"M22 78C18 40 40 20 80 20 82 60 62 82 22 78M22 78 58 42M40 60V42M50 50h16"}];
const POLA_KET={sangkutan:"Garis masuk dari satu sisi, berbelok, lalu keluar di sisi yang sama.",lingkaran:"Garis berputar membentuk lingkaran di tengah.",busur:"Garis naik di tengah seperti bukit, lalu turun lagi."};

const DARAH={A:"rapi dan teratur",B:"bebas dan kreatif",O:"luwes dan suka memimpin",AB:"tenang dan rasional"};

// Tombol "Hubungi kami" (layanan pelanggan, bukan ahli karakter; pilihan imam 31 Des 15.09). NOMOR_AHLI: format 62812..., tanpa tanda. Selama kosong (imam 31 Des 16.18), tombol dan kalimatnya tidak tampil; isi lagi untuk memunculkannya.
const NOMOR_AHLI="";
const BAHAS=[
["Kebiasaan mana yang paling layak kamu jaga tahun ini?","Kapan disiplinmu membantu, dan kapan membuatmu kaku?","Bagaimana mencoba hal baru tanpa kehilangan rasa aman?"],
["Peluang mana yang layak dikejar, dan mana yang dilepas?","Bagaimana menyelesaikan yang sudah dimulai?","Siapa rekan yang bisa melengkapi kecepatanmu?"],
["Keahlian apa yang paling layak kamu dalami?","Bagaimana membuat keahlianmu lebih dikenal orang?","Bagaimana menjelaskan pikiranmu kepada orang terdekat?"],
["Tujuan mana yang paling penting sekarang?","Tugas apa yang sudah waktunya kamu serahkan?","Bagaimana mengatur tanpa membuat orang merasa diatur?"],
["Gagasan mana yang siap kamu wujudkan lebih dulu?","Apa tanda bahwa karyamu sudah cukup baik?","Bagaimana menerima kritik tanpa kehilangan semangat?"],
["Ide mana yang paling mungkin menghasilkan?","Bagaimana menjaga satu ide sampai selesai?","Siapa yang bisa menjalankan bagian rutinnya?"],
["Nilai apa yang paling ingin kamu wariskan?","Siapa yang sedang kamu bimbing, dan ke mana?","Bagaimana tetap kuat saat orang belum ikut bergerak?"],
["Hubungan mana yang paling perlu kamu rawat sekarang?","Bagaimana berkata tidak tanpa merasa bersalah?","Bagaimana jejaringmu bisa membuka rezeki?"],
["Dari banyak hal yang bisa kamu kerjakan, mana yang jadi pilihan utama?","Kapan kamu mengalah, dan kapan perlu bersuara?","Keinginan apa yang selama ini kamu tunda?"]];

// Arti lambang (gambarnya di lambang.js), urut seperti ISI.
const MAKNA=["Gelang yang tidak terputus, dengan ketukan yang sama jaraknya.","Dorongan ke depan yang makin lama makin kuat.","Lingkaran yang makin dalam, menuju satu titik.","Anyaman yang saling mengunci, tiap bagian menopang yang lain.","Satu bentuk yang diputar dan diasah lapis demi lapis sampai utuh.","Cahaya yang membuka banyak arah baru.","Puncak dengan satu tujuan di atasnya, diikuti barisan garis.","Dua lingkar yang saling bertaut.","Empat sisi yang sama besar, bertemu di tengah."];

// Isi per kelompok usia, tulisan sendiri. Urutan karakter sama dengan ISI (isi.js, dewasa).
// anak: dijawab dan dibaca orang tua ("Anda" = orang tua, "ia" = anak). remaja: "kamu". lansia: "Anda".
const UMUR={anak:{nama:"Anak",ket:"4 sampai 12 tahun, dijawab orang tua"},remaja:{nama:"Remaja",ket:"13 sampai 17 tahun"},dewasa:{nama:"Dewasa",ket:"18 sampai 59 tahun"},lansia:{nama:"Lansia",ket:"60 tahun ke atas"}};
// Urutan, sumbu, dan arah tiap soal sama dengan SOAL di mesin.js; hanya situasinya yang berbeda.
const SOAL_UMUR={
anak:[
["Saat belajar hal baru, ia",["Minta contoh nyata, lalu menirunya","Membayangkan dan bertanya bagaimana kalau"]],
["Saat berebut mainan, ia",["Memikirkan perasaan temannya","Berpegang pada aturan yang adil"]],
["Setelah hari yang ramai, ia",["Bermain tenang sendirian","Masih mencari teman bermain"]],
["Saat bermain, ia lebih suka",["Cerita khayalan buatannya","Meniru kegiatan sehari-hari"]],
["Yang membuatnya semangat",["Tugas yang jelas dan tertata","Ditemani dan disayang"]],
["Ia paling terpacu oleh",["Pujian dan suasana nyaman","Tantangan dan lomba"]],
["Kegiatan yang ia pilih",["Yang sudah ia kenal","Yang belum pernah ia coba"]],
["Saat kesulitan, ia",["Mencari orang untuk bercerita","Mencoba selangkah demi selangkah"]]],
remaja:[
["Belajar materi baru",["Langsung lihat contoh soal","Pahami dulu gambaran besarnya"]],
["Beda pendapat dengan teman",["Jaga perasaannya dulu","Cari mana yang paling masuk akal"]],
["Setelah sekolah yang capek",["Menyendiri di kamar","Kumpul atau ngobrol dengan teman"]],
["Yang sering muncul di pikiranmu",["Bayangan masa depan dan ide baru","Tugas dan hal yang harus beres hari ini"]],
["Kerja kelompok terasa enak kalau",["Pembagian tugasnya jelas","Orang-orangnya kompak"]],
["Yang paling memacumu",["Dukungan dan suasana nyaman","Tantangan dan target tinggi"]],
["Cara mengerjakan tugas",["Cara yang sudah terbukti berhasil","Cara baru yang belum dicoba teman"]],
["Ada masalah rumit",["Cerita ke orang yang kupercaya","Kupecah jadi langkah kecil"]]],
lansia:[
["Mempelajari hal baru",["Langsung mencoba dengan contoh","Memahami dulu maksudnya"]],
["Memberi nasihat kepada keluarga",["Perasaan mereka yang utama","Alasan yang masuk akal yang utama"]],
["Memulihkan tenaga",["Menikmati waktu sendiri","Mengobrol dengan keluarga atau tetangga"]],
["Yang sering Anda pikirkan",["Harapan dan gagasan untuk nanti","Hal nyata yang perlu beres hari ini"]],
["Kegiatan terasa menyenangkan kalau",["Susunannya jelas dan rapi","Suasananya rukun dan hangat"]],
["Yang membuat Anda bersemangat",["Suasana nyaman dan dihargai","Tantangan yang harus diselesaikan"]],
["Mengurus rumah atau hobi",["Cara lama yang sudah teruji","Cara baru yang belum pernah dicoba"]],
["Menghadapi masalah keluarga",["Dibicarakan bersama","Diurai satu per satu"]]]};
// slogan (t) khusus anak; usia lain memakai slogan dewasa
const ISI_UMUR={
anak:[
{t:"Tekun mengulang, senang yang teratur.",
inti:"Ia merasa aman saat tahu apa yang akan terjadi. Kebiasaan kecil yang diulang membuatnya tenang, dan dari situ keberaniannya tumbuh pelan-pelan.",
kuat:[["Telaten","Ia mau mengulang sampai bisa."],["Ingat aturan","Ia hafal urutan dan kebiasaan di rumah."],["Bisa dipercaya","Tugas kecil yang ia pegang biasanya dikerjakan."]],
jaga:[["Rewel saat rencana berubah","Beri tahu lebih awal, sebutkan apa yang akan terjadi."],["Ragu mencoba hal baru","Temani dulu, lalu biarkan ia mencoba sebagian."],["Takut salah","Puji usahanya, bukan hanya hasilnya."]],
belajar:["Ia cepat paham kalau ada contoh, urutan, dan waktu yang tetap.",["Belajar sebentar di jam yang sama","Contohkan dulu, lalu minta ia meniru","Ulangi besok dengan sedikit tambahan"]],
gerak:"Melihat tanda bintang atau centang bertambah.",
kerja:[["Menyusun balok","Berkebun","Memasak sederhana","Menghafal lagu","Olahraga dengan gerakan berulang"],"Kegiatan yang langkahnya jelas dan bisa diulang."],
relasi:["Ia menunjukkan sayang dengan membantu dan mengingatkan. Pelukan di waktu yang sama setiap hari sangat berarti baginya.","Tepati janji kecil. Kalau batal, jelaskan alasannya dengan kalimat pendek."],
tips:["Buat papan kegiatan bergambar dan biarkan ia mencentangnya.","Tambahkan satu hal baru kecil di antara kebiasaan lama.","Sebutkan satu usahanya yang Anda lihat hari ini."],
bahas:["Kebiasaan mana yang paling membantunya tenang?","Bagaimana mengenalkan hal baru tanpa memaksa?","Tugas kecil apa yang sudah bisa ia pegang sendiri?"]},
{t:"Langsung mencoba, belajar sambil bergerak.",
inti:"Ia belajar lewat badan dan tangannya. Sebelum penjelasan selesai, ia sudah mencoba, jatuh, lalu mencoba lagi dengan riang.",
kuat:[["Berani mencoba","Ia tidak lama ragu di depan hal baru."],["Penuh tenaga","Ia membuat suasana jadi hidup."],["Cepat tanggap","Ia sigap melihat apa yang bisa dilakukan."]],
jaga:[["Sulit duduk lama","Selipkan jeda gerak lima menit."],["Lupa hati-hati","Sepakati dua aturan aman sebelum mulai."],["Cepat pindah kegiatan","Ajak ia menuntaskan satu bagian kecil dulu."]],
belajar:["Ia paham lewat gerak dan praktik, bukan penjelasan panjang.",["Hitung lompatan atau langkah","Belajar 10 menit, bergerak 5 menit","Langsung praktik, lalu bahas sebentar"]],
gerak:"Permainan yang hasilnya langsung terlihat.",
kerja:[["Olahraga","Menari","Permainan luar rumah","Memasak bersama","Bermain peran"],"Kegiatan yang banyak bergerak dan aman untuk mencoba."],
relasi:["Ia mendekat lewat ajakan bermain. Bermain bersamanya sepuluh menit sering lebih mengena daripada nasihat panjang.","Bicaralah singkat, tatap matanya, lalu lakukan bersama."],
tips:["Ajak bermain di luar tiga kali minggu ini.","Tuntaskan satu permainan sampai dibereskan bersama.","Beri dua pilihan saat ia harus memutuskan."],
bahas:["Kegiatan apa yang paling pas untuk tenaganya?","Bagaimana melatih sabar tanpa mematikan semangatnya?","Aturan aman mana yang perlu disepakati?"]},
{t:"Banyak bertanya, asyik sampai paham.",
inti:"Ia suka mengamati lama dan bertanya kenapa. Saat sudah tertarik pada satu hal, ia bisa tenggelam di dalamnya dengan tenang.",
kuat:[["Rasa ingin tahu","Pertanyaannya sering lebih dalam dari dugaan."],["Tahan berkonsentrasi","Ia betah menekuni satu hal kesukaannya."],["Teliti","Ia melihat bagian kecil yang terlewat orang lain."]],
jaga:[["Tampak menyendiri","Beri waktu tenang, lalu ajak satu teman saja dulu."],["Kesal saat diganggu","Beri tanda lima menit sebelum berganti kegiatan."],["Sulit menyebut perasaan","Bantu dengan pilihan kata: sedih, kesal, atau lelah?"]],
belajar:["Ia perlu tahu alasannya dulu, baru mau mengikuti.",["Jawab kenapa dengan contoh nyata","Satu topik sampai puas","Minta ia menjelaskan ulang kepada Anda"]],
gerak:"Teka-teki dan waktu untuk memecahkannya sendiri.",
kerja:[["Teka-teki","Percobaan sederhana","Merakit","Membaca topik kesukaan","Catur"],"Kegiatan tenang yang memberi waktu untuk berpikir."],
relasi:["Ia mungkin tidak banyak bicara, tetapi memperhatikan. Duduk di sampingnya tanpa banyak bertanya sudah membuatnya merasa ditemani.","Beri waktu untuk menjawab, dan dengarkan sampai selesai."],
tips:["Sediakan satu sudut tenang untuknya.","Cari jawaban satu pertanyaannya bersama-sama.","Undang satu teman bermain ke rumah."],
bahas:["Minat apa yang sedang paling kuat padanya?","Bagaimana melatihnya bergaul dengan nyaman?","Kapan ia butuh sendiri, dan kapan butuh ditemani?"]},
{t:"Suka mengatur, senang yang selesai.",
inti:"Saat bermain, ia sering menentukan giliran dan aturan. Ia senang ketika semuanya berurutan dan permainannya sampai tuntas.",
kuat:[["Pandai menyusun","Ia tahu apa dulu, apa kemudian."],["Berani memimpin","Ia tidak malu membagi peran."],["Suka menuntaskan","Ia puas saat sesuatu benar-benar selesai."]],
jaga:[["Memaksakan aturannya","Latih kalimat: kalau menurutmu bagaimana?"],["Kesal saat kalah","Bahas serunya bermain, bukan hanya menangnya."],["Sulit bersantai","Beri waktu bermain bebas tanpa target."]],
belajar:["Ia cepat paham kalau tujuannya jelas dan ada tanda selesai.",["Beri tujuan kecil","Pecah jadi tiga langkah","Rayakan saat selesai"]],
gerak:"Dipercaya memimpin satu urusan kecil.",
kerja:[["Permainan papan","Merakit bangunan","Permainan regu","Menjadi ketua kelompok","Menata barang"],"Kegiatan yang punya aturan dan tujuan jelas."],
relasi:["Ia merasa disayang saat pendapatnya didengar. Libatkan ia dalam keputusan kecil di rumah.","Jelaskan alasannya, jangan hanya melarang."],
tips:["Beri ia satu urusan kecil untuk dipimpin.","Latih bergantian menentukan permainan.","Sediakan satu sore tanpa rencana."],
bahas:["Tanggung jawab apa yang pas untuk usianya?","Bagaimana melatihnya mendengar pendapat teman?","Bagaimana membantunya menerima kekalahan?"]},
{t:"Dunianya penuh gambar dan cerita.",
inti:"Di kepalanya selalu ada cerita yang sedang dibuat. Ia mengolahnya diam-diam, lalu menunjukkannya lewat gambar, bangunan, atau permainan.",
kuat:[["Daya khayal","Benda sederhana bisa jadi apa saja di tangannya."],["Peka pada keindahan","Ia memperhatikan warna, bunyi, dan bentuk."],["Tekun berkarya","Ia mau mengulang sampai sesuai bayangannya."]],
jaga:[["Kecewa kalau karyanya tak sesuai","Bilang bahwa karya boleh berubah di tengah jalan."],["Melamun saat diminta sesuatu","Panggil namanya, lalu beri satu permintaan saja."],["Malu menunjukkan karya","Tanyakan ceritanya, bukan menilainya."]],
belajar:["Ia ingat lewat gambar, cerita, dan membuat sendiri.",["Ubah pelajaran jadi gambar","Buat cerita dari angka atau huruf","Biarkan ia membuat versinya sendiri"]],
gerak:"Orang yang sungguh-sungguh memperhatikan karyanya.",
kerja:[["Menggambar","Bercerita","Kerajinan tangan","Musik","Bermain boneka atau wayang"],"Kegiatan yang memberi ruang untuk berkhayal."],
relasi:["Ia berbagi lewat karya. Saat ia menunjukkan gambar, itu tanda ia percaya kepada Anda.","Masuk ke dunianya dulu, baru ajak ke hal lain."],
tips:["Pajang satu karyanya di rumah.","Minta ia menceritakan gambarnya sebelum tidur.","Sediakan satu kotak berisi bahan berkarya."],
bahas:["Bentuk karya apa yang paling ia nikmati?","Bagaimana menanggapi karyanya tanpa menekan?","Bagaimana membantunya kembali fokus dengan lembut?"]},
{t:"Selalu punya ide, selalu ingin tahu.",
inti:"Ia mudah bosan dengan cara yang sama dan suka mengubah permainan jadi versi baru. Pertanyaannya sering dimulai dengan: bagaimana kalau?",
kuat:[["Banyak akal","Ia menemukan jalan lain saat satu cara gagal."],["Berani beda","Ia tidak takut pada hal yang asing."],["Cepat menghubungkan","Ia menyambungkan satu hal dengan hal lain."]],
jaga:[["Banyak memulai, sedikit selesai","Pilih satu untuk dituntaskan bersama."],["Cepat bosan","Ubah caranya, tujuannya tetap."],["Aturan sering ditawar","Beri aturan sedikit, tetapi tetap."]],
belajar:["Ia belajar dengan menjelajah lalu menggabungkan.",["Mulai dari pertanyaannya","Coba dua cara yang berbeda","Tutup dengan satu hal yang ia temukan"]],
gerak:"Hal baru dan kebebasan mencoba caranya sendiri.",
kerja:[["Percobaan","Membuat mainan sendiri","Menjelajah alam","Permainan strategi","Membuat cerita lucu"],"Kegiatan yang boleh diubah dan tidak hanya satu jawaban."],
relasi:["Ia senang diajak berpikir bersama. Menanggapi satu ide anehnya dengan serius membuatnya merasa dihargai.","Dengarkan idenya sampai selesai sebelum bilang tidak."],
tips:["Tuntaskan satu ide kecil bersama akhir pekan ini.","Buat buku khusus untuk pertanyaannya.","Coba satu jalan pulang atau resep yang baru."],
bahas:["Ide mana yang layak ditemani sampai jadi?","Aturan apa yang benar-benar perlu tetap?","Bagaimana menyalurkan rasa ingin tahunya di sekolah?"]},
{t:"Hangat hatinya, berani mengajak.",
inti:"Ia peduli pada yang adil dan baik. Saat yakin, ia berani bicara dan teman-temannya sering ikut bersemangat.",
kuat:[["Berani bersuara","Ia membela temannya yang diperlakukan tidak baik."],["Menyemangati","Ia suka bilang: ayo, kamu bisa."],["Punya pendirian","Ia tahu apa yang menurutnya benar."]],
jaga:[["Mudah tersinggung","Peluk dulu, bahas setelah tenang."],["Ingin selalu didengar","Latih bergantian bicara saat makan bersama."],["Kecewa pada orang lain","Jelaskan bahwa orang bisa berbeda pendapat."]],
belajar:["Ia paling paham saat menjelaskan kepada orang lain.",["Minta ia jadi guru kecil","Belajar lewat cerita tokoh","Rekam ia bercerita, lalu tonton bersama"]],
gerak:"Merasa berguna dan dipercaya.",
kerja:[["Bercerita di depan","Drama","Paduan suara","Kegiatan sosial","Permainan kelompok"],"Kegiatan yang memberinya kesempatan tampil dan membantu."],
relasi:["Ia sangat memperhatikan sikap Anda. Teladan kecil dari Anda lebih kuat daripada aturan.","Akui perasaannya dulu, baru beri penjelasan."],
tips:["Beri ia kesempatan memimpin doa atau cerita keluarga.","Latih mendengar satu orang sampai selesai.","Ajak ia menolong satu orang minggu ini."],
bahas:["Nilai apa yang sedang ia pelajari dari rumah?","Bagaimana mendampinginya saat emosinya besar?","Kesempatan apa yang bisa menyalurkan keberaniannya?"]},
{t:"Ramah, peka, dan suka bersama.",
inti:"Ia mudah berteman dan cepat menyadari kalau ada yang sedih. Kebersamaan membuatnya bersinar.",
kuat:[["Mudah akrab","Ia cepat mengajak anak lain bermain."],["Peka","Ia tahu saat orang di dekatnya sedang murung."],["Suka berbagi","Ia senang melihat temannya senang."]],
jaga:[["Sulit bilang tidak","Latih kalimat: aku tidak mau, terima kasih."],["Ikut-ikutan teman","Tanyakan apa yang ia sendiri inginkan."],["Sedih saat sendirian","Kenalkan satu kegiatan asyik untuk sendiri."]],
belajar:["Ia belajar lebih baik bersama orang yang ia sayangi.",["Belajar sambil mengobrol","Ajak satu teman belajar","Hubungkan dengan cerita keluarga"]],
gerak:"Ditemani dan dihargai dengan tulus.",
kerja:[["Bermain peran","Kegiatan kelompok","Merawat hewan atau tanaman","Menyanyi bersama","Membantu di rumah"],"Kegiatan yang ramai, hangat, dan saling membantu."],
relasi:["Ia mengisi tenaga lewat obrolan dan pelukan. Sepuluh menit khusus berdua setiap hari sangat berarti.","Tanyakan perasaannya, bukan hanya kegiatannya."],
tips:["Sediakan sepuluh menit khusus berdua setiap hari.","Latih menolak ajakan dengan sopan.","Minta ia memilih sendiri satu kegiatan."],
bahas:["Pertemanan mana yang baik untuknya?","Bagaimana melatihnya punya pilihan sendiri?","Bagaimana menemaninya saat ia sedih?"]},
{t:"Luwes, mudah menyesuaikan diri.",
inti:"Ia bisa bermain tenang, bisa juga ramai. Sisi-sisinya masih seimbang, jadi ini saat yang baik untuk mengenalkan banyak pengalaman.",
kuat:[["Mudah menyesuaikan diri","Ia cepat nyaman di tempat baru."],["Penengah","Ia bisa bermain dengan anak yang berbeda-beda."],["Ringan tangan","Ia mau membantu tanpa banyak diminta."]],
jaga:[["Keinginannya tak terlihat","Tanyakan pilihannya, lalu tunggu jawabannya."],["Cepat mengalah","Yakinkan bahwa pendapatnya juga penting."],["Bingung memilih","Beri dua pilihan saja."]],
belajar:["Ia nyaman dengan cara yang bercampur dan suasana santai.",["Tonton, coba, lalu ceritakan","Ganti cara setiap beberapa hari","Catat cara yang paling ia nikmati"]],
gerak:"Suasana rukun dan rasa bisa membantu.",
kerja:[["Olahraga ringan","Seni","Memasak","Kegiatan kelompok","Menjelajah alam"],"Kegiatan yang beragam, supaya minatnya terlihat."],
relasi:["Ia sering menyesuaikan diri dengan suasana rumah. Tanyakan keinginannya, karena ia jarang memintanya lebih dulu.","Beri ruang untuk memilih, sekecil apa pun."],
tips:["Biarkan ia memilih menu satu kali minggu ini.","Coba satu kegiatan yang belum pernah ia ikuti.","Tanyakan: bagian mana yang paling kamu suka hari ini?"],
bahas:["Kegiatan apa yang paling sering ia ulang sendiri?","Bagaimana membantunya berani menyebut keinginan?","Pengalaman baru apa yang layak dikenalkan?"]}],
remaja:[
{inti:"Kamu tenang kalau tahu jadwal dan langkahnya. Belajar sedikit setiap hari cocok untukmu, dan teman-teman tahu kamu bisa diandalkan.",
kuat:[["Konsisten","Kamu tetap jalan saat yang lain mulai malas."],["Rapi mencatat","Catatanmu sering jadi penyelamat kelompok."],["Menepati janji","Kalau bilang bisa, kamu kerjakan."]],
jaga:[["Panik saat mendadak","Sisakan satu hari kosong sebelum tenggat."],["Takut mencoba yang baru","Coba di tugas kecil yang tidak dinilai."],["Terlalu keras pada diri sendiri","Jadwalkan istirahat seperti jadwal belajar."]],
belajar:["Kamu cepat paham lewat contoh soal dan pengulangan.",["Cicil 20 menit setiap hari","Tulis ringkasan dengan tangan","Kerjakan soal yang mirip besoknya"]],
gerak:"Melihat nilaimu naik sedikit demi sedikit.",
kerja:[["Akuntansi","Keperawatan","Administrasi perkantoran","Tata boga","Teknik mesin"],"Bidang yang butuh ketelitian dan latihan rutin. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu menunjukkan peduli lewat perbuatan: mengingatkan tugas, menunggu teman, membantu di rumah.","Kabari kamu lebih awal kalau rencana berubah."],
tips:["Jaga satu kebiasaan belajar selama tujuh hari.","Coba satu cara belajar yang belum pernah kamu pakai.","Bilang ke orang rumah satu hal yang kamu butuhkan."],
bahas:["Kebiasaan belajar mana yang paling cocok untukmu?","Bagaimana tetap tenang saat jadwal berubah?","Jurusan mana yang menghargai ketelitianmu?"]},
{inti:"Kamu paling hidup saat bergerak dan mencoba langsung. Teori panjang bikin kamu bosan, tetapi begitu praktik kamu cepat menangkap.",
kuat:[["Cepat bertindak","Kamu berani mulai duluan."],["Percaya diri di lapangan","Kamu tenang saat harus tampil atau bertanding."],["Bikin suasana hidup","Kelompok jadi semangat kalau ada kamu."]],
jaga:[["Menunda yang membosankan","Kerjakan 15 menit saja, lalu istirahat."],["Asal ambil keputusan","Untuk hal penting, tunggu satu malam."],["Uang jajan cepat habis","Sisihkan dulu di awal minggu."]],
belajar:["Kamu belajar lewat praktik dan kuis cepat.",["Tonton contoh singkat, langsung coba","Belajar 20 menit, gerak 5 menit","Minta koreksi setelah mencoba"]],
gerak:"Tantangan yang hasilnya langsung terasa.",
kerja:[["Olahraga","Pariwisata","Pemasaran","Kuliner","Pembuatan konten"],"Bidang yang bergerak dan bertemu banyak orang. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu teman yang selalu siap diajak. Orang mencarimu saat butuh hiburan atau keberanian.","Ngomong singkat dan jujur, lalu ajak kamu melakukan sesuatu."],
tips:["Tuntaskan satu tugas sebelum main.","Tunda satu pembelian sampai besok.","Ajak satu teman olahraga minggu ini."],
bahas:["Kegiatan apa yang bisa jadi jalur prestasimu?","Bagaimana bertahan di pelajaran yang membosankan?","Keputusan apa yang perlu kamu pikirkan lebih lama?"]},
{inti:"Kamu ingin tahu alasannya, bukan sekadar hafal. Kalau topiknya menarik, kamu bisa belajar berjam-jam tanpa disuruh.",
kuat:[["Fokus dalam","Kamu tahan mengulik satu hal sampai paham."],["Berpikir runtut","Jawabanmu punya alasan."],["Mandiri","Kamu mencari sendiri sebelum bertanya."]],
jaga:[["Dikira cuek","Bilang saja: aku lagi mikir, nanti ya."],["Lama memutuskan","Pasang batas waktu untuk memilih."],["Kritik terasa pedas","Mulai dari yang sudah bagus."]],
belajar:["Kamu perlu paham alasannya dulu.",["Pilih satu topik, matikan notifikasi","Tulis pertanyaanmu sebelum membaca","Jelaskan ulang dengan kata sendiri"]],
gerak:"Soal sulit dan waktu untuk memecahkannya.",
kerja:[["Sains","Matematika","Pemrograman","Farmasi","Teknik"],"Bidang yang menghargai ketelitian dan rasa ingin tahu. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Temanmu mungkin tidak banyak, tetapi dekat. Kamu nyaman dengan orang yang tidak memaksamu ramai.","Beri kamu waktu, dan tanyakan dengan jelas tanpa menekan."],
tips:["Sediakan satu jam tanpa HP.","Ceritakan satu hal yang sedang kamu dalami ke teman.","Tanya guru satu pertanyaan yang kamu simpan."],
bahas:["Topik apa yang paling ingin kamu dalami?","Bagaimana menjelaskan pikiranmu ke orang lain?","Jurusan mana yang memberi ruang untuk meneliti?"]},
{inti:"Kamu cepat melihat siapa mengerjakan apa dan kapan selesai. Tugas kelompok yang kacau jadi jalan setelah kamu susun.",
kuat:[["Pandai membagi tugas","Kamu tahu teman mana cocok di bagian mana."],["Berani memutuskan","Kamu menimbang, lalu jalan."],["Mengejar target","Kamu tidak nyaman kalau berhenti di tengah."]],
jaga:[["Dibilang suka ngatur","Tanya pendapat teman sebelum membagi tugas."],["Stres karena target","Pilih tiga hal penting, sisanya nanti."],["Lupa menanyakan kabar","Sapa dulu, baru bahas tugas."]],
belajar:["Kamu menangkap cepat kalau tahu gambaran besarnya.",["Baca rangkumannya dulu","Buat daftar bab dan tenggat","Cek kemajuanmu tiap akhir pekan"]],
gerak:"Tujuan jelas dan kepercayaan memimpin.",
kerja:[["Manajemen","Teknik industri","Hukum","Ekonomi","Logistik"],"Bidang yang butuh rencana dan keputusan. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu menjaga orang dekat dengan memastikan semuanya siap. Teman tenang kalau kamu ikut mengurus.","Sampaikan alasannya dengan jelas dan jangan mendadak."],
tips:["Tulis tiga prioritas minggu ini.","Biarkan teman lain memimpin satu tugas.","Sisihkan satu sore tanpa target."],
bahas:["Tujuan sekolahmu yang paling penting apa?","Bagaimana memimpin tanpa bikin teman tertekan?","Organisasi mana yang cocok untuk melatihmu?"]},
{inti:"Kamu punya banyak gambaran di kepala dan gaya sendiri dalam membuat sesuatu. Kamu baru puas kalau hasilnya terasa khas.",
kuat:[["Punya ciri sendiri","Karyamu mudah dikenali."],["Peka rasa","Kamu menangkap suasana dan detail kecil."],["Tekun mengolah","Kamu mau mengulang sampai pas."]],
jaga:[["Menunggu ide sempurna","Kumpulkan versi kasar dulu, perbaiki nanti."],["Sakit hati saat dikritik","Yang dikritik karyanya, bukan dirimu."],["Membandingkan diri","Bandingkan dengan karyamu bulan lalu."]],
belajar:["Kamu ingat lewat gambar dan cerita.",["Ubah catatan jadi peta gambar","Cari contoh yang kamu suka","Buat versimu sendiri"]],
gerak:"Bebas berkarya dan ada yang sungguh memperhatikan.",
kerja:[["Desain","Seni rupa","Arsitektur","Tata busana","Penulisan"],"Bidang yang memberi ruang untuk gayamu. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu perhatian dengan cara yang khas, misalnya pesan yang dipikirkan lama atau hadiah buatan sendiri.","Hargai prosesmu, dan beri masukan dengan lembut."],
tips:["Selesaikan satu karya kecil dalam satu hari.","Tunjukkan satu karya yang belum sempurna.","Simpan tiga ide, pilih satu."],
bahas:["Karya apa yang ingin kamu tunjukkan ke orang?","Bagaimana menerima masukan tanpa patah semangat?","Jurusan kreatif mana yang ingin kamu jajaki?"]},
{inti:"Kamu cepat bosan dengan cara yang itu-itu saja. Ide baru sering muncul saat orang lain bilang sudah mentok.",
kuat:[["Banyak ide","Satu masalah, kamu punya beberapa jalan."],["Berani beda","Kamu tidak takut mencoba duluan."],["Cepat membaca tren","Kamu tahu apa yang akan ramai."]],
jaga:[["Banyak mulai, jarang selesai","Selesaikan satu sebelum membuka yang baru."],["Bosan pada hafalan","Ubah hafalan jadi permainan."],["Ide susah diikuti teman","Jelaskan dengan satu contoh."]],
belajar:["Kamu belajar dengan menjelajah lalu menggabungkan.",["Lihat dua sumber yang berbeda","Hubungkan dengan hal yang kamu suka","Uji satu gabungan kecil"]],
gerak:"Hal baru dan bebas mencari jalan sendiri.",
kerja:[["Komunikasi","Bisnis","Teknologi kreatif","Penyiaran","Desain produk"],"Bidang yang terbuka pada ide baru. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Ngobrol denganmu tidak pernah habis. Kamu mengajak teman melihat hal dari sisi lain.","Dengarkan idemu sampai selesai, baru bahas mana yang bisa jalan."],
tips:["Selesaikan versi paling sederhana dari satu idemu.","Cari teman yang telaten untuk bekerja bareng.","Catat satu ide setiap hari."],
bahas:["Ide mana yang layak kamu jadikan proyek?","Siapa teman yang bisa melengkapimu?","Bagaimana menjaga semangat sampai selesai?"]},
{inti:"Kamu peduli pada hal yang menurutmu benar dan berani mengatakannya. Teman sering ikut bergerak karena melihatmu lebih dulu melakukannya.",
kuat:[["Menyemangati","Kata-katamu bikin teman percaya diri."],["Berani membela","Kamu tidak diam saat ada yang tidak adil."],["Memberi teladan","Kamu melakukan dulu, baru mengajak."]],
jaga:[["Kecewa kalau tidak didukung","Beri teman waktu untuk mengerti."],["Membalas saat emosi","Tunggu tenang sebelum mengirim pesan."],["Lupa memberi giliran","Tanya satu teman yang belum bicara."]],
belajar:["Kamu paling paham saat menjelaskan ke teman.",["Belajar kelompok kecil","Ajarkan ulang hari itu juga","Rekam penjelasanmu sendiri"]],
gerak:"Tujuan yang berarti dan teman yang ikut bergerak.",
kerja:[["Pendidikan","Psikologi","Ilmu komunikasi","Hubungan internasional","Kesejahteraan sosial"],"Bidang yang dekat dengan orang dan perubahan. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu pendukung yang lantang. Temanmu berani mencoba karena tahu ada kamu.","Tanggapi dengan tulus, dan jangan menertawakan yang kamu perjuangkan."],
tips:["Semangati satu teman lewat pesan.","Dengarkan seseorang sampai selesai.","Tulis satu hal yang sedang kamu perjuangkan."],
bahas:["Hal apa yang paling ingin kamu perjuangkan?","Kegiatan mana yang cocok untuk memimpin?","Bagaimana tetap tenang saat berbeda pendapat?"]},
{inti:"Kamu mudah akrab dan cepat tahu kalau teman sedang tidak baik-baik saja. Banyak orang nyaman bercerita kepadamu.",
kuat:[["Pendengar yang baik","Teman merasa aman bercerita."],["Mudah bergaul","Kamu cepat menyambung dengan orang baru."],["Suka bekerja sama","Kelompok jadi lebih kompak."]],
jaga:[["Sulit menolak","Latih kalimat: aku pikir dulu, ya."],["Memikul masalah teman","Kalau berat, ajak orang dewasa tepercaya."],["Terbawa pergaulan","Tanya dirimu: ini maunya siapa?"]],
belajar:["Kamu belajar lebih baik bersama orang yang nyaman.",["Cari teman belajar","Berani bertanya di kelas","Hubungkan materi dengan cerita nyata"]],
gerak:"Merasa dibutuhkan dan dihargai.",
kerja:[["Keguruan","Hubungan masyarakat","Perhotelan","Keperawatan","Pekerjaan sosial"],"Bidang yang banyak bertemu dan melayani orang. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Kamu ingat cerita teman dan menanyakannya lagi. Itu yang bikin mereka betah.","Tanyakan juga kabarmu, bukan hanya minta didengar."],
tips:["Sisihkan satu jam untuk dirimu sendiri.","Tolak satu ajakan dengan sopan.","Ceritakan perasaanmu ke orang yang kamu percaya."],
bahas:["Pertemanan mana yang membuatmu berkembang?","Bagaimana menolak tanpa merasa bersalah?","Bidang apa yang cocok dengan kepekaanmu?"]},
{inti:"Kamu bisa masuk ke banyak suasana, dari serius sampai santai. Sisi-sisimu masih seimbang, jadi ini waktu yang bagus untuk mencoba banyak hal.",
kuat:[["Gampang menyesuaikan diri","Kamu cepat nyaman di kelompok baru."],["Penengah","Kamu bisa mengerti dua pihak."],["Serbabisa","Kamu mau mengerjakan bagian yang kurang."]],
jaga:[["Bingung memilih","Coba dua hal, lalu bandingkan rasanya."],["Terlalu sering mengalah","Sampaikan satu keinginanmu dengan jelas."],["Tugas sendiri tertunda","Kerjakan satu tugasmu dulu sebelum membantu."]],
belajar:["Kamu nyaman dengan cara yang bercampur.",["Tonton, coba, lalu diskusikan","Ganti cara kalau mulai jenuh","Catat cara yang paling manjur"]],
gerak:"Suasana kompak dan manfaat yang terasa.",
kerja:[["Administrasi bisnis","Pariwisata","Keguruan","Ilmu komunikasi","Kesehatan masyarakat"],"Bidang yang luas dan beragam. Ini bahan untuk dijajaki, bukan batas."],
relasi:["Teman merasa diterima di dekatmu. Kamu sering jadi perekat saat kelompok mulai pecah.","Tanyakan maumu, karena kamu jarang bilang duluan."],
tips:["Katakan satu keinginanmu hari ini.","Ikut satu kegiatan yang belum pernah kamu coba.","Selesaikan satu tugasmu sebelum membantu."],
bahas:["Dari yang sudah kamu coba, mana yang paling terasa cocok?","Kapan kamu perlu bersuara?","Bagaimana memilih jurusan saat banyak yang menarik?"]}],
lansia:[
{inti:"Anda nyaman dengan hari yang teratur. Kebiasaan baik yang Anda jaga bertahun-tahun membuat keluarga merasa tenang dan punya pegangan.",
kuat:[["Telaten","Pekerjaan kecil Anda kerjakan sampai rapi."],["Ingatan akan kebiasaan","Anda hafal tanggal, resep, dan cara lama."],["Bisa dipegang","Janji Anda jarang meleset."]],
jaga:[["Gelisah saat jadwal berubah","Minta keluarga memberi kabar lebih awal."],["Enggan cara baru","Coba satu hal kecil, ditemani cucu atau anak."],["Lupa beristirahat","Sisipkan waktu duduk di antara pekerjaan."]],
belajar:["Anda cepat paham dengan contoh dan catatan yang bisa dibaca lagi.",["Catat langkahnya di buku kecil","Ulangi di jam yang sama","Minta dicontohkan sekali lagi"]],
gerak:"Hal kecil yang rapi dan selesai setiap hari.",
kerja:[["Berkebun","Mengurus kas warga","Merawat resep keluarga","Merajut atau menjahit","Merapikan album foto"],"Kegiatan yang tenang, jelas, dan bisa dilakukan rutin."],
relasi:["Anda menyayangi dengan menyiapkan dan mengingatkan. Sesekali ucapkan juga, karena keluarga senang mendengarnya.","Keluarga bisa menghargai kebiasaan Anda dan memberi tahu perubahan lebih awal."],
tips:["Ceritakan satu resep atau kebiasaan lama kepada cucu.","Coba satu cara baru untuk satu urusan kecil.","Beristirahatlah tanpa merasa bersalah."],
bahas:["Kebiasaan mana yang ingin Anda wariskan?","Urusan apa yang sudah bisa diserahkan?","Bagaimana menikmati hari yang tidak sesuai rencana?"]},
{inti:"Anda senang bergerak dan melihat hasilnya langsung. Berdiam terlalu lama membuat Anda jenuh, sedangkan kegiatan membuat hari terasa hidup.",
kuat:[["Ringan bergerak","Anda memulai saat yang lain masih berpikir."],["Berani mencoba","Hal baru Anda hadapi dengan santai."],["Menghidupkan suasana","Kehadiran Anda membuat acara lebih ramai."]],
jaga:[["Memaksakan tenaga","Dengarkan tubuh, dan beri jeda."],["Cepat memutuskan","Untuk urusan besar, tunggu satu malam."],["Mudah jenuh","Siapkan dua kegiatan ringan untuk bergantian."]],
belajar:["Anda paham dengan langsung mencoba.",["Praktik sebentar, ditemani","Ulangi sedikit tetapi sering","Tanyakan saat itu juga"]],
gerak:"Kegiatan yang hasilnya langsung terlihat.",
kerja:[["Jalan pagi bersama","Warung kecil","Kegiatan warga","Wisata dekat","Memasak untuk acara"],"Kegiatan yang bergerak ringan dan bertemu orang."],
relasi:["Anda mendekatkan keluarga lewat ajakan: jalan, makan, atau berkunjung. Cucu senang karena bersama Anda selalu ada kegiatan.","Keluarga bisa menemani, bukan melarang."],
tips:["Ajak satu teman berjalan santai.","Selesaikan satu urusan yang tertunda.","Beri jeda sebelum membeli sesuatu."],
bahas:["Kegiatan apa yang membuat hari Anda paling hidup?","Bagaimana menjaga tenaga tanpa berhenti bergerak?","Siapa yang bisa menemani Anda?"]},
{inti:"Anda senang memahami sesuatu sampai tuntas. Pengetahuan yang Anda kumpulkan bertahun-tahun membuat orang datang untuk bertanya.",
kuat:[["Pengetahuan yang dalam","Anda tahu alasannya, bukan hanya caranya."],["Tenang menilai","Anda tidak mudah terbawa suasana."],["Mandiri","Anda senang mencari jawabannya sendiri."]],
jaga:[["Banyak menyendiri","Pilih satu hari untuk bertemu teman."],["Sulit menerima bantuan","Terima satu bantuan kecil minggu ini."],["Nasihat terdengar tajam","Mulai dengan hal yang sudah baik."]],
belajar:["Anda ingin mengerti maksudnya dulu.",["Baca pelan, satu topik saja","Tulis pertanyaan yang muncul","Ceritakan kembali kepada keluarga"]],
gerak:"Bacaan bagus dan waktu yang tenang.",
kerja:[["Membaca","Catur","Memperbaiki barang","Menulis kenangan","Menjadi tempat bertanya"],"Kegiatan tenang yang mengasah pikiran."],
relasi:["Anda tidak banyak bicara, tetapi memperhatikan. Keluarga merasa dekat saat Anda berbagi cerita dan alasan di baliknya.","Keluarga bisa memberi waktu dan bertanya dengan sabar."],
tips:["Bagikan satu pengetahuan kepada yang lebih muda.","Tulis satu halaman kenangan.","Undang satu teman mengobrol di rumah."],
bahas:["Pengetahuan apa yang ingin Anda teruskan?","Dengan siapa Anda nyaman bercerita?","Hal baru apa yang ingin Anda pahami?"]},
{inti:"Anda terbiasa mengatur dan memastikan semuanya berjalan. Keluarga sering menunggu pendapat Anda sebelum memutuskan.",
kuat:[["Pandai mengatur","Acara keluarga jadi lancar."],["Tegas menimbang","Anda melihat untung dan ruginya."],["Menuntaskan","Urusan yang Anda pegang jarang menggantung."]],
jaga:[["Sulit melepas urusan","Serahkan satu tugas sepenuhnya kepada anak."],["Terasa terlalu mengatur","Tanyakan pendapat mereka lebih dulu."],["Jarang bersantai","Nikmati satu sore tanpa rencana."]],
belajar:["Anda cepat menangkap kalau tahu tujuannya.",["Minta gambaran besarnya dulu","Buat daftar langkah singkat","Periksa hasilnya di akhir pekan"]],
gerak:"Dipercaya dan melihat urusan beres.",
kerja:[["Penasihat warga","Mengelola usaha keluarga","Panitia acara","Koperasi","Mengurus dokumen keluarga"],"Kegiatan yang memakai pengalaman Anda dalam mengatur."],
relasi:["Anda melindungi keluarga dengan memikirkan langkah berikutnya. Mereka tenang karena Anda sudah menyiapkannya.","Keluarga bisa bicara terus terang dan melibatkan Anda sejak awal."],
tips:["Serahkan satu urusan kepada anak atau cucu.","Tulis tiga hal penting untuk keluarga.","Sisihkan satu hari untuk bersantai."],
bahas:["Urusan mana yang ingin Anda alihkan?","Pesan apa yang penting untuk keluarga?","Bagaimana membimbing tanpa mengambil alih?"]},
{inti:"Anda punya selera dan cara sendiri dalam membuat sesuatu. Karya dan cerita Anda punya ciri yang dikenang keluarga.",
kuat:[["Selera yang khas","Masakan, jahitan, atau cerita Anda mudah dikenali."],["Peka rasa","Anda menangkap yang tidak terucap."],["Sabar mengolah","Anda tidak terburu-buru demi hasil yang baik."]],
jaga:[["Menyimpan perasaan","Ceritakan kepada satu orang yang dipercaya."],["Merasa karyanya kurang","Bagi keluarga, itu sudah berharga."],["Menunda memulai lagi","Mulai dari yang paling kecil."]],
belajar:["Anda ingat lewat cerita dan membuat sendiri.",["Lihat contoh yang Anda sukai","Coba sedikit demi sedikit","Simpan hasilnya untuk dilihat lagi"]],
gerak:"Berkarya dengan tenang dan ada yang menikmati.",
kerja:[["Kerajinan","Memasak khas","Menulis kenangan","Bernyanyi","Merangkai bunga"],"Kegiatan yang memberi ruang untuk selera Anda."],
relasi:["Anda memberi perhatian lewat hal yang dibuat sendiri. Itu yang paling lama diingat anak cucu.","Keluarga bisa meluangkan waktu untuk melihat dan mendengar ceritanya."],
tips:["Buat satu karya kecil untuk seseorang.","Rekam satu cerita masa muda Anda.","Ajari cucu satu keterampilan."],
bahas:["Karya apa yang ingin Anda tinggalkan?","Cerita mana yang belum pernah Anda bagikan?","Siapa yang ingin Anda ajari?"]},
{inti:"Rasa ingin tahu Anda tetap menyala. Anda senang mendengar hal baru dan sering punya usul yang tidak terpikir oleh yang lain.",
kuat:[["Pikiran terbuka","Anda mau mendengar pendapat yang muda."],["Banyak akal","Anda punya jalan keluar dari pengalaman panjang."],["Berani mencoba","Hal baru membuat Anda bersemangat."]],
jaga:[["Banyak rencana sekaligus","Pilih satu yang paling ingin dijalankan."],["Mudah tertarik tawaran baru","Tanyakan keluarga sebelum mengeluarkan uang."],["Ide kurang didengar","Sampaikan dengan satu contoh nyata."]],
belajar:["Anda belajar dengan menjelajah dan membandingkan.",["Tonton satu hal baru setiap minggu","Hubungkan dengan pengalaman Anda","Coba dalam ukuran kecil"]],
gerak:"Obrolan segar dan hal yang belum pernah dicoba.",
kerja:[["Kelas keterampilan","Berkunjung ke tempat baru","Usaha kecil","Belajar teknologi","Memberi ide acara warga"],"Kegiatan yang beragam dan memberi kejutan kecil."],
relasi:["Cucu senang mengobrol dengan Anda karena Anda mau tahu dunia mereka.","Keluarga bisa mendengarkan usul Anda sampai selesai."],
tips:["Minta cucu mengajari satu hal di HP.","Coba satu resep atau rute baru.","Tuntaskan satu rencana kecil."],
bahas:["Hal baru apa yang ingin Anda coba tahun ini?","Siapa yang bisa menemani Anda mencobanya?","Rencana mana yang layak didahulukan?"]},
{inti:"Anda memegang nilai dan menjalankannya lebih dulu. Karena itu kata-kata Anda didengar, dan orang merasa lebih kuat setelah berbicara dengan Anda.",
kuat:[["Menjadi teladan","Orang belajar dari sikap Anda."],["Menguatkan","Nasihat Anda memberi harapan."],["Teguh","Anda tidak mudah goyah saat yakin."]],
jaga:[["Kecewa bila tak diikuti","Yang muda sering butuh waktu."],["Menjawab saat kesal","Tarik napas, lanjutkan setelah tenang."],["Terlalu banyak menasihati","Tanyakan dulu, mereka ingin didengar atau diberi saran."]],
belajar:["Anda paling paham saat berbagi kepada orang lain.",["Belajar dalam kelompok kecil","Ceritakan ulang kepada keluarga","Kaitkan dengan pengalaman Anda"]],
gerak:"Melihat orang lain tumbuh karena dukungan Anda.",
kerja:[["Membimbing yang muda","Pengajian atau kelompok doa","Kegiatan sosial","Bercerita kepada anak-anak","Penasihat keluarga"],"Kegiatan yang memberi arti dan bertemu orang."],
relasi:["Anda pendukung utama keluarga. Mereka berani melangkah karena tahu Anda mendoakan.","Keluarga bisa meluangkan waktu untuk mendengar pengalaman Anda."],
tips:["Kirim satu pesan penguat kepada cucu.","Dengarkan satu orang tanpa memberi nasihat.","Tulis satu nilai yang ingin Anda teruskan."],
bahas:["Nilai apa yang ingin Anda wariskan?","Siapa yang sedang membutuhkan dukungan Anda?","Bagaimana menasihati dengan cara yang diterima yang muda?"]},
{inti:"Rumah terasa hangat karena Anda. Anda ingat cerita banyak orang, dan mereka senang singgah hanya untuk mengobrol.",
kuat:[["Ramah","Siapa pun merasa disambut."],["Peka","Anda tahu saat seseorang butuh ditemani."],["Menjaga silaturahmi","Anda yang mengingatkan untuk saling berkabar."]],
jaga:[["Sulit menolak","Latih kalimat: saya pikirkan dulu, ya."],["Ikut memikul masalah","Mendengar sudah cukup, tidak harus menyelesaikan."],["Sepi saat sendiri","Jadwalkan telepon dengan satu orang setiap hari."]],
belajar:["Anda belajar lebih enak bersama orang yang akrab.",["Ajak teman belajar bersama","Tanyakan tanpa sungkan","Kaitkan dengan cerita sehari-hari"]],
gerak:"Dikunjungi, didengar, dan dibutuhkan.",
kerja:[["Arisan","Kegiatan sosial","Posyandu lansia","Memasak bersama","Mengasuh cucu sebentar"],"Kegiatan yang hangat dan banyak mengobrol."],
relasi:["Anda perekat keluarga besar. Karena Anda, saudara yang jauh tetap saling berkabar.","Keluarga bisa menanyakan kabar Anda juga, bukan hanya bercerita."],
tips:["Telepon satu saudara yang lama tak berkabar.","Sisihkan waktu untuk diri sendiri.","Tolak satu permintaan dengan halus."],
bahas:["Hubungan mana yang ingin Anda rawat?","Bagaimana menjaga diri sambil menjaga orang lain?","Dengan siapa Anda ingin lebih sering bertemu?"]},
{inti:"Anda luwes dan bisa duduk bersama siapa saja. Saat keluarga berbeda pendapat, Anda sering jadi penengah yang menenangkan.",
kuat:[["Mudah menyesuaikan diri","Anda nyaman dengan yang tua maupun yang muda."],["Penengah","Anda memahami dua pihak."],["Suka membantu","Anda mengerjakan apa yang sedang dibutuhkan."]],
jaga:[["Keinginan sendiri tertunda","Sebutkan satu hal yang Anda inginkan."],["Terlalu sering mengiyakan","Beri jeda sebelum menjawab."],["Menghindari obrolan sulit","Sampaikan dengan kalimat pendek dan lembut."]],
belajar:["Anda nyaman belajar santai dengan cara bercampur.",["Lihat, coba, lalu obrolkan","Sedikit demi sedikit","Belajar sambil membantu orang"]],
gerak:"Suasana rukun dan merasa berguna.",
kerja:[["Kegiatan warga","Berkebun","Jalan pagi","Membantu acara keluarga","Kelompok hobi"],"Kegiatan yang akrab dan tidak terburu-buru."],
relasi:["Keluarga merasa diterima di dekat Anda. Anda menjaga suasana tetap damai.","Keluarga bisa menanyakan keinginan Anda secara khusus."],
tips:["Katakan satu keinginan Anda kepada keluarga.","Ajak dua orang yang lama tak bertemu makan bersama.","Dahulukan satu urusan Anda sendiri."],
bahas:["Keinginan apa yang selama ini Anda tunda?","Kapan Anda perlu menyampaikan pendapat?","Kegiatan mana yang paling menenangkan Anda?"]}]};
// kata-kata halaman per usia
const KATA_UMUR={
anak:{jari:"jari anak",setuju:"Saya orang tua atau wali anak ini. Saya setuju sidik jarinya difoto di halaman ini. Setiap foto dihapus begitu polanya terbaca, dan tidak dikirim ke mana pun.",
 cara:["Ketuk bulatan di dekat sisi yang lebih mirip anak Anda. Makin dekat, makin mirip.","Jawab dari kesehariannya, bukan harapan Anda.","Hanya 8 pertanyaan, tanpa jawaban salah."],coba:["Pagi hari, ia pilih yang mana?","Susu hangat","Jus buah","ia"],
 ketuk:"Ketuk bulatan yang paling mirip anak Anda.",darah:"Golongan darah anak?",judulNama:"Laporan ini untuk anak bernama siapa?",isiNama:"Nama panggilan anak, boleh dikosongkan",buka:"Buka laporannya",susun:"Menyusun laporannya",
 kartu:n=>n?`${n}, saat ini menonjol sebagai`:"Saat ini menonjol sebagai",catatan:"Laporan ini untuk Anda, orang tuanya. Isinya yang menonjol sekarang. Anak masih tumbuh dan bisa berubah, jadi jangan dipakai untuk membatasi pilihannya.",
 judul:["Peta sepuluh jarinya","Kekuatannya","Yang perlu didampingi","Cara belajarnya","Kegiatan yang cocok dicoba","Anda dan anak","Saran untuk Anda","Mulai minggu ini"],cocok:"Kegiatan",
 pesan:(n,c)=>`Halo, saya habis mencoba KenalAku untuk anak saya. Karakter yang menonjol: ${c}. Saya mau bertanya.`,hasil:"hasilnya"},
remaja:{jari:"jarimu",setuju:"Orang tua atau waliku sudah setuju, dan aku setuju sidik jariku difoto di halaman ini. Setiap foto dihapus begitu polanya terbaca, dan tidak dikirim ke mana pun.",
 cara:["Ketuk bulatan di dekat sisi yang lebih mirip kamu. Makin dekat, makin mirip.","Jawab sesuai keseharianmu, bukan yang kamu inginkan.","Hanya 8 pertanyaan, tanpa jawaban salah."],coba:["Pulang sekolah, kamu pilih yang mana?","Es teh","Es jeruk","kamu"],
 ketuk:"Ketuk bulatan yang paling dekat denganmu.",darah:"Golongan darahmu?",judulNama:"Laporan ini atas nama siapa?",isiNama:"Nama panggilan, boleh dikosongkan",buka:"Buka laporanku",susun:"Menyusun laporanmu",
 kartu:n=>n?`${n}, saat ini kamu menonjol sebagai`:"Saat ini kamu menonjol sebagai",catatan:"Ini yang menonjol darimu sekarang. Kamu masih bertumbuh dan bisa berubah, jadi pakai sebagai bahan mengenal diri, bukan batas pilihanmu.",
 judul:["Peta sepuluh jarimu","Kekuatanmu","Yang perlu kamu jaga","Cara belajarmu","Jurusan dan bidang yang bisa dijajaki","Kamu, teman, dan keluarga","Untuk yang ingin dekat denganmu","Mulai minggu ini"],cocok:"Bidang",
 pesan:(n,c)=>`Halo, saya habis mencoba KenalAku. Karakter saya: ${c}. Saya mau bertanya.`,hasil:"hasilmu"},
dewasa:{jari:"jarimu",setuju:"Saya setuju sidik jari saya difoto di halaman ini. Setiap foto dihapus begitu polanya terbaca, dan tidak dikirim ke mana pun.",
 cara:["Ketuk bulatan di dekat sisi yang lebih mirip kamu. Makin dekat, makin mirip.","Jawab sesuai keseharianmu, bukan yang kamu inginkan.","Hanya 8 pertanyaan, tanpa jawaban salah."],coba:["Pagi hari, kamu pilih yang mana?","Teh hangat","Kopi","kamu"],
 ketuk:"Ketuk bulatan yang paling dekat denganmu.",darah:"Golongan darahmu?",judulNama:"Laporan ini atas nama siapa?",isiNama:"Nama panggilan, boleh dikosongkan",buka:"Buka laporanku",susun:"Menyusun laporanmu",
 kartu:n=>n?`${n}, kamu adalah`:"Kamu adalah",catatan:"",
 judul:["Peta sepuluh jarimu","Kekuatanmu","Yang perlu dijaga","Cara belajarmu","Pekerjaan yang cocok dijajaki","Kamu dan orang terdekat","Untuk yang ingin dekat denganmu","Mulai minggu ini"],cocok:"Cocok di",
 pesan:(n,c)=>`Halo, saya habis mencoba KenalAku. Karakter saya: ${c}. Saya mau bertanya.`,hasil:"hasilmu"},
lansia:{jari:"jari Anda",setuju:"Saya setuju sidik jari saya difoto di halaman ini. Setiap foto dihapus begitu polanya terbaca, dan tidak dikirim ke mana pun.",
 cara:["Ketuk bulatan di dekat sisi yang lebih mirip Anda. Makin dekat, makin mirip.","Jawab sesuai keseharian Anda, bukan yang diinginkan.","Hanya 8 pertanyaan, tanpa jawaban salah."],coba:["Pagi hari, Anda pilih yang mana?","Teh hangat","Kopi","Anda"],
 ketuk:"Ketuk bulatan yang paling dekat dengan Anda.",darah:"Golongan darah Anda?",judulNama:"Laporan ini atas nama siapa?",isiNama:"Nama panggilan, boleh dikosongkan",buka:"Buka laporan saya",susun:"Menyusun laporan Anda",
 kartu:n=>n?`${n}, Anda adalah`:"Anda adalah",catatan:"",
 judul:["Peta sepuluh jari Anda","Kekuatan Anda","Yang perlu dijaga","Cara belajar Anda","Kegiatan yang cocok","Anda dan keluarga","Untuk keluarga Anda","Mulai minggu ini"],cocok:"Kegiatan",
 pesan:(n,c)=>`Halo, saya habis mencoba KenalAku. Karakter saya: ${c}. Saya mau bertanya.`,hasil:"hasil Anda"}};
// isi satu karakter untuk satu usia; nama, kelompok, dan kata kunci sama di semua usia
const isiUmur=(k,u)=>({...ISI[k],bahas:BAHAS[k],...(ISI_UMUR[u]?.[k]||{})});
const soalUmur=u=>SOAL.map((q,i)=>{const x=SOAL_UMUR[u]?.[i];return x?{...q,t:x[0],p:x[1]}:q});

// Sidik jari buatan komputer (alat/cetak.py), bukan sidik jari siapa pun. Bidang 400x520.
const CETAK={"busur":{"halus":[[273,219,272,215,269,210,264,205,259,201,254,197,249,193,244,190,239,187,234,184,229,182,224,179,219,178,214,176,209,175,204,175,199,176,195,178],[126,428,128,424,132,420,137,417,142,414,147,411,152,408,157,405,162,402,167,399,172,396,177,394,182,392,187,391,192,390,197,390,202,389,207,390,212,391,217,392,222,394,227,396,232,398,237,401,242,403,247,406,252,409,257,411,262,414,267,417,272,419,277,421,282,424,287,427,292,431,297,435,302,439,307,442,312,445,317,447,322,449,327,450,330,451],[125,430,121,432,116,434,111,436,106,439,101,441,96,443,91,445,86,447,81,449,76,451,72,452,71,452],[127,429,131,429,136,428,141,426,146,424,151,422,156,419,161,417,166,416,171,415,176,414,181,413,186,413,191,412,196,412,201,412,206,412,211,413,216,413,217,413],[383,223,379,222,374,222,369,222,364,221,359,220,354,219,349,217,344,216,339,213,335,209,333,206],[321,308,325,310,330,313,335,316,340,318,345,320,350,322,355,323,360,324,365,325,370,326,375,326,379,326,380,326],[291,183,292,187,295,192,300,197,305,201,310,205,315,209,320,212,325,216,330,220,335,223,340,226,345,228,350,229,355,231,360,232,365,232,370,233,375,233,380,233,384,234],[131,338,134,335,139,331,144,326,149,322,154,317,159,313,164,309,169,305,174,303,179,301,184,299,189,298,194,297,199,297,204,297,209,298,214,301,219,304,224,307,229,310,234,311,237,312],[59,167,55,169,50,170,45,171,40,173,35,173,30,174,25,175,23,175],[29,151,33,151,38,151,43,150,48,149,53,149,58,148,63,146,68,145,73,144,76,143],[37,129,41,128,46,128,51,127,56,126,61,125,66,124,71,122,76,120,81,118,86,116,91,114,96,112,101,109,106,107,111,105,116,103,121,101,126,98,131,96,136,93,141,91,146,89,151,88,156,86,161,84,166,82,171,80,176,79,181,78,186,77,191,77,196,76,201,76,206,77,211,77,216,78,221,78,226,79,231,81,236,82,241,84,246,86,251,88,256,89,261,91,266,93,271,94,276,96,281,98,286,99,291,101,296,103,301,105,306,106,311,108,316,110,321,112,326,114,331,115,336,116,341,117,346,118,351,119,356,119,359,119],[239,98,237,94,232,91,227,90,222,89,217,88,212,88,207,88,202,87,197,88,192,88,187,89,182,90,177,91,172,93,167,95,162,97,157,98,152,100,147,102,142,104,137,106,132,108,127,110,122,112,117,115,112,117,107,119,102,122,97,124,92,127,87,129,82,131,77,133,72,134,67,135,62,136,57,137,52,138,47,139,42,139,37,140,33,140],[377,177,373,177,368,176,363,175,358,174,353,173,348,171,343,169,338,165,333,163,328,160,323,158,318,155,313,151,308,148,303,145,298,143,293,140,288,138,283,136,278,134,273,131,268,128,263,125,258,122,253,119,248,116,243,114,238,113,233,111,228,111,223,110,218,109,213,109,208,108,203,108,198,108,193,108,188,108,183,107,182,106],[371,373,367,373,362,372,357,372,352,371,347,370,342,369,337,367,332,366,327,363,322,361,317,358,312,355,307,351,302,347,297,342,292,337,287,332,282,327,278,322,274,317,271,312,267,307,263,302,259,297,255,292,251,287,246,282,241,277,236,273,231,269,226,266,224,264],[163,73,159,74,154,75,149,76,144,77,139,78,134,79,129,80,124,80,119,81,114,82,109,83,104,85,99,86,94,88,89,90,84,91,79,92,74,94,69,94,64,95,59,96,54,96,53,96],[91,63,88,67,84,69,79,70,74,71,70,72],[260,113,264,114,269,117,274,119,279,121,284,123,289,126,294,128,299,130,304,132,309,135,314,137,315,137],[210,309,206,308,201,308,196,308,191,309,186,311,181,312,176,315,171,318,166,322,161,326,156,330,151,335,146,339,141,343,136,346,131,348,126,352,121,356,116,361,111,365,106,369,101,373,96,377,91,381,86,385,81,389,76,392,71,395,66,397,61,399,56,400,51,401,46,402,41,403,40,403],[329,71,325,70,320,70,315,69,310,69,305,68,300,67,295,65,290,64,285,61,283,59],[339,83,335,83,330,83,325,83,320,83,315,82,310,81,305,80,300,79,295,77,290,76,285,74,280,72,275,70,270,68,265,67,260,65,255,64,250,63,245,62,240,60,235,59,230,58,225,57,220,56,215,55,210,55,205,54,200,54,195,54,190,54,185,54,180,54,175,54,170,54,165,53,160,53,155,53,150,53,145,53,140,54,135,55,130,55,125,56,120,57,115,58,110,59,105,60,100,60,95,61,94,61],[289,440,285,438,280,436,275,433,270,430,265,428,260,425,255,422,250,420,245,417,240,415,235,413,230,410,225,407,220,405,215,403,210,402,205,401,200,401,195,401,190,401,185,402,180,403,176,404],[238,100,234,100,229,100,224,99,219,99,214,98,209,98,204,98,199,98,194,98,189,99,184,101,182,104],[250,365,249,361,245,356,240,353,235,350,230,347,225,345,220,344,215,343,210,342,205,342,200,343,195,343,190,344,185,345,180,347,175,348,170,351,165,354,160,357,155,361,150,365,145,369,140,372,135,376,130,380,125,384,120,388,115,392,110,396,105,400,100,403,95,406,90,409,85,412,80,414,75,416,70,418,65,420,60,421,55,423,51,424],[67,226,63,226,58,228,53,229,48,231,43,232,38,232,33,232,28,233,23,233,18,233,16,233],[242,100,246,100,251,101,256,103,261,104,266,105,271,106,276,108,281,110,286,112,291,114,296,116,301,118,306,120,311,121,316,123,321,125,326,126,331,127,336,128,341,129,346,130,351,130,356,131,361,131,364,131],[71,225,75,223,80,220,85,216,90,212,94,207,97,202,98,200],[69,107,65,106,60,106,55,106,50,107,47,107],[367,383,363,383,358,383,353,382,348,382,343,381,338,380,333,379,328,377,323,375,318,372,313,369,308,366,303,362,298,359,293,355,288,350,283,345,278,340,273,335,269,330,266,325,262,320,259,315,255,310,251,305,247,300,243,295,238,290,233,286,228,282,223,279,218,277,213,276,208,275,203,274,198,274,193,274,188,274,183,274,178,276,173,278,168,281,163,284,162,285],[124,89,120,90,115,92,110,94,105,96,100,98,95,100,90,101,85,103,80,104,75,106,72,107],[253,19,249,19,244,18,239,18,234,19,229,19,224,19,219,19,214,19,209,20,204,20,199,20,194,20,189,20,184,21,179,21,174,22,169,22,164,23,159,24,154,25,149,26,144,27,139,28,134,29,129,30,124,31,119,32,114,33,113,34],[379,339,375,338,370,338,365,337,360,337,355,335,350,334,345,333,340,331,335,328,330,326,325,322,320,317,316,312,313,307,309,302,304,297,300,292,296,287,293,282,289,277,285,272,281,267,276,262,271,257,266,252,261,247,256,242,251,238,246,234,241,230,236,227,231,225,226,223,221,221,216,220,211,219,206,218,201,218,196,218,191,218,186,219,181,221,176,222,171,224,166,227,161,230,156,233,151,237,146,241,141,245,136,250,131,255,126,260,121,265,117,270,113,275,108,280,104,285,100,290,95,295,90,300,85,304,80,308,75,312,70,315,65,317,60,319,55,321,50,322,45,322,40,323,35,323,30,323,25,323,20,323,19,323],[239,310,238,306,234,301,229,297,224,293,219,290,214,288,209,287,204,286,199,285,194,285,189,286,184,287,179,288,174,290,169,292,164,295,159,297,154,301,149,306,144,310,140,315,135,320,130,325,126,330,122,335,119,340,114,345,109,350,104,354,99,359,94,363,89,367,84,370,81,372],[321,267,325,270,330,274,335,277,340,280,345,283,350,285,355,287,360,288,365,289,370,290,375,290,380,291,384,291],[373,363,369,362,364,361,359,361,354,360,349,359,344,357,339,356,334,354,329,351,324,349,319,345,314,342,309,338,304,333,299,328,294,323,290,318,286,313,282,308,279,303,275,298,271,293,267,288,263,283,258,278,253,273,248,268,243,263,238,258,233,254,228,251,223,248,218,245,213,244,208,243,203,242,198,242,193,243,188,244,183,245,178,247,173,250,168,253,163,257,158,261,153,266,148,271,143,276,139,281,134,286,130,291,126,296,121,301,117,306,112,311,108,316,103,321,98,326,93,330,88,335,83,339,78,343,73,347,68,350,63,353,58,355,53,357,48,358,43,359,38,359,33,359,28,359,26,359],[376,351,372,350,367,350,362,349,357,348,352,347,347,346,342,344,337,342,332,340,327,337,322,333,317,330,312,325,307,320,303,315,299,310,295,305,291,300,287,295,284,290,280,285,276,280,271,275,267,270,262,265,257,260,252,255,247,250,242,246,237,242,232,239,227,236,222,234,217,233,212,231,207,231,202,230,197,230,192,231,187,232,182,233,177,235,172,237,167,240,162,243,157,247,152,251,147,255,142,260,137,265,133,270,128,275,124,280,120,285,115,290,111,295,106,300,102,305,97,310,92,315,87,319,82,323,77,326,72,330,71,330],[349,423,345,422,340,420,335,418,330,416,325,413,320,411,315,409,310,407,305,405,300,402,295,399,290,396,285,392,280,389,275,385,270,381,265,378,260,374,255,371,251,368],[283,56,287,55,292,55,297,55,302,56,307,56,312,57,316,57,317,57],[355,414,351,413,346,411,344,410],[322,461,318,460,313,458,308,456,303,454,298,453,293,451,288,450,283,448,278,446,273,444,268,442,263,439,258,436,253,434,248,431,243,429,238,427,233,425,228,424,223,423,218,423,213,423,208,423,203,423,198,423,193,423,188,424,183,425,178,425,173,427,168,428,163,429,158,431,153,433,148,435,143,437,138,439,133,441,128,442,123,444,118,446,113,448,108,450,103,452,98,454,93,456,88,458,83,460,79,461,78,462],[319,137,323,136,328,137,333,138,338,139,343,141,348,141,353,142,358,142,363,143,367,143,368,143],[364,393,360,393,355,393,350,393,345,393,340,393,335,392,330,390,325,388,320,386,315,384,310,381,305,378,300,375,295,371,290,367,285,363,280,359,275,354,270,349,265,344,260,339,256,335],[259,168,257,164,253,159,248,156,243,153,238,150,233,148,228,146,223,144,218,143,213,142,208,142,203,141,198,141,193,142,188,142,183,143,178,144,173,146,168,148,163,150,158,152,153,156,148,159,143,162,138,167,133,171,128,175,123,178,118,182,113,186,108,190,103,194,100,197],[258,169,254,169,249,168,244,165,239,163,234,160,229,158,224,156,219,155,214,154,209,153,204,153,199,153,194,153,189,154,184,155,179,157,174,158,169,160,164,162,159,165,154,167,149,170,144,174,139,177,134,181,129,185,124,190,120,195,115,200,110,205,106,210,102,215,98,220,93,225,88,229,83,234,78,238,73,242,68,246,63,249,58,252,53,254,48,255,43,257,38,258,33,258,28,258,23,259,18,259,16,259],[260,170,264,173,269,178,274,183,279,188,283,193,287,198,291,203,296,208,301,213,306,217,311,221,316,224,321,227,326,231,331,234,336,237,341,239,346,240,351,242,356,242,361,243,366,243,371,244,376,244,381,244,384,244],[291,413,287,410,282,405,277,401,272,397,267,393,262,390,257,386,252,383,247,380,242,377,237,375,232,373,227,371,222,369,217,368,212,367,207,366,202,366,197,366,192,367,187,368,182,369,177,371,172,372,167,373,165,373],[140,502,144,501,149,500,154,499,159,497,164,496,169,495,174,495,179,494,184,493,189,492,194,492,199,491,204,491,209,491,214,491,219,491,224,492,229,492,234,493,239,494,244,495,249,496,254,497,259,498,264,499,267,500],[21,187,25,186,30,186,35,185,40,184,45,183,50,181,55,180,60,177,65,174,70,171,75,168,80,164,85,161,90,158,95,154,100,151,105,147,110,144,115,141,120,138,125,136,130,133,135,130,140,129,145,128,146,129],[42,118,46,117,51,117,56,116,61,115,66,113,69,110,70,109],[275,410,271,408,266,405,261,402,256,399,251,396,246,393,241,390,236,387,231,385,226,383,221,381,216,380,211,379,206,378,201,378,196,378,191,379,186,380,181,381,176,382,171,384,166,386,161,389,156,391,151,394,146,398,141,401,136,405,131,408,126,412,121,416,116,419,111,423,106,426,101,428,96,431,91,433,86,435,81,437,76,439,71,441,66,442,63,443],[245,506,241,505,236,504,231,504,226,503,221,503,216,502,211,502,206,502,201,502,196,503,191,503,186,504,181,505,176,505,171,506,166,507,162,508,161,508],[133,211,136,208,141,203,146,199,151,195,156,192,161,189,166,187,171,185,176,183,181,182,186,181,191,180,192,180],[317,139,320,142,325,146,330,148,335,150,340,152,345,152,350,153,355,153,360,154,365,154,370,154,371,154],[383,303,379,302,374,302,369,302,364,301,359,300,354,299,349,297,344,295,339,293,334,290,329,287,324,283,319,278,315,273,312,268,309,263,305,258,301,253,298,248,294,243,290,238,285,233,280,228,275,224,274,223],[305,232,309,233,314,236,319,240,324,243,329,246,334,249,339,252,343,254],[344,407,348,404,353,403,358,404,359,404],[382,315,378,314,373,314,368,314,363,313,358,312,353,311,348,309,343,307,338,305,333,303,328,300,323,297,318,293,313,288,308,283,305,278,301,273,298,268,294,263,290,258,286,253,281,248,276,243,271,239,266,234,261,230,256,226,251,223,246,219,241,216,236,214,231,211,226,209,221,208,216,208,211,207,206,207,201,206,196,206,191,206,186,207,181,208,176,209,171,211,166,213,161,216,156,219,151,223,146,226,141,230,136,233,131,238,126,243,121,248,116,253,111,258,107,263,103,268,99,273,95,278,91,283,86,288,81,292,76,296,71,299,66,302,61,304,56,307,51,308,46,309,41,310,36,310,31,311,26,311,21,311,18,311],[293,416,296,420,300,424,305,428,310,431,315,433,320,435,325,437,330,439,335,441,338,442],[195,182,199,183,204,184,209,185,214,187,219,189,224,192,229,195,234,198,239,201,244,204,249,207,254,211,259,215,264,218,269,220,271,221],[346,254,350,253,355,252,360,253,365,254,370,255,375,255,380,255,384,256],[16,272,20,272,25,272,30,271,35,271,40,270,45,269,50,268,55,266,60,264,65,261,70,258,75,255,80,252,85,248,90,244,95,239,100,235,105,230,109,225,114,220,118,215,122,210,125,205,129,200,134,195,139,190,144,186,149,182,154,180,159,177,164,175,169,173,174,171,179,169,184,168,189,167,194,166,199,165,204,165,209,165,214,165,219,167,224,168,229,170,234,172,239,174,244,177,249,179,254,182,259,186,264,190,269,195,274,200,277,205,281,210,286,215,290,220,295,224,300,229,302,231],[149,473,152,470,157,467,162,465,167,463,172,462,177,461,182,460,187,459,192,458,197,458,202,457,207,457,212,457,217,458,222,458,227,459,232,460,237,461,242,462,247,462,252,462,257,464,262,465,267,466,272,468,277,469,282,471,287,474,292,477,297,479,300,480],[97,478,101,477,106,475,111,473,116,472,121,470,126,468,131,467,136,465,141,462,146,460,151,458,156,456,161,454,166,452,171,451,176,450,181,449,186,448,191,447,196,446,201,446,206,446,211,446,216,446,221,447,226,448,231,449,236,450,241,451,246,453,248,454],[231,34,234,36,239,38,244,39,249,40,254,41,259,42,264,42,269,43,274,43,279,44,284,44,289,44,294,44,299,44,302,44],[96,198,92,199,87,201,82,204,77,207,72,210,67,213,62,215,57,216,52,217,47,219,42,219,37,220,32,220,27,220,22,220,18,220,17,220],[219,199,215,198,210,196,205,195,200,195,195,194,190,194,185,194,180,195,175,197,170,198,165,200,160,203,155,206,150,210,145,213,140,216,135,219,130,222,125,226,120,231,116,236,111,241,106,246,101,251,96,256,92,260,91,261],[122,494,126,493,131,492,136,491,141,490,146,488,151,488,156,487,161,486,166,485,171,484,176,483,181,482,186,482,191,481,196,481,201,480,206,480,211,480,216,480,221,481,226,481,231,482,236,482,241,483,246,484,251,485,256,486,261,487,266,489,271,490,276,491,281,491,283,492],[329,92,333,93,338,94,343,95,346,95],[280,57,276,56,271,55,266,55,261,53,256,53,251,51,246,50,241,49,236,48,231,47,226,46,221,45,216,44,211,43,206,43,201,43,196,43,191,43,186,43,181,43,176,43,171,43,166,43,161,43,156,42,151,41,146,41,141,41,136,42,131,43,126,44,121,44,116,45,111,46,106,47,101,48,96,49,92,49],[384,279,380,279,375,278,370,278,365,277,360,276,355,274,350,272,345,270,340,267,335,264,330,261,325,257,320,254,315,250,310,246,306,241,304,236,303,234],[375,166,371,165,366,165,361,164,356,164,351,163,348,162],[26,163,30,163,35,162,40,161,45,161,50,160,55,159,60,159,65,158,70,156,75,153,80,150,84,146,89,142,94,140,99,137,104,134,109,131,114,129,119,126,124,124,129,121,134,119,139,118,144,116,149,114,154,112,159,111,164,109,169,108,174,106,178,106,179,106],[23,347,27,347,32,348,37,348,42,347,47,347,52,345,57,344,62,341,66,337,68,333],[280,149,284,148,289,150,294,153,299,156,304,159,309,163,314,166,319,169,324,172,329,175,334,177,339,180,344,182,349,183,354,185,359,186,364,187,369,188,374,188,378,188,379,188],[294,414,298,413,303,415,308,417,313,420,318,422,323,425,328,427,333,429,338,431,343,432,344,433],[341,407,337,406,332,404,327,402,322,400,317,397,312,395,307,393,302,390,297,386,292,383,287,380,282,376,277,372,272,368,267,363,262,359,258,354,253,349,248,345,243,342,238,339,233,336,228,334,223,333,218,331,213,330,208,330,203,330,198,331,193,332,188,333,183,335,178,336,173,337,171,336],[248,367,244,366,239,364,234,362,229,359,224,357,219,356,214,355,209,354,204,354,199,354,194,355,189,356,184,357,179,359,174,361,169,364,165,368,164,371],[69,228,67,232,63,236,58,239,53,241,48,243,43,244,38,245,33,245,28,245,23,246,18,246,16,246],[107,486,111,485,116,484,121,482,126,481,131,479,136,478,141,476,146,475,147,475],[228,33,224,32,219,32,214,31,209,31,204,31,199,31,194,31,189,32,184,32,179,32,174,32,169,33,164,33,159,34,158,34],[90,61,86,60,81,60,79,61],[353,107,349,107,344,106,339,105,334,104,329,102,324,100,319,98,314,96,309,94,304,92,299,91,294,89,289,88,284,86,279,84,274,83,269,81,264,79,259,78,254,76,249,75,244,73,239,72,234,70,229,69,224,68,219,67,214,67,209,66,204,66,199,65,194,65,189,65,184,65,179,65,174,65,169,65,164,65,159,64,154,64,149,65,144,65,139,66,134,67,129,68,124,68,119,69,114,70,109,71,104,73,99,74,94,76,89,78,84,79,79,81,74,82,69,83,64,84,60,85],[255,332,254,328,251,323,246,318,241,314,240,313],[381,200,377,200,372,199,367,199,362,198,357,197,352,196,347,195,342,193,337,192,332,190,327,187,322,184,317,181,312,178,307,175,302,172,297,169,292,165,287,161,282,157,280,152,279,151],[150,475,154,476,159,476,164,475,169,474,174,473,179,472,184,471,189,470,194,470,199,469,204,469,209,469,214,469,219,469,224,470,229,471,234,471,239,472,244,473,249,474,254,475,259,476,264,477,269,478,274,479,279,481,284,482,285,483],[384,267,380,267,375,267,370,266,365,265,360,264,355,262,350,260,346,257],[45,414,49,413,54,412,59,410,64,409,69,407,74,405,79,403,84,400,89,397,94,394,99,390,104,386,109,382,114,378,119,374,124,370,129,366,134,362,139,358,144,354,149,351,154,347,159,343,164,340,168,337,169,337],[21,335,25,335,30,335,35,335,40,335,45,335,50,335,55,333,60,332,65,331,67,331],[293,181,297,183,302,185,307,189,312,192,317,195,322,199,327,202,331,204],[88,470,92,468,97,466,102,465,107,463,112,461,117,459,122,457,127,455,132,453,137,451,142,449,147,447,152,445,157,444,162,442,167,440,172,439,177,438,182,436,187,436,192,435,197,434,202,434,207,434,212,434,217,435,222,435,227,436,232,437,237,439,242,440,247,443,252,445,257,449,262,451,267,454,272,456,277,458,282,460,287,461,292,463,297,465,302,467,307,469,311,470,312,471],[18,209,22,209,27,209,32,208,37,208,42,207,47,206,52,205,57,204,62,202,67,199,72,197,77,194,82,192,87,189,92,186,97,182,102,179,107,175,112,172,117,168,122,165,127,161,132,157,137,154,142,150,147,146,152,143,157,140,162,137,167,135,172,133,177,132,182,131,187,130,192,130,197,130,202,130,207,130,212,131,217,131,222,132,227,134,232,135,237,137,242,139,247,142,252,145,257,148,262,152,267,157,271,162,276,167,281,172,286,176,290,180],[253,334,249,332,244,330,239,327,234,324,229,322,224,320,219,319,214,318,209,318,204,319,199,319,194,320,189,321,184,323,179,326,174,329,171,334,170,335],[57,434,61,432,66,431,71,429,76,428,81,426,86,423,91,421,96,418,101,416,106,412,111,409,116,405,121,402,126,398,131,394,136,390,141,387,146,383,151,380,156,376,160,374,161,374],[32,382,36,382,41,381,46,380,51,379,56,378,61,376,66,374,71,373,76,372,79,372],[16,286,20,285,25,285,30,285,35,284,40,283,45,282,50,281,55,279,60,277,65,274,70,271,75,268,80,264,85,262,87,262],[277,148,273,145,268,142,263,138,258,135,253,132,248,129,243,127,238,125,233,123,228,122,223,121,218,120,213,120,208,119,203,119,198,118,193,118,188,118,183,118,178,119,173,120,168,121,163,123,158,125,153,126,149,128,148,128],[231,31,235,30,240,29,245,29,250,30,255,30,260,30,265,31,270,31,275,32,280,32,283,32],[36,393,40,392,45,392,50,391,55,389,60,388,65,386,70,383,75,380,79,375,79,374],[17,298,21,298,26,298,31,298,36,297,41,297,46,296,51,294,56,292,61,290,66,288,71,284,76,281,81,277,85,272,88,267,89,264],[222,262,219,259,214,256,209,254,204,254,199,254,194,254,189,255,184,257,179,260,174,263,169,267,164,271,159,275,155,280,151,285,147,290,142,295,138,300,133,305,129,310,124,315,120,320,115,325,111,330,106,335,101,340,96,345,91,349,86,353,81,356,76,359,71,362,66,363,61,365,56,367,51,368,46,369,41,370,36,370,31,370,29,370],[19,198,23,198,28,197,33,197,38,196,43,195,48,194,53,192,58,191,63,188,68,186,73,183,78,180,83,177,88,174,93,170,98,167,103,163,108,160,113,156,118,153,123,150,128,147,133,143,138,140,143,136,146,131,146,130],[189,266,193,265,198,264,203,264,208,264,213,265,218,266,221,265],[335,204,339,204,344,205,349,206,354,208,359,209,364,210,369,210,374,211,379,211,382,211]],"kasar":[[382,258,376,257,367,256,358,254,349,251,340,248,331,245,322,241,313,236,304,230,295,223,286,217,277,210,268,204,259,198,250,192,241,187,232,183,223,180,214,178,205,176,196,176,187,176,178,177,169,179,160,181,151,184,142,188,133,193,124,198,115,203,106,209,97,215,88,220,79,225,70,230,61,233,52,235,43,238,34,239,25,241,18,241,18,241],[79,267,85,261,94,254,103,247,112,240,121,234,130,228,139,223,148,218,157,215,166,212,175,210,184,209,193,209,202,209,211,211,220,214,229,217,238,221,247,227,256,232,265,239,274,246,283,254,292,262,300,271,307,280,314,289,322,298,331,305,340,312,349,316,358,320,367,323,376,325,379,326],[83,464,89,463,98,462,107,460,116,458,125,456,134,454,143,452,152,450,161,448,170,448,179,448,188,448,197,448,206,448,215,449,224,450,233,451,242,453,251,456,260,459,269,462,278,465,287,468,296,471,304,474,306,474],[119,57,118,59],[382,292,376,291,367,289,358,287,349,283,340,278,332,273,330,270],[72,265,73,267],[334,80,328,79,319,78,310,77,301,76,292,75,283,76,277,78],[32,150,38,148,47,147,56,145,65,142,74,139,79,138],[352,109,346,110,337,110,328,109,319,107,310,104,301,101,292,97,283,92,277,86,275,84],[35,384,41,383,50,381,59,379,68,377,77,374,86,370,95,366,104,361,113,355,122,348,131,341,140,335,149,329,158,323,167,319,176,316,185,315,194,315,203,317,212,319,221,323,230,329,239,337,248,346,257,355,266,363,275,371,283,380,290,388,294,396,294,399],[56,262,50,264,41,267,32,269,23,271,18,271],[73,273,67,279,58,286,49,292,40,295,31,298,22,299,19,300],[272,496,266,493,257,490,248,486,239,483,230,480,221,479,212,478,203,477,194,477,185,477,176,478,167,479,158,480,149,482,140,484,131,485,122,487,115,488,114,488],[234,508,228,507,219,506,210,505,201,505,192,506,183,506,174,507,167,508,166,509],[61,438,67,437,76,436,85,434,94,432,103,430,112,427,121,425,130,421,139,418,148,415,157,413,166,412,175,410,184,409,193,409,202,411,211,413,220,414,229,416,238,418,247,421,256,424,265,428,274,431,283,434,292,437,301,441,310,444,319,446,327,449,330,449],[299,404,305,407,314,411,323,414,332,417,341,420,348,422,348,422],[154,393,160,389,169,384,178,381,187,378,196,377,205,376,214,377,223,378,232,381,241,384,250,388,259,393,268,398,277,401,286,403,291,403],[138,23,144,22,153,20,162,19,171,18,180,17,189,17,198,16,207,15,216,14,225,14,228,14],[270,80,264,79,255,78,246,77,237,76,228,76,219,76,210,76,201,77,192,78,183,79,174,80,165,82,156,84,147,86,138,89,129,93,120,97,111,102,102,105,93,109,84,111,75,113,66,115,57,117,48,118,43,119],[362,391,356,390,347,387,338,384,329,379,320,374,311,367,302,359,293,350,284,341,275,332,267,323,258,314,249,306,240,299,231,293,222,288,213,284,204,281,195,279,186,278,177,279,168,281,159,285,150,290,141,296,132,302,123,309,114,316,105,323,96,329,87,335,78,340,69,345,60,348,51,351,42,353,33,355,27,356],[20,211,26,210,35,209,44,206,53,203,62,200,71,196,80,191,89,186,98,180,107,175,116,169,125,164,134,159,143,155,152,151,161,149,170,146,179,145,188,144,197,143,206,143,215,143,224,145,233,148,242,152,251,157,260,163,269,169,278,176,287,182,296,188,305,194,314,200,323,205,332,210,341,214,350,217,359,220,368,222,377,223,381,224],[272,141,278,145,287,151,296,156,305,162,314,167,323,172,332,176,341,181,350,184,359,187,368,189,376,190,378,191],[60,88,66,87,75,85,84,83,93,80,101,78,103,77],[85,57,91,56,100,56,109,56,115,56],[24,180,30,179,39,177,48,175,57,172,66,167,75,162,84,155,92,148,101,141,110,136,119,132,128,128,137,124,146,121,155,118,164,115,173,113,182,111,191,110,200,109,209,109,218,109,227,110,236,111,245,113,254,115,263,117,272,119,281,122,290,125,299,129,308,133,317,138,326,142,335,147,344,151,353,155,362,158,370,159,371,160],[306,49,300,48,291,47,282,46,273,46,264,45,255,45,246,44,237,44,228,44,219,44,210,45,201,45,192,46,183,47,174,48,165,49,156,51,147,52,138,54,129,55,123,56],[372,359,366,357,357,355,348,352,339,347,330,342,321,335,312,327,303,319,295,310,286,301,278,292,269,283,260,275,251,268,242,261,233,256,224,251,215,248,206,245,197,243,188,242,179,242,170,244,161,247,152,251,143,256,134,262,125,268,116,275,107,283,98,290,89,298,80,304,71,310,62,316,53,320,44,323,35,326,26,327,22,328],[46,411,52,410,61,409,70,407,79,405,88,402,97,399,106,396,115,391,124,385,133,378,142,371,151,364,160,358,169,353,178,350,187,348,196,347,205,348,214,350,222,353,225,354]]},"sangkutan":{"halus":[[206,239,205,243,203,248,200,253,200,254],[341,105,345,106,350,108,355,111,356,111],[288,212,292,213,297,216,302,221,307,225,312,229,317,234,322,238,327,243,332,247,337,252,342,256,347,261,352,265,357,269,362,273,367,276,372,280,377,283,382,285,384,287],[101,227,97,227,92,229,87,230,82,232,77,233,72,235,67,236,62,238,57,239,52,240,47,242,42,243,37,244,32,245,27,247,22,248,17,249,16,250],[37,394,41,393,46,392,51,390,56,388,61,386,66,384,71,382,76,380,81,378,86,376,91,374,96,371,101,369,106,366,111,363,116,360,121,357,126,354,131,351,136,347,141,343,146,340,151,336,156,332,161,329,166,325,171,321,176,317,181,314,185,312,186,312],[384,274,380,272,375,269,370,265,365,262,360,258,355,254,351,249,348,245],[286,259,286,263,288,268,290,273,293,278,296,283,300,288,303,293,306,298,309,303,312,308,315,313,319,318,323,323,327,328,332,333,337,338,342,343,347,347,352,351,357,354,362,358,366,362,366,363],[306,322,304,318,302,313,299,308,296,303,293,298,291,293,290,291],[299,482,295,483,290,484,285,484,280,484,275,485,270,487,265,489,260,490,255,492,250,494,245,496,240,499,235,501,230,504,225,506,220,509,217,511],[133,24,137,24,142,25,147,26,152,27,157,28,162,29,167,30,172,30,177,31,182,31,186,32,187,32],[26,361,30,360,35,358,40,356,45,354,50,352,55,351,60,349,65,346,70,344,75,342,80,340,85,338,90,335,95,333,100,330,105,328,110,325,115,322,120,319,125,316,130,312,135,309,140,305,145,302,150,298,155,294,159,289,161,285],[370,149,366,148,361,146,356,145,351,143,346,141,341,138,336,136,331,134,326,131,321,129,316,126,311,124,306,122,301,119,296,117,291,115,286,114,281,112,276,110,271,109,266,108,261,106,256,105,251,104,246,103,241,102,236,101,231,100,226,99,221,98,216,97,211,97,206,96,201,96,196,95,191,95,186,94,181,93,176,92,171,91,166,90,161,89,156,89,151,89,146,89,141,89,136,90,131,90,126,91,121,91,116,92,111,92,106,92,101,92,96,93,91,93,86,93,81,93,76,93,71,93,66,93,61,93,56,92,55,92],[249,213,253,215,258,218,263,223,267,228,271,233,274,238,277,243,281,248,284,253,285,256],[365,389,361,389,356,388,351,387,346,387,341,386,336,386,331,386,326,386,321,387,316,388,311,389,306,390,301,392,296,394,291,398,286,401,282,406,281,409],[42,117,46,116,51,116,56,116,61,116,66,116,71,116,76,116,81,116,86,116,91,116,96,116,101,115,106,115,111,114,116,114,121,113,126,112,131,112,136,111,141,111,146,110,151,110,156,110,161,111,165,114,166,115],[167,190,163,189,158,188,153,188,148,188,143,188,138,188,133,189,128,189,123,190,118,190,113,191,108,191,103,192,98,193,93,194,88,195,83,196,78,197,73,199,68,200,63,202,58,203,53,205,48,206,43,208,38,210,33,211,28,213,23,214,18,215,17,216],[169,191,173,192,178,192,183,193,188,194,193,195,198,196,203,198,208,201,213,204,218,206,223,210,228,213,233,218,237,223,241,228,244,233,247,238,249,243,251,246],[167,192,164,195,159,197,154,198,149,199,144,199,139,200,134,200,129,201,124,201,119,202,114,203,109,204,104,204,99,205,94,206,89,207,84,208,79,209,74,211,69,212,64,214,59,215,54,217,49,218,44,220,39,221,34,223,29,224,24,225,19,226,16,227],[172,66,168,65,163,65,158,65,153,66,148,66,143,67,138,67,133,68,128,68,123,69,118,69,113,70,108,70,103,70,98,70,93,70,88,71,83,71,78,70,73,70,71,70],[68,125,64,126,59,126,54,126,49,127,44,127,39,128,37,128],[27,160,31,160,36,160,41,160,46,159,51,159,56,158,61,158,66,158,71,157,76,157,81,157,86,156,91,156,96,155,101,155,106,154,111,154,116,154,121,155,126,155,131,154,136,154,141,154,146,154,151,154,156,154,161,154,166,155,171,156,176,157,181,158,186,159,191,160,196,162,201,163,206,165,211,166,216,168,221,170,226,172,231,174,236,176,241,179,246,181,251,184,256,188,261,191,266,195,271,199,276,203,281,207,285,211],[369,378,365,377,360,377,355,376,350,375,345,374,342,373],[143,239,140,242,135,245,130,247,125,249,120,251,115,254,110,256,105,258,100,260,95,262,90,263,85,265,80,267,75,268,70,270,65,272,60,273,55,275,50,276,46,277],[321,371,318,367,313,364,311,363],[339,83,335,82,330,80,325,78,320,77,315,75,310,74,305,72,300,71,295,69,290,68,285,67,280,66,275,64,270,63,265,62,260,61,255,60,250,59,245,58,240,57,235,56,230,55,225,54,220,53,215,53,210,52,205,51,200,51,195,51,190,51,185,52,180,52,175,52,170,53,165,53,160,53,155,54,150,54,145,55,140,56,135,56,130,57,125,57,120,58,115,58,110,59,105,59,100,59,95,59,90,59,85,60,81,59],[247,215,248,219,251,224,254,229,258,234,261,239,264,244,268,249,270,254,273,259,275,264,276,269,278,274,279,279,280,284,281,289,281,294,282,299,283,304,283,309,283,314,283,319,283,324,283,329,283,334,283,339,282,344,281,349,279,354,277,359,274,364,272,369,269,374,268,375],[181,142,185,141,190,140,195,140,200,141,205,142,210,142,215,143,220,145,225,146,230,148,235,149,240,151,245,154,250,156,255,159,260,162,265,165,270,168,275,171,280,175,285,179,290,182,295,186,300,190,305,194,310,198,315,202,320,206,325,210,330,214,335,218,340,221,345,225,350,228,355,231,360,234,365,237,370,240,375,243,380,246,384,248],[179,143,175,143,170,142,165,142,160,142,155,143,150,143,145,143,140,143,135,144,130,144,125,144,120,144,115,143,111,142],[181,144,184,147,189,149,194,150,199,151,204,153,209,154,214,155,219,157,224,158,229,160,234,162,239,164,244,167,249,169,254,172,259,175,264,178,269,182,274,185,279,189,284,193,289,197,294,201,299,204,304,208,309,212,314,216,319,220,324,224,329,228,334,232,339,236,344,240,347,242],[16,294,20,292,25,291,30,289,35,287,40,284,43,281,43,280],[320,374,316,375,311,377,308,377],[207,286,204,290,201,295,197,300,193,305,190,309,189,310],[307,344,307,348,308,353,308,358,309,360],[143,235,139,234,134,234,129,236,124,238,119,240,114,242,109,244,104,246,99,248,94,250,89,252,84,254,79,255,74,257,69,258,64,260,59,261,54,263,49,264,44,265,39,266,34,267,29,268,24,269,19,270,16,271],[105,292,101,294,96,296,91,298,86,300,81,302,76,304,71,306,66,308,61,311,56,313,51,315,46,317,41,320,36,322,31,323,26,325,21,327,20,327],[54,429,58,427,63,426,68,424,73,423,78,421,80,420],[350,243,354,244,359,246,364,249,369,252,374,255,379,258,383,261,384,261],[163,282,167,280,172,276,177,272,182,267,187,262,192,258,196,256,197,255],[309,363,308,367,306,372,306,375],[324,373,328,374,333,374,337,374,338,373],[20,191,24,190,29,188,34,187,39,185,44,183,49,182,54,180,59,179,64,177,69,175,74,173,79,172,84,170,89,169,94,168,99,168,104,167,109,167,114,166,119,166,124,166,129,166,134,166,139,165,144,165,149,166,154,166,159,166,164,167,169,167,174,168,179,169,184,170,189,171,194,173,199,174,204,176,209,177,214,179,219,182,224,184,229,186,234,189,239,191,244,194,249,198,254,201,259,205,264,209,269,214,274,219,278,224,281,229,285,234,289,239,293,244,298,249,302,254,306,259,310,264,313,269,316,274,320,279,324,284,328,289,332,294,333,295],[280,412,276,414,271,417,266,420,261,422,256,425,251,428,246,430,241,433,236,436,231,438,226,441,221,444,216,447,211,450,206,453,201,456,196,459,191,462,186,464,181,466,176,468,171,470,166,472,161,474,156,475,151,477,146,479,141,480,136,482,131,483,126,484,121,485,116,485,111,485,108,486],[16,239,20,237,25,236,30,235,35,234,40,232,45,231,50,230,55,228,60,227,65,225,70,224,75,222,80,221,85,220,90,219,95,218,100,217,105,216,110,216,115,215,120,214,125,214,130,213,135,212,140,211,145,211,150,210,155,209,160,208,165,207,170,206,175,205,180,204,185,205,190,205,195,207,200,208,205,210,210,214,215,218,220,222,225,227,230,232,233,237,235,242,237,247,239,252,239,257,240,262,240,267,240,272,240,277,239,282,237,287,236,292,234,297,233,302,231,307,228,312,226,317,223,322,220,327,217,332,214,337,210,342,206,347,201,352,196,357,191,361,186,365,181,368,176,372,171,375,166,378,161,381,156,383,151,385,146,387,141,388,136,390,131,392,126,395,121,397,116,400,111,402,106,404,101,406,96,408,91,411,86,414,83,417,83,418],[118,437,122,435,127,434,132,432,137,429,142,427,147,424,152,422,157,420,162,417,167,415,172,412,177,410,182,407,187,405,192,402,197,399,202,396,207,392,212,388,217,384,222,380,227,376,231,371,235,366,239,361,242,356,245,351,247,346,249,341,251,336,252,335],[308,49,304,47,299,46,294,45,289,43,284,42,279,41,274,40,269,39,264,38,259,37,254,36,249,34,244,33,239,32,234,31,229,30,224,30,219,29,214,28,209,27,204,26,199,25,194,24,189,22,184,21,179,20,174,19,169,18,164,18,160,17,159,17],[227,415,231,413,236,411,241,407,246,404,251,400,256,397,261,393,266,388,271,385,276,381,279,376,283,371,285,366,287,361,289,357],[307,340,306,336,305,331,306,326,306,325],[257,302,256,298,256,293,256,288,255,283,254,278,253,273,252,268,251,263,249,258,249,253,250,249],[116,440,113,444,108,447,103,449,98,451,93,453,88,455,83,456,78,458,76,459],[306,161,302,159,297,157,292,154,287,151,282,148,277,146,272,144,267,142,262,140,258,139],[381,201,377,200,372,199,367,197,362,194,357,192,352,189,347,186,342,183,341,182],[339,441,335,442,330,442,325,443,320,443,315,444,310,445,305,446,300,447,295,448,290,450,285,452,280,454,275,456,270,459,265,461,260,464,255,466,250,468,245,471,240,473,235,476,230,479,225,482,220,485,215,487,210,490,205,492,200,495,195,497,190,499,185,501,180,503,175,505,170,507,166,509],[302,433,298,434,293,435,288,437,283,440,278,442,273,444,268,446,263,449,258,451,253,454,248,456,243,459,238,461,233,464,228,467,223,470,218,473,213,476,208,479,203,481,198,483,193,486,188,488,183,490,178,492,173,494,168,496,163,498,158,499,153,501,148,502,144,504],[364,327,368,327,373,329,378,331,380,332],[177,443,174,445,169,446,165,447,164,447],[246,212,242,209,237,205,232,201,227,198,222,196,217,193,212,191,207,189,202,187,197,185,192,183,187,182,182,181,177,180,172,179,167,178,162,178,157,177,152,177,147,177,142,177,137,177,132,177,127,177,122,178,117,178,112,179,107,179,102,180,97,181,92,182,87,183,82,184,77,185,72,187,67,188,62,190,57,191,52,193,47,195,42,196,37,198,32,200,27,201,22,203,19,204],[33,139,37,138,42,138,47,137,52,137,57,136,62,136,67,135,72,133,77,131,82,130,87,129,92,129,97,128,102,127,107,127,112,126,117,125,122,124,127,123,132,122,137,122,142,121,147,121,152,121,157,120,162,119,165,118],[29,172,25,171,24,171],[200,13,204,14,209,14,214,15,219,16,224,17,229,18,234,19,239,20,244,21,249,22,254,23,259,24,264,25,269,26,273,27,274,27],[221,259,220,263,218,268,217,273,216,278,215,283,214,288,213,293,211,298,208,303,206,308,203,313,199,318,196,323,193,328,188,333,183,338,178,342,173,346,168,350,163,354,158,357,153,361,148,364,143,368,138,373,133,377,128,380,123,383,118,386,113,388,108,391,103,393,98,396,93,398,88,400,83,403,78,405,73,408,68,410,63,412,58,414,53,416,48,417,47,418],[334,298,335,302,338,307,343,312,348,317,353,321,358,324,361,326],[306,433,310,433,315,433,320,432,325,432,330,431,335,431,340,430,345,430,346,430],[309,343,313,345,317,349,322,354,327,359,332,363,337,367,339,371],[292,315,293,319,294,324,294,329,295,334,295,339,295,344,295,349,296,354,297,359,297,364,295,369,294,374,291,379,288,384,284,389,279,394,274,398,269,402,264,406,259,409,254,412,249,415,244,418,239,421,234,423,229,426,224,428,219,430,214,433,209,435,204,438,199,441,194,444,189,448,184,452,179,454,174,456,169,458,164,460,159,462,154,464,149,465,144,467,139,469,134,471,129,472,124,474,119,476,118,477],[160,448,156,449,151,451,146,453,141,455,136,457,131,460,126,462,121,464,116,467,111,470,106,473,101,475,96,476,95,477],[111,139,114,136,119,135,124,134,129,133,134,133,139,133,144,132,149,132,154,131,159,131,164,130,169,130,174,129,179,129,184,129,189,129,194,129,199,130,204,130,209,131,214,131,219,132,224,133,229,134,234,136,239,137,244,139,249,142,254,145,259,149,264,152,269,155,274,157,279,160,284,163,289,166,294,170,299,174,304,179,309,183,314,187,319,191,324,195,329,199,334,203,339,207,344,210,349,214,354,217,359,220,364,224,369,227,374,230,379,233,383,236,384,236],[175,65,179,63,184,62,189,62,194,62,199,62,204,63,209,63,214,64,219,65,224,65,229,66,234,67,239,68,244,69,249,70,254,71,259,72,264,73,269,74,274,76,279,77,284,78,289,80,294,81,299,82,304,84,309,86,314,87,319,89,324,91,329,92,334,94,339,95,344,96,348,97],[317,467,313,468,308,469,303,470,298,471,293,473,288,474,285,475],[255,306,253,310,252,315,250,320,248,325,245,330,241,335,238,340,236,345,233,350,229,355,225,360,221,365,216,370,211,374,206,378,201,382,196,386,191,389,186,392,181,395,176,398,171,400,166,403,161,405,156,407,151,410,146,412,141,414,136,416,131,419,126,421,121,423,116,424,111,426,106,427,101,428,96,429,91,431,86,432,81,433,76,435,71,436,66,438,62,439,61,439],[205,232,201,231,197,230,196,230],[17,305,21,303,26,302,31,300,36,298,41,295,46,293,51,290,56,288,61,285,66,283,71,282,76,280,81,278,86,276,91,275,96,273,101,271,106,270,111,268,116,266,121,263,126,261,131,259,136,256,141,254,146,251,151,248,156,246,161,244,166,242,171,241,176,240,181,238,186,236,191,233,193,232],[16,260,20,259,25,258,30,257,35,256,40,255,45,254,50,252,55,251,60,250,65,248,70,247,75,245,80,244,85,242,90,240,95,238,100,236,105,233,110,230,115,228,120,227,125,226,130,225,135,224,140,223,145,223,150,222,155,221,160,220,165,219,170,218,175,217,180,216,185,216,190,217,195,218,200,219,205,222,210,226,214,231,219,234,222,239,224,244,226,249,227,254,228,259,229,264,229,269,229,274,228,279,227,284,226,289,224,294,222,299,220,304,218,309,215,314,212,319,209,324,206,329,202,334,198,339,193,344,188,349,183,353,178,356,173,360,168,364,163,367,158,370,153,373,148,376,146,377],[253,249,256,252,259,257,261,262,263,267,265,272,266,277,267,282,268,287,269,292,270,297,270,302,271,307,272,312,272,317,272,322,272,327,272,332,272,337,271,342,270,347,268,352,266,357,264,362,261,367,259,372,257,377,253,382,249,387,244,391,239,395,234,399,229,403,224,408,220,413,215,417,210,420,205,423,200,425,195,428,190,431,185,433,180,435,175,437,170,438,165,441,162,444,162,445],[283,411,287,410,292,409,297,406,302,404,307,402,312,401,317,399,322,399,327,398,332,397,337,397,342,398,347,398,352,399,357,400,361,401],[145,35,141,35,136,35,131,34,126,34,121,34,116,34,112,35],[63,81,67,81,72,81,77,82,82,82,87,82,92,82,97,81,102,81,107,81,112,81,117,81,122,80,127,80,132,79,137,79,142,78,147,78,152,77,157,77,162,78,167,79,172,79,177,81,182,82,187,83,192,84,197,84,202,85,207,85,212,86,217,87,222,87,227,88,232,89,237,90,242,91,247,92,252,93,257,94,262,95,267,96,272,98,277,99,282,101,287,102,292,104,297,106,302,108,307,110,312,112,317,114,322,117,327,119,332,122,337,125,342,127,347,130,352,132,357,134,362,136,366,138],[286,214,287,218,290,223,295,228,299,233,304,238,308,243,313,248,318,253,319,254],[49,104,53,104,58,104,63,104,68,104,73,104,78,104,83,104,88,104,93,104,98,104,103,103,108,103,113,103,118,102,123,102,128,101,133,101,138,100,143,100,148,100,153,100,158,100,163,101,168,102,173,104,178,104,183,105,188,106,193,106,198,107,203,107,208,108,213,108,218,109,223,110,228,110,233,111,238,113,243,114,248,115,253,116,258,117,263,119,268,120,273,121,278,123,283,124,288,126,293,128,298,131,303,133,308,135,313,137,318,140,323,142,328,144,333,147,338,149,343,151,348,153,353,155,358,157,363,158,368,160,373,162,374,162],[309,162,313,162,318,164,323,166,328,169,333,171,338,174,343,175,348,176,353,178,358,180,363,182,368,184,373,186,378,188,379,188],[83,420,87,421,92,420,97,419,102,417,107,415,112,413,117,412,122,409,127,407,132,405,137,403,142,401,147,399,152,397,157,394,162,392,167,390,172,387,177,384,182,381,187,378,192,374,197,371,202,367,207,362,212,358,216,353,220,348,224,343,227,338,230,333,233,328,236,323,238,318,240,313,242,308,244,303,245,298,246,293,246,288,245,287],[301,381,304,379,305,378],[309,325,313,327,316,332,321,337,325,342,330,347,335,352,340,356,345,359,350,362,355,364,360,365,364,365,365,365],[32,173,36,172,41,171,46,170,51,170,56,168,61,167,65,167,66,166],[42,406,46,405,51,403,56,401,61,399,66,398,71,395,76,393,81,391,86,389,91,386,96,384,101,382,106,379,111,376,116,374,121,371,126,367,131,364,136,360,141,357,146,353,151,349,156,346,161,342,166,338,171,334,176,330,181,325,185,320,187,315,188,314],[204,237,200,239,195,242,190,246,185,250,180,254,175,259,170,263,165,266,160,269,155,272,150,275,145,277,140,280,135,282,130,285,125,288,120,291,115,295,111,298,106,302,101,305,96,308,91,310,86,312,81,314,76,317,71,319,66,321,61,323,56,325,51,328,46,330,41,332,36,334,31,335,26,337,22,339,21,339],[362,125,358,123,353,121,348,119,343,116,338,113,333,109,328,106,323,104,318,102,313,100,308,98,303,96,298,94,293,92,288,91,283,89,278,88,273,87,268,85,263,84,258,83,253,82,248,81,243,80,238,79,233,78,228,77,223,76,218,76,213,75,208,74,203,74,198,73,193,73,188,72,183,71,178,69,175,68],[159,283,155,284,150,286,145,289,140,293,135,296,130,299,125,302,120,306,115,309,110,312,105,315,100,318,95,320,90,323,85,325,80,327,75,330,70,332,65,334,60,336,55,338,50,340,45,342,40,344,35,346,30,348,25,349,24,350],[29,175,26,178,22,180],[33,383,37,382,42,380,47,378,52,377,57,375,62,373,67,371,72,369,77,367,82,365,87,362,92,360,97,357,102,355,107,352,112,349,117,347,122,343,127,340,132,337,137,333,142,330,147,326,152,322,157,319,162,315,167,311,172,307,177,304,182,299,187,295,191,290,195,285,200,280,203,275,206,270,208,265,210,260,212,255,213,250,214,245,213,240,210,236,208,234],[16,282,20,281,25,280,30,278,35,277,40,277,43,278],[355,409,351,409,346,409,341,409,336,409,331,409,326,410,321,410,316,412,311,413,306,415,301,417,296,420,291,422,286,424,281,426,276,429,271,431,266,434,261,436,256,439,251,441,246,444,241,446,236,449,231,452,226,455,221,458,216,461,211,464,206,467,201,470,196,472,191,474,186,476,181,478,176,480,171,482,166,484,161,486,156,488,151,489,146,491,141,492,136,493,131,494,126,495,124,496],[68,449,72,448,77,447,82,445,87,443,92,442,97,440,102,439,107,437,112,437,115,437],[288,257,292,259,296,263,300,268,303,273,306,278,309,283,313,288,316,293,319,298,322,303,326,308,330,313,334,318,338,323,343,328,348,333,353,337,358,342,363,346,368,349,373,352,376,354],[146,236,150,235,155,233,160,232,165,231,170,229,175,228,180,227,185,226,190,227,193,229],[353,418,349,419,344,419,339,419,334,420,329,420,324,421,319,422,314,423,309,425,305,429,304,431],[383,223,379,221,374,217,369,214,364,210,359,206,354,203,349,200,344,196,339,193,334,188,329,184,324,180,319,177,314,173,310,169,307,165,307,164],[85,468,89,466,94,465,99,463,104,460,109,458,114,456,119,453,124,450,129,447,134,445,139,442,144,440,149,437,154,434,159,432,164,429,169,427,174,424,179,422,184,420,189,417,194,415,199,412,204,409,209,405,214,402,219,398,224,394,229,389,234,385,239,380,243,375,247,370,250,365,253,360,255,355,257,350,259,345,260,340,261,335,261,330,261,325,262,320,262,315,261,310,259,306,258,305],[381,321,377,320,372,317,367,315,362,312,357,309,352,306,347,302,342,298,337,296,336,296],[362,329,364,333,368,337,373,340,377,342,378,343],[191,511,195,509,200,507,205,504,210,502,215,499,220,497,225,494,230,491,235,489,240,486,245,484,250,481,255,479,260,477,265,475,270,473,275,470,280,467,285,465,290,462,295,461,300,459,305,458,310,457,315,456,320,455,325,454,329,454],[92,49,96,48,101,48,106,48,111,47,116,46,121,46,126,46,131,45,136,45,141,44,146,43,151,42,156,41,161,41,166,41,171,41,176,41,181,41,186,41,191,40,196,39,201,39,206,39,211,40,216,41,221,42,226,42,231,43,236,44,241,45,246,46,251,47,256,48,261,49,266,50,271,52,276,53,281,54,286,55,291,56,296,58,301,59,306,60,311,62,316,63,321,65,325,66,326,66],[169,117,173,117,178,117,183,117,188,117,193,118,198,118,203,119,208,119,213,120,218,120,223,121,228,122,233,123,238,124,243,126,248,127,253,128,258,129,263,130,268,131,273,133,278,134,283,136,288,139,293,141,298,143,303,146,308,148,313,150,318,152,323,154,328,156,333,159,338,161,343,163,348,165,353,166,358,168,363,170,368,172,373,174,377,175],[108,141,104,142,99,142,94,142,89,143,84,143,79,144,74,145,69,146,64,147,59,147,54,148,49,148,44,148,39,149,34,149,30,149],[322,255,326,257,331,261,336,265,341,270,346,274,351,278,356,282,361,285,366,289,371,292,376,295,381,298,383,299],[199,257,198,261,196,266,192,271,189,276,184,281,179,286,174,291,169,296,164,300,159,304,154,308,149,312,144,315,139,319,134,322,129,326,124,329,119,332,114,335,109,338,104,341,99,343,94,346,89,348,84,351,79,353,74,355,69,357,64,359,59,361,54,363,49,365,44,367,39,369,34,370,30,372,29,372],[320,257,321,261,323,266,327,271,332,276,337,281,342,285,347,289,352,292,357,296,362,299,367,302,372,305,377,308,381,310,382,310],[171,250,167,252,162,255,157,258,152,261,147,263,142,266,137,269,132,271,127,274,122,276,117,278,112,280,107,282,102,283,97,284,92,286,87,288,82,289,77,291,72,293,67,295,62,298,57,300,52,302,47,305,42,307,37,309,32,311,27,313,22,315,18,316],[373,366,370,365,369,365]],"kasar":[[375,346,369,342,360,337,351,330,342,322,334,313,327,304,321,295,315,286,309,277,302,268,296,259,291,250,285,241,279,232,272,223,263,215,254,209,245,204,236,199,227,195,218,191,209,187,200,185,191,182,182,180,173,178,164,177,155,177,146,177,137,177,128,177,119,178,110,179,101,180,92,180,83,179,74,177,68,174],[279,395,281,389,284,380,289,371,292,362,294,353,294,344,294,341],[348,388,342,387,333,387,324,388,315,390,306,394,297,396,288,398,283,399],[80,162,80,162],[48,107,54,106,63,104,72,102,81,100,90,99,99,98,108,97,117,96,126,95,135,94,144,94,153,94,162,94,171,94,180,95,189,95,198,97,207,98,216,99,225,101,234,103,243,105,252,108,261,111,270,114,279,117,288,120,297,124,306,127,315,131,324,134,333,137,342,140,351,143,360,146,368,149,369,150],[18,245,24,244,33,241,42,239,51,236,60,234,69,231,78,227,87,222,93,215,96,213],[67,169,72,164,74,162],[62,172,56,173,47,175,38,176,29,177,25,178],[380,317,374,313,365,307,356,300,348,294,346,292],[249,233,252,239,257,248,261,257,265,266,269,275,272,284,275,293,275,302,275,311,274,320,273,329,270,338,267,347,264,356,259,365,254,374,248,383,240,392,232,401,223,409,214,416,205,423,196,428,187,433,178,438,171,439,169,439],[20,213,26,212,35,210,44,208,53,206,62,204,71,203,80,203,89,205,94,208],[381,219,375,216,366,210,357,205,348,200,339,194,330,188,321,180,315,173,313,171],[377,185,371,181,362,177,353,173,344,168,335,165,326,163,318,165,316,165],[213,258,213,264,211,273,208,282,203,291,198,300,192,309,186,318,178,327,169,335,160,343,151,350,142,356,133,362,124,367,115,372,106,376,97,380,88,384,79,388,70,392,61,395,52,398,44,401,42,402],[81,158,87,156,96,154,105,153,114,152,123,151,132,150,141,150,150,150,159,150,168,150,177,151,186,152,195,154,204,155,213,158,222,160,231,164,240,167,249,171,258,175,267,180,276,186,285,192,294,199,303,205,312,211,321,215,330,220,339,226,348,232,357,238,366,244,375,249,382,253,382,253],[296,303,299,309,304,318,309,327,317,336,324,345,333,353,342,359,351,365,360,372,367,376,367,377],[278,494,272,496,263,498,254,501,245,503,236,506,228,509,227,509],[20,311,26,308,35,305,44,302,53,299,62,295,71,291,80,287,89,283,98,279,107,275,116,270,125,266,134,262,143,259,152,256,161,253,170,249,179,245,188,241,197,238,200,237],[100,480,106,478,115,476,124,474,133,472,142,470,151,467,160,465,169,464,178,462,187,461,196,458,205,455,214,451,223,447,232,442,240,438,243,436],[156,279,150,282,141,288,132,293,123,298,114,303,105,308,96,313,87,318,78,322,69,326,60,331,51,335,42,340,33,345,26,348,26,348],[56,427,62,425,71,423,80,420,89,417,98,414,107,410,116,406,125,402,134,398,143,393,152,387,161,381,170,374,179,367,188,359,197,350,204,341,211,332,216,323,221,314,225,305,229,296,232,287,233,278,234,269,233,260,230,251,227,242,221,233,214,225,205,220,196,217,190,216],[250,296,251,302,250,311,247,320,244,329,240,338,236,347,230,356,223,365,216,374,207,383,198,391,189,398,180,405,171,411,162,418,153,424,144,430,135,435,126,439,117,442,108,445,99,447,90,450,81,452,74,454,74,454],[354,411,348,412,339,414,330,416,321,418,312,421,303,424,294,428,285,431,276,435,267,438,258,439,250,437,249,437],[326,68,320,66,311,63,302,60,293,57,284,55,275,52,266,50,257,47,248,45,239,43,230,42,221,40,212,39,203,38,194,37,185,36,176,35,167,35,158,35,149,35,140,35,131,35,122,36,114,36,112,36],[382,286,376,282,367,277,358,272,349,267,340,261,331,254,322,246,314,237,308,231],[18,277,24,275,33,273,42,270,51,267,60,264,69,260,78,257,87,253,96,249,105,244,114,240,123,237,132,233,141,231,150,228,159,225,168,223,177,220,184,218,184,217],[185,213,179,208,171,203,162,202,153,202,144,203,135,204,126,205,117,207,108,208,101,209,100,210],[247,432,251,426,257,418,266,410,274,403,275,401],[33,376,39,373,48,369,57,366,66,361,75,357,84,353,93,349,102,344,111,339,120,334,129,328,138,322,147,316,156,309,164,300,171,291,178,282,184,273,192,264,198,255,203,246,205,242],[75,68,81,68,90,68,99,67,108,66,117,66,126,65,135,65,144,65,153,65,162,65,171,65,180,65,189,66,198,67,207,68,216,69,225,71,234,73,243,75,252,77,261,79,270,82,279,85,288,88,297,91,306,94,315,97,324,100,333,104,342,107,351,110,354,112],[141,502,147,500,156,498,165,496,174,494,183,491,192,489,201,486,210,483,219,480,228,477,237,474,246,472,255,469,264,467,273,464,282,462,291,460,300,457,309,455,318,452,327,447,335,443,337,442],[308,166,302,163,293,158,284,153,275,149,266,145,257,141,248,138,239,135,230,132,221,130,212,128,203,126,194,125,185,124,176,123,167,122,158,122,149,122,140,122,131,123,122,124,113,125,104,126,95,127,86,129,77,131,68,133,59,136,50,138,41,140,34,142,34,142]]},"lingkaran":{"halus":[[191,233,191,237,192,242,192,247,193,252,195,256,195,257],[368,380,364,378,359,375,354,372,349,368,344,363,340,358,337,353,335,349],[360,401,356,400,351,399,346,398,341,397,336,396,331,396,326,396,321,396,316,397,311,397,306,398,301,399,296,401,291,403,286,404,281,406,276,407,271,409,270,409],[201,211,205,213,210,217,214,221,218,226,220,231,222,236,224,241,225,246,226,251,226,256,226,261,225,266,223,271,220,276,215,279,210,281,205,280,200,277,195,272,191,267,189,262,186,257,182,253,182,253],[46,261,42,263,38,267,34,272,31,277,27,282,23,287,18,292,16,294],[167,78,163,77,158,77,153,78,148,79,143,80,138,81,133,82,128,84,123,86,118,88,113,90,108,92,103,94,98,96,93,98,88,101,83,103,78,105,73,107,68,109,63,111,58,113,53,115,48,117,43,119,40,121],[283,202,279,199,274,194,269,190,264,186,259,183,254,180,249,177,244,175,239,172,234,170,229,168,224,167,219,166,215,165],[88,142,85,146,80,150,75,154,70,157,65,161,60,164,55,168,50,172,46,177,41,181,36,185,31,189,26,193,21,196,19,197],[287,490,283,490,278,490,273,490,268,489,263,489,258,489,253,489,248,489,243,488,238,487,233,485,228,484,223,484,218,484,213,484,208,483,203,483,198,483,193,483,188,483,183,483,178,482,173,482,168,482,163,481,158,481,154,481,153,481],[363,287,364,291,366,296,369,301,373,306,377,311,381,315,382,316],[301,428,305,429,310,429,315,429,320,430,325,430,330,430,335,430,340,431,344,431,345,432],[16,259,19,255,24,250,28,245,33,240,37,235,42,230,46,225,50,220,55,215,60,210,64,205,69,200,74,195,79,191,84,186,89,182,94,178,99,175,104,172,109,169,114,166,119,163,124,160,129,157,134,155,139,153,144,150,149,148,154,147,159,145,164,143,169,141,174,140,179,138,184,138,189,137,194,137,199,137,204,137,209,138,214,138,219,139,224,140,229,141,234,142,239,143,244,144,249,144,254,145,259,146,264,148,269,150,274,153,279,155,284,158,289,161,294,164,299,168,304,172,309,177,314,181,319,186,324,191,329,195,334,200,339,205,344,210,348,215,353,220,357,225,362,230,367,235,372,240,377,245,382,250,384,252],[59,438,63,438,68,437,73,437,78,437,83,438,88,438,93,439,98,439,103,440,108,440,113,440,118,439,123,439,128,440,133,441,138,441,143,442,148,443,153,444,158,444,163,445,168,445,173,446,178,446,183,447,188,447,193,447,198,447,203,447,208,447,213,447,218,447,223,447,228,446,233,446,238,445,243,445,248,444,253,444,258,443,263,443,268,442,273,442,278,441,283,441,288,440,293,440,298,440,303,440,308,440,313,440,318,441,323,441,328,441,333,441,337,442,338,442],[376,169,372,167,367,164,362,161,357,158,352,155,347,152,342,150,337,147,332,144,327,142,322,139,317,137,312,135,307,132,302,130,297,127,292,125,287,123,282,121,277,118,272,117,267,115,262,113,257,112,252,110,247,109,242,108,237,107,232,107,227,106,222,106,217,105,212,105,207,105,202,104,197,104,192,104,187,104,182,105,177,106,172,107,167,108,162,109,157,110,152,112,147,114,142,115,137,117,132,119,127,121,122,123,117,125,112,127,107,130,102,133,97,136,92,138,90,139],[25,357,27,353,31,348,34,343,38,338,42,334,45,332],[20,325,22,321,26,316,28,311,31,306,32,301,34,296,36,291,39,286,41,281,44,276,46,271,48,266,48,263],[34,385,38,383,43,380,48,376,52,371,56,366,59,361,60,357],[332,74,328,73,323,72,318,71,313,70,308,68,303,67,298,65,293,64,288,62,283,61,278,59,273,58,268,57,263,56,258,55,253,54,248,54,243,53,238,53,233,53,228,52,223,52,218,52,213,52,208,52,203,53,198,53,193,53,188,53,183,53,178,54,173,54,168,55,163,55,158,56,153,56,148,57,143,58,138,59,133,60,128,61,123,63,118,64,113,66,108,68,103,70,98,72,93,74,88,76,83,78,78,80,73,82,68,84,63,86,58,88,57,88],[18,210,22,208,26,207],[240,499,236,497,231,496,226,496,221,495,216,495,211,495,206,495,201,495,196,495,191,494,186,494,181,494,176,494,171,494,166,494,161,494,156,494,151,494,146,495,141,495,136,496,131,496,126,496,124,496],[117,395,115,391,111,387,106,383,101,379,96,374,93,369,90,364,87,359,85,354,84,349,83,344,82,339,82,334,80,329,79,326],[306,347,307,343,309,338,310,333,311,328,312,323,312,318,312,313,312,308,312,303,312,298,311,293,311,288,310,283,309,278,308,273,307,268,306,263,304,258,303,253,302,248,300,243,298,238,296,233,294,228,291,223,288,218,285,213,283,208,284,205],[150,482,146,484,141,485,136,485,131,485,126,485,121,485,116,485,111,485,106,485,105,485],[243,216,247,219,252,223,255,228,258,233,260,238,263,243,264,248,265,253,267,258,268,263,269,268,269,273,269,278,269,283,268,288,266,293,265,298,262,303,259,308,256,312],[255,315,256,319,253,324,248,329,243,333,238,336,233,338,228,340,223,342,218,343,213,344,208,344,203,344,198,344,193,343,188,341,183,339,178,337,173,334,168,331,163,327,158,322,153,317,149,312,146,307,143,302,141,297,139,292,138,287,136,282,136,277,135,272,134,267,134,262,134,258],[295,279,295,275,294,270,293,265,292,260,291,255,290,250,288,245,286,240,284,235,282,230,280,225,277,220,274,215,271,210,267,205,262,200,257,196,252,192,247,189,242,186,237,183,232,181,227,181,224,180],[366,137,362,135,357,132,352,130,347,127,342,125,337,122,332,120,327,117,322,115,317,112,312,110,307,107,302,105,297,102,292,100,287,98,282,96,277,94,272,93,267,91,262,90,257,88,252,87,247,86,242,86,237,85,232,85,227,84,222,84,217,84,212,84,207,84,202,84,197,86,193,88,192,89],[321,330,320,334,320,339,320,344,319,349,318,354,317,359,315,364,313,369,309,374,305,379,300,384,295,387,290,390,285,392,280,394,275,396,270,398,265,401,260,403,255,404,250,406,245,406,240,407,235,408,230,408,225,408,220,409,215,409,210,409,205,409,200,409,195,409,192,408],[52,427,56,426,61,425,66,425,71,425,76,425,81,426,86,426,91,427,96,428,101,428,106,429,111,430,113,430],[38,396,42,394,47,391,52,389,53,389],[98,205,102,201,107,197,112,193,117,190,122,187,127,183,132,181,137,179,142,176,147,174,152,171,157,168,162,166,167,164,172,162,177,160,182,159,187,158,192,158,197,158,202,158,207,159,211,162,212,163],[96,206,92,209,87,213,82,218,79,223,74,228,71,232,71,233],[97,207,98,211,96,216,93,221,90,226,87,231,84,236,82,241,80,246,78,251,76,256,74,261,72,266,71,271,69,276,67,281,64,286,61,291,59,296,57,301,56,306,54,311,52,316,50,321,48,326,47,329],[70,71,74,70,79,68,84,66,89,64,94,63,99,60,102,57,102,56],[360,121,356,119,351,116,346,114,341,112,336,109,331,107,326,104,321,102,316,99,311,96,306,94,301,92,296,89,291,87,286,85,281,84,276,82,271,80,266,79,261,78,256,77,251,76,246,75,241,75,236,74,231,74,226,74,221,74,216,74,211,74,206,74,201,75,196,75,191,76,186,77,181,77,176,78,171,78,170,78],[245,151,249,153,254,155,259,158,264,160,269,162,274,165,279,168,284,171,289,175,294,179,299,183,304,188,309,193,314,198,319,203,324,208,328,213,330,215],[301,425,301,423],[324,297,324,301,324,306,324,311,325,316,327,321,328,326,330,331,331,336,332,341,333,345,333,346],[372,368,368,366,363,362,358,358,353,354,349,349,346,344,344,339,342,334,341,329,340,324,339,319,337,314,335,309,333,304,330,299,327,296,326,296],[316,385,312,387,309,388],[33,138,37,136,42,133,47,131,52,128,57,126,62,123,67,121,72,119,77,117,82,115,87,113,92,111,97,109,102,107,107,104,112,102,117,100,122,98,127,96,132,94,137,93,142,91,147,90,152,89,157,87,162,86,166,84,168,80],[375,356,371,353,366,349,361,344,357,339,353,334,351,329,350,327],[383,219,379,215,374,211,369,207,364,203,359,200,354,198,349,195,344,192,339,188,334,184,329,180,324,176,319,171,315,166,315,165],[298,427,294,427,289,428,284,428,279,429,274,429,269,430,264,430,259,431,254,431,249,432,244,432,239,433,234,433,229,434,224,434,219,434,214,435,209,435,204,435,199,435,194,435,189,435,184,435,179,435,174,434,169,434,164,433,159,433,154,432,149,431,144,430,139,429,134,428,129,427,124,426,119,423,114,421,109,419,104,418,99,417,94,416,89,415,84,414,79,413,74,413,69,412,64,413,59,413,54,414,49,415,46,416],[91,474,95,474,100,474,105,474,110,474,115,474,120,474,125,475,130,475,135,475,140,476,145,477,149,479,150,479],[107,340,106,344,107,349,111,354,115,359,120,364,125,368,130,372,135,375,140,377,145,380,150,381,155,383,160,385,165,386,170,388,175,389,180,391,185,392,190,393,195,394,200,395,205,395,210,396,215,396,220,396,225,395,230,395,235,395,240,394,245,393,250,392,255,391,260,389,265,388,270,386,275,383,280,381,285,379,290,376,295,373,300,368,304,363,307,358,307,353,307,350],[110,309,111,313,113,318,115,323,117,328,120,333,125,338,130,343,135,348,140,352,145,356,150,360,153,365,154,367],[320,385,324,385,329,385,334,385,339,385,343,384],[123,212,120,216,117,221,114,226,111,231,109,236,107,241,105,246,103,251,101,256,99,261,97,266,95,271,94,276,93,281,92,286,91,291,91,296,90,301,90,306,90,311,90,316,91,321,92,326,92,331,93,336,94,341,95,346,97,351,99,356,101,361,105,366,110,371,115,376,120,379,125,383,130,386,135,389,140,391,145,393,150,395,155,396,160,398,165,399,170,400,175,401,180,403,185,404,189,406,190,407],[55,386,58,382,61,378,65,373,67,368,69,363,70,358,70,353,70,348,71,343,72,338,72,333,74,328,75,326],[110,267,107,270,105,275,104,280,104,285,103,290,103,295,103,300,102,305,102,310,102,315,102,320,103,325,105,330,106,335,107,337],[325,82,329,83,334,85,339,87,343,89],[313,242,313,246,314,251,316,256,318,261,319,266,320,271,320,276,321,281,323,286,323,291,324,293],[333,217,337,220,342,224,347,229,352,234,356,239,360,244,365,249,369,254,374,259,379,264,383,268,384,269],[303,479,299,479,294,478,289,478,284,478,279,478,274,477,269,477,264,477,259,478,254,478,249,478,244,478,240,478],[331,219,332,223,334,228,338,233,342,238,346,243,350,248,354,253,358,258,362,263,366,268,371,273,376,278,381,283,384,286],[264,501,260,501,255,501,250,501,245,501,243,501],[78,365,79,369,82,374,85,379,89,384,92,388],[79,290,80,294,80,299,79,304,79,309,78,314,77,319,77,323],[329,364,329,360,329,355,331,350,331,349],[320,464,316,465,311,465,306,466,301,466,296,466,291,465,286,465,281,465,276,465,271,466,266,466,261,466,256,467,251,467,246,468,241,468,236,470,231,471,226,472,221,472,216,472,211,472,206,472,201,471,196,471,191,471,186,471,181,471,176,470,171,470,166,469,161,468,156,468,151,467,146,466,141,465,136,464,131,464,126,463,121,463,116,463,111,463,106,462,101,462,96,462,91,462,86,462,81,462,78,462],[344,382,342,378,337,374,333,369,331,367],[175,213,171,215,167,219,163,224,161,229,159,234,158,239,157,244,156,249,155,254,155,259,156,264,157,269,158,274,159,279,161,284,163,289,166,294,169,299,174,304,179,309,184,313,189,315,194,317,199,318,204,319,209,319,214,319,219,318,224,317,229,315,234,312,239,309,244,305,249,300,252,295,255,290,256,285,258,280,259,275,259,270,259,268],[306,421,310,420,315,419,320,419,325,419,330,419,335,419,340,420,345,420,350,421,351,421],[137,188,133,192,128,196,123,200,118,204,113,209,109,214,105,219,103,224,100,229,98,234,95,239,93,244,91,249,89,254,87,259,85,264,84,269,82,274,81,279,80,284,79,286],[102,54,98,53,93,53,88,54,85,55],[104,55,108,54,113,53,118,52,123,51,128,50,133,48,138,47,143,47,148,46,153,45,158,44,163,44,168,43,173,43,178,43,183,42,188,42,193,42,198,42,203,42,208,42,213,42,218,42,223,41,228,42,233,42,238,42,243,42,248,43,253,43,258,44,263,44,268,45,273,46,278,47,283,49,288,50,293,51,298,53,303,54,308,56,313,57,318,59,320,60],[38,171,34,174,29,177,24,181,22,182],[41,405,45,404,50,403,55,402,60,401,65,400,70,400,75,400,80,401,85,402,90,403,95,404,100,405,105,407,110,408,115,409,120,411,125,413,130,414,135,416,140,417,145,418,150,419,155,420,160,421,165,422,170,423,175,423,180,423,185,423,190,423,195,423,200,422,205,422,210,422,215,422,220,422,225,421,230,421,235,421,240,420,245,420,250,419,255,418,260,418,265,418,270,418,275,418,280,417,285,416,290,415,295,414,300,412,305,411,310,409,315,408,320,408,325,407,330,407,335,408,340,408,345,409,350,410,355,411,356,411],[129,26,133,25,138,24,143,24,148,23,153,22,158,22,163,21,168,21,173,21,178,20,183,20,188,20,193,20,198,20,203,20,208,19,213,19,218,19,223,19,228,19,233,19,238,19,243,19,248,19,253,20,256,20],[177,215,176,219,174,224,172,229,171,234,169,239,168,244,168,249,167,254,167,259,167,264,168,269,169,274,171,279,174,284,177,289,181,294,186,298,191,302,196,304,201,305,206,306,211,306,216,306,221,304,226,302,231,299,236,295,240,290,244,285,246,280,248,275,249,270,251,265,252,260,252,255,251,250,250,245,249,240,246,235,244,230,242,225,241,220,241,218],[112,265,113,261,114,256,116,251,117,246,119,241,121,236,124,231,126,226,128,221,130,216,132,211,135,206,139,201,143,196,146,191,151,186,156,182,161,179,166,177,171,174,176,172,181,171,186,170,191,169,196,168,201,168,206,167,210,166,211,166],[347,384,351,386,356,388,361,390,364,391],[315,241,319,243,323,247,327,252,330,257,333,262,337,267,341,272,344,277,346,282,349,287,352,292,354,297,357,302,360,307,364,312,367,317,372,322,377,327,380,330],[109,340,113,342,118,347,123,352,128,356,133,360,138,364,143,366,148,368,152,369],[101,42,105,42,110,41,115,40,120,39,125,38,130,37,135,36,140,36,145,35,150,34,155,33,160,33,165,32,170,32,175,32,180,32,185,31,190,31,195,31,200,31,205,31,210,31,215,31,220,30,225,30,230,30,235,30,240,31,245,31,250,31,255,32,260,32,265,33,270,34,275,35,280,36,285,37,290,38,295,40,298,41],[231,361,235,360,240,358,245,356,250,354,255,351,260,347,265,343,270,338,273,333,276,328,279,323,282,318,284,313,287,308,288,303,289,298,290,293,291,288,293,283,293,282],[286,204,290,207,295,211,299,216,302,221,306,226,309,231,311,236,312,239],[56,388,60,389,65,389,70,388,75,388,80,389,85,390,89,390,90,390],[116,397,112,397,107,396,102,394,97,392,94,391],[371,153,367,151,362,148,357,145,352,142,347,140,342,137,337,135,332,132,327,130,322,127,317,125,312,122,307,120,302,117,297,115,292,113,287,110,282,108,277,106,272,105,267,103,262,101,257,100,252,99,247,98,242,97,237,96,232,96,227,95,222,95,217,95,212,94,207,94,202,94,197,93,193,92,192,92],[312,162,308,159,303,156,298,153,293,150,288,147,283,145,278,143,273,140,268,138,263,137,258,135,253,134,248,133,243,132,238,131,233,130,228,129,223,128,218,127,213,127,208,127,203,126,198,126,193,127,188,127,183,127,178,128,173,130,168,131,163,132,158,134,153,136,148,137,143,139,138,141,133,143,128,145,123,148,118,150,113,153,108,156,103,160,98,163,93,166,88,170,83,174,78,178,73,182,68,186,63,191,58,196,53,201,48,206,43,211,38,216,35,221,30,226,26,231,21,236,17,241,16,242],[222,182,224,186,229,190,234,193,239,197,244,200,249,204,254,209,259,214,262,219,266,224,269,229,271,234,274,239,276,244,277,249,278,254,280,259,280,264,281,269,281,274,281,279,281,284,280,289,278,294,277,299,275,304,273,309,271,314,268,319,265,324,262,329,258,334,253,339,248,342,243,345,238,348,233,350,228,353,223,355,218,356,213,357,208,357,203,356,198,356,193,355,188,354,183,352,178,351,173,348,168,345,163,342,158,338,153,334,148,329,143,324,139,319,136,314,133,309,131,304,129,299,128,294,126,289,125,284,125,279,124,274,124,269,124,264,125,259,127,254,129,249,131,244,133,239,135,234,137,229,139,224,141,219,144,214,147,209,151,204,156,199,161,194,166,190,171,187,176,185,181,183,186,181,191,180,196,179,201,179,206,178,211,179,216,179,220,180],[178,211,182,208,187,206,192,204,197,203,202,203,207,203,212,205,217,209,222,213,226,218,230,223,232,228,234,233,235,238,237,243,238,248,238,253,238,258,238,263,237,268,236,273,233,278,230,283,225,287,220,290,215,292,210,293,205,292,200,291,195,289,190,285,186,280,182,275,180,270,179,265,178,260,179,255,179,253],[120,397,124,398,129,400,134,402,139,404,144,406,149,407,154,408,159,410,164,411,169,411,174,412,179,412,184,412,188,410,190,409],[362,283,359,279,356,274,352,269,348,264,345,259,341,254,337,249,334,244,329,239,326,234,322,229,319,224,316,219,312,214,308,209,304,204,299,199,294,195,289,190,284,186,279,182,274,179,269,175,264,172,259,170,254,167,249,165,244,162,239,159,234,157,229,155,224,153,219,151,214,150,209,149,204,148,199,148,194,148,189,148,184,148,179,149,174,150,169,152,164,153,159,156,154,158,149,160,144,162,139,165,134,167,129,170,124,173,119,175,114,178,109,181,104,185,99,188,94,192,89,197,84,201,79,206,74,211,70,216,65,221,60,226,56,231,52,236,47,241,43,246,39,251,34,256,29,261,25,266,21,271,17,276,16,277],[316,163,320,162,325,164,330,167,335,171,340,174,345,177,350,181,355,184,360,187,365,190,370,194,375,197,380,201,381,202],[384,236,380,232,375,227,370,223,365,218,360,213,355,209,353,206],[297,282,299,286,300,291,300,296,300,301,300,306,300,311,300,316,300,321,300,326,299,331,297,336,294,341,291,346,288,351,284,356,279,361,275,366,270,370,265,373,260,376,255,378,250,379,245,381,240,382,235,382,230,382,225,383,220,383,215,383,210,383,205,382,200,382,195,381,190,380,185,379,180,378,175,376,170,375,165,373,160,371,156,369],[240,503,236,505,231,506,226,506,221,506,216,506,211,506,206,506,201,506,196,506,191,506,186,506,181,506,176,505,171,505,166,505,161,505,156,506,152,506,151,506],[304,350,300,352,296,357,292,362,287,366,284,368],[365,285,369,287,374,291,379,296,383,300,383,301],[240,214,237,210,232,206,227,201,222,198,217,195,212,193,207,191,202,191,197,191,192,192,187,193,182,195,177,197,172,200,167,204,162,209,158,214,154,219,151,224,149,229,147,234,146,239,144,244,143,249,144,254,144,259,145,264,145,269,146,274,147,279,148,284,150,289,152,294,155,299,158,304,162,309,166,314,171,318,176,322,181,325,186,328,191,329,196,331,201,331,206,332,211,332,216,331,221,330,226,329,231,327,236,324,241,321,246,318,251,315,253,315],[17,224,21,220,25,215,27,210,28,209],[22,342,25,338,28,333,32,328,35,323,38,318,40,313,42,308,44,303,46,298,48,293,51,288,53,283,55,278,57,273,59,268,61,263,63,258,66,253,68,248,71,243,72,238,71,235],[189,91,185,91,180,92,175,93,170,95,165,96,160,98,155,99,150,101,145,102,140,104,135,105,130,107,125,109,120,111,115,113,110,116,105,118,100,120,95,123,90,125,85,127,80,129,75,130,70,132,65,135,60,137,55,140,50,142,45,145,40,148,35,150,30,153,28,154],[29,206,33,203,38,198,43,194,48,190,53,185,58,181,63,177,68,173,73,169,78,165,83,161,88,157,93,154,98,150,103,146,108,143,113,140,118,137,123,135,128,133,133,131,138,129,143,127,148,125,153,124,158,122,163,121,168,120,173,118,178,117,183,116,188,116,193,115,198,115,203,115,208,116,213,116,218,116,223,117,228,117,233,118,238,119,243,120,248,121,253,122,258,124,263,125,268,127,273,129,278,131,283,133,288,135,293,138,298,140,303,143,308,145,313,148,318,150,323,152,328,155,333,157,338,160,343,163,348,166,353,169,358,172,363,175,368,178,373,182,378,185,379,185],[77,288,74,291,71,296,69,301,68,306,66,311,65,316,64,321,62,326,61,331,60,336,58,341,56,346,53,351,50,356,47,361,43,366,38,371,33,373,30,373],[327,269,329,273,332,278,334,283,337,288,339,293,342,298,345,303,347,308,350,313,354,318,358,323,362,328,367,333,372,338,376,342,377,343],[87,140,83,139,78,140,73,143,68,145,63,148,58,151,53,154,48,157,43,160,38,162,33,163,28,166,25,167],[49,260,51,256,54,251,58,246,61,241,66,237,69,235],[68,450,72,450,77,450,82,450,87,450,92,450,97,451,102,451,107,451,112,451,117,451,122,452,127,452,132,452,137,453,142,454,147,454,152,455,157,456,162,457,167,457,172,458,177,458,182,459,187,459,192,459,197,459,202,459,207,459,212,459,217,459,222,459,227,459,232,458,237,458,242,457,247,456,252,456,257,455,262,455,267,454,272,454,277,453,282,453,287,453,292,453,297,453,302,453,307,452,312,452,317,452,322,452,327,452,330,452],[327,367,325,371,322,376,319,380,318,383],[352,104,348,103,343,100,338,98,333,96,328,93,323,90,318,87,313,83,308,81,303,79,298,78,293,76,288,74,283,72,278,71,273,69,268,68,263,67,258,66,253,65,248,65,243,64,238,64,233,63,228,63,223,63,218,63,213,63,208,63,203,63,198,64,193,64,188,64,183,65,178,65,173,65,168,66,163,66,158,67,153,67,148,68,143,69,138,70,133,71,128,73,123,74,118,76,113,78,108,80,103,82,98,84,93,86,88,88,83,90,78,93,73,95,68,97,63,98,58,100,53,102,49,104,48,104],[180,250,180,246,181,241,181,236,183,231,184,226,187,221,190,217,194,218,196,223,197,228,199,233,200,238,202,243,203,248,204,253,204,258,204,263,205,268,207,273,210,273,213,269,214,264,214,259,214,254,214,249,213,244,211,239,210,234,208,229,205,224,202,221],[28,371,30,367,34,362,37,357,41,352,44,347,46,342,48,337,48,333,47,332],[28,372,29,373],[112,269,113,273,114,278,114,283,115,288,115,293,117,298,118,303,120,308,123,313,125,318,128,323,131,328,136,333,141,338,146,343,151,347,156,351,161,355,166,359,171,361,176,363,181,365,186,366,191,368,196,368,201,369,206,369,211,370,216,370,221,370,226,370,231,370,236,370,241,369,246,368,251,366,256,364,261,361,266,357,271,353,276,348,280,343,283,338,286,333,288,328,291,323,292,319]],"kasar":[[116,224,112,230,107,239,104,248,100,257,98,266,95,275,93,284,92,293,91,302,91,311,92,320,94,329,98,338,102,347,108,356,115,365,123,374,132,381,141,387,150,392,159,396,168,400,177,403,186,405,195,407,204,408,213,408,222,407,231,406,240,405,249,403,258,401,267,399,276,395,284,393,285,392],[65,327,65,333,62,342,58,351,52,360,46,369,39,378,35,386,35,387],[89,389,95,392,104,397,111,403,113,405],[48,107,54,105,63,103,72,101,81,100,90,98,99,96,108,94,117,91,126,88,135,86,144,83,153,81,162,79,171,77,180,75,189,74,198,73,207,72,216,72,225,72,234,72,243,72,252,72,261,73,270,73,279,74,288,76,297,78,306,81,315,83,324,86,333,90,342,93,345,95],[279,302,274,307,267,315,260,324,251,331,242,336,233,339,224,341,215,342,206,342,197,340,188,338,179,333,170,328,161,320,153,311,147,302,143,293,139,284,135,275,133,266,133,257,134,248,135,239,137,230,140,221,145,212,152,204,161,196,170,190,179,185,188,182,197,180,206,181,215,183,224,187,233,193,242,200,250,208,256,215,256,215],[121,417,127,418,136,420,145,422,154,425,157,426],[363,390,357,391,348,390,339,389,330,389,321,389,312,391,303,392,295,392,292,392],[326,327,332,332,338,340,344,349,350,358,358,367,365,375,367,376],[32,147,38,143,47,138,56,133,65,128,73,123,75,122],[93,474,99,474,108,474,117,474,126,474,135,474,144,474,153,473,162,473,171,472,180,472,189,471,198,471,207,470,216,469,225,469,234,468,243,467,252,466,261,466,270,466,279,466,288,466,297,466,306,467,313,468,314,468],[71,390,77,390,82,389],[67,250,70,244,76,235,82,226,90,217,99,209,108,201,117,194,126,187,135,181,144,175,153,170,161,167,164,167],[118,406,119,407],[39,394,45,394,54,393,62,391,64,391],[262,220,268,222,276,228,281,237,285,246,287,255,288,264,289,273,290,282,291,291,292,300,293,309,292,318,290,327,286,336,280,345,273,354,264,361,255,366,246,370,237,372,228,374,219,375,210,375,201,374,192,373,183,371,174,368,165,364,156,358,147,351,138,343,131,334,126,325,121,316,118,307,117,298,116,291,116,290],[276,495,270,495,261,496,252,496,243,497,234,497,225,498,216,499,207,499,198,500,189,501,180,501,171,501,162,501,153,502,144,502,140,502],[70,379,68,384,67,386],[84,384,83,378,80,372],[68,257,69,263,68,272,66,281,63,290,59,299,54,308,48,317,42,326,36,335,29,344,25,349],[77,359,78,364,78,365],[323,285,322,279,319,270,316,261,312,252,309,243,307,236,307,235],[117,413,116,411],[290,387,292,381,298,372,305,363,311,354,315,345,318,336,320,329,321,329],[284,433,278,434,269,434,260,435,251,436,242,437,233,438,224,439,215,439,206,440,197,440,188,440,180,440,177,440],[240,165,246,169,255,174,264,180,273,186,282,193,291,200,300,208,309,216,318,223,327,230,334,239,340,248,345,257,350,266,356,275,363,284,371,293,378,302,382,306],[17,257,21,251,28,242,35,233,43,224,50,215,58,206,67,197,76,189,85,182,94,175,103,168,112,162,121,157,130,152,139,148,148,146,157,144,166,143,175,142,184,142,193,142,202,142,211,142,220,144,229,145,238,146,247,147,256,149,265,152,274,155,283,160,292,165,301,170,310,176,319,183,328,189,337,196,346,203,355,210,364,216,373,222,381,227,382,228],[20,199,26,193,35,184,44,177,53,169,62,162,71,156,80,149,89,142,98,136,107,130,116,125,125,122,134,118,143,116,152,113,161,111,170,110,179,109,188,108,197,107,206,107,215,107,224,109,233,111,242,115,251,118,260,122,269,125,278,128,287,132,296,136,305,140,314,145,323,150,332,155,341,161,350,167,359,173,368,179,376,185,377,186],[62,255,56,258,48,265,42,274,36,283,30,292,24,301,19,308,19,308],[382,264,376,258,368,249,363,244],[335,442,329,442,320,441,311,440,302,439,294,436,291,435],[197,210,203,211,212,214,220,221,226,230,229,239,231,248,230,257,228,266,224,275,216,280,208,278,202,271,199,262,197,253,196,244,195,235,194,226,194,218,194,215],[76,371,74,374],[351,417,345,416,336,416,327,416,318,417,309,418,300,421,293,426,289,429],[323,322,322,316,322,307,322,298,323,293],[190,211,184,214,176,220,169,229,166,238,165,247,164,256,166,265,168,274,173,283,179,292,187,300,196,305,205,308,214,309,223,309,232,305,241,299,249,291,255,282,258,273,259,264,259,255,258,246,257,237,257,228,257,222],[147,30,141,30,132,30,123,31,117,32],[52,422,58,421,67,420,76,419,85,419,94,418,103,418,111,417,114,417],[365,139,359,136,350,131,341,126,332,121,323,117,314,113,305,110,296,107,287,104,278,101,269,99,260,97,257,97],[171,436,172,438],[171,441,165,443,156,445,147,446,138,447,129,447,120,446,111,446,102,446,93,446,84,447,75,447,69,448],[309,51,303,50,294,48,285,46,276,45,267,44,258,42,249,41,240,41,231,41,222,40,213,40,204,40,195,40,186,41,177,42,168,44,159,47,150,51,141,54,132,57,123,59,114,61,105,63,96,65,87,67,78,70,72,71],[328,290,334,293,342,300,349,309,355,318,362,327,370,336,375,342]]}};

// Sembilan lambang KenalAku, urut seperti ISI. Semuanya disusun dari garis alur seperti garis sidik jari, digambar oleh emas.js.
// Bidang 400x520 dengan pusat (200,250). Garis rapat untuk ukuran besar, garis jarang untuk ukuran kecil.
const LAMBANG=(()=>{
const PI=Math.PI,CX=200,CY=250;
function susun(rapat){const sp=rapat?11.5:25,o=[];
 // garis f(t) untuk t 0..1; ada(x,y,t)=false memutus garis (untuk anyaman)
 const garis=(f,n,ada)=>{let g=[];for(let i=0;i<=n;i++){const[x,y]=f(i/n);if(!ada||ada(x,y,i/n))g.push(+(CX+x).toFixed(1),+(CY+y).toFixed(1));else{if(g.length>5)o.push(g);g=[]}}if(g.length>3)o.push(g)};
 const bulat=(x,y,r,ada,mulai=0)=>garis(t=>{const a=mulai+t*2*PI;return[x+r*Math.cos(a),y+r*Math.sin(a)]},Math.max(24,r*.9|0),ada);
 const lurus=(a,b,c,d)=>garis(t=>[a+(c-a)*t,b+(d-b)*t],Math.max(2,Math.hypot(c-a,d-b)/9|0));
 return{o,sp,garis,bulat,lurus,rapat}}
const RANCANG=[
// Eksekutor Disiplin: gelang utuh tanpa putus dengan ketukan yang sama jaraknya
({sp,bulat,lurus,rapat})=>{for(let r=184;r>=112;r-=sp)bulat(0,0,r);const n=rapat?48:20;for(let i=0;i<n;i++){const a=i/n*2*PI,c=Math.cos(a),s=Math.sin(a);lurus(c*74,s*74,c*94,s*94)}},
// Penggerak Lapangan: tiga dorongan yang makin cepat ke depan
({sp,garis,rapat})=>{const V=(x,h)=>garis(t=>{const u=t*2-1,y=u*h;return[x-Math.sqrt(y*y+90)*.82,y]},40);let x=rapat?148:142;for(const[n,h]of rapat?[[6,168],[4,140],[2,112]]:[[3,165],[2,136],[1,108]]){for(let i=0;i<n;i++){V(x,h);x-=sp*1.12}x-=sp*(rapat?2.1:1)}},
// Spesialis Strategis: lingkaran yang makin dalam menuju satu titik
({sp,bulat,rapat})=>{const n=rapat?15:7;for(let i=0;i<n;i++){const r=184-i*(rapat?11.9:25.5);bulat(0,184-r-i*(rapat?5:10),r,null,PI/2)}},
// Arsitek Sistem: anyaman yang saling mengunci
({sp,garis,rapat})=>{const n=rapat?6:3,J=96,w=(n-1)*sp/2,c=Math.SQRT1_2,p=[-1,0,1];for(const arah of[0,1])for(const i of p)for(let k=0;k<n;k++){const v=i*J-w+k*sp;garis(t=>{const u=(J+w)*(2*t-1),x=arah?v:u,y=arah?u:v;return[(x-y)*c,(x+y)*c]},90,(X,Y,t)=>{const u=(J+w)*(2*t-1);for(const j of p)if((i+j+arah+2)%2&&Math.abs(u-j*J)<w+sp*.72)return false;return true})}},
// Konseptor Murni: gagasan yang diputar dan diasah lapis demi lapis sampai bentuknya utuh
({garis,rapat})=>{const n=rapat?17:8;let r=188,a=-PI/2;for(let i=0;i<n;i++){const R=r,A=a;garis(t=>{const s=Math.min(5,t*6|0),u=t*6-s,p=A+s*PI/3,q=p+PI/3;return[R*(Math.cos(p)*(1-u)+Math.cos(q)*u),R*(Math.sin(p)*(1-u)+Math.sin(q)*u)]},Math.max(12,Math.round(R/10)*6));const d=rapat?.105:.2;r*=Math.cos(PI/6)/Math.cos(PI/6-d);a+=d}},
// Inovator Peluang: fajar yang membuka arah baru
({sp,garis,lurus,rapat})=>{const y0=96;for(let r=rapat?20:26;r<=(rapat?82:80);r+=sp)garis(t=>[r*Math.cos(PI*t),y0-r*Math.sin(PI*t)],Math.max(16,r*.6|0));const n=rapat?31:13;for(let i=0;i<n;i++){const a=PI*(i+.5)/n,p=i%2?(rapat?208:200):270,c=Math.cos(a),s=Math.sin(a),q=Math.min(p,Math.abs(c)>.01?188/Math.abs(c):999);lurus(c*102,y0-s*102,c*q,y0-s*q)}for(let i=0;i<(rapat?5:2);i++){const w=188-i*(rapat?26:52);lurus(-w,y0+16+i*sp,w,y0+16+i*sp)}},
// Pemimpin Bervisi: puncak yang diikuti barisan garis, dengan satu titik tujuan di atasnya
({sp,garis,bulat,rapat})=>{const n=rapat?20:9;for(let k=0;k<n;k++){const d=k*sp*1.12,A=118*Math.exp(-d/330);garis(t=>{const x=-190+380*t;return[x,-74+d+A*(1-Math.exp(-Math.pow(Math.abs(x)/74,1.5)))]},80,(x,y)=>Math.hypot(x,y)<187)}for(const r of rapat?[5,15,25]:[14])bulat(0,-134,r)},
// Penghubung Hangat: dua lingkar yang saling bertaut
({sp,bulat,rapat})=>{const X=66,R=118,n=rapat?6:3,r0=R-(n-1)*sp,pita=(x,y,c)=>{const d=Math.hypot(x-c,y);return d>r0-sp*.72&&d<R+sp*.72};for(let i=0;i<n;i++){const r=R-i*sp;bulat(-X,0,r,(x,y)=>!(y>0&&pita(x,y,X)));bulat(X,0,r,(x,y)=>!(y<0&&pita(x,y,-X)),PI)}},
// Penyeimbang Serbabisa: empat sisi yang sama besar bertemu di tengah
({sp,garis,bulat,rapat})=>{const d=80,k=d*Math.SQRT1_2;for(let r=106;r>6;r-=sp){if(r>k+3)garis(t=>{const a=t*2*PI,p=((a+PI/4)%(PI/2))-PI/4;const R=d*Math.cos(p)+Math.sqrt(r*r-Math.pow(d*Math.sin(p),2));return[R*Math.cos(a),R*Math.sin(a)]},160);else for(const[x,y]of[[d,0],[0,d],[-d,0],[0,-d]])bulat(x,y,r)}}];
return RANCANG.map((f,i)=>{const hasil={};for(const[k,v]of[["halus",true],["kasar",false]]){const s=susun(v);f(s);hasil[k]=s.o}CETAK["lambang"+i]=hasil;return"lambang"+i})})();

// Emas: menggambar garis sidik jari seperti kawat logam tipis yang memantulkan satu cahaya bergerak.
// Pantulan memakai arah tiap garis (rumus Kajiya-Kay), jadi kilaunya menyapu mengikuti lekuk, bukan sekadar gradasi.
const Emas=(()=>{
const T=22,RAMP=(()=>{const s=[[0,[46,33,18]],[.3,[104,76,38]],[.55,[170,129,68]],[.78,[222,186,120]],[.92,[246,224,176]],[1,[255,243,214]]];
 return Array.from({length:T},(_,i)=>{const v=i/(T-1);let k=0;while(k<s.length-2&&v>s[k+1][0])k++;const[a,p]=s[k],[b,q]=s[k+1],u=(v-a)/(b-a);return`rgb(${p.map((c,j)=>Math.round(c+(q[j]-c)*u)).join()})`})})();
const simpan={};
function ruas(kelas,balik,rapat){const id=kelas+balik+rapat;if(simpan[id])return simpan[id];const o=[];
 for(const g of CETAK[kelas][rapat])for(let i=0;i+3<g.length;i+=2){let a=g[i],b=g[i+1],c=g[i+2],d=g[i+3];if(balik){a=400-a;c=400-c}const X=v=>balik?400-g[v]:g[v],m=Math.max(0,i-2),z=Math.min(g.length-2,i+4),p=X(z)-X(m),q=g[z+1]-g[m+1],l=Math.hypot(p,q)||1;o.push(a,b,c,d,p/l,q/l,Math.hypot((a+c)/2-200,((b+d)/2-250)*.8)/235)}
 return simpan[id]=new Float32Array(o)}
// x: konteks; k: {kelas,balik,rapat,tebal}; cahaya [x,y] di bidang 400x520; maju 0..1 = garis tumbuh dari tengah
function gambar(x,k,cahaya,maju=1,kuat=1){const S=ruas(k.kelas,!!k.balik,k.rapat||"halus"),w=k.tebal||3.1,luas=k.luas||1,B=Array.from({length:T},()=>[]),[lx,ly]=cahaya;
 for(let i=0;i<S.length;i+=7){const e=(maju*1.3-S[i+6])*9;if(e<=0)continue;const X=(S[i]+S[i+2])/2,Y=(S[i+1]+S[i+3])/2,dx=lx-X,dy=ly-Y,d2=dx*dx+dy*dy,h=150*Math.sqrt(luas),n=Math.sqrt(d2+h*h);
  // vektor tengah antara cahaya dan mata (mata tegak lurus layar)
  let hx=dx/n,hy=dy/n,hz=h/n+1;const m=Math.hypot(hx,hy,hz),t=(S[i+4]*hx+S[i+5]*hy)/m,s=Math.pow(1-t*t,20),jauh=1/(1+d2/(52000*luas));
  const r=S[i+6],tepi=r>.72?Math.max(0,1-(r-.72)*1.75):1;let v=(.23+.2*jauh+.62*s*jauh)*kuat*tepi;if(e<1)v+=(1-e)*.6; // ujung yang baru tumbuh menyala
  B[Math.max(0,Math.min(T-1,v*T|0))].push(i)}
 x.lineCap="round";x.lineWidth=w;
 B.forEach((b,j)=>{if(!b.length)return;x.strokeStyle=RAMP[j];x.beginPath();for(const i of b){x.moveTo(S[i],S[i+1]);x.lineTo(S[i+2],S[i+3])}x.stroke()})}
// SVG kecil untuk daftar jari dan peta (garis jarang, tetap terbaca di 50 px)
let no=0;const jalur={};
function svg(kelas,balik,kls=""){if(!CETAK[kelas])return`<svg viewBox="0 0 400 520" class="cetak ${kls}" aria-hidden="true"><ellipse cx="200" cy="262" rx="184" ry="246" fill="none" stroke="currentColor" stroke-opacity=".5" stroke-width="5" stroke-dasharray="14 16"/></svg>`;
 const rapat=kls==="besar"?"halus":"kasar",d=jalur[kelas+rapat]||=CETAK[kelas][rapat].map(g=>"M"+g.join(" ").replace(/(\S+ \S+) /g,"$1L")).join(""),id="e"+no++;
 return`<svg viewBox="0 0 400 520" class="cetak ${kls}" aria-hidden="true"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="60" y1="0" x2="340" y2="520"><stop offset="0" stop-color="#8a6733"/><stop offset=".3" stop-color="#f6e3b4"/><stop offset=".5" stop-color="#c79c58"/><stop offset=".72" stop-color="#7d5b2c"/><stop offset="1" stop-color="#dcb877"/></linearGradient></defs><path${balik?' transform="matrix(-1 0 0 1 400 0)"':""} d="${d}" fill="none" stroke="url(#${id})" stroke-width="${rapat==="halus"?3.6:kelas.startsWith("lambang")?9:12}" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
// ---- gerak: satu pengatur untuk semua kanvas, 30 gambar per detik, berhenti bila tidak terlihat ----
const tenang=matchMedia("(prefers-reduced-motion:reduce)").matches,papan=new Map();let jalan=0,akhir=0,sentuh=null;
addEventListener("pointermove",e=>sentuh={x:e.clientX,y:e.clientY,t:performance.now()},{passive:true});
function hidup(k,L,T2,lukis){papan.set(k,{L,T2,lukis,mulai:performance.now(),lx:.3,ly:.15});if(!jalan){jalan=1;requestAnimationFrame(putar)}satu(k,performance.now())}
function satu(k,kini){const o=papan.get(k),w=k.clientWidth||o.L;const r=Math.min(2,window.devicePixelRatio||1),W=Math.round(w*r),H=Math.round(W*o.T2/o.L);if(k.width!==W||k.height!==H){k.width=W;k.height=H}
 const x=k.getContext("2d");x.setTransform(W/o.L,0,0,W/o.L,0,0);x.clearRect(0,0,o.L,o.T2);const d=(kini-o.mulai)/1000;
 let a=.5+.52*Math.sin(d*.55-1.1),b=.36+.34*Math.sin(d*.38+.6);if(tenang){a=.24;b=.14}
 else if(sentuh&&kini-sentuh.t<2500){const q=k.getBoundingClientRect();a=(sentuh.x-q.left)/q.width;b=(sentuh.y-q.top)/q.height}
 o.lx+=(a-o.lx)*(tenang?1:.09);o.ly+=(b-o.ly)*(tenang?1:.09);o.lukis(x,[o.lx,o.ly],tenang?99:d)}
function putar(kini){if(kini-akhir>31){akhir=kini;for(const k of papan.keys()){if(!k.isConnected)papan.delete(k);else if(k.offsetParent!==null){const q=k.getBoundingClientRect();if(q.bottom>0&&q.top<innerHeight)satu(k,kini)}}}if(papan.size&&!tenang&&!document.hidden)requestAnimationFrame(putar);else jalan=0}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&papan.size&&!jalan){jalan=1;requestAnimationFrame(putar)}});
const lembut=v=>v<=0?0:v>=1?1:1-Math.pow(1-v,3);
// satu sidik jari besar yang tumbuh dari tengah lalu berkilau
const besar=(k,pola,{lama=1.7,tebal=3.1}={})=>hidup(k,400,520,(x,[a,b],d)=>gambar(x,{...pola,tebal},[a*400,b*520],lembut(d/lama)));
// ---- kartu: sepuluh pola di bidang 320x196, disusun seperti dua tangan ----
const NAIK=[13,4,0,3,11],TINGGI=278; // bidang kartu 320 x TINGGI: lambang di atas, sepuluh jari di bawah
const letak=i=>{const atas=i<5,n=i%5,kol=atas?4-n:n;return[21+kol*59.5,(atas?166:224)+NAIK[n]*.55]}; // tangan kanan: kelingking di kiri
function sepuluh(x,pola,[a,b],maju){for(let i=0;i<10;i++){const m=maju(i);if(m<=0)continue;const[X,Y]=letak(i),p=pola[i];x.save();x.translate(X,Y);x.scale(.1,.1);
  if(p.jenis)gambar(x,{kelas:p.jenis,balik:!p.kiri,rapat:"kasar",tebal:11.5,luas:30},[(a*320-X)/.1,(b*TINGGI-Y)/.1],m,1.1);
  else{x.beginPath();x.ellipse(200,262,184,246,0,0,7);x.setLineDash([16,18]);x.lineWidth=5;x.strokeStyle="rgba(200,160,95,.4)";x.stroke()}x.restore()}}
// lambang karakter; tanpa karakter hanya satu lingkar tipis yang masih kosong
function lambang(x,k,[a,b],m){x.save();x.translate(77,-26);x.scale(.415,.415);if(k==null){x.beginPath();x.arc(200,250,184,0,7);x.lineWidth=2.5;x.strokeStyle="rgba(211,171,105,.32)";x.stroke()}
 else if(m>0)gambar(x,{kelas:"lambang"+k,tebal:4,luas:2.4},[(a*320-77)/.415,(b*TINGGI+26)/.415],m,1.12);x.restore()}
const kartu=(k,pola,kar,susun)=>hidup(k,320,TINGGI,(x,c,d)=>{sepuluh(x,pola,c,i=>susun?lembut((d-.3-i*.13)/.7):1);if(susun&&d<1.7)lambang(x,null,c,1);else lambang(x,kar,c,susun?lembut((d-1.7)/1.3):1)});
return{gambar,svg,besar,kartu,sepuluh,lambang,TINGGI,tenang}})();
const svgPola=(j,balik,besar)=>Emas.svg(j,balik,besar?"besar":"");

// Bagian inti: daftar jari, pemeriksaan mutu foto, zoom, dan pembuat ZIP. Tidak menyentuh halaman dan tidak mengirim apa pun.
const Inti = (() => {
  const NAMA = ['jempol', 'telunjuk', 'jari tengah', 'jari manis', 'kelingking'];
  const JARI = ['kanan', 'kiri'].flatMap(t => NAMA.map((n, i) => ({ id: t + (i + 1), tangan: t, no: i, pendek: n.replace('jari ', ''), nama: n[0].toUpperCase() + n.slice(1) + ' ' + t, berkas: `${t}-${i + 1}-${n.replace('jari ', '')}.jpg` })));
// Nilai garis 0-100. Foto asli yang ujung jarinya terbaca bernilai sekitar 75-99; foto buram paling tinggi 72 (di ruas bawah), ujung jarinya 17.
  // 31 Des: dilonggarkan (dulu 75 dan 78) setelah uji alat/uji-longgar.js: di atas 55 polanya tetap terbaca benar. Nilai kini dihitung dari bagian yang berkulit saja.
  const BAIK = 45, OTOMATIS = 55, DEKAT = 35;

  function abu(d, n) { const g = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = .3 * d[i * 4] + .59 * d[i * 4 + 1] + .11 * d[i * 4 + 2]; return g; }
  function kotak(a, W, H, r) { // rata-rata kotak, dua arah
    const b = new Float32Array(a.length), c = new Float32Array(a.length), n = 2 * r + 1;
    for (let y = 0; y < H; y++) { let s = 0; const o = y * W; for (let k = -r; k <= r; k++) s += a[o + Math.min(W - 1, Math.max(0, k))];
      for (let x = 0; x < W; x++) { b[o + x] = s / n; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let s = 0; for (let k = -r; k <= r; k++) s += b[Math.min(H - 1, Math.max(0, k)) * W + x];
      for (let y = 0; y < H; y++) { c[y * W + x] = s / n; s += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
    return c;
  }
  // Mutu diukur pada potongan 360x480. Garis sidik jari = getaran halus yang searah di tiap petak kecil.
  function mutu(d, W, H, cara) {
    const tinta = cara === 'tinta';
    const n = W * H, g = abu(d, n), h = kotak(kotak(g, W, H, 1), W, H, 1), l = kotak(kotak(g, W, H, 5), W, H, 5);
    let rata = 0, silau = 0, m = 0; const p = new Float32Array(n);
    const dalam = (x, y) => ((x - W / 2) / (W * .36)) ** 2 + ((y - H / 2) / (H * .38)) ** 2 < 1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; p[i] = (h[i] - l[i]) / Math.max(20, l[i]) * 100; if (dalam(x, y)) { m++; rata += g[i]; if (g[i] > 247) silau++; } }
    rata /= m; silau = silau / m;
    const B = 24; let petak = 0, baik = 0, petakKulit = 0, baikKulit = 0;
    for (let by = 0; by + B <= H; by += B / 2) for (let bx = 0; bx + B <= W; bx += B / 2) {
      if (!dalam(bx + B / 2, by + B / 2)) continue; petak++; let kk = 0; for (let y = by + 4; y < by + B; y += 8) for (let x = bx + 4; x < bx + B; x += 8) { const i = (y * W + x) * 4; if (d[i] > d[i + 2] * 1.12 && d[i] > d[i + 1] * 1.04 && d[i] > 45) kk++; } const kl = kk >= 7; if (kl) petakKulit++;
      let xx = 0, yy = 0, xy = 0, e = 0, zx = 0, zy = 0;
      for (let y = Math.max(1, by); y < Math.min(H - 1, by + B); y++) for (let x = Math.max(1, bx); x < Math.min(W - 1, bx + B); x++) {
        const i = y * W + x, a = p[i + 1] - p[i - 1], b = p[i + W] - p[i - W]; xx += a * a; yy += b * b; xy += a * b; e += p[i] * p[i]; if (p[i] * p[i - 1] < 0) zx++; if (p[i] * p[i - W] < 0) zy++; }
      const koh = Math.hypot(xx - yy, 2 * xy) / (xx + yy + 1e-6), kuat = Math.sqrt(e / (B * B));
      // tepi jari atau bayangan hanya berganti gelap-terang sekali per petak; garis sidik jari berkali-kali
      if (koh > .45 && kuat > .8 && kuat < (tinta ? 95 : 25) && Math.max(zx, zy) / B > 1.6) { baik++; if (kl) baikKulit++; }
    }
    const garis = Math.round(100 * baik / Math.max(1, petak));
    const status = rata < 45 ? 'gelap' : !tinta && silau > .12 ? 'silau' : garis >= 55 ? 'baik' : garis >= 30 ? 'cukup' : 'buram';
    return { garis, garisKulit: petakKulit < petak * .3 ? 0 : Math.round(100 * baikKulit / petakKulit), terang: Math.round(rata), silau: Math.round(silau * 100), status };
  }

  // Bagian oval yang tampak seperti kulit (lebih merah daripada hijau dan biru), supaya pola di meja atau kain tidak dikira garis jari.
  function kulit(d, W, H) {
    let n = 0, k = 0;
    for (let y = 0; y < H; y += 6) for (let x = 0; x < W; x += 6) {
      if (((x - W / 2) / (W * .36)) ** 2 + ((y - H / 2) / (H * .38)) ** 2 >= 1) continue;
      n++; const i = (y * W + x) * 4; if (d[i] > d[i + 2] * 1.12 && d[i] > d[i + 1] * 1.04) k++;
    }
    return k / n;
  }
  function nilai(d, W, H) { // status akhir: baik, buram, jauh, gelap, silau
    const m = mutu(d, W, H); m.garis = m.garisKulit; m.kulit = kulit(d, W, H);
    if (m.status !== 'gelap' && m.status !== 'silau') m.status = m.kulit < .5 ? 'jauh' : m.garis >= BAIK ? 'baik' : 'buram';
    return m;
  }
  // Zoom perangkat memakai 1..8 atau 100..800, tergantung HP. Kekurangannya ditutup dengan memotong gambar.
  function aturZoom(mau, z) {
    if (!z || !(z.max > z.min)) return { nilai: null, digital: mau };
    const dasar = z.min >= 50 ? 100 : 1, nilai = Math.min(z.max, Math.max(z.min, mau * dasar));
    return { nilai, digital: Math.max(1, mau * dasar / nilai) };
  }
  function potong(vw, vh, digital) { const w = Math.min(vw, vh * 3 / 4) / digital, h = w * 4 / 3; return { x: (vw - w) / 2, y: (vh - h) / 2, w, h }; }

  const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = u => { let c = ~0; for (const b of u) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return ~c >>> 0; };
  function zip(berkas, kini = new Date()) { // [{nama, data: Uint8Array}] tanpa kompresi, karena JPEG sudah padat
    const bagian = [], pusat = []; let letak = 0;
    const jam = kini.getHours() << 11 | kini.getMinutes() << 5 | kini.getSeconds() >> 1, hari = (kini.getFullYear() - 1980) << 9 | (kini.getMonth() + 1) << 5 | kini.getDate();
    for (const { nama, data } of berkas) {
      const n = new TextEncoder().encode(nama), c = crc(data), k = new DataView(new ArrayBuffer(30)), p = new DataView(new ArrayBuffer(46));
      k.setUint32(0, 0x04034b50, true); k.setUint16(4, 20, true); k.setUint16(10, jam, true); k.setUint16(12, hari, true); k.setUint32(14, c, true); k.setUint32(18, data.length, true); k.setUint32(22, data.length, true); k.setUint16(26, n.length, true);
      p.setUint32(0, 0x02014b50, true); p.setUint16(4, 20, true); p.setUint16(6, 20, true); p.setUint16(12, jam, true); p.setUint16(14, hari, true); p.setUint32(16, c, true); p.setUint32(20, data.length, true); p.setUint32(24, data.length, true); p.setUint16(28, n.length, true); p.setUint32(42, letak, true);
      bagian.push(new Uint8Array(k.buffer), n, data); pusat.push(new Uint8Array(p.buffer), n); letak += 30 + n.length + data.length;
    }
    const besar = pusat.reduce((a, x) => a + x.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, berkas.length, true); e.setUint16(10, berkas.length, true); e.setUint32(12, besar, true); e.setUint32(16, letak, true);
    return new Blob([...bagian, ...pusat, new Uint8Array(e.buffer)], { type: 'application/zip' });
  }
  return { JARI, BAIK, OTOMATIS, DEKAT, nilai, aturZoom, potong, zip };
})();
if (typeof module !== 'undefined') module.exports = Inti;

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

// Kamera dan galeri, disalin dari ../foto/app.js (halaman foto yang sudah jalan) lalu ditambah pembacaan pola.
// Tidak ada kode pengiriman. Foto dibuang begitu polanya terbaca; yang disimpan sementara di HP hanya kode pola.
const Foto = (() => {
const { JARI, BAIK, OTOMATIS, DEKAT } = Inti;
const $ = id => document.getElementById(id);
const tidur = ms => new Promise(r => setTimeout(r, ms));
const S = { layar: 'awal', ke: 0, foto: {}, kilat: true, zoom: 3, calon: null };
const url = {};
let tp, pindah = () => { };
const pesan = t => { $('pesan').textContent = t; $('pesan').hidden = false; clearTimeout(tp); tp = setTimeout(() => $('pesan').hidden = true, 4500); };
const jari = () => JARI[S.ke];
const adaContoh = () => Object.values(S.foto).some(f => f.contoh);
const berikut = (dari = S.ke) => { for (let i = 0; i < 10; i++) { const k = (dari + i) % 10; if (!S.foto[JARI[k].id]) return k; } return -1; };

// ---- simpanan sementara di HP ini, dibuang setelah sehari ----
const gudang = (mode, f) => new Promise((ok, no) => {
  const b = indexedDB.open('kenalaku-emas', 1); b.onerror = () => no(b.error);
  b.onupgradeneeded = () => b.result.createObjectStore('foto', { keyPath: 'id' });
  b.onsuccess = () => { const t = b.result.transaction('foto', mode), r = f(t.objectStore('foto')); t.oncomplete = () => { b.result.close(); ok(r?.result); }; t.onerror = t.onabort = () => { b.result.close(); no(t.error); }; };
});
const taruh = f => gudang('readwrite', g => g.put(f)).catch(() => { });
const kosongkan = () => gudang('readwrite', g => g.clear());
const buangLama = async () => { try { const s = await gudang('readonly', g => g.getAll()); if (s.some(f => Date.now() - f.waktu > 864e5)) { await kosongkan(); return []; } return s; } catch { return []; } };

function ke(layar) { if (layar !== 'kamera') tutupKamera(); S.layar = layar; if (layar === 'daftar') lukisDaftar(); pindah(layar); }
function lukisDaftar() {
  const n = Object.keys(S.foto).length, kurang = JARI.filter(j => S.foto[j.id]?.skor < BAIK);
  $('judulDaftar').textContent = n === 10 ? 'Sepuluh jari lengkap' : n ? `${n} dari 10 jari sudah difoto` : 'Mulai dari jempol kanan';
  $('ketDaftar').textContent = kurang.length ? `Foto ulang yang bergaris merah: ${kurang.map(j => j.nama.toLowerCase()).join(', ')}.` : n === 10 ? 'Semua fotonya jelas.' : 'Ketuk jari mana saja. Boleh lanjut walau belum lengkap.';
  $('tangan').replaceChildren(...['kanan', 'kiri'].map(t => {
    const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div'); h.textContent = 'Tangan ' + t; d.className = 'jari';
    d.append(...JARI.filter(j => j.tangan === t).map(j => {
      const f = S.foto[j.id], b = document.createElement('button'), i = document.createElement('i');
      b.className = f ? f.skor < BAIK ? 'kurang' : 'ada' : ''; b.setAttribute('aria-label', j.nama + (f ? f.skor < BAIK ? ', kurang jelas, foto ulang' : ', sudah jelas' : ', belum difoto'));
      if (f) i.innerHTML = svgPola(f.pola?.jenis, !(f.pola?.arah ? (f.pola.arah === 'kelingking') === (j.tangan === 'kanan') : j.tangan === 'kanan'));
      b.append(i, j.pendek[0].toUpperCase() + j.pendek.slice(1)); b.onclick = () => { S.ke = JARI.indexOf(j); potret(); }; return b;
    })); s.append(h, d); return s;
  }));
  if (adaContoh()) { $('judulDaftar').textContent = 'Sepuluh jari contoh terbaca'; $('ketDaftar').textContent = 'Ini sidik jari buatan komputer, bukan jari asli.'; }
  $('teruskan').hidden = n === 10; $('keKuis').className = n === 10 ? 'b' : 'b2'; $('keKuis').textContent = n ? 'Lanjut ke tes' : 'Lewati foto';
}

// ---- kamera ----
let arus = null, trek = null, bisa = {}, digital = 1, putaran = 0, tahan = 0, lama = null, sibuk = false, simpan = null, lamaDekat = 0;
const kecil = Object.assign(document.createElement('canvas'), { width: 360, height: 480 }), kx = kecil.getContext('2d', { willReadFrequently: true });
const adaKilat = c => c.torch === true || Array.isArray(c.torch) && c.torch.includes(true);
const buangSimpan = () => { if (simpan) simpan.k.width = 0; simpan = null; lamaDekat = 0; };
function tutupKamera() { putaran++; buangSimpan(); arus?.getTracks().forEach(t => t.stop()); arus = trek = null; $('video').srcObject = null; }
async function nyalakan(video) {
  arus?.getTracks().forEach(t => t.stop());
  arus = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 3840 }, height: { ideal: 2160 }, ...video } });
  trek = arus.getVideoTracks()[0]; const v = $('video'); v.srcObject = arus; await v.play().catch(() => { });
  for (let i = 0; i < 12; i++) { bisa = trek.getCapabilities?.() || {}; if (bisa.torch !== undefined || bisa.zoom) break; await tidur(100); } // sebagian HP baru melaporkan kemampuan setelah gambar berjalan
}
async function atur(titik) {
  if (!trek) return;
  const z = Inti.aturZoom(S.zoom, bisa.zoom), s = {}; digital = z.digital;
  if (adaKilat(bisa)) s.torch = S.kilat;
  if (z.nilai !== null) s.zoom = z.nilai;
  if (titik && bisa.focusMode?.includes('single-shot')) { s.focusMode = 'single-shot'; s.pointsOfInterest = [titik]; }
  else if (bisa.focusMode?.includes('continuous')) s.focusMode = 'continuous';
  const pasang = x => trek.applyConstraints({ advanced: [x] });
  try { if (Object.keys(s).length) await pasang(s); }
  catch { // kalau satu pengaturan ditolak, sisanya tetap dipasang
    const { pointsOfInterest, ...aman } = s;
    try { await pasang(aman); } catch { if (s.zoom) { try { await pasang(s.torch === undefined ? { zoom: s.zoom } : { zoom: s.zoom, torch: s.torch }); } catch { digital = S.zoom; if (s.torch !== undefined) await pasang({ torch: s.torch }).catch(() => { }); } } }
  }
  $('video').style.transform = digital > 1 ? `scale(${digital})` : '';
  const nyata = trek?.getSettings?.() || {}, k = adaKilat(bisa);
  $('kilat').hidden = !k; $('kilat').setAttribute('aria-pressed', S.kilat); $('kilat').textContent = S.kilat ? 'Kilat nyala' : 'Kilat mati'; $('zoom').textContent = `Zoom ${S.zoom}x`;
  $('alat').textContent = !k ? 'Kilat tidak bisa dinyalakan dari browser ini. Sorot jari dengan senter lain, atau pakai kamera HP biasa.' : S.kilat && nyata.torch === false ? 'Kilat belum menyala. Ketuk tombol Kilat dua kali.' : 'Garis tidak kunjung tajam? Ketuk ujung jari di layar.';
}
async function potret() {
  const j = jari(); $('namaJari').textContent = $('namaJari2').textContent = j.nama;
  if (!navigator.mediaDevices?.getUserMedia) return tanpa('Browser ini tidak bisa membuka kamera di dalam halaman.');
  ke('kamera'); $('arahan').textContent = 'Membuka kamera…'; $('alat').textContent = ''; cincin(0);
  const p = ++putaran;
  try {
    await nyalakan({ facingMode: { ideal: 'environment' } });
    if (p !== putaran) return;
    if (!adaKilat(bisa)) { // cari kamera belakang yang punya kilat, biasanya kamera utama
      const pertama = trek.getSettings?.().deviceId, lain = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput' && d.deviceId && d.deviceId !== pertama && /back|rear|belakang/i.test(d.label)).sort((a, b) => a.label.localeCompare(b.label, 'en', { numeric: true })).slice(0, 3);
      for (const d of lain) { try { await nyalakan({ deviceId: { exact: d.deviceId } }); } catch { continue; } if (p !== putaran) return; if (adaKilat(bisa)) break; }
      if (lain.length && !adaKilat(bisa)) await nyalakan(pertama ? { deviceId: { exact: pertama } } : { facingMode: { ideal: 'environment' } });
      if (p !== putaran) return;
    }
    await atur(); trek.onended = () => { if (S.layar === 'kamera') tanpa('Kamera terputus.'); };
    tahan = 0; lama = null; sibuk = false; buangSimpan(); pantau(p);
  } catch (e) {
    if (p !== putaran) return;
    tanpa(e?.name === 'NotAllowedError' ? 'Izin kamera belum diberikan.' : e?.name === 'NotReadableError' ? 'Kamera sedang dipakai aplikasi lain.' : 'Kamera di halaman ini tidak bisa dibuka.');
  }
}
function tanpa(sebab) { $('sebab').textContent = sebab; ke('tanpaKamera'); }
const cincin = n => $('cincin').style.strokeDasharray = `${n} 100`;
function ambilKecil() {
  const v = $('video'); if (!v.videoWidth) return null;
  const c = Inti.potong(v.videoWidth, v.videoHeight, digital); kx.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, 360, 480);
  const d = kx.getImageData(0, 0, 360, 480).data; return { d, m: Inti.nilai(d, 360, 480) };
}
function gerakan(d) { const n = []; for (let y = 120; y < 360; y += 12) for (let x = 90; x < 270; x += 12) n.push(d[(y * 360 + x) * 4 + 1]); const g = lama ? n.reduce((a, x, i) => a + Math.abs(x - lama[i]), 0) / n.length : 99; lama = n; return g; }
async function pantau(p) {
  let lalu = 0;
  while (p === putaran) {
    if (!sibuk) {
      const a = ambilKecil();
      if (a) {
        const g = gerakan(a.d), ada = a.m.kulit > .35; let kata;
        if (a.m.status === 'gelap') kata = S.kilat && !$('kilat').hidden ? 'Terlalu gelap. Dekatkan jari.' : 'Terlalu gelap. Nyalakan kilat.';
        else if (!ada) kata = 'Isi oval dengan ujung jari';
        else if (a.m.status === 'silau') kata = 'Terlalu silau. Jauhkan sedikit.';
        else if (a.m.status === 'jauh') kata = 'Dekatkan jari sedikit lagi';
        else if (a.m.garis < DEKAT) kata = 'Belum tajam. Maju mundurkan HP pelan-pelan.';
        else if (a.m.garis < OTOMATIS) kata = 'Hampir. Tahan sebentar.';
        else kata = g > 26 ? 'Sudah jelas. Tahan sebentar.' : 'Jelas! Tahan.';
        const siap = a.m.garis >= OTOMATIS && a.m.status === 'baik' && g <= 26; tahan = siap ? tahan + 1 : 0;
        // sudah hampir jelas beberapa detik: pakai bingkai terbaiknya, supaya tidak ada yang tertahan di sini
        const hampir = ada && a.m.garis >= DEKAT && (a.m.status === 'baik' || a.m.status === 'buram');
        if (hampir) { lamaDekat += lalu ? Math.min(600, Date.now() - lalu) : 0; if (g <= 40 && (!simpan || a.m.garis > simpan.m.garis)) { if (simpan) simpan.k.width = 0; simpan = { k: bingkaiPenuh(), m: a.m }; } }
        else if (!ada || a.m.garis < DEKAT / 2) buangSimpan();
        lalu = Date.now();
        if ($('arahan').textContent !== kata) $('arahan').textContent = kata;
        cincin(ada ? Math.min(100, a.m.garis / OTOMATIS * 100) : 0);
        if (tahan >= 2 || lamaDekat > 3000 && simpan) jepret(p);
      }
    }
    await tidur(180);
  }
}
function bingkaiPenuh() {
  const v = $('video'), c = Inti.potong(v.videoWidth, v.videoHeight, digital), w = Math.round(Math.min(1500, Math.max(900, c.w))), k = Object.assign(document.createElement('canvas'), { width: w, height: Math.round(w * 4 / 3) }), x = k.getContext('2d');
  x.imageSmoothingQuality = 'high'; x.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, k.width, k.height); return k;
}
async function jepret(p = putaran) { // beberapa bingkai berturut-turut, lalu simpan yang paling tajam
  if (sibuk || !$('video').videoWidth) return; sibuk = true; $('arahan').textContent = 'Memotret…'; cincin(100);
  let baik = simpan; simpan = null; lamaDekat = 0;
  for (let i = 0; i < 5 && p === putaran; i++) {
    const k = bingkaiPenuh();
    kx.drawImage(k, 0, 0, 360, 480); const m = Inti.nilai(kx.getImageData(0, 0, 360, 480).data, 360, 480);
    if (!baik || m.garis > baik.m.garis) { if (baik) baik.k.width = 0; baik = { k, m }; } else k.width = 0;
    await tidur(90);
  }
  if (p !== putaran || !baik) { sibuk = false; return; }
  navigator.vibrate?.(60); await periksa(baik.k, baik.m, 'kamera'); sibuk = false;
}

// ---- hasil ----
const POLA = { busur: 'Busur', sangkutan: 'Sangkutan', lingkaran: 'Lingkaran' };
const namaPola = p => !p?.jenis ? 'Belum terbaca' : POLA[p.jenis];
const ketPola = p => p.jenis === 'busur' ? 'Garisnya naik lalu turun seperti bukit.' : p.jenis === 'lingkaran' ? 'Garisnya berputar di tengah.' : p.arah ? `Garisnya berbelok, membuka ke arah ${p.arah}.` : 'Garisnya masuk, berbelok, lalu keluar lagi.';
// foto -> jari dipusatkan -> garis hitam putih -> pola terdekat
function telaah(kanvas) {
  kx.drawImage(kanvas, 0, 0, 360, 480); let d = kx.getImageData(0, 0, 360, 480).data; const f = Garis.bingkai(d);
  if (f) { const z = kanvas.width / 360; kx.fillStyle = '#000'; kx.fillRect(0, 0, 360, 480); kx.imageSmoothingQuality = 'high'; kx.drawImage(kanvas, f.x * z, f.y * z, f.w * z, f.h * z, 0, 0, 360, 480); d = kx.getImageData(0, 0, 360, 480).data; }
  const g = Garis.bersih(d), a = Pola.baca(d), b = Pola.baca(Garis.rgba(g)), yakin = Pola.pasti(a, b) && g.luas > .5, jenis = Pola.dekat(a.jenis ? a : b);
  return { g, jenis, yakin, luas: g.luas, pusat: a.rinci[1].pusat || b.rinci[1].pusat || Garis.tengah(g) };
}
async function periksa(kanvas, m, cara) {
  if ($('arahan')) $('arahan').textContent = 'Memperjelas garis…'; await tidur(30);
  const blob = await new Promise(r => kanvas.toBlob(r, 'image/jpeg', .9)); if (!blob) return pesan('Foto gagal dibuat. Coba lagi.');
  const h = telaah(kanvas), arah = Pola.arah(h.jenis, jari().tangan), jenis = arah ? 'sangkutan' : h.jenis, lemah = h.luas < .35, tebakan = !h.yakin;
  S.calon = { id: jari().id, blob, skor: lemah ? 0 : 100, waktu: Date.now(), cara, pola: { jenis, arah, oleh: tebakan ? 'tebakan' : 'hp' } };
  if ($('cuplik').src) URL.revokeObjectURL($('cuplik').src); $('cuplik').src = URL.createObjectURL(blob);
  const c = $('cuplikGaris'); c.hidden = h.luas < .15; /* hampir tidak ada garis: perlihatkan fotonya saja */ Garis.tebak(h.g); /* hanya gambar: pola sudah dibaca di telaah */ Garis.lukis(c.getContext('2d'), h.g, h.pusat); $('ketTebak').hidden = c.hidden || !(h.g.isi > .004); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
  $('lihatJari').textContent = jari().nama;
  const lagi = JARI.findIndex((j, i) => i !== S.ke && !S.foto[j.id]), lanjut = lagi < 0 ? 'Selesai' : `Lanjut ${JARI[berikut(S.ke + 1)].nama.toLowerCase()}`;
  const tampil = pilih => {
    const nama = POLA[jenis].toLowerCase(), sebab = m.status === 'gelap' ? 'Fotonya terlalu gelap. ' : m.status === 'silau' ? 'Fotonya terlalu silau. ' : m.status === 'jauh' ? 'Jarinya terlalu jauh. ' : '';
    $('pilihPola').hidden = !pilih; $('bukanIni').hidden = pilih;
    $('judulLihat').textContent = pilih ? 'Yang mana paling mirip?' : tebakan ? `Mirip ${nama}` : POLA[jenis];
    $('ketLihat').textContent = pilih ? 'Cocokkan dengan garis di atas.' : lemah ? `${sebab}Banyak garis belum terbaca, jadi ini tebakan lemah. Sebaiknya foto ulang. Kalau dilewati, jari ini tidak ikut dihitung.` : tebakan ? `${sebab}Ini masih tebakan. Boleh dipakai, atau foto ulang supaya lebih pasti.` : ketPola(S.calon.pola);
    const u = $('utama'), k = $('kedua'); u.hidden = pilih;
    if (lemah) { u.textContent = 'Foto ulang'; u.onclick = potret; k.textContent = lanjut; k.onclick = () => { S.calon.pola = null; pakai(); }; if (pilih) { k.textContent = 'Foto ulang'; k.onclick = potret; } }
    else { u.textContent = lanjut; u.onclick = pakai; k.textContent = 'Foto ulang'; k.onclick = potret; }
  };
  $('bukanIni').onclick = () => tampil(true);
  $('pilihPola').onclick = e => { const k = e.target.closest('button'); if (!k) return; const j = k.dataset.p || null; S.calon.pola = { jenis: j, arah: j === 'sangkutan' ? arah : null, oleh: 'pengguna' }; S.calon.skor = j ? 100 : 0; pakai(); };
  tampil(false); ke('lihat');
}
async function pakai() {
  const f = S.calon; if (!f) return; S.calon = null; delete f.blob; if ($('cuplik').src) { URL.revokeObjectURL($('cuplik').src); $('cuplik').removeAttribute('src'); } $('cuplikGaris').getContext('2d').clearRect(0, 0, 9999, 9999); S.foto[f.id] = f; // foto mentah dibuang di sini
  await taruh(f); const k = berikut(); if (k < 0) return ke('daftar'); S.ke = k; potret();
}

// ---- dari galeri atau kamera HP ----
const P = { img: null, rot: 0, z: 1, cx: 0, cy: 0 }; const px = $('kanvas').getContext('2d', { willReadFrequently: true });
const ukuran = () => P.rot % 2 ? [P.img.height, P.img.width] : [P.img.width, P.img.height];
function gambar(x, W, H) {
  const [iw, ih] = ukuran(), s = Math.max(W / iw, H / ih) * P.z, bx = W / 2 / s, by = H / 2 / s;
  P.cx = Math.min(iw - bx, Math.max(bx, P.cx)); P.cy = Math.min(ih - by, Math.max(by, P.cy));
  x.save(); x.imageSmoothingQuality = 'high'; x.translate(W / 2, H / 2); x.scale(s, s); x.translate(iw / 2 - P.cx, ih / 2 - P.cy); x.rotate(P.rot * Math.PI / 2); x.drawImage(P.img, -P.img.width / 2, -P.img.height / 2); x.restore(); return s;
}
function nilai() { gambar(kx, 360, 480); return Inti.nilai(kx.getImageData(0, 0, 360, 480).data, 360, 480); }
let tn; function lukisPas() {
  gambar(px, 360, 480); px.save(); px.fillStyle = '#140a1899'; px.beginPath(); px.rect(0, 0, 360, 480); px.moveTo(310, 240); px.ellipse(180, 240, 130, 182, 0, 0, Math.PI * 2); px.fill('evenodd'); px.strokeStyle = '#fff'; px.lineWidth = 4; px.beginPath(); px.ellipse(180, 240, 130, 182, 0, 0, 7); px.stroke(); px.restore();
  clearTimeout(tn); tn = setTimeout(() => { const m = nilai(), b = m.status === 'baik'; $('nilaiPas').className = b ? 'ok' : 'awas'; $('nilaiPas').textContent = b ? 'Garisnya terbaca.' : m.status === 'gelap' ? 'Terlalu gelap.' : m.status === 'silau' ? 'Terlalu silau.' : m.status === 'jauh' ? 'Jarinya belum memenuhi oval. Perbesar atau geser.' : 'Garisnya belum jelas. Perbesar atau geser ke ujung jari.'; }, 120);
}
async function cariPas() { // coba beberapa ukuran dan letak, pilih yang terluas dengan garis jelas
  const [iw, ih] = ukuran(), hasil = []; $('nilaiPas').className = 'kecil'; $('nilaiPas').textContent = 'Mencari ujung jari…';
  for (const z of [1, 1.35, 1.8, 2.5]) { P.z = z; for (const fy of z === 1 ? [.5] : [.25, .4, .55, .7]) for (const fx of z === 1 ? [.5] : [.35, .5, .65]) { P.cx = iw * fx; P.cy = ih * fy; const m = nilai(); hasil.push({ z, cx: P.cx, cy: P.cy, g: m.garis * (m.kulit >= .75 ? 1 : .3) }); } await tidur(0); }
  const top = Math.max(...hasil.map(h => h.g)), pilih = hasil.filter(h => h.g >= top * .9).sort((a, b) => a.z - b.z || b.g - a.g)[0];
  if (top < 30) Object.assign(P, { z: 1, cx: iw / 2, cy: ih / 2 }); else Object.assign(P, { z: pilih.z, cx: pilih.cx, cy: pilih.cy });
  $('besar').value = P.z; lukisPas();
}
async function dariBerkas(e) {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { P.img?.close?.(); P.img = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch { return pesan('Berkas ini tidak bisa dibuka. Pilih foto JPG atau PNG.'); }
  P.rot = 0; ke('paskan'); await cariPas();
}
$('galeri1').onchange = $('galeri2').onchange = $('kameraHp').onchange = dariBerkas;
$('besar').oninput = e => { P.z = +e.target.value; lukisPas(); };
$('putar').onclick = () => { P.rot = (P.rot + 1) % 4; cariPas(); };
$('batalPas').onclick = () => ke('daftar');
{ const k = $('kanvas'), jejak = new Map(); let jarak = 0;
  k.onpointerdown = e => { k.setPointerCapture(e.pointerId); jejak.set(e.pointerId, e); jarak = 0; };
  k.onpointermove = e => {
    const a = jejak.get(e.pointerId); if (!a || !P.img) return; const [iw, ih] = ukuran(), s = Math.max(360 / iw, 480 / ih) * P.z * k.clientWidth / 360;
    jejak.set(e.pointerId, e);
    if (jejak.size === 1) { P.cx -= (e.clientX - a.clientX) / s; P.cy -= (e.clientY - a.clientY) / s; }
    else { const [m, n] = [...jejak.values()], d = Math.hypot(m.clientX - n.clientX, m.clientY - n.clientY); if (jarak) { P.z = Math.min(8, Math.max(1, P.z * d / jarak)); $('besar').value = P.z; } jarak = d; }
    lukisPas();
  };
  k.onpointerup = k.onpointercancel = e => { jejak.delete(e.pointerId); jarak = 0; }; }
$('pakaiPas').onclick = async () => {
  const [iw, ih] = ukuran(), s = Math.max(360 / iw, 480 / ih) * P.z, w = Math.round(Math.min(1500, Math.max(600, 360 / s))), c = Object.assign(document.createElement('canvas'), { width: w, height: Math.round(w * 4 / 3) });
  gambar(c.getContext('2d'), c.width, c.height); await periksa(c, nilai(), 'galeri');
};

// ---- tombol ----
$('kilat').onclick = () => { S.kilat = !S.kilat; atur(); };
$('zoom').onclick = () => { S.zoom = { 3: 2, 2: 1, 1: 3 }[S.zoom]; atur(); };
$('rana').onclick = () => jepret();
$('bingkai').onclick = e => { const b = $('bingkai').getBoundingClientRect(), v = $('video'); if (!v.videoWidth) return; const c = Inti.potong(v.videoWidth, v.videoHeight, digital); atur({ x: (c.x + (e.clientX - b.left) / b.width * c.w) / v.videoWidth, y: (c.y + (e.clientY - b.top) / b.height * c.h) / v.videoHeight }); };
$('cobaLagi').onclick = potret;
$('teruskan').onclick = () => { S.ke = Math.max(0, berikut()); potret(); };
document.querySelectorAll('[data-ke]').forEach(b => b.onclick = () => ke(b.dataset.ke));
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S.layar === 'kamera') tutupKamera(); } else if (S.layar === 'kamera') potret(); });
// sidik jari buatan komputer: gambar tetap dibaca sungguhan oleh pembaca pola, hanya fotonya yang contoh
async function contoh(tiap) {
  await hapus();
  for (let i = 0; i < 10; i++) {
    const g = new Image(); g.src = `contoh/${i}.jpg`; await g.decode(); kx.drawImage(g, 0, 0, 360, 480);
    const b = Pola.baca(kx.getImageData(0, 0, 360, 480).data), arah = Pola.arah(b.jenis, JARI[i].tangan);
    const f = { id: JARI[i].id, skor: 100, waktu: Date.now(), cara: 'contoh', contoh: true, pola: { jenis: arah ? 'sangkutan' : b.jenis, arah, oleh: 'hp' } };
    if (await tiap(JARI[i], f.pola, i) === false) { await hapus(); return false; }
    S.foto[f.id] = f; await taruh(f);
  }
  return true;
}
async function hapus() { Object.keys(url).forEach(k => { URL.revokeObjectURL(url[k]); delete url[k]; }); S.foto = {}; S.ke = 0; S.calon = null; await kosongkan().catch(() => { }); }
const siap = buangLama().then(s => { for (const f of s) if (JARI.some(j => j.id === f.id)) S.foto[f.id] = f; });
return { JARI, siap, contoh, adaContoh, hapus, namaPola, async mulai() { if (adaContoh()) await hapus(); S.ke = Math.max(0, berikut(0)); potret(); }, daftar: lukisDaftar, tutup: tutupKamera, aturPindah(f) { pindah = f; }, layar(l) { S.layar = l; }, pola: () => JARI.map(j => ({ ...j, ada: !!S.foto[j.id], pola: S.foto[j.id]?.pola || null })) };
})();

{
const $=i=>document.getElementById(i),KUNCI="kenalaku-umur",LAYAR=[...document.querySelectorAll(".layar")].map(l=>l.id),FOTO=["daftar","kamera","tanpaKamera","paskan","lihat"];
const kosong=()=>({layar:"awal",jawab:[],posisi:0,nama:"",usia:"",darah:""});let s=kosong(),kunci=false,yakin=false,putar=0;
try{const x=JSON.parse(sessionStorage.getItem(KUNCI));if(x&&LAYAR.includes(x.layar))s={...kosong(),...x}}catch{}
if(FOTO.includes(s.layar)||s.layar==="contoh")s.layar="daftar"; // memberi izin kamera bisa memuat ulang halaman
if(s.layar==="susun")s.layar="laporan";if(!UMUR[s.usia])s=kosong();
let K,C,SU;const pakaiUsia=()=>{const u=s.usia||"dewasa";K=KATA_UMUR[u];C=k=>isiUmur(k,u);SU=soalUmur(u);document.documentElement.dataset.usia=u;$("kataSetuju").textContent=K.setuju;$("judulDarahTes").textContent=K.darah;$("cara").textContent=K.ketuk;$("judulNama").textContent=K.judulNama;$("labelNama").textContent=K.isiNama;$("bukaLaporan").textContent=K.buka;for(const h of document.querySelectorAll("[data-judul]"))h.textContent=K.judul[h.dataset.judul]};pakaiUsia();
const simpan=()=>{try{sessionStorage.setItem(KUNCI,JSON.stringify(s))}catch{}},tidur=ms=>new Promise(r=>setTimeout(r,ms)),tenang=matchMedia("(prefers-reduced-motion:reduce)").matches;
const li=a=>a.map(t=>`<li>${t}</li>`).join(""),besar=t=>t[0].toUpperCase()+t.slice(1);
// sisi gambar tempat sangkutan membuka, seperti di foto: kelingking tangan kanan ada di kiri
const kiri=j=>j.pola?.arah?(j.pola.arah==="kelingking")===(j.tangan==="kanan"):j.tangan==="kanan";
const untukSeni=()=>Foto.pola().map(j=>({jenis:j.pola?.jenis,kiri:kiri(j)}));
const PAJANG=["lingkaran","sangkutan","lingkaran","sangkutan","busur","lingkaran","sangkutan","sangkutan","lingkaran","busur"].map((jenis,i)=>({jenis,kiri:i%2>0}));
const polaMotif=()=>Foto.pola().some(j=>j.pola?.jenis)?untukSeni():PAJANG;

const isi={awal(){Emas.besar($("motifAwal"),{kelas:"lingkaran"})},tes,nama(){Emas.kartu($("motifNama"),polaMotif(),null);$("isiNama").value=s.nama;ketikNama()},laporan,petunjuk:()=>petunjuk(),darahTes(){for(const b of $("pilihDarah").children)b.setAttribute("aria-pressed",s.darah===b.dataset.d)}};
function buka(l,fokus){putar++;if(!FOTO.includes(l)){Foto.tutup();Foto.layar(l)}s.layar=l;for(const x of LAYAR)$(x).hidden=x!==l;
 isi[l]?.();simpan();scrollTo(0,0);if(fokus)({tes:$("tanya"),darahTes:$("judulDarahTes"),nama:$("judulNama"),laporan:$("namaKarakter")})[l]?.focus({preventScroll:true})}
Foto.aturPindah(l=>buka(l));

// ---- sidik jari contoh ----
$("pakaiContoh").onclick=async()=>{buka("contoh");const p=putar;$("deret").innerHTML="<i></i>".repeat(10);
 try{const ok=await Foto.contoh(async(j,pola,i)=>{if(p!==putar)return false;$("bacaFoto").src=`contoh/${i}.jpg`;$("bacaJari").textContent=j.nama;$("bacaPola").textContent="Membaca…";$("bacaEmas").innerHTML=svgPola(pola.jenis,!kiri({...j,pola}),true);for(const e of[$("bacaEmas"),document.querySelector("#baca i")]){e.style.animation="none";e.offsetWidth;e.style.animation=""}await tidur(tenang?150:330);if(p!==putar)return false;$("bacaPola").textContent=Foto.namaPola(pola);$("deret").children[i].className="sudah";await tidur(tenang?250:420);return p===putar});
  if(ok&&p===putar){buka("daftar");Foto.daftar()}}
 catch{if(p===putar){buka("izin");$("salah").textContent="Gambar contoh gagal dimuat. Coba lagi."}}};
$("batalContoh").onclick=()=>buka("izin");

// ---- tes ----
const KATA=["sangat condong ke pernyataan pertama","agak condong ke pernyataan pertama","di tengah","agak condong ke pernyataan kedua","sangat condong ke pernyataan kedua"];
const soal=(p,j)=>`<button class="sisi" data-k="0">${p[0]}</button><div class="titik">${KATA.map((k,n)=>`<button data-k="${n}" aria-label="${k}"${j===n?' class="ini" aria-pressed="true"':""}></button>`).join("")}</div><button class="sisi" data-k="4">${p[1]}</button>`;
// petunjuk dengan satu soal latihan; tidak disimpan dan tidak masuk hitungan
const arti=n=>{const[,a,b,o]=K.coba,x=a.toLowerCase(),y=b.toLowerCase();return`Artinya: ${o} ${["sangat suka "+x,"agak lebih suka "+x,"suka keduanya, sama saja","agak lebih suka "+y,"sangat suka "+y][n]}.`};
function petunjuk(){$("caraTes").innerHTML=li(K.cara);$("tanyaLatihan").textContent=K.coba[0];$("latihan").innerHTML=soal(K.coba.slice(1,3));$("artiLatihan").textContent="Ketuk salah satu bulatan.";$("mulaiTes").textContent=s.jawab.length?"Kembali ke pertanyaan":"Mulai 8 pertanyaan"}
$("latihan").onclick=e=>{const b=e.target.closest("button");if(!b)return;for(const x of $("latihan").querySelectorAll("button"))x.classList.toggle("ini",x.dataset.k===b.dataset.k);$("artiLatihan").textContent=arti(b.dataset.k)};
$("mulaiTes").onclick=()=>buka("tes",true);$("petunjukMundur").onclick=()=>buka(s.jawab.length?"tes":"daftar");$("bantuan").onclick=()=>{if(!kunci)buka("petunjuk")};
function tes(){const i=s.posisi,q=SU[i];$("maju").innerHTML=SOAL.map((_,n)=>`<i${n<=i?' class="sudah"':""}></i>`).join("");$("maju").setAttribute("aria-valuenow",i+1);
 $("tanya").textContent=q.t;$("cara").style.visibility=i?"hidden":"visible";
 const pm=polaMotif()[i];$("pilihan").innerHTML=`<div class="bayang">${svgPola(pm.jenis||"sangkutan",!pm.kiri,true)}</div>`+soal(q.p,s.jawab[i]);
 $("pilihan").parentNode.style.setProperty("--sisa",BANYAK-1-i);const a=$("pilihan");a.style.animation="none";a.offsetWidth;a.style.animation=""}
$("pilihan").onclick=e=>{const b=e.target.closest("button");if(!b||kunci)return;kunci=true;const k=+b.dataset.k,i=s.posisi;s.jawab[i]=k;
 for(const x of $("pilihan").querySelectorAll("button"))x.classList.toggle("ini",+x.dataset.k===k);try{navigator.vibrate?.(10)}catch{}
 $("pilihan").classList.add("pergi");setTimeout(()=>{kunci=false;$("pilihan").classList.remove("pergi");if(s.layar!=="tes")return;if(i===BANYAK-1)buka("darahTes",true);else{s.posisi++;buka("tes",true)}},tenang?120:420)};
$("mundur").onclick=()=>{if(kunci)return;if(s.posisi){s.posisi--;buka("tes",true)}else buka("petunjuk")};
const ketikNama=()=>$("contohNama").textContent=$("isiNama").value.trim()||"\u00a0";$("isiNama").oninput=ketikNama;
$("formNama").onsubmit=async e=>{e.preventDefault();$("isiNama").blur();s.nama=$("isiNama").value.trim().replace(/\s+/g," ");const c=C(hasil().kode);$("susun").classList.remove("jadi");$("susunNama").textContent=s.nama||"\u00a0";$("susunKarakter").textContent=c.n;$("susunKelompok").textContent=c.r;$("susunKata").textContent=K.susun;
 buka("susun");Emas.kartu($("motifSusun"),polaMotif(),hasil().kode,true);const p=putar;await tidur(tenang?200:3000);if(p!==putar)return;$("susun").classList.add("jadi");$("susunKata").textContent="";await tidur(tenang?200:1900);if(p===putar){s.layarAkhir="laporan";buka("laporan",true)}};

// ---- hitungan: hanya jari yang polanya terbaca atau dicocokkan sendiri ----
const jariDinilai=()=>Foto.pola().filter(j=>j.pola?.jenis).map(j=>({no:j.no,jenis:j.pola.jenis,arah:j.pola.arah})),hasil=()=>hitung(s.jawab,jariDinilai(),s.darah);
const persen=v=>`${(v*100).toFixed(1).replace(/\.0$/,"").replace(".",",")}%`;
function asal(r){const n=jariDinilai().length,b=r.bobot,contoh=Foto.adaContoh(),g=DARAH[s.darah]?s.darah:"";
 $("ketAsal").textContent=(!n&&!g?"Hasil ini 100% dari 8 jawaban, karena pola jari dan golongan darah tidak diisi.":`Hasil ini gabungan 8 jawaban${n?` dan ${n===10?"pola sepuluh jari":`pola ${n} jari`}`:""}${g?" serta golongan darah":""}.`)+(n<10||!g?n||g?" Rumus lengkapnya 60% jawaban, 30% jari, 10% golongan darah. Bagian yang kosong dibagi ke yang terisi.":"":"");
 $("porsi").innerHTML=[[b.tes,"jawaban"],[b.jari,"pola jari"],[b.darah,"darah"]].filter(x=>x[0]).map(([v,k])=>`<i style="flex:${Math.max(v,.2)}"><b>${persen(Math.round(v*100)/100)}</b> ${k}</i>`).join("");
 $("ketDarah").hidden=!g;if(g)$("ketDarah").textContent=`Golongan darah ${g} dianggap ${DARAH[g]} menurut gagasan populer dari Jepang.${r.kode!==r.tanpaDarah?` Di laporan ini ia menggeser hasil dari ${ISI[r.tanpaDarah].n}.`:" Di laporan ini ia tidak mengubah hasil."}`;
 $("sumbu").innerHTML=[["Konkret","Visioner"],["Analitis","Relasional"],["Ke dalam","Ke luar"]].map(([x,y],i)=>`<div role="img" aria-label="${Math.abs(r.z[i])<.05?`Seimbang antara ${x} dan ${y}`:`Condong ke ${r.z[i]>0?x:y}`}"><span><b${r.z[i]>=.05?"":' class="redup"'}>${x}</b><b${r.z[i]<=-.05?"":' class="redup"'}>${y}</b></span><i><u style="left:${50-r.z[i]*48}%"></u></i></div>`).join("");
 $("tanpaJari").hidden=!n&&!g;$("tanpaJari").textContent=(r.kode===r.hanyaTes?`Dari jawaban saja, hasilnya sama: ${ISI[r.kode].n}.`:`Dari jawaban saja, hasilnya ${ISI[r.hanyaTes].n}. ${n&&g?"Pola jari dan golongan darah":n?"Pola jari":"Golongan darah"} menggesernya ke ${ISI[r.kode].n}, jadi baca keduanya.`)+(contoh?" Pola jarinya masih contoh, bukan jari asli.":"")}

// ---- laporan ----
function laporan(){if(s.jawab.length<BANYAK){s.posisi=s.jawab.length;return buka("tes")}
 const r=hasil(),k=r.kode,c=C(k);$("catatanUmur").hidden=!K.catatan;$("catatanUmur").textContent=K.catatan;$("lambangKecil").innerHTML=Emas.svg("lambang"+k,false);$("maknaLambang").textContent=MAKNA[k];
 Emas.kartu($("motifSampul"),polaMotif(),k);$("kelompok").textContent=c.r;$("untuk").textContent=K.kartu(s.nama);$("namaKarakter").textContent=c.n;$("slogan").textContent=c.t;
 $("inti").textContent=c.inti;$("tabel").innerHTML=[["Kelompok",c.r],["Kata kunci",c.kunci.map((x,i)=>i?x.toLowerCase():x).join(", ")],["Cara belajar",c.belajar[1][0]],["Penyemangat",c.gerak],[K.cocok,c.kerja[0].slice(0,3).map((x,i)=>i?x[0].toLowerCase()+x.slice(1):x).join(", ")],["Perlu dijaga",c.jaga[0][0]]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
 peta();asal(r);
 $("kuat").innerHTML=c.kuat.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join("");
 $("jaga").innerHTML=c.jaga.map(([a,b])=>`<div><h3>${a}</h3><p><small>Coba ini:</small> ${b}</p></div>`).join("");
 $("belajar").textContent=c.belajar[0];$("langkah").innerHTML=li(c.belajar[1]);$("kerja").innerHTML=li(c.kerja[0]);$("suasana").textContent=c.kerja[1];$("relasi").textContent=c.relasi[0];$("dekat").textContent=c.relasi[1];$("tips").innerHTML=li(c.tips);
 $("ketAhli").textContent=`Untuk ${c.n}, ini yang menarik dibahas bersama orang terdekat:`;$("bahas").innerHTML=li(c.bahas);
 const pesanWa=K.pesan(s.nama,c.n);$("isiPesan").textContent=pesanWa;$("contohPesan").hidden=true;
 $("kontak").hidden=!NOMOR_AHLI;if(NOMOR_AHLI)$("konsul").href=`https://wa.me/${NOMOR_AHLI}?text=${encodeURIComponent(pesanWa)}`;else{$("konsul").removeAttribute("href");$("konsul").tabIndex=0}
 $("disclaimer").open=false;$("catatan").textContent=`Disusun ${s.nama?"untuk "+s.nama+" ":""}pada ${new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})} dari 8 jawaban${jariDinilai().length?`, ${jariDinilai().length} pola jari`:""}${DARAH[s.darah]?", dan golongan darah":""}. Kelompok usia ${UMUR[s.usia].nama.toLowerCase()}. Untuk mengenal diri, bukan diagnosis psikologis dan bukan penentu masa depan.`;yakin=false;$("ulang").textContent="Mulai lagi dari awal"}
const TINGGI=["150px","186px","202px","190px","162px"]; // jempol sampai kelingking
function peta(){const p=Foto.pola(),ada=p.some(j=>j.ada),contoh=Foto.adaContoh(),n={};for(const j of p)if(j.pola?.jenis)n[j.pola.jenis]=(n[j.pola.jenis]||0)+1;
 $("ketPeta").textContent=!ada?"Jarinya belum difoto. Pola di kartu hanya contoh.":contoh?"Contoh dari sidik jari buatan komputer, bukan jari asli. Kartunya disusun dari sepuluh pola ini. Gambarnya melambangkan jenis pola, bukan salinan sidik jari.":`Pola garis yang terbaca dari foto ${K.jari}. Fotonya sudah dihapus. Kartunya disusun dari sepuluh pola ini. Gambarnya melambangkan jenis pola, bukan salinan sidik jari.`;
 $("tangan2").innerHTML=!ada?"":["kanan","kiri"].map(t=>{const a=p.filter(j=>j.tangan===t);if(t==="kanan")a.reverse();return`<h3>Tangan ${t}</h3><div class="tgn">${a.map(j=>`<div style="--t:${TINGGI[j.no]}">${svgPola(j.pola?.jenis,!kiri(j))}<b>${besar(j.pendek)}</b>${!j.ada?"Belum":j.pola?.jenis?besar(j.pola.jenis)+(j.pola.oleh!=="hp"?" *":""):"Belum terbaca"}</div>`).join("")}</div>`}).join("")+(p.some(j=>j.pola?.jenis&&j.pola.oleh!=="hp")?'<p class="kecil">* tebakan HP atau dipilih sendiri</p>':"");
 $("jumlah").innerHTML=Object.keys(POLA_KET).filter(j=>n[j]).map(j=>`<li><strong>${n[j]}</strong><span><b>${besar(j)}</b>${POLA_KET[j]}</span></li>`).join("");$("jumlah").hidden=!ada}

// ---- sampul untuk dibagikan ----
let berkas=null,unduh=null;
async function kartu(){const c=ISI[hasil().kode],W=1080,H=1350,k=Object.assign(document.createElement("canvas"),{width:W,height:H}),x=k.getContext("2d");
 await Promise.all([document.fonts?.load("90px Marcellus"),document.fonts?.load("400 40px Figtree")]).catch(()=>{});
 let g=x.createRadialGradient(540,120,40,540,300,1100);g.addColorStop(0,"#2a2118");g.addColorStop(.5,"#0d0b0b");g.addColorStop(1,"#050405");x.fillStyle=g;x.fillRect(0,0,W,H);
 const X=130,Y=95,L=820,T=1160;x.save();x.shadowColor="rgba(0,0,0,.8)";x.shadowBlur=70;x.shadowOffsetY=40;x.fillStyle="#0c0b0c";x.beginPath();x.roundRect(X,Y,L,T,54);x.fill();x.restore();
 g=x.createLinearGradient(X,Y,X+L,Y+T);g.addColorStop(0,"#2b2624");g.addColorStop(.32,"#121011");g.addColorStop(.6,"#0b0a0b");g.addColorStop(1,"#1c1817");x.fillStyle=g;x.beginPath();x.roundRect(X,Y,L,T,54);x.fill();
 g=x.createLinearGradient(X,Y,X+L,Y+T);g.addColorStop(0,"#f3dfb0");g.addColorStop(.3,"#7d5f33");g.addColorStop(.65,"#3a2c19");g.addColorStop(1,"#c39a59");x.strokeStyle=g;x.lineWidth=2.5;x.stroke();
 x.fillStyle="#f0dfba";x.font="44px Marcellus,serif";x.fillText("KenalAku",X+64,Y+104);x.save();x.translate(X+42,Y+140);x.scale(2.3,2.3);Emas.lambang(x,hasil().kode,[.32,.12],1);Emas.sepuluh(x,polaMotif(),[.32,.3],()=>1);x.restore();
 const kata=c.n.split(" ");let u=92;do{x.font=`${u}px Marcellus,serif`;u-=4}while(Math.max(...kata.map(w=>x.measureText(w).width))>L-128);
 x.fillStyle="#efe7d8";x.font="44px Figtree,sans-serif";x.fillText(K.kartu(s.nama),X+64,Y+858,L-128);
 g=x.createLinearGradient(X,Y+860,X+L*.8,Y+1080);g.addColorStop(0,"#fbeecb");g.addColorStop(.45,"#cfa562");g.addColorStop(.75,"#f1dba9");g.addColorStop(1,"#a67c40");x.fillStyle=g;x.font=`${u+4}px Marcellus,serif`;kata.forEach((w,i)=>x.fillText(w,X+64,Y+952+i*(u+2)));
 x.fillStyle="#c9bda6";x.font="36px Figtree,sans-serif";x.fillText(c.r,X+64,Y+T-46);
 return new Promise(r=>k.toBlob(r,"image/png"))}
$("bagikan").onclick=async()=>{const b=$("bagikan");b.disabled=true;try{const o=await kartu();berkas=new File([o],"kenalaku.png",{type:"image/png"});if($("kartuGambar").src)URL.revokeObjectURL($("kartuGambar").src);$("kartuGambar").src=URL.createObjectURL(o);$("kirim").textContent=navigator.canShare?.({files:[berkas]})?"Bagikan":"Simpan";$("kartu").hidden=false;$("kirim").focus()}catch{pesan("Gambar belum bisa dibuat. Coba tangkapan layar.")}b.disabled=false};
const pesan=t=>{$("pesan").textContent=t;$("pesan").hidden=false;setTimeout(()=>$("pesan").hidden=true,4000)};
$("kirim").onclick=async()=>{try{if(navigator.canShare?.({files:[berkas]}))return await navigator.share({files:[berkas]});throw 0}catch(e){if(e?.name==="AbortError")return;
 try{if(unduh)return await unduh.save({filename:"kenalaku.png",data:berkas});const a=document.createElement("a");a.href=$("kartuGambar").src;a.download="kenalaku.png";a.click()}catch{pesan("Tekan lama gambarnya untuk menyimpan.")}}};
$("tutup").onclick=()=>{$("kartu").hidden=true;$("bagikan").focus()};document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("kartu").hidden)$("tutup").click()});

// ---- tombol ----
$("pilihPola").innerHTML=[["busur","Busur, seperti bukit"],["sangkutan","Sangkutan, berbelok balik"],["lingkaran","Lingkaran, berputar"]].map(([j,k])=>`<button data-p="${j}">${svgPola(j)}${k}</button>`).join("")+'<button class="b3" data-p="">Tidak tahu, lewati</button>';
$("mulai").onclick=async()=>{await Foto.siap;await Foto.hapus();s=kosong();$("lanjutkan").hidden=true;$("setuju").checked=false;$("salah").textContent="";pakaiUsia();buka("usia")};
$("lanjutkan").onclick=()=>!s.usia?buka("usia"):s.jawab.length>=BANYAK?buka(s.layarAkhir||"darahTes",true):s.jawab.length?buka("tes",true):buka("daftar");
$("izinMundur").onclick=()=>buka("usia");$("usiaMundur").onclick=()=>buka("awal");
$("pilihUsia").innerHTML=Object.entries(UMUR).map(([k,u])=>`<button data-u="${k}"><b>${u.nama}</b><span>${u.ket}</span></button>`).join("");
$("pilihUsia").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(s.usia!==b.dataset.u){s.usia=b.dataset.u;s.jawab=[];s.posisi=0}$("setuju").checked=false;$("salah").textContent="";pakaiUsia();buka("izin")};
$("pilihDarah").innerHTML=["A","B","AB","O",""].map(d=>`<button data-d="${d||"x"}">${d||"Tidak tahu"}</button>`).join("");
$("pilihDarah").onclick=e=>{const b=e.target.closest("button");if(!b)return;s.darah=b.dataset.d;buka("nama",true)};$("darahMundur").onclick=()=>{s.posisi=BANYAK-1;buka("tes",true)};
$("setuju").onchange=()=>$("salah").textContent="";
$("mulaiFoto").onclick=()=>{if(!$("setuju").checked){$("salah").textContent="Centang persetujuannya dulu.";$("setuju").focus();return}Foto.mulai()};
$("keKuis").onclick=()=>buka(s.jawab.length>=BANYAK?"darahTes":s.jawab.length?"tes":"petunjuk",true);
$("disclaimer").ontoggle=e=>{if(e.target.open)e.target.scrollIntoView({block:"nearest"})};$("konsul").onclick=()=>{if(!NOMOR_AHLI)$("contohPesan").hidden=false};$("konsul").onkeydown=e=>{if(!NOMOR_AHLI&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.target.click()}};
$("ulang").onclick=async()=>{if(!yakin){yakin=true;$("ulang").textContent="Ketuk lagi untuk menghapus foto dan laporan ini";return}await Foto.hapus();s=kosong();$("lanjutkan").hidden=true;buka("awal")};
Foto.siap.then(()=>{$("mulai").disabled=false;$("mulai").textContent="Mulai";$("muat").hidden=true;$("lanjutkan").hidden=!(Foto.pola().some(j=>j.ada)||s.jawab.length);if(s.layar==="daftar")Foto.daftar();buka(s.layar)});
}

try{indexedDB.deleteDatabase("kenalaku2-foto")}catch{} // versi lama menyimpan foto mentah di HP
