import type { BmrCopy } from './types';

export const BMR_ID: BmrCopy = {
  metaTitle: 'Kalkulator BMR: tiga persamaan berdampingan | Nutree',
  metaDescription:
    'Perkirakan laju metabolisme basal Anda dengan Mifflin-St Jeor, Harris-Benedict revisi, dan (dengan lemak tubuh) Katch-McArdle, berdampingan dengan sumbernya.',
  h1: 'Kalkulator BMR',
  intro:
    'Masukkan data Anda untuk melihat laju metabolisme basal (BMR), yaitu energi yang digunakan tubuh saat istirahat, dari tiga persamaan yang telah dipublikasikan secara berdampingan.',
  form: {
    legend: 'Data Anda',
    bodyFat: 'Lemak tubuh (opsional)',
    bodyFatHint: 'Hanya persamaan Katch-McArdle yang menggunakannya. Kosongkan untuk melihat dua persamaan lainnya.',
    bodyFatInvalid: 'Lemak tubuh harus antara 3% dan 60%. Nilai Katch-McArdle tidak ditampilkan.',
    outOfRange: 'Alat ini untuk orang dewasa berusia 18 sampai 80 tahun, dengan tinggi 130–220 cm dan berat 35–250 kg.',
  },
  result: {
    title: 'Hasil Anda',
    perDay: 'kcal/hari',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'Persamaan yang digunakan kalkulator TDEE.',
    harris: 'Harris-Benedict revisi',
    harrisNote: 'Roza dan Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Menggunakan massa tanpa lemak Anda: berat badan dikurangi lemak tubuh.',
    katchMissing: 'Masukkan lemak tubuh Anda untuk melihat nilai ini.',
    why: 'Persamaan-persamaan ini berbeda karena masing-masing disusun berdasarkan kelompok orang yang berbeda dan memakai input yang berbeda: dua di antaranya memakai jenis kelamin, usia, tinggi, dan berat badan, sedangkan Katch-McArdle hanya memakai massa tanpa lemak. Mifflin dan rekan-rekannya (1990) juga menemukan bahwa persamaan Harris-Benedict asli tahun 1919 melebih-lebihkan energi istirahat yang diukur sebesar 5% pada sampel mereka.',
    next: { before: 'Untuk total kebutuhan harian Anda, gunakan ', after: '.' },
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'BMR adalah energi yang digunakan tubuh saat istirahat total. Halaman ini menampilkan tiga persamaan yang telah dipublikasikan untuk menghitungnya, sehingga Anda bisa melihat seberapa jauh perbedaannya.',
      'Mifflin-St Jeor (Mifflin dkk., 1990) disusun dari 498 orang dewasa sehat berusia 19–78 tahun yang energi istirahatnya diukur dengan kalorimetri tidak langsung: 10 × berat badan (kg) + 6,25 × tinggi badan (cm) − 5 × usia (tahun), lalu +5 untuk laki-laki atau −161 untuk perempuan. Ini adalah persamaan yang digunakan kalkulator TDEE, sehingga kedua halaman menampilkan angka yang sama.',
      'Persamaan Harris-Benedict revisi (Roza dan Shizgal, 1984) menyusun ulang persamaan asli tahun 1919 berdasarkan 337 orang. Untuk laki-laki: 88,362 + 13,397 × berat badan + 4,799 × tinggi badan − 5,677 × usia; untuk perempuan: 447,593 + 9,247 × berat badan + 3,098 × tinggi badan − 4,330 × usia, dengan berat dalam kg dan tinggi dalam cm. Para penulis melaporkan bahwa persamaan ini memperkirakan pengeluaran energi istirahat subjek normal dengan presisi 14%.',
      'Katch-McArdle adalah 370 + 21,6 × massa tubuh tanpa lemak (kg). Massa tanpa lemak adalah berat badan Anda dikurangi porsi lemak tubuh yang Anda masukkan. Persamaan ini tidak memiliki unsur jenis kelamin atau usia, jadi ketepatannya bergantung pada angka lemak tubuh Anda: perkiraan yang meleset akan langsung terbawa ke hasilnya.',
      'Cara membaca hasilnya: ketiga angka memperkirakan hal yang sama dalam kcal per hari, dibulatkan ke 10 terdekat, dan tidak akan sama persis. BMR bukanlah jumlah yang Anda makan dalam sehari; total energi harian juga mencakup aktivitas, yang ditambahkan oleh kalkulator TDEE.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Setiap angka adalah perkiraan. Persamaan-persamaan ini disusun berdasarkan kelompok orang dewasa, sehingga energi istirahat sebenarnya pada satu orang bisa berbeda; Roza dan Shizgal melaporkan presisi 14% untuk persamaan mereka. Katch-McArdle bergantung pada angka lemak tubuh Anda, yang juga merupakan perkiraan. Alat ini untuk orang dewasa; tidak cocok untuk anak-anak dan remaja, ibu hamil atau menyusui, atau orang dengan kondisi medis. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis. Konsultasikan dengan dokter atau ahli gizi terdaftar sebelum Anda mengubah pola makan, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Apa itu BMR?',
      answer:
        'Laju metabolisme basal adalah energi yang digunakan tubuh saat istirahat. Persamaan di halaman ini memperkirakannya dalam kcal per hari dari jenis kelamin, usia, tinggi, dan berat badan, atau dari massa tanpa lemak.',
    },
    {
      question: 'Persamaan mana yang digunakan kalkulator TDEE?',
      answer:
        'Mifflin-St Jeor. BMR yang ditampilkan di sini untuk persamaan tersebut adalah angka awal kalkulator TDEE sebelum menerapkan tingkat aktivitas.',
    },
    {
      question: 'Mengapa ketiga hasilnya berbeda?',
      answer:
        'Setiap persamaan disusun berdasarkan orang yang berbeda dan memakai input yang berbeda. Mifflin-St Jeor (498 orang dewasa, 1990) dan persamaan Harris-Benedict revisi (337 orang, 1984) memakai jenis kelamin, usia, tinggi, dan berat badan; Katch-McArdle hanya memakai massa tanpa lemak. Ketiga angka jarang sama persis, dan tidak satu pun merupakan hasil pengukuran tubuh Anda sendiri.',
    },
    {
      question: 'Apakah saya perlu memasukkan lemak tubuh?',
      answer:
        'Tidak. Tanpa itu Anda mendapatkan dua persamaan pertama. Dengan itu halaman ini menambahkan Katch-McArdle, yang memakai massa tanpa lemak, dan ketepatan nilainya bergantung pada perkiraan lemak tubuh Anda.',
    },
    {
      question: 'Apakah BMR adalah jumlah kalori yang harus saya makan?',
      answer:
        'Bukan. BMR adalah energi saat istirahat. Total energi harian juga mencakup aktivitas, dan apa yang Anda makan bergantung pada kondisi Anda sendiri; kalkulator TDEE menambahkan tingkat aktivitas ke angka Mifflin-St Jeor. Halaman ini memberikan informasi, bukan rencana.',
    },
  ],
};
