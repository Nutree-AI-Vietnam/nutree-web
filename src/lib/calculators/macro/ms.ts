import type { MacroCopy } from './types';

export const MACRO_MS: MacroCopy = {
  metaTitle: 'Kalkulator makro: protein, karbohidrat dan lemak | Nutree',
  metaDescription:
    'Bahagikan kalori harian anda kepada gram protein, karbohidrat dan lemak mengikut matlamat anda, dan semak setiap satu dengan julat dewasa, berserta sumber.',
  h1: 'Kalkulator makro',
  intro:
    'Masukkan kalori harian dan berat badan anda serta pilih matlamat untuk melihat gram dan peratusan protein, karbohidrat dan lemak, disemak dengan julat yang ditetapkan untuk orang dewasa.',
  form: {
    legend: 'Butiran anda',
    calories: 'Kalori harian',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Tidak pasti kalori harian anda? Cuba ', between: ' atau ', after: '.' },
    goal: 'Matlamat',
    goalOptions: {
      maintain: { label: 'Kekalkan', hint: 'Protein pada 0.83 g setiap kg berat badan, pengambilan selamat yang diberikan laporan FAO/WHO/UNU untuk orang dewasa.' },
      lose: { label: 'Kurangkan lemak', hint: 'Protein pada 2.0 g setiap kg, hujung atas julat 1.4–2.0 g/kg yang diberikan ISSN untuk mereka yang bersenam.' },
      build: { label: 'Bina otot', hint: 'Protein pada 1.7 g setiap kg, nilai tengah julat 1.4–2.0 g/kg yang sama.' },
    },
    outOfRange: 'Alat ini untuk orang dewasa: 1,000–6,000 kcal sehari dan berat badan 35–250 kg.',
  },
  result: {
    title: 'Keputusan anda',
    protein: 'Protein',
    carbs: 'Karbohidrat',
    fat: 'Lemak',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent}% daripada kalori`,
    range: (low, high) => `Julat dewasa ${low}–${high}%`,
    status: { below: 'di bawah', within: 'dalam', above: 'di atas' },
    proteinBasis: (perKg) => `Protein ditetapkan pada ${perKg} g setiap kg berat badan dan dikira pada 4 kcal setiap gram.`,
    fatBasis: (fatPercent) =>
      `Lemak ditetapkan pada ${fatPercent}% daripada kalori dan dikira pada 9 kcal setiap gram. Karbohidrat mengambil bakinya, pada 4 kcal setiap gram.`,
    outsideNote:
      'Dengan matlamat dan tahap kalori ini, sekurang-kurangnya satu makro berada di luar julat dewasa daripada National Academies. Alat ini menunjukkan angka seadanya dan tidak mengubahnya supaya sesuai.',
    allCaloriesNote:
      'Protein bagi berat badan ini akan menggunakan semua kalori, jadi lemak dan karbohidrat mendapat sedikit atau tiada langsung. Semak kalori dan berat yang anda masukkan.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Alat ini mengira tenaga dengan faktor umum Atwater: 4 kcal setiap gram protein, 4 kcal setiap gram karbohidrat dan 9 kcal setiap gram lemak (FAO, 2003). Gram bagi setiap makro ialah kalori yang diperuntukkan kepadanya dibahagi dengan faktornya.',
      'Protein ditetapkan bagi setiap kilogram berat badan, dengan angka yang sama seperti kalkulator protein. Untuk “Kekalkan” ia ialah 0.83 g/kg, tahap pengambilan selamat untuk orang dewasa dalam WHO Technical Report Series 935. Untuk “Kurangkan lemak” dan “Bina otot” ia diambil daripada julat 1.4–2.0 g/kg yang diberikan International Society of Sports Nutrition (ISSN) untuk mereka yang bersenam: hujung atas julat, 2.0 g/kg, untuk mengurangkan lemak, kerana ISSN menyatakan orang yang menyekat pengambilan tenaga mungkin memerlukan lebih daripada angka yang lebih rendah, dan nilai tengah, 1.7 g/kg, untuk membina otot. Halaman ini tidak menambah angka protein sendiri.',
      'Lemak ditetapkan pada 25% daripada kalori, nilai yang dipilih oleh alat ini dalam julat dewasa 20–35%, dan karbohidrat mengambil bakinya. Nilai 25% ialah pilihan yang dibuat untuk halaman ini, bukan cadangan daripada sesuatu sumber.',
      'Untuk membaca keputusan: bagi orang dewasa berumur 19 tahun ke atas, Dietary Guidelines for Americans 2020–2025 menyenaraikan julat National Academies sebagai 10–35% kalori daripada protein, 45–65% daripada karbohidrat dan 20–35% daripada lemak. Setiap baris menyatakan sama ada angka anda di bawah, dalam atau di atas julatnya. Dengan matlamat mengurangkan lemak dan angka kalori yang rendah, contohnya, protein boleh melebihi 35% dan karbohidrat jatuh di bawah 45%. Alat ini menyatakannya dan bukan menyembunyikannya.',
      'Gram dibundarkan kepada gram bulat dan peratusan kepada peratus bulat; ketiga-tiga peratusan berjumlah 100.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Angka ini ialah anggaran untuk orang dewasa yang sihat, bukan pelan hidangan. Protein setiap kilogram diambil daripada julat yang diterbitkan untuk orang dewasa umum dan untuk mereka yang bersenam, dan berat badan sahaja tidak mengambil kira umur, komposisi badan atau latihan. Bahagian lemak 25% ialah pilihan yang dibuat untuk halaman ini. Julat ini untuk orang dewasa; ia tidak terpakai kepada kanak-kanak dan remaja, dan wanita hamil atau menyusu mempunyai keperluan lain. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis. Dapatkan nasihat doktor atau pakar dietetik berdaftar sebelum anda mengubah cara pemakanan anda, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa banyak kalori dalam satu gram protein, karbohidrat dan lemak?',
      answer:
        'Faktor umum Atwater yang digunakan alat ini ialah 4 kcal setiap gram bagi protein dan karbohidrat dan 9 kcal setiap gram bagi lemak. FAO (2003) menyenaraikannya sebagai 17 kJ/g (4.0 kcal/g) dan 37 kJ/g (9.0 kcal/g), dan turut menerangkan faktor yang lebih terperinci untuk makanan tertentu.',
    },
    {
      question: 'Apakah julat makronutrien untuk orang dewasa?',
      answer:
        'Bagi orang dewasa berumur 19 tahun ke atas, Dietary Guidelines for Americans 2020–2025 menyenaraikan julat National Academies sebagai 10–35% kalori daripada protein, 45–65% daripada karbohidrat dan 20–35% daripada lemak. Alat ini membandingkan setiap keputusan dengannya.',
    },
    {
      question: 'Dari mana datangnya angka protein?',
      answer:
        'Daripada sumber yang sama seperti kalkulator protein: 0.83 g setiap kg untuk orang dewasa (WHO Technical Report Series 935) dan 1.4–2.0 g setiap kg untuk mereka yang bersenam (pendirian rasmi ISSN, 2017). ISSN menambah bahawa orang yang menyekat pengambilan tenaga mungkin memerlukan lebih daripada hujung bawah julat itu; alat ini tidak melebihi 2.0 g/kg.',
    },
    {
      question: 'Mengapa keputusan saya menunjukkan makro di luar julat?',
      answer:
        'Kerana protein ditetapkan daripada berat badan anda, bukan daripada peratusan. Apabila kalori anda rendah bagi berat anda, protein itu menjadi bahagian yang besar dan karbohidrat terhimpit; apabila kalori tinggi, protein boleh menjadi bahagian yang kecil. Alat ini menunjukkan keputusan seadanya dan menandakannya.',
    },
    {
      question: 'Saya tidak tahu kalori harian saya. Apa yang patut saya masukkan?',
      answer:
        'Anggarkannya dengan kalkulator TDEE untuk penyelenggaraan atau kalkulator defisit kalori untuk sasaran pada kadar yang dipilih; kedua-duanya dipautkan di bawah ruang kalori. Kedua-dua angka ialah anggaran, jadi anggap gram makro juga sebagai anggaran.',
    },
  ],
};
