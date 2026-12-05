# Spesifikasi Data Konten – Tanya Fiqh Sunnah

Setiap file di `public/data/*.js` berisi:

```js
window.FIQH = window.FIQH || [];
window.FIQH.push({
  id: 'ibadah', nama: 'Fiqh Ibadah', icon: '🕌', desc: 'Satu kalimat tentang tema.',
  subs: [
    { id: 'thaharah', nama: 'Thaharah (Bersuci)', icon: '💧', desc: 'Satu kalimat tentang sub tema.',
      q: [ /* entri pertanyaan */ ] }
  ]
});
```

Beberapa file boleh memakai `id` tema yang sama (misal dua file `ibadah`); halaman akan menggabungkannya.

## Entri pertanyaan
```js
{ id: 'thaharah-air-musta\'mal',          // kebab-case a-z 0-9 dan '-', WAJIB diawali id sub tema + '-'
  title: 'Apakah air bekas wudhu suci?',  // dalam bentuk pertanyaan yang lazim ditanyakan orang awam
  kw: ['air','bekas','wudhu','musta\'mal'], // min. 4 kata kunci/sinonim huruf kecil (termasuk istilah awam & Arab-latin)
  cari: 'air musta\'mal',                  // frasa pencarian untuk tautan Rumaysho/Muslim.or.id
  short: 'Jawaban ringkas 1-3 kalimat. Boleh <b> dan <i>.',
  dalil: [ { t:'q'|'h', ar:'(opsional, hanya jika SANGAT yakin)', id:'terjemah Indonesia', ref:'HR. Al-Bukhari no. 1 / QS. Al-Baqarah: 275' } ],
  rinci: ['poin penjelasan 1', 'poin 2'],
  khilaf: 'Perbedaan pendapat yang mu\'tabar + adabnya; jika tidak ada tulis "Tidak ada khilaf yang berarti ..."',
  buku: ['Nama kitab (Penulis)'],
  cek: false }                             // true jika ada kutipan/nomor yang kurang diyakini
```

## Aturan isi (WAJIB)
1. Manhaj salaf: Al-Qur'an, hadits shahih/hasan, ijma', pemahaman sahabat; pendapat ulama sunnah (Ibnu Taimiyah, Ibnul Qayyim, Ibnu Baz, Al-Albani, Ibnu Utsaimin, Lajnah Da'imah, Shalih Al-Fauzan). Hadits dhaif TIDAK dipakai sebagai dalil.
2. JANGAN mengarang ayat/hadits/nomor/derajat. Nomor hadits hanya jika yakin (utamakan Shahih Al-Bukhari & Muslim). Jika ragu: tulis nama kitab + bab ("HR. Abu Dawud, Kitab ath-Thaharah") dan set `cek: true`. Teks Arab hanya jika sangat yakin; jika tidak, lewati `ar`.
3. Jika suatu masalah tidak ada nash langsungnya (terutama fiqh kontemporer), katakan jujur bahwa hukumnya dari kaidah/ijtihad ulama kontemporer, sebut sumber fatwanya, dan set `cek: true`. Jangan menyodorkan pendapat sendiri.
4. Sampaikan khilaf dengan adab, tidak mencela mazhab/kelompok. Untuk kasus pribadi rumit, `khilaf` atau `rinci` menyarankan bertanya kepada ustadz.
5. Bahasa Indonesia yang mudah dipahami orang awam; ringkas (short 1-3 kalimat, dalil 1-3 butir, rinci 2-4 poin).
6. Pertanyaan harus yang BENAR-BENAR sering ditanyakan orang awam, bukan istilah teknis.
7. Hindari bentrok `id`: id harus unik di seluruh file.

## Pemeriksaan
`node tools/validate.mjs public/data/<file-anda>.js` harus menampilkan VALID sebelum selesai.
