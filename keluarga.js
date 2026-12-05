window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: "keluarga", nama: "Pernikahan & Keluarga", icon: "💍",
  desc: "Fiqh munakahat dan hukum keluarga Islam: dari meminang dan akad nikah, hak suami istri, talak dan iddah, pengasuhan anak, hingga waris dan wasiat.",
  subs: [
    { id: "nikah", nama: "Pinangan & Akad Nikah", icon: "💐",
      desc: "Khitbah, wali, saksi, mahar, walimah, dan batasan sebelum menikah.",
      q: [
        { id: "nikah-khitbah", title: "Apa hukum meminang (khitbah) dan bolehkah meminang wanita yang sudah dipinang orang lain?",
          kw: ["khitbah","meminang","pinangan","lamaran","tunangan","melamar","dipinang"],
          cari: "khitbah pinangan",
          short: "Khitbah adalah permintaan menikah, bukan akad nikah. <b>Haram</b> meminang wanita yang sudah dipinang saudaranya sampai ia menikah atau pinangan itu dibatalkan.",
          dalil: [
            { t: "h", id: "“Janganlah seseorang meminang di atas pinangan saudaranya, hingga peminang pertama menikahinya atau meninggalkannya.”", ref: "HR. Al-Bukhari no. 5142 dan Muslim no. 1412" }
          ],
          rinci: [
            "Setelah khitbah, wanita itu tetap ajnabiyyah (bukan mahram) bagi pria tersebut; berduaan, bepergian berdua, dan bersentuhan tetap haram.",
            "Tunangan bukan akad. Ia hanya janji menikah, sehingga boleh dibatalkan jika ada alasan yang syar'i.",
            "Wanita yang masih dalam iddah talak raj'i tidak boleh dipinang secara terang-terangan (lihat QS. Al-Baqarah: 235)."
          ],
          khilaf: "Jika peminang pertama telah ditolak atau mengizinkan, pinangan kedua boleh. Tidak ada khilaf berarti pada pokok larangannya.",
          buku: ["Fathul Bari (Ibnu Hajar)","Shahih Fiqhis Sunnah"], cek: false },

        { id: "nikah-melihat-calon", title: "Bolehkah melihat calon istri/suami sebelum menikah?",
          kw: ["melihat","calon","nadzor","nazhar","nadhor","istri","suami","kenalan"],
          cari: "melihat calon istri nazhar",
          short: "<b>Boleh dan dianjurkan</b> melihat calon pasangan saat sudah serius ingin meminang, sebatas yang biasa tampak (wajah dan telapak tangan), ditemani mahram, dan tanpa berduaan.",
          dalil: [
            { t: "h", id: "Kepada Al-Mughirah bin Syu'bah yang hendak meminang, Nabi ﷺ bersabda: “Lihatlah dia, karena itu lebih layak untuk melanggengkan (kecocokan) antara kalian berdua.”", ref: "HR. At-Tirmidzi no. 1087, An-Nasa'i, dan Ibnu Majah; dishahihkan Al-Albani" },
            { t: "h", id: "“Apabila salah seorang dari kalian meminang seorang wanita, jika ia mampu melihat apa yang mendorongnya untuk menikahinya, maka lakukanlah.”", ref: "HR. Abu Dawud no. 2082, dihasankan Al-Albani" }
          ],
          rinci: [
            "Melihat dilakukan dengan ditemani mahram si wanita, bukan berduaan.",
            "Bukan berarti boleh berkencan, memegang, atau mengobrol berdua tanpa batas.",
            "Pada zaman ini cukup lewat pertemuan keluarga atau melihat foto resmi dari wali bila memang itu sarana yang aman."
          ],
          khilaf: "Para ulama sepakat sah melihat wajah dan telapak tangan; sebagian membolehkan melihat lebih dari itu (rambut, betis, dll.). Pendapat yang lebih hati-hati adalah membatasi pada yang biasa tampak.",
          buku: ["Adabuz Zifaf (Al-Albani)","Fathul Bari (Ibnu Hajar)"], cek: false },

        { id: "nikah-wali", title: "Apakah nikah harus ada wali? Bolehkah wanita menikah tanpa wali?",
          kw: ["wali","nikah","tanpa wali","izin","orang tua","ayah","wali hakim","menikahkan"],
          cari: "wali nikah",
          short: "<b>Wali adalah syarat sah nikah.</b> Nikah tanpa wali tidak sah menurut jumhur ulama. Jika wali menghalangi tanpa alasan syar'i, hak perwalian berpindah kepada wali berikutnya atau wali hakim.",
          dalil: [
            { t: "h", id: "“Tidak ada nikah kecuali dengan wali.”", ref: "HR. Abu Dawud no. 2085, At-Tirmidzi no. 1101, dan Ibnu Majah no. 1881; dishahihkan Al-Albani" },
            { t: "h", id: "“Wanita mana pun yang menikah tanpa izin walinya, maka nikahnya batal (tiga kali). Jika ia telah digauli, wanita itu berhak atas mahar; dan jika mereka berselisih, maka penguasa adalah wali bagi yang tidak punya wali.”", ref: "HR. Abu Dawud no. 2083 dan At-Tirmidzi no. 1102; dishahihkan Al-Albani" },
            { t: "q", id: "“Maka janganlah kamu (para wali) menghalangi mereka menikah dengan calon suaminya, apabila telah terdapat kerelaan di antara mereka dengan cara yang baik.”", ref: "QS. Al-Baqarah: 232" }
          ],
          rinci: [
            "Urutan wali: ayah, kakek dari pihak ayah, anak laki-laki, saudara laki-laki sekandung, lalu kerabat laki-laki dari pihak ayah (aṣabah).",
            "Wali yang menolak (adhal) tanpa alasan syar'i, misalnya menolak pria yang shalih dan sekufu, dapat digantikan oleh wali berikutnya atau wali hakim (pengadilan agama).",
            "Wali dan calon istri tidak boleh dipaksa; gadis maupun janda dimintai persetujuannya."
          ],
          khilaf: "Mazhab Hanafi membolehkan wanita dewasa menikahkan dirinya sendiri. Jumhur ulama (Maliki, Syafi'i, Hanbali) mewajibkan wali, dan inilah yang dikuatkan oleh hadits-hadits shahih.",
          buku: ["Irwa'ul Ghalil (Al-Albani)","Al-Mughni (Ibnu Qudamah)"], cek: false },

        { id: "nikah-rukun-syarat", title: "Apa saja rukun dan syarat sah akad nikah?",
          kw: ["rukun","syarat","sah","akad","ijab","qabul","saksi","nikah"],
          cari: "rukun syarat sah nikah",
          short: "Akad nikah sah bila ada: <b>kedua calon yang halal bagi satu sama lain, wali, ijab dan qabul, dan (menurut jumhur) dua saksi yang adil</b>. Mahar wajib disebut/diberikan tetapi bukan syarat sahnya akad.",
          dalil: [
            { t: "h", id: "“Tidak ada nikah kecuali dengan wali dan dua saksi yang adil.”", ref: "Diriwayatkan Ibnu Hibban dan Al-Baihaqi; dishahihkan Al-Albani (Irwa'ul Ghalil, bab nikah) — nomor perlu dicek ulang" }
          ],
          rinci: [
            "Ijab diucapkan oleh wali (“Saya nikahkan engkau dengan putri saya …”) dan qabul oleh calon suami (“Saya terima …”) di satu majelis.",
            "Calon istri tidak sedang dalam iddah, bukan mahram, dan tidak berstatus istri orang lain.",
            "Pengumuman pernikahan (walimah) menutup pintu fitnah dan menunjukkan pernikahan yang sah."
          ],
          khilaf: "Madzhab Maliki mensyaratkan pengumuman, bukan kehadiran saksi saat akad; jumhur mensyaratkan dua saksi. Tidak ada khilaf tentang wajibnya wali bagi jumhur.",
          buku: ["Irwa'ul Ghalil (Al-Albani)","Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)"], cek: true },

        { id: "nikah-mahar", title: "Berapa batas mahar? Bolehkah mahar sedikit atau hanya hafalan Al-Qur'an?",
          kw: ["mahar","maskawin","mas kawin","emas","cincin","hafalan","seperangkat","alat shalat"],
          cari: "mahar pernikahan",
          short: "Mahar <b>wajib</b> dan menjadi hak istri sepenuhnya. Tidak ada batas minimal atau maksimal dalam syariat; semakin ringan dan mudah semakin baik, asalnya bernilai dan halal.",
          dalil: [
            { t: "q", id: "“Berikanlah maskawin (mahar) kepada wanita (yang kamu nikahi) sebagai pemberian dengan penuh kerelaan.”", ref: "QS. An-Nisa: 4" },
            { t: "h", id: "Nabi ﷺ berkata kepada seorang sahabat yang tidak punya apa-apa: “Carilah (mahar), walaupun hanya sebuah cincin dari besi.” Setelah tidak mendapat, beliau menikahkannya dengan mahar mengajarkan surat-surat yang ia hafal.", ref: "HR. Al-Bukhari no. 5087 dan Muslim no. 1425" }
          ],
          rinci: [
            "Mahar adalah milik istri, bukan milik wali atau orang tua.",
            "Mengajarkan Al-Qur'an boleh dijadikan mahar sebagaimana kisah di atas.",
            "Berlebihan dalam mahar dan menjadikannya penghalang pernikahan tidak sesuai dengan tuntunan."
          ],
          khilaf: "Sebagian ulama (Syafi'i dan Hanbali) tidak membatasi jumlah minimal; sebagian lain (Hanafi dan Maliki) menetapkan batas minimal tertentu. Pendapat yang kuat adalah tanpa batas minimal selama bernilai.",
          buku: ["Fathul Bari (Ibnu Hajar)","Shahih Fiqhis Sunnah"], cek: false },

        { id: "nikah-walimah", title: "Bagaimana hukum walimah dan menghadiri undangan pernikahan?",
          kw: ["walimah","resepsi","undangan","pesta","hajatan","menghadiri","walimatul urs"],
          cari: "walimah pernikahan",
          short: "Walimah (jamuan setelah akad) <b>disunnahkan</b> menurut pendapat yang kuat. Menghadiri undangan walimah <b>wajib</b> menurut jumhur, jika tidak ada kemungkaran di dalamnya.",
          dalil: [
            { t: "h", id: "Nabi ﷺ berkata kepada Abdurrahman bin 'Auf yang baru menikah: “Adakanlah walimah walau hanya dengan seekor kambing.”", ref: "HR. Al-Bukhari dan Muslim no. 1427 (nomor Al-Bukhari perlu dicek ulang)" },
            { t: "h", id: "“Apabila salah seorang dari kalian diundang ke walimah, maka datangilah.”", ref: "HR. Al-Bukhari dan Muslim no. 1429 (nomor Al-Bukhari perlu dicek ulang)" }
          ],
          rinci: [
            "Walimah tidak harus mewah; ukurannya sesuai kemampuan.",
            "Jika di tempat undangan ada kemungkaran (musik, ikhtilath, minuman keras), hadir tidak wajib, dan sebagian ulama mewajibkan menjauh.",
            "Tidak boleh mengundang hanya orang kaya dan mengabaikan orang miskin."
          ],
          khilaf: "Jumhur menyatakan wajib hadir, sebagian ulama menyatakan sunnah muakkadah. Adab: tidak berlebihan dan tidak menjadi ajang kemubaziran.",
          buku: ["Fathul Bari (Ibnu Hajar)","Adabuz Zifaf (Al-Albani)"], cek: true },

        { id: "nikah-beda-agama", title: "Bolehkah muslim menikah dengan non-muslim?",
          kw: ["beda agama","nonmuslim","kafir","ahli kitab","kristen","nikah campur","murtad","pindah agama"],
          cari: "nikah beda agama",
          short: "<b>Muslimah haram menikah dengan pria non-muslim</b> berdasarkan ijma'. Pria muslim tidak boleh menikahi wanita musyrik; untuk wanita ahli kitab ada nash dalam Al-Ma'idah: 5 namun para ulama berbeda dalam penerapannya pada zaman ini, dan banyak yang melarang.",
          dalil: [
            { t: "q", id: "“Dan janganlah kamu menikahi wanita-wanita musyrik sebelum mereka beriman… dan janganlah kamu menikahkan orang-orang musyrik dengan wanita-wanita mukmin sebelum mereka beriman.”", ref: "QS. Al-Baqarah: 221" },
            { t: "q", id: "“(Dan dihalalkan bagimu) wanita-wanita yang menjaga kehormatan di antara orang-orang yang diberi Kitab sebelum kamu…”", ref: "QS. Al-Ma'idah: 5" }
          ],
          rinci: [
            "Muslimah dengan lelaki kafir apa pun agamanya: haram ijma'.",
            "Wanita ahli kitab yang dimaksud ayat adalah penganut Yahudi/Nasrani asli yang menjaga kehormatan; sebagian ulama kontemporer menilai kondisi sekarang berbeda dan menimbulkan mudharat (agama anak, akidah, dan hak asuh).",
            "Wanita atheis, penyembah berhala, atau penganut agama selain Yahudi/Nasrani tidak boleh dinikahi."
          ],
          khilaf: "Mayoritas ulama klasik membolehkan wanita ahli kitab. Sebagian ulama kontemporer (di antaranya Lajnah Da'imah dalam beberapa fatwanya) memberi syarat ketat dan mencegahnya di banyak keadaan. Untuk kasus nyata, tanyakan kepada ustadz yang terpercaya.",
          buku: ["Fatawa Lajnah Da'imah","Zadul Ma'ad (Ibnul Qayyim)"], cek: true },

        { id: "nikah-siri", title: "Apa hukum nikah siri? Sahkah nikah yang tidak dicatat negara?",
          kw: ["nikah siri","siri","tidak tercatat","kua","catatan","buku nikah","akta","pencatatan"],
          cari: "nikah siri",
          short: "Nikah <b>sah secara syariat jika rukunnya terpenuhi</b> (wali, dua saksi, ijab-qabul) walaupun tidak dicatat negara. Namun pencatatan sangat dianjurkan untuk menjaga hak istri dan anak. Nikah yang tanpa wali atau tanpa saksi, atau sengaja disembunyikan, bermasalah.",
          dalil: [
            { t: "h", id: "“Umumkanlah pernikahan, dan pukullah rebana untuk (mengumumkan)nya.”", ref: "HR. Ahmad dan At-Tirmidzi (dihasankan Al-Albani) — nomor perlu dicek ulang" }
          ],
          rinci: [
            "Istilah “siri” di masyarakat mencakup dua hal berbeda: (1) nikah tanpa wali/saksi: tidak sah; (2) nikah sah tetapi belum dicatat negara.",
            "Pencatatan resmi menjaga hak waris, nafkah, status anak, dan perlindungan hukum. Hal ini sesuai prinsip maslahat dan menjaga hak.",
            "Menyembunyikan pernikahan dengan sengaja tanpa alasan syar'i bertentangan dengan anjuran pengumuman."
          ],
          khilaf: "Sebagian ulama menganggap sah dengan syarat rukun terpenuhi; para ulama kontemporer umumnya menyarankan atau mewajibkan pencatatan demi menutup mudharat. Arahkan kasus pribadi kepada ustadz dan KUA.",
          buku: ["Irwa'ul Ghalil (Al-Albani)","Fatawa Lajnah Da'imah"], cek: true },

        { id: "nikah-pacaran", title: "Bagaimana hukum pacaran dan berduaan dengan lawan jenis?",
          kw: ["pacaran","pacar","berduaan","khalwat","kencan","jalan berdua","chatting","mendekati zina"],
          cari: "hukum pacaran",
          short: "<b>Pacaran haram</b> karena mengandung khalwat, sentuhan, pandangan, dan membuka pintu zina. Jalan yang syar'i adalah ta'aruf melalui wali kemudian menikah.",
          dalil: [
            { t: "q", id: "“Dan janganlah kamu mendekati zina; sesungguhnya zina itu adalah perbuatan keji dan jalan yang buruk.”", ref: "QS. Al-Isra: 32" },
            { t: "h", id: "“Janganlah seorang laki-laki berkhalwat (berduaan) dengan seorang wanita kecuali bersama mahramnya.”", ref: "HR. Al-Bukhari no. 3006 dan Muslim no. 1341" },
            { t: "h", id: "“Tidaklah seorang laki-laki berduaan dengan wanita melainkan setan menjadi yang ketiganya.”", ref: "HR. At-Tirmidzi no. 2165 (shahih)" }
          ],
          rinci: [
            "Termasuk dalam larangan: telepon, chat, dan video call yang menimbulkan keintiman tanpa keperluan syar'i.",
            "Jika sudah siap, segera bicara kepada wali dan khitbah. Jika belum siap, tundukkan pandangan dan perbanyak puasa (HR. Al-Bukhari no. 5066).",
            "Tidak ada konsep “pacaran Islami” dalam syariat."
          ],
          khilaf: "Tidak ada khilaf yang mu'tabar tentang haramnya khalwat dan sentuhan. Nasihatilah dengan lembut dan berikan solusi (menikah atau menjaga diri).",
          buku: ["Syarh Riyadhush Shalihin (Ibnu Utsaimin)","Fathul Bari (Ibnu Hajar)"], cek: false },

        { id: "nikah-taaruf", title: "Bagaimana ta'aruf yang sesuai syariat dan bagaimana memilih pasangan?",
          kw: ["taaruf","ta'aruf","memilih","pasangan","jodoh","kriteria","istikharah","perjodohan"],
          cari: "ta'aruf syar'i",
          short: "Ta'aruf yang syar'i dilakukan <b>melalui wali atau perantara yang terpercaya</b>, dengan menanyakan agama dan akhlak, melihat calon dengan ditemani mahram, dan berdoa/istikharah. Prioritas utama memilih pasangan adalah <b>agamanya</b>.",
          dalil: [
            { t: "h", id: "“Wanita dinikahi karena empat hal: hartanya, nasabnya, kecantikannya, dan agamanya. Maka pilihlah yang taat beragama, niscaya engkau beruntung.”", ref: "HR. Al-Bukhari no. 5090 dan Muslim no. 1466" },
            { t: "h", id: "“Apabila datang kepada kalian orang yang kalian ridhai agama dan akhlaknya, maka nikahkanlah ia.”", ref: "HR. At-Tirmidzi no. 1084 (dihasankan Al-Albani)" }
          ],
          rinci: [
            "Bertukar CV ta'aruf, bertanya tentang visi, pekerjaan, dan akhlak boleh melalui perantara.",
            "Jika berkomunikasi langsung, harus sebatas kebutuhan, di hadapan wali atau pihak ketiga, dan tanpa kata-kata yang melembutkan.",
            "Hati-hati dengan aplikasi ta'aruf yang mengabaikan wali dan memberi ruang interaksi bebas."
          ],
          khilaf: "Bentuk teknis ta'aruf terus berkembang; ulama menekankan batasan syar'i (wali, tanpa khalwat, tanpa pelembutan suara). Istikharah bukan syarat sah.",
          buku: ["Adabuz Zifaf (Al-Albani)","Syarh Riyadhush Shalihin (Ibnu Utsaimin)"], cek: false }
      ]
    }
  ]
});
