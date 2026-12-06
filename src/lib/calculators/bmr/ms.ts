import type { BmrCopy } from './types';

export const BMR_MS: BmrCopy = {
  metaTitle: 'Kalkulator BMR: tiga persamaan secara bersebelahan | Nutree',
  metaDescription:
    'Anggarkan kadar metabolisme basal anda dengan Mifflin-St Jeor, Harris-Benedict disemak semula dan, dengan lemak badan, Katch-McArdle, berserta sumber.',
  h1: 'Kalkulator BMR',
  intro:
    'Masukkan butiran anda untuk melihat kadar metabolisme basal (BMR) anda, iaitu tenaga yang digunakan tubuh semasa rehat, daripada tiga persamaan yang diterbitkan secara bersebelahan.',
  form: {
    legend: 'Butiran anda',
    bodyFat: 'Lemak badan (pilihan)',
    bodyFatHint: 'Hanya persamaan Katch-McArdle yang menggunakannya. Biarkan kosong untuk melihat dua persamaan yang lain.',
    bodyFatInvalid: 'Lemak badan perlu antara 3% dan 60%. Nilai Katch-McArdle tidak ditunjukkan.',
    outOfRange: 'Alat ini untuk orang dewasa berumur 18 hingga 80 tahun, tinggi 130–220 cm dan berat 35–250 kg.',
  },
  result: {
    title: 'Keputusan anda',
    perDay: 'kcal/hari',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'Persamaan yang digunakan oleh kalkulator TDEE.',
    harris: 'Harris-Benedict disemak semula',
    harrisNote: 'Roza dan Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Menggunakan jisim tanpa lemak anda: berat tolak lemak badan.',
    katchMissing: 'Masukkan lemak badan anda untuk melihat nilai ini.',
    why: 'Persamaan ini berbeza kerana setiap satu dipadankan dengan kumpulan orang yang berbeza dan menggunakan input yang berbeza: dua menggunakan jantina, umur, tinggi dan berat, manakala Katch-McArdle hanya menggunakan jisim tanpa lemak. Mifflin dan rakan-rakan (1990) juga mendapati persamaan Harris-Benedict asal tahun 1919 menganggar lebih tenaga rehat yang diukur sebanyak 5% dalam sampel mereka.',
    next: { before: 'Untuk keperluan harian keseluruhan anda, gunakan ', after: '.' },
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'BMR ialah tenaga yang digunakan tubuh semasa rehat sepenuhnya. Halaman ini menunjukkan tiga persamaan yang diterbitkan untuknya, supaya anda dapat melihat sejauh mana perbezaannya.',
      'Mifflin-St Jeor (Mifflin et al., 1990) diterbitkan daripada 498 orang dewasa sihat berumur 19–78 tahun yang tenaga rehatnya diukur dengan kalorimetri tidak langsung: 10 × berat (kg) + 6.25 × tinggi (cm) − 5 × umur (tahun), kemudian +5 untuk lelaki atau −161 untuk perempuan. Ia ialah persamaan yang digunakan oleh kalkulator TDEE, jadi kedua-dua halaman menunjukkan angka yang sama.',
      'Persamaan Harris-Benedict disemak semula (Roza dan Shizgal, 1984) memadankan semula persamaan asal tahun 1919 pada 337 orang. Bagi lelaki ia ialah 88.362 + 13.397 × berat + 4.799 × tinggi − 5.677 × umur; bagi perempuan, 447.593 + 9.247 × berat + 3.098 × tinggi − 4.330 × umur, dengan berat dalam kg dan tinggi dalam cm. Penulisnya melaporkan bahawa ia menganggarkan perbelanjaan tenaga rehat subjek normal dengan ketepatan 14%.',
      'Katch-McArdle ialah 370 + 21.6 × jisim badan tanpa lemak (kg). Jisim tanpa lemak ialah berat anda tolak bahagian lemak badan yang anda masukkan. Ia tiada faktor untuk jantina atau umur, jadi ketepatannya bergantung pada angka lemak badan anda: anggaran yang tersasar akan terus terbawa ke dalam keputusan.',
      'Untuk membaca keputusan: ketiga-tiga angka menganggarkan perkara yang sama dalam kcal sehari, dibundarkan kepada 10 terdekat, dan ia tidak akan sepadan dengan tepat. BMR bukanlah jumlah yang anda makan dalam sehari; jumlah tenaga harian juga merangkumi aktiviti, yang ditambah oleh kalkulator TDEE.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Setiap angka ialah anggaran. Persamaan ini dipadankan dengan kumpulan orang dewasa, jadi tenaga rehat sebenar seseorang boleh berbeza; Roza dan Shizgal melaporkan ketepatan 14% bagi persamaan mereka. Katch-McArdle bergantung pada angka lemak badan anda, yang juga merupakan anggaran. Alat ini untuk orang dewasa; ia tidak sesuai untuk kanak-kanak dan remaja, wanita hamil atau menyusu, atau orang yang mempunyai masalah kesihatan. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis. Dapatkan nasihat doktor atau pakar dietetik berdaftar sebelum anda mengubah cara pemakanan anda, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Apakah itu BMR?',
      answer:
        'Kadar metabolisme basal ialah tenaga yang digunakan tubuh semasa rehat. Persamaan di halaman ini menganggarkannya dalam kcal sehari daripada jantina, umur, tinggi dan berat, atau daripada jisim tanpa lemak.',
    },
    {
      question: 'Persamaan manakah yang digunakan oleh kalkulator TDEE?',
      answer:
        'Mifflin-St Jeor. BMR yang ditunjukkan di sini bagi persamaan itu ialah angka permulaan kalkulator TDEE sebelum ia menggunakan tahap aktiviti.',
    },
    {
      question: 'Mengapa ketiga-tiga keputusan berbeza?',
      answer:
        'Setiap persamaan dipadankan dengan orang yang berbeza dan menggunakan input yang berbeza. Mifflin-St Jeor (498 orang dewasa, 1990) dan persamaan Harris-Benedict disemak semula (337 orang, 1984) menggunakan jantina, umur, tinggi dan berat; Katch-McArdle hanya menggunakan jisim tanpa lemak. Ketiga-tiga angka jarang sepadan dengan tepat, dan tiada satu pun merupakan ukuran tubuh anda sendiri.',
    },
    {
      question: 'Adakah saya perlu memasukkan lemak badan saya?',
      answer:
        'Tidak. Tanpanya, anda mendapat dua persamaan pertama. Dengannya, halaman ini menambah Katch-McArdle, yang menggunakan jisim tanpa lemak, dan ketepatan nilai itu bergantung pada anggaran lemak badan anda.',
    },
    {
      question: 'Adakah BMR jumlah kalori yang patut saya makan?',
      answer:
        'Tidak. BMR ialah tenaga semasa rehat. Jumlah tenaga harian juga merangkumi aktiviti, dan apa yang anda makan bergantung pada situasi anda sendiri; kalkulator TDEE menambah tahap aktiviti pada angka Mifflin-St Jeor. Halaman ini memberikan maklumat, bukan pelan.',
    },
  ],
};
