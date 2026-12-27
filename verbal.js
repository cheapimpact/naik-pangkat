// Soal verbal: sinonim, antonim, analogi, silogisme. Dimuat setelah soal.js.
{
const { ri, pick, shuf, dek } = SOAL.alat;
const kecil = s => s[0].toLowerCase() + s.slice(1), besar = s => s[0].toUpperCase() + s.slice(1);

// tingkat|kata|jawaban|empat pengecoh|arti
const SINONIM = `
1|Akurat|Tepat|Cepat,Rumit,Lengkap,Panjang|teliti dan tidak meleset
1|Valid|Sah|Baru,Rapi,Penting,Lama|berlaku menurut cara yang semestinya
1|Konklusi|Kesimpulan|Pendahuluan,Perdebatan,Pertanyaan,Pembahasan|pendapat akhir setelah pembahasan
1|Prediksi|Perkiraan|Kenyataan,Perayaan,Larangan,Perintah|ramalan tentang yang akan terjadi
1|Kompetisi|Persaingan|Kerja sama,Pertemuan,Perayaan,Perjanjian|perlombaan untuk menjadi yang terbaik
1|Efek|Akibat|Sebab,Tujuan,Cara,Bukti|pengaruh yang timbul dari suatu hal
1|Observasi|Pengamatan|Percobaan,Perhitungan,Perdebatan,Pengiriman|peninjauan secara cermat
1|Kontribusi|Sumbangan|Pinjaman,Tagihan,Hambatan,Keuntungan|sesuatu yang diberikan untuk membantu
1|Regulasi|Pengaturan|Pelanggaran,Pemeriksaan,Penundaan,Pembubaran|penataan dengan aturan
1|Urgen|Mendesak|Santai,Menarik,Sulit,Rahasia|harus segera ditangani
1|Absen|Tidak hadir|Terlambat,Datang awal,Pulang cepat,Mendaftar|tidak masuk atau tidak datang
1|Kolega|Rekan kerja|Atasan,Pelanggan,Pesaing,Keluarga|teman sejawat
1|Durasi|Rentang waktu|Jarak tempuh,Berat benda,Jumlah orang,Luas tempat|lamanya sesuatu berlangsung
1|Kuantitas|Jumlah|Mutu,Harga,Bentuk,Warna|banyaknya sesuatu
1|Kualitas|Mutu|Jumlah,Ukuran,Harga,Berat|tingkat baik buruknya sesuatu
1|Evaluasi|Penilaian|Pelaksanaan,Perencanaan,Penghargaan,Pelatihan|proses menentukan nilai suatu hal
1|Opini|Pendapat|Fakta,Perintah,Bukti,Rahasia|pikiran seseorang tentang suatu hal
1|Rival|Pesaing|Sahabat,Atasan,Penonton,Pelatih|lawan dalam persaingan
1|Indikasi|Tanda|Akibat,Janji,Larangan,Hadiah|petunjuk yang menarik perhatian
1|Esensi|Inti|Tepi,Contoh,Awal,Tambahan|hakikat atau hal yang pokok
1|Andal|Dapat dipercaya|Mudah rusak,Sering terlambat,Sulit didapat,Cepat bosan|bisa diandalkan
1|Statis|Tetap|Berubah,Naik,Bebas,Cepat|dalam keadaan tidak bergerak atau berubah
1|Prioritas|Yang diutamakan|Yang ditunda,Yang ditolak,Yang dibagi,Yang dilarang|hal yang didahulukan daripada yang lain
1|Fundamental|Mendasar|Tambahan,Sementara,Pelengkap,Berlebihan|bersifat pokok
2|Absurd|Mustahil|Masuk akal,Lucu,Berani,Umum|tidak masuk akal
2|Eksplisit|Tersurat|Tersirat,Tersembunyi,Terbatas,Terpisah|dinyatakan dengan gamblang
2|Implisit|Tersirat|Tersurat,Tertulis,Terbuka,Tersusun|terkandung di dalam tanpa dinyatakan terang-terangan
2|Signifikan|Berarti|Sepele,Serupa,Sementara,Sederhana|penting dan tidak bisa diabaikan
2|Konkret|Nyata|Khayal,Rumit,Umum,Samar|benar-benar ada dan bisa dilihat
2|Kredibel|Dapat dipercaya|Dapat diubah,Dapat dibeli,Mudah marah,Mudah lupa|perkataan atau sumbernya layak dipercaya
2|Fleksibel|Luwes|Kaku,Kuat,Berat,Padat|mudah menyesuaikan diri
2|Kapabel|Mampu|Malas,Sombong,Miskin,Ragu|cakap dan sanggup
2|Integrasi|Penyatuan|Pemisahan,Pengurangan,Penundaan,Pemilihan|pembauran menjadi satu kesatuan utuh
2|Kontradiksi|Pertentangan|Persamaan,Perjanjian,Perubahan,Penjelasan|dua hal yang saling berlawanan
2|Relevan|Bersangkut paut|Bertentangan,Berlebihan,Berulang-ulang,Berjauhan|ada kaitannya dengan yang dibahas
2|Restriksi|Pembatasan|Perluasan,Penambahan,Pengiriman,Pembebasan|hal yang membatasi
2|Autentik|Asli|Palsu,Kuno,Langka,Mahal|bukan tiruan
2|Insentif|Tambahan penghasilan|Potongan gaji,Hukuman disiplin,Cuti bersama,Kenaikan harga|imbalan untuk meningkatkan gairah kerja
2|Kompensasi|Ganti rugi|Pinjaman,Keuntungan,Warisan,Tabungan|imbalan atas kerugian atau jasa
2|Negosiasi|Perundingan|Pertikaian,Pengumuman,Penelitian,Pembubaran|proses tawar-menawar untuk mencapai kesepakatan
2|Verifikasi|Pemeriksaan kebenaran|Penyusunan laporan,Penghapusan data,Pengiriman berkas,Pembagian tugas|pengecekan apakah suatu data benar
2|Stagnan|Terhenti|Meningkat,Berputar,Menyebar,Bercabang|mandek dan tidak berkembang
2|Ambigu|Bermakna ganda|Mudah dipahami,Berlawanan arah,Sangat panjang,Penuh pujian|bisa ditafsirkan lebih dari satu arti
2|Adaptasi|Penyesuaian|Penolakan,Pengulangan,Pemisahan,Pengawasan|perubahan agar cocok dengan lingkungan
2|Substansi|Isi pokok|Bentuk luar,Nama lain,Hiasan,Urutan|inti yang sebenarnya
2|Mitigasi|Pengurangan dampak|Penyebaran berita,Penambahan beban,Pencarian korban,Pembagian hasil|upaya memperkecil risiko atau akibat bencana
2|Kolaborasi|Kerja sama|Persaingan,Perselisihan,Pengawasan,Perpisahan|bekerja bersama untuk satu tujuan
2|Rekonsiliasi|Pemulihan hubungan|Pemutusan kontrak,Perebutan kekuasaan,Pembagian warisan,Penambahan modal|perbuatan mengembalikan ke keadaan rukun
2|Ekspansi|Perluasan|Penyusutan,Penutupan,Pemindahan,Pemulihan|penambahan wilayah atau usaha
2|Likuidasi|Pembubaran perusahaan|Pendirian perusahaan,Penggabungan perusahaan,Penamaan perusahaan,Penjualan produk|penutupan perusahaan dan penyelesaian hartanya
2|Moderat|Tidak ekstrem|Sangat keras,Mudah marah,Penuh curiga,Suka berbohong|cenderung mengambil jalan tengah
2|Anomali|Penyimpangan|Keteraturan,Kesepakatan,Peningkatan,Kebiasaan|keadaan yang tidak seperti biasanya
2|Defisit|Kekurangan|Kelebihan,Keseimbangan,Keuntungan,Kekayaan|pengeluaran lebih besar daripada pemasukan
2|Persuasif|Bersifat membujuk|Bersifat memaksa,Bersifat menghina,Bersifat menghibur,Bersifat rahasia|mengajak secara halus
2|Hipotesis|Dugaan sementara|Kesimpulan akhir,Bukti tertulis,Hasil hitungan,Kutipan langsung|anggapan yang masih harus dibuktikan
2|Akselerasi|Percepatan|Perlambatan,Perhentian,Perputaran,Perbaikan|proses menjadi lebih cepat
2|Apatis|Tidak peduli|Penuh perhatian,Sangat marah,Mudah terharu,Suka bercanda|bersikap masa bodoh
2|Proporsional|Sebanding|Berlebihan,Berlawanan,Berurutan,Terbalik|sesuai dengan perbandingannya
2|Fluktuasi|Naik turun|Tetap stabil,Terus naik,Terus turun,Berhenti total|perubahan yang tidak menentu, misalnya harga
2|Konsensus|Kesepakatan|Perselisihan,Kemenangan,Perlombaan,Perintah|persetujuan bersama
2|Fiktif|Rekaan|Nyata,Resmi,Terkini,Ilmiah|hanya ada dalam khayalan
2|Siklus|Daur|Garis,Puncak,Awal,Jeda|rangkaian peristiwa yang berulang secara teratur
2|Niscaya|Pasti|Mungkin,Mustahil,Jarang,Nanti|tentu, tidak boleh tidak
2|Rentan|Mudah terkena|Tahan lama,Sangat kuat,Sulit ditemukan,Jarang terjadi|peka terhadap gangguan atau penyakit
2|Remisi|Pengurangan hukuman|Penambahan hukuman,Pemindahan tahanan,Pembacaan putusan,Pemeriksaan saksi|keringanan masa pidana
3|Ambivalen|Bersifat mendua|Bersifat tegas,Bersifat sementara,Bersifat rahasia,Bersifat wajib|memiliki dua perasaan yang bertentangan sekaligus
3|Nisbi|Relatif|Mutlak,Pasti,Sempurna,Abadi|bergantung pada pembandingnya
3|Sporadis|Tidak merata|Teratur,Menyeluruh,Terus-menerus,Serentak|hanya muncul di sana sini
3|Eskalasi|Peningkatan|Penurunan,Penyelesaian,Pembagian,Pemindahan|kenaikan atau pertambahan
3|Prominen|Terkemuka|Terbelakang,Terlarang,Tersembunyi,Terpencil|menonjol dan dikenal
3|Dikotomi|Pembagian menjadi dua|Gabungan banyak unsur,Urutan kejadian,Pengulangan bunyi,Perbandingan harga|pemisahan atas dua kelompok yang bertentangan
3|Ekuivalen|Sepadan|Timpang,Terpisah,Berurutan,Berlebihan|bernilai atau berarti sama
3|Redundan|Berlebihan|Kekurangan,Seimbang,Bergantian,Tersusun|lebih dari yang diperlukan
3|Residu|Sisa|Bahan utama,Campuran,Pelarut,Hasil utama|ampas atau endapan yang tertinggal
3|Skeptis|Kurang percaya|Sangat yakin,Penuh semangat,Mudah lupa,Suka menolong|cenderung meragukan
3|Superfisial|Dangkal|Mendalam,Luas,Rumit,Kasar|hanya sampai di permukaan
3|Friksi|Perpecahan|Persatuan,Percepatan,Kemajuan,Kesepakatan|gesekan karena perbedaan pendapat
3|Kontemporer|Masa kini|Masa lampau,Masa depan,Masa kanak-kanak,Masa tunggu|semasa, dewasa ini
3|Komprehensif|Luas dan lengkap|Sempit dan dangkal,Cepat dan murah,Rumit dan mahal,Lama dan berulang|mencakup semua segi
3|Laten|Tersembunyi|Terlihat,Terlarang,Terkenal,Berulang|terpendam, tetapi bisa muncul
3|Manifestasi|Perwujudan|Penyembunyian,Penolakan,Perkiraan,Pembatalan|bentuk nyata dari sesuatu yang tidak kelihatan
3|Deviasi|Penyimpangan|Pemerataan,Perpanjangan,Pengulangan,Persetujuan|selisih dari yang seharusnya
3|Koheren|Saling berhubungan|Saling bertentangan,Saling mendahului,Saling menunggu,Berdiri sendiri|runtut dan bersangkut paut
3|Inheren|Melekat|Terpisah,Menonjol,Menular,Menurun|tidak dapat dilepaskan dari sesuatu
3|Pragmatis|Bersifat praktis|Bersifat teoretis,Bersifat rahasia,Bersifat sementara,Bersifat kuno|mengutamakan kegunaan nyata
3|Ekstensif|Luas jangkauannya|Sempit cakupannya,Mahal harganya,Tinggi mutunya,Cepat geraknya|menjangkau secara luas
3|Cergas|Tangkas|Lamban,Cerewet,Cemas,Ceroboh|giat dan cekatan
3|Galat|Kekeliruan|Kebenaran,Kemarahan,Kelebihan,Kecepatan|kesalahan, misalnya dalam pengukuran
3|Mangkus|Berhasil guna|Tepat waktu,Sia-sia,Berbahaya,Mahal|efektif atau mujarab
3|Gamang|Khawatir|Gembira,Marah,Bangga,Kenyang|merasa takut atau ngeri, misalnya di tempat tinggi
3|Sahih|Benar|Keliru,Kuno,Rahasia,Baru|sah dan tidak diragukan
3|Preseden|Contoh terdahulu|Rencana mendatang,Aturan tertulis,Pemimpin baru,Hadiah utama|kejadian lama yang dapat dijadikan acuan
3|Paradoks|Pernyataan yang tampak bertentangan|Pernyataan yang diulang,Pernyataan resmi,Pernyataan pujian,Pernyataan maaf|terdengar berlawanan, tetapi mengandung kebenaran
3|Elaborasi|Penggarapan secara cermat|Penghapusan sebagian,Penggabungan paksa,Peniruan,Penundaan|pengerjaan yang tekun dan terperinci
3|Abolisi|Peniadaan tuntutan pidana|Pengurangan masa hukuman,Penambahan hukuman,Penangkapan tersangka,Pemindahan tahanan|penghapusan proses hukum terhadap seseorang`;

const ANTONIM = `
1|Absen|Hadir|Terlambat,Pulang,Izin,Libur|tidak datang
1|Optimistis|Pesimistis|Realistis,Egoistis,Kritis,Idealis|selalu berpengharapan baik
1|Boros|Hemat|Kaya,Murah,Royal,Mewah|berlebihan dalam memakai uang
1|Mayoritas|Minoritas|Prioritas,Otoritas,Kualitas,Komunitas|jumlah terbanyak
1|Ekspor|Impor|Transpor,Produksi,Distribusi,Konsumsi|pengiriman barang ke luar negeri
1|Surplus|Defisit|Laba,Modal,Bonus,Cadangan|kelebihan
1|Kaku|Lentur|Keras,Kuat,Tegas,Padat|tidak mudah dibengkokkan
1|Modern|Kuno|Baru,Mahal,Canggih,Indah|mutakhir
1|Rumit|Sederhana|Sulit,Panjang,Penting,Lengkap|sulit dan berbelit-belit
1|Sementara|Permanen|Sebentar,Mendadak,Terakhir,Bergantian|berlaku untuk waktu terbatas
1|Rajin|Malas|Tekun,Pandai,Sibuk,Gesit|suka bekerja
1|Subur|Tandus|Luas,Hijau,Basah,Rata|baik untuk ditanami
1|Sukarela|Terpaksa|Gratis,Sengaja,Bersama,Diam-diam|atas kehendak sendiri
1|Langka|Melimpah|Mahal,Jarang,Unik,Aneh|jarang didapat
1|Cemas|Tenang|Takut,Sedih,Marah,Lelah|gelisah karena khawatir
1|Dermawan|Kikir|Murah hati,Miskin,Sombong,Boros|suka memberi
1|Produsen|Konsumen|Distributor,Investor,Donatur,Kreditur|penghasil barang atau jasa
1|Legal|Ilegal|Sah,Resmi,Moral,Formal|sesuai dengan hukum
1|Pro|Kontra|Setuju,Netral,Pasif,Ragu|mendukung
1|Hulu|Hilir|Puncak,Sumber,Tepi,Dasar|bagian atas sungai
1|Vokal|Konsonan|Suku kata,Kalimat,Intonasi,Nada|huruf a, i, u, e, o
1|Asli|Palsu|Murni,Kuno,Mahal,Baru|bukan tiruan
1|Curam|Landai|Terjal,Dalam,Licin,Sempit|sangat miring
1|Gersang|Subur|Kering,Panas,Luas,Kosong|kering dan tidak ditumbuhi tanaman
1|Hina|Mulia|Miskin,Buruk,Rendah,Malu|rendah martabatnya
1|Jinak|Liar|Ramah,Kecil,Lucu,Lemah|tidak buas
1|Kusut|Rapi|Kotor,Lusuh,Basah,Sobek|berantakan dan tidak teratur
1|Rukun|Berselisih|Damai,Bersatu,Ramah,Santun|hidup damai bersama
2|Abadi|Fana|Kekal,Lama,Suci,Kuat|tidak berkesudahan
2|Kreditur|Debitur|Investor,Direktur,Donatur,Auditor|pihak yang memberi utang
2|Abstrak|Konkret|Rumit,Umum,Indah,Samar|tidak berwujud
2|Eksplisit|Implisit|Jelas,Tertulis,Eksklusif,Ekspresif|dinyatakan terang-terangan
2|Homogen|Heterogen|Seragam,Murni,Sejenis,Padat|terdiri atas jenis yang sama
2|Makro|Mikro|Besar,Luas,Global,Umum|berskala besar
2|Vertikal|Horizontal|Diagonal,Tegak,Sejajar,Miring|tegak lurus dari bawah ke atas
2|Progresif|Regresif|Agresif,Aktif,Modern,Bertahap|bergerak ke arah kemajuan
2|Statis|Dinamis|Tetap,Praktis,Logis,Teratur|tidak bergerak atau berubah
2|Internal|Eksternal|Nasional,Formal,Global,Integral|menyangkut bagian dalam
2|Subjektif|Objektif|Selektif,Kolektif,Pribadi,Memihak|menurut pandangan sendiri
2|Sentralisasi|Desentralisasi|Pemusatan,Globalisasi,Urbanisasi,Organisasi|pemusatan wewenang
2|Inflasi|Deflasi|Devaluasi,Investasi,Akumulasi,Spekulasi|kenaikan harga secara umum dan terus-menerus
2|Individual|Kolektif|Pribadi,Selektif,Mandiri,Egois|dilakukan sendiri-sendiri
2|Prolog|Epilog|Dialog,Monolog,Katalog,Pembuka|bagian pembuka cerita
2|Gasal|Genap|Ganjil,Bulat,Pecahan,Banyak|tidak habis dibagi dua
2|Destruktif|Konstruktif|Instruktif,Merusak,Deskriptif,Intuitif|bersifat merusak
2|Elastis|Kaku|Lentur,Tipis,Kenyal,Licin|mudah berubah bentuk dan kembali lagi
2|Otokrasi|Demokrasi|Birokrasi,Aristokrasi,Teknokrasi,Monarki|pemerintahan yang berkuasa mutlak di tangan satu orang
2|Antipati|Simpati|Benci,Curiga,Dengki,Telepati|perasaan tidak suka yang kuat
2|Nomaden|Menetap|Berpindah,Berburu,Bertani,Merantau|hidup berpindah-pindah
2|Skeptis|Yakin|Ragu,Curiga,Sinis,Takut|kurang percaya
2|Amatir|Profesional|Pemula,Populer,Tradisional,Sukarela|melakukan sesuatu sebagai kesenangan, bukan pekerjaan
2|Fiktif|Nyata|Khayal,Rekaan,Lucu,Aneh|hanya ada dalam khayalan
2|Kontinu|Terputus-putus|Berkelanjutan,Teratur,Perlahan,Bersamaan|terus-menerus tanpa henti
2|Monoton|Bervariasi|Membosankan,Berulang,Lambat,Teratur|itu-itu saja
2|Introver|Ekstrover|Pendiam,Pemalu,Egois,Sensitif|lebih tertuju ke dalam diri sendiri
2|Tentatif|Pasti|Sementara,Tertulis,Rahasia,Mendadak|masih dapat berubah
2|Superior|Inferior|Unggul,Interior,Senior,Eksterior|lebih tinggi mutu atau kedudukannya
2|Absolut|Relatif|Mutlak,Pasti,Sempurna,Nyata|tidak terbatas dan tanpa syarat
2|Deduksi|Induksi|Reduksi,Produksi,Konklusi,Konstruksi|penarikan kesimpulan dari umum ke khusus
2|Imigrasi|Emigrasi|Transmigrasi,Urbanisasi,Repatriasi,Navigasi|perpindahan masuk ke suatu negara
2|Bongsor|Kerdil|Tinggi,Gemuk,Kuat,Sehat|bertubuh lebih besar daripada umurnya
2|Efisien|Boros|Hemat,Cepat,Tepat,Rapi|tidak membuang waktu, tenaga, atau biaya
2|Zalim|Adil|Kejam,Bengis,Kuat,Licik|bertindak sewenang-wenang
3|Mutlak|Nisbi|Pasti,Absolut,Penuh,Kuat|tidak bergantung pada apa pun
3|Konvergen|Divergen|Paralel,Memusat,Searah,Berulang|menuju ke satu titik
3|Apriori|Aposteriori|Prioritas,Asumsi,Hipotesis,Teori|beranggapan sebelum mengetahui keadaan sebenarnya
3|Egoisme|Altruisme|Individualisme,Optimisme,Hedonisme,Nasionalisme|sikap mementingkan diri sendiri
3|Esoterik|Eksoterik|Misterius,Eksotis,Estetis,Historis|hanya dipahami oleh kalangan tertentu
3|Mudarat|Manfaat|Kerugian,Bahaya,Dosa,Musibah|sesuatu yang merugikan
3|Canggung|Luwes|Kikuk,Malu,Gugup,Takut|kaku dan tidak terbiasa
3|Acuh|Abai|Peduli,Ingat,Hormat,Ramah|peduli atau menghiraukan, bukan sebaliknya
3|Konservatif|Progresif|Kolot,Defensif,Selektif,Preventif|mempertahankan keadaan dan kebiasaan lama
3|Preventif|Kuratif|Aktif,Protektif,Defensif,Intensif|bersifat mencegah
3|Takzim|Kurang ajar|Hormat,Santun,Ramah,Tunduk|amat hormat dan sopan
3|Nyaring|Sayup|Merdu,Keras,Lantang,Bising|terdengar jelas dan lantang`;

const baca = t => t.trim().split('\n').map(b => { const [lv, k, j, p, arti] = b.split('|'); return { lv: +lv, k, j, p: p.split(','), arti }; });
const SIN = baca(SINONIM), ANT = baca(ANTONIM);
const kata = (bank, nama, q, lawan) => lv => () => {
  const e = dek(nama + lv, bank.filter(x => x.lv === lv));
  return { q, s: e.k, c: [e.j, ...e.p], ex: `${e.k} berarti ${e.arti}. ${lawan ? 'Lawan katanya' : 'Persamaannya'} ${kecil(e.j)}.`, d: { e } };
};
const sin = kata(SIN, 'sinonim', 'Kata yang artinya sama dengan', false), ant = kata(ANT, 'antonim', 'Lawan kata dari', true);

/* ---- Analogi ----
   nama: { k: kalimat hubungan, u: b tunggal untuk tiap a, sym: urutan boleh dibalik, x: hubungan mirip yang tak boleh jadi pengecoh } */
const H = {
  ibukota: { u: 1, k: (a, b) => `Ibu kota ${a} adalah ${b}`, x: ['uang'], p: 'Jepang:Tokyo,Thailand:Bangkok,Mesir:Kairo,Prancis:Paris,Korea Selatan:Seoul,Filipina:Manila,Vietnam:Hanoi,Kanada:Ottawa,Australia:Canberra,Turki:Ankara,Spanyol:Madrid,Italia:Roma' },
  uang: { u: 1, k: (a, b) => `Mata uang ${a} adalah ${kecil(b)}`, x: ['ibukota'], p: 'Jepang:Yen,Thailand:Baht,Malaysia:Ringgit,India:Rupee,Korea Selatan:Won,Vietnam:Dong,Tiongkok:Yuan,Inggris:Pound sterling,Rusia:Rubel,Indonesia:Rupiah' },
  suara: { u: 1, k: (a, b) => `${a} bersuara dengan ${kecil(b)}`, x: [], p: 'Kuda:Meringkik,Sapi:Melenguh,Kambing:Mengembik,Ayam jantan:Berkokok,Anjing:Menggonggong,Kucing:Mengeong,Singa:Mengaum,Ular:Mendesis,Lebah:Mendengung,Serigala:Melolong' },
  ukur: { u: 1, k: (a, b) => `${a} mengukur ${kecil(b)}`, x: ['fungsi', 'alat'], p: 'Termometer:Suhu,Barometer:Tekanan udara,Anemometer:Kecepatan angin,Higrometer:Kelembapan udara,Seismograf:Getaran gempa,Stopwatch:Waktu,Timbangan:Berat,Tensimeter:Tekanan darah,Amperemeter:Kuat arus listrik,Penggaris:Panjang' },
  ilmu: { u: 1, k: (a, b) => `${a} mempelajari ${kecil(b)}`, x: [], p: 'Botani:Tumbuhan,Astronomi:Benda langit,Entomologi:Serangga,Ornitologi:Burung,Meteorologi:Cuaca,Arkeologi:Peninggalan purbakala,Mikologi:Jamur,Demografi:Kependudukan,Linguistik:Bahasa,Vulkanologi:Gunung api,Kardiologi:Jantung' },
  tempat: { u: 1, k: (a, b) => `${a} bekerja di ${kecil(b)}`, x: ['pimpin', 'alat'], p: 'Dosen:Kampus,Hakim:Pengadilan,Petani:Sawah,Nelayan:Laut,Koki:Dapur,Pustakawan:Perpustakaan,Apoteker:Apotek,Montir:Bengkel,Penambang:Tambang,Pilot:Kokpit' },
  alat: { k: (a, b) => `${a} bekerja memakai ${kecil(b)}`, x: ['tempat', 'ukur', 'fungsi', 'karya'], p: 'Penjahit:Jarum,Petani:Cangkul,Nelayan:Jala,Tukang kayu:Gergaji,Dokter:Stetoskop,Pelukis:Kuas,Fotografer:Kamera,Astronom:Teleskop,Pemahat:Pahat,Penulis:Pena' },
  karya: { k: (a, b) => `${a} menghasilkan ${kecil(b)}`, x: ['bahan', 'sebab', 'tahap', 'alat'], p: 'Penyair:Puisi,Komponis:Lagu,Novelis:Novel,Pematung:Patung,Penjahit:Pakaian,Koki:Masakan,Kartunis:Kartun,Programmer:Aplikasi,Wartawan:Berita,Sutradara:Film' },
  bagian: { k: (a, b) => `${a} adalah bagian dari ${kecil(b)}`, x: ['jenis', 'kumpulan', 'bahan', 'tahap'], p: 'Roda:Mobil,Halaman:Buku,Jari:Tangan,Kelopak:Bunga,Atap:Rumah,Senar:Gitar,Bait:Puisi,Layar:Telepon,Akar:Pohon,Laci:Meja' },
  jenis: { k: (a, b) => `${a} adalah salah satu jenis ${kecil(b)}`, x: ['bagian', 'kumpulan', 'sinonim', 'tahap'], p: 'Mawar:Bunga,Elang:Burung,Paus:Mamalia,Biola:Alat musik,Kemeja:Pakaian,Emas:Logam,Segitiga:Bangun datar,Renang:Olahraga,Semut:Serangga,Padi:Tanaman' },
  bahan: { k: (a, b) => `${a} adalah bahan untuk membuat ${kecil(b)}`, x: ['bagian', 'tahap', 'karya', 'sebab'], p: 'Tepung:Roti,Kedelai:Tempe,Benang:Kain,Kayu:Kursi,Susu:Keju,Tanah liat:Gerabah,Karet:Ban,Pasir kuarsa:Kaca,Kulit:Sepatu,Beras:Lontong' },
  sebab: { k: (a, b) => `${a} dapat menyebabkan ${kecil(b)}`, x: ['tahap', 'derajat', 'karya', 'bahan'], p: 'Hujan lebat:Banjir,Kemarau panjang:Kekeringan,Begadang:Mengantuk,Penggundulan hutan:Longsor,Kelalaian:Kecelakaan,Gempa bawah laut:Tsunami,Korsleting:Kebakaran,Kurang makan:Lapar' },
  fungsi: { k: (a, b) => `${a} dipakai untuk ${kecil(b)}`, x: ['organ', 'ukur', 'alat'], p: 'Pisau:Memotong,Pensil:Menulis,Kompor:Memasak,Gembok:Mengunci,Jarum:Menjahit,Ember:Menampung,Lampu:Menerangi,Selimut:Menghangatkan,Kulkas:Mendinginkan,Penghapus:Menghapus' },
  organ: { u: 1, k: (a, b) => `${a} berfungsi untuk ${kecil(b)}`, x: ['fungsi'], p: 'Mata:Melihat,Telinga:Mendengar,Hidung:Mencium,Lidah:Mengecap,Kaki:Berjalan,Gigi:Mengunyah,Paru-paru:Bernapas,Otak:Berpikir' },
  derajat: { k: (a, b) => `${b} adalah tingkat yang lebih kuat dari ${kecil(a)}`, x: ['sinonim', 'antonim', 'sebab', 'tahap'], p: 'Hangat:Panas,Sejuk:Dingin,Angin:Topan,Pandai:Jenius,Marah:Murka,Besar:Raksasa,Kagum:Takjub,Hujan:Badai' },
  antonim: { sym: 1, k: (a, b) => `${a} adalah lawan kata ${kecil(b)}`, x: ['derajat'], p: 'Tinggi:Rendah,Terang:Gelap,Siang:Malam,Untung:Rugi,Naik:Turun,Awal:Akhir,Kawan:Lawan,Tawa:Tangis,Kuat:Lemah,Pintu masuk:Pintu keluar' },
  sinonim: { sym: 1, k: (a, b) => `${a} sama artinya dengan ${kecil(b)}`, x: ['derajat', 'jenis'], p: 'Cantik:Elok,Pintar:Cerdas,Cepat:Lekas,Karyawan:Pegawai,Senang:Gembira,Sulit:Sukar,Kabar:Berita,Takut:Gentar,Usia:Umur,Ragu:Bimbang' },
  tahap: { u: 1, k: (a, b) => `${a} tumbuh menjadi ${kecil(b)}`, x: ['bahan', 'sebab', 'derajat', 'karya'], p: 'Ulat:Kupu-kupu,Berudu:Katak,Jentik:Nyamuk,Kuncup:Bunga mekar,Bayi:Orang dewasa,Benih:Tanaman' },
  pimpin: { u: 1, k: (a, b) => `${a} memimpin ${kecil(b)}`, x: ['tempat', 'karya', 'kumpulan'], p: 'Gubernur:Provinsi,Bupati:Kabupaten,Camat:Kecamatan,Rektor:Universitas,Nakhoda:Kapal,Presiden:Negara,Lurah:Kelurahan,Dirigen:Orkestra,Menteri:Kementerian,Pelatih:Tim' },
  kumpulan: { k: (a, b) => `Kumpulan ${kecil(a)} membentuk ${kecil(b)}`, x: ['bagian', 'jenis', 'bahan', 'tahap'], p: 'Prajurit:Pasukan,Pohon:Hutan,Pulau:Kepulauan,Kapal:Armada,Pemain:Regu,Siswa:Kelas,Kata:Kalimat,Bintang:Galaksi,Penyanyi:Paduan suara' },
};
for (const h of Object.values(H)) h.p = h.p.split(',').map(t => t.split(':'));
const NH = Object.keys(H), psg = ([a, b]) => `${a} : ${b}`;
const pisah = (p, q) => !p.some(x => q.includes(x)); // tak ada kata yang sama
const pengecoh = (h, n, sudah) => {
  const out = [];
  for (const k of shuf(NH.filter(k => k !== h && !H[h].x.includes(k) && !H[k].x.includes(h)))) {
    const p = pick(H[k].p); if (out.length < n && [...sudah, ...out.map(o => o.p)].every(q => pisah(p, q))) out.push({ k, p });
  }
  return out;
};
const analogi = lv => () => {
  if (lv === 1) {
    const h = dek('analogi1', NH.filter(k => H[k].u)), [A, B, ...S] = shuf(H[h].p);
    return { q: 'Lengkapi hubungan kata ini', s: `${psg(A)} = ${B[0]} : …`, c: [B[1], A[1], ...S.slice(0, 3).map(x => x[1])], ex: `${H[h].k(...A)}. ${H[h].k(...B)}.`, d: { h, A, B } };
  }
  const h = dek('analogi' + lv, NH.filter(k => lv === 2 || !H[k].sym)), [A, B, C] = shuf(H[h].p), balik = lv === 3 ? [[C[1], C[0]]] : [];
  const w = pengecoh(h, 4 - balik.length, [A, B, ...balik]);
  return { q: 'Pilih pasangan kata yang hubungannya sama dengan', s: psg(A), c: [psg(B), ...balik.map(psg), ...w.map(o => psg(o.p))], ex: `${H[h].k(...A)}. ${H[h].k(...B)}.${balik.length ? ` Pada ${psg(balik[0])}, urutannya terbalik.` : ''}`, d: { h, A, B, w: w.map(o => o.k), balik } };
};

/* ---- Silogisme ---- pengecoh dipilih dengan memeriksa semua kemungkinan model */
const ORANG = ['auditor', 'sarjana', 'atlet', 'penulis', 'perenang', 'dosen', 'pendaki', 'fotografer', 'pemain catur', 'penyanyi', 'relawan', 'pengusaha', 'pelukis', 'penerjemah', 'pesepeda', 'petani'];
const NAMA = ['Rani', 'Bayu', 'Dewi', 'Agus', 'Sari', 'Budi', 'Maya', 'Tono'];
const TAKADA = 'Tidak ada kesimpulan yang pasti benar';
// pernyataan himpunan: [bentuk, a, b]; perorangan: ['ia', 0, x] atau ['bukan', 0, x]
const MODEL = []; for (let m = 1; m < 256; m++) { const isi = [...Array(8).keys()].filter(r => m >> r & 1); if ([0, 1, 2].every(k => isi.some(r => r >> k & 1))) for (const o of isi) MODEL.push({ isi, o }); }
const di = (r, k) => r >> k & 1;
const benar = ([f, a, b], { isi, o }) => f === 'semua' ? isi.every(r => !di(r, a) || di(r, b)) : f === 'ada' ? isi.some(r => di(r, a) && di(r, b)) : f === 'tiada' ? !isi.some(r => di(r, a) && di(r, b)) : f === 'adabukan' ? isi.some(r => di(r, a) && !di(r, b)) : f === 'ia' ? !!di(o, b) : !di(o, b);
const himpunan = (prem, simpul) => () => {
  const N = shuf(ORANG).slice(0, 3), P = pick(NAMA), orang = prem.some(p => p[0] === 'ia' || p[0] === 'bukan');
  const teks = ([f, a, b]) => ({ semua: `Semua ${N[a]} adalah ${N[b]}`, ada: `Sebagian ${N[a]} adalah ${N[b]}`, tiada: `Tidak ada ${N[a]} yang merupakan ${N[b]}`, adabukan: `Sebagian ${N[a]} bukan ${N[b]}`, ia: `${P} adalah ${N[b]}`, bukan: `${P} bukan ${N[b]}` })[f];
  const M = MODEL.filter(m => prem.every(p => benar(p, m))), semua = [];
  if (orang) for (const x of [0, 1]) semua.push(['ia', 0, x], ['bukan', 0, x]);
  for (const f of orang ? ['semua', 'tiada'] : ['semua', 'ada', 'tiada', 'adabukan']) for (const a of [0, 1, 2]) for (const b of [0, 1, 2]) if (a !== b && !(orang && (a === 2 || b === 2))) semua.push([f, a, b]);
  const salah = semua.filter(p => !M.every(m => benar(p, m))), ujung = simpul || [0, 0, 2];
  const dekat = p => orang ? p[0] === 'ia' || p[0] === 'bukan' : [p[1], p[2]].sort().join() === [ujung[1], ujung[2]].sort().join();
  const w = [...shuf(salah.filter(dekat)), ...shuf(salah.filter(p => !dekat(p)))].slice(0, simpul ? 3 : 4);
  const c = shuf([...(simpul ? [simpul] : []), ...w].map(teks)); c.push(TAKADA);
  return { q: 'Kesimpulan yang pasti benar adalah', p: prem.map(p => teks(p) + '.'), c, a: simpul ? c.indexOf(teks(simpul)) : 4, N, P, d: {} };
};
const jelas = (f, g) => () => { const r = f(); r.ex = g(r.N, r.P); return r; };
const HIMP = {
  1: [
    jelas(himpunan([['semua', 0, 1], ['semua', 1, 2]], ['semua', 0, 2]), N => `Setiap ${N[0]} pasti ${N[1]}, dan setiap ${N[1]} pasti ${N[2]}. Jadi setiap ${N[0]} juga ${N[2]}.`),
    jelas(himpunan([['semua', 0, 1], ['bukan', 0, 1]], ['bukan', 0, 0]), (N, P) => `Kalau ${P} seorang ${N[0]}, ia pasti ${N[1]}. Karena bukan ${N[1]}, ${P} bukan ${N[0]}.`),
    jelas(himpunan([['semua', 0, 1], ['ia', 0, 0]], ['ia', 0, 1]), (N, P) => `${P} termasuk ${N[0]}, dan semua ${N[0]} adalah ${N[1]}.`),
  ],
  2: [
    jelas(himpunan([['semua', 0, 1], ['ada', 2, 0]], ['ada', 2, 1]), N => `${besar(N[2])} yang juga ${N[0]} pasti ${N[1]}. Jadi sebagian ${N[2]} adalah ${N[1]}.`),
    jelas(himpunan([['semua', 0, 1], ['tiada', 2, 1]], ['tiada', 2, 0]), N => `Semua ${N[0]} ada di kelompok ${N[1]}, sedangkan ${N[2]} sama sekali di luar kelompok itu. Jadi ${N[2]} dan ${N[0]} tidak beririsan.`),
    jelas(himpunan([['semua', 0, 1], ['ia', 0, 1]], null), (N, P) => `Semua ${N[0]} adalah ${N[1]}, tetapi tidak semua ${N[1]} harus ${N[0]}. ${P} bisa ${N[0]}, bisa juga bukan.`),
  ],
  3: [
    jelas(himpunan([['tiada', 0, 1], ['ada', 2, 0]], ['adabukan', 2, 1]), N => `${besar(N[2])} yang juga ${N[0]} tidak mungkin ${N[1]}. Jadi sebagian ${N[2]} bukan ${N[1]}.`),
    jelas(himpunan([['semua', 0, 1], ['semua', 2, 1]], null), N => `${besar(N[0])} dan ${N[2]} sama-sama ${N[1]}, tetapi keduanya bisa beririsan atau terpisah. Hubungannya tidak pasti.`),
    jelas(himpunan([['ada', 0, 1], ['ada', 1, 2]], null), N => `${besar(N[1])} yang termasuk ${N[0]} belum tentu sama dengan ${N[1]} yang termasuk ${N[2]}. Dua kata "sebagian" tidak bisa disambungkan.`),
  ],
};
const RANTAI = [['hujan turun', 'lapangan basah', 'pertandingan ditunda'], ['harga pupuk naik', 'biaya tanam naik', 'harga beras naik'], ['dokumen lengkap', 'berkas diproses', 'izin terbit'], ['listrik padam', 'server mati', 'layanan berhenti'], ['Rani rajin belajar', 'Rani lulus ujian', 'Rani naik pangkat'], ['jalan ditutup', 'lalu lintas macet', 'Budi terlambat'], ['anggaran disetujui', 'proyek dimulai', 'pekerja direkrut'], ['kapal tiba', 'barang dibongkar', 'gudang penuh']];
const tidak = { 'hujan turun': 'hujan tidak turun', 'harga pupuk naik': 'harga pupuk tidak naik', 'biaya tanam naik': 'biaya tanam tidak naik', 'harga beras naik': 'harga beras tidak naik', 'lalu lintas macet': 'lalu lintas tidak macet' };
const neg = t => { if (tidak[t]) return tidak[t]; const w = t.split(' '), i = t === 'Rani rajin belajar' || t === 'Rani lulus ujian' || t === 'Rani naik pangkat' ? 1 : w.length - 1; return [...w.slice(0, i), 'tidak', ...w.slice(i)].join(' '); };
// literal: ±1..3; pernyataan: [literal] atau [literal, literal] = jika-maka
const nil = (l, v) => l > 0 ? !!(v >> l - 1 & 1) : !(v >> -l - 1 & 1), betul = (p, v) => p.length === 1 ? nil(p[0], v) : !nil(p[0], v) || nil(p[1], v);
const jika = (prem, simpul, ex) => () => {
  const R = pick(RANTAI), L = l => l > 0 ? R[l - 1] : neg(R[-l - 1]), teks = p => p.length === 1 ? besar(L(p[0])) : `Jika ${L(p[0])}, ${L(p[1])}`;
  const V = [0, 1, 2, 3, 4, 5, 6, 7].filter(v => prem.every(p => betul(p, v))), pakai = [...new Set(prem.flat().map(Math.abs))], lit = pakai.flatMap(x => [x, -x]);
  const fakta = prem.some(p => p.length === 1), semua = fakta ? lit.map(l => [l]) : []; for (const a of lit) for (const b of lit) if (Math.abs(a) !== Math.abs(b)) semua.push([a, b]);
  const salah = semua.filter(p => !V.every(v => betul(p, v))), w = [...shuf(salah.filter(p => (p.length === 1) === fakta)), ...shuf(salah.filter(p => (p.length === 1) !== fakta))].slice(0, simpul ? 3 : 4);
  const c = shuf([...(simpul ? [simpul] : []), ...w].map(teks)); c.push(TAKADA);
  return { q: 'Kesimpulan yang pasti benar adalah', p: prem.map(p => teks(p) + '.'), c, a: simpul ? c.indexOf(teks(simpul)) : 4, ex: ex(L), d: {} };
};
const SYARAT = {
  1: [jika([[1, 2], [1]], [2], L => `Syaratnya terpenuhi: ${L(1)}. Jadi ${L(2)}.`)],
  2: [jika([[1, 2], [-2]], [-1], L => `Andai ${L(1)}, pasti ${L(2)}. Kenyataannya ${L(-2)}, jadi ${L(-1)}.`), jika([[1, 2], [2, 3]], [1, 3], L => `Sambungkan kedua syarat: ${L(1)}, lalu ${L(2)}, lalu ${L(3)}.`)],
  3: [jika([[1, 2], [2, 3], [-3]], [-1], L => `Mundur dari akhir: karena ${L(-3)}, maka ${L(-2)}. Karena ${L(-2)}, maka ${L(-1)}.`), jika([[1, 2], [2]], null, L => `Aturannya hanya berlaku satu arah. ${besar(L(2))} bisa karena hal lain, jadi belum tentu ${L(1)}.`)],
};
const silogisme = lv => () => dek('silogisme' + lv, [...HIMP[lv], ...SYARAT[lv]])();

const T = {};
for (const lv of [1, 2, 3]) { T['sin' + lv] = ['sinonim', lv, sin(lv)]; T['ant' + lv] = ['antonim', lv, ant(lv)]; T['ana' + lv] = ['analogi', lv, analogi(lv)]; T['sil' + lv] = ['silogisme', lv, silogisme(lv)]; }
SOAL.tambah('verbal', 'Verbal', { sinonim: 'Sinonim', antonim: 'Antonim', analogi: 'Analogi kata', silogisme: 'Silogisme' }, T);
SOAL.bank = { SIN, ANT, H };
}
