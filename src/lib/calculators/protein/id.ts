import type { ProteinCopy } from '../types';

export const PROTEIN_ID: ProteinCopy = {
  metaTitle: 'Kalkulator protein: protein harian per berat badan | Nutree',
  metaDescription:
    'Hitung protein harian dari berat badan dan kelompok Anda: dewasa, usia 65+, atau berlatih membangun otot, dengan acuan gram per kg yang bersumber jelas.',
  h1: 'Kalkulator protein',
  intro:
    'Masukkan berat badan dan pilih kelompok Anda untuk melihat rentang protein harian berdasarkan nilai acuan gizi dan pernyataan sikap ilmiah, beserta sumbernya.',
  form: {
    legend: 'Data Anda',
    profile: 'Kelompok Anda',
    profiles: {
      general: {
        label: 'Dewasa, tidak rutin berlatih',
        hint: 'Tingkat asupan aman untuk orang dewasa sehat: 0,83 g/kg per hari',
      },
      older: {
        label: 'Berusia 65 tahun ke atas',
        hint: 'Setidaknya 1,0–1,2 g/kg per hari; setidaknya 1,2 g/kg jika Anda berolahraga',
      },
      active: {
        label: 'Berlatih untuk membangun atau mempertahankan otot',
        hint: '1,4–2,0 g/kg per hari, menurut International Society of Sports Nutrition (ISSN)',
      },
    },
    outOfRange: 'Alat ini untuk orang dewasa dengan berat badan 35–250 kg.',
  },
  result: {
    title: 'Perkiraan Anda',
    perDay: 'Protein per hari',
    grams: (low, high) => (low === high ? `sekitar ${low} g` : `${low}–${high} g`),
    perKg: 'Per kilogram berat badan',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Per kali makan',
    perMealValue: (grams) => `sekitar ${grams} g (0,25 g/kg), atau 20–40 g, setiap 3–4 jam`,
    note: 'Ini adalah perkiraan total protein dari makanan dalam sehari. Tanyakan kepada dokter jika Anda memiliki penyakit ginjal.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Protein harian dalam gram adalah berat badan Anda dalam kilogram dikalikan nilai gram per kilogram untuk kelompok yang Anda pilih.',
      'Orang dewasa sehat: 0,83 g/kg per hari adalah tingkat asupan aman dalam laporan konsultasi pakar FAO/WHO/UNU tahun 2007, cukup untuk 97,5% orang dewasa sehat. Angka kecukupan gizi (RDA) Amerika Serikat adalah 0,8 g/kg, angka yang juga disebutkan ulang dalam makalah ISSN.',
      'Berusia 65 tahun ke atas: PROT-AGE Study Group merekomendasikan rata-rata setidaknya 1,0–1,2 g/kg per hari, dan setidaknya 1,2 g/kg bagi mereka yang berolahraga dan aktif.',
      'Berlatih untuk membangun dan mempertahankan otot: ISSN menyatakan 1,4–2,0 g/kg per hari sudah mencukupi. Untuk setiap kali makan, rekomendasi umumnya adalah 0,25 g protein berkualitas tinggi per kg berat badan, atau 20–40 g, idealnya dibagi rata setiap 3–4 jam sepanjang hari.',
    ],
  },
  limits: {
    title: 'Batasan alat ini',
    text: 'Hasilnya adalah informasi umum, bukan nasihat medis, dan alat ini tidak menjanjikan hasil apa pun untuk berat badan atau otot. Alat ini tidak ditujukan untuk orang berusia di bawah 18 tahun. Jika Anda sedang hamil, menyusui, atau memiliki penyakit ginjal, penyakit hati, diabetes, atau diet yang diresepkan, tanyakan kepada dokter sebelum mengubah asupan protein Anda: kelompok PROT-AGE mencatat bahwa orang dengan penyakit ginjal berat yang tidak menjalani dialisis mungkin perlu membatasi protein.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa banyak protein yang saya butuhkan per hari?',
      answer:
        'Untuk orang dewasa sehat, laporan FAO/WHO/UNU memberikan tingkat asupan aman 0,83 g per kg berat badan per hari, sekitar 50 g untuk orang dengan berat 60 kg. Orang yang berlatih, lansia, dan orang yang makan dengan kalori lebih sedikit mungkin membutuhkan lebih banyak, seperti yang ditunjukkan jawaban di bawah.',
    },
    {
      question: 'Berapa banyak protein yang saya butuhkan untuk membangun otot?',
      answer:
        'International Society of Sports Nutrition menyatakan 1,4–2,0 g protein per kg per hari sudah cukup untuk membangun dan mempertahankan otot pada orang yang berlatih. Untuk orang dengan berat 70 kg, itu sekitar 98–140 g per hari.',
    },
    {
      question: 'Berapa banyak protein yang dibutuhkan orang berusia di atas 65 tahun?',
      answer:
        'PROT-AGE Study Group merekomendasikan rata-rata setidaknya 1,0–1,2 g/kg per hari untuk mempertahankan dan memulihkan massa tanpa lemak serta fungsi tubuh, dan setidaknya 1,2 g/kg bagi mereka yang berolahraga dan aktif. Orang dengan penyakit ginjal berat sebaiknya bertanya kepada dokter.',
    },
    {
      question: 'Bagaimana cara membagi protein di setiap kali makan?',
      answer:
        'Rekomendasi umum ISSN per kali makan adalah 0,25 g protein berkualitas tinggi per kg berat badan, atau 20–40 g, idealnya dibagi rata setiap 3–4 jam. Alat ini menampilkannya untuk kelompok yang berlatih.',
    },
    {
      question: 'Apakah diet tinggi protein aman?',
      answer:
        'Alat ini hanya memakai acuan bersumber di atas dan tidak menyarankan untuk makan lebih banyak. Jika Anda memiliki penyakit ginjal, penyakit hati, atau diabetes, atau Anda sedang hamil atau menyusui, tanyakan kepada dokter sebelum menaikkan asupan protein Anda.',
    },
  ],
};
