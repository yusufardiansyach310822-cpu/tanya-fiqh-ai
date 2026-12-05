window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: `muamalah`, nama: `Fiqh Muamalah`, icon: `💰`,
  desc: `Aturan Islam dalam jual beli, utang piutang, pekerjaan, dan kerja sama harta agar rezeki halal dan penuh berkah.`,
  subs: [

{ id: `utang`, nama: `Utang Piutang & Gadai`, icon: `🤝`,
  desc: `Adab berutang, menunda pembayaran, utang orang yang meninggal, mencatat utang, gadai, jaminan, hawalah, dan pinjaman yang berbuah riba.`,
  q: [
{ id: `utang-adab-berutang`,
  title: `Bolehkah berutang? Apa adab berutang dalam Islam?`,
  kw: [`utang`, `hutang`, `pinjam`, `pinjaman`, `adab`, `berutang`, `niat`, `melunasi`, `pinjam uang`],
  cari: `adab berutang`,
  short: `Berutang itu boleh bila memang butuh dan berniat sungguh-sungguh melunasi. Jangan berutang untuk gaya hidup atau tanpa rencana membayar, karena utang adalah tanggungan berat sampai dilunasi.`,
  dalil: [
    { t: `h`, id: `"Barangsiapa mengambil harta orang lain dengan niat melunasinya, Allah akan menolongnya melunasi. Barangsiapa mengambilnya dengan niat merusaknya (tidak membayar), Allah akan membinasakannya."`, ref: `HR. Al-Bukhari no. 2387` },
    { t: `h`, id: `"Jiwa seorang mukmin tergantung pada utangnya sampai utang itu dilunasi."`, ref: `HR. At-Tirmidzi no. 1078, Ibnu Majah no. 2413; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Nabi shallallahu 'alaihi wa sallam sendiri pernah berutang, sehingga berutang bukan dosa selama ada kebutuhan dan kemampuan membayar.`,
    `Niatkan melunasi sejak awal, sebutkan jangka waktu yang jujur, dan jangan berjanji yang tidak mampu ditepati.`,
    `Hindari berutang untuk hal yang tidak perlu, dan jangan berutang kepada pihak yang mensyaratkan tambahan (riba).`,
    `Segera bayar begitu mampu, dan perbanyak doa agar dimudahkan melunasi utang.`
  ],
  khilaf: `Tidak ada khilaf yang berarti tentang bolehnya berutang saat butuh. Orang yang terlilit utang besar sebaiknya bertanya kepada ustadz tentang cara penyelesaiannya.`,
  buku: [`Shahih Fiqh Sunnah (Abu Malik Kamal)`, `Al-Mulakhkhas al-Fiqhi (Shalih Al-Fauzan)`],
  cek: false },

{ id: `utang-menunda-padahal-mampu`,
  title: `Apa hukum menunda bayar utang padahal sudah mampu?`,
  kw: [`menunda`, `tunda`, `utang`, `hutang`, `mampu`, `telat`, `bayar`, `lalai`, `mengulur`],
  cari: `menunda bayar utang padahal mampu`,
  short: `Haram dan termasuk kezaliman. Orang yang mampu membayar wajib segera melunasi begitu utang jatuh tempo dan ditagih.`,
  dalil: [
    { t: `h`, id: `"Menunda pembayaran utang oleh orang yang mampu adalah kezaliman."`, ref: `HR. Al-Bukhari no. 2287, Muslim no. 1564` }
  ],
  rinci: [
    `Kezaliman ini membolehkan pemberi utang menegur dan menuntut haknya dengan cara yang baik, termasuk melalui hakim bila perlu.`,
    `Jika benar-benar belum mampu, ia tidak berdosa karena menunda, tetapi wajib berusaha dan memberi tahu pemberi utang secara jujur.`,
    `Sengaja berpura-pura tidak punya uang atau menghindar dari penagih termasuk menunda yang tercela.`
  ],
  khilaf: `Tidak ada khilaf yang berarti tentang haramnya menunda bagi yang mampu. Ulama hanya merinci bentuk hukuman bagi yang menunda; untuk sengketa nyata, serahkan kepada ustadz atau lembaga yang berwenang.`,
  buku: [`Shahih Fiqh Sunnah`, `Fathul Bari (Ibnu Hajar)`],
  cek: false },

{ id: `utang-orang-meninggal`,
  title: `Bagaimana utang orang yang sudah meninggal? Siapa yang harus melunasi?`,
  kw: [`utang`, `hutang`, `meninggal`, `wafat`, `almarhum`, `ahli waris`, `warisan`, `melunasi`, `mayit`],
  cari: `utang orang yang meninggal`,
  short: `Utang almarhum tidak gugur dan dilunasi lebih dahulu dari harta peninggalannya sebelum dibagi waris. Jika hartanya tidak cukup, boleh ada orang lain yang menanggung pelunasannya, dan itu bermanfaat bagi almarhum.`,
  dalil: [
    { t: `h`, id: `"Jiwa seorang mukmin tergantung pada utangnya sampai utang itu dilunasi."`, ref: `HR. At-Tirmidzi no. 1078, Ibnu Majah no. 2413; dishahihkan Al-Albani` },
    { t: `h`, id: `Seorang jenazah dibawa kepada Nabi, lalu beliau bertanya apakah ia punya utang. Ketika dijawab ada dan Abu Qatadah menyatakan menanggungnya, barulah beliau menshalatkannya.`, ref: `HR. Al-Bukhari no. 2295 (kisah Salamah bin Al-Akwa')` },
    { t: `q`, id: `Pembagian warisan dilakukan "sesudah dipenuhi wasiat yang ia buat atau sesudah dibayar utangnya".`, ref: `QS. An-Nisa: 11` }
  ],
  rinci: [
    `Urutan: biaya jenazah, pelunasan utang, wasiat (maksimal sepertiga), lalu pembagian warisan.`,
    `Ahli waris tidak wajib menutup utang dari harta pribadi mereka bila peninggalan tidak cukup, tetapi sangat dianjurkan membantu melunasinya.`,
    `Pemberi utang boleh merelakan (menghapus) utang almarhum, dan itu pahala besar.`,
    `Beritahukan utang almarhum kepada keluarga agar segera diurus.`
  ],
  khilaf: `Ulama sepakat utang dilunasi dari peninggalan. Rincian ketika harta tidak cukup berbeda-beda dalam praktik; tanyakan kepada ustadz untuk kasus warisan yang rumit.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true },

{ id: `utang-mencatat-saksi`,
  title: `Apakah utang harus dicatat dan dipersaksikan?`,
  kw: [`mencatat`, `catat`, `utang`, `hutang`, `saksi`, `tulis`, `surat`, `kwitansi`, `bukti`, `perjanjian`],
  cari: `mencatat utang dan saksi`,
  short: `Allah memerintahkan agar utang dengan tempo dicatat dan dipersaksikan untuk menjaga hak kedua pihak. Mayoritas ulama memahaminya sebagai anjuran kuat, bukan wajib.`,
  dalil: [
    { t: `q`, ar: `يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ`, id: `"Wahai orang-orang yang beriman, apabila kamu bermuamalah tidak secara tunai untuk waktu yang ditentukan, hendaklah kamu menuliskannya."`, ref: `QS. Al-Baqarah: 282` }
  ],
  rinci: [
    `Tulis jumlah, jatuh tempo, dan nama kedua pihak dengan jelas, lalu hadirkan saksi.`,
    `Pencatatan mencegah lupa, perselisihan, dan sengketa dengan ahli waris jika salah satu pihak wafat.`,
    `Jika sudah saling percaya dan sangat dekat, tidak mencatat tidak berdosa, tetapi mencatat tetap lebih selamat.`
  ],
  khilaf: `Sebagian ulama salaf memandang perintah menulis itu wajib, namun mayoritas menyatakan anjuran berdasarkan lanjutan ayat (ayat 283) yang membolehkan saling percaya. Keduanya berdalil kuat, dan yang paling selamat adalah mencatat.`,
  buku: [`Tafsir Ibnu Katsir`, `Shahih Fiqh Sunnah`],
  cek: false },

{ id: `utang-gadai-rahn`,
  title: `Apa itu rahn (gadai) dan bagaimana hukumnya dalam Islam?`,
  kw: [`gadai`, `rahn`, `pegadaian`, `jaminan`, `agunan`, `emas`, `bpkb`, `barang jaminan`, `gadai emas`],
  cari: `hukum gadai rahn`,
  short: `Gadai adalah menahan barang berharga sebagai jaminan utang dan hukumnya boleh. Jika utang tidak terbayar, barang boleh dijual untuk melunasi utang, dan kelebihannya milik yang menggadaikan.`,
  dalil: [
    { t: `q`, ar: `فَرِهَانٌ مَّقْبُوضَةٌ`, id: `"...maka hendaklah ada barang jaminan yang dipegang."`, ref: `QS. Al-Baqarah: 283` },
    { t: `h`, id: `Nabi shallallahu 'alaihi wa sallam membeli makanan dari seorang Yahudi dengan pembayaran tempo dan menggadaikan baju besi beliau kepadanya.`, ref: `HR. Al-Bukhari no. 2068, Muslim no. 1603` }
  ],
  rinci: [
    `Barang gadai tetap milik penggadai; penerima gadai hanya memegangnya sebagai jaminan.`,
    `Biaya perawatan barang gadai dibebankan kepada pemiliknya.`,
    `Pegadaian modern: boleh menarik biaya penyimpanan riil, tetapi tambahan yang dihitung sebagai persentase dari besar utang dan bertambah menurut waktu mengandung riba.`
  ],
  khilaf: `Boleh digadaikan saat bepergian atau menetap menurut jumhur ulama; ayat di atas menyebut safar sebagai contoh keadaan, bukan syarat. Untuk produk pegadaian tertentu, tanyakan kepada ustadz.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true },

{ id: `utang-manfaat-barang-gadai`,
  title: `Bolehkah penerima gadai memanfaatkan barang gadai (misalnya sawah atau kendaraan)?`,
  kw: [`gadai`, `manfaat`, `memanfaatkan`, `sawah`, `kebun`, `kendaraan`, `hasil`, `menggarap`, `gadai sawah`],
  cari: `memanfaatkan barang gadai`,
  short: `Penerima gadai tidak boleh mengambil keuntungan dari barang gadai bila itu timbal balik atas utang, karena menjadi manfaat dari pinjaman (riba). Ia boleh memanfaatkannya hanya sebatas biaya perawatan, atau dengan izin penggadai pada barang yang butuh dirawat.`,
  dalil: [
    { t: `h`, id: `"Hewan tunggangan boleh dinaiki karena nafkah (perawatan)nya bila digadaikan, dan susu hewan perah boleh diminum karena nafkahnya bila digadaikan. Yang menaiki dan meminum wajib menanggung nafkahnya."`, ref: `HR. Al-Bukhari no. 2512` }
  ],
  rinci: [
    `Praktik gadai sawah di mana penerima gadai menggarap dan menikmati hasilnya selama bertahun-tahun tanpa mengurangi utang termasuk riba, karena manfaat itu tambahan atas utang.`,
    `Cara yang benar: hasil dipakai dahulu untuk biaya dan sisanya mengurangi utang, atau sawah disewa dengan akad sewa terpisah yang adil.`,
    `Manfaat hanya halal sebatas biaya yang dikeluarkan untuk merawat barang.`
  ],
  khilaf: `Ulama berbeda dalam rincian, apakah izin penggadai membolehkan pemanfaatan. Jumhur melarangnya bila ada syarat dari pemberi utang. Praktik gadai di masyarakat sering rumit, sehingga tanyakan kepada ustadz.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Fatawa Lajnah Da'imah (bab rahn)`],
  cek: true },

{ id: `utang-jaminan-kafalah`,
  title: `Bolehkah menjadi penjamin utang orang lain? Apa risikonya?`,
  kw: [`penjamin`, `jamin`, `kafalah`, `dhaman`, `tanggungan`, `menjamin`, `kredit`, `penanggung`, `garansi`],
  cari: `hukum menjadi penjamin utang kafalah`,
  short: `Menjamin utang orang lain boleh, tetapi penjamin ikut menanggung kewajiban bila yang berutang tidak membayar. Karena risikonya besar, jangan menjamin kecuali yakin mampu dan siap menanggungnya.`,
  dalil: [
    { t: `q`, ar: `وَلِمَن جَاءَ بِهِ حِمْلُ بَعِيرٍ وَأَنَا بِهِ زَعِيمٌ`, id: `"...dan siapa yang dapat mengembalikannya akan memperoleh bahan makanan seberat beban unta, dan aku jamin itu."`, ref: `QS. Yusuf: 72` },
    { t: `h`, id: `Abu Qatadah menanggung utang jenazah dan Nabi pun menshalatkannya.`, ref: `HR. Al-Bukhari no. 2295` }
  ],
  rinci: [
    `Pemberi utang berhak menagih kepada yang berutang atau kepada penjaminnya.`,
    `Penjamin yang sudah membayar berhak menuntut kembali dari yang berutang bila menjaminnya dengan izin.`,
    `Jangan menjamin utang yang mengandung riba, misalnya kredit berbunga, karena itu membantu dalam dosa.`
  ],
  khilaf: `Ulama sepakat kafalah dibolehkan; perbedaan hanya pada rincian hak penjamin menagih kembali. Untuk jaminan besar, konsultasikan dengan ustadz.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true },

{ id: `utang-hawalah`,
  title: `Apa itu hawalah (pemindahan utang) dan apakah boleh?`,
  kw: [`hawalah`, `pindah utang`, `pengalihan`, `alih utang`, `utang`, `hutang`, `oper`, `ambil alih`, `tagihan`],
  cari: `hawalah pemindahan utang`,
  short: `Hawalah adalah memindahkan tagihan utang dari satu orang ke orang lain yang mampu membayar. Hukumnya boleh, dan bila diarahkan kepada orang yang mampu, penagih hendaklah menerimanya.`,
  dalil: [
    { t: `h`, id: `"Menunda pembayaran oleh orang yang mampu adalah kezaliman. Jika salah seorang kalian dialihkan (utangnya) kepada orang yang mampu, hendaklah ia mengikuti."`, ref: `HR. Al-Bukhari no. 2287, Muslim no. 1564` }
  ],
  rinci: [
    `Contoh: A berutang kepada B dan C berutang kepada A. A mengalihkan B untuk menagih langsung kepada C. Utang A kepada B gugur, dan B menagih C.`,
    `Syaratnya: utang yang dialihkan sudah jelas, orang yang dituju mampu, dan utang sejenis.`,
    `Setelah sah, yang mengalihkan terbebas dari tanggungan dan penagihan beralih ke pihak baru.`
  ],
  khilaf: `Ulama berbeda apakah menerima pengalihan kepada orang yang mampu itu wajib atau sunnah; jumhur menganggapnya sunnah. Tanyakan kepada ustadz untuk kasus praktis.`,
  buku: [`Shahih Fiqh Sunnah`, `Fathul Bari`],
  cek: true },

{ id: `utang-lunasi-lebih-baik`,
  title: `Bolehkah melunasi utang dengan jumlah lebih banyak sebagai tanda terima kasih?`,
  kw: [`lunas`, `melunasi`, `lebih`, `tambahan`, `bonus`, `terima kasih`, `lebihkan`, `utang`, `hutang`],
  cari: `melunasi utang lebih dari pinjaman`,
  short: `Boleh dan terpuji bila penambahan itu inisiatif yang berutang, tanpa syarat atau janji sebelumnya. Yang haram adalah bila tambahan itu disyaratkan dalam akad.`,
  dalil: [
    { t: `h`, id: `Nabi shallallahu 'alaihi wa sallam meminjam seekor unta muda, lalu mengembalikan unta yang lebih baik dan bersabda: "Sebaik-baik kalian adalah yang paling baik dalam melunasi utang."`, ref: `HR. Al-Bukhari no. 2305, Muslim no. 1601` }
  ],
  rinci: [
    `Tambahan harus dari kerelaan yang berutang, tanpa kebiasaan yang membuat seolah-olah disyaratkan.`,
    `Pemberi utang tidak boleh menuntut tambahan, dan tidak sepatutnya mengharapkannya.`,
    `Ini berbeda dari riba, karena tidak ada kesepakatan di awal.`
  ],
  khilaf: `Ulama sepakat boleh selama tanpa syarat. Sebagian berhati-hati bila kebiasaan di masyarakat membuat tambahan dianggap wajib, sehingga sebaiknya dihindari.`,
  buku: [`Shahih Fiqh Sunnah`, `Fathul Bari`],
  cek: false },

{ id: `utang-syarat-tambahan`,
  title: `Bagaimana hukum meminjamkan uang dengan syarat tambahan (bunga atau pinjol)?`,
  kw: [`bunga`, `pinjol`, `pinjaman online`, `tambahan`, `syarat`, `riba`, `meminjamkan`, `rentenir`, `bank`, `kredit`],
  cari: `pinjaman dengan syarat tambahan riba`,
  short: `Setiap pinjaman uang yang mensyaratkan tambahan bagi pemberi pinjaman adalah riba dan haram. Pinjaman berbunga seperti rentenir, kartu kredit berbunga, dan pinjol berbunga termasuk di dalamnya.`,
  dalil: [
    { t: `q`, ar: `وَأَحَلَّ اللَّهُ الْبَيْعَ وَحَرَّمَ الرِّبَا`, id: `"Allah menghalalkan jual beli dan mengharamkan riba."`, ref: `QS. Al-Baqarah: 275` },
    { t: `h`, id: `Rasulullah shallallahu 'alaihi wa sallam melaknat pemakan riba, pemberinya, pencatatnya, dan dua saksinya, dan bersabda: "Mereka semua sama."`, ref: `HR. Muslim no. 1598` }
  ],
  rinci: [
    `Para ulama telah berijma' bahwa pinjaman yang disyaratkan tambahan itu riba, sebagaimana dinukil Ibnul Mundzir dan Ibnu Qudamah.`,
    `Pinjol yang menarik bunga, denda harian yang berlipat, dan biaya admin berlebihan yang sebenarnya bunga terselubung termasuk riba.`,
    `Bila terpaksa dan sangat darurat, carilah dahulu pinjaman tanpa bunga dari keluarga, teman, atau lembaga qardh hasan.`
  ],
  khilaf: `Tidak ada khilaf tentang haramnya tambahan yang disyaratkan. Pembahasan produk keuangan modern memerlukan perincian, maka tanyakan kepada ustadz sebelum menandatangani akad.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Fatawa Lajnah Da'imah (bab riba)`],
  cek: true }
  ]
},

{ id: `sewa`, nama: `Sewa, Upah & Pekerjaan`, icon: `🔧`,
  desc: `Hukum sewa-menyewa, upah dan gaji, pekerjaan yang haram, akad kerja, upah mengajar Al-Qur'an, komisi, dan kejujuran dalam berdagang.`,
  q: [
{ id: `sewa-ijarah-syarat`,
  title: `Apa syarat sah sewa-menyewa (ijarah) dalam Islam?`,
  kw: [`sewa`, `menyewa`, `ijarah`, `kontrak`, `kontrakan`, `rumah`, `kos`, `rental`, `sewa rumah`],
  cari: `syarat sah sewa menyewa ijarah`,
  short: `Sewa-menyewa boleh. Syaratnya: barang atau jasa yang disewa halal dan bermanfaat, manfaatnya jelas, masa sewa dan harga disepakati, serta kedua pihak ridha.`,
  dalil: [
    { t: `q`, id: `Salah seorang putri Syu'aib berkata: "Wahai ayahku, ambillah ia sebagai pekerja (pada kita), sesungguhnya orang yang paling baik yang engkau ambil sebagai pekerja adalah yang kuat lagi dapat dipercaya."`, ref: `QS. Al-Qashash: 26` },
    { t: `h`, id: `"Kaum muslimin itu terikat dengan syarat-syarat (kesepakatan) mereka."`, ref: `HR. Abu Dawud no. 3594; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Yang disewakan adalah manfaat barang, bukan barangnya, sehingga barang harus tetap ada setelah dipakai (rumah, kendaraan, alat).`,
    `Tidak boleh menyewakan untuk hal yang haram, misalnya menyewakan tempat untuk judi atau maksiat.`,
    `Penyewa tidak menanggung kerusakan yang terjadi tanpa kelalaiannya.`,
    `Penyewa boleh menyewakan kembali kepada pihak lain bila pemilik tidak melarang dan manfaatnya sama.`
  ],
  khilaf: `Ulama berbeda dalam sebagian rincian, misalnya sewa kembali dan batas waktu. Pendapat umum membolehkan selama akad jelas. Untuk perjanjian besar, tanyakan kepada ustadz.`,
  buku: [`Shahih Fiqh Sunnah (Abu Malik Kamal)`, `Al-Mulakhkhas al-Fiqhi (Shalih Al-Fauzan)`],
  cek: true },

{ id: `sewa-upah-segera`,
  title: `Apa hukum menunda atau menahan gaji karyawan?`,
  kw: [`gaji`, `upah`, `menunda gaji`, `telat gaji`, `karyawan`, `buruh`, `pekerja`, `majikan`, `bos`, `menahan`],
  cari: `menunda gaji karyawan`,
  short: `Wajib membayar upah tepat waktu setelah pekerjaan selesai atau saat jatuh tempo yang disepakati. Menahan gaji padahal mampu adalah kezaliman dan termasuk dosa besar.`,
  dalil: [
    { t: `h`, id: `Allah berfirman: "Ada tiga golongan yang Aku menjadi lawan mereka pada hari kiamat: ... orang yang mempekerjakan seorang pekerja, pekerja itu menyelesaikan tugasnya, tetapi ia tidak memberinya upah."`, ref: `HR. Al-Bukhari no. 2227` },
    { t: `h`, id: `"Berikanlah upah pekerja sebelum keringatnya kering."`, ref: `HR. Ibnu Majah no. 2443; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Maksudnya segera membayar sesuai kesepakatan, bukan menunda tanpa alasan.`,
    `Memotong gaji tanpa alasan yang sah atau di luar perjanjian termasuk memakan harta orang secara batil.`,
    `Jika perusahaan benar-benar tidak mampu, ia wajib menyampaikan kondisi apa adanya dan berusaha memenuhinya secepat mungkin.`
  ],
  khilaf: `Tidak ada khilaf yang berarti tentang kewajiban membayar upah. Sengketa ketenagakerjaan perlu mengikuti aturan yang berlaku dan bimbingan ustadz.`,
  buku: [`Shahih Fiqh Sunnah`, `Riyadhush Shalihin (An-Nawawi), bab upah pekerja`],
  cek: false },

{ id: `sewa-pekerjaan-haram`,
  title: `Pekerjaan apa saja yang haram dalam Islam?`,
  kw: [`pekerjaan haram`, `kerja haram`, `profesi`, `rezeki haram`, `dukun`, `judi`, `khamr`, `riba`, `pelacur`, `rokok`],
  cari: `pekerjaan yang haram`,
  short: `Pekerjaan yang haram adalah yang objeknya atau jasanya diharamkan, seperti menjual khamr, bangkai, babi, berhala, perdukunan, judi, dan perzinaan, serta pekerjaan yang membantu dosa.`,
  dalil: [
    { t: `h`, id: `"Sesungguhnya Allah dan Rasul-Nya mengharamkan jual beli khamr, bangkai, babi, dan berhala."`, ref: `HR. Al-Bukhari no. 2236, Muslim no. 1581` },
    { t: `h`, id: `Nabi shallallahu 'alaihi wa sallam melarang uang hasil penjualan anjing, upah pelacur, dan penghasilan dukun.`, ref: `HR. Al-Bukhari no. 2237, Muslim no. 1567` },
    { t: `q`, id: `"...dan janganlah kamu tolong-menolong dalam berbuat dosa dan permusuhan."`, ref: `QS. Al-Ma'idah: 2` }
  ],
  rinci: [
    `Contoh lain: pekerjaan yang terkait riba (pencatat atau saksi transaksi riba), pornografi, musik dan hiburan yang haram, serta penipuan.`,
    `Penghasilan haram tidak berkah, doa bisa terhalang, dan pelakunya wajib bertaubat serta mencari pekerjaan halal.`,
    `Bila sudah telanjur memiliki harta dari sumber haram, tanyakan kepada ustadz cara membersihkannya.`
  ],
  khilaf: `Ada pekerjaan yang diperselisihkan ulama (misalnya terkait rokok dan sebagian hiburan). Dalam hal ini perlu merujuk pada fatwa ulama yang terpercaya dan bertanya kepada ustadz.`,
  buku: [`Al-Halal wal Haram (rujukan fatwa Lajnah Da'imah)`, `Shahih Fiqh Sunnah`],
  cek: true },

{ id: `sewa-gaji-bercampur-haram`,
  title: `Bolehkah menerima gaji dari tempat kerja yang bercampur halal dan haram?`,
  kw: [`gaji`, `bercampur`, `halal haram`, `syubhat`, `perusahaan`, `kantor`, `tempat kerja`, `penghasilan`, `campur`],
  cari: `gaji dari tempat kerja bercampur haram`,
  short: `Bila pekerjaanmu sendiri halal, gaji darinya boleh dan halal bagimu, meskipun perusahaan memiliki usaha lain yang haram. Namun menjauhinya lebih selamat, dan jangan bekerja pada bagian yang haram.`,
  dalil: [
    { t: `q`, id: `"...dan janganlah kamu tolong-menolong dalam berbuat dosa dan permusuhan."`, ref: `QS. Al-Ma'idah: 2` }
  ],
  rinci: [
    `Tidak ada nash yang membahas tepat masalah ini. Jawabannya berdasarkan kaidah dan ijtihad ulama (antara lain Ibnu Taimiyah dan fatwa ulama kontemporer).`,
    `Jika pekerjaanmu langsung terkait sesuatu yang haram (mencatat riba, melayani transaksi haram), hukumnya haram.`,
    `Bila tidak ada keterlibatan dengan yang haram dan sumber gaji dominan halal, sebagian ulama membolehkannya, tetapi tetap perlu hati-hati.`
  ],
  khilaf: `Ulama berbeda antara yang melarang total (karena tolong-menolong dalam dosa) dan yang membolehkan dengan syarat. Karena kasusnya beragam, sebaiknya bertanya kepada ustadz dengan menjelaskan jenis pekerjaan.`,
  buku: [`Majmu' Fatawa (Ibnu Taimiyah)`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `sewa-kerja-bank`,
  title: `Bagaimana hukum bekerja di bank konvensional?`,
  kw: [`bank`, `konvensional`, `kerja di bank`, `teller`, `riba`, `karyawan bank`, `perbankan`, `kredit`, `leasing`],
  cari: `hukum bekerja di bank konvensional`,
  short: `Menurut fatwa Lajnah Da'imah, bekerja di bank yang bertransaksi riba haram karena termasuk membantu riba, sekalipun posisinya hanya administrasi atau penjaga.`,
  dalil: [
    { t: `h`, id: `Rasulullah shallallahu 'alaihi wa sallam melaknat pemakan riba, pemberinya, pencatatnya, dan dua saksinya, dan bersabda: "Mereka semua sama."`, ref: `HR. Muslim no. 1598` },
    { t: `q`, id: `"...dan janganlah kamu tolong-menolong dalam berbuat dosa dan permusuhan."`, ref: `QS. Al-Ma'idah: 2` }
  ],
  rinci: [
    `Hukum ini bersumber dari fatwa ulama kontemporer (Lajnah Da'imah, Ibnu Baz) sebagai penerapan hadits laknat riba pada pekerjaan perbankan.`,
    `Yang sedang bekerja di tempat seperti itu wajib bertaubat, mencari pekerjaan lain, dan berusaha sebisanya dengan bertakwa.`,
    `Ada pembahasan terpisah tentang bank syariah; ulama kontemporer berbeda dalam menilai produk dan prakteknya.`
  ],
  khilaf: `Dalam pekerjaan non-riba di bank (misalnya kebersihan atau satpam) sebagian ulama lebih meringankan. Ini masalah yang butuh penjelasan rinci dari ustadz.`,
  buku: [`Fatawa Lajnah Da'imah (bab riba dan perbankan)`, `Fatawa Ibnu Baz`],
  cek: true },

{ id: `sewa-akad-kerja`,
  title: `Apa saja yang harus jelas dalam akad kerja atau kontrak karyawan?`,
  kw: [`akad kerja`, `kontrak kerja`, `perjanjian kerja`, `karyawan`, `pekerja`, `upah`, `jam kerja`, `phk`, `kontrak`],
  cari: `akad kerja dalam Islam`,
  short: `Akad kerja harus jelas tentang jenis pekerjaan, lamanya, dan upahnya. Kedua pihak wajib menepati kesepakatan; pekerja bekerja dengan jujur dan majikan membayar upah sesuai janji.`,
  dalil: [
    { t: `h`, id: `"Kaum muslimin itu terikat dengan syarat-syarat (kesepakatan) mereka."`, ref: `HR. Abu Dawud no. 3594; dishahihkan Al-Albani` },
    { t: `q`, ar: `يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ`, id: `"Wahai orang-orang yang beriman, penuhilah akad-akad itu."`, ref: `QS. Al-Ma'idah: 1` }
  ],
  rinci: [
    `Upah harus jelas, boleh berupa uang, barang, atau persentase yang diketahui.`,
    `Pekerja tidak boleh dibebani di luar kesanggupannya dan majikan tidak boleh berlaku zalim.`,
    `Pekerja yang bekerja kurang dari yang disepakati atau memakai waktu kerja untuk urusan pribadi berarti memakan sebagian gaji dengan cara tidak benar.`,
    `Bila terjadi PHK atau pelanggaran, selesaikan dengan musyawarah dan aturan yang berlaku.`
  ],
  khilaf: `Kontrak ketenagakerjaan modern tidak diatur satu per satu dalam nash, sehingga hukumnya kembali ke kaidah menepati akad selama tidak mengandung yang haram. Untuk perselisihan, tanyakan kepada ustadz.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true },

{ id: `sewa-upah-quran`,
  title: `Bolehkah mengambil upah dari mengajar Al-Qur'an atau meruqyah?`,
  kw: [`upah`, `mengajar quran`, `guru ngaji`, `honor`, `ruqyah`, `ustadz`, `gaji guru`, `imam`, `bayaran`],
  cari: `upah mengajar Al-Qur'an`,
  short: `Menurut pendapat yang kuat, mengambil upah mengajar Al-Qur'an dan ruqyah dengan Al-Qur'an itu boleh, namun yang terbaik adalah ikhlas karena Allah dan jangan menjadikan Al-Qur'an sekadar alat mencari dunia.`,
  dalil: [
    { t: `h`, id: `Para sahabat meruqyah kepala suku yang tersengat dengan membaca Al-Fatihah dan menerima kambing sebagai imbalan. Nabi bersabda: "Sesungguhnya yang paling berhak kalian ambil upahnya adalah Kitabullah."`, ref: `HR. Al-Bukhari no. 5737` }
  ],
  rinci: [
    `Guru ngaji yang mendapat honor atau gaji dari sekolah atau pemerintah termasuk dalam kebolehan ini.`,
    `Jangan mensyaratkan upah yang memberatkan murid miskin; yang paling mulia mengajar karena mengharap ridha Allah.`,
    `Jangan menjual agama dengan harga murah, yaitu mencari ilmu atau mengajarkannya semata untuk kepentingan dunia.`
  ],
  khilaf: `Sebagian ulama melarang mengambil upah atas amalan ibadah, tetapi hadits ruqyah di atas menjadi hujjah bagi yang membolehkan (pendapat yang dikuatkan Ibnu Taimiyah dan banyak ulama kontemporer). Sikap hati-hati dan ikhlas tetap diutamakan.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Majmu' Fatawa (Ibnu Taimiyah)`],
  cek: true },

{ id: `sewa-komisi-makelar`,
  title: `Bolehkah mengambil komisi atau menjadi makelar (perantara) jual beli?`,
  kw: [`komisi`, `makelar`, `calo`, `perantara`, `broker`, `fee`, `samsarah`, `agen`, `marketing`, `properti`],
  cari: `hukum komisi makelar samsarah`,
  short: `Menjadi makelar dan mengambil komisi hukumnya boleh bila jasanya nyata dan upahnya jelas, serta tanpa penipuan. Calo yang menipu atau menaikkan harga dengan kebohongan tidak boleh.`,
  dalil: [
    { t: `h`, id: `Ibnu Abbas berkata: "Tidak mengapa jika seseorang berkata, juallah kain ini dengan harga sekian, kelebihannya adalah milikmu."`, ref: `Disebut Al-Bukhari secara mu'allaq, Kitab al-Ijarah, bab Ajr as-Samsarah` },
    { t: `h`, id: `"Kaum muslimin itu terikat dengan syarat-syarat (kesepakatan) mereka."`, ref: `HR. Abu Dawud no. 3594; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Komisi boleh berupa jumlah tetap atau persentase yang disepakati sejak awal.`,
    `Makelar tidak boleh menyembunyikan cacat barang atau menaikkan harga dengan kebohongan.`,
    `Makelar tidak boleh mengambil komisi dari kedua pihak secara sembunyi-sembunyi.`,
    `Jual beli dengan perantara (misalnya dropship) berbeda dengan makelar bila ia menjual barang yang belum dimilikinya dengan akad sendiri.`
  ],
  khilaf: `Ada ulama yang merinci hukum komisi dari persentase harga; mayoritas membolehkan bila disepakati dan jelas. Tanyakan kepada ustadz untuk kasus properti atau MLM.`,
  buku: [`Shahih Fiqh Sunnah`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `sewa-sumpah-palsu-dagang`,
  title: `Bolehkah bersumpah atau berbohong agar dagangan laku?`,
  kw: [`sumpah`, `bersumpah`, `bohong`, `dusta`, `dagang`, `pedagang`, `laris`, `demi allah`, `jujur`, `penipuan`],
  cari: `sumpah palsu dalam dagang`,
  short: `Haram bersumpah palsu atau berbohong untuk melariskan dagangan. Meski barang bisa laku, keberkahan hartanya hilang, dan pelakunya diancam keras.`,
  dalil: [
    { t: `h`, id: `"Sumpah itu melariskan dagangan, tetapi menghapus keberkahan."`, ref: `HR. Al-Bukhari no. 2087, Muslim no. 1606` },
    { t: `h`, id: `"Tiga golongan yang Allah tidak akan berbicara kepada mereka pada hari kiamat... (di antaranya) orang yang melariskan barang dagangannya dengan sumpah palsu."`, ref: `HR. Muslim no. 106` }
  ],
  rinci: [
    `Pedagang yang jujur dan terbuka tentang kondisi barang mendapat berkah dalam jual belinya.`,
    `Berbohong tentang harga modal, kualitas, atau menyembunyikan cacat termasuk penipuan.`,
    `Bila telanjur bersumpah palsu, bertaubatlah, kembalikan hak pembeli, dan perbanyak istighfar.`
  ],
  khilaf: `Tidak ada khilaf yang berarti tentang haramnya sumpah palsu untuk dagangan. Ulama hanya berbeda dalam kaffarah untuk sumpah yang dilanggar; untuk kasus pribadi, tanyakan kepada ustadz.`,
  buku: [`Riyadhush Shalihin (An-Nawawi)`, `Shahih Fiqh Sunnah`],
  cek: false },

{ id: `sewa-barang-sewaan-rusak`,
  title: `Siapa yang menanggung bila barang sewaan rusak atau hilang?`,
  kw: [`rusak`, `hilang`, `barang sewaan`, `ganti rugi`, `penyewa`, `tanggung jawab`, `kontrakan`, `rental mobil`, `tanggungan`],
  cari: `barang sewaan rusak siapa yang menanggung`,
  short: `Penyewa memegang barang sebagai amanah sehingga tidak wajib mengganti kerusakan yang bukan karena kelalaiannya. Ia wajib mengganti bila lalai, melampaui batas pemakaian, atau merusaknya sengaja.`,
  dalil: [
    { t: `q`, id: `"Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya."`, ref: `QS. An-Nisa: 58` }
  ],
  rinci: [
    `Tidak ada nash langsung yang merinci kasus ini; hukumnya berdasarkan kaidah amanah dan fatwa ulama fiqh.`,
    `Kerusakan karena pemakaian wajar menjadi tanggungan pemilik, sedangkan yang disebabkan penyewa atau kelalaiannya menjadi tanggung jawab penyewa.`,
    `Syarat yang memberatkan penyewa (misalnya wajib mengganti semua kerusakan apa pun sebabnya) perlu dikaji, karena bisa mengandung kezaliman.`
  ],
  khilaf: `Ulama berbeda dalam rincian tanggungan, misalnya bila terjadi bencana atau pencurian. Tanyakan kepada ustadz untuk kasus yang bernilai besar.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true }
  ]
},

{ id: `syirkah`, nama: `Kerja Sama Usaha & Harta`, icon: `📈`,
  desc: `Syirkah, mudharabah (bagi hasil), hibah, wakaf, harta temuan, ghasab, dan titipan agar harta terjaga dengan cara yang halal.`,
  q: [
{ id: `syirkah-patungan-usaha`,
  title: `Bagaimana hukum patungan modal usaha (syirkah) dan pembagian keuntungannya?`,
  kw: [`syirkah`, `patungan`, `kongsi`, `usaha bersama`, `partner`, `modal bersama`, `bagi untung`, `bisnis bareng`, `persekutuan`],
  cari: `hukum syirkah patungan usaha`,
  short: `Berserikat dalam usaha boleh. Keuntungan dibagi menurut persentase yang disepakati (bukan jumlah tetap), dan kerugian ditanggung sesuai porsi modal.`,
  dalil: [
    { t: `q`, id: `"Sesungguhnya kebanyakan dari orang-orang yang berserikat itu sebagian mereka berbuat zalim kepada sebagian yang lain, kecuali orang-orang yang beriman dan mengerjakan amal saleh."`, ref: `QS. Shad: 24` }
  ],
  rinci: [
    `Tuliskan perjanjian: besar modal masing-masing, pembagian tugas, persentase laba, dan cara menutup usaha.`,
    `Tidak boleh menetapkan jumlah laba pasti untuk salah satu pihak, karena bisa merugikan pihak lain bila usaha tidak untung.`,
    `Usaha yang dikerjakan harus halal, dan semua mitra wajib jujur dan amanah.`
  ],
  khilaf: `Ulama membahas beberapa jenis syirkah (modal, tenaga, dan lainnya) dengan perbedaan rincian. Dalam praktik, tanyakan kepada ustadz agar akad Anda sah. Ayat di atas adalah peringatan agar mitra tidak saling menzalimi, bukan dalil kebolehan akad itu sendiri.`,
  buku: [`Shahih Fiqh Sunnah (Abu Malik Kamal)`, `Al-Mulakhkhas al-Fiqhi (Shalih Al-Fauzan)`],
  cek: true },

{ id: `syirkah-mudharabah-bagi-hasil`,
  title: `Apa itu mudharabah (bagi hasil) dan bagaimana aturannya?`,
  kw: [`mudharabah`, `bagi hasil`, `investasi`, `modal`, `pengelola`, `shahibul mal`, `titip modal`, `usaha`, `laba`],
  cari: `mudharabah bagi hasil usaha`,
  short: `Mudharabah adalah kerja sama: satu pihak menyerahkan modal, pihak lain mengelola usaha, dan laba dibagi menurut persentase yang disepakati. Praktik ini dikenal sejak zaman sahabat dan ulama menyepakatinya.`,
  dalil: [
    { t: `h`, id: `Nabi shallallahu 'alaihi wa sallam menyerahkan tanah Khaibar kepada penduduknya untuk digarap dengan bagian separuh dari hasilnya (buah atau tanaman).`, ref: `HR. Muslim no. 1551 (Ibnu Umar); juga diriwayatkan Al-Bukhari` }
  ],
  rinci: [
    `Dalil di atas adalah contoh kerja sama bagi hasil serupa (musaqah dan muzara'ah), yang menjadi dasar kuat bolehnya bagi hasil.`,
    `Keabsahan mudharabah sendiri bersandar pada ijma' sahabat dan ulama, bukan pada satu hadits shahih yang tegas.`,
    `Bagian laba harus berupa persentase (misalnya 40:60), bukan jumlah pasti. Tidak boleh ada jaminan modal dari pengelola.`
  ],
  khilaf: `Ulama sepakat mudharabah boleh. Perbedaan hanya pada rincian (misalnya batas wewenang pengelola). Tanyakan kepada ustadz untuk akad nyata.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Shahih Fiqh Sunnah`],
  cek: true },

{ id: `syirkah-kerugian-mudharabah`,
  title: `Bila usaha bagi hasil rugi, siapa yang menanggung kerugian?`,
  kw: [`rugi`, `kerugian`, `bangkrut`, `mudharabah`, `bagi hasil`, `modal hilang`, `investor`, `pengelola`, `tanggung`],
  cari: `kerugian mudharabah siapa menanggung`,
  short: `Dalam mudharabah, kerugian modal ditanggung pemilik modal, sedangkan pengelola rugi tenaga dan waktunya. Pengelola hanya wajib mengganti bila lalai, melanggar syarat, atau berkhianat.`,
  dalil: [
    { t: `q`, id: `"Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya."`, ref: `QS. An-Nisa: 58` }
  ],
  rinci: [
    `Tidak ada hadits shahih yang menegaskan hukum ini; rinciannya diambil dari kaidah dan kesepakatan para ulama.`,
    `Pengelola dianggap pemegang amanah, sehingga tidak boleh dibebani ganti rugi atas kerugian yang wajar dalam usaha.`,
    `Syarat bahwa pengelola harus menjamin modal tetap utuh membuat akad menyerupai pinjaman berbunga (riba) dan tidak sah.`
  ],
  khilaf: `Ulama sepakat tentang kaidah umum ini. Perbedaan muncul pada kasus pengelola lalai, sehingga bila terjadi sengketa nyata, konsultasikan dengan ustadz.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `syirkah-hibah-tarik-kembali`,
  title: `Bolehkah menarik kembali barang yang sudah dihibahkan atau diberikan?`,
  kw: [`hibah`, `pemberian`, `menarik`, `tarik kembali`, `memberi`, `hadiah`, `minta kembali`, `ditarik`, `muntah`],
  cari: `menarik kembali hibah`,
  short: `Haram menarik kembali pemberian yang sudah diserahkan, kecuali pemberian orang tua kepada anaknya. Nabi mengibaratkan orang yang menariknya seperti anjing yang menjilat muntahnya.`,
  dalil: [
    { t: `h`, id: `"Orang yang menarik kembali pemberiannya seperti anjing yang muntah lalu menjilat kembali muntahnya."`, ref: `HR. Al-Bukhari no. 2621, Muslim no. 1622` },
    { t: `h`, id: `"Tidak halal bagi seseorang memberikan sesuatu lalu menariknya kembali, kecuali orang tua terhadap apa yang ia berikan kepada anaknya."`, ref: `HR. Abu Dawud no. 3539, At-Tirmidzi no. 2132; dishahihkan Al-Albani` }
  ],
  rinci: [
    `Berlaku untuk hibah yang sudah diterima oleh penerima.`,
    `Orang tua boleh menarik pemberian kepada anak bila ada kemaslahatan, misalnya anak menggunakannya untuk maksiat atau tidak adil di antara anak-anak.`,
    `Mantan pasangan atau pihak lain yang telah memberi tidak boleh menarik kembali.`
  ],
  khilaf: `Ulama berbeda apakah selain orang tua (misalnya kakek) termasuk pengecualian, dan apakah pemberian suami kepada istri bisa ditarik. Pendapat yang kuat menurut banyak ulama membatasi pengecualian pada orang tua. Tanyakan kepada ustadz untuk kasus tertentu.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Shahih Fiqh Sunnah`],
  cek: true },

{ id: `syirkah-hibah-anak-adil`,
  title: `Bolehkah orang tua memberi hibah kepada sebagian anak saja?`,
  kw: [`hibah`, `anak`, `adil`, `orang tua`, `pemberian`, `warisan`, `membedakan`, `anak sulung`, `sama rata`],
  cari: `hibah kepada anak harus adil`,
  short: `Orang tua wajib berlaku adil dalam memberi kepada anak-anaknya. Memberi sebagian anak dan mengabaikan yang lain termasuk kezaliman, kecuali ada sebab yang dibenarkan (misalnya anak sakit atau sangat butuh).`,
  dalil: [
    { t: `h`, id: `An-Nu'man bin Basyir bercerita bahwa ayahnya memberinya sesuatu, lalu Nabi bertanya apakah semua anaknya diberi yang sama. Ketika dijawab tidak, beliau bersabda: "Bertakwalah kepada Allah dan berlaku adillah di antara anak-anak kalian." Maka ayahnya menarik kembali pemberian itu.`, ref: `HR. Al-Bukhari no. 2587, Muslim no. 1623` }
  ],
  rinci: [
    `Adil menurut sebagian ulama berarti sama rata, sedangkan sebagian lain menyamakan dengan porsi warisan (laki-laki dua bagian).`,
    `Pemberian yang berbeda karena kebutuhan nyata (biaya sekolah, pengobatan) tidak termasuk ketidakadilan.`,
    `Bila sudah telanjur tidak adil, orang tua hendaknya menyamakannya atau menarik kembali pemberian itu.`
  ],
  khilaf: `Ulama berbeda apakah adil berarti sama rata atau seperti warisan. Kedua pendapat memiliki dasar; untuk pembagian harta keluarga yang rumit, tanyakan kepada ustadz.`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Shahih Fiqh Sunnah`],
  cek: false },

{ id: `syirkah-wakaf`,
  title: `Apa itu wakaf dan bagaimana syaratnya?`,
  kw: [`wakaf`, `mewakafkan`, `sedekah jariyah`, `tanah wakaf`, `masjid`, `nazhir`, `amal jariyah`, `wakaf uang`, `pahala mengalir`],
  cari: `hukum wakaf dan syaratnya`,
  short: `Wakaf adalah menahan harta pokok dan menyedekahkan manfaatnya untuk kebaikan. Harta yang telah diwakafkan tidak boleh dijual, diwariskan, atau dihibahkan, dan pahalanya mengalir terus.`,
  dalil: [
    { t: `h`, id: `Umar mendapat tanah di Khaibar lalu bertanya kepada Nabi. Beliau bersabda: "Jika engkau mau, tahanlah pokoknya dan sedekahkan hasilnya." Maka Umar menyedekahkannya dengan syarat tidak dijual, tidak dihibahkan, dan tidak diwariskan.`, ref: `HR. Al-Bukhari no. 2737, Muslim no. 1632` },
    { t: `h`, id: `"Apabila anak Adam meninggal, terputuslah amalnya kecuali tiga: sedekah jariyah, ilmu yang bermanfaat, atau anak saleh yang mendoakannya."`, ref: `HR. Muslim no. 1631` }
  ],
  rinci: [
    `Syarat: harta yang diwakafkan halal, berharga, dan tahan lama; tujuan wakaf mubah atau ibadah; serta ada nazhir (pengelola) yang amanah.`,
    `Wakaf bisa berupa tanah, bangunan, mushaf, sumur, atau harta lain yang manfaatnya terus ada.`,
    `Mengganti atau menjual harta wakaf yang rusak hanya dilakukan untuk kemaslahatan wakaf dengan pertimbangan ulama.`
  ],
  khilaf: `Para ulama sepakat tentang disyariatkannya wakaf. Mereka berbeda dalam sebagian rincian, misalnya wakaf uang dan wakaf sementara. Bila Anda ingin berwakaf uang, tanyakan kepada ustadz atau lembaga wakaf terpercaya.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mulakhkhas al-Fiqhi`],
  cek: true },

{ id: `syirkah-luqathah-barang-temuan`,
  title: `Apa yang harus dilakukan bila menemukan barang atau uang yang hilang?`,
  kw: [`temuan`, `menemukan`, `luqathah`, `barang hilang`, `dompet`, `uang jatuh`, `ketemu`, `tercecer`, `pemilik`, `mengumumkan`],
  cari: `harta temuan luqathah`,
  short: `Barang temuan yang berharga harus dijaga dan diumumkan selama setahun. Jika pemiliknya datang, kembalikan; jika tidak ada, boleh dimanfaatkan dengan kewajiban menggantinya bila pemilik muncul.`,
  dalil: [
    { t: `h`, id: `Seorang lelaki bertanya kepada Nabi tentang barang temuan. Beliau bersabda: "Kenali wadah dan talinya, umumkan selama setahun. Jika pemiliknya datang (maka serahkan), jika tidak, silakan engkau manfaatkan."`, ref: `HR. Al-Bukhari no. 2436, Muslim no. 1722` }
  ],
  rinci: [
    `Kenali ciri-ciri barang: jenis, warna, jumlah, wadah, dan tempat ditemukan.`,
    `Umumkan di tempat umum, masjid, atau melalui pihak berwenang, terutama pada awal masa penemuan.`,
    `Barang yang remeh (misalnya satu permen) boleh dimanfaatkan tanpa diumumkan menurut sebagian ulama.`,
    `Barang temuan di Tanah Haram tidak boleh diambil kecuali untuk diumumkan terus-menerus.`
  ],
  khilaf: `Ulama berbeda dalam batas nilai barang yang tidak perlu diumumkan dan lama pengumuman untuk barang yang bernilai kecil. Pendapat terkuat berdasarkan hadits di atas adalah setahun untuk yang berharga. Tanyakan kepada ustadz untuk kasus khusus (misalnya hewan ternak).`,
  buku: [`Fathul Bari (Ibnu Hajar)`, `Shahih Fiqh Sunnah`],
  cek: false },

{ id: `syirkah-ghasab`,
  title: `Apa hukum mengambil barang orang lain tanpa izin (ghasab), meski berniat mengembalikan?`,
  kw: [`ghasab`, `ambil tanpa izin`, `pinjam diam-diam`, `memakai barang orang`, `serobot`, `zalim`, `milik orang lain`, `merampas`, `tanah`],
  cari: `hukum ghasab mengambil barang tanpa izin`,
  short: `Ghasab adalah mengambil hak atau barang orang lain tanpa izin, dan hukumnya haram. Pelakunya wajib mengembalikan barang beserta manfaatnya, dan mengganti bila rusak.`,
  dalil: [
    { t: `h`, id: `"Barangsiapa mengambil sejengkal tanah secara zalim, maka (tanah) itu akan dikalungkan kepadanya sampai tujuh lapis bumi."`, ref: `HR. Al-Bukhari no. 2452, Muslim no. 1610` },
    { t: `q`, id: `"Janganlah kamu saling memakan harta sesamamu dengan jalan yang batil."`, ref: `QS. Al-Baqarah: 188` }
  ],
  rinci: [
    `Memakai barang orang lain tanpa izin, meski dengan niat mengembalikan, tetap berdosa jika pemiliknya tidak rela.`,
    `Bila barang rusak atau hilang di tangan pelaku, ia wajib menggantinya dengan nilai yang setara.`,
    `Jika pemilik sudah dikenal dan hidup, mintalah kehalalan dari beliau; jika tidak diketahui, tanyakan kepada ustadz tentang cara membersihkannya.`
  ],
  khilaf: `Tidak ada khilaf tentang haramnya ghasab. Ulama hanya merinci jenis ganti rugi dan manfaat yang wajib diganti, sehingga untuk perkara yang sudah lama atau bernilai besar, tanyakan kepada ustadz.`,
  buku: [`Shahih Fiqh Sunnah`, `Riyadhush Shalihin`],
  cek: false },

{ id: `syirkah-wadiah-titipan`,
  title: `Bagaimana hukum menerima titipan barang atau uang?`,
  kw: [`titipan`, `wadiah`, `menitipkan`, `amanah`, `barang titipan`, `uang titipan`, `hilang`, `dipakai`, `simpan`],
  cari: `hukum titipan wadiah`,
  short: `Menerima titipan adalah amanah yang wajib dijaga dan dikembalikan saat diminta. Penerima titipan tidak mengganti bila rusak atau hilang tanpa kelalaian, tetapi wajib mengganti bila lalai atau memakainya tanpa izin.`,
  dalil: [
    { t: `q`, ar: `إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا`, id: `"Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya."`, ref: `QS. An-Nisa: 58` }
  ],
  rinci: [
    `Titipan tidak boleh dipakai tanpa izin pemiliknya; jika dipakai lalu rusak, penerima wajib mengganti.`,
    `Bila ada kekhawatiran tidak sanggup menjaga, jangan terima titipan.`,
    `Uang yang disimpan di bank umumnya berstatus pinjaman (qardh) kepada bank, bukan titipan murni, sehingga hukumnya mengikuti hukum bank tersebut. Ini penerapan kaidah oleh ulama kontemporer.`
  ],
  khilaf: `Dalam kerusakan titipan tanpa kelalaian, ulama sepakat penerima tidak mengganti. Perbedaan hanya pada beberapa kasus (misalnya titipan yang dikenai syarat). Tanyakan kepada ustadz bila terjadi kehilangan.`,
  buku: [`Al-Mughni (Ibnu Qudamah)`, `Fatawa Lajnah Da'imah`],
  cek: true },

{ id: `syirkah-pinjam-tanpa-izin`,
  title: `Bolehkah meminjam barang teman tanpa izin atau meminjamkan lagi barang pinjaman?`,
  kw: [`pinjam`, `meminjam`, `ariyah`, `pinjam barang`, `tanpa izin`, `meminjamkan lagi`, `rusak`, `kembalikan`, `teman`],
  cari: `hukum meminjam barang tanpa izin ariyah`,
  short: `Meminjam barang harus dengan izin pemiliknya dan wajib dikembalikan. Peminjam tidak boleh meminjamkan kepada orang lain tanpa izin pemilik, dan wajib mengganti bila merusaknya karena kelalaian.`,
  dalil: [
    { t: `h`, id: `"Tangan (penerima) bertanggung jawab atas apa yang ia ambil sampai ia mengembalikannya."`, ref: `HR. Abu Dawud no. 3561, At-Tirmidzi no. 1266; hadits Samurah, dinilai shahih oleh sebagian ulama` },
    { t: `q`, id: `"Sesungguhnya Allah menyuruh kamu menyampaikan amanat kepada yang berhak menerimanya."`, ref: `QS. An-Nisa: 58` }
  ],
  rinci: [
    `Jika pemilik sudah dikenal baik dan biasanya ridha (misalnya pinjam pulpen), izin boleh berdasarkan kebiasaan, tetapi tetap lebih baik meminta.`,
    `Peminjam wajib menjaga dan memakai sesuai tujuan peminjaman.`,
    `Mengembalikan barang pinjaman dengan baik dan tepat waktu termasuk akhlak mulia.`
  ],
  khilaf: `Ulama berbeda apakah peminjam wajib mengganti kerusakan tanpa kelalaian (sebagian mewajibkan berdasarkan hadits di atas, sebagian menganggapnya amanah). Pendapat mana pun, hendaknya berhati-hati; tanyakan kepada ustadz bila terjadi kerusakan.`,
  buku: [`Shahih Fiqh Sunnah`, `Al-Mughni (Ibnu Qudamah)`],
  cek: true }
  ]
}

  ]
});
