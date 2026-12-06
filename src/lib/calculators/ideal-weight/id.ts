import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_ID: IdealWeightCopy = {
  metaTitle: 'Kalkulator rentang berat badan sehat & berat ideal | Nutree',
  metaDescription:
    'Lihat rentang berat badan yang sesuai BMI 18,5–24,9 untuk tinggi Anda, beserta empat rumus berat ideal klasik sebagai perkiraan historis, dengan sumbernya.',
  h1: 'Kalkulator rentang berat badan sehat',
  intro:
    'Masukkan jenis kelamin dan tinggi badan Anda untuk melihat rentang berat badan yang sesuai dengan BMI 18,5–24,9 pada tinggi Anda. Di bawahnya, empat rumus “berat ideal” klasik ditampilkan sebagai perkiraan historis. Tidak ada satu berat badan ideal.',
  form: {
    legend: 'Data Anda',
    outOfRange: 'Alat ini untuk orang dewasa dengan tinggi 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Hasil Anda',
    rangeTitle: 'Rentang berat badan pada BMI 18,5–24,9 (WHO)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'Ini adalah rentang BMI dewasa WHO 18,5–24,9 yang diterapkan pada tinggi badan Anda. Inilah acuan kesehatan di halaman ini.',
    classicTitle: 'Rumus klasik (perkiraan historis)',
    classicNote:
      'Rumus-rumus ini disusun dari tabel tinggi-berat badan dan untuk penentuan dosis obat, bukan sebagai target kesehatan. Rumus ini mengubah tinggi badan menjadi satu angka dan mengabaikan usia, postur tubuh, dan etnis. Rumus ini ditampilkan hanya sebagai referensi.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Rumus klasik ditulis untuk tinggi mulai 5 kaki (152,4 cm) ke atas, jadi tidak ditampilkan pada tinggi ini. Rentang BMI di atas tetap berlaku.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Rentang ini adalah berat badan pada BMI 18,5 dan BMI 24,9 untuk tinggi Anda, yaitu BMI × kuadrat tinggi badan dalam meter. BMI 18,5–24,9 berada di dalam “rentang normal” klasifikasi dewasa WHO (18,50–24,99), dan nilainya sama untuk laki-laki dan perempuan. Contohnya, pada tinggi 1,70 m rentangnya adalah 18,5 × 2,89 = 53,5 kg sampai 24,9 × 2,89 = 72,0 kg.',
      'Keempat rumus klasik memperkirakan berat badan hanya dari tinggi badan, sebagai nilai dasar ditambah kemiringan untuk setiap inci di atas 5 kaki. Devine (1974): laki-laki 50 kg + 2,3 kg per inci, perempuan 45,5 kg + 2,3 kg per inci. Robinson (1983): laki-laki 52 kg + 1,9 kg, perempuan 49 kg + 1,7 kg. Miller (1983): laki-laki 56,2 kg + 1,41 kg, perempuan 53,1 kg + 1,36 kg. Hamwi (1964): laki-laki 106 lb + 6 lb, perempuan 100 lb + 5 lb, dikonversi ke kilogram di sini.',
      'Pai dan Paloucek (2000) menelusuri persamaan-persamaan ini hingga ke tabel tinggi-berat badan dan penentuan dosis obat. Persamaan Devine sesuai dengan patokan lama dari tabel semacam itu, dan persamaan berikutnya yang disusun dari tabel asuransi menghasilkan angka yang mirip dengan miliknya. Rumus-rumus ini saling sesuai karena tabel asalnya secara umum sesuai, bukan karena rumus ini mendefinisikan berat badan yang sehat.',
      'Karena setiap rumus memberikan satu angka untuk satu tinggi badan, tidak satu pun dapat memberi tahu berat badan yang sehat untuk Anda. Rentang BMI adalah acuan kesehatan yang dipakai di halaman ini, dan rentang ini juga memiliki batasannya sendiri, yang dijelaskan di bawah.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Tidak ada satu berat badan ideal. BMI hanya memakai tinggi dan berat badan, sehingga tidak bisa membedakan otot dari lemak dan tidak menunjukkan di mana lemak tersimpan, dan nilai WHO tidak berubah menurut usia atau jenis kelamin. WHO mencatat bahwa BMI yang sama mungkin tidak berarti tingkat kegemukan yang sama pada populasi yang berbeda. Rumus klasik disusun untuk penentuan dosis obat, dan tenaga klinis yang masih menggunakannya lebih memilih rentang berat badan daripada satu angka. Alat ini untuk orang dewasa. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis, dan tidak menyatakan bahwa Anda harus menaikkan atau menurunkan berat badan. Tanyakan kepada dokter tentang berat badan Anda, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa berat badan ideal saya?',
      answer:
        'Tidak ada satu berat badan ideal. Halaman ini menampilkan rentang berat badan yang sesuai dengan BMI 18,5–24,9 pada tinggi Anda, yaitu rentang acuan WHO untuk orang dewasa, serta empat rumus klasik sebagai perkiraan historis.',
    },
    {
      question: 'Mengapa keempat rumus memberikan angka yang berbeda?',
      answer:
        'Rumus-rumus ini berasal dari tabel dan patokan yang berbeda. Devine dan Hamwi adalah aturan sederhana, sedangkan Robinson dan Miller disusun dari tabel tinggi-berat badan Metropolitan Life tahun 1959 dan 1983. Pada tinggi 170 cm, keempat angka berbeda kurang dari 2 kg, yang kecil dibandingkan lebar rentang BMI.',
    },
    {
      question: 'Apakah rumus-rumus ini merupakan target kesehatan?',
      answer:
        'Bukan. Rumus ini disusun dari tabel tinggi-berat badan dan untuk penentuan dosis obat, di mana rumus ini dipakai sebagai pengganti berat badan tanpa lemak. Rumus ini tidak dirancang untuk menyatakan berat badan mana yang paling sehat, dan rentang BMI adalah acuan kesehatan di sini.',
    },
    {
      question: 'Mengapa rentang BMI begitu lebar?',
      answer:
        'Orang dengan tinggi yang sama memiliki postur tubuh yang berbeda, sehingga satu berat badan tidak bisa cocok untuk semua orang. Pada tinggi 1,70 m, rentangnya dari 53,5 kg sampai 72,0 kg, selisih sekitar 18 kg. Berat badan berapa pun dalam rentang ini menghasilkan BMI dalam 18,5–24,9.',
    },
    {
      question: 'Mengapa rumus klasik tidak muncul untuk tinggi badan saya?',
      answer:
        'Rumus ini ditulis untuk tinggi mulai 5 kaki (152,4 cm) ke atas, karena menambahkan jumlah tetap untuk setiap inci di atasnya. Di bawah 152,4 cm, alat ini hanya menampilkan rentang BMI.',
    },
  ],
};
