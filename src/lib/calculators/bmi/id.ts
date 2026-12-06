import type { BmiCopy } from '../types';

export const BMI_ID: BmiCopy = {
  metaTitle: 'Kalkulator BMI: indeks massa tubuh dan kategori WHO | Nutree',
  metaDescription:
    'Hitung BMI dari tinggi dan berat badan, lihat kategori dewasa WHO, titik tindakan WHO tambahan untuk populasi Asia, dan rentang berat untuk tinggi Anda.',
  h1: 'Kalkulator BMI',
  intro:
    'Masukkan usia, tinggi badan, dan berat badan Anda untuk mengetahui indeks massa tubuh (BMI) beserta kategori dewasanya menurut Organisasi Kesehatan Dunia (WHO).',
  form: {
    legend: 'Data Anda',
    asian: 'Tampilkan juga titik tindakan WHO untuk populasi Asia',
    asianHint: 'WHO menemukan bahwa banyak orang Asia sudah memiliki risiko diabetes tipe 2 dan penyakit jantung yang lebih tinggi pada BMI di bawah 25.',
    outOfRange: 'Alat ini untuk orang dewasa berusia 18 sampai 100 tahun, dengan tinggi 120–230 cm dan berat 30–300 kg.',
  },
  result: {
    title: 'Hasil Anda',
    bmi: 'BMI',
    category: 'Kategori WHO',
    healthy: 'Berat badan pada BMI 18,5–24,9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'BMI Anda berada di bawah titik tindakan pertama untuk populasi Asia (23,0).',
    asianReached: (point) =>
      `BMI Anda telah mencapai titik ${point} dari titik tindakan WHO untuk populasi Asia (23,0; 27,5; 32,5; 37,5).`,
  },
  categories: {
    underweight: 'Berat badan kurang',
    normal: 'Rentang normal',
    overweight: 'Kelebihan berat badan (pra-obesitas)',
    obese1: 'Obesitas kelas I',
    obese2: 'Obesitas kelas II',
    obese3: 'Obesitas kelas III',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'BMI adalah berat badan dalam kilogram dibagi tinggi badan dalam meter yang dikuadratkan. Contohnya, 65 kg dan 1,70 m menghasilkan 65 ÷ 2,89 = 22,5.',
      'WHO mengelompokkan orang dewasa seperti ini: di bawah 18,50 adalah berat badan kurang; 18,50–24,99 adalah rentang normal; 25,00–29,99 adalah kelebihan berat badan (pra-obesitas); 30,00–34,99 adalah obesitas kelas I; 35,00–39,99 adalah kelas II; 40,00 ke atas adalah kelas III. Nilai-nilai ini sama untuk laki-laki dan perempuan serta di semua usia.',
      'Pada tahun 2004, konsultasi pakar WHO mempertahankan batas-batas ini sebagai klasifikasi internasional dan menetapkan titik tindakan kesehatan masyarakat tambahan untuk populasi Asia pada 23,0; 27,5; 32,5; dan 37,5. Alat ini memberi tahu titik mana yang telah Anda capai; alat ini tidak mengubah kategori di atas.',
      'Rentang berat badan adalah berat pada BMI 18,5 dan 24,9 untuk tinggi badan yang Anda masukkan.',
    ],
  },
  limits: {
    title: 'Batasan BMI',
    text: 'BMI hanya menggunakan tinggi dan berat badan, sehingga tidak bisa membedakan otot dari lemak dan tidak menunjukkan di mana lemak tersimpan. BMI yang sama bisa berarti jumlah lemak tubuh yang berbeda, dan nilai WHO tidak berubah sesuai usia, jadi bagi lansia angka ini hanyalah panduan kasar. BMI ditujukan untuk orang dewasa, bukan untuk anak-anak dan remaja; ibu hamil dan atlet perlu dinilai dengan cara lain. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis. Tanyakan kepada dokter tentang berat badan Anda, terutama jika Anda sedang hamil, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa BMI yang normal?',
      answer:
        'Menurut klasifikasi dewasa WHO, BMI 18,5 sampai 24,99 adalah rentang normal. Untuk populasi Asia, WHO menambahkan titik tindakan pada 23,0, karena banyak orang Asia sudah memiliki risiko diabetes tipe 2 dan penyakit jantung yang lebih tinggi pada BMI di bawah 25.',
    },
    {
      question: 'Bagaimana cara menghitung BMI?',
      answer:
        'BMI adalah berat badan dalam kilogram dibagi kuadrat tinggi badan dalam meter. Seseorang dengan berat 65 kg dan tinggi 1,70 m memiliki BMI sekitar 22,5.',
    },
    {
      question: 'Mengapa BMI mungkin tidak mencerminkan kondisi tubuh saya?',
      answer:
        'BMI tidak bisa membedakan otot dari lemak, sehingga orang yang berotot bisa memiliki BMI tinggi dengan sedikit lemak tubuh. BMI juga tidak menunjukkan di mana lemak tersimpan: lemak perut membawa risiko metabolik yang lebih besar daripada lemak di pinggul dan paha, itulah sebabnya WHO menyatakan BMI sebaiknya dibaca bersama ukuran distribusi lemak seperti lingkar pinggang. BMI tidak berlaku untuk ibu hamil atau atlet.',
    },
    {
      question: 'Apa yang sebaiknya saya lakukan dengan hasil BMI saya?',
      answer:
        'Anggap sebagai satu angka acuan di samping ukuran lingkar pinggang, kesehatan, dan gaya hidup Anda, dan tanyakan kepada dokter jika Anda khawatir. Alat ini tidak menyarankan Anda untuk menaikkan atau menurunkan berat badan.',
    },
  ],
};
