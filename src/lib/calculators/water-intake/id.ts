import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_ID: WaterIntakeCopy = {
  metaTitle: 'Kalkulator kebutuhan air minum: nilai EFSA dan AS | Nutree',
  metaDescription:
    'Lihat kecukupan total air per hari dari EFSA dan US National Academies berdampingan, menurut jenis kelamin, kehamilan, atau menyusui, dalam liter dan gelas.',
  h1: 'Kalkulator kebutuhan air minum',
  intro:
    'Pilih kelompok Anda untuk melihat kecukupan asupan total air per hari dari dua acuan yang telah dipublikasikan secara berdampingan: EFSA di Eropa dan National Academies di Amerika Serikat.',
  form: {
    legend: 'Data Anda',
    group: 'Kelompok',
    groups: { woman: 'Perempuan', man: 'Laki-laki', pregnant: 'Ibu hamil', breastfeeding: 'Ibu menyusui' },
    reference: 'Acuan yang ditampilkan',
    references: { both: 'Keduanya berdampingan', efsa: 'EFSA (Eropa)', nam: 'National Academies (AS)' },
    adultsOnly: 'Nilai ini untuk orang dewasa (EFSA: usia 18 tahun ke atas). Anak-anak dan remaja memiliki nilai berbeda yang tidak ditampilkan di halaman ini.',
  },
  result: {
    title: 'Nilai acuan',
    efsaTitle: 'EFSA, European Food Safety Authority (2010)',
    efsaNote: 'Kecukupan asupan total air: air minum, minuman lain, dan air dalam makanan.',
    namTitle: 'US National Academies (2004)',
    namNote: 'Kecukupan asupan total air untuk orang sehat yang kurang aktif di iklim sedang.',
    total: 'Total air per hari',
    litres: (litres) => `${litres} L`,
    drinksShare: (percent) => `Dari minuman (sekitar ${percent}%)`,
    drinks: 'Dalam gelas',
    glasses: (glasses, ml) => `Sekitar ${glasses} gelas berukuran ${ml} ml`,
    efsaNoSplit: 'Halaman ini tidak membagi nilai EFSA menjadi minuman dan makanan.',
    namNotShown: 'Halaman ini tidak menampilkan nilai National Academies untuk kehamilan atau menyusui.',
    heatNote:
      'Kebutuhan air meningkat saat cuaca panas dan saat berolahraga. Nilai ini tidak mencakup kondisi tersebut, dan halaman ini tidak memberikan angka untuknya.',
  },
  how: {
    title: 'Cara kerjanya',
    paragraphs: [
      'Halaman ini tidak menghitung dari berat badan atau aktivitas Anda. Halaman ini menampilkan dua nilai kecukupan asupan yang telah dipublikasikan untuk kelompok yang Anda pilih, secara berdampingan, sehingga Anda bisa melihat bahwa lembaga-lembaga memberikan angka yang berbeda.',
      'EFSA (2010) menetapkan kecukupan asupan total air untuk orang dewasa berusia 18 tahun ke atas sebesar 2,0 L per hari untuk perempuan dan 2,5 L untuk laki-laki, 2,3 L selama kehamilan, dan 2,7 L selama menyusui. Tabel EFSA menyatakan bahwa nilai tersebut mencakup air dari segala jenis minuman, termasuk air minum dan air mineral, serta dari kandungan air dalam makanan.',
      'US National Academies (2004) memberikan sekitar 2,7 L total air per hari untuk perempuan dan 3,7 L untuk laki-laki, bagi orang sehat yang kurang aktif di iklim sedang. Mereka menyatakan bahwa sekitar 80 persen total air seseorang berasal dari air minum dan minuman, termasuk yang mengandung kafein, dan 20 persen lainnya dari makanan. Halaman ini menerapkan porsi tersebut untuk menampilkan minuman saja: 80% dari 2,7 L adalah 2,2 L, dan 80% dari 3,7 L adalah 3,0 L.',
      'Satu gelas berukuran 250 ml, ukuran yang dipilih untuk halaman ini. Minuman saja sebanyak 2,2 L adalah sekitar 9 gelas, dan 3,0 L sekitar 12 gelas.',
      'Cara membaca hasilnya: angka National Academies lebih tinggi daripada angka EFSA. Halaman ini tidak menyatakan mana yang benar; halaman ini menampilkan keduanya agar Anda bisa melihat rentangnya. Keduanya adalah total yang mencakup makanan, bukan target untuk minuman saja.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Ini adalah nilai acuan untuk orang dewasa sehat, bukan target atau resep. Nilai ini menggambarkan total air dari minuman dan makanan sekaligus, bukan dari minuman saja. Kebutuhan air meningkat saat cuaca panas dan saat berolahraga, dan halaman ini tidak memberikan angka untuk kondisi tersebut. Anak-anak, remaja, dan orang dengan kondisi medis bisa memiliki kebutuhan yang berbeda. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis. Tanyakan kepada dokter atau ahli gizi terdaftar tentang berapa banyak Anda perlu minum, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa banyak air yang sebaiknya saya minum per hari?',
      answer:
        'Halaman ini tidak menetapkan target pribadi. Kecukupan asupan total air menurut EFSA adalah 2,0 L per hari untuk perempuan dan 2,5 L untuk laki-laki, dan menurut US National Academies sekitar 2,7 L dan 3,7 L. Angka ini mencakup air dari makanan, sehingga jumlah dari minuman saja lebih sedikit: National Academies menyatakan sekitar 80 persen total air berasal dari minuman.',
    },
    {
      question: 'Mengapa EFSA dan National Academies memberikan angka yang berbeda?',
      answer:
        'Keduanya adalah tinjauan terpisah oleh lembaga yang berbeda, dan angka National Academies lebih tinggi daripada angka EFSA. Halaman ini tidak menyatakan mana yang benar; halaman ini menampilkan keduanya. Anggap salah satunya sebagai acuan, bukan aturan untuk tubuh Anda sendiri.',
    },
    {
      question: 'Apakah kopi dan teh ikut dihitung?',
      answer:
        'National Academies menyatakan sekitar 80 persen total air berasal dari air minum dan minuman, termasuk yang mengandung kafein. Tabel EFSA menghitung air dari segala jenis minuman. Keduanya menghitung minuman sebagai bagian dari total air.',
    },
    {
      question: 'Apakah saya butuh lebih banyak air saat berolahraga atau saat cuaca panas?',
      answer:
        'Ya, kebutuhan air meningkat saat cuaca panas dan saat berolahraga. National Academies menyatakan bahwa orang yang sangat aktif dan orang yang tinggal di iklim panas mungkin membutuhkan lebih dari angka mereka. Halaman ini tidak memberikan angka untuk itu.',
    },
    {
      question: 'Apakah nilainya berbeda selama kehamilan dan menyusui?',
      answer:
        'Kecukupan asupan EFSA adalah 2,3 L per hari selama kehamilan dan 2,7 L selama menyusui, dibandingkan 2,0 L untuk perempuan lainnya. Halaman ini tidak menampilkan nilai National Academies untuk kelompok tersebut. Tanyakan kepada dokter atau bidan Anda apa yang sesuai untuk Anda.',
    },
  ],
};
