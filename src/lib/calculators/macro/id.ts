import type { MacroCopy } from './types';

export const MACRO_ID: MacroCopy = {
  metaTitle: 'Kalkulator makro: gram protein, karbohidrat, lemak | Nutree',
  metaDescription:
    'Bagi kalori harian Anda menjadi gram protein, karbohidrat, dan lemak sesuai tujuan Anda, lalu bandingkan masing-masing dengan rentang dewasa, beserta sumbernya.',
  h1: 'Kalkulator makro',
  intro:
    'Masukkan kalori harian dan berat badan Anda, lalu pilih tujuan untuk melihat gram dan persentase protein, karbohidrat, dan lemak, yang dibandingkan dengan rentang yang ditetapkan untuk orang dewasa.',
  form: {
    legend: 'Data Anda',
    calories: 'Kalori harian',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Tidak yakin berapa kalori harian Anda? Coba ', between: ' atau ', after: '.' },
    goal: 'Tujuan',
    goalOptions: {
      maintain: { label: 'Pertahankan', hint: 'Protein 0,83 g per kg berat badan, asupan aman yang diberikan laporan FAO/WHO/UNU untuk orang dewasa.' },
      lose: { label: 'Turunkan lemak', hint: 'Protein 2,0 g per kg, batas atas rentang 1,4–2,0 g/kg yang diberikan ISSN untuk orang yang berolahraga.' },
      build: { label: 'Bangun otot', hint: 'Protein 1,7 g per kg, nilai tengah dari rentang 1,4–2,0 g/kg yang sama.' },
    },
    outOfRange: 'Alat ini untuk orang dewasa: 1.000–6.000 kcal per hari dan berat badan 35–250 kg.',
  },
  result: {
    title: 'Hasil Anda',
    protein: 'Protein',
    carbs: 'Karbohidrat',
    fat: 'Lemak',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent}% dari kalori`,
    range: (low, high) => `Rentang dewasa ${low}–${high}%`,
    status: { below: 'di bawah', within: 'di dalam', above: 'di atas' },
    proteinBasis: (perKg) => `Protein ditetapkan ${perKg} g per kg berat badan dan dihitung 4 kcal per gram.`,
    fatBasis: (fatPercent) =>
      `Lemak ditetapkan ${fatPercent}% dari kalori dan dihitung 9 kcal per gram. Karbohidrat mengisi sisanya, dengan 4 kcal per gram.`,
    outsideNote:
      'Dengan tujuan dan tingkat kalori ini, setidaknya satu makro berada di luar rentang dewasa dari National Academies. Alat ini menampilkan angka apa adanya dan tidak mengubahnya agar sesuai.',
    allCaloriesNote:
      'Protein untuk berat badan ini akan menghabiskan seluruh kalori, sehingga lemak dan karbohidrat hanya mendapat sedikit atau tidak sama sekali. Periksa kembali kalori dan berat badan yang Anda masukkan.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Alat ini menghitung energi dengan faktor umum Atwater: 4 kcal per gram protein, 4 kcal per gram karbohidrat, dan 9 kcal per gram lemak (FAO, 2003). Gram untuk setiap makro adalah kalori yang diberikan kepadanya dibagi faktornya.',
      'Protein ditetapkan per kilogram berat badan, dengan angka yang sama seperti kalkulator protein. Untuk “Pertahankan” nilainya 0,83 g/kg, tingkat asupan aman untuk orang dewasa dalam WHO Technical Report Series 935. Untuk “Turunkan lemak” dan “Bangun otot” nilainya berasal dari rentang 1,4–2,0 g/kg yang diberikan International Society of Sports Nutrition (ISSN) untuk orang yang berolahraga: batas atas rentang, 2,0 g/kg, untuk menurunkan lemak, karena ISSN menyatakan orang yang membatasi asupan energi mungkin membutuhkan lebih dari angka yang lebih rendah, dan nilai tengah, 1,7 g/kg, untuk membangun otot. Halaman ini tidak menambahkan angka protein sendiri.',
      'Lemak ditetapkan 25% dari kalori, nilai yang dipilih alat ini di dalam rentang dewasa 20–35%, dan karbohidrat mengisi sisanya. Angka 25% adalah pilihan untuk halaman ini, bukan rekomendasi dari suatu sumber.',
      'Cara membaca hasilnya: untuk orang dewasa berusia 19 tahun ke atas, Dietary Guidelines for Americans 2020–2025 mencantumkan rentang National Academies sebagai 10–35% kalori dari protein, 45–65% dari karbohidrat, dan 20–35% dari lemak. Setiap baris menyatakan apakah angka Anda di bawah, di dalam, atau di atas rentangnya. Dengan tujuan menurunkan lemak dan angka kalori yang rendah, misalnya, protein bisa melewati 35% dan karbohidrat turun di bawah 45%. Alat ini menyatakannya alih-alih menyembunyikannya.',
      'Gram dibulatkan ke gram utuh dan persentase ke persen utuh; ketiga persentase berjumlah 100.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Angka-angka ini adalah perkiraan untuk orang dewasa yang sehat, bukan rencana makan. Protein per kilogram berasal dari rentang yang dipublikasikan untuk orang dewasa umum dan untuk orang yang berolahraga, dan berat badan saja tidak mencerminkan usia, komposisi tubuh, atau latihan. Porsi lemak 25% adalah pilihan untuk halaman ini. Rentang ini untuk orang dewasa; tidak berlaku untuk anak-anak dan remaja, dan ibu hamil atau menyusui memiliki kebutuhan lain. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis. Konsultasikan dengan dokter atau ahli gizi terdaftar sebelum Anda mengubah pola makan, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa kalori dalam satu gram protein, karbohidrat, dan lemak?',
      answer:
        'Faktor umum Atwater yang dipakai alat ini adalah 4 kcal per gram untuk protein dan karbohidrat serta 9 kcal per gram untuk lemak. FAO (2003) mencantumkannya sebagai 17 kJ/g (4,0 kcal/g) dan 37 kJ/g (9,0 kcal/g), dan juga menjelaskan faktor yang lebih rinci untuk makanan tertentu.',
    },
    {
      question: 'Berapa rentang makronutrien untuk orang dewasa?',
      answer:
        'Untuk orang dewasa berusia 19 tahun ke atas, Dietary Guidelines for Americans 2020–2025 mencantumkan rentang National Academies sebagai 10–35% kalori dari protein, 45–65% dari karbohidrat, dan 20–35% dari lemak. Alat ini membandingkan setiap hasil dengan rentang tersebut.',
    },
    {
      question: 'Dari mana angka protein berasal?',
      answer:
        'Dari sumber yang sama dengan kalkulator protein: 0,83 g per kg untuk orang dewasa (WHO Technical Report Series 935) dan 1,4–2,0 g per kg untuk orang yang berolahraga (pernyataan sikap ISSN, 2017). ISSN menambahkan bahwa orang yang membatasi asupan energi mungkin membutuhkan lebih dari batas bawah rentang tersebut; alat ini tidak melebihi 2,0 g/kg.',
    },
    {
      question: 'Mengapa hasil saya menunjukkan makro di luar rentang?',
      answer:
        'Karena protein ditetapkan dari berat badan Anda, bukan dari persentase. Jika kalori Anda rendah untuk berat badan Anda, protein itu menjadi porsi besar dari kalori dan karbohidrat terjepit; jika kalori tinggi, protein bisa menjadi porsi kecil. Alat ini menampilkan hasil apa adanya dan menandainya.',
    },
    {
      question: 'Saya tidak tahu kalori harian saya. Apa yang harus saya masukkan?',
      answer:
        'Perkirakan dengan kalkulator TDEE untuk kalori pemeliharaan atau kalkulator defisit kalori untuk target dengan laju yang dipilih; keduanya ditautkan di bawah kolom kalori. Kedua angka itu adalah perkiraan, jadi anggap gram makro juga sebagai perkiraan.',
    },
  ],
};
