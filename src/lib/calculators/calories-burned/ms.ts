import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_MS: CaloriesBurnedCopy = {
  metaTitle: 'Kalkulator kalori terbakar: ikut aktiviti dan berat | Nutree',
  metaDescription:
    'Anggarkan kalori terbakar semasa berjalan, berlari, berbasikal, berenang dan lain-lain daripada berat dan minit, dengan nilai MET daripada Compendium.',
  h1: 'Kalkulator kalori terbakar',
  intro:
    'Masukkan berat anda, pilih aktiviti dan tempoh dalam minit untuk melihat kalori bagi sesi itu dan bagi sejam, dikira daripada nilai MET aktiviti tersebut dalam Compendium of Physical Activities.',
  form: {
    legend: 'Butiran anda',
    activity: 'Aktiviti',
    minutes: 'Minit',
    outOfRange: 'Alat ini menerima berat 35–250 kg (77–551 lb) dan 1 hingga 600 minit.',
  },
  activities: {
    'walking-moderate': 'Berjalan, kadar sederhana, 4.5–5.5 km/j (2.8–3.4 mph)',
    'walking-brisk': 'Berjalan pantas, 5.6–6.3 km/j (3.5–3.9 mph)',
    'walking-very-brisk': 'Berjalan sangat pantas, 6.4–7.1 km/j (4.0–4.4 mph)',
    hiking: 'Mendaki, merentas desa',
    stairs: 'Menaiki tangga',
    'running-easy': 'Berlari, 8.0–8.4 km/j (5.0–5.2 mph)',
    'running-moderate': 'Berlari, 9.7–10.1 km/j (6.0–6.3 mph)',
    'running-fast': 'Berlari, 10.8 km/j (6.7 mph)',
    'cycling-leisure': 'Berbasikal santai, bawah 16 km/j (10 mph)',
    'cycling-moderate': 'Berbasikal, 19–22 km/j (12–13.9 mph), usaha sederhana',
    'swimming-easy': 'Berenang pusingan, gaya bebas, perlahan, rekreasi',
    'swimming-fast': 'Berenang, gaya bebas, kelajuan sederhana, usaha berat',
    strength: 'Latihan kekuatan, beberapa senaman, 8–15 ulangan',
    yoga: 'Yoga, Hatha',
    housework: 'Kerja rumah, pembersihan umum',
    dancing: 'Menari, tarian ballroom rekreasi (waltz, foxtrot, swing)',
  },
  result: {
    title: 'Keputusan anda',
    session: 'Kalori bagi sesi ini',
    perHour: 'Kalori bagi sejam',
    kcal: 'kcal',
    metLine: (met, code) => `Nilai MET ${met}, kod Compendium ${code}`,
    restNote: 'Angka ini merangkumi kalori yang akan digunakan tubuh anda semasa rehat dalam tempoh itu.',
    averageNote: 'Nilai MET menggambarkan purata orang dewasa, jadi angka anda sendiri boleh lebih tinggi atau lebih rendah.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Kalkulator ini menggunakan kaedah MET: kalori = MET × berat badan dalam kilogram × masa dalam jam. MET ialah gandaan penggunaan tenaga semasa rehat, dan laman web Compendium memberikan penukaran 1 MET = 1 kcal per kg sejam. Formula per minitnya (MET × 3.5 × berat ÷ 200) memberikan kira-kira 5% lebih tinggi; halaman ini menggunakan angka bulat 1.',
      'Nilai MET dan kod setiap aktiviti diambil daripada 2024 Adult Compendium of Physical Activities, iaitu kemas kini Compendium 2011 (Ainsworth dan rakan-rakan), yang dicipta supaya keputusan dapat dibandingkan antara kajian dan digunakan untuk mengukur kos tenaga aktiviti fizikal orang dewasa. Contohnya, berjalan di permukaan rata pada 3.5–3.9 mph ialah kod 17200 dengan nilai MET 4.8; pada 70 kg selama 30 minit, itu ialah 4.8 × 70 × 0.5 = 168 kcal.',
      'Untuk membaca keputusan: angka pertama adalah untuk sesi anda, dan angka kedua menunjukkan jumlah bagi sejam penuh aktiviti yang sama pada berat anda. Nilai MET merujuk kepada aktiviti seperti yang digambarkan oleh Compendium, jadi kadar atau usaha yang berbeza memberikan angka yang berbeza. Kelajuan berjalan dan berlari adalah untuk permukaan rata dan keras.',
      'Angka ini mengira semua tenaga yang digunakan semasa aktiviti, termasuk kalori yang akan digunakan tubuh semasa rehat dalam tempoh itu. Ia bukan tenaga tambahan yang disumbangkan oleh aktiviti.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Nilai Compendium menggambarkan purata orang dewasa berumur 19 hingga 59 tahun yang melakukan aktiviti itu, dan Compendium tidak membetulkannya mengikut umur, jisim badan atau jantina; laman webnya melaporkan bahawa nilai MET piawai sering menganggar kurang kos tenaga yang diukur, dan lebih banyak lagi bagi orang yang lebih berumur atau mempunyai jisim badan lebih tinggi. Usaha sebenar juga berbeza mengikut kelajuan, kecerunan, teknik dan kecergasan, manakala jadual memberikan satu nilai bagi setiap aktiviti yang digambarkan, jadi anggap keputusan ini sebagai anggaran. Alat ini untuk orang dewasa; ia tidak sesuai untuk kanak-kanak dan remaja atau wanita hamil. Keputusan ini ialah maklumat umum, bukan nasihat perubatan, diagnosis atau pelan untuk berat badan atau diet. Dapatkan nasihat doktor sebelum anda mula atau meningkatkan senaman, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau masalah jantung.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa banyak kalori yang dibakar dengan berjalan selama 30 minit?',
      answer:
        'Ia bergantung pada berat dan kadar anda. Pada 70 kg, berjalan pantas pada 3.5–3.9 mph (MET 4.8) memberikan 4.8 × 70 × 0.5 = 168 kcal dalam 30 minit; pada berat yang sama, kadar sederhana 2.8–3.4 mph (MET 3.8) memberikan 133 kcal.',
    },
    {
      question: 'Apakah itu MET?',
      answer:
        'MET ialah setara metabolik, iaitu gandaan penggunaan tenaga semasa rehat. Laman web Compendium mentakrifkannya sebagai 3.5 ml oksigen per kg seminit dan menukar 1 MET kepada kira-kira 1 kcal per kg sejam, jadi aktiviti dengan nilai MET 6 dikira menggunakan enam kali ganda tenaga semasa rehat.',
    },
    {
      question: 'Adakah keputusan ini merangkumi kalori yang akan saya bakar semasa rehat?',
      answer:
        'Ya. MET × berat × masa mengira semua tenaga yang digunakan semasa aktiviti, termasuk tenaga yang akan digunakan tubuh semasa rehat dalam tempoh yang sama. Alat ini tidak menolak jumlah semasa rehat untuk menunjukkan tenaga tambahan aktiviti sahaja.',
    },
    {
      question: 'Mengapa angka sebenar saya mungkin berbeza daripada keputusan?',
      answer:
        'Compendium memberikan satu nilai MET bagi setiap aktiviti yang digambarkan, tetapi penggunaan tenaga sebenar juga bergantung pada kelajuan, kecerunan, teknik, kecergasan, umur dan jantina. Laman web Compendium melaporkan bahawa nilai MET piawai sering menganggar kurang kos tenaga yang diukur, jadi anggap keputusan ini sebagai anggaran.',
    },
    {
      question: 'Mengapa hanya aktiviti ini yang disenaraikan?',
      answer:
        'Halaman ini menyenaraikan enam belas aktiviti biasa, setiap satu diambil daripada satu baris dalam 2024 Adult Compendium, dengan kodnya ditunjukkan dalam keputusan. Sesuatu aktiviti hanya disenaraikan jika nilainya dapat dibaca dalam jadual.',
    },
  ],
};
