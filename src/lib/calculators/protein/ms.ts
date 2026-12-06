import type { ProteinCopy } from '../types';

export const PROTEIN_MS: ProteinCopy = {
  metaTitle: 'Kalkulator protein: protein harian ikut berat badan | Nutree',
  metaDescription:
    'Kira protein harian daripada berat badan dan kumpulan anda: dewasa, 65 tahun ke atas, atau berlatih untuk membina otot, berdasarkan rujukan g/kg bersumber.',
  h1: 'Kalkulator protein',
  intro:
    'Masukkan berat anda dan pilih kumpulan anda untuk melihat julat protein harian berdasarkan nilai rujukan pemakanan dan pendirian rasmi saintifik, berserta sumber.',
  form: {
    legend: 'Butiran anda',
    profile: 'Kumpulan anda',
    profiles: {
      general: {
        label: 'Dewasa, tidak berlatih secara kerap',
        hint: 'Tahap pengambilan selamat untuk orang dewasa sihat: 0.83 g/kg sehari',
      },
      older: {
        label: 'Berumur 65 tahun ke atas',
        hint: 'Sekurang-kurangnya 1.0–1.2 g/kg sehari; sekurang-kurangnya 1.2 g/kg jika anda bersenam',
      },
      active: {
        label: 'Berlatih untuk membina atau mengekalkan otot',
        hint: '1.4–2.0 g/kg sehari, menurut International Society of Sports Nutrition (ISSN)',
      },
    },
    outOfRange: 'Alat ini untuk orang dewasa dengan berat 35–250 kg.',
  },
  result: {
    title: 'Anggaran anda',
    perDay: 'Protein sehari',
    grams: (low, high) => (low === high ? `kira-kira ${low} g` : `${low}–${high} g`),
    perKg: 'Setiap kilogram berat badan',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Setiap hidangan',
    perMealValue: (grams) => `kira-kira ${grams} g (0.25 g/kg), atau 20–40 g, setiap 3–4 jam`,
    note: 'Ini ialah anggaran jumlah protein sehari daripada makanan. Dapatkan nasihat doktor jika anda mempunyai penyakit buah pinggang.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Protein harian dalam gram ialah berat anda dalam kilogram didarab dengan nilai gram setiap kilogram bagi kumpulan yang anda pilih.',
      'Orang dewasa sihat: 0.83 g/kg sehari ialah tahap pengambilan selamat dalam laporan rundingan pakar FAO/WHO/UNU tahun 2007, mencukupi untuk 97.5% orang dewasa sihat. Elaun pemakanan yang disyorkan di AS ialah 0.8 g/kg, angka yang dinyatakan semula dalam kertas ISSN.',
      'Berumur 65 tahun ke atas: PROT-AGE Study Group mengesyorkan purata sekurang-kurangnya 1.0–1.2 g/kg sehari, dan sekurang-kurangnya 1.2 g/kg bagi mereka yang bersenam dan aktif.',
      'Berlatih untuk membina dan mengekalkan otot: ISSN menyatakan 1.4–2.0 g/kg sehari adalah mencukupi. Bagi setiap hidangan, cadangan umumnya ialah 0.25 g protein berkualiti tinggi setiap kg berat badan, atau 20–40 g, sebaik-baiknya diagihkan sama rata setiap 3–4 jam sepanjang hari.',
    ],
  },
  limits: {
    title: 'Had alat ini',
    text: 'Keputusan ini ialah maklumat umum, bukan nasihat perubatan, dan alat ini tidak menjanjikan sebarang keputusan untuk berat badan atau otot. Ia bukan untuk mereka yang berumur bawah 18 tahun. Jika anda hamil, menyusu, atau mempunyai penyakit buah pinggang, penyakit hati, diabetes atau diet yang ditetapkan, dapatkan nasihat doktor sebelum mengubah pengambilan protein anda: kumpulan PROT-AGE menyatakan bahawa orang yang mempunyai penyakit buah pinggang teruk yang tidak menjalani dialisis mungkin perlu mengehadkan protein.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa banyak protein yang saya perlukan sehari?',
      answer:
        'Bagi orang dewasa sihat, laporan FAO/WHO/UNU memberikan tahap pengambilan selamat sebanyak 0.83 g setiap kg berat badan sehari, kira-kira 50 g bagi seseorang yang beratnya 60 kg. Mereka yang berlatih, warga emas dan mereka yang makan kurang kalori mungkin memerlukan lebih, seperti yang ditunjukkan dalam jawapan di bawah.',
    },
    {
      question: 'Berapa banyak protein yang saya perlukan untuk membina otot?',
      answer:
        'International Society of Sports Nutrition menyatakan 1.4–2.0 g protein setiap kg sehari adalah mencukupi untuk membina dan mengekalkan otot bagi mereka yang berlatih. Bagi seseorang yang beratnya 70 kg, itu ialah kira-kira 98–140 g sehari.',
    },
    {
      question: 'Berapa banyak protein yang diperlukan oleh mereka yang berumur lebih 65 tahun?',
      answer:
        'PROT-AGE Study Group mengesyorkan purata sekurang-kurangnya 1.0–1.2 g/kg sehari untuk mengekalkan dan memulihkan jisim tanpa lemak dan fungsi, dan sekurang-kurangnya 1.2 g/kg bagi mereka yang bersenam dan aktif. Mereka yang mempunyai penyakit buah pinggang teruk perlu mendapatkan nasihat doktor.',
    },
    {
      question: 'Bagaimanakah saya patut mengagihkan protein antara hidangan?',
      answer:
        'Cadangan umum ISSN bagi setiap hidangan ialah 0.25 g protein berkualiti tinggi setiap kg berat badan, atau 20–40 g, sebaik-baiknya diagihkan sama rata setiap 3–4 jam. Alat ini menunjukkannya untuk kumpulan yang berlatih.',
    },
    {
      question: 'Adakah diet tinggi protein selamat?',
      answer:
        'Alat ini hanya menggunakan rujukan bersumber di atas dan tidak menasihati anda untuk makan lebih banyak. Jika anda mempunyai penyakit buah pinggang, penyakit hati atau diabetes, atau anda hamil atau menyusu, dapatkan nasihat doktor sebelum menambah pengambilan protein anda.',
    },
  ],
};
