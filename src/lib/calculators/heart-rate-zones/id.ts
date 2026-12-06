import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_ID: HeartRateZonesCopy = {
  metaTitle: 'Kalkulator zona detak jantung: rentang target usia | Nutree',
  metaDescription:
    'Perkirakan detak jantung maksimum dengan 220 − usia dan Tanaka, lalu rentang target sedang dan berat dari American Heart Association, beserta sumbernya.',
  h1: 'Kalkulator zona detak jantung',
  intro:
    'Masukkan usia Anda, dan detak jantung istirahat jika Anda mengetahuinya, untuk melihat dua perkiraan detak jantung maksimum serta rentang target intensitas sedang dan berat yang mengikutinya, beserta rumus dan batasannya.',
  form: {
    legend: 'Data Anda',
    age: 'Usia (tahun)',
    resting: 'Detak jantung istirahat, opsional (bpm)',
    restingHint: 'Dihitung saat Anda tenang dan sedang duduk atau berbaring. Kosongkan untuk melewati versi cadangan.',
    outOfRange: 'Alat ini untuk orang dewasa berusia 18 sampai 80 tahun.',
    restingRejected: 'Detak jantung istirahat harus berupa bilangan bulat antara 30 dan 120 bpm, jadi versi cadangan tidak ditampilkan.',
  },
  result: {
    title: 'Hasil Anda',
    maxTitle: 'Perkiraan detak jantung maksimum',
    byAge: '220 − usia',
    tanaka: 'Tanaka: 208 − 0,7 × usia',
    bpm: 'bpm',
    rangesTitle: 'Rentang target sebagai persentase maksimum',
    moderate: 'Intensitas sedang, 50–70%',
    vigorous: 'Intensitas berat, 70–85%',
    reserveTitle: 'Dengan cadangan detak jantung (metode Karvonen)',
    reserveHint:
      'Masukkan detak jantung istirahat untuk melihat dua rentang yang sama dihitung dari cadangan detak jantung Anda, yaitu detak maksimum dikurangi detak jantung istirahat.',
    spread:
      'Ini adalah rata-rata untuk kelompok orang. Detak maksimum Anda sendiri bisa jauh dari kedua rumus, jadi anggap angka ini sebagai panduan kasar, bukan batas atau target yang harus dicapai tepat.',
    medication:
      'Jika Anda mengonsumsi obat jantung, seperti beta blocker, atau memiliki gangguan jantung, detak jantung Anda merespons secara berbeda dan rentang ini mungkin tidak berlaku bagi Anda. Tanyakan kepada dokter detak jantung berapa yang tepat untuk Anda.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Detak jantung maksimum diperkirakan dengan dua cara. American Heart Association memakai 220 dikurangi usia Anda. Tanaka, Monahan, dan Seals (2001) menggabungkan 351 studi yang mencakup 18.712 orang, menemukan rumus 208 − 0,7 × usia, dan mengujinya pada 514 orang dewasa sehat. Kedua rumus sama pada usia 40; angka Tanaka sedikit lebih rendah untuk orang dewasa muda dan lebih tinggi untuk yang lebih tua, dan para penulisnya menemukan bahwa 220 − usia meremehkan detak maksimum pada orang dewasa yang lebih tua.',
      'American Heart Association menggambarkan aktivitas intensitas sedang sebagai sekitar 50–70% dari detak jantung maksimum dan aktivitas berat sebagai sekitar 70–85%. Alat ini mengalikan setiap detak maksimum dengan persentase tersebut dan membulatkannya ke detak utuh. Dengan 220 − usia, alat ini menghasilkan ulang tabel American Heart Association sendiri: pada usia 30 tahun, misalnya, 50–85% adalah 95–162 bpm.',
      'Jika Anda memasukkan detak jantung istirahat, alat ini juga menampilkan versi cadangan detak jantung, yang dikenal sebagai metode Karvonen. Cadangan adalah detak maksimum dikurangi detak jantung istirahat, dan targetnya adalah cadangan dikali persentase, ditambah detak jantung istirahat. Karena dimulai dari detak istirahat Anda, detak istirahat yang lebih rendah menghasilkan target yang lebih rendah pada persentase yang sama.',
      'Halaman ini menerapkan 50–70% dan 70–85% yang sama pada cadangan. Panduan lain memakai persentase yang berbeda untuk cadangan (American College of Sports Medicine dikutip menyebut 40–59% dari cadangan sebagai sedang), sehingga kedua tabel tidak dapat dipertukarkan dan ditampilkan secara terpisah. Rentang sedang dan berat bertemu di 70%.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Kedua rumus menggambarkan rata-rata dari kelompok orang, dan detak jantung maksimum tiap individu sangat bervariasi: sebuah makalah tahun 2025 melaporkan bahwa 220 − usia bisa meleset 7 sampai 20 detak. Alat ini untuk orang dewasa sehat berusia 18 sampai 80 tahun; tidak cocok untuk anak-anak dan remaja atau ibu hamil. Beberapa obat memengaruhi detak jantung dan dapat menurunkan detak maksimum, dan gangguan jantung mengubah apa yang sesuai, sehingga siapa pun yang mengonsumsi obat jantung, seperti beta blocker, atau memiliki gangguan jantung harus bertanya kepada dokter detak jantung berapa yang harus dituju. Hasilnya adalah informasi umum, bukan nasihat medis, diagnosis, atau program latihan. Tanyakan kepada dokter sebelum Anda mulai atau meningkatkan olahraga, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau memiliki gangguan jantung.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Rumus detak jantung maksimum mana yang sebaiknya saya gunakan?',
      answer:
        'Tidak ada yang tepat. 220 − usia adalah rumus yang dipakai American Heart Association untuk rentang targetnya. Persamaan Tanaka berasal dari 351 studi dan pengujian laboratorium pada 514 orang dewasa sehat. Halaman ini menampilkan keduanya agar Anda bisa melihat seberapa jauh perbedaannya; masing-masing hanyalah perkiraan dari angka yang berbeda-beda pada setiap orang.',
    },
    {
      question: 'Apa perbedaan kedua tabel tersebut?',
      answer:
        'Tabel pertama menerapkan persentase pada perkiraan detak maksimum Anda. Tabel kedua, metode cadangan detak jantung (Karvonen), menerapkannya pada selisih antara detak maksimum dan detak jantung istirahat Anda, lalu menambahkan kembali detak istirahat. Metode ini memakai angka yang Anda ukur sendiri, tetapi detak maksimum di dalamnya tetap merupakan perkiraan.',
    },
    {
      question: 'Mengapa halaman ini tidak menampilkan lima zona atau “zona pembakaran lemak”?',
      answer:
        'Halaman ini hanya menampilkan apa yang dinyatakan oleh sumber yang kami buka. American Heart Association menggambarkan dua intensitas, sedang dan berat, dengan persentase dari detak maksimum. Grafik lima zona dan label “zona pembakaran lemak” memang umum, tetapi kami tidak menemukan sumber resmi yang menetapkan satu daftar batas yang disepakati untuk itu, jadi halaman ini tidak menyajikannya sebagai hal yang sudah mapan.',
    },
    {
      question: 'Bisakah saya menilai intensitas tanpa mengukur detak jantung?',
      answer:
        'Bisa. CDC menggambarkan aktivitas intensitas sedang sebagai tingkat di mana Anda masih bisa berbicara tetapi tidak bisa bernyanyi, dan sebagai angka 5 atau 6 pada skala 0 sampai 10. Detak jantung adalah salah satu cara untuk mengukur usaha, bukan satu-satunya, dan kurang berguna jika obat mengubah detak jantung Anda.',
    },
    {
      question: 'Saya mengonsumsi beta blocker atau memiliki gangguan jantung. Bisakah saya memakai rentang ini?',
      answer:
        'Jangan secara mandiri. American Heart Association menyatakan bahwa beberapa obat memengaruhi detak jantung, sehingga detak jantung maksimum dan zona target Anda mungkin lebih rendah, dan menyarankan untuk bertanya kepada tenaga kesehatan Anda berapa detak jantung yang seharusnya jika Anda memiliki gangguan jantung atau mengonsumsi obat.',
    },
  ],
};
