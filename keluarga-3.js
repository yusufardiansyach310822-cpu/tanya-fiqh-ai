window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: `keluarga`, nama: `Pernikahan & Keluarga`, icon: `💍`,
  desc: `Fiqh munakahat dan hukum keluarga Islam: dari meminang dan akad nikah, hak suami istri, talak dan iddah, pengasuhan anak, hingga waris dan wasiat.`,
  subs: [
    { id: `anak`, nama: `Anak & Pengasuhan`, icon: `👶`,
      desc: `Aqiqah, pemberian nama, persusuan, hak asuh, berbakti kepada orang tua, nasab, khitan, berlaku adil, dan mendidik shalat sejak kecil.`,
      q: [
        { id: `anak-aqiqah`, title: `Apa hukum aqiqah dan bagaimana ketentuannya?`,
          kw: [`aqiqah`, `akikah`, `kambing`, `kelahiran`, `hari ketujuh`, `cukur rambut`, `syukuran bayi`],
          cari: `hukum aqiqah`,
          short: `Aqiqah adalah penyembelihan hewan karena kelahiran anak; hukumnya <b>sunnah muakkadah</b> menurut jumhur ulama. Waktu utamanya hari ketujuh, untuk anak laki-laki dua kambing dan anak perempuan satu kambing.`,
          dalil: [
            { t: `h`, id: `“Setiap anak tergadai dengan aqiqahnya; disembelih untuknya pada hari ketujuh, dicukur rambutnya, dan diberi nama.”`, ref: `HR. Abu Dawud, Kitab adh-Dhahaya (Bab al-'Aqiqah); At-Tirmidzi; dishahihkan Al-Albani` }
          ],
          rinci: [
            `Untuk anak laki-laki dua kambing yang sepadan, untuk anak perempuan satu kambing. Jika hanya mampu satu kambing untuk anak laki-laki, itu tetap sah.`,
            `Jika terlewat hari ketujuh, boleh dilakukan kapan saja saat mampu; sebagian ulama menyebut hari ke-14 atau ke-21, tetapi penentuan ini tidak kuat dalilnya.`,
            `Dagingnya boleh dimasak lalu dibagikan atau dimakan bersama keluarga dan tetangga; tulangnya tidak harus dipatahkan.`
          ],
          khilaf: `Jumhur menyatakan sunnah muakkadah; sebagian ulama (Hanafiyah) tidak menganggapnya sunnah. Tentang aqiqah untuk diri sendiri saat dewasa, para ulama berbeda pendapat; yang lebih hati-hati bertanya kepada ustadz setempat.`,
          buku: [`Tuhfatul Maudud bi Ahkamil Maulud (Ibnul Qayyim)`, `Asy-Syarhul Mumti' (Ibnu Utsaimin)`], cek: true },

        { id: `anak-memberi-nama`, title: `Bagaimana adab dan aturan memberi nama anak?`,
          kw: [`nama`, `memberi nama`, `nama anak`, `abdullah`, `nama bagus`, `nama islami`, `tasmiyah`, `arti nama`],
          cari: `adab memberi nama anak`,
          short: `Berilah nama yang baik dan bermakna. Nama yang paling dicintai Allah adalah <b>Abdullah dan Abdurrahman</b>; haram memakai nama yang berarti penghambaan kepada selain Allah.`,
          dalil: [
            { t: `h`, id: `“Sesungguhnya nama-nama kalian yang paling dicintai Allah adalah Abdullah dan Abdurrahman.”`, ref: `HR. Muslim no. 2132` }
          ],
          rinci: [
            `Dilarang nama penghambaan kepada selain Allah (misalnya Abdun Nabi atau Abdur Rasul) dan nama yang mengandung kesyirikan.`,
            `Dilarang pula nama khusus milik Allah tanpa tambahan penghambaan (misalnya Ar-Rahman atau Al-Khaliq).`,
            `Hindari nama yang berarti buruk atau ditiru dari kebiasaan orang kafir. Nama nabi, sahabat, dan orang shalih adalah teladan yang baik.`,
            `Penamaan boleh sejak lahir hingga hari ketujuh, bersamaan dengan aqiqah.`
          ],
          khilaf: `Tidak ada khilaf berarti tentang larangan nama penghambaan kepada selain Allah (para ulama menukil ijma'). Selebihnya kembali pada kebaikan makna dan adab.`,
          buku: [`Tuhfatul Maudud (Ibnul Qayyim)`, `Shahih Fiqhis Sunnah`], cek: false },

        { id: `anak-sepersusuan`, title: `Siapa yang menjadi mahram karena persusuan dan berapa kali menyusu agar menjadi mahram?`,
          kw: [`persusuan`, `sepersusuan`, `saudara sesusu`, `ibu susu`, `asi`, `mahram`, `lima kali`, `menyusu`],
          cari: `mahram sepersusuan`,
          short: `Wanita yang menyusui seorang bayi menjadi <b>ibu susunya</b>, dan haram dinikahi segala yang haram karena nasab. Menurut pendapat yang kuat, mahram terjadi dengan <b>lima kali susuan yang mengenyangkan</b> pada usia bayi (sebelum dua tahun).`,
          dalil: [
            { t: `q`, id: `“(Diharamkan atas kamu menikahi) ibu-ibumu yang menyusuimu dan saudara-saudara perempuanmu sepersusuan.”`, ref: `QS. An-Nisa': 23` },
            { t: `h`, id: `“Persusuan mengharamkan apa yang diharamkan oleh nasab.”`, ref: `HR. Al-Bukhari no. 2645 dan Muslim no. 1444` },
            { t: `h`, id: `Aisyah radhiyallahu 'anha berkata: dahulu di antara yang diturunkan dalam Al-Qur'an adalah “sepuluh kali susuan yang pasti”, lalu dihapus dengan “lima kali susuan yang pasti”.`, ref: `HR. Muslim no. 1452` }
          ],
          rinci: [
            `Anak yang disusui menjadi anak susu bagi ibu itu dan suaminya; anak-anak mereka menjadi saudara sesusu bagi si bayi.`,
            `Susuan yang dihitung adalah yang sampai ke perut bayi dan mengenyangkan, pada masa menyusu (dua tahun pertama).`,
            `Sebaiknya para ibu mencatat siapa yang pernah menyusui anaknya, agar tidak keliru saat menikahkan anak kelak.`
          ],
          khilaf: `Hanafiyah dan Malikiyah menganggap sedikit susuan sudah menjadikan mahram; Syafi'iyah dan Hanabilah mensyaratkan lima kali susuan. Pendapat lima kali lebih kuat dengan hadits Aisyah.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`, `Al-Mughni (Ibnu Qudamah)`], cek: false },

        { id: `anak-hadhanah`, title: `Siapa yang berhak mengasuh anak setelah orang tuanya bercerai?`,
          kw: [`hak asuh`, `hadhanah`, `cerai`, `anak ikut ibu`, `anak ikut ayah`, `perceraian`, `asuhan`, `nafkah anak`],
          cari: `hak asuh anak setelah cerai hadhanah`,
          short: `Pada asalnya <b>ibu lebih berhak mengasuh</b> anak yang masih kecil selama belum menikah lagi dan mampu menjaga anak. Ayah tetap wajib menafkahi, dan keputusan harus berdasar maslahat anak.`,
          dalil: [
            { t: `h`, id: `Seorang wanita berkata kepada Nabi ﷺ bahwa perutnya wadah bagi anaknya, ayahnya hendak mengambilnya; beliau bersabda: “Engkau lebih berhak terhadapnya selama engkau belum menikah.”`, ref: `HR. Abu Dawud, Kitab ath-Thalaq (Bab Man Ahaqqu bil Walad); dihasankan Al-Albani` }
          ],
          rinci: [
            `Hak asuh gugur jika ibu tidak amanah, tidak mampu, atau membahayakan agama dan akhlak anak; hak berpindah kepada yang berikutnya (nenek dari pihak ibu, lalu ayah, dan seterusnya sesuai rincian ulama).`,
            `Nafkah anak (makanan, pakaian, tempat tinggal, pendidikan) tetap tanggung jawab ayah, meskipun anak diasuh ibu.`,
            `Ayah berhak menjenguk dan ikut mendidik; jangan menjadikan anak alat balas dendam antara dua orang tua.`,
            `Penentuan usia anak memilih ikut ayah atau ibu diperselisihkan ulama; untuk kasus nyata, tanyakan kepada ustadz dan pengadilan agama.`
          ],
          khilaf: `Jumhur sepakat ibu lebih berhak pada masa kecil. Setelah anak mumayyiz, ada yang berpendapat anak disuruh memilih, ada yang berpendapat menurut maslahat; kedua pendapat dikenal luas.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`, `Al-Mughni (Ibnu Qudamah)`], cek: true },

        { id: `anak-birrul-walidain-batas`, title: `Sejauh mana kewajiban taat kepada orang tua, dan apa batasnya?`,
          kw: [`birrul walidain`, `berbakti`, `orang tua`, `taat`, `durhaka`, `ibu`, `ayah`, `uququl walidain`, `maksiat`],
          cari: `birrul walidain batasan taat orang tua`,
          short: `Berbakti kepada orang tua adalah kewajiban besar dan <b>ibu lebih diutamakan</b>. Ketaatan hanya dalam hal yang baik; <b>tidak boleh taat dalam maksiat</b>, namun tetap harus berbuat baik kepada mereka.`,
          dalil: [
            { t: `h`, id: `Seseorang bertanya siapa yang paling berhak dengan baiknya pergaulanku; beliau menjawab: “Ibumu”, tiga kali, lalu “Bapakmu”.`, ref: `HR. Al-Bukhari no. 5971 dan Muslim no. 2548` },
            { t: `q`, id: `“Dan jika keduanya memaksamu untuk mempersekutukan Aku dengan sesuatu yang tidak ada ilmu bagimu tentang itu, maka janganlah engkau menaati keduanya, dan pergaulilah keduanya di dunia dengan baik.”`, ref: `QS. Luqman: 15` },
            { t: `h`, id: `“Tidak ada ketaatan dalam maksiat; ketaatan itu hanyalah dalam perkara yang baik.”`, ref: `HR. Al-Bukhari no. 7257 dan Muslim no. 1840` }
          ],
          rinci: [
            `Bentuk bakti: taat dalam perkara yang mubah, menafkahi bila butuh, berkata lembut, mendoakan, dan menyambung silaturahmi dengan kerabat mereka.`,
            `Orang tua tidak boleh dibentak, bahkan tidak boleh berkata "uff" (QS. Al-Isra': 23).`,
            `Perintah orang tua yang berlebihan dan memberatkan (misalnya menyuruh menceraikan istri tanpa sebab syar'i) tidak wajib diikuti secara mutlak; hendaknya disikapi dengan hikmah dan bertanya kepada ulama.`
          ],
          khilaf: `Tidak ada khilaf berarti bahwa taat dalam maksiat tidak boleh. Rincian taat pada perintah mubah yang memberatkan anak diperselisihkan ulama; untuk kasus pribadi tanyakan kepada ustadz.`,
          buku: [`Birrul Walidain (Mushthafa Al-Adawi)`, `Riyadhush Shalihin (An-Nawawi)`], cek: false },

        { id: `anak-nasab-luar-nikah`, title: `Bagaimana nasab anak yang lahir di luar nikah atau dari perzinaan?`,
          kw: [`nasab`, `anak zina`, `luar nikah`, `anak haram`, `wali nikah`, `bin`, `binti`, `hamil duluan`],
          cari: `nasab anak zina`,
          short: `Anak dari zina <b>dinasabkan kepada ibunya</b>, bukan kepada laki-laki yang berzina, dan tidak saling mewarisi dengannya. Anak itu tidak menanggung dosa orang tuanya.`,
          dalil: [
            { t: `h`, id: `“Anak itu bagi pemilik ranjang (suami yang sah), dan bagi pezina adalah batu (kerugian).”`, ref: `HR. Al-Bukhari no. 6818 dan Muslim no. 1457` },
            { t: `q`, id: `“Seseorang yang berdosa tidak akan memikul dosa orang lain.”`, ref: `QS. Al-An'am: 164` }
          ],
          rinci: [
            `Laki-laki yang berzina tidak menjadi ayah syar'i, sehingga tidak menjadi wali nikah, tidak berhak mewarisi, dan tidak wajib menafkahi secara hukum.`,
            `Bila bayi lahir kurang dari enam bulan setelah akad nikah, para ulama berbeda pendapat tentang penisbatannya; untuk kasus seperti ini sebaiknya langsung bertanya kepada ustadz atau Lajnah Fatwa setempat.`,
            `Anak itu tetap manusia mulia yang wajib dididik dengan baik, dan tidak boleh dihina atau dikucilkan.`
          ],
          khilaf: `Ulama berbeda pendapat tentang apakah laki-laki pezina boleh mengakui anaknya (sebagian membolehkan penisbatan bila bukan dari ranjang orang lain, seperti riwayat dari Al-Hasan dan Ibnu Sirin; jumhur melarang). Pendapat jumhur lebih kuat berdasarkan hadits di atas.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`, `Majmu' Fatawa (Ibnu Taimiyah)`], cek: true },

        { id: `anak-khitan`, title: `Apa hukum khitan dan kapan waktunya?`,
          kw: [`khitan`, `sunat`, `sirkumsisi`, `fitrah`, `anak laki-laki`, `anak perempuan`, `khitan perempuan`, `usia`],
          cari: `hukum khitan`,
          short: `Khitan termasuk <b>fitrah</b> dan sunnah Nabi; bagi laki-laki jumhur ulama mewajibkannya. Tidak ada batas usia baku; dikerjakan saat anak aman dan mampu, tanpa menunda sampai dewasa.`,
          dalil: [
            { t: `h`, id: `“Fitrah itu ada lima: khitan, mencukur bulu kemaluan, memotong kumis, memotong kuku, dan mencabut bulu ketiak.”`, ref: `HR. Al-Bukhari no. 5889 dan Muslim no. 257` }
          ],
          rinci: [
            `Boleh dilakukan sejak bayi hingga masa remaja; yang penting aman dari bahaya.`,
            `Khitan bagi wanita diperselisihkan ulama, ada yang menyatakan sunnah/anjuran ringan, ada yang tidak mewajibkan; harus dilakukan hanya oleh tenaga ahli dan tanpa membahayakan.`,
            `Mengadakan pesta khitanan berlebihan bukan tuntunan; cukup sederhana.`
          ],
          khilaf: `Untuk laki-laki: jumhur mewajibkan, sebagian ulama menyatakan sunnah. Untuk wanita: ada yang menganjurkan dengan ringan, ada yang menyatakan hanya adab; Ibnu Taimiyah dan Lajnah Da'imah menjelaskan rinciannya. Tanyakan kepada ustadz serta dokter ahli.`,
          buku: [`Tuhfatul Maudud (Ibnul Qayyim)`, `Fathul Bari (Ibnu Hajar)`], cek: true },

        { id: `anak-adil`, title: `Wajibkah berlaku adil kepada anak-anak dalam pemberian?`,
          kw: [`adil`, `anak`, `pemberian`, `pilih kasih`, `hadiah`, `hibah`, `an-nu'man`, `saudara`],
          cari: `adil kepada anak hibah an-nu'man bin basyir`,
          short: `Wajib <b>berlaku adil</b> dalam memberi kepada anak-anak. Orang tua tidak boleh melebihkan satu anak tanpa alasan syar'i, karena itu menyulut permusuhan dan disebut Nabi ﷺ sebagai kezaliman.`,
          dalil: [
            { t: `h`, id: `Ayah An-Nu'man bin Basyir memberinya hadiah dan hendak minta Nabi ﷺ menjadi saksi; beliau bersabda: “Apakah semua anakmu engkau beri seperti ini?” Ia menjawab tidak. Beliau bersabda: “Bertakwalah kepada Allah dan berlaku adillah di antara anak-anakmu.”`, ref: `HR. Al-Bukhari no. 2587 dan Muslim no. 1623` }
          ],
          rinci: [
            `Boleh membedakan pemberian bila ada sebab syar'i, misalnya anak yang sakit, cacat, atau lebih membutuhkan; pemberian itu karena kebutuhan, bukan pilih kasih.`,
            `Menurut pendapat yang kuat, adil dalam hibah berarti sama banyak untuk laki-laki dan perempuan (pendapat sebagian ulama lain: dua banding satu seperti waris).`,
            `Menanamkan kasih sayang yang merata juga termasuk adil dalam perlakuan, bukan hanya harta.`
          ],
          khilaf: `Ulama berbeda apakah hibah harus sama rata atau mengikuti pola waris (laki-laki dua bagian perempuan). Jumhur memandang sama rata lebih sesuai hadits; sebagian Hanabilah mengikuti pola waris.`,
          buku: [`Fathul Bari (Ibnu Hajar)`, `Al-Mughni (Ibnu Qudamah)`], cek: false },

        { id: `anak-shalat-sejak-kecil`, title: `Kapan anak mulai diperintah shalat dan bagaimana mendidiknya?`,
          kw: [`shalat anak`, `anak kecil`, `umur 7`, `umur 10`, `memukul anak`, `mendidik`, `pendidikan`, `baligh`],
          cari: `perintah shalat anak umur tujuh tahun`,
          short: `Anak diperintah shalat sejak <b>usia tujuh tahun</b>, dan boleh ditegur dengan pukulan ringan yang tidak melukai saat <b>usia sepuluh tahun</b> bila meninggalkannya, serta dipisahkan tempat tidurnya.`,
          dalil: [
            { t: `h`, id: `“Perintahkan anak-anak kalian shalat saat berusia tujuh tahun, pukullah mereka (bila meninggalkannya) saat berusia sepuluh tahun, dan pisahkan tempat tidur mereka.”`, ref: `HR. Abu Dawud, Kitab ash-Shalah (Bab Mata Yu'maru al-Ghulam bish Shalah); dishahihkan Al-Albani` },
            { t: `q`, id: `“Wahai orang-orang yang beriman! Jagalah dirimu dan keluargamu dari api neraka.”`, ref: `QS. At-Tahrim: 6` }
          ],
          rinci: [
            `Pukulan di sini bersifat mendidik: tidak di wajah, tidak melukai, tidak dilakukan dalam keadaan marah; dahulukan nasihat, keteladanan, dan doa.`,
            `Ajak anak ke masjid, ajarkan wudhu dan doa, serta jadikan orang tua teladan dalam shalat.`,
            `Anak belum baligh belum berdosa jika meninggalkan shalat, tetapi orang tua yang lalai mendidiknya akan dimintai pertanggungjawaban.`
          ],
          khilaf: `Tidak ada khilaf berarti tentang disyariatkannya melatih anak shalat sejak tujuh tahun; para ulama hanya berbeda dalam batas dan bentuk hukuman, dan menekankan kelembutan.`,
          buku: [`Tuhfatul Maudud (Ibnul Qayyim)`, `Irwa'ul Ghalil (Al-Albani)`], cek: true },

        { id: `anak-asi-dua-tahun`, title: `Berapa lama menyusui anak dalam Islam, dan siapa yang menanggung biayanya setelah cerai?`,
          kw: [`asi`, `menyusui`, `dua tahun`, `penyapihan`, `susu formula`, `nafkah`, `ibu menyusui`, `cerai`],
          cari: `lama menyusui dua tahun asi`,
          short: `Masa penyusuan yang sempurna adalah <b>dua tahun</b>. Ayah wajib menanggung makanan dan pakaian ibu yang menyusui secara patut, termasuk setelah cerai.`,
          dalil: [
            { t: `q`, id: `“Para ibu hendaklah menyusui anak-anaknya selama dua tahun penuh, bagi yang ingin menyempurnakan penyusuan. Kewajiban ayah memberi makan dan pakaian kepada para ibu dengan cara yang patut.”`, ref: `QS. Al-Baqarah: 233` },
            { t: `h`, id: `Hindun mengadu tentang suaminya yang pelit; Nabi ﷺ bersabda: “Ambillah dari hartanya apa yang mencukupimu dan anakmu dengan cara yang baik.”`, ref: `HR. Al-Bukhari no. 5364 dan Muslim no. 1714` }
          ],
          rinci: [
            `Dua tahun adalah batas kesempurnaan, bukan kewajiban kaku; boleh disapih lebih awal dengan musyawarah kedua orang tua dan tidak membahayakan bayi.`,
            `Susu formula atau menyewa ibu susu boleh bila ada uzur; jika disusui wanita lain, perhatikan hukum mahram persusuan.`,
            `Ibu yang diceraikan berhak mendapat upah menyusui sesuai kepatutan dari ayah bayi.`
          ],
          khilaf: `Para ulama sepakat atas batas dua tahun sebagai masa penyusuan yang berpengaruh dalam hukum mahram (menurut jumhur). Sebagian ulama lain memberi tambahan beberapa bulan; yang kuat adalah dua tahun sesuai ayat.`,
          buku: [`Tafsir Ibnu Katsir`, `Shahih Fiqhis Sunnah`], cek: false }
      ] },

    { id: `waris`, nama: `Waris, Wasiat & Hibah`, icon: `⚖️`,
      desc: `Ahli waris dan bagian dasar, penghalang waris, wasiat, hibah, utang pewaris, dan harta bersama suami istri; untuk hitungan rinci tanyakan kepada ahli faraidh.`,
      q: [
        { id: `waris-ahli-waris`, title: `Siapa saja yang berhak menjadi ahli waris?`,
          kw: [`ahli waris`, `faraidh`, `waris`, `warisan`, `pewaris`, `siapa yang mewarisi`, `kerabat`, `harta peninggalan`],
          cari: `ahli waris faraidh`,
          short: `Ahli waris utama: <b>anak, cucu dari anak laki-laki, ayah, ibu, suami/istri, saudara, kakek, dan nenek</b>. Pembagiannya ditetapkan Allah dalam Al-Qur'an dan tidak boleh diubah menurut selera.`,
          dalil: [
            { t: `q`, id: `“Allah mensyariatkan bagimu tentang (pembagian warisan untuk) anak-anakmu... (Ketetapan) dari Allah. Sesungguhnya Allah Maha Mengetahui, Maha Bijaksana.”`, ref: `QS. An-Nisa': 11` }
          ],
          rinci: [
            `Ada ahli waris yang selalu mendapat bagian (anak, ayah, ibu, suami/istri) dan ada yang bisa terhalang oleh yang lebih dekat.`,
            `Urutan dasar: ashhabul furudh (yang mendapat bagian tertentu) mengambil dahulu, sisa untuk ashabah (kerabat laki-laki dari jalur ayah).`,
            `Hitungan akan berbeda pada setiap keluarga. Mohon tanyakan kepada ahli faraidh atau lembaga ilmu waris yang terpercaya sebelum membagi.`
          ],
          khilaf: `Pokok-pokok ahli waris tidak diperselisihkan. Perbedaan ulama terjadi pada cabang masalah, misalnya kakek bersama saudara; untuk itu rujuk ahli faraidh.`,
          buku: [`Syarh Al-Waraqat/Ar-Rahabiyah`, `Tashilul Faraidh (Ibnu Utsaimin)`], cek: false },

        { id: `waris-anak-laki-perempuan`, title: `Mengapa bagian anak laki-laki dua kali bagian anak perempuan?`,
          kw: [`anak laki-laki`, `anak perempuan`, `dua banding satu`, `2:1`, `bagian waris`, `adil`, `kesetaraan`, `putri`],
          cari: `bagian anak laki-laki dan perempuan dalam waris`,
          short: `Allah menetapkan <b>anak laki-laki mendapat sebanyak dua bagian anak perempuan</b>. Anak perempuan tunggal mendapat 1/2, dua orang atau lebih mendapat 2/3 (dibagi rata) bila tidak ada anak laki-laki.`,
          dalil: [
            { t: `q`, id: `“Bagian seorang anak laki-laki sama dengan bagian dua orang anak perempuan. Jika anak itu semuanya perempuan lebih dari dua, maka bagian mereka dua pertiga dari harta yang ditinggalkan; jika anak perempuan itu seorang saja, maka ia memperoleh separuh harta.”`, ref: `QS. An-Nisa': 11` }
          ],
          rinci: [
            `Hikmahnya antara lain karena laki-laki dibebani nafkah keluarga, mahar, dan tanggungan lain, sementara harta perempuan tidak wajib dinafkahkan untuk keluarga.`,
            `Membagi sama rata dengan alasan "kerelaan" sebelum pembagian syar'i tidak sah sebagai pengganti waris; namun setelah dibagi sesuai syariat, para ahli waris yang dewasa boleh saling merelakan sebagian haknya.`,
            `Ketetapan ini adalah ketentuan Allah, bukan hasil adat atau ijtihad.`
          ],
          khilaf: `Tidak ada khilaf berarti pada pokok 2:1. Kasus tertentu (misalnya saudara seibu) tidak berlaku 2:1, dan itu dirinci ahli faraidh.`,
          buku: [`Tafsir Ibnu Katsir`, `Tashilul Faraidh (Ibnu Utsaimin)`], cek: false },

        { id: `waris-suami-istri-ortu`, title: `Berapa bagian waris suami, istri, ibu, dan bapak?`,
          kw: [`bagian suami`, `bagian istri`, `bagian ibu`, `bagian bapak`, `seperempat`, `seperdelapan`, `seperenam`, `ayah`, `ibu`],
          cari: `bagian waris suami istri ibu bapak`,
          short: `Garis besar: <b>suami 1/2 (atau 1/4 bila ada anak); istri 1/4 (atau 1/8 bila ada anak); ibu 1/6 bila ada anak atau saudara-saudara, selain itu 1/3; ayah 1/6 bila ada anak laki-laki</b>.`,
          dalil: [
            { t: `q`, id: `“Dan bagimu (suami-suami) seperdua dari harta yang ditinggalkan istri-istrimu jika mereka tidak mempunyai anak; jika mereka mempunyai anak, maka kamu mendapat seperempat... Para istri memperoleh seperempat harta yang kamu tinggalkan jika kamu tidak mempunyai anak; jika kamu mempunyai anak, maka istri memperoleh seperdelapan.”`, ref: `QS. An-Nisa': 12` },
            { t: `q`, id: `“Untuk kedua orang tua, bagi masing-masing seperenam dari harta yang ditinggalkan jika ia (pewaris) mempunyai anak; jika ia tidak mempunyai anak dan ia diwarisi oleh kedua orang tuanya saja, maka ibunya mendapat sepertiga.”`, ref: `QS. An-Nisa': 11` }
          ],
          rinci: [
            `Jika istri lebih dari satu, seperempat atau seperdelapan itu dibagi di antara mereka, bukan masing-masing mendapat bagian penuh.`,
            `Bila tidak ada anak, ayah menerima sisa sebagai ashabah; bila ada anak perempuan saja, ayah mendapat 1/6 ditambah sisa.`,
            `Ini hanya prinsip dasar. Dalam kasus nyata ada banyak kemungkinan (misal 'aul atau radd), sehingga perlu hitungan ahli faraidh.`
          ],
          khilaf: `Bagian-bagian ini ditetapkan nash dan disepakati. Perbedaan ulama terdapat pada kasus-kasus khusus seperti masalah 'Umariyatain (ibu bersama suami/istri dan ayah) dan kakek bersama saudara.`,
          buku: [`Tashilul Faraidh (Ibnu Utsaimin)`, `Al-Mughni (Ibnu Qudamah)`], cek: false },

        { id: `waris-penghalang`, title: `Apa saja yang menghalangi seseorang menerima warisan?`,
          kw: [`penghalang waris`, `beda agama`, `pembunuh`, `tidak mewarisi`, `murtad`, `budak`, `non muslim`, `terhalang`],
          cari: `penghalang waris beda agama membunuh`,
          short: `Penghalang utama: <b>perbedaan agama</b> (muslim tidak mewarisi dan tidak diwarisi non muslim), <b>membunuh pewaris</b>, dan status budak. Selain itu ada penghalang karena kedudukan lebih dekat (hajb).`,
          dalil: [
            { t: `h`, id: `“Seorang muslim tidak mewarisi orang kafir, dan orang kafir tidak mewarisi muslim.”`, ref: `HR. Al-Bukhari no. 6764 dan Muslim no. 1614` },
            { t: `h`, id: `“Pembunuh tidak mewarisi sesuatu pun.”`, ref: `HR. At-Tirmidzi dan Ibnu Majah (Kitab al-Faraidh); sebagian ulama mempermasalahkan jalurnya, namun maknanya diterima ulama` }
          ],
          rinci: [
            `Anak non muslim tetap wajib dihormati dan dibantu; mereka bisa diberi hibah atau wasiat (selain wasiat yang menjadi bagian waris), tetapi tidak menerima waris.`,
            `Pembunuh tidak mendapat waris sebagai hukuman dan agar tidak terdorong membunuh demi harta; ulama merinci pembunuhan sengaja dan tidak sengaja.`,
            `Hajb (terhalang karena ada yang lebih dekat), misalnya cucu terhalang oleh anak laki-laki pewaris.`
          ],
          khilaf: `Tentang waris beda agama, jumhur menetapkan seperti hadits di atas; sebagian salaf (Mu'adz, Mu'awiyah) membolehkan muslim mewarisi non muslim, tetapi pendapat jumhur lebih kuat. Pembunuhan tidak sengaja diperselisihkan.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`, `Al-Mughni (Ibnu Qudamah)`], cek: true },

        { id: `waris-wasiat-sepertiga`, title: `Berapa batas maksimal wasiat dan boleh kepada siapa?`,
          kw: [`wasiat`, `sepertiga`, `1/3`, `batas wasiat`, `berwasiat`, `harta`, `sedekah`, `amal jariyah`],
          cari: `wasiat maksimal sepertiga`,
          short: `Wasiat maksimal <b>sepertiga (1/3) harta</b>, dan sebaiknya kurang dari itu. Wasiat ditujukan untuk selain ahli waris, misalnya untuk sedekah, kerabat non-ahli waris, atau kebaikan lain.`,
          dalil: [
            { t: `h`, id: `Sa'd bin Abi Waqqash bertanya apakah boleh berwasiat dengan dua pertiga hartanya; Nabi ﷺ menjawab tidak. Setengah? Tidak. Sepertiga? Beliau bersabda: “Sepertiga, dan sepertiga itu banyak. Sungguh jika engkau meninggalkan ahli warismu dalam keadaan kaya itu lebih baik daripada engkau meninggalkan mereka miskin meminta-minta kepada orang.”`, ref: `HR. Al-Bukhari no. 2744 dan Muslim no. 1628` }
          ],
          rinci: [
            `Wasiat berlaku setelah pewaris wafat, setelah pelunasan utang dan biaya jenazah.`,
            `Lebih dari sepertiga hanya sah jika disetujui ahli waris yang sudah dewasa setelah pewaris wafat.`,
            `Wasiat sebaiknya ditulis dan disaksikan; hadits menyebut seorang muslim yang punya sesuatu untuk diwasiatkan hendaknya wasiatnya tertulis di sisinya.`
          ],
          khilaf: `Batas sepertiga disepakati jumhur. Sebagian salaf menganjurkan lebih sedikit (seperempat atau seperlima) bagi yang hartanya sedikit atau ahli warisnya miskin.`,
          buku: [`Fathul Bari (Ibnu Hajar)`, `Asy-Syarhul Mumti' (Ibnu Utsaimin)`], cek: false },

        { id: `waris-wasiat-ahli-waris`, title: `Bolehkah berwasiat kepada ahli waris, misalnya kepada anak tertentu?`,
          kw: [`wasiat ahli waris`, `wasiat anak`, `mengubah warisan`, `tidak ada wasiat`, `melebihkan`, `pilih kasih waris`, `wasiat`, `ahli waris`],
          cari: `wasiat untuk ahli waris`,
          short: `<b>Tidak boleh</b> berwasiat kepada ahli waris untuk menambah bagiannya, karena Allah telah menetapkan hak masing-masing. Wasiat kepada ahli waris hanya berlaku jika seluruh ahli waris dewasa menyetujuinya setelah pewaris wafat.`,
          dalil: [
            { t: `h`, id: `“Sesungguhnya Allah telah memberikan setiap yang berhak haknya, maka tidak ada wasiat bagi ahli waris.”`, ref: `HR. Abu Dawud, Kitab al-Washaya; At-Tirmidzi; Ibnu Majah; dishahihkan Al-Albani` }
          ],
          rinci: [
            `Jika seseorang ingin menolong anak yang lemah ekonominya, caranya dengan hibah semasa hidup secara adil sesuai kebutuhan, bukan dengan wasiat setelah wafat.`,
            `Mewasiatkan sesuatu agar ahli waris tertentu dirugikan termasuk kezaliman yang dilarang (QS. An-Nisa': 12).`,
            `Wasiat kepada orang tua dan kerabat yang tidak mewarisi (misalnya cucu yatim atau keponakan) dibolehkan dalam batas sepertiga.`
          ],
          khilaf: `Jumhur melarang wasiat kepada ahli waris kecuali dengan izin ahli waris lain. Ulama berbeda tentang apakah izin diberikan saat pewaris masih hidup atau setelahnya; yang kuat adalah setelah pewaris wafat.`,
          buku: [`Irwa'ul Ghalil (Al-Albani)`, `Al-Mughni (Ibnu Qudamah)`], cek: true },

        { id: `waris-hibah-anak`, title: `Bolehkah membagi harta kepada anak-anak sebelum meninggal (hibah), dan bagaimana caranya?`,
          kw: [`hibah`, `membagi harta`, `sebelum meninggal`, `pemberian`, `waris hidup`, `rumah`, `menarik hibah`, `anak`],
          cari: `hibah kepada anak sebelum meninggal`,
          short: `Boleh memberi hibah kepada anak semasa hidup, tetapi <b>harus adil di antara mereka</b>. Hibah bukan waris; setelah diserahkan, orang tua tidak boleh menarik kembali kecuali hibah kepada anaknya.`,
          dalil: [
            { t: `h`, id: `“Bertakwalah kepada Allah dan berlaku adillah di antara anak-anakmu.”`, ref: `HR. Al-Bukhari no. 2587 dan Muslim no. 1623` },
            { t: `h`, id: `“Tidak halal bagi seseorang memberi suatu pemberian lalu menariknya kembali, kecuali pemberian orang tua kepada anaknya.”`, ref: `HR. Abu Dawud, Kitab al-Ijarah (Bab ar-Rujuk fil Hibah); At-Tirmidzi; dishahihkan Al-Albani` }
          ],
          rinci: [
            `Hibah dianggap sah setelah diserahterimakan; jika pemberi wafat sebelum penyerahan, harta itu masuk warisan.`,
            `Kebiasaan "membagi warisan" saat orang tua masih hidup sebenarnya adalah hibah dan harus memperhatikan keadilan; jangan mengecualikan anak tertentu tanpa sebab syar'i.`,
            `Menghibahkan seluruh harta kepada satu anak agar mengalahkan hak yang lain adalah haram bila dimaksudkan untuk menyiasati waris.`
          ],
          khilaf: `Ulama berbeda apakah hibah kepada anak harus sama rata atau mengikuti pola waris, dan apakah penarikan hibah orang tua tetap makruh. Untuk pembagian yang besar, konsultasikan kepada ustadz.`,
          buku: [`Fathul Bari (Ibnu Hajar)`, `Shahih Fiqhis Sunnah`], cek: true },

        { id: `waris-utang-pewaris`, title: `Bagaimana jika orang yang meninggal memiliki utang? Apakah utang dibayar dulu sebelum waris dibagi?`,
          kw: [`utang`, `hutang`, `pewaris`, `meninggal`, `bayar utang`, `jenazah`, `tanggungan`, `dibayar ahli waris`],
          cari: `utang orang yang meninggal dibayar sebelum waris`,
          short: `Ya. <b>Utang dilunasi dari harta peninggalan</b> sebelum wasiat dilaksanakan dan sebelum waris dibagi. Urutannya: biaya jenazah, pelunasan utang, wasiat (maksimal 1/3), lalu pembagian waris.`,
          dalil: [
            { t: `q`, id: `“(Warisan itu dibagi) setelah (dipenuhi) wasiat yang ia buat atau (dan setelah dibayar) utangnya.”`, ref: `QS. An-Nisa': 11` }
          ],
          rinci: [
            `Ahli waris tidak wajib menanggung utang dengan harta pribadinya jika harta peninggalan tidak cukup, namun sangat terpuji bila mereka membantu melunasinya.`,
            `Utang kepada manusia termasuk hak yang berat; jika tidak dilunasi, urusan almarhum tertahan. Hindari menunda pelunasan.`,
            `Jika pemberi piutang rela membebaskan, utang gugur.`
          ],
          khilaf: `Tidak ada khilaf berarti tentang pelunasan utang didahulukan dari waris. Perselisihan terjadi pada rincian ketika utang kepada Allah (misal zakat atau kafarat) dan utang manusia berkumpul; tanyakan ustadz bila terjadi.`,
          buku: [`Tafsir Ibnu Katsir`, `Tashilul Faraidh (Ibnu Utsaimin)`], cek: false },

        { id: `waris-harta-gono-gini`, title: `Bagaimana hukum harta gono-gini (harta bersama suami istri) saat cerai atau salah satunya meninggal?`,
          kw: [`gono-gini`, `harta bersama`, `harta suami istri`, `cerai`, `istri bekerja`, `pembagian harta`, `mahar`, `waris istri`],
          cari: `harta gono gini harta bersama suami istri`,
          short: `Dalam fiqh klasik tidak ada istilah "gono-gini": harta tiap pihak <b>tetap milik pemiliknya</b>. Namun bila istri ikut bekerja atau berkontribusi, para ulama kontemporer membolehkan pembagian dengan kerelaan atau adat yang adil.`,
          dalil: [
            { t: `q`, id: `“Bagi laki-laki ada bagian dari apa yang mereka usahakan, dan bagi perempuan ada bagian dari apa yang mereka usahakan.”`, ref: `QS. An-Nisa': 32` }
          ],
          rinci: [
            `Jika suami wafat, pisahkan dulu harta yang menjadi milik istri (hasil kerjanya, mahar, hadiah) dari harta suami; hanya harta suami yang menjadi warisan.`,
            `Jika istri berkontribusi nyata dan ada kesepakatan, harta bersama dibagi sesuai kesepakatan atau kontribusi; hukum positif di Indonesia (Kompilasi Hukum Islam) mengatur pembagian harta bersama.`,
            `Ini masalah kontemporer tanpa nash langsung; keputusannya dari kaidah umum dan fatwa ulama kontemporer. Hendaknya dimusyawarahkan dan dibawa ke ustadz atau pengadilan agama.`
          ],
          khilaf: `Ulama kontemporer berbeda: ada yang memandang harta tetap milik masing-masing kecuali ada kesepakatan, ada yang memasukkan kontribusi istri sebagai syirkah. Ini bukan nash, dari ijtihad dan 'urf.`,
          buku: [`Fatawa Al-Lajnah Ad-Da'imah (bagian Syirkah dan Waris)`, `Shahih Fiqhis Sunnah`], cek: true }
      ] },
  ]
});
