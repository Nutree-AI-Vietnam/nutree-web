import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_MS: IdealWeightCopy = {
  metaTitle: 'Kalkulator julat berat badan sihat dan berat ideal | Nutree',
  metaDescription:
    'Lihat julat berat yang sepadan dengan BMI 18.5–24.9 pada ketinggian anda, bersama empat formula berat ideal klasik sebagai anggaran sejarah, dengan sumber.',
  h1: 'Kalkulator julat berat badan sihat',
  intro:
    'Masukkan jantina dan tinggi anda untuk melihat julat berat yang sepadan dengan BMI 18.5–24.9 pada ketinggian anda. Di bawahnya, empat formula “berat ideal” klasik ditunjukkan sebagai anggaran sejarah. Tiada satu berat ideal yang tunggal.',
  form: {
    legend: 'Butiran anda',
    outOfRange: 'Alat ini untuk orang dewasa dengan tinggi 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Keputusan anda',
    rangeTitle: 'Julat berat pada BMI 18.5–24.9 (WHO)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'Ini ialah julat BMI dewasa WHO 18.5–24.9 yang digunakan pada ketinggian anda. Ia ialah rujukan kesihatan di halaman ini.',
    classicTitle: 'Formula klasik (anggaran sejarah)',
    classicNote:
      'Formula ini dibina daripada jadual tinggi-berat dan untuk penentuan dos ubat, bukan sebagai sasaran kesihatan. Ia menukar ketinggian kepada satu angka dan mengabaikan umur, bentuk badan dan etnik. Ia ditunjukkan sebagai rujukan sahaja.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Formula klasik ditulis untuk ketinggian 5 kaki (152.4 cm) ke atas, jadi ia tidak ditunjukkan pada ketinggian ini. Julat BMI di atas masih terpakai.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Julat ini ialah berat pada BMI 18.5 dan BMI 24.9 bagi ketinggian anda, iaitu BMI × kuasa dua tinggi dalam meter. BMI 18.5–24.9 berada dalam “julat normal” klasifikasi dewasa WHO (18.50–24.99), dan nilainya sama bagi lelaki dan perempuan. Contohnya, pada 1.70 m julatnya ialah 18.5 × 2.89 = 53.5 kg hingga 24.9 × 2.89 = 72.0 kg.',
      'Empat formula klasik menganggarkan berat daripada ketinggian sahaja, sebagai pintasan tambah cerun bagi setiap inci melebihi 5 kaki. Devine (1974): lelaki 50 kg + 2.3 kg setiap inci, wanita 45.5 kg + 2.3 kg setiap inci. Robinson (1983): lelaki 52 kg + 1.9 kg, wanita 49 kg + 1.7 kg. Miller (1983): lelaki 56.2 kg + 1.41 kg, wanita 53.1 kg + 1.36 kg. Hamwi (1964): lelaki 106 lb + 6 lb, wanita 100 lb + 5 lb, ditukar kepada kilogram di sini.',
      'Pai dan Paloucek (2000) menjejak asal persamaan ini kepada jadual tinggi-berat dan penentuan dos ubat. Persamaan Devine sepadan dengan panduan umum lama daripada jadual sedemikian, dan persamaan kemudian yang dipadankan dengan jadual insurans menghasilkan nilai yang serupa dengannya. Ia bersetuju antara satu sama lain kerana jadual asalnya secara umum bersetuju, bukan kerana ia mentakrifkan berat badan yang sihat.',
      'Oleh sebab setiap formula memberikan satu angka bagi satu ketinggian, tiada satu pun yang dapat memberitahu berat badan yang sihat untuk anda. Julat BMI ialah rujukan kesihatan yang digunakan di halaman ini, dan ia mempunyai hadnya sendiri, seperti yang diterangkan di bawah.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Tiada satu berat ideal yang tunggal. BMI hanya menggunakan tinggi dan berat, jadi ia tidak dapat membezakan otot daripada lemak dan tidak menunjukkan di mana lemak disimpan, dan nilai WHO tidak berubah mengikut umur atau jantina. WHO menyatakan bahawa BMI yang sama mungkin tidak bermaksud tahap kegemukan yang sama dalam populasi yang berbeza. Formula klasik dibina untuk penentuan dos ubat, dan doktor yang masih menggunakannya lebih suka julat berat berbanding satu angka. Alat ini untuk orang dewasa. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis, dan ia tidak menyatakan bahawa anda perlu menambah atau menurunkan berat badan. Dapatkan nasihat doktor tentang berat badan anda, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapakah berat ideal saya?',
      answer:
        'Tiada satu berat ideal yang tunggal. Halaman ini menunjukkan julat berat yang sepadan dengan BMI 18.5–24.9 pada ketinggian anda, iaitu julat rujukan WHO untuk orang dewasa, dan empat formula klasik sebagai anggaran sejarah.',
    },
    {
      question: 'Mengapa empat formula memberikan angka yang berbeza?',
      answer:
        'Ia berasal daripada jadual dan panduan umum yang berbeza. Devine dan Hamwi ialah peraturan mudah, manakala Robinson dan Miller dipadankan dengan jadual tinggi-berat Metropolitan Life tahun 1959 dan 1983. Pada 170 cm, empat angka itu berbeza kurang daripada 2 kg, iaitu kecil berbanding kelebaran julat BMI.',
    },
    {
      question: 'Adakah formula ini sasaran kesihatan?',
      answer:
        'Tidak. Ia dibina daripada jadual tinggi-berat dan untuk penentuan dos ubat, di mana ia digunakan sebagai pengganti berat badan tanpa lemak. Ia tidak direka untuk menyatakan berat yang paling sihat, dan julat BMI ialah rujukan kesihatan di sini.',
    },
    {
      question: 'Mengapa julat BMI begitu luas?',
      answer:
        'Orang yang sama tinggi berbeza dari segi bentuk badan, jadi satu berat tidak sesuai untuk semua orang. Pada 1.70 m, julatnya dari 53.5 kg hingga 72.0 kg, iaitu perbezaan kira-kira 18 kg. Berat di mana-mana dalam julat ini memberikan BMI dalam lingkungan 18.5–24.9.',
    },
    {
      question: 'Mengapa formula klasik tiada pada ketinggian saya?',
      answer:
        'Ia ditulis untuk ketinggian 5 kaki (152.4 cm) ke atas, kerana ia menambah jumlah tetap bagi setiap inci melebihi ketinggian itu. Di bawah 152.4 cm, alat ini hanya menunjukkan julat BMI.',
    },
  ],
};
