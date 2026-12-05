window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: `keluarga`, nama: `Pernikahan & Keluarga`, icon: `💍`,
  desc: `Fiqh munakahat dan hukum keluarga Islam: dari meminang dan akad nikah, hak suami istri, talak dan iddah, pengasuhan anak, hingga waris dan wasiat.`,
  subs: [
    { id: `suamiistri`, nama: `Hak & Kewajiban Suami Istri`, icon: `🏡`,
      desc: `Nafkah, ketaatan istri dan batasnya, istri bekerja, nusyuz, poligami, adab hubungan suami istri, KDRT, rahasia rumah tangga, dan harta istri.`,
      q: [
        { id: `suamiistri-nafkah`, title: `Apa saja nafkah yang wajib diberikan suami kepada istri?`,
          kw: [`nafkah`,`suami`,`istri`,`kewajiban`,`sandang`,`pangan`,`papan`,`uang belanja`,`tempat tinggal`],
          cari: `nafkah suami kepada istri`,
          short: `Suami <b>wajib</b> memberi istri makan, pakaian, dan tempat tinggal yang layak menurut kemampuannya dan kebiasaan yang baik, sejak akad nikah dan selama istri tidak nusyuz.`,
          dalil: [
            { t: `q`, id: `“Kewajiban ayah (suami) memberi makan dan pakaian kepada para ibu dengan cara yang patut.”`, ref: `QS. Al-Baqarah: 233` },
            { t: `h`, id: `Dalam khutbah Nabi ﷺ pada haji wada': “Mereka (para istri) memiliki hak atas kalian berupa rezeki (nafkah) dan pakaian mereka dengan cara yang baik.”`, ref: `HR. Muslim no. 1218` }
          ],
          rinci: [
            `Ukuran nafkah mengikuti kemampuan suami dan kebiasaan setempat (QS. At-Thalaq: 7); tidak boleh berlebihan dan tidak boleh pelit.`,
            `Tempat tinggal harus layak dan aman, boleh sederhana, serta istri berhak atas tempat tinggal yang terpisah dari keluarga suami yang mengganggu privasinya.`,
            `Jika suami mampu tetapi sengaja menelantarkan nafkah, istri boleh mengadukannya kepada hakim; kasus pribadi sebaiknya ditanyakan kepada ustadz atau pengadilan agama.`
          ],
          khilaf: `Para ulama sepakat nafkah itu wajib. Mereka berbeda dalam rincian ukurannya (apakah menurut kondisi suami saja atau kedua pihak); yang dikuatkan banyak ulama adalah menurut kecukupan dengan cara yang ma'ruf.`,
          buku: [`Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)`,`Al-Mughni (Ibnu Qudamah)`], cek: false },

        { id: `suamiistri-ketaatan-istri`, title: `Sejauh mana istri wajib taat kepada suami, dan kapan boleh tidak taat?`,
          kw: [`taat`,`ketaatan`,`istri`,`suami`,`pemimpin`,`qawwam`,`durhaka`,`izin suami`,`maksiat`],
          cari: `ketaatan istri kepada suami`,
          short: `Suami adalah pemimpin rumah tangga, dan istri wajib taat dalam hal yang <b>ma'ruf</b>. Tidak ada ketaatan kepada makhluk dalam bermaksiat kepada Allah, termasuk kepada suami.`,
          dalil: [
            { t: `q`, id: `“Laki-laki (suami) itu pelindung dan pemimpin bagi perempuan (istri), karena Allah telah melebihkan sebagian mereka atas sebagian yang lain dan karena mereka telah memberikan nafkah.”`, ref: `QS. An-Nisa: 34` },
            { t: `h`, id: `“Tidak ada ketaatan dalam maksiat kepada Allah. Sesungguhnya ketaatan itu hanya dalam perkara yang ma'ruf.”`, ref: `HR. Al-Bukhari no. 7257 dan Muslim no. 1840` }
          ],
          rinci: [
            `Contoh ketaatan yang ma'ruf: menjaga rumah dan harta suami, tidak keluar rumah yang tidak disukainya tanpa kebutuhan, dan melayani suami dalam batas kemampuan.`,
            `Jika suami memerintahkan meninggalkan shalat, membuka aurat, atau perbuatan haram lain, istri wajib menolak dengan cara yang baik.`,
            `Kepemimpinan suami bukan kesewenang-wenangan; suami wajib bergaul dengan istrinya secara baik (QS. An-Nisa: 19).`
          ],
          khilaf: `Tidak ada khilaf berarti pada pokok ini. Rincian batas izin keluar rumah dikembalikan kepada kebiasaan yang ma'ruf dan kondisi masing-masing; kasus pribadi sebaiknya ditanyakan kepada ustadz.`,
          buku: [`Tafsir Ibnu Katsir`,`Fatawa Lajnah Da'imah`], cek: false },

        { id: `suamiistri-istri-bekerja`, title: `Bolehkah istri bekerja di luar rumah?`,
          kw: [`istri bekerja`,`wanita karir`,`kerja`,`wanita bekerja`,`izin suami`,`gaji istri`,`karir`],
          cari: `hukum istri bekerja`,
          short: `Asal tugas istri adalah mengurus rumah dan anak, namun ia <b>boleh bekerja</b> bila kebutuhan menuntut, dengan izin suami, aman dari fitnah dan ikhtilath, tidak melalaikan kewajiban rumah tangga, dan pekerjaannya halal.`,
          dalil: [
            { t: `q`, id: `“Hendaklah kamu tetap di rumah-rumahmu dan janganlah berhias dan bertingkah laku seperti orang-orang jahiliah dahulu.”`, ref: `QS. Al-Ahzab: 33` },
            { t: `h`, id: `Asma' binti Abu Bakr membawa kurma dari tanah milik Az-Zubair dengan di atas kepalanya, dan Nabi ﷺ tidak melarangnya melakukan itu.`, ref: `HR. Al-Bukhari, Kitab an-Nikah (kisah Asma' dan tanah Az-Zubair) dan Muslim, Kitab as-Salam` }
          ],
          rinci: [
            `Gaji istri adalah hartanya; suami tidak boleh mengambilnya tanpa kerelaan, dan nafkah tetap kewajiban suami.`,
            `Bila bekerja membuat istri melalaikan hak suami dan anak, atau penuh percampuran dengan lawan jenis, maka tidak diperbolehkan.`,
            `Hukum ini dirumuskan dari kaidah umum dan fatwa ulama kontemporer, dan cek ulang referensi hadits sebelum dikutip; kondisi pribadi sebaiknya ditanyakan kepada ustadz.`
          ],
          khilaf: `Ulama sunnah seperti Ibnu Baz dan Ibnu Utsaimin membolehkan dengan syarat-syarat di atas dan lebih menganjurkan istri fokus di rumah bila suami mampu menafkahi.`,
          buku: [`Fatawa Lajnah Da'imah`,`Fatawa al-Mar'ah al-Muslimah (Ibnu Baz dkk.)`], cek: true },

        { id: `suamiistri-nusyuz`, title: `Apa itu nusyuz dan bagaimana cara suami menyikapi istri yang nusyuz?`,
          kw: [`nusyuz`,`membangkang`,`istri durhaka`,`pisah ranjang`,`menasihati`,`istri tidak taat`,`suami nusyuz`],
          cari: `nusyuz istri suami`,
          short: `Nusyuz adalah pembangkangan terhadap hak pasangan. Terhadap istri yang nusyuz, suami bertahap: <b>menasihati, memisahkan diri di tempat tidur, lalu (bila perlu) memukul ringan yang tidak melukai</b>.`,
          dalil: [
            { t: `q`, id: `“Perempuan-perempuan yang kamu khawatirkan nusyuz-nya, maka nasihatilah mereka, pisahkanlah mereka di tempat tidur, dan pukullah mereka. Tetapi jika mereka menaatimu, janganlah kamu mencari-cari jalan untuk menyusahkan mereka.”`, ref: `QS. An-Nisa: 34` },
            { t: `q`, id: `“Jika seorang perempuan khawatir suaminya nusyuz atau bersikap tidak acuh, maka tidak mengapa keduanya mengadakan perdamaian yang sebenarnya.”`, ref: `QS. An-Nisa: 128` }
          ],
          rinci: [
            `Tahapan harus berurutan; tahap berikutnya hanya bila tahap sebelumnya tidak berhasil, dan tujuannya memperbaiki, bukan menyakiti.`,
            `Pukulan yang dimaksud adalah pukulan ringan yang tidak melukai dan tidak mengenai wajah; menghindarinya jika cukup dengan cara lain adalah lebih baik.`,
            `Jika perselisihan memuncak, kirimlah juru damai dari keluarga kedua pihak (QS. An-Nisa: 35). Nusyuz bisa juga datang dari suami, dan istri berhak menempuh jalan damai atau mengadu.`
          ],
          khilaf: `Para ulama sepakat tentang tahapannya; mereka berbeda dalam hukum tahap pemukulan, sebagian hanya membolehkannya bila benar-benar bermanfaat. Kasus pribadi sebaiknya dibawa kepada ustadz atau juru damai.`,
          buku: [`Tafsir Ibnu Katsir`,`Tafsir As-Sa'di`], cek: false },

        { id: `suamiistri-poligami-hukum`, title: `Apa hukum poligami dan apa syarat serta batasannya?`,
          kw: [`poligami`,`istri kedua`,`beristri lebih dari satu`,`ta'addud`,`empat istri`,`adil`,`izin istri pertama`],
          cari: `hukum poligami syarat`,
          short: `Poligami <b>dibolehkan</b>, maksimal empat istri, dengan syarat mampu berlaku adil dan mampu menafkahi. Jika khawatir tidak adil, cukup satu istri.`,
          dalil: [
            { t: `q`, id: `“Maka nikahilah perempuan-perempuan (lain) yang kamu senangi: dua, tiga, atau empat. Tetapi jika kamu khawatir tidak akan mampu berlaku adil, maka (nikahilah) seorang saja.”`, ref: `QS. An-Nisa: 3` },
            { t: `q`, id: `“Kamu tidak akan mampu berlaku adil di antara istri-istrimu, walaupun kamu sangat ingin berbuat demikian.”`, ref: `QS. An-Nisa: 129` }
          ],
          rinci: [
            `Adil yang diwajibkan adalah adil yang bisa diusahakan: nafkah, tempat tinggal, giliran bermalam. Cinta dan kecenderungan hati di luar kemampuan manusia.`,
            `Izin istri pertama bukan syarat sahnya akad menurut jumhur ulama, tetapi memberi tahu dan bermusyawarah dengannya adalah adab yang baik, dan hendaknya diatur sesuai aturan negara agar tidak merugikan.`,
            `Poligami bukan hal yang wajib atau sekadar tren; suami perlu menilai kesiapan ilmu, harta, dan waktunya.`
          ],
          khilaf: `Para ulama sepakat atas bolehnya poligami; yang berbeda hanyalah penekanan pada kehati-hatian karena beratnya kewajiban adil. Kasus pribadi sebaiknya dikonsultasikan kepada ustadz dan pengadilan agama.`,
          buku: [`Tafsir Ibnu Katsir`,`Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)`], cek: false },

        { id: `suamiistri-poligami-adab`, title: `Bagaimana adab dan konsekuensi jika suami berpoligami lalu tidak adil?`,
          kw: [`poligami`,`tidak adil`,`giliran`,`bermalam`,`cenderung`,`istri tua`,`istri muda`,`pilih kasih`],
          cari: `adil dalam poligami giliran`,
          short: `Suami wajib adil dalam nafkah, tempat tinggal, dan giliran bermalam. Condong secara berlebihan kepada salah satu istri hingga menelantarkan yang lain adalah <b>dosa besar</b> yang diancam di akhirat.`,
          dalil: [
            { t: `q`, id: `“Janganlah kamu terlalu cenderung (kepada salah satu) sehingga kamu biarkan yang lain terkatung-katung.”`, ref: `QS. An-Nisa: 129` },
            { t: `h`, id: `“Barangsiapa memiliki dua istri lalu ia condong kepada salah satunya, ia akan datang pada hari kiamat dalam keadaan salah satu sisi tubuhnya miring (lumpuh).”`, ref: `HR. Abu Dawud, Kitab an-Nikah (bab fil qasm bainan nisa'), At-Tirmidzi, dan An-Nasa'i; dishahihkan Al-Albani — nomor perlu dicek` }
          ],
          rinci: [
            `Giliran bermalam dibagi sama rata (misalnya sehari-sehari); jika berpindah-pindah maka dilakukan merata.`,
            `Istri boleh merelakan gilirannya kepada madunya, sebagaimana Saudah merelakan gilirannya kepada Aisyah radhiyallahu 'anha.`,
            `Bila suami terus berbuat zalim, istri boleh mengadu kepada wali atau hakim; menjaga lisan dan tidak saling menjatuhkan antar-madu adalah adab yang penting.`
          ],
          khilaf: `Tidak ada khilaf berarti tentang wajibnya adil dalam hal-hal yang terukur. Kasus pribadi rumit sebaiknya ditanyakan kepada ustadz.`,
          buku: [`Irwa'ul Ghalil (Al-Albani)`,`Subulus Salam`], cek: true },

        { id: `suamiistri-jima-haid`, title: `Bagaimana hukum berhubungan suami istri saat istri haid, dan apa yang boleh dilakukan?`,
          kw: [`haid`,`jima'`,`bersetubuh`,`istri haid`,`menstruasi`,`hubungan suami istri`,`mubasyaroh`,`kafarat`],
          cari: `hukum jima saat haid`,
          short: `Jima' (hubungan badan) saat haid <b>haram</b> sampai istri suci dan mandi. Selain jima', suami boleh bermesraan dengan istri yang sedang haid.`,
          dalil: [
            { t: `q`, id: `“Mereka bertanya kepadamu tentang haid. Katakanlah: Itu adalah kotoran. Maka jauhilah istri pada waktu haid, dan janganlah kamu mendekati mereka sebelum mereka suci.”`, ref: `QS. Al-Baqarah: 222` },
            { t: `h`, id: `“Lakukanlah segala sesuatu (bersama istri yang haid) kecuali nikah (jima').”`, ref: `HR. Muslim no. 302` }
          ],
          rinci: [
            `Jika sudah terlanjur melakukannya, hendaklah bertaubat kepada Allah dan tidak mengulanginya.`,
            `Tentang kafarat (sedekah satu atau setengah dinar), para ulama berbeda; riwayatnya diperselisihkan derajatnya sehingga tidak diwajibkan oleh sebagian ulama.`,
            `Jima' halal kembali setelah darah berhenti dan istri mandi.`
          ],
          khilaf: `Pelarangan jima' saat haid disepakati. Khilaf hanya pada kafarat: sebagian ulama mewajibkannya, sebagian (termasuk pendapat yang dikuatkan banyak ulama) tidak, karena haditsnya diperselisihkan. Pembahasan kafarat sebaiknya dirujuk kepada ustadz.`,
          buku: [`Shahih Fiqhis Sunnah`,`Fathul Bari (Ibnu Hajar)`], cek: false },

        { id: `suamiistri-menolak-ajakan`, title: `Apakah istri berdosa jika menolak ajakan suami berhubungan intim?`,
          kw: [`menolak ajakan`,`istri menolak`,`ranjang`,`malaikat melaknat`,`hubungan intim`,`capek`,`sakit`,`uzur`],
          cari: `istri menolak ajakan suami`,
          short: `Istri <b>wajib memenuhi</b> ajakan suami bila tidak ada uzur, dan berdosa jika menolak tanpa alasan. Namun jika ada uzur seperti sakit, haid, atau kelelahan berat, ia boleh menolak dan suami harus memakluminya.`,
          dalil: [
            { t: `h`, id: `“Apabila suami mengajak istrinya ke tempat tidurnya lalu ia menolak, sehingga suami bermalam dalam keadaan marah kepadanya, maka para malaikat melaknat istri itu sampai pagi.”`, ref: `HR. Al-Bukhari no. 5193 dan Muslim no. 1436` }
          ],
          rinci: [
            `Suami wajib mempergauli istri dengan baik dan tidak memaksa jika istri sakit atau terhalang syar'i seperti haid.`,
            `Istri juga memiliki hak yang sama untuk dipenuhi kebutuhannya; keduanya perlu saling memahami dan berkomunikasi dengan baik.`,
            `Sebaiknya istri menjelaskan uzurnya dengan lembut agar tidak menimbulkan salah paham.`
          ],
          khilaf: `Tidak ada khilaf berarti pada pokok hukumnya. Batas uzur dikembalikan pada kebiasaan yang ma'ruf, dan kasus yang rumit sebaiknya ditanyakan kepada ustadz.`,
          buku: [`Fathul Bari (Ibnu Hajar)`,`Syarh Shahih Muslim (An-Nawawi)`], cek: false },

        { id: `suamiistri-kdrt`, title: `Bagaimana hukum memukul istri, dan apakah KDRT dibenarkan dalam Islam?`,
          kw: [`kdrt`,`memukul istri`,`kekerasan`,`suami memukul`,`menyakiti istri`,`istri dipukul`,`zalim`,`lapor`],
          cari: `hukum memukul istri kdrt`,
          short: `Kekerasan terhadap istri yang menyakiti atau melukai adalah <b>kezaliman dan haram</b>. Syariat hanya membolehkan pukulan ringan yang tidak melukai sebagai tahap terakhir pada nusyuz, dan itu pun tidak boleh mengenai wajah.`,
          dalil: [
            { t: `h`, id: `“Janganlah salah seorang dari kalian memukul istrinya seperti memukul budak, kemudian ia menggaulinya di penghujung hari.”`, ref: `HR. Al-Bukhari, Kitab an-Nikah (bab ma yukrahu min dharbin nisa') dan Muslim, Kitab al-Jannah` },
            { t: `h`, id: `Dalam khutbah haji wada': “Bertakwalah kepada Allah dalam urusan wanita, karena kalian mengambil mereka dengan amanah Allah.”`, ref: `HR. Muslim no. 1218` }
          ],
          rinci: [
            `Memukul dengan marah, melukai, menendang, atau mengenai wajah termasuk zalim dan pelakunya berdosa serta dapat dituntut.`,
            `Istri yang menjadi korban berhak mengadu kepada keluarga, tokoh agama, atau pihak berwenang untuk melindungi diri dan anak-anaknya; menahan diri di bawah kekerasan bukan tuntutan syariat.`,
            `Bila dalam bahaya, utamakan keselamatan terlebih dahulu dan segera hubungi pihak yang berwenang atau ustadz yang tepercaya.`
          ],
          khilaf: `Ulama berbeda tentang boleh tidaknya pemukulan ringan sebagai tahap terakhir pada nusyuz, sebagian menekankan bahwa menghindarinya lebih utama. Tidak ada khilaf bahwa kekerasan yang melukai itu haram.`,
          buku: [`Fathul Bari (Ibnu Hajar)`,`Zadul Ma'ad (Ibnul Qayyim)`], cek: true },

        { id: `suamiistri-rahasia-rumah-tangga`, title: `Bolehkah menceritakan urusan ranjang atau aib pasangan kepada orang lain?`,
          kw: [`rahasia`,`aib`,`rumah tangga`,`curhat`,`menyebarkan`,`urusan ranjang`,`menceritakan`,`amanah`],
          cari: `menjaga rahasia rumah tangga`,
          short: `Menyebarkan rahasia hubungan suami istri kepada orang lain <b>haram</b> dan termasuk seburuk-buruk amanah. Curhat masalah rumah tangga hanya boleh sebatas kebutuhan, kepada orang yang tepercaya dan dapat membantu.`,
          dalil: [
            { t: `h`, id: `“Sesungguhnya termasuk seburuk-buruk manusia kedudukannya di sisi Allah pada hari kiamat adalah seorang laki-laki yang bergaul dengan istrinya dan istrinya bergaul dengannya, kemudian ia menyebarkan rahasia istrinya.”`, ref: `HR. Muslim no. 1437` }
          ],
          rinci: [
            `Larangan ini berlaku bagi suami maupun istri.`,
            `Bila ada masalah yang perlu diselesaikan, boleh meminta nasihat atau fatwa dengan menyebut masalahnya secukupnya tanpa rincian yang tidak perlu dan tanpa menyebut identitas bila bisa.`,
            `Hindari curhat di media sosial karena menyebarkan aib dan dapat memperkeruh keadaan.`
          ],
          khilaf: `Tidak ada khilaf berarti tentang larangan menyebarkan rahasia ranjang. Konsultasi kepada ustadz atau konselor tepercaya dikecualikan karena ada kebutuhan.`,
          buku: [`Syarh Shahih Muslim (An-Nawawi)`,`Riyadhus Shalihin`], cek: false },

        { id: `suamiistri-harta-istri`, title: `Apakah harta dan gaji istri boleh dipakai suami, dan siapa yang wajib menafkahi?`,
          kw: [`harta istri`,`gaji istri`,`uang istri`,`mengambil harta`,`mahar`,`milik pribadi`,`harta gono-gini`,`nafkah`],
          cari: `harta istri dan gaji istri`,
          short: `Harta dan gaji istri adalah <b>miliknya sendiri</b>. Suami tidak boleh mengambilnya tanpa kerelaan, dan kewajiban nafkah tetap di pundak suami meski istri berharta atau bekerja.`,
          dalil: [
            { t: `q`, id: `“Berikanlah mahar kepada perempuan sebagai pemberian dengan penuh kerelaan. Kemudian jika mereka menyerahkan kepadamu sebagian darinya dengan senang hati, maka makanlah pemberian itu dengan sedap lagi baik akibatnya.”`, ref: `QS. An-Nisa: 4` },
            { t: `h`, id: `Hindun binti Utbah mengadu bahwa suaminya pelit; Nabi ﷺ bersabda: “Ambillah dari hartanya apa yang mencukupimu dan anakmu dengan cara yang baik.”`, ref: `HR. Al-Bukhari no. 5364 dan Muslim no. 1714` }
          ],
          rinci: [
            `Istri boleh membantu nafkah keluarga dengan sukarela, dan itu bernilai sedekah serta pahala, tetapi tidak wajib.`,
            `Istri boleh membelanjakan hartanya sendiri; sebaiknya meminta izin atau bermusyawarah sebagai adab.`,
            `Istilah harta gono-gini tidak ada dalam fiqh klasik; pembagian harta bersama tergantung kesepakatan dan keputusan pengadilan agama, sehingga kasus pribadi sebaiknya ditanyakan kepada ustadz.`
          ],
          khilaf: `Para ulama sepakat harta istri tetap miliknya. Tentang adab izin suami dalam membelanjakan harta pribadi, sebagian ulama mensyaratkannya, sebagian tidak.`,
          buku: [`Al-Mughni (Ibnu Qudamah)`,`Fathul Bari (Ibnu Hajar)`], cek: false }
      ] },

    { id: `talak`, nama: `Talak, Khulu', Rujuk & Iddah`, icon: `📜`,
      desc: `Macam talak, talak saat marah atau lewat chat, talak tiga sekaligus, khulu', rujuk, iddah, ila' dan zhihar, serta hak istri selama iddah.`,
      q: [
        { id: `talak-macam`, title: `Apa saja macam talak: talak raj'i, talak ba'in, dan berapa kali suami boleh menalak?`,
          kw: [`macam talak`,`talak raj'i`,`talak ba'in`,`talak satu`,`talak dua`,`talak tiga`,`jatuh talak`,`ba'in sughra`],
          cari: `macam-macam talak raj'i ba'in`,
          short: `Talak yang bisa dirujuk (<b>raj'i</b>) berlaku untuk talak satu dan dua. Setelah talak ketiga, wanita menjadi <b>ba'in kubra</b> dan tidak halal bagi mantan suami sampai ia menikah dengan pria lain secara sah dan wajar.`,
          dalil: [
            { t: `q`, id: `“Talak (yang dapat dirujuk) itu dua kali. Setelah itu boleh rujuk lagi dengan cara yang ma'ruf atau menceraikan dengan cara yang baik.”`, ref: `QS. Al-Baqarah: 229` },
            { t: `q`, id: `“Kemudian jika dia menceraikannya (setelah talak yang kedua), maka perempuan itu tidak halal baginya hingga dia menikah dengan suami yang lain.”`, ref: `QS. Al-Baqarah: 230` }
          ],
          rinci: [
            `Talak raj'i: suami boleh rujuk tanpa akad baru selama istri dalam masa iddah.`,
            `Talak ba'in sughra: talak yang tidak bisa dirujuk tetapi boleh menikah lagi dengan akad dan mahar baru, misalnya setelah iddah habis atau khulu'.`,
            `Talak ba'in kubra: setelah talak ketiga, ia hanya halal kembali setelah menikah dengan suami lain secara wajar dan berpisah dengan sendirinya; nikah muhallil (sekadar menghalalkan) terlarang.`
          ],
          khilaf: `Pembagian ini disepakati secara garis besar. Ulama berbeda dalam beberapa bentuk jatuhnya talak (misalnya talak tiga sekaligus); lihat pertanyaan terkait. Kasus pribadi sebaiknya ditanyakan kepada ustadz.`,
          buku: [`Tafsir Ibnu Katsir`,`Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)`], cek: false },

        { id: `talak-saat-marah`, title: `Apakah talak yang diucapkan saat marah jatuh?`,
          kw: [`talak marah`,`emosi`,`marah`,`talak jatuh`,`ghadhab`,`ighlaq`,`kalap`,`menceraikan`],
          cari: `talak saat marah`,
          short: `Jika marahnya masih sadar dan ia mengerti ucapannya, talak <b>tetap jatuh</b> menurut jumhur ulama. Jika kemarahan begitu hebat sampai hilang kesadaran dan kendali, talaknya tidak jatuh menurut Ibnu Taimiyah dan Ibnul Qayyim.`,
          dalil: [
            { t: `h`, id: `“Tidak ada talak dan tidak ada pembebasan budak dalam keadaan ighlaq (tertutup akalnya/terpaksa oleh kemarahan yang sangat).”`, ref: `HR. Abu Dawud, Kitab ath-Thalaq; dihasankan sebagian ulama (Al-Albani) — nomor perlu dicek` }
          ],
          rinci: [
            `Marah biasa yang tetap sadar tidak menghalangi jatuhnya talak; marah yang menghilangkan kesadaran sepenuhnya itulah yang dibahas ulama sebagai ighlaq.`,
            `Menentukan apakah seseorang berada dalam ighlaq adalah perkara sulit dan rinci; jangan memutuskan sendiri.`,
            `Kasus pribadi harus ditanyakan kepada ustadz atau diajukan ke pengadilan agama, dan suami hendaknya menjaga lisan agar tidak mudah menalak.`
          ],
          khilaf: `Jumhur ulama menjatuhkan talak orang marah yang masih sadar; Ibnu Taimiyah dan Ibnul Qayyim menyatakan tidak jatuh bila marah mencapai tingkat hilang kendali. Hendaknya perbedaan ini disikapi dengan adab dan merujuk kepada ulama yang tepercaya.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`,`Majmu' Fatawa (Ibnu Taimiyah)`], cek: true },

        { id: `talak-lewat-chat-bercanda`, title: `Apakah talak lewat chat/SMS, atau diucapkan bercanda, itu sah?`,
          kw: [`talak chat`,`talak sms`,`talak wa`,`tulisan`,`bercanda`,`main-main`,`niat`,`kinayah`,`sharih`],
          cari: `talak lewat pesan singkat bercanda`,
          short: `Talak dengan <b>lafal yang jelas</b> jatuh walau bercanda, dan talak tertulis (termasuk chat) dapat jatuh bila ditulis dengan niat atau lafal yang jelas. Ucapan kiasan baru jatuh bila disertai niat talak.`,
          dalil: [
            { t: `h`, id: `“Tiga perkara yang sungguh-sungguhnya dianggap sungguh dan bercandanya dianggap sungguh: nikah, talak, dan rujuk.”`, ref: `HR. Abu Dawud, Kitab ath-Thalaq, dan At-Tirmidzi; dihasankan Al-Albani — nomor perlu dicek` },
            { t: `h`, id: `“Sesungguhnya amalan itu tergantung niatnya.”`, ref: `HR. Al-Bukhari no. 1 dan Muslim no. 1907` }
          ],
          rinci: [
            `Lafal sharih (jelas), misalnya “Aku talak kamu”, jatuh tanpa melihat niat; lafal kinayah (kiasan), misalnya “pulanglah ke orang tuamu”, bergantung pada niat.`,
            `Talak lewat tulisan atau pesan digital dibahas ulama kontemporer sebagai bagian dari talak tertulis; penerapan pada chat adalah hasil ijtihad, bukan nash langsung.`,
            `Pastikan keabsahan dan keadaan yang sebenarnya dengan bertanya kepada ustadz atau pengadilan agama.`
          ],
          khilaf: `Ulama sepakat soal talak lisan yang jelas. Tulisan dan chat dibahas dengan kaidah umum talak tertulis, dan para ulama kontemporer umumnya memandangnya sah dengan niat; rinciannya diserahkan kepada ustadz untuk kasus tertentu.`,
          buku: [`Fatawa Lajnah Da'imah`,`Asy-Syarhul Mumti' (Ibnu Utsaimin)`], cek: true },

        { id: `talak-tiga-sekaligus`, title: `Apa hukum talak tiga sekaligus dalam satu ucapan, apakah jatuh tiga?`,
          kw: [`talak tiga`,`sekaligus`,`satu majelis`,`tiga talak`,`jatuh satu`,`ba'in`,`mantan istri`,`kembali`],
          cari: `talak tiga sekaligus`,
          short: `Menalak tiga sekaligus adalah perbuatan <b>terlarang</b> (bid'ah). Para ulama berbeda apakah jatuhnya tiga atau satu; sebagian ulama salaf kontemporer menguatkan hanya <b>satu talak</b>.`,
          dalil: [
            { t: `h`, id: `Ibnu Abbas berkata: “Talak tiga pada masa Rasulullah ﷺ, Abu Bakr, dan dua tahun dari kekhalifahan Umar dihitung satu.”`, ref: `HR. Muslim no. 1472` },
            { t: `q`, id: `“Talak (yang dapat dirujuk) itu dua kali.”`, ref: `QS. Al-Baqarah: 229` }
          ],
          rinci: [
            `Sunnah talak adalah satu kali talak ketika istri suci tanpa digauli, lalu dibiarkan hingga iddah habis, supaya ada kesempatan rujuk.`,
            `Jumhur ulama empat mazhab memandang talak tiga sekaligus tetap jatuh tiga; Ibnu Taimiyah dan Ibnul Qayyim menguatkan jatuh satu. Putusan hukum ini sebaiknya dari ulama atau pengadilan agama.`,
            `Siapa pun yang telah mengucapkannya wajib bertanya kepada ustadz yang tepercaya dan tidak memutuskan sendiri.`
          ],
          khilaf: `Ini khilaf mu'tabar: jumhur menjatuhkan tiga, sementara Ibnu Taimiyah, Ibnul Qayyim, dan sebagian ulama kontemporer menguatkan satu. Pertanyaan pribadi dikembalikan kepada ustadz atau pengadilan agama.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`,`Majmu' Fatawa (Ibnu Taimiyah)`], cek: true },

        { id: `talak-saat-haid`, title: `Bolehkah menalak istri saat haid atau setelah berhubungan?`,
          kw: [`talak haid`,`talak bid'i`,`talak sunni`,`suci`,`menstruasi`,`ibnu umar`,`menalak`,`talak bid'ah`],
          cari: `talak saat haid`,
          short: `Menalak istri saat <b>haid</b> atau saat suci yang sudah digauli adalah <b>haram</b> (talak bid'i). Talak yang sesuai sunnah dilakukan ketika istri suci dan belum digauli di masa suci itu.`,
          dalil: [
            { t: `q`, id: `“Wahai Nabi, apabila kamu menceraikan istri-istrimu, maka ceraikanlah mereka pada waktu mereka dapat (menghadapi) iddahnya.”`, ref: `QS. At-Thalaq: 1` },
            { t: `h`, id: `Ibnu Umar menalak istrinya saat haid, lalu Nabi ﷺ marah dan memerintahkan agar ia merujuknya, kemudian menalaknya ketika suci atau hamil bila ia mau.`, ref: `HR. Al-Bukhari no. 5251 dan Muslim no. 1471` }
          ],
          rinci: [
            `Pelakunya berdosa dan diperintahkan merujuk istrinya; sebagian ulama berpendapat talak itu tidak jatuh, sebagian lagi tetap menjatuhkan.`,
            `Hikmahnya: memberi kesempatan berpikir dan menjaga agar iddah istri jelas dan tidak memanjang.`,
            `Perincian kasus tertentu sebaiknya ditanyakan kepada ustadz.`
          ],
          khilaf: `Jumhur menyatakan talak bid'i tetap jatuh walau haram; Ibnu Taimiyah, Ibnul Qayyim, dan Ibnu Utsaimin cenderung menyatakan tidak jatuh. Keduanya adalah khilaf yang diakui dan disikapi dengan adab.`,
          buku: [`Fathul Bari (Ibnu Hajar)`,`Zadul Ma'ad (Ibnul Qayyim)`], cek: false },

        { id: `talak-khulu`, title: `Apa itu khulu' (gugat cerai) dan bolehkah istri meminta cerai?`,
          kw: [`khulu`,`khulu'`,`gugat cerai`,`istri minta cerai`,`tebusan`,`fasakh`,`benci suami`,`mengembalikan mahar`],
          cari: `khulu gugat cerai istri`,
          short: `Khulu' adalah perceraian atas permintaan istri dengan tebusan (misalnya mengembalikan mahar). <b>Boleh</b> bila istri benar-benar tidak sanggup menjalani pernikahan; jika tanpa alasan, istri terancam dosa.`,
          dalil: [
            { t: `q`, id: `“Jika kamu khawatir bahwa keduanya tidak dapat menegakkan hukum-hukum Allah, maka tidak ada dosa atas keduanya tentang bayaran yang diberikan oleh istri untuk menebus dirinya.”`, ref: `QS. Al-Baqarah: 229` },
            { t: `h`, id: `Istri Tsabit bin Qais berkata: “Aku tidak mencela agamanya dan akhlaknya, tetapi aku tidak suka kekufuran (dalam Islam).” Nabi ﷺ bersabda: “Maukah kamu mengembalikan kebunnya?” Ia berkata: “Ya.” Maka Nabi memerintahkan Tsabit menerima kebun itu dan menceraikannya.`, ref: `HR. Al-Bukhari no. 5273` }
          ],
          rinci: [
            `Khulu' dapat dilakukan atas kesepakatan; jika suami menolak tanpa alasan, istri dapat mengajukannya kepada hakim.`,
            `Iddah setelah khulu' menurut pendapat yang dikuatkan banyak ulama adalah satu kali haid, dan suami tidak bisa merujuk tanpa akad baru.`,
            `Besaran tebusan dibicarakan dengan baik, tidak boleh memberatkan; kasus pribadi diarahkan ke ustadz atau pengadilan agama.`
          ],
          khilaf: `Khulu' disepakati disyariatkan. Ulama berbeda apakah khulu' itu talak atau fasakh, dan tentang lamanya iddahnya (satu haid atau tiga). Kedua pendapat memiliki dasar; kasus tertentu sebaiknya ditanyakan kepada ustadz.`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`,`Al-Mughni (Ibnu Qudamah)`], cek: false },

        { id: `talak-rujuk`, title: `Bagaimana cara rujuk dan apa syaratnya?`,
          kw: [`rujuk`,`kembali`,`balikan`,`mantan istri`,`talak raj'i`,`iddah`,`saksi`,`ruju`],
          cari: `cara rujuk setelah talak`,
          short: `Suami berhak rujuk (kembali) kepada istri yang ditalak <b>raj'i</b> selama masih dalam iddah, tanpa wali dan tanpa mahar baru, dengan ucapan atau perbuatan yang menunjukkan rujuk. Dianjurkan menghadirkan dua saksi.`,
          dalil: [
            { t: `q`, id: `“Para suami lebih berhak merujuk mereka dalam masa menanti itu, jika mereka (para suami) menghendaki ishlah.”`, ref: `QS. Al-Baqarah: 228` },
            { t: `q`, id: `“Apabila mereka telah mendekati akhir iddahnya, rujuklah mereka dengan baik, atau lepaskan mereka dengan baik, dan persaksikanlah dengan dua orang saksi yang adil di antara kamu.”`, ref: `QS. At-Thalaq: 2` }
          ],
          rinci: [
            `Rujuk tidak boleh dilakukan dengan tujuan menyakiti atau memperpanjang iddah istri (QS. Al-Baqarah: 231).`,
            `Jika iddah telah selesai, mantan suami hanya bisa kembali dengan akad dan mahar baru dengan persetujuan wanita itu dan wali, kecuali telah talak tiga.`,
            `Di negeri kita, rujuk dicatat di KUA atau pengadilan agama agar tertib administrasi; kasus pribadi ditanyakan ke ustadz atau pengadilan agama.`
          ],
          khilaf: `Ulama berbeda apakah saksi pada rujuk wajib atau sunnah, dan apakah rujuk sah dengan perbuatan (misalnya menggauli) tanpa ucapan. Pendapat yang lebih hati-hati: ucapkan rujuk dan hadirkan saksi.`,
          buku: [`Tafsir Ibnu Katsir`,`Shahih Fiqhis Sunnah`], cek: false },

        { id: `talak-iddah-macam`, title: `Berapa lama iddah wanita yang dicerai, ditinggal wafat, atau hamil?`,
          kw: [`iddah`,`masa iddah`,`ditinggal wafat`,`hamil`,`tiga quru`,`empat bulan sepuluh hari`,`belum haid`,`menopause`],
          cari: `lama iddah wanita`,
          short: `Cerai hidup: <b>tiga quru'</b> (tiga kali suci/haid). Wanita yang tidak haid: tiga bulan. Ditinggal wafat: <b>4 bulan 10 hari</b>. Hamil: sampai <b>melahirkan</b>, baik dicerai maupun ditinggal wafat.`,
          dalil: [
            { t: `q`, id: `“Wanita-wanita yang ditalak hendaklah menahan diri (menunggu) tiga kali quru'.”`, ref: `QS. Al-Baqarah: 228` },
            { t: `q`, id: `“Orang-orang yang meninggal dunia di antara kamu dengan meninggalkan istri-istri, hendaklah mereka (istri-istri) menahan diri (ber-iddah) empat bulan sepuluh hari.”`, ref: `QS. Al-Baqarah: 234` },
            { t: `q`, id: `“Perempuan-perempuan yang hamil, waktu iddah mereka itu ialah sampai mereka melahirkan kandungannya.”`, ref: `QS. At-Thalaq: 4` }
          ],
          rinci: [
            `Wanita yang belum atau tidak lagi haid (karena masih kecil atau menopause) beriddah tiga bulan (QS. At-Thalaq: 4).`,
            `Wanita yang dicerai sebelum digauli tidak punya iddah (QS. Al-Ahzab: 49); khulu' dibahas pada pertanyaan khulu'.`,
            `Wanita yang ditinggal wafat juga berihdad (tidak berhias, tidak bepergian tanpa kebutuhan); rincian kasus pribadi ditanyakan kepada ustadz.`
          ],
          khilaf: `Para ulama berbeda tentang makna quru' (haid atau suci); jumhur dari kalangan salaf cenderung ke haid, dan itu dikuatkan oleh banyak ulama. Keduanya berlandaskan dalil yang diakui.`,
          buku: [`Tafsir Ibnu Katsir`,`Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)`], cek: false },

        { id: `talak-hak-istri-iddah`, title: `Apa hak istri selama masa iddah dan apa yang harus dijaga?`,
          kw: [`hak istri iddah`,`nafkah iddah`,`tempat tinggal`,`keluar rumah`,`ihdad`,`mantan istri`,`tinggal di rumah`],
          cari: `hak istri selama iddah nafkah`,
          short: `Istri talak raj'i berhak atas nafkah dan tempat tinggal selama iddah, dan tidak boleh dikeluarkan dari rumah suami. Ia pun tidak boleh keluar kecuali ada kebutuhan. Wanita yang ditinggal wafat berihdad.`,
          dalil: [
            { t: `q`, id: `“Janganlah kamu keluarkan mereka dari rumah mereka dan janganlah mereka (diizinkan) keluar.”`, ref: `QS. At-Thalaq: 1` },
            { t: `q`, id: `“Tempatkanlah mereka (para istri) di mana kamu bertempat tinggal menurut kemampuanmu.”`, ref: `QS. At-Thalaq: 6` }
          ],
          rinci: [
            `Untuk talak ba'in, para ulama berbeda soal nafkah; hadits Fathimah binti Qais dalam Shahih Muslim dibahas dalam hal ini.`,
            `Wanita yang beriddah karena ditinggal wafat tidak berhias, tidak memakai wewangian, dan tidak menerima pinangan terang-terangan; ia boleh keluar bila ada kebutuhan.`,
            `Rincian nafkah dan tempat tinggal tergantung jenis iddah dan kondisi; kasus pribadi diarahkan ke ustadz atau pengadilan agama.`
          ],
          khilaf: `Jumhur mewajibkan nafkah dan tempat tinggal bagi talak raj'i dan hamil. Untuk ba'in tidak hamil, ulama berbeda (Hanafi mewajibkan keduanya; Hanbali menyatakan tidak ada nafkah, sebagaimana hadits Fathimah binti Qais dalam Muslim no. 1480, yang perlu dicek rinciannya).`,
          buku: [`Zadul Ma'ad (Ibnul Qayyim)`,`Al-Mughni (Ibnu Qudamah)`], cek: true },

        { id: `talak-ila-zhihar`, title: `Apa itu ila' dan zhihar, serta apa kafaratnya?`,
          kw: [`zhihar`,`ila'`,`ila`,`menyamakan istri dengan ibu`,`kafarat zhihar`,`sumpah tidak menggauli`,`seperti punggung ibuku`],
          cari: `zhihar ila kafarat`,
          short: `<b>Zhihar</b> adalah suami menyamakan istrinya dengan ibunya (misalnya “Kamu seperti punggung ibuku”); ia haram menggauli istri sebelum membayar kafarat. <b>Ila'</b> adalah sumpah suami tidak menggauli istri, dengan batas tunggu empat bulan.`,
          dalil: [
            { t: `q`, id: `“Orang-orang yang menzhihar istri mereka (lalu) hendak menarik kembali apa yang telah mereka ucapkan, maka (wajib atasnya) memerdekakan seorang budak sebelum kedua suami istri itu bercampur.”`, ref: `QS. Al-Mujadilah: 3` },
            { t: `q`, id: `“Kepada orang-orang yang meng-ila' istrinya, diberi tangguh empat bulan. Kemudian jika mereka kembali, maka sesungguhnya Allah Maha Pengampun lagi Maha Penyayang.”`, ref: `QS. Al-Baqarah: 226` }
          ],
          rinci: [
            `Kafarat zhihar berurutan: memerdekakan budak; jika tidak mampu, puasa dua bulan berturut-turut; jika tidak sanggup, memberi makan enam puluh orang miskin (QS. Al-Mujadilah: 3-4).`,
            `Ila': setelah empat bulan, suami harus kembali kepada istrinya (dan membayar kafarat sumpah) atau menceraikannya.`,
            `Keduanya jarang terjadi; bila benar terjadi, sebaiknya bertanya kepada ustadz untuk perinciannya.`
          ],
          khilaf: `Ulama berbeda dalam rincian ila' (apakah talak otomatis setelah empat bulan atau harus diputuskan), dan dalam sebagian rincian zhihar. Pokok hukum dan kafaratnya disepakati dalam Al-Qur'an.`,
          buku: [`Tafsir Ibnu Katsir`,`Al-Mulakhkhash al-Fiqhi (Shalih Al-Fauzan)`], cek: false }
      ] }
  ]
});
