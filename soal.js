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
