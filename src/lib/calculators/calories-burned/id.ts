import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_ID: CaloriesBurnedCopy = {
  metaTitle: 'Kalkulator kalori terbakar: per aktivitas dan berat | Nutree',
  metaDescription:
    'Perkirakan kalori terbakar saat jalan kaki, lari, bersepeda, berenang, dan lainnya dari berat dan durasi, dengan nilai MET dari Compendium of Physical Activities.',
  h1: 'Kalkulator kalori terbakar',
  intro:
    'Masukkan berat badan Anda, pilih aktivitas dan durasinya dalam menit untuk melihat kalori per sesi dan per jam, dihitung dari nilai MET aktivitas tersebut dalam Compendium of Physical Activities.',
  form: {
    legend: 'Data Anda',
    activity: 'Aktivitas',
    minutes: 'Menit',
    outOfRange: 'Alat ini menerima berat badan 35–250 kg (77–551 lb) dan durasi 1 sampai 600 menit.',
  },
  activities: {
    'walking-moderate': 'Jalan kaki, kecepatan sedang, 4,5–5,5 km/jam (2,8–3,4 mph)',
    'walking-brisk': 'Jalan kaki, cepat, 5,6–6,3 km/jam (3,5–3,9 mph)',
    'walking-very-brisk': 'Jalan kaki, sangat cepat, 6,4–7,1 km/jam (4,0–4,4 mph)',
    hiking: 'Hiking, lintas alam',
    stairs: 'Naik tangga',
    'running-easy': 'Lari, 8,0–8,4 km/jam (5,0–5,2 mph)',
    'running-moderate': 'Lari, 9,7–10,1 km/jam (6,0–6,3 mph)',
    'running-fast': 'Lari, 10,8 km/jam (6,7 mph)',
    'cycling-leisure': 'Bersepeda santai, di bawah 16 km/jam (10 mph)',
    'cycling-moderate': 'Bersepeda, 19–22 km/jam (12–13,9 mph), usaha sedang',
    'swimming-easy': 'Renang bolak-balik, gaya bebas, lambat, rekreasi',
    'swimming-fast': 'Renang, gaya bebas, kecepatan sedang, usaha berat',
    strength: 'Latihan kekuatan, beberapa gerakan, 8–15 repetisi',
    yoga: 'Yoga, Hatha',
    housework: 'Pekerjaan rumah, bersih-bersih umum',
    dancing: 'Dansa, ballroom rekreasi (waltz, foxtrot, swing)',
  },
  result: {
    title: 'Hasil Anda',
    session: 'Kalori untuk sesi ini',
    perHour: 'Kalori untuk satu jam',
    kcal: 'kcal',
    metLine: (met, code) => `Nilai MET ${met}, kode Compendium ${code}`,
    restNote: 'Angka ini sudah termasuk kalori yang tetap akan digunakan tubuh Anda saat istirahat selama waktu tersebut.',
    averageNote: 'Nilai MET menggambarkan orang dewasa rata-rata, sehingga angka Anda sendiri bisa lebih tinggi atau lebih rendah.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Kalkulator ini memakai metode MET: kalori = MET × berat badan dalam kilogram × waktu dalam jam. MET adalah kelipatan penggunaan energi saat istirahat, dan situs web Compendium memberikan konversinya sebagai 1 MET = 1 kcal per kg per jam. Rumus per menitnya (MET × 3,5 × berat badan ÷ 200) menghasilkan angka sekitar 5% lebih tinggi; halaman ini memakai angka bulat 1.',
      'Nilai MET dan kode setiap aktivitas berasal dari 2024 Adult Compendium of Physical Activities, pembaruan dari Compendium 2011 (Ainsworth dan rekan-rekannya), yang dibuat agar hasil antarstudi dapat dibandingkan dan digunakan untuk mengukur biaya energi aktivitas fisik pada orang dewasa. Contohnya, berjalan di permukaan datar dengan kecepatan 3,5–3,9 mph memiliki kode 17200 dengan nilai MET 4,8; pada berat 70 kg selama 30 menit, hasilnya 4,8 × 70 × 0,5 = 168 kcal.',
      'Cara membaca hasilnya: angka pertama adalah untuk sesi Anda, dan angka kedua menunjukkan hasil untuk satu jam penuh aktivitas yang sama pada berat badan Anda. Nilai MET berlaku untuk aktivitas sebagaimana dijelaskan dalam Compendium, sehingga kecepatan atau usaha yang berbeda menghasilkan angka yang berbeda. Kecepatan jalan kaki dan lari berlaku untuk permukaan datar dan padat.',
      'Angka ini menghitung seluruh energi yang dikeluarkan selama aktivitas, termasuk kalori yang tetap akan digunakan tubuh saat istirahat dalam waktu tersebut. Angka ini bukan energi tambahan yang dihasilkan aktivitas itu.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Nilai Compendium menggambarkan orang dewasa rata-rata berusia 19 sampai 59 tahun yang melakukan aktivitas tersebut, dan Compendium tidak mengoreksinya berdasarkan usia, massa tubuh, atau jenis kelamin; situs webnya melaporkan bahwa nilai MET standar sering kali lebih rendah dari biaya energi yang diukur, terlebih pada orang yang lebih tua atau bermassa tubuh lebih tinggi. Usaha yang sebenarnya juga bervariasi menurut kecepatan, kemiringan, teknik, dan kebugaran, sedangkan tabelnya memberikan satu nilai untuk setiap aktivitas yang dijelaskan, jadi anggap hasilnya sebagai perkiraan. Alat ini untuk orang dewasa; tidak cocok untuk anak-anak dan remaja atau ibu hamil. Hasilnya adalah informasi umum, bukan nasihat medis, diagnosis, atau rencana untuk berat badan atau pola makan. Tanyakan kepada dokter sebelum Anda mulai atau meningkatkan olahraga, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau memiliki gangguan jantung.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa kalori yang terbakar saat jalan kaki 30 menit?',
      answer:
        'Tergantung berat badan dan kecepatan Anda. Pada berat 70 kg, jalan cepat dengan kecepatan 3,5–3,9 mph (MET 4,8) menghasilkan 4,8 × 70 × 0,5 = 168 kcal dalam 30 menit; pada berat yang sama, kecepatan sedang 2,8–3,4 mph (MET 3,8) menghasilkan 133 kcal.',
    },
    {
      question: 'Apa itu MET?',
      answer:
        'MET adalah ekuivalen metabolik, yaitu kelipatan penggunaan energi saat istirahat. Situs web Compendium mendefinisikannya sebagai 3,5 ml oksigen per kg per menit dan mengonversi 1 MET menjadi sekitar 1 kcal per kg per jam, sehingga aktivitas dengan nilai MET 6 dihitung menggunakan energi enam kali lipat energi saat istirahat.',
    },
    {
      question: 'Apakah hasilnya termasuk kalori yang tetap akan saya bakar saat istirahat?',
      answer:
        'Ya. MET × berat badan × waktu menghitung seluruh energi yang dikeluarkan selama aktivitas, termasuk yang tetap akan digunakan tubuh saat istirahat dalam waktu yang sama. Alat ini tidak mengurangi jumlah energi istirahat untuk menampilkan hanya energi tambahan dari aktivitas.',
    },
    {
      question: 'Mengapa angka saya yang sebenarnya bisa berbeda dari hasilnya?',
      answer:
        'Compendium memberikan satu nilai MET untuk setiap aktivitas yang dijelaskan, tetapi penggunaan energi yang sebenarnya juga bergantung pada kecepatan, kemiringan, teknik, kebugaran, usia, dan jenis kelamin. Situs web Compendium melaporkan bahwa nilai MET standar sering kali lebih rendah dari biaya energi yang diukur, jadi anggap hasilnya sebagai perkiraan.',
    },
    {
      question: 'Mengapa hanya aktivitas ini yang tercantum?',
      answer:
        'Halaman ini mencantumkan enam belas aktivitas umum, masing-masing diambil dari satu baris 2024 Adult Compendium, dengan kodenya ditampilkan di hasil. Sebuah aktivitas hanya dicantumkan jika nilainya dapat dibaca di tabel.',
    },
  ],
};
