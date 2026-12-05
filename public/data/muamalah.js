window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: `muamalah`, nama: `Fiqh Muamalah`, icon: `💰`,
  desc: `Aturan Islam dalam jual beli, utang piutang, pekerjaan, dan kerja sama harta agar rezeki halal dan penuh berkah.`,
  subs: [

{ id: `jualbeli`, nama: `Jual Beli`, icon: `🛒`,
  desc: `Syarat sah, jual beli online, gharar, penipuan, khiyar, dan jual beli yang dilarang.`,
  q: [
{ id: `jualbeli-syarat-sah`,
  title: `Apa saja syarat sah jual beli dalam Islam?`,
  kw: [`syarat`, `sah`, `jual`, `beli`, `akad`, `ridha`, `tawar`, `menawar`, `dagang`, `berdagang`],
  cari: `syarat sah jual beli`,
  short: `Jual beli hukum asalnya halal. Syaratnya: saling ridha, penjual dan pembeli layak bertransaksi, barangnya halal, boleh dimanfaatkan, dimiliki penjual, bisa diserahkan, serta harganya jelas.`,
  dalil: [
    { t: `q`, ar: `وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا`, id: `"Allah menghalalkan jual beli dan mengharamkan riba."`, ref: `QS. Al-Baqarah: 275` },
    { t: `q`, ar: `إِلَّا أَنْ تَكُونَ تِجَارَةً عَنْ تَرَاضٍ مِنْكُمْ`, id: `"Wahai orang-orang yang beriman, janganlah kamu saling memakan harta sesamamu dengan cara yang batil, kecuali dengan jalan perniagaan yang berlaku dengan suka sama suka di antara kamu."`, ref: `QS. An-Nisa: 29` },
    { t: `h`, id: `"Sesungguhnya jual beli itu hanya sah dengan saling ridha."`, ref: `HR. Ibnu Majah no. 2185; dinilai shahih oleh sebagian ulama hadits` }
  ],
  rinci: [
    `Tawar-menawar adalah hal yang biasa dan dibolehkan selama tidak ada penipuan; yang penting akhirnya kedua pihak ridha pada harga.`,
    `Barang harus halal dan bermanfaat secara syariat. Menjual khamr, babi, bangkai, dan barang haram lainnya tidak sah.`,
    `Penjual harus memiliki barang atau diizinkan menjualnya, dan barang bisa diserahkan.`,
    `Sebagian ulama membolehkan akad lewat ucapan, tulisan, atau kebiasaan setempat (misalnya langsung ambil dan bayar di kasir), selama jelas ridhanya.`
  ],
  khilaf: `Ulama berbeda dalam rincian bentuk ijab-qabul (harus berucap atau cukup dengan kebiasaan). Pendapat yang kuat menurut banyak ulama: sah dengan apa pun yang menunjukkan ridha menurut adat. Untuk kasus rumit, tanyakan kepada ustadz.`,
  buku: [`Shahih Fiqh Sunnah (Abu Malik Kamal)`, `Al-Mulakhkhas al-Fiqhi (Shalih Al-Fauzan)`],
  cek: true },

{ id: `jualbeli-online`,
  title: `Bagaimana hukum jual beli online dan COD?`,
  kw: [`online`, `daring`, `marketplace`, `cod`, `shopee`, `tokopedia`, `bayar di tempat`, `toko online`, `transfer`],
  cari: `hukum jual beli online`,
  short: `Jual beli online dibolehkan selama rukun dan syaratnya terpenuhi: barang halal, sifatnya dijelaskan dengan jelas, harga jelas, dan kedua pihak ridha. COD juga boleh.`,
  dalil: [
    { t: `h`, id: `"Kaum muslimin itu terikat dengan syarat-syarat (kesepakatan) mereka."`, ref: `HR. Abu Dawud no. 3594; dinilai shahih oleh Al-Albani (Irwa'ul Ghalil no. 1303)` },
    { t: `q`, id: `"...kecuali dengan jalan perniagaan yang berlaku dengan suka sama suka di antara kamu."`, ref: `QS. An-Nisa: 29` }
  ],
  rinci: [
    `Tidak ada dalil khusus tentang online; hukumnya mengikuti kaidah jual beli umum dan adat yang tidak menyelisihi syariat.`,
    `Penjual wajib jujur: foto, deskripsi, dan kondisi barang harus sesuai. Menyembunyikan cacat adalah penipuan.`,
    `Pembeli yang menerima barang tidak sesuai berhak membatalkan (khiyar aib).`,
    `Dropship dan jual beli barang yang belum dimiliki punya aturan tersendiri (lihat pertanyaan terkait).`
  ],
  khilaf: `Dalam bentuk-bentuk baru (misalnya pre-order, cashback, sistem pembayaran tertentu) ulama kontemporer berbeda rincian. Cek akadnya dan tanyakan kepada ustadz jika ada unsur riba atau gharar.`,
  buku: [`Shahih Fiqh Sunnah`, `Fatawa Lajnah Da'imah (bab jual beli)`],
  cek: true },

{ id: `jualbeli-belum-dimiliki`,
  title: `Bolehkah menjual barang yang belum dimiliki (dropship)?`,
  kw: [`dropship`, `dropshipper`, `reseller`, `belum dimiliki`, `belum ada`, `stok`, `pre order`, `po`, `jual barang orang`],
  cari: `dropship jual barang belum dimiliki`,
  short: `Tidak boleh menjual barang yang bukan milikmu dan belum ada di tanganmu lalu membelinya baru setelah laku. Dropship boleh jika berstatus sebagai perantara (makelar) dengan izin pemilik, atau akadnya sesuai syariat.`,
  dalil: [
    { t: `h`, id: `Hakim bin Hizam bertanya: "Wahai Rasulullah, ada orang yang meminta aku menjual barang yang tidak ada padaku." Beliau bersabda: "Jangan engkau jual apa yang tidak ada padamu."`, ref: `HR. Abu Dawud no. 3503, At-Tirmidzi no. 1232; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Larangannya karena mengandung risiko: barang bisa tidak didapat atau harganya berubah sehingga merugikan salah satu pihak.`,
    `Jika kamu hanya menjadi perantara yang menawarkan barang milik orang lain dan mendapat komisi (tanpa mengaku memilikinya), ulama membolehkan.`,
    `Pre-order dengan akad salam (bayar di muka, barang ditentukan sifat dan waktunya) diperbolehkan dengan syarat-syaratnya.`
  ],
  khilaf: `Ulama berbeda dalam penerapan pada dropship modern. Sebagian membolehkan jika penjual awal setuju dan kamu bertindak sebagai wakil/perantara. Pastikan akadnya jelas atau tanyakan kepada ustadz.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Shahih Fiqh Sunnah`],
  cek: true },

{ id: `jualbeli-gharar`,
  title: `Apa itu gharar dan mengapa jual beli yang mengandung gharar dilarang?`,
  kw: [`gharar`, `ketidakjelasan`, `untung-untungan`, `spekulasi`, `ijon`, `tebasan`, `kantong`, `judi`],
  cari: `jual beli gharar`,
  short: `Gharar adalah ketidakjelasan besar dalam akad (barang, harga, atau kemampuan menyerahkan). Rasulullah ﷺ melarangnya karena bisa menimbulkan sengketa dan memakan harta dengan cara batil.`,
  dalil: [
    { t: `h`, id: `Abu Hurairah: "Rasulullah ﷺ melarang jual beli hashah (lemparan kerikil) dan jual beli gharar."`, ref: `HR. Muslim no. 1513` }
  ],
  rinci: [
    `Contoh klasik: menjual ikan yang masih di dalam air atau burung yang masih terbang, serta jual beli anak hewan yang masih di kandungan.`,
    `Yang dilarang adalah gharar yang besar dan pada pokok akad. Gharar yang sangat kecil atau tidak bisa dihindari (seperti pondasi rumah yang tidak terlihat) dimaafkan.`,
    `Hukum asal gharar mirip dengan judi (maysir) karena untung-untungan.`
  ],
  khilaf: `Ulama sepakat gharar besar dilarang. Perbedaan hanya pada batas "kecil" dan "besar" pada kasus tertentu, dan ini ditentukan ahli ilmu dengan melihat kebiasaan.`,
  buku: [`Syarh Shahih Muslim (An-Nawawi)`, `Zadul Ma'ad (Ibnul Qayyim)`],
  cek: false },

{ id: `jualbeli-penipuan-cacat`,
  title: `Bagaimana hukum menyembunyikan cacat barang atau menipu pembeli?`,
  kw: [`penipuan`, `menipu`, `cacat`, `aib`, `bohong`, `curang`, `timbangan`, `kualitas`, `palsu`, `kw`],
  cari: `menipu dalam jual beli cacat barang`,
  short: `Haram. Penjual wajib menjelaskan cacat barang. Orang yang menipu dalam jual beli terancam keras, dan pembeli berhak membatalkan jual beli.`,
  dalil: [
    { t: `h`, id: `Nabi ﷺ melewati setumpuk makanan, lalu memasukkan tangannya dan mendapati bagian bawahnya basah. Beliau bertanya: "Apa ini wahai pemilik makanan?" Ia menjawab: "Terkena hujan, ya Rasulullah." Beliau bersabda: "Mengapa tidak kamu letakkan di bagian atas agar orang dapat melihatnya? Barangsiapa menipu (kami), maka ia bukan dari golonganku."`, ref: `HR. Muslim no. 102` },
    { t: `h`, id: `"Seorang muslim adalah saudara bagi muslim lainnya. Tidak halal bagi seorang muslim menjual kepada saudaranya barang yang ada cacatnya kecuali ia menjelaskannya."`, ref: `HR. Ibnu Majah no. 2246; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Termasuk menipu: mengurangi timbangan, memalsukan merek, menutupi kerusakan, dan memberi deskripsi bohong.`,
    `Pembeli yang tertipu boleh mengembalikan barang atau meminta ganti rugi.`,
    `Menjual barang KW dengan mengaku asli adalah penipuan; jika dijelaskan jujur bahwa itu tiruan dan tidak melanggar hak orang lain, barang boleh dijual.`
  ],
  khilaf: `Tidak ada khilaf dalam keharamannya. Adapun rincian ganti rugi pada kasus tertentu dikembalikan kepada ahli ilmu atau hakim.`,
  buku: [`Shahih Muslim`, `Shahih Fiqh Sunnah`],
  cek: true },

{ id: `jualbeli-khiyar`,
  title: `Apa itu khiyar dan kapan pembeli boleh membatalkan jual beli?`,
  kw: [`khiyar`, `batal`, `membatalkan`, `retur`, `kembalikan`, `tukar`, `garansi`, `menyesal`, `majelis`],
  cari: `khiyar majelis jual beli`,
  short: `Khiyar adalah hak memilih melanjutkan atau membatalkan jual beli. Penjual dan pembeli punya khiyar selama belum berpisah dari tempat akad, dan pembeli juga berhak memilih jika ada cacat.`,
  dalil: [
    { t: `h`, id: `"Penjual dan pembeli memiliki khiyar (hak memilih) selama keduanya belum berpisah."`, ref: `HR. Al-Bukhari dan Muslim (Kitabul Buyu'), dari Ibnu Umar` }
  ],
  rinci: [
    `Khiyar majelis: hak membatalkan selama masih di tempat akad dan belum berpisah.`,
    `Khiyar aib: hak mengembalikan barang jika ditemukan cacat yang tidak dijelaskan.`,
    `Khiyar syarat: kedua pihak menyepakati masa pertimbangan tertentu.`,
    `Toko yang menetapkan "barang tidak dapat dikembalikan" tidak menggugurkan hak pembeli bila ada cacat tersembunyi yang tidak diberitahukan.`
  ],
  khilaf: `Mayoritas ulama dan ahli hadits menetapkan khiyar majelis. Sebagian mazhab (Hanafi, Maliki) tidak memakainya. Pendapat yang kuat dalilnya adalah adanya khiyar majelis.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Al-Mughni (Ibnu Qudamah)`],
  cek: true },

{ id: `jualbeli-najasy`,
  title: `Apa hukum menawar pura-pura (najasy) dan menjual di atas jual beli orang lain?`,
  kw: [`najasy`, `nawar pura-pura`, `lelang`, `pancing harga`, `rebut pembeli`, `di atas jual beli`, `bersaing`],
  cari: `najasy jual beli`,
  short: `Haram. Najasy adalah menawar tinggi tanpa niat membeli untuk menaikkan harga. Demikian pula menyerobot transaksi saudaranya yang sudah sepakat.`,
  dalil: [
    { t: `h`, id: `Ibnu Umar: "Rasulullah ﷺ melarang najasy."`, ref: `HR. Al-Bukhari no. 2142 dan Muslim no. 1516` },
    { t: `h`, id: `"Janganlah sebagian kamu menjual di atas jual beli sebagian yang lain."`, ref: `HR. Al-Bukhari no. 2139 dan Muslim no. 1412` }
  ],
  rinci: [
    `Najasy menipu pembeli karena membuat harga tampak diminati dan lebih mahal.`,
    `Contoh menjual di atas jual beli: "Jangan beli di sana, saya jual lebih murah" setelah kedua pihak sepakat dan belum berpisah.`,
    `Bersaing sehat sebelum terjadi kesepakatan, misalnya menurunkan harga secara terbuka, tidak termasuk larangan.`
  ],
  khilaf: `Ulama sepakat najasy dilarang. Perbedaan hanya pada keabsahan akad jika terjadi najasy; yang tertipu berhak membatalkan.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Syarh Shahih Muslim (An-Nawawi)`],
  cek: false },

{ id: `jualbeli-menimbun`,
  title: `Apa hukum menimbun barang (ihtikar) untuk menunggu harga naik?`,
  kw: [`menimbun`, `timbun`, `ihtikar`, `stok`, `langka`, `harga naik`, `sembako`, `masker`, `spekulan`],
  cari: `hukum menimbun barang ihtikar`,
  short: `Haram menimbun kebutuhan pokok manusia saat dibutuhkan agar harganya naik, karena menyusahkan orang banyak.`,
  dalil: [
    { t: `h`, id: `"Tidaklah seseorang menimbun (barang) kecuali ia berbuat salah (berdosa)."`, ref: `HR. Muslim no. 1605` }
  ],
  rinci: [
    `Yang dilarang adalah membeli kebutuhan pokok lalu menahannya agar langka dan harga naik, sementara masyarakat membutuhkan.`,
    `Menyimpan stok wajar untuk usaha atau kebutuhan keluarga tanpa niat memonopoli tidak termasuk larangan.`,
    `Pemerintah berhak menindak penimbunan demi maslahat umum.`
  ],
  khilaf: `Ulama berbeda apakah larangan berlaku hanya pada makanan pokok atau pada semua barang yang dibutuhkan orang banyak. Pendapat yang kuat mencakup apa saja yang menjadi kebutuhan pokok masyarakat.`,
  buku: [`Syarh Shahih Muslim (An-Nawawi)`, `Al-Mulakhkhas al-Fiqhi`],
  cek: false },

{ id: `jualbeli-kredit`,
  title: `Bolehkah jual beli secara kredit dengan harga lebih mahal?`,
  kw: [`kredit`, `cicil`, `cicilan`, `angsuran`, `tempo`, `harga naik`, `leasing`, `motor`, `rumah`, `tunai`],
  cari: `jual beli kredit cicilan`,
  short: `Jual beli kredit langsung dari penjual dengan harga tertentu yang sudah disepakati sejak awal diperbolehkan oleh mayoritas ulama, walau harganya lebih mahal dari tunai, selama tidak ada bunga dan denda keterlambatan.`,
  dalil: [
    { t: `h`, id: `Aisyah: "Nabi ﷺ membeli makanan dari seorang Yahudi dengan pembayaran tempo, dan beliau menggadaikan baju besinya kepadanya."`, ref: `HR. Al-Bukhari no. 2068 dan Muslim no. 1603` },
    { t: `h`, id: `Nabi ﷺ melarang dua jual beli dalam satu jual beli (misalnya harga tunai dan kredit digabung tanpa kejelasan akad).`, ref: `HR. At-Tirmidzi no. 1231, An-Nasa'i; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Harga harus jelas pada saat akad (misalnya "kredit 12 bulan total Rp X"). Tidak boleh berbunga mengambang atau naik jika telat bayar.`,
    `Tidak boleh ada denda keterlambatan dalam bentuk tambahan uang.`,
    `Kredit lewat bank atau leasing yang memakai bunga termasuk riba, kecuali akadnya benar-benar jual beli langsung yang sesuai syariat.`
  ],
  khilaf: `Sebagian ulama melarang harga kredit lebih tinggi dari tunai. Mayoritas ulama kontemporer, termasuk Ibnu Baz dan Ibnu Utsaimin, membolehkannya dengan syarat di atas. Periksa akad kredit Anda secara teliti.`,
  buku: [`Majmu' Fatawa Ibnu Baz`, `Asy-Syarhul Mumti' (Ibnu Utsaimin)`],
  cek: true },

{ id: `jualbeli-uang-muka`,
  title: `Apakah uang muka (DP) boleh hangus jika pembeli membatalkan?`,
  kw: [`uang muka`, `dp`, `hangus`, `urbun`, `booking`, `tanda jadi`, `panjar`, `batal beli`],
  cari: `uang muka DP hangus urbun`,
  short: `Ulama berbeda pendapat. Jika akadnya jelas dan disepakati, sebagian ulama membolehkan DP hangus sebagai kompensasi kerugian penjual; sebagian lain melarang karena memakan harta tanpa imbalan.`,
  dalil: [
    { t: `h`, id: `"Kaum muslimin itu terikat dengan syarat-syarat (kesepakatan) mereka."`, ref: `HR. Abu Dawud no. 3594; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Hadits yang melarang jual beli 'urbun' (HR. Abu Dawud no. 3502) dinilai lemah, sehingga tidak bisa jadi dalil.`,
    `Jika DP hanya sebagai kompensasi kerugian nyata penjual (barang ditahan, kesempatan hilang), lebih diterima; jika berlebihan, pembeli berhak meminta kembali sebagiannya.`,
    `Pastikan syarat DP ditulis jelas sebelum membayar.`
  ],
  khilaf: `Mazhab Hanbali membolehkan; mayoritas ulama lainnya melarang. Lembaga fiqh kontemporer umumnya membolehkan dengan batas wajar. Ini masalah ijtihadiyah, tanyakan kepada ustadz untuk kasus Anda.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Fatawa Lajnah Da'imah`],
  cek: true }
  ]
},

{ id: `riba`, nama: `Riba`, icon: `⚠️`,
  desc: `Pengertian riba, jenisnya, bunga bank, denda keterlambatan, dan cara bertaubat darinya.`,
  q: [
{ id: `riba-bunga-bank`,
  title: `Apakah bunga bank termasuk riba?`,
  kw: [`riba`, `bunga`, `bank`, `kredit`, `pinjaman`, `utang`, `hutang`, `deposito`, `tabungan`],
  cari: `riba bunga bank`,
  short: `Riba haram berdasarkan Al-Qur'an, sunnah, dan ijma'. Bunga pinjaman yang disyaratkan (tambahan karena waktu) termasuk riba.`,
  dalil: [
    { t: `q`, ar: `وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا`, id: `"Allah menghalalkan jual beli dan mengharamkan riba."`, ref: `QS. Al-Baqarah: 275` },
    { t: `q`, id: `"Wahai orang-orang yang beriman, bertakwalah kepada Allah dan tinggalkan sisa riba jika kamu orang beriman."`, ref: `QS. Al-Baqarah: 278-279` },
    { t: `h`, id: `Jabir: "Rasulullah ﷺ melaknat pemakan riba, pemberinya, penulisnya, dan dua saksinya." Beliau bersabda: "Mereka semua sama."`, ref: `HR. Muslim no. 1598` }
  ],
  rinci: [
    `Setiap pinjaman yang menarik manfaat tambahan adalah riba; kaidah ini dinukil Ibnul Mundzir sebagai ijma' ulama.`,
    `Solusinya: jual beli yang halal, kerja sama bagi hasil yang sesuai syariat, atau pinjaman tanpa tambahan.`
  ],
  khilaf: `Penilaian rinci terhadap produk bank tertentu membutuhkan fatwa para ulama dan lembaga fatwa yang terpercaya.`,
  buku: [`Al-Ijma' (Ibnul Mundzir)`, `Al-Mughni (Ibnu Qudamah)`],
  cek: true },

{ id: `riba-macam`,
  title: `Apa itu riba dan apa saja jenisnya?`,
  kw: [`riba`, `macam`, `jenis`, `fadhl`, `nasiah`, `nasi'ah`, `pengertian`, `qardh`, `tambahan`],
  cari: `macam-macam riba`,
  short: `Riba adalah tambahan yang diharamkan dalam pertukaran harta atau pinjaman. Jenis utama: riba nasi'ah (tambahan karena penundaan waktu) dan riba fadhl (kelebihan saat tukar barang sejenis).`,
  dalil: [
    { t: `h`, id: `"Emas dengan emas, perak dengan perak, gandum dengan gandum, jewawut dengan jewawut, kurma dengan kurma, garam dengan garam, harus sama takarannya dan tunai. Jika jenisnya berbeda, juallah sesuka kalian asalkan tunai."`, ref: `HR. Muslim no. 1587, dari Ubadah bin Ash-Shamit (Shahih Muslim, Kitabul Musaqah)` }
  ],
  rinci: [
    `Riba nasi'ah: kelebihan karena tempo, termasuk bunga utang. Ini riba yang paling jelas (riba jahiliyah).`,
    `Riba fadhl: menukar barang ribawi sejenis dengan takaran tidak sama, misalnya emas 10 gram dengan emas 11 gram.`,
    `Penjelasan rinci tentang barang ribawi dan cabangnya cukup panjang; tanyakan kepada ustadz untuk kasus tertentu.`
  ],
  khilaf: `Ulama berbeda dalam illat (sebab) riba pada enam barang yang disebut hadits dan apa yang dikiaskan kepadanya. Pada pokok keharamannya tidak ada khilaf.`,
  buku: [`Shahih Muslim`, `Al-Mughni (Ibnu Qudamah)`, `Zadul Ma'ad`],
  cek: true },

{ id: `riba-tukar-uang`,
  title: `Bolehkah menukar uang baru atau uang receh dengan nominal berbeda (tukar uang lebaran)?`,
  kw: [`tukar uang`, `uang baru`, `uang receh`, `lebaran`, `pecahan`, `jasa tukar`, `sharf`, `kurs`, `valas`],
  cari: `tukar uang receh jasa penukaran`,
  short: `Menukar uang dengan uang sejenis harus sama nominalnya dan tunai. Jika ada kelebihan sebagai "jasa tukar" pada uang sejenis, para ulama kontemporer memandangnya riba. Boleh jika berupa upah jasa yang jelas dan terpisah dari penukaran.`,
  dalil: [
    { t: `h`, id: `Hadits enam barang ribawi: bila sejenis harus sama takarannya dan tunai.`, ref: `HR. Muslim no. 1587` }
  ],
  rinci: [
    `Contoh yang haram: menukar Rp 100.000 lembar kecil dengan Rp 90.000 lembar baru dari penukar langsung.`,
    `Jika kamu membayar upah jasa terpisah (misalnya ongkos antre atau biaya layanan) dan nominal uang yang ditukar sama, itu lebih selamat.`,
    `Menukar mata uang berbeda (rupiah dengan dolar) boleh dengan kurs yang disepakati, tetapi harus serah terima di majelis (tunai).`
  ],
  khilaf: `Perincian uang kertas termasuk barang ribawi atau bukan adalah ijtihad ulama kontemporer (Majma' Al-Fiqh Al-Islami dan Lajnah Da'imah menganggapnya seperti emas dan perak dalam hukum sharf). Tanyakan kepada ustadz untuk bentuk jasa tertentu.`,
  buku: [`Fatawa Lajnah Da'imah`, `Asy-Syarhul Mumti'`],
  cek: true },

{ id: `riba-denda`,
  title: `Apakah denda keterlambatan pembayaran termasuk riba?`,
  kw: [`denda`, `telat`, `terlambat`, `jatuh tempo`, `late fee`, `cicilan`, `tunggakan`, `penalti`],
  cari: `denda keterlambatan riba`,
  short: `Denda berupa tambahan uang karena telat membayar utang adalah riba jahiliyah dan hukumnya haram, baik disyaratkan di awal maupun tidak.`,
  dalil: [
    { t: `q`, id: `"Wahai orang-orang yang beriman, janganlah kamu memakan riba dengan berlipat ganda dan bertakwalah kepada Allah agar kamu beruntung."`, ref: `QS. Ali Imran: 130` }
  ],
  rinci: [
    `Di zaman jahiliyah, jika orang tidak mampu melunasi saat jatuh tempo, utangnya ditambah. Itulah riba yang diharamkan.`,
    `Pemberi utang boleh meminta penundaan dengan nasihat, mencatat, atau melapor ke pihak berwenang, tetapi tidak boleh menambah nominal.`,
    `Denda yang dikumpulkan lalu disalurkan untuk sosial tetap tidak boleh diambil sebagai syarat dalam akad utang.`
  ],
  khilaf: `Tidak ada khilaf berarti pada denda yang disyaratkan atas utang. Sebagian ulama membolehkan sanksi atas penjual yang telat menyerahkan barang pada akad tertentu; ini dibahas ahli fiqh kontemporer dan sebaiknya ditanyakan kepada ustadz.`,
  buku: [`Majallah Majma' Al-Fiqh Al-Islami`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `riba-hadiah-pemberi-utang`,
  title: `Bolehkah pemberi utang menerima hadiah atau manfaat dari peminjam?`,
  kw: [`hadiah`, `pemberi utang`, `manfaat`, `pinjaman`, `bonus`, `timbal balik`, `bingkisan`, `kreditur`],
  cari: `hadiah dari orang yang berutang riba`,
  short: `Jika hadiah itu diberikan karena utang atau agar ditunda, ia termasuk riba. Jika sudah biasa saling memberi hadiah sebelum ada utang, atau peminjam memberi tambahan secara sukarela saat melunasi tanpa syarat, itu boleh.`,
  dalil: [
    { t: `h`, id: `Abu Burdah: Aku datang ke Madinah lalu menemui Abdullah bin Salam. Ia berkata: "Engkau berada di negeri yang riba merajalela di dalamnya. Jika seseorang mempunyai hak (piutang) atas orang lain lalu orang itu memberi hadiah berupa jerami, gandum, atau rumput, janganlah engkau ambil, karena itu riba."`, ref: `HR. Al-Bukhari (Kitab Manaqib Al-Anshar), dari Abdullah bin Salam` }
  ],
  rinci: [
    `Kaidahnya: setiap manfaat yang ditarik pemberi utang karena utangnya termasuk riba.`,
    `Pelunasan dengan tambahan yang baik tanpa syarat sebelumnya, justru termasuk akhlak mulia (hadits Abu Rafi' tentang unta, HR. Muslim no. 1600).`
  ],
  khilaf: `Ulama berbeda pada hadiah yang sudah menjadi kebiasaan sebelum utang. Mayoritas membolehkan selama tidak ada niat atau syarat sebagai balasan utang.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Al-Mughni (Ibnu Qudamah)`],
  cek: true },

{ id: `riba-dosa`,
  title: `Seberapa besar dosa riba dan apa ancamannya?`,
  kw: [`dosa riba`, `ancaman`, `azab`, `riba`, `dosa besar`, `perang`, `laknat`, `membinasakan`],
  cari: `dosa riba ancaman`,
  short: `Riba termasuk dosa besar yang membinasakan. Allah mengumumkan perang terhadap orang yang tidak meninggalkannya setelah mengetahui hukumnya.`,
  dalil: [
    { t: `q`, id: `"Jika kamu tidak melakukannya (meninggalkan sisa riba), maka umumkanlah perang dari Allah dan Rasul-Nya."`, ref: `QS. Al-Baqarah: 279` },
    { t: `h`, id: `"Jauhilah tujuh perkara yang membinasakan..." di antaranya: "memakan riba."`, ref: `HR. Al-Bukhari no. 2766 dan Muslim no. 89` },
    { t: `h`, id: `Rasulullah ﷺ melaknat pemakan riba, pemberinya, penulisnya, dan dua saksinya.`, ref: `HR. Muslim no. 1598` }
  ],
  rinci: [
    `Ancaman tidak hanya bagi pemakan riba, tetapi juga yang membantunya (penulis dan saksi).`,
    `Bagi yang terlanjur, pintu taubat terbuka; lihat pertanyaan tentang cara bertaubat dari riba.`
  ],
  khilaf: `Tidak ada khilaf tentang besarnya dosa riba.`,
  buku: [`Shahih Al-Bukhari`, `Shahih Muslim`],
  cek: true },

{ id: `riba-taubat`,
  title: `Bagaimana cara bertaubat dari riba, dan apa yang dilakukan dengan bunga yang sudah diterima?`,
  kw: [`taubat`, `bertaubat`, `riba`, `bunga`, `uang haram`, `lunas`, `terlanjur`, `kpr`],
  cari: `taubat dari riba bunga bank`,
  short: `Berhenti dari riba, menyesal, bertekad tidak mengulang, dan mengembalikan hak orang. Bunga yang sudah diterima dibersihkan dengan disalurkan untuk kemaslahatan umum, bukan untuk diri dan bukan dengan niat mencari pahala.`,
  dalil: [
    { t: `q`, id: `"Barangsiapa telah sampai kepadanya peringatan dari Tuhannya, lalu ia berhenti, maka apa yang telah diambilnya dahulu menjadi miliknya dan urusannya (terserah) kepada Allah."`, ref: `QS. Al-Baqarah: 275` },
    { t: `q`, id: `"Jika kamu bertaubat, maka kamu berhak atas pokok hartamu. Kamu tidak menzalimi dan tidak pula dizalimi."`, ref: `QS. Al-Baqarah: 279` }
  ],
  rinci: [
    `Jika riba yang diambil sebelum tahu hukumnya, ia boleh tetap memiliki apa yang sudah diterimanya sesuai ayat di atas.`,
    `Bunga bank yang masuk rekening setelah tahu hukumnya: banyak ulama kontemporer menyarankan menyalurkannya untuk fasilitas umum (jalan, sanitasi, dsb.) atau kepada fakir, bukan untuk dikembalikan ke bank dan bukan untuk bayar pajak sendiri.`,
    `Jika masih terikat utang berbunga, lunasi atau cari penggantinya secepat mungkin dan jangan menambah pinjaman baru yang ribawi.`
  ],
  khilaf: `Cara menangani bunga yang sudah diterima adalah ijtihad ulama kontemporer yang berbeda rincian. Tanyakan kepada ustadz yang terpercaya untuk kasus pribadi.`,
  buku: [`Fatawa Lajnah Da'imah`, `Majmu' Fatawa Ibnu Utsaimin`],
  cek: true },

{ id: `riba-kartu-kredit`,
  title: `Apa hukum memakai kartu kredit?`,
  kw: [`kartu kredit`, `credit card`, `paylater`, `cicilan 0%`, `kredit`, `denda`, `bunga kartu`],
  cari: `hukum kartu kredit`,
  short: `Kartu kredit konvensional umumnya mengandung bunga dan denda keterlambatan sehingga haram. Sebagian ulama membolehkan jika benar-benar tidak ada riba dan pemakai pasti melunasi tepat waktu, tetapi hal ini sulit dijamin.`,
  dalil: [
    { t: `q`, id: `"Allah menghalalkan jual beli dan mengharamkan riba."`, ref: `QS. Al-Baqarah: 275` }
  ],
  rinci: [
    `Persoalan utama: syarat bunga dan denda pada kontrak, bukan sekadar alat bayarnya.`,
    `Jika kartu berbasis syariah dan benar-benar tanpa riba, hukumnya mengikuti akad. Pastikan akadnya jelas dan tanyakan kepada ustadz.`,
    `Banyak ulama menyarankan menjauhinya demi kehati-hatian karena mudah terjerat utang berbunga.`
  ],
  khilaf: `Ini masalah kontemporer; Majma' Al-Fiqh Al-Islami membolehkan jenis tertentu dengan syarat tanpa bunga dan denda. Sebagian ulama sunnah melarang karena sulit menghindari riba dan biaya-biaya tertentu. Pembahasan lebih dalam ada di tema Fiqh Kontemporer.`,
  buku: [`Qararat Majma' Al-Fiqh Al-Islami`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `riba-tabungan-bank`,
  title: `Bolehkah menabung di bank konvensional jika tidak ada pilihan lain?`,
  kw: [`tabungan`, `menabung`, `bank konvensional`, `darurat`, `rekening`, `gaji`, `transfer`, `atm`, `bunga`],
  cari: `menabung di bank konvensional`,
  short: `Jika ada bank syariah atau alternatif tanpa riba, pilih itu. Jika benar-benar tidak ada pilihan, sebagian ulama membolehkan memiliki rekening untuk kebutuhan menjaga uang dan transaksi, dengan tidak mengambil bunganya untuk diri sendiri.`,
  dalil: [
    { t: `q`, id: `"Maka bertakwalah kepada Allah semampumu."`, ref: `QS. At-Taghabun: 16` },
    { t: `h`, id: `Hadits tentang laknat atas pemakan riba, pemberi, penulis, dan saksinya.`, ref: `HR. Muslim no. 1598` }
  ],
  rinci: [
    `Menyimpan uang di bank konvensional tanpa kebutuhan mendesak termasuk membantu bank dalam praktik ribawi.`,
    `Rekening gaji atau transfer yang tidak bisa dihindari termasuk kebutuhan sehingga lebih ringan.`,
    `Bunga yang terlanjur masuk disalurkan untuk kemaslahatan umum, bukan diambil.`
  ],
  khilaf: `Sebagian ulama melarang tanpa darurat; sebagian lain membolehkan karena hajat dan sulit dihindari. Hindari deposito berbunga, dan tanyakan kepada ustadz sesuai kondisi Anda.`,
  buku: [`Fatawa Lajnah Da'imah`, `Fatawa Nur 'ala Ad-Darb (Ibnu Utsaimin)`],
  cek: true },

{ id: `riba-emas-cicil`,
  title: `Bolehkah membeli emas dengan cara dicicil atau kredit?`,
  kw: [`emas`, `cicil emas`, `kredit emas`, `logam mulia`, `antam`, `tabungan emas`, `perak`, `tunai`],
  cari: `beli emas cicil kredit`,
  short: `Membeli emas dengan uang harus serah terima di tempat akad (tunai). Banyak ulama kontemporer menyatakan cicil atau kredit emas termasuk riba, karena emas dan uang kertas dalam hukum sharf harus tunai.`,
  dalil: [
    { t: `h`, id: `"Juallah emas dengan emas, perak dengan perak ... jika jenisnya berbeda, juallah sesuka kalian asalkan tunai (yadan bi yadin)."`, ref: `HR. Muslim no. 1587` }
  ],
  rinci: [
    `Syarat kunci: pembayaran dan penyerahan barang terjadi saat itu juga (taqabudh).`,
    `Cicilan atau tabungan emas yang barangnya baru diserahkan setelah lunas dinilai tidak memenuhi syarat serah terima tunai oleh sebagian ulama.`,
    `Sebagian lembaga membolehkan produk tertentu (emas kepemilikan nyata di awal) setelah dikaji; tanyakan kepada ustadz dan periksa fatwa dewan syariah yang diakui.`
  ],
  khilaf: `Ibnu Taimiyah dan Ibnul Qayyim membolehkan perhiasan emas ditukar tidak sama, tetapi untuk emas batangan dan investasi mayoritas ulama kontemporer mensyaratkan tunai. Ini masalah yang ditentukan ahli fatwa dan perlu kehati-hatian.`,
  buku: [`Majmu' Fatawa Ibnu Taimiyah`, `Qararat Majma' Al-Fiqh Al-Islami`],
  cek: true }
  ]
},

/*MORE-SUBS*/
  ]
});
