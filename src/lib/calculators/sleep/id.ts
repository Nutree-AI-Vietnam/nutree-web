import type { SleepCopy } from './types';

export const SLEEP_ID: SleepCopy = {
  metaTitle: 'Kalkulator tidur: jam tidur dan jam bangun per usia | Nutree',
  metaDescription:
    'Temukan jam tidur atau jam bangun yang sesuai durasi tidur rekomendasi AASM untuk kelompok usia Anda, dengan waktu untuk tertidur dan pilihan siklus 90 menit.',
  h1: 'Kalkulator tidur',
  intro:
    'Pilih kelompok usia, masukkan jam Anda harus bangun atau jam Anda berencana tidur, lalu tambahkan berapa menit yang Anda butuhkan untuk tertidur, untuk melihat waktu yang sesuai dengan jumlah tidur yang direkomendasikan, beserta sumber dan batasannya.',
  form: {
    legend: 'Data Anda',
    ageGroup: 'Kelompok usia',
    ageGroups: {
      child: { label: 'Anak, 6 sampai 12 tahun', hint: 'AASM: tidur 9 sampai 12 jam' },
      teen: { label: 'Remaja, 13 sampai 17 tahun', hint: 'AASM: tidur 8 sampai 10 jam' },
      adult: { label: 'Dewasa, 18 tahun ke atas', hint: 'AASM dan Sleep Research Society: tidur 7 jam atau lebih' },
    },
    modeLegend: 'Saya tahu',
    modeWake: 'Jam bangun',
    modeBed: 'Jam tidur',
    wakeTime: 'Jam bangun',
    bedTime: 'Jam tidur',
    latency: 'Menit untuk tertidur',
    latencyHint: 'Nilai awal 15 yang bisa Anda ubah; ini bukan rata-rata.',
    outOfRange: 'Masukkan waktu, dan jumlah menit untuk tertidur berupa bilangan bulat dari 0 sampai 120.',
  },
  result: {
    title: 'Hasil Anda',
    bedtimes: 'Tidur pukul',
    wakeTimes: 'Bangun pukul',
    recommended: {
      child: 'AASM merekomendasikan tidur 9 sampai 12 jam per 24 jam secara teratur untuk anak berusia 6 sampai 12 tahun.',
      teen: 'AASM merekomendasikan tidur 8 sampai 10 jam per 24 jam secara teratur untuk remaja berusia 13 sampai 18 tahun.',
      adult: 'AASM dan Sleep Research Society merekomendasikan tidur 7 jam atau lebih per malam secara teratur untuk orang dewasa.',
    },
    duration: (hours) => `Tidur ${hours} jam`,
    cyclesTitle: 'Sebagai siklus 90 menit',
    cyclesNote:
      'Siklus tidur dimulai ulang setiap 80 sampai 100 menit, jadi 90 menit adalah angka yang dibulatkan, dan siklus berbeda-beda antarorang serta sepanjang malam. Durasi yang direkomendasikan di atas adalah bagian yang berbasis bukti; siklus hanyalah cara lain untuk membaca waktu yang sama.',
    cycle: (count, hours, minutes) => `${count} siklus, ${minutes === '0' ? `${hours} jam` : `${hours} jam ${minutes} menit`}`,
    evidenceNote:
      'Waktu ini mengasumsikan Anda tertidur setelah menit yang Anda masukkan lalu tidur tanpa terbangun. Waktu ini sesuai dengan durasi yang direkomendasikan; tidak menjanjikan bagaimana perasaan Anda.',
    hour12: false,
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Halaman ini menghitung mundur atau maju dari satu waktu. Jika Anda memasukkan jam bangun, halaman ini mengurangkan durasi tidur dan menit yang Anda butuhkan untuk tertidur untuk mendapatkan jam tidur. Jika Anda memasukkan jam tidur, halaman ini menambahkan menit untuk tertidur dan durasi tidur untuk mendapatkan jam bangun. Waktu bisa melewati tengah malam: bangun pukul 07.00 dengan tidur 8 jam dan 15 menit untuk tertidur menghasilkan pukul 22.45 pada malam sebelumnya.',
      'Durasinya berasal dari dua pernyataan konsensus American Academy of Sleep Medicine (AASM). Untuk orang dewasa, AASM dan Sleep Research Society merekomendasikan 7 jam atau lebih per malam secara teratur, dan menambahkan bahwa lebih dari 9 jam mungkin sesuai untuk dewasa muda, orang yang sedang memulihkan utang tidur, dan orang yang sakit. Untuk anak berusia 6 sampai 12 tahun, AASM merekomendasikan 9 sampai 12 jam per 24 jam, dan untuk remaja berusia 13 sampai 18 tahun, 8 sampai 10 jam. Halaman ini menampilkan jam utuh di dalam rentang tersebut; untuk orang dewasa, 7, 8, dan 9 jam.',
      'Untuk orang dewasa, halaman ini juga menampilkan waktu sebagai kelipatan 90 menit. NHLBI menyatakan bahwa siklus tidur dimulai ulang setiap 80 sampai 100 menit dan biasanya ada empat sampai enam siklus per malam, jadi 90 menit adalah angka yang dibulatkan; lima siklus adalah 7 jam 30 menit dan enam siklus adalah 9 jam. Komposisi tahap tidur juga berubah sepanjang malam, dan durasi yang direkomendasikan adalah bagian yang berbasis bukti, jadi siklus hanyalah cara lain untuk membaca waktu yang sama. Siklus tidak ditampilkan untuk anak-anak dan remaja, karena NHLBI mencatat bahwa pola tidur berubah seiring bertambahnya usia.',
      'Pernyataan AASM untuk anak di bawah 6 tahun menghitung tidur siang dalam 24 jam, sehingga jam tidur untuk malam hari saja tidak bisa dihitung darinya, dan usia tersebut tidak disertakan.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Durasi yang direkomendasikan adalah jumlah tidur untuk kelompok orang, bukan janji tentang bagaimana perasaan Anda atau seberapa nyenyak Anda tidur, dan kebutuhan tidur tiap individu bervariasi menurut faktor genetik, perilaku, medis, dan lingkungan, seperti dicatat dalam pernyataan AASM. Alat ini mengasumsikan Anda tertidur setelah menit yang Anda masukkan dan tidur tanpa terbangun; malam yang sebenarnya tidak seteratur itu. Waktu yang ditampilkan adalah informasi umum, bukan nasihat medis, dan alat ini tidak mendiagnosis atau mengobati masalah tidur apa pun. Jika Anda terus mengalami kesulitan tidur, bicarakan dengan dokter. Tanyakan juga kepada dokter jika Anda sedang hamil, berusia di bawah 18 tahun, atau memiliki kondisi medis dan tidak yakin berapa banyak tidur yang tepat untuk Anda.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa jam tidur yang saya butuhkan?',
      answer:
        'AASM dan Sleep Research Society merekomendasikan tidur 7 jam atau lebih per malam secara teratur untuk orang dewasa. AASM merekomendasikan 9 sampai 12 jam untuk anak berusia 6 sampai 12 tahun dan 8 sampai 10 jam untuk remaja berusia 13 sampai 18 tahun. Kebutuhan tiap individu berbeda, jadi ini adalah rekomendasi untuk kelompok, bukan angka yang cocok untuk setiap orang.',
    },
    {
      question: 'Jam berapa saya harus tidur jika bangun pukul 06.30?',
      answer:
        'Jika Anda butuh 15 menit untuk tertidur, tidur 7 jam berarti sudah berbaring di tempat tidur pukul 23.15, 8 jam pukul 22.15, dan 9 jam pukul 21.15. Masukkan jam bangun dan menit untuk tertidur Anda sendiri di atas untuk melihat waktu Anda.',
    },
    {
      question: 'Apakah satu siklus tidur benar-benar 90 menit?',
      answer:
        'Kurang lebih. NHLBI menyatakan bahwa siklus dimulai ulang setiap 80 sampai 100 menit, biasanya dengan empat sampai enam siklus per malam, dan bahwa tidur nyenyak lebih banyak terjadi di awal malam sedangkan tidur REM di akhir malam. Jadi 90 menit adalah angka yang dibulatkan, dan menghitung siklus bukan pengganti durasi yang direkomendasikan.',
    },
    {
      question: 'Mengapa tidak ada waktu untuk bayi dan anak kecil?',
      answer:
        'Rekomendasi AASM untuk anak di bawah 6 tahun diberikan per 24 jam termasuk tidur siang, sehingga tidak bisa diubah menjadi satu jam tidur malam. Untuk bayi di bawah 4 bulan, AASM tidak memberikan rekomendasi, dengan alasan variasi normal yang luas dan bukti yang terbatas.',
    },
    {
      question: 'Bisakah alat ini membantu mengatasi insomnia atau tidur yang buruk?',
      answer:
        'Tidak. Alat ini hanya melakukan perhitungan dengan durasi yang direkomendasikan dan waktu yang Anda masukkan, dan tidak mendiagnosis atau mengobati apa pun. Jika Anda terus mengalami kesulitan tidur, bicarakan dengan dokter.',
    },
  ],
};
