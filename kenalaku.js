// 9 situasi per usia (A0..A8). Kunci menentukan 4 karakter yang diwakili, urut seperti di BLOK (inti.js).
// Baris pertama = pertanyaan, empat berikutnya = pilihan sesuai urutan karakter di BLOK.
const SOAL={
dewasa:{
A0:["Ada aplikasi baru di HP. Biasanya aku…","Ikuti panduannya langkah demi langkah","Langsung pencet-pencet sambil dipakai","Cari tahu sendiri cara kerjanya","Atur tampilannya sampai pas seleraku"],
A1:["Mau coba jualan online. Yang pertama kulakukan…","Mulai dulu dari barang yang ada","Hitung untung ruginya sampai yakin","Buat target dan bagi tahapannya","Cari barang yang belum banyak dijual"],
A2:["Dapat tugas besar bareng tim. Aku paling suka…","Pegang satu bagian dan mendalaminya","Susun jadwal dan siapa mengerjakan apa","Pikirkan konsep supaya hasilnya istimewa","Bikin semua orang semangat dulu"],
A3:["Keluarga mau liburan. Bagianku biasanya…","Menyusun rute dan anggarannya","Merancang satu momen yang berkesan","Mengusulkan tempat yang belum pernah dikunjungi","Menanyakan keinginan tiap orang"],
A4:["Ada acara warga atau kantor. Aku lebih senang…","Menggarap dekorasi atau sajian dengan serius","Mengusulkan acara yang beda dari biasanya","Mengajak orang ikut dan meramaikan","Membantu apa saja yang sedang kurang"],
A5:["Saat kumpul dengan teman, aku sering…","Melempar topik baru yang bikin penasaran","Bercerita sampai suasana ramai","Menyimak cerita satu orang sampai tuntas","Mengingat kabar dan cerita lama mereka"],
A6:["Teman sedang sedih. Aku cenderung…","Menguatkannya lewat kata-kata","Menemani dan mendengarkan","Diam-diam membereskan hal yang bisa kubantu","Mengajaknya keluar cari suasana"],
A7:["Habis hari yang capek, aku pulih dengan…","Ngobrol dengan orang terdekat","Rebahan santai tanpa rencana","Melakukan kebiasaan yang sama tiap malam","Menyendiri dengan bacaan atau video kesukaan"],
A8:["Belanja bulanan ala aku…","Secukupnya, yang penting semua kebagian","Beli merek yang sudah biasa dipakai","Gerak cepat kalau ada promo","Pakai daftar dan batas uang"]},
remaja:{
A0:["Ada game atau aplikasi baru. Biasanya aku…","Ikuti tutorialnya sampai selesai","Langsung main, belajar sambil jalan","Cari tahu sendiri cara kerjanya","Utak-atik tampilannya sampai keren"],
A1:["Mau cari uang jajan tambahan. Aku mulai dari…","Jual apa yang ada dulu","Hitung modal dan untungnya","Bikin target dan pembagian waktunya","Cari ide yang belum dipakai teman lain"],
A2:["Dapat tugas kelompok. Aku paling suka…","Pegang satu bagian dan mendalaminya","Membagi tugas dan jadwalnya","Memikirkan konsep biar hasilnya beda","Menyemangati biar semua mau ikut"],
A3:["Kelas mau bikin acara jalan-jalan. Aku biasanya…","Menyusun jadwal dan iurannya","Merancang satu momen yang berkesan","Mengusulkan tempat yang belum pernah didatangi","Menanyakan teman-teman maunya apa"],
A4:["Ada pentas atau lomba di sekolah. Aku pilih…","Menggarap desain atau karyanya","Mengusulkan tema yang belum pernah ada","Tampil atau mengajak teman ikut","Membantu bagian mana saja yang kurang"],
A5:["Saat nongkrong, aku sering…","Melempar topik atau tren baru","Bercerita sampai semua ketawa","Menyimak satu teman yang sedang curhat","Mengingat cerita lama yang orang lain lupa"],
A6:["Teman habis dapat nilai jelek. Aku…","Menguatkannya lewat kata-kata","Menemani dan mendengarkan","Meminjamkan catatan tanpa banyak bicara","Mengajaknya main biar lupa sebentar"],
A7:["Pulang sekolah capek, aku pulih dengan…","Chat atau ngobrol dengan teman dekat","Rebahan santai tanpa rencana","Melakukan kebiasaan yang sama tiap sore","Menyendiri dengan video atau bacaan favorit"],
A8:["Uang jajanku biasanya…","Dipakai secukupnya, kadang buat traktir","Untuk jajanan langganan yang itu-itu saja","Dipakai kalau ada yang seru hari itu","Sudah dibagi: jajan, tabungan, keperluan"]},
anak:{
A0:["Dapat mainan baru, anak biasanya…","Minta dicontohkan, lalu menirunya","Langsung memainkannya","Mengamati lama sampai paham cara kerjanya","Memakainya untuk membuat cerita sendiri"],
A1:["Saat main jual-jualan atau permainan baru, anak…","Langsung mulai, aturan belakangan","Banyak bertanya “kenapa begitu?”","Mengatur siapa jadi apa","Mengubah permainannya jadi versi baru"],
A2:["Saat main bersama teman, anak lebih suka…","Sibuk dengan satu hal sampai selesai","Mengatur giliran dan aturan main","Membuat bangunan atau gambar yang detail","Mengajak dan menyemangati temannya"],
A3:["Mau pergi bersama keluarga, anak biasanya…","Bertanya jadwal: ke mana dulu, lalu ke mana","Membayangkan dan menggambar tempatnya","Minta ke tempat yang belum pernah didatangi","Memastikan semua orang ikut"],
A4:["Ada lomba atau pentas, anak lebih senang…","Membuat hiasan atau karya","Mencoba lomba yang belum pernah diikuti","Tampil di depan orang","Membantu guru atau temannya"],
A5:["Saat berkumpul dengan keluarga besar, anak…","Bertanya macam-macam hal baru","Bercerita atau bernyanyi di depan orang","Menempel dan mengobrol dengan satu orang","Mengingat kejadian yang orang lain lupa"],
A6:["Melihat temannya menangis, anak cenderung…","Bilang “jangan sedih, kamu bisa”","Duduk menemani di sampingnya","Memberikan mainan atau makanannya","Mengajaknya bermain lagi"],
A7:["Kalau sedang lelah, anak lebih tenang dengan…","Dipeluk atau diajak mengobrol","Bersantai tanpa diatur-atur","Kebiasaan yang sama, misalnya buku yang sama","Bermain sendiri di sudutnya"],
A8:["Kalau punya uang jajan atau kue, anak…","Membaginya dengan yang ada di dekatnya","Memilih yang itu-itu saja","Langsung menikmatinya saat itu","Menyisihkan sebagian untuk nanti"]},
lansia:{
A0:["Mendapat HP baru dari anak. Biasanya saya…","Mencatat dan mengikuti langkahnya","Langsung mencoba sambil dipakai","Mempelajari sendiri sampai paham","Mengatur foto dan tampilannya sesuai selera"],
A1:["Ingin punya usaha kecil di rumah. Saya mulai dari…","Menjual yang bisa dibuat hari ini","Menghitung modal dan untungnya","Membuat rencana dan pembagian tugas","Mencari usaha yang belum ada di sekitar"],
A2:["Ada kegiatan bersama warga. Saya lebih suka…","Memegang satu urusan sampai tuntas","Menyusun jadwal dan pembagian tugas","Memikirkan bentuk acara yang berkesan","Membangkitkan semangat yang lain"],
A3:["Keluarga besar mau berkumpul. Bagian saya…","Mengatur waktu dan biayanya","Menyiapkan satu sajian atau momen istimewa","Mengusulkan tempat atau acara baru","Menanyakan kabar dan keinginan tiap orang"],
A4:["Di acara pengajian, arisan, atau kerja bakti, saya…","Menggarap sajian atau hiasan dengan teliti","Mengusulkan cara yang berbeda","Mengajak orang-orang ikut serta","Membantu apa saja yang masih kurang"],
A5:["Saat mengobrol dengan teman lama, saya sering…","Membahas hal baru yang sedang ramai","Bercerita sampai suasana hidup","Mendengarkan ceritanya sampai selesai","Mengenang kejadian dulu dengan rinci"],
A6:["Tetangga sedang kesusahan. Saya cenderung…","Memberi kata-kata yang menguatkan","Datang dan mendengarkan","Mengantar makanan atau bantuan tanpa banyak bicara","Mengajaknya beraktivitas supaya terhibur"],
A7:["Waktu istirahat yang paling enak…","Mengobrol dengan keluarga","Bersantai saja mengikuti suasana","Menjalani kebiasaan yang sama tiap hari","Membaca atau menonton sendiri dengan tenang"],
A8:["Soal belanja, saya biasanya…","Secukupnya, asal semua kebagian","Memilih yang sudah lama dipercaya","Mampir dan membeli yang kelihatan bagus","Memakai catatan dan batas uang"]}};

// 9 karakter KenalAku. {K}/{k} diganti sebutan menurut usia. Teks buatan sendiri.
// akhir: kalimat untuk pertanyaan 10 sampai 12. Per usia: [cara belajar, kegiatan/bidang, langkah kecil].
const KARAKTER=[
{n:"Penjaga Ritme",w:"#f7c948",t:"Telaten hari ini, tenang besok.",
i:"{K} nyaman saat hari berjalan teratur. Kebiasaan kecil yang diulang adalah sumber tenaga {k}, dan hal yang orang lain lupa sering masih {k} ingat.",
kuat:["Telaten dan bisa diandalkan","Ingat hal-hal kecil","Tahan mengulang sampai mahir"],jaga:["Mudah gelisah kalau mendadak berubah","Cenderung menunda mencoba cara baru","Bisa lupa istirahat karena ingin semua beres"],
akhir:["Tenang kalau harinya teratur dan jelas","Telaten, tidak gampang lupa","Sering mengingatkan hal kecil yang terlewat"],
anak:["Pakai jam belajar yang sama, contoh nyata, dan ulangi sedikit-sedikit.","Menyusun balok, berkebun, menghafal lagu, olahraga dengan gerakan berulang.","Buat papan kegiatan bergambar, lalu biarkan anak mencentangnya sendiri."],
remaja:["Cicil 20 menit tiap hari, tulis ringkasan, lalu kerjakan contoh soal yang mirip.","Akuntansi, keperawatan, administrasi, tata boga, olahraga.","Pilih satu kebiasaan belajar dan jaga selama tujuh hari."],
dewasa:["Ikuti tutorial bertahap, catat langkahnya, dan praktikkan di jam yang sama.","Keuangan, administrasi, produksi, layanan kesehatan, usaha dengan pesanan rutin.","Coba satu cara baru minggu ini, cukup untuk satu urusan kecil."],
lansia:["Catat langkahnya di buku kecil dan ulangi pada jam yang sama.","Berkebun, mengurus catatan kas warga, merawat resep dan cerita keluarga.","Rekam satu cerita atau resep lama untuk anak cucu."]},
{n:"Penangkap Momen",w:"#ff9d76",t:"Lihat peluang, langsung jalan.",
i:"{K} paling hidup saat bergerak. Daripada lama membahas, {k} memilih mencoba dulu lalu memperbaiki sambil jalan.",
kuat:["Cepat bertindak","Peka melihat peluang di depan mata","Membawa suasana seru"],jaga:["Mudah bosan kalau prosesnya panjang","Kadang memutuskan sebelum melihat semua sisi","Pengeluaran bisa ikut spontan"],
akhir:["Lebih suka mencoba langsung daripada lama membahas","Gesit, selalu siap jalan","Paling cepat bergerak saat ada kesempatan"],
anak:["Belajar sambil bergerak: hitung lompatan, eja sambil main lempar bola.","Olahraga, menari, masak bersama, permainan di luar rumah.","Selipkan jeda gerak lima menit di antara dua kegiatan duduk."],
remaja:["Belajar lewat praktik dan kuis cepat, dengan jeda pendek.","Olahraga, pariwisata, pemasaran, pembuatan konten, kuliner.","Selesaikan satu hal yang tertunda sebelum memulai yang baru."],
dewasa:["Belajar sambil mengerjakan. Tonton video pendek lalu langsung tiru.","Penjualan, jualan online, acara, kuliner, pekerjaan lapangan.","Beri jeda satu malam sebelum membeli atau mengiyakan hal besar."],
lansia:["Langsung praktik ditemani, sebentar saja tetapi sering.","Jalan pagi bersama, warung kecil, kegiatan warga, wisata dekat rumah.","Ajak satu teman berjalan santai minggu ini."]},
{n:"Penyelam Fokus",w:"#8cc7ef",t:"Satu hal, sampai ke dasarnya.",
i:"{K} senang memahami sesuatu sampai tuntas. Ruang tenang membuat pikiran {k} tajam, dan alasan yang jelas lebih penting daripada ramai-ramai.",
kuat:["Tahan berkonsentrasi lama","Berpikir runtut dan teliti","Mandiri mencari jawaban"],jaga:["Bisa terlihat menjauh padahal sedang berpikir","Terlalu lama menunggu sampai yakin","Kritiknya kadang terdengar tajam"],
akhir:["Senang mendalami satu hal sampai benar-benar paham","Tenang, kalau bicara ada alasannya","Betah sendirian kalau sedang asyik"],
anak:["Beri waktu tenang dan jawab pertanyaan “kenapa” dengan contoh.","Teka-teki, percobaan sederhana, merakit, membaca topik kesukaan.","Sediakan satu sudut tenang yang boleh dipakai tanpa gangguan."],
remaja:["Pahami alasannya dulu, matikan notifikasi, lalu jelaskan ulang dengan kata sendiri.","Sains, matematika, pemrograman, farmasi, teknik.","Ceritakan satu hal yang sedang kamu dalami ke seorang teman."],
dewasa:["Pilih satu topik, sediakan waktu tanpa gangguan, dan kumpulkan pertanyaan.","Analisis data, teknologi, riset, pajak, pekerjaan teknis.","Kabari orang rumah saat butuh waktu sendiri, supaya tidak salah paham."],
lansia:["Baca atau tonton pelan-pelan, satu topik sampai jelas.","Membaca, catur, memperbaiki barang, menjadi tempat bertanya.","Bagikan satu pengetahuan Anda kepada orang yang lebih muda."]},
{n:"Penyusun Strategi",w:"#beb8f5",t:"Tujuan jelas, langkah jelas.",
i:"{K} cepat melihat urutan: apa dulu, siapa mengerjakan apa, kapan selesai. Urusan yang ruwet jadi terasa ringan setelah {k} susun.",
kuat:["Pandai membagi tugas","Memutuskan dengan pertimbangan","Menjaga pekerjaan sampai selesai"],jaga:["Bisa terkesan mengatur","Sulit santai kalau target belum tercapai","Perasaan orang kadang terlewat"],
akhir:["Lega kalau tujuan dan langkahnya sudah jelas","Pandai mengatur, tahu harus mulai dari mana","Suka membuat daftar dan urutan"],
anak:["Beri tujuan kecil, urutan langkah, dan tanda selesai yang bisa dilihat.","Permainan papan, menyusun jadwal, jadi ketua regu kecil.","Ajak anak merencanakan satu acara keluarga sederhana."],
remaja:["Buat target mingguan, pecah jadi tugas kecil, lalu cek hasilnya.","Manajemen, hukum, teknik industri, ekonomi, organisasi sekolah.","Tanyakan pendapat dua teman sebelum membagi tugas."],
dewasa:["Mulai dari gambaran besar, lalu buat daftar langkah dan tenggat.","Pengelolaan usaha, proyek, operasional, keuangan, logistik.","Sisihkan satu waktu tanpa target untuk keluarga."],
lansia:["Minta gambaran besarnya dulu, lalu ikuti daftar langkahnya.","Pengurus warga, penasihat usaha keluarga, panitia acara.","Serahkan satu urusan kepada yang muda, lalu dampingi dari jauh."]},
{n:"Perajin Ide",w:"#f5a3c0",t:"Pelan dibuat, lama diingat.",
i:"Di kepala {k} selalu ada gambaran yang ingin diwujudkan. {K} betah mengulik karya sampai rasanya pas dan punya ciri sendiri.",
kuat:["Punya gagasan yang khas","Peduli mutu dan keindahan","Sabar mengolah karya"],jaga:["Sulit merasa cukup bagus","Lama memulai karena menunggu ide sempurna","Mudah kecil hati saat karyanya dikritik"],
akhir:["Betah mengulik sesuatu sampai hasilnya pas","Hasil buatannya punya ciri sendiri","Banyak gambaran indah di kepalanya"],
anak:["Pakai gambar, cerita, dan bahan yang boleh dibentuk sendiri.","Menggambar, merakit, membuat cerita, musik, kerajinan.","Pajang satu karyanya dan tanyakan cerita di baliknya."],
remaja:["Ubah catatan jadi gambar, peta pikiran, atau video buatan sendiri.","Desain, arsitektur, penulisan, animasi, tata busana.","Tunjukkan satu karya yang menurutmu belum sempurna."],
dewasa:["Pelajari contoh bagus, lalu buat versi sendiri sebagai latihan.","Desain, kerajinan, kuliner khas, penulisan, fotografi produk.","Tetapkan batas waktu, lalu anggap karya itu selesai."],
lansia:["Belajar lewat contoh karya, lalu membuat dengan gaya sendiri.","Kerajinan, menjahit, berkebun hias, menulis kisah hidup.","Buat satu benda kecil sebagai hadiah untuk keluarga."]},
{n:"Pembuka Jalan",w:"#8fd6c4",t:"Selalu ada cara yang belum dicoba.",
i:"{K} mudah penasaran dan cepat menghubungkan satu ide dengan ide lain. Saat orang lain melihat jalan buntu, {k} mulai bertanya “bagaimana kalau…?”",
kuat:["Kaya ide dan sudut pandang","Berani mencoba hal baru","Cepat menangkap arah perubahan"],jaga:["Banyak memulai, sedikit yang selesai","Cepat bosan pada hal rutin","Idenya kadang sulit diikuti orang lain"],
akhir:["Penasaran dengan cara dan hal yang belum pernah dicoba","Ada saja ide barunya","Cepat bosan dengan cara yang itu-itu saja"],
anak:["Ganti-ganti cara dan beri pertanyaan “bagaimana kalau…?”.","Bermain peran, percobaan, menjelajah tempat baru, membuat permainan.","Simpan ide-idenya di satu kotak, lalu pilih satu untuk diselesaikan."],
remaja:["Hubungkan pelajaran dengan hal yang sedang ramai, lalu cari contoh lain.","Komunikasi, bisnis, desain produk, teknologi, film.","Pilih satu ide dan selesaikan versi paling sederhananya."],
dewasa:["Jelajahi banyak contoh, lalu gabungkan dua ide jadi satu percobaan kecil.","Pengembangan usaha, pemasaran, konten, produk baru, pelatihan.","Cari satu rekan yang telaten untuk menemani menyelesaikan idemu."],
lansia:["Pilih topik yang beragam dan coba satu hal baru tiap minggu.","Komunitas hobi baru, wisata, mencoba resep, menjadi teman diskusi.","Minta cucu atau tetangga menunjukkan satu hal yang sedang ramai."]},
{n:"Penyala Semangat",w:"#ff8d80",t:"Kata-katanya bikin orang bergerak.",
i:"{K} percaya sesuatu yang baik perlu disuarakan. Saat {k} bicara dari hati, orang di sekitar ikut terdorong untuk melangkah.",
kuat:["Mudah menggerakkan orang","Berani menyuarakan yang diyakini","Menularkan harapan"],jaga:["Mudah kecewa kalau tidak ditanggapi","Bisa terbawa perasaan saat memutuskan","Kadang lupa memberi giliran bicara"],
akhir:["Ingin orang-orang ikut tergerak dan percaya diri","Kalau dia bicara, semua jadi semangat","Berani bicara demi hal yang diyakini"],
anak:["Belajar lewat cerita, lagu, dan kesempatan menjelaskan di depan keluarga.","Bercerita, menyanyi, drama, jadi pemimpin barisan.","Beri giliran bercerita, lalu ajak anak mendengar giliran orang lain."],
remaja:["Pelajari, lalu ajarkan lagi ke teman atau rekam penjelasanmu.","Komunikasi, pendidikan, hubungan masyarakat, seni peran, kepemimpinan.","Tanya satu teman pendiam apa pendapatnya."],
dewasa:["Belajar dalam kelompok, lalu bagikan ulang dengan bahasamu sendiri.","Mengajar, pelatihan, pemasaran, organisasi sosial, pembawa acara.","Tunda keputusan penting sampai perasaan sudah lebih tenang."],
lansia:["Belajar sambil berdiskusi, lalu ceritakan kembali kepada orang lain.","Pembicara warga, pembina kelompok, pendongeng untuk cucu.","Kirim satu pesan penyemangat yang khusus untuk satu orang."]},
{n:"Pendengar Hangat",w:"#ecc39b",t:"Hadir penuh untuk satu orang.",
i:"{K} cepat menangkap perasaan orang, bahkan yang tidak diucapkan. Banyak orang merasa aman bercerita karena {k} hadir tanpa terburu-buru.",
kuat:["Peka membaca perasaan","Sabar mendampingi","Menjaga hubungan tetap dekat"],jaga:["Sulit berkata tidak","Ikut lelah memikul masalah orang","Menyimpan perasaan sendiri terlalu lama"],
akhir:["Senang kalau orang terdekat merasa dimengerti","Enak diajak bicara dari hati ke hati","Cepat tahu kalau ada yang sedang sedih"],
anak:["Belajar ditemani, dengan suara lembut dan pujian atas usahanya.","Merawat tanaman atau hewan, main peran keluarga, membantu adik.","Tanyakan perasaannya hari ini, lalu dengarkan tanpa buru-buru memberi nasihat."],
remaja:["Belajar berdua atau bertiga, saling menjelaskan bergantian.","Psikologi, keguruan, keperawatan, pekerjaan sosial, layanan pelanggan.","Latihan bilang “aku belum bisa” untuk satu permintaan."],
dewasa:["Cari mentor atau teman belajar yang bisa diajak bertanya.","Layanan pelanggan, pendidikan, perawatan, sumber daya manusia, pendampingan.","Sisihkan satu jam minggu ini hanya untuk diri sendiri."],
lansia:["Belajar bersama orang yang sabar dan akrab.","Teman curhat keluarga, kegiatan sosial, mendampingi cucu belajar.","Ceritakan juga perasaan Anda kepada orang yang dipercaya."]},
{n:"Penyejuk Suasana",w:"#aedba4",t:"Kalau ada dia, semua lebih ringan.",
i:"{K} luwes dan tidak suka memperbesar masalah. Saat orang lain tegang, {k} mencari titik temu atau langsung mengulurkan tangan.",
kuat:["Mudah menyesuaikan diri","Pandai mencari jalan tengah","Ringan tangan membantu"],jaga:["Menghindari pembicaraan yang sulit","Terlalu banyak mengiyakan","Urusan sendiri bisa tertunda"],
akhir:["Senang kalau semua rukun dan tidak dibuat ribet","Ringan tangan, bikin suasana adem","Memilih mengalah supaya tetap akur"],
anak:["Suasana santai, tugas pendek, dan kebebasan memilih urutannya.","Main kelompok, membantu di dapur, musik santai, kegiatan alam.","Beri dua pilihan dan biarkan anak memutuskan sendiri."],
remaja:["Gabungkan beberapa cara: tonton, coba, lalu ngobrol dengan teman.","Pariwisata, layanan masyarakat, kesehatan, kuliner, kegiatan alam.","Sampaikan satu keinginanmu sendiri saat teman-teman memilih."],
dewasa:["Belajar santai dari beberapa sumber, sedikit demi sedikit.","Layanan, koordinasi warga, usaha keluarga, perhotelan, kegiatan sosial.","Dahulukan satu urusan sendiri sebelum membantu yang lain."],
lansia:["Belajar santai sambil mengobrol, tanpa target yang berat.","Penengah keluarga, kegiatan ibadah dan sosial, kebun bersama.","Katakan satu hal yang Anda inginkan minggu ini."]}];

// Gambar 9 karakter, buatan sendiri: benda sehari-hari berwajah sederhana.
const muka=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-15" r="4.5" fill="#2b1233"/><circle cx="15" r="4.5" fill="#2b1233"/><path d="M-9 11Q0 21 9 11" fill="none" stroke="#2b1233" stroke-width="4.5" stroke-linecap="round"/></g>`;
const kaki=(x,y)=>`<path d="M${x-18} ${y}v14m36-14v14" stroke="#2b1233" stroke-width="7" stroke-linecap="round"/>`;
const GAMBAR=[
// jam weker
`${kaki(100,162)}<circle cx="62" cy="50" r="20" fill="#c92a19"/><circle cx="138" cy="50" r="20" fill="#c92a19"/><circle cx="100" cy="108" r="60" fill="#c92a19"/><path d="M142 65a60 60 0 0 1-84 86 60 60 0 0 0 84-86" fill="#9d1c10"/><circle cx="100" cy="108" r="45" fill="#fff6ea"/><path d="M100 68v8m40 32h-8m-64 0h-8M100 92l12-13" stroke="#2b1233" stroke-width="5" stroke-linecap="round"/>${muka(100,112)}`,
// layang-layang
`<path d="M100 154q-26 10-6 22t-14 18" fill="none" stroke="#2b1233" stroke-width="5" stroke-linecap="round"/><path d="M100 18 160 82 100 158 40 82z" fill="#2f5fc4"/><path d="M100 18 160 82 100 158z" fill="#214794"/><path d="M100 18 160 82H40z" fill="#fff6ea"/><path d="M100 18 160 82h-60z" fill="#f3dcc8"/><path d="m80 176-20-10v18zm12 0 16-10v18z" fill="#c92a19"/><g transform="translate(0 -4)"><circle cx="85" cy="70" r="4.5" fill="#2b1233"/><circle cx="115" cy="70" r="4.5" fill="#2b1233"/></g><path d="M88 94q12 14 24 0" fill="none" stroke="#fff6ea" stroke-width="5" stroke-linecap="round"/>`,
// helm selam
`<path d="M44 158h112l10 26H34z" fill="#b3701c"/><circle cx="100" cy="98" r="66" fill="#e9a23b"/><path d="M146 50a66 66 0 0 1-92 95 66 66 0 0 0 92-95" fill="#c47f22"/><rect x="24" y="82" width="16" height="36" rx="8" fill="#b3701c"/><rect x="160" y="82" width="16" height="36" rx="8" fill="#b3701c"/><circle cx="100" cy="100" r="44" fill="#2b1233"/><circle cx="100" cy="100" r="36" fill="#e6f6ff"/>${muka(100,97)}<path d="M76 82q8-10 18-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>`,
// susunan balok
`<rect x="30" y="126" width="66" height="52" rx="8" fill="#c92a19"/><rect x="104" y="126" width="66" height="52" rx="8" fill="#f7c948"/><rect x="54" y="60" width="92" height="60" rx="10" fill="#2f5fc4"/><path d="M130 60h6a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10h-6z" fill="#214794"/><path d="M100 16 132 54H68z" fill="#fff6ea"/><path d="M100 16 132 54h-32z" fill="#f3dcc8"/><g fill="#fff6ea"><circle cx="83" cy="84" r="5"/><circle cx="113" cy="84" r="5"/></g><path d="M88 97q10 11 20 0" fill="none" stroke="#fff6ea" stroke-width="5" stroke-linecap="round"/>`,
// pensil
`<path d="M34 178q40-20 72-4t60-8" fill="none" stroke="#c92a19" stroke-width="7" stroke-linecap="round"/><g transform="rotate(14 100 90)"><path d="M68 40h64v84l-32 48-32-48z" fill="#fff0d6"/><path d="M68 40h64v84H68z" fill="#17806d"/><path d="M110 40h22v84h-22z" fill="#0f5f50"/><path d="m89 155 11 17 11-17z" fill="#2b1233"/><rect x="68" y="22" width="64" height="22" rx="10" fill="#c92a19"/><rect x="68" y="38" width="64" height="9" fill="#f7c948"/><g fill="#fff6ea"><circle cx="86" cy="78" r="5"/><circle cx="114" cy="78" r="5"/></g><path d="M91 92q9 11 18 0" fill="none" stroke="#fff6ea" stroke-width="5" stroke-linecap="round"/></g>`,
// perahu kertas
`<path d="M100 26v66" stroke="#2b1233" stroke-width="6" stroke-linecap="round"/><path d="m103 28 40 15-40 15z" fill="#c92a19"/><path d="M100 62 142 116H58z" fill="#fff6ea"/><path d="M100 62 142 116h-42z" fill="#f3dcc8"/><path d="M20 98 58 116h84l38-18-30 62H50z" fill="#fff"/><path d="m180 98-38 18-22 44h30z" fill="#ead3c4"/>${muka(94,128,.95)}<path d="M14 168q14-12 28 0t28 0 28 0 28 0 28 0 28 0v20H14z" fill="#17806d"/>`,
// lampion
`<path d="M100 14v22m0 120v14" stroke="#2b1233" stroke-width="6" stroke-linecap="round"/><path d="M88 170h24l-4 20h-16z" fill="#f7c948"/><ellipse cx="100" cy="98" rx="66" ry="54" fill="#f7c948"/><path d="M100 44c-36 18-36 90 0 108 36-18 36-90 0-108" fill="#ffe08a"/><path d="M150 63a66 54 0 0 1-50 89c40-8 58-50 50-89" fill="#dba423"/><rect x="72" y="34" width="56" height="14" rx="7" fill="#2b1233"/><rect x="72" y="146" width="56" height="14" rx="7" fill="#2b1233"/>${muka(100,96)}<path d="M20 60 8 52m10 48H4m176-40 12-8m-10 48h14" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/>`,
// cangkir
`<path d="M76 50q-12-14 0-26m28 26q-12-14 0-26" fill="none" stroke="#fff6ea" stroke-width="7" stroke-linecap="round"/><path d="M142 88h14a22 22 0 0 1 0 44h-18" fill="none" stroke="#17806d" stroke-width="13"/><path d="M36 68h110v52a42 42 0 0 1-42 42H78a42 42 0 0 1-42-42z" fill="#1f9c85"/><path d="M122 68h24v52a42 42 0 0 1-42 42h-10c20-6 28-22 28-42z" fill="#17806d"/><ellipse cx="91" cy="68" rx="55" ry="12" fill="#7a3f22"/><ellipse cx="91" cy="174" rx="70" ry="10" fill="#fff6ea"/><g fill="#fff6ea"><circle cx="72" cy="106" r="5"/><circle cx="102" cy="106" r="5"/></g><path d="M77 120q10 12 20 0" fill="none" stroke="#fff6ea" stroke-width="5" stroke-linecap="round"/>`,
// payung
`<path d="M100 100v64q0 18 16 18t16-16" fill="none" stroke="#2b1233" stroke-width="8" stroke-linecap="round"/><path d="M100 14v14" stroke="#2b1233" stroke-width="8" stroke-linecap="round"/><path d="M20 108a80 82 0 0 1 160 0q-20-16-40 0-20-16-40 0-20-16-40 0-20-16-40 0" fill="#e2533c"/><path d="M100 26c-26 18-40 48-40 82q20-16 40 0 20-16 40 0c0-34-14-64-40-82" fill="#fff6ea"/><path d="M100 26a80 82 0 0 1 80 82q-20-16-40 0c0-34-14-64-40-82" fill="#b83b27"/>${muka(100,72,.95)}`];
const svg=(k,label)=>`<svg viewBox="0 0 200 200" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${GAMBAR[k]}</svg>`;
// Tiga pola jari, digambar sederhana (sangkutan digambar membuka ke kiri; balik=true ke kanan).
const garisPola={busur:'M8 62Q30 60 40 44T50 34 60 44 92 62M8 78Q30 76 40 60T50 50 60 60 92 78M8 94Q30 92 40 78T50 67 60 78 92 94M12 46Q30 44 40 29T50 20 60 29 88 46M10 110Q34 108 50 88 66 108 90 110',
sangkutan:'M12 104Q30 92 38 66 44 48 54 50 64 54 58 72 48 98 26 116M20 118Q42 104 50 74M10 86Q22 78 28 58 38 32 56 34 80 38 74 74 66 104 46 120M10 66Q14 58 20 46 34 17 58 18 92 24 90 70 86 100 70 116',
lingkaran:'M50 57a7 9 0 1 1-1 0M50 44a18 22 0 1 1-1 0M50 30a29 36 0 1 1-1 0M50 16a40 50 0 0 1 40 54M50 16a40 50 0 0 0-40 54'};
const svgPola=(j,balik)=>`<svg viewBox="0 0 100 132" aria-hidden="true"><path d="M50 3C78 3 96 30 96 68S78 129 50 129 4 106 4 68 22 3 50 3z" fill="var(--kulit)"/><g${balik?' transform="matrix(-1 0 0 1 100 0)"':""}><path d="${garisPola[j]||""}" fill="none" stroke="#2b1233" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>${garisPola[j]?"":'<text x="50" y="82" text-anchor="middle" font-size="44" font-weight="800" fill="#2b1233">?</text>'}</svg>`;
// Sidik jari besar di layar awal: tiap garis memakai warna satu karakter.
const jariBesar=()=>{const w=["#f7c948","#ff9d76","#8cc7ef","#beb8f5","#f5a3c0","#8fd6c4","#ff8d80","#aedba4"];
  return `<svg viewBox="0 0 400 380" aria-hidden="true">${w.map((c,i)=>{const r=180-i*22;return`<path d="M${200-r} 420V228A${r} ${r*1.13} 0 0 1 ${200+r} 228V420" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${[260,150,330,190,280,120,400,300][i]} ${22+i*2}"/>`}).join("")}</svg>`};
// Pemandangan tiap pertanyaan, 320x210.
const P=(d,f,x="")=>`<path d="${d}" fill="${f}" ${x}/>`,G=(d,w=7,c="#2b1233")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,K=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const I1="#2b1233",ME="#c92a19",KN="#f7c948",HJ="#17806d",BR="#2f5fc4",PT="#fff6ea",KR="#f3dcc8";
const orang=(x,y,b,k="#8a5233",s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P("M-34 92V56a34 34 0 0 1 68 0v36z",b)}${O(0,0,24,k)}${O(-8,0,3,I1)}${O(8,0,3,I1)}${G("M-6 9q6 6 12 0",3)}</g>`;
const ADEGAN={
A0:["#8cc7ef",K(94,92,132,104,10,ME)+P("M194 92h32v94a10 10 0 0 1-10 10h-22z","#9d1c10")+K(82,72,156,32,8,"#e2533c")+K(148,72,24,124,0,KN)+P("M160 72C120 60 112 24 136 24s24 28 24 48c0-20 0-48 24-48s16 36-24 48",KN)+G("M58 60 40 46M54 96H32M262 60l18-14M266 96h22M160 12V2",7,PT)],
A1:["#f7c948",K(70,96,180,100,8,"#b3701c")+K(80,122,160,74,4,"#e9a23b")+[0,1,2,3,4].map(i=>P(`M${60+i*40} 48h40v44a20 20 0 0 1-40 0z`,i%2?PT:ME)).join("")+K(60,36,200,16,6,"#9d1c10")+O(108,122,15,HJ)+O(136,122,15,ME)+K(166,96,54,28,6,BR)+G("M178 110h30",5,PT)],
A2:["#beb8f5",orang(74,82,ME,"#8a5233")+orang(246,82,HJ,"#c98a5e")+orang(160,64,BR,"#a9683f",1.12)+K(28,158,264,40,12,PT)+K(120,142,36,26,5,KN)+K(162,142,36,26,5,"#ff8d80")+G("M52 178h60M208 178h60",6,KR)],
A3:["#8fd6c4",O(262,46,24,KN)+P("M0 160Q80 96 160 150T320 130V210H0z",HJ)+K(74,92,150,68,16,ME)+P("M224 108h30q18 4 20 34v18h-50z","#9d1c10")+[88,128,168].map(x=>K(x,104,30,24,6,PT)).join("")+K(230,116,24,20,5,PT)+O(108,164,18,I1)+O(108,164,7,PT)+O(230,164,18,I1)+O(230,164,7,PT)+K(100,72,84,20,6,KN)],
A4:["#ff8d80",G("M12 34Q160 90 308 34",5)+[34,82,130,178,226,274].map((x,i)=>P(`M${x-14} ${[44,58,64,63,57,42][i]}h28l-14 34z`,[ME,PT,HJ,KN,BR,PT][i])).join("")+K(78,150,164,50,8,PT)+P("M130 88h60v24a30 30 0 0 1-60 0z",KN)+G("M130 96h-14q0 26 22 28M190 96h14q0 26-22 28",6,"#dba423")+K(153,138,14,14,0,"#dba423")+K(138,148,44,10,3,"#b3701c")],
A5:["#f5a3c0",P("M40 38h132a18 18 0 0 1 18 18v44a18 18 0 0 1-18 18H92l-26 26v-26H40a18 18 0 0 1-18-18V56a18 18 0 0 1 18-18",PT)+O(76,79,8,I1)+O(106,79,8,I1)+O(136,79,8,I1)+P("M196 92h76a18 18 0 0 1 18 18v38a18 18 0 0 1-18 18v24l-24-24h-68a18 18 0 0 1-18-18v-12h16a18 18 0 0 0 18-18z",HJ)+G("M196 130q24 26 52 0",7,PT)+O(210,114,5,PT)+O(236,114,5,PT)],
A6:["#8cc7ef",P("M84 116a38 38 0 0 1 4-75 52 52 0 0 1 98-8 42 42 0 0 1 46 83z",PT)+O(140,72,5,I1)+O(178,72,5,I1)+G("M150 94q9-9 18 0",5)+G("M104 136l-8 20M140 136l-8 20M176 136l-8 20M212 136l-8 20",7,BR)+P("M246 206v-22q0-22 20-22t20 22v22z",ME)+O(266,142,17,"#a9683f")+G("M250 176l-26-6",9,ME)],
A7:["#beb8f5",P("M150 22a58 58 0 1 0 54 80 48 48 0 0 1-54-80",KN)+P("M60 60l4 10 10 4-10 4-4 10-4-10-10-4 10-4zM256 40l5 12 12 5-12 5-5 12-5-12-12-5 12-5z",PT)+K(64,142,192,52,24,PT)+G("M92 168q20-14 40 0M150 168q20-14 40 0",5,"#beb8f5")+K(44,178,232,24,12,BR)],
A8:["#aedba4",G("M66 40h26l24 100h112",9)+P("M94 58h154l-20 70H110z",ME)+P("M202 58h46l-20 70h-34z","#9d1c10")+K(118,28,34,46,6,KN)+K(158,38,40,36,6,HJ)+O(218,46,18,BR)+G("M104 82h134M108 104h124",4,PT)+O(130,168,14,I1)+O(214,168,14,I1)+O(130,168,5,PT)+O(214,168,5,PT)],
Z0:["#ff9d76",`<ellipse cx="160" cy="92" rx="62" ry="78" fill="#b3701c"/><ellipse cx="160" cy="92" rx="50" ry="66" fill="#e6f6ff"/>`+P("M126 44 192 128a50 66 0 0 1-22 28L114 70z",PT)+O(142,90,6,I1)+O(178,90,6,I1)+G("M146 110q14 14 28 0",6)+K(152,168,16,20,0,"#b3701c")+K(118,186,84,14,7,I1)],
Z1:["#8fd6c4",K(56,28,120,120,10,PT)+K(68,40,96,84,4,BR)+O(116,82,24,"#c98a5e")+P("M80 124q0-20 36-20t36 20z",KN)+K(150,64,116,120,10,PT)+K(162,76,92,82,4,ME)+O(208,116,22,"#8a5233")+O(200,115,3,I1)+O(216,115,3,I1)+G("M201 124q7 7 14 0",3)+P("M172 158q0-20 36-20t36 20z",PT)+O(108,81,3,I1)+O(124,81,3,I1)+G("M109 90q7 7 14 0",3)],
Z2:["#f7c948",P("M160 14l26 56 62 7-46 42 12 61-54-30-54 30 12-61-46-42 62-7z",ME)+P("M160 14l26 56 62 7-46 42 12 61-54-30z","#e2533c")+O(144,98,6,PT)+O(176,98,6,PT)+G("M148 116q12 13 24 0",6,PT)+G("M40 50 26 40M36 170l-14 10M280 50l14-10M284 170l14 10",7,PT)]};
const svgAdegan=k=>`<svg viewBox="0 0 320 210" aria-hidden="true">${ADEGAN[k][1]}</svg>`;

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

// Bagian inti: daftar jari, pemeriksaan mutu foto, zoom, dan pembuat ZIP. Tidak menyentuh halaman dan tidak mengirim apa pun.
const Inti = (() => {
  const NAMA = ['jempol', 'telunjuk', 'jari tengah', 'jari manis', 'kelingking'];
  const JARI = ['kanan', 'kiri'].flatMap(t => NAMA.map((n, i) => ({ id: t + (i + 1), tangan: t, no: i, pendek: n.replace('jari ', ''), nama: n[0].toUpperCase() + n.slice(1) + ' ' + t, berkas: `${t}-${i + 1}-${n.replace('jari ', '')}.jpg` })));
// Nilai garis 0-100. Foto asli yang ujung jarinya terbaca bernilai sekitar 75-99; foto buram paling tinggi 72 (di ruas bawah), ujung jarinya 17.
  // Baru diuji pada satu orang dan satu HP, jadi angka ini perlu disetel lagi setelah ada lebih banyak foto.
  const BAIK = 75, OTOMATIS = 78;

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
    const B = 24; let petak = 0, baik = 0;
    for (let by = 0; by + B <= H; by += B / 2) for (let bx = 0; bx + B <= W; bx += B / 2) {
      if (!dalam(bx + B / 2, by + B / 2)) continue; petak++;
      let xx = 0, yy = 0, xy = 0, e = 0, zx = 0, zy = 0;
      for (let y = Math.max(1, by); y < Math.min(H - 1, by + B); y++) for (let x = Math.max(1, bx); x < Math.min(W - 1, bx + B); x++) {
        const i = y * W + x, a = p[i + 1] - p[i - 1], b = p[i + W] - p[i - W]; xx += a * a; yy += b * b; xy += a * b; e += p[i] * p[i]; if (p[i] * p[i - 1] < 0) zx++; if (p[i] * p[i - W] < 0) zy++; }
      const koh = Math.hypot(xx - yy, 2 * xy) / (xx + yy + 1e-6), kuat = Math.sqrt(e / (B * B));
      // tepi jari atau bayangan hanya berganti gelap-terang sekali per petak; garis sidik jari berkali-kali
      if (koh > .45 && kuat > .8 && kuat < (tinta ? 95 : 25) && Math.max(zx, zy) / B > 1.6) baik++;
    }
    const garis = Math.round(100 * baik / Math.max(1, petak));
    const status = rata < 45 ? 'gelap' : !tinta && silau > .12 ? 'silau' : garis >= 55 ? 'baik' : garis >= 30 ? 'cukup' : 'buram';
    return { garis, terang: Math.round(rata), silau: Math.round(silau * 100), status };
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
    const m = mutu(d, W, H); m.kulit = kulit(d, W, H);
    if (m.status !== 'gelap' && m.status !== 'silau') m.status = m.kulit < .75 ? 'jauh' : m.garis >= BAIK ? 'baik' : 'buram';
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
  return { JARI, BAIK, OTOMATIS, nilai, aturZoom, potong, zip };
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
  return{jenis,mutu,buka,inti:inti.length,del:del.length}}
// hasil.jenis: busur | kiri | kanan | lingkaran (kiri/kanan = sisi gambar tempat sangkutan membuka). yakin=false -> minta pengguna memilih.
function baca(d,W=360,H=480){const T=tensor(d,W,H),r=[7,10,13].map(x=>satu(T,W,H,x)),n={};r.forEach(x=>n[x.jenis]=(n[x.jenis]||0)+1);
  const jenis=Object.keys(n).sort((a,b)=>n[b]-n[a])[0],mutu=r[1].mutu,sah=["busur","kiri","kanan","lingkaran"].includes(jenis);
  return{jenis:sah?jenis:null,yakin:sah&&n[jenis]===3&&mutu>=(jenis==="busur"?.93:.85),mutu,rinci:r}}
// Foto langsung telapak: kelingking tangan kanan ada di kiri gambar.
const arah=(jenis,tangan)=>jenis==="kiri"||jenis==="kanan"?((jenis==="kiri")===(tangan==="kanan")?"kelingking":"jempol"):null;
return{baca,arah}})();
if(typeof module!=="undefined")module.exports=Pola;

// Kamera dan galeri, disalin dari ../foto/app.js (halaman foto yang sudah jalan) lalu ditambah pembacaan pola.
// Tidak ada kode pengiriman: foto hanya ada di HP pemakainya, dibuang setelah sehari.
const Foto = (() => {
const { JARI, BAIK, OTOMATIS } = Inti;
const $ = id => document.getElementById(id);
const tidur = ms => new Promise(r => setTimeout(r, ms));
const S = { layar: 'awal', ke: 0, foto: {}, kilat: true, zoom: 3, calon: null };
const url = {};
let tp, pindah = () => { };
const pesan = t => { $('pesan').textContent = t; $('pesan').hidden = false; clearTimeout(tp); tp = setTimeout(() => $('pesan').hidden = true, 4500); };
const jari = () => JARI[S.ke];
const berikut = (dari = S.ke) => { for (let i = 0; i < 10; i++) { const k = (dari + i) % 10; if (!S.foto[JARI[k].id]) return k; } return -1; };

// ---- simpanan sementara di HP ini, dibuang setelah sehari ----
const gudang = (mode, f) => new Promise((ok, no) => {
  const b = indexedDB.open('kenalaku2-foto', 1); b.onerror = () => no(b.error);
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
  $('ketDaftar').textContent = kurang.length ? `Foto ulang yang bergaris merah: ${kurang.map(j => j.nama.toLowerCase()).join(', ')}.` : n === 10 ? 'Semua fotonya jelas.' : 'Ketuk jari mana saja. Boleh lanjut kuis walau belum lengkap.';
  $('tangan').replaceChildren(...['kanan', 'kiri'].map(t => {
    const s = document.createElement('section'), h = document.createElement('h2'), d = document.createElement('div'); h.textContent = 'Tangan ' + t; d.className = 'jari';
    d.append(...JARI.filter(j => j.tangan === t).map(j => {
      const f = S.foto[j.id], b = document.createElement('button'), i = document.createElement('i');
      b.className = f ? f.skor < BAIK ? 'kurang' : 'ada' : ''; b.setAttribute('aria-label', j.nama + (f ? f.skor < BAIK ? ', kurang jelas, foto ulang' : ', sudah jelas' : ', belum difoto'));
      if (f) i.style.backgroundImage = `url(${url[j.id] ||= URL.createObjectURL(f.blob)})`;
      b.append(i, j.pendek[0].toUpperCase() + j.pendek.slice(1)); b.onclick = () => { S.ke = JARI.indexOf(j); potret(); }; return b;
    })); s.append(h, d); return s;
  }));
  $('teruskan').hidden = n === 10; $('keKuis').className = n === 10 ? 'b' : 'b2'; $('keKuis').textContent = n ? 'Lanjut ke kuis' : 'Lewati, langsung kuis';
}

// ---- kamera ----
let arus = null, trek = null, bisa = {}, digital = 1, putaran = 0, tahan = 0, lama = null, sibuk = false;
const kecil = Object.assign(document.createElement('canvas'), { width: 360, height: 480 }), kx = kecil.getContext('2d', { willReadFrequently: true });
const adaKilat = c => c.torch === true || Array.isArray(c.torch) && c.torch.includes(true);
function tutupKamera() { putaran++; arus?.getTracks().forEach(t => t.stop()); arus = trek = null; $('video').srcObject = null; }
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
    tahan = 0; lama = null; sibuk = false; pantau(p);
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
  while (p === putaran) {
    if (!sibuk) {
      const a = ambilKecil();
      if (a) {
        const g = gerakan(a.d), ada = a.m.kulit > .35; let kata;
        if (a.m.status === 'gelap') kata = S.kilat && !$('kilat').hidden ? 'Terlalu gelap. Dekatkan jari.' : 'Terlalu gelap. Nyalakan kilat.';
        else if (!ada) kata = 'Isi oval dengan ujung jari';
        else if (a.m.status === 'silau') kata = 'Terlalu silau. Jauhkan sedikit.';
        else if (a.m.status === 'jauh') kata = 'Dekatkan sampai jari memenuhi oval';
        else if (a.m.garis < 35) kata = 'Belum tajam. Maju mundurkan HP pelan-pelan.';
        else if (a.m.garis < OTOMATIS) kata = 'Hampir tajam. Tahan diam.';
        else kata = g > 14 ? 'Sudah tajam. Tahan diam.' : 'Tajam! Jangan bergerak.';
        const siap = a.m.garis >= OTOMATIS && a.m.status === 'baik' && g <= 14; tahan = siap ? tahan + 1 : 0;
        if ($('arahan').textContent !== kata) $('arahan').textContent = kata;
        cincin(ada ? Math.min(100, a.m.garis / OTOMATIS * 100) : 0);
        if (tahan >= 3) jepret(p);
      }
    }
    await tidur(180);
  }
}
async function jepret(p = putaran) { // beberapa bingkai berturut-turut, lalu simpan yang paling tajam
  if (sibuk || !$('video').videoWidth) return; sibuk = true; $('arahan').textContent = 'Memotret…';
  let baik = null;
  for (let i = 0; i < 5 && p === putaran; i++) {
    const v = $('video'), c = Inti.potong(v.videoWidth, v.videoHeight, digital), w = Math.round(Math.min(1500, Math.max(900, c.w))), k = Object.assign(document.createElement('canvas'), { width: w, height: Math.round(w * 4 / 3) }), x = k.getContext('2d');
    x.imageSmoothingQuality = 'high'; x.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, k.width, k.height);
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
const ketPola = p => !p.arah ? '' : `Membuka ke arah ${p.arah}.`;
async function periksa(kanvas, m, cara) {
  const blob = await new Promise(r => kanvas.toBlob(r, 'image/jpeg', .94)); if (!blob) return pesan('Foto gagal dibuat. Coba lagi.');
  kx.drawImage(kanvas, 0, 0, 360, 480);
  const jelas = m.status === 'baik', b = Pola.baca(kx.getImageData(0, 0, 360, 480).data), arah = Pola.arah(b.jenis, jari().tangan);
  const tebak = { jenis: arah ? 'sangkutan' : b.jenis, arah, oleh: 'hp' }, yakin = jelas && b.yakin;
  S.calon = { id: jari().id, blob, skor: jelas ? m.garis : Math.min(m.garis, BAIK - 1), waktu: Date.now(), cara, pola: yakin ? tebak : null };
  if ($('cuplik').src) URL.revokeObjectURL($('cuplik').src); $('cuplik').src = URL.createObjectURL(blob);
  $('lihatJari').textContent = jari().nama;
  const lagi = JARI.findIndex((j, i) => i !== S.ke && !S.foto[j.id]), lanjut = lagi < 0 ? 'Selesai' : `Lanjut ${JARI[berikut(S.ke + 1)].nama.toLowerCase()}`;
  const tampil = pilih => {
    const p = S.calon.pola; $('pilihPola').hidden = !pilih; $('bukanIni').hidden = pilih;
    $('judulLihat').textContent = !jelas ? 'Garisnya belum jelas' : pilih ? 'Yang mana paling mirip?' : namaPola(p);
    $('ketLihat').textContent = !jelas ? (m.status === 'gelap' ? 'Fotonya terlalu gelap. ' : m.status === 'silau' ? 'Fotonya terlalu silau. ' : m.status === 'jauh' ? 'Jarinya belum memenuhi oval. ' : '') + 'Foto ulang, atau cocokkan sendiri di bawah.' : pilih ? 'HP belum yakin membaca pola ini. Bantu cocokkan, ya.' : p.jenis === 'sangkutan' ? ketPola(p) : p.jenis === 'busur' ? 'Garisnya naik lalu turun seperti bukit.' : 'Garisnya berputar di tengah.';
    $('utama').hidden = pilih; $('utama').textContent = lanjut;
  };
  $('bukanIni').onclick = () => { tampil(true); $('ketLihat').textContent = 'Pilih gambar yang paling mirip.'; };
  $('pilihPola').onclick = e => { const k = e.target.closest('button'); if (!k) return; const j = k.dataset.p || null; S.calon.pola = { jenis: j, arah: j === 'sangkutan' ? arah : null, oleh: 'pengguna' }; pakai(); };
  $('utama').onclick = pakai; $('kedua').onclick = potret; tampil(!yakin); ke('lihat');
}
async function pakai() {
  const f = S.calon; if (!f) return; S.calon = null; S.foto[f.id] = f; if (url[f.id]) { URL.revokeObjectURL(url[f.id]); delete url[f.id]; }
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
  clearTimeout(tn); tn = setTimeout(() => { const m = nilai(), b = m.status === 'baik'; $('nilaiPas').className = b ? 'ok' : 'awas'; $('nilaiPas').textContent = b ? `Garisnya terbaca, nilai ${m.garis} dari 100.` : m.status === 'gelap' ? 'Terlalu gelap.' : m.status === 'silau' ? 'Terlalu silau.' : m.status === 'jauh' ? 'Jarinya belum memenuhi oval. Perbesar atau geser.' : `Belum terbaca, nilai ${m.garis} dari 100. Perbesar atau geser ke ujung jari.`; }, 120);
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
async function hapus() { Object.keys(url).forEach(k => { URL.revokeObjectURL(url[k]); delete url[k]; }); S.foto = {}; S.ke = 0; S.calon = null; await kosongkan().catch(() => { }); }
const siap = buangLama().then(s => { for (const f of s) if (JARI.some(j => j.id === f.id)) S.foto[f.id] = f; });
return { JARI, siap, hapus, namaPola, mulai() { S.ke = Math.max(0, berikut(0)); potret(); }, daftar: lukisDaftar, tutup: tutupKamera, aturPindah(f) { pindah = f; }, layar(l) { S.layar = l; }, pola: () => JARI.map(j => ({ ...j, ada: !!S.foto[j.id], pola: S.foto[j.id]?.pola || null })) };
})();

{
const $=i=>document.getElementById(i),KUNCI="kenalaku2b",LAYAR=[...document.querySelectorAll(".layar")].map(l=>l.id),FOTO=["daftar","kamera","tanpaKamera","paskan","lihat"];
// nama, keterangan, sebutan, judul bidang
const USIA={anak:["Anak","4–12 tahun, diisi orang tua","Anak","Kegiatan yang cocok dicoba"],remaja:["Remaja","13–17 tahun","Kamu","Jurusan atau bidang untuk dijajaki"],dewasa:["Dewasa","18–59 tahun","Kamu","Bidang yang cocok dijajaki"],lansia:["Lansia","60 tahun ke atas","Anda","Kegiatan yang cocok"]};
// perkiraan kasar: WebPath, materi forensik (sangkutan 60%, lingkaran 35%, busur 5%)
const UMUM={sangkutan:"sekitar 60%",lingkaran:"sekitar 35%",busur:"sekitar 5%"};
const kosong=()=>({layar:"awal",usia:"",jawab:[],posisi:0,lihat:-1,buka:false,usia2:"dewasa"});
let s=kosong(),kunciKetuk=false,yakinHapus=false;
try{const x=JSON.parse(sessionStorage.getItem(KUNCI));if(x&&LAYAR.includes(x.layar)&&(x.layar==="awal"||x.layar==="semua"||x.usia||x.lihat>=0))s={...kosong(),...x}}catch{}
if(FOTO.includes(s.layar))s.layar="daftar"; // memberi izin kamera bisa memuat ulang halaman
const simpan=()=>{try{sessionStorage.setItem(KUNCI,JSON.stringify(s))}catch{}};
const sebut=(t,u)=>t.replaceAll("{K}",USIA[u][2]).replaceAll("{k}",u==="lansia"?"Anda":USIA[u][2].toLowerCase());
const li=a=>a.map(t=>`<li>${t}</li>`).join("");
const tombolUsia=u=>`<button data-u="${u}">${USIA[u][0]}<small>${USIA[u][1]}</small></button>`;
const isiLayar={kuis,hasil,semua,izin};

function buka(layar,fokus){
  if(!FOTO.includes(layar)){Foto.tutup();Foto.layar(layar)}
  s.layar=layar;for(const l of LAYAR)$(l).hidden=l!==layar;
  isiLayar[layar]?.();simpan();scrollTo(0,0);
  if(fokus)({kuis:$("tanya"),hasil:$("nama")})[layar]?.focus({preventScroll:true});
}
Foto.aturPindah(l=>buka(l));
function izin(){const a=s.usia==="anak";
  $("judulIzin").textContent=a?"Potret 10 ujung jari anak":"Potret 10 ujung jari";
  $("kataSetuju").textContent=a?"Saya orang tua atau wali anak ini, dan saya mengizinkan jarinya difoto di halaman ini.":"Saya setuju jari saya difoto di halaman ini.";
  $("kataRiset").textContent=a?"Bolehkan pola jari anak saya, tanpa fotonya, dipakai untuk penelitian KenalAku.":"Bolehkan foto jari saya dipakai untuk penelitian KenalAku."}
function kuis(){
  const i=s.posisi,u=s.usia,awal=i<AWAL,q=awal?URUT[i]:"Z"+(i-AWAL);
  $("adegan").style.background=ADEGAN[q][0];$("lukis").innerHTML=svgAdegan(q);
  $("ke").textContent=`${i+1} dari ${JUMLAH}`;$("maju").setAttribute("aria-valuenow",i+1);
  $("maju").innerHTML=Array.from({length:JUMLAH},(_,j)=>`<i${j<=i?' class="sudah"':""}></i>`).join("");
  const siapa=u==="anak"?"anak":u==="lansia"?"Anda":"kamu";
  $("tanya").textContent=awal?SOAL[u][q][0]:[`Mana yang paling mirip ${siapa}?`,u==="anak"?"Orang sering bilang anak ini…":u==="lansia"?"Orang sering bilang saya…":"Orang sering bilang aku…",`Terakhir, mana yang paling khas dari ${siapa}?`][i-AWAL];
  $("petunjuk").hidden=i>0;
  $("pilihan").innerHTML=pilihan(i,s.jawab).map(o=>`<button data-k="${o.k}"${s.jawab[i]===o.k?' class="ini" aria-pressed="true"':""}>${awal?SOAL[u][q][o.p+1]:KARAKTER[o.k].akhir[o.p]}</button>`).join("");
}
function hasil(){
  const contoh=s.lihat>=0,u=contoh?s.usia2:s.usia,r=contoh?null:peringkat(s.jawab),k=contoh?s.lihat:r[0].k,c=KARAKTER[k],d=c[u];
  $("kepala").style.background=c.w;$("potret").innerHTML=svg(k,"Gambar "+c.n);
  $("untuk").textContent=contoh?"Contoh laporan "+USIA[u][0].toLowerCase():u==="anak"?"Karakter yang menonjol saat ini":u==="lansia"?"Karakter Anda":"Karaktermu";
  $("nama").textContent=c.n;$("slogan").textContent=c.t;$("inti").textContent=sebut(c.i,u);
  $("kuat").innerHTML=li(c.kuat);$("jaga").innerHTML=li(c.jaga);$("belajar").textContent=d[0];$("j-bidang").textContent=USIA[u][3];$("bidang").textContent=d[1];$("langkah").textContent=d[2];
  $("kotak-skor").hidden=$("bagi").hidden=$("kartuPola").hidden=contoh;$("kunci").hidden=contoh||s.buka;$("lengkap").hidden=!(contoh||s.buka);
  yakinHapus=false;$("ulang").textContent=contoh?"Kembali ke 9 karakter":"Mulai lagi dari awal";$("kabar").textContent=$("kabar2").textContent="";
  $("ingat").textContent=(u==="anak"?"Ini kecenderungan dari jawaban orang tua, dan anak masih bisa banyak berubah. ":"Hasil ini dari jawaban kuis, untuk mengenal diri. ")+"Bukan diagnosis psikologis.";
  if(contoh)return;
  $("skor").innerHTML=r.slice(0,3).map(x=>`<div class="baris"><span><b>${KARAKTER[x.k].n}</b>${x.n} dari ${MAKS}</span><i style="width:${x.n/MAKS*100}%;background:${KARAKTER[x.k].w}"></i></div>`).join("");
  const dua=KARAKTER[r[1].k].n;$("catatan").textContent=r[0].n-r[1].n<=1?`Dua sisi teratas hampir seimbang, jadi baca juga ${dua}.`:`Sisi kedua: ${dua}.`;
  kartuPola();$("wa").href="https://wa.me/?text="+encodeURIComponent(ringkasan());
}
const hitungPola=()=>{const n={};for(const j of Foto.pola())if(j.pola?.jenis)n[j.pola.jenis]=(n[j.pola.jenis]||0)+1;return n};
function kartuPola(){
  const p=Foto.pola(),ada=p.some(j=>j.ada),n=hitungPola(),sendiri=p.some(j=>j.pola?.oleh==="pengguna");
  if(!ada){$("polaIsi").innerHTML="<p>Belum ada jari yang difoto. Hasil kuis tetap lengkap tanpa foto.</p>";const b=document.createElement("button");b.className="b2";b.style.cssText="border-color:#fff;margin-top:12px";b.textContent="Potret jari sekarang";b.onclick=()=>buka("izin");$("polaIsi").append(b)}
  else $("polaIsi").innerHTML=["kanan","kiri"].map(t=>`<p class="tebal">Tangan ${t}</p><div class="tgn">${p.filter(j=>j.tangan===t).map(j=>{const q=j.pola;
    // digambar dari sisi yang sama dengan foto: kelingking tangan kanan ada di kiri
    const kiri=q?.arah?(q.arah==="kelingking")===(t==="kanan"):t==="kanan";
    return`<div>${svgPola(q?.jenis,!kiri)}<b>${j.pendek[0].toUpperCase()+j.pendek.slice(1)}</b>${!j.ada?"belum difoto":q?.jenis?q.jenis+(q.oleh==="pengguna"?" *":""):"belum terbaca"}</div>`}).join("")}</div>`).join("")+(sendiri?'<p class="kecil">* dicocokkan sendiri, bukan dibaca HP</p>':"");
  $("umum").innerHTML=Object.keys(UMUM).filter(j=>n[j]).map(j=>`<p><b>${j[0].toUpperCase()+j.slice(1)}: ${n[j]} jari</b><span>umumnya ${UMUM[j]}</span></p>`).join("");
  $("ketUmum").hidden=!Object.keys(n).length;
}
function ringkasan(){
  const r=peringkat(s.jawab),c=KARAKTER[r[0].k],n=hitungPola(),pola=Object.keys(UMUM).filter(j=>n[j]).map(j=>`${n[j]} ${j}`).join(", ");
  return `${s.usia==="anak"?"Karakter anakku":s.usia==="lansia"?"Karakter saya":"Karakterku"} di KenalAku: *${c.n}*\n${c.t}\n\nKekuatan:\n${c.kuat.map(x=>"- "+x).join("\n")}\n\nSisi kedua: ${KARAKTER[r[1].k].n}${pola?`\nPola jari: ${pola}`:""}`;
}
function semua(){$("usia2").innerHTML=Object.keys(USIA).map(tombolUsia).join("");for(const b of $("usia2").children)b.setAttribute("aria-pressed",b.dataset.u===s.usia2)}

$("besarJari").innerHTML=jariBesar();$("tigaPola").innerHTML=svgPola("busur")+svgPola("sangkutan")+svgPola("lingkaran");
$("pilihPola").innerHTML=[["busur","Busur, seperti bukit"],["sangkutan","Sangkutan, berbelok balik"],["lingkaran","Lingkaran, berputar"]].map(([j,t])=>`<button data-p="${j}">${svgPola(j)}${t}</button>`).join("")+'<button class="b3" data-p="">Tidak tahu, lewati</button>';
$("usia").innerHTML=Object.keys(USIA).map(tombolUsia).join("");
$("katalog").innerHTML=KARAKTER.map((c,k)=>`<button data-k="${k}" style="background:${c.w}">${svg(k)}${c.n}</button>`).join("");
$("usia").onclick=async e=>{const b=e.target.closest("button");if(!b)return;await Foto.siap;
  if(Foto.pola().some(j=>j.ada)&&b.dataset.yakin!=="1"){for(const x of $("usia").children)x.dataset.yakin="";b.dataset.yakin="1";b.querySelector("small").textContent="Ketuk lagi: foto lama dihapus";return}
  await Foto.hapus();$("usia").innerHTML=Object.keys(USIA).map(tombolUsia).join("");$("lanjutkan").hidden=true;$("setuju").checked=false;$("salah").textContent="";s={...kosong(),usia:b.dataset.u};buka("izin")};
const mulaiKuis=()=>s.jawab.length===JUMLAH?buka("hasil",true):buka("kuis",true);
$("izinMundur").onclick=()=>buka("awal");$("lewati").onclick=mulaiKuis;$("keKuis").onclick=mulaiKuis;
$("mulaiFoto").onclick=()=>{if(!$("setuju").checked){$("salah").textContent="Centang persetujuannya dulu, ya.";$("setuju").focus();return}Foto.mulai()};
$("setuju").onchange=()=>$("salah").textContent="";
$("pilihan").onclick=e=>{const b=e.target.closest("button");if(!b||kunciKetuk)return;kunciKetuk=true;const k=+b.dataset.k,i=s.posisi;
  // jawaban lama diganti: pertanyaan akhir dihitung ulang karena calonnya bisa berubah
  if(s.jawab[i]!==k){s.jawab[i]=k;if(i<AWAL)s.jawab.length=Math.min(s.jawab.length,AWAL)}
  for(const x of $("pilihan").children)x.className=x===b?"ini":"";
  setTimeout(()=>{kunciKetuk=false;if(i===JUMLAH-1)buka("hasil",true);else{s.posisi++;buka("kuis",true)}},200)};
$("mundur").onclick=()=>{if(kunciKetuk)return;if(s.posisi){s.posisi--;buka("kuis",true)}else buka("izin")};
$("buka").onclick=()=>{s.buka=true;simpan();$("kunci").hidden=true;$("lengkap").hidden=false;$("j-jaga").focus()};
$("salin").onclick=()=>{const gagal=()=>$("kabar").textContent="Belum bisa menyalin di sini. Coba tombol WhatsApp.";try{navigator.clipboard.writeText(ringkasan()).then(()=>$("kabar").textContent="Ringkasan tersalin.",gagal)}catch{gagal()}};
$("konsul").onclick=()=>$("kabar2").textContent="Ini contoh tombol. Nanti tersambung ke ahli kami.";
$("ulang").onclick=async()=>{if(s.lihat>=0){s.lihat=-1;return buka("semua")}
  if(!yakinHapus&&Foto.pola().some(j=>j.ada)){yakinHapus=true;$("ulang").textContent="Ketuk lagi untuk menghapus foto dan mulai lagi";return}
  await Foto.hapus();s=kosong();buka("awal")};
$("buka-semua").onclick=()=>buka("semua");$("pulang").onclick=()=>buka("awal");$("lanjutkan").onclick=()=>s.jawab.length?mulaiKuis():buka("daftar");
$("usia2").onclick=e=>{const b=e.target.closest("button");if(b){s.usia2=b.dataset.u;semua();simpan()}};
$("katalog").onclick=e=>{const b=e.target.closest("button");if(b){s.lihat=+b.dataset.k;buka("hasil",true)}};
Foto.siap.then(()=>{const ada=Foto.pola().some(j=>j.ada);$("lanjutkan").hidden=!(ada&&s.usia);if(s.layar==="daftar")Foto.daftar();buka(s.layar)});
}

