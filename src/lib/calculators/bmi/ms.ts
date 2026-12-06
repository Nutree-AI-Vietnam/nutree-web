import type { BmiCopy } from '../types';

export const BMI_MS: BmiCopy = {
  metaTitle: 'Kalkulator BMI: indeks jisim badan dan kategori WHO | Nutree',
  metaDescription:
    'Kira BMI daripada tinggi dan berat, lihat kategori dewasa WHO, titik tindakan tambahan WHO untuk populasi Asia dan julat berat bagi ketinggian anda.',
  h1: 'Kalkulator BMI',
  intro:
    'Masukkan umur, tinggi dan berat anda untuk mendapatkan indeks jisim badan (BMI) anda dan kategori dewasanya menurut Pertubuhan Kesihatan Sedunia (WHO).',
  form: {
    legend: 'Butiran anda',
    asian: 'Tunjukkan juga titik tindakan WHO untuk populasi Asia',
    asianHint: 'WHO mendapati ramai orang Asia sudah mempunyai risiko diabetes jenis 2 dan penyakit jantung yang lebih tinggi pada BMI di bawah 25.',
    outOfRange: 'Alat ini untuk orang dewasa berumur 18 hingga 100 tahun, tinggi 120–230 cm dan berat 30–300 kg.',
  },
  result: {
    title: 'Keputusan anda',
    bmi: 'BMI',
    category: 'Kategori WHO',
    healthy: 'Berat pada BMI 18.5–24.9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'BMI anda di bawah titik tindakan pertama untuk populasi Asia (23.0).',
    asianReached: (point) =>
      `BMI anda telah mencapai titik ${point} daripada titik tindakan WHO untuk populasi Asia (23.0, 27.5, 32.5, 37.5).`,
  },
  categories: {
    underweight: 'Kurang berat badan',
    normal: 'Julat normal',
    overweight: 'Berlebihan berat badan (pra-obes)',
    obese1: 'Obes kelas I',
    obese2: 'Obes kelas II',
    obese3: 'Obes kelas III',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'BMI ialah berat dalam kilogram dibahagi dengan kuasa dua tinggi dalam meter. Contohnya, 65 kg dan 1.70 m memberikan 65 ÷ 2.89 = 22.5.',
      'WHO mengelaskan orang dewasa seperti berikut: di bawah 18.50 ialah kurang berat badan; 18.50–24.99 ialah julat normal; 25.00–29.99 ialah berlebihan berat badan (pra-obes); 30.00–34.99 ialah obes kelas I; 35.00–39.99 ialah kelas II; 40.00 dan ke atas ialah kelas III. Nilai ini sama bagi lelaki dan perempuan serta bagi semua peringkat umur.',
      'Pada tahun 2004, satu rundingan pakar WHO mengekalkan nilai potong ini sebagai klasifikasi antarabangsa dan mengenal pasti titik tindakan kesihatan awam tambahan untuk populasi Asia pada 23.0, 27.5, 32.5 dan 37.5. Alat ini memberitahu titik yang telah anda capai; ia tidak mengubah kategori di atas.',
      'Julat berat ialah berat pada BMI 18.5 dan 24.9 bagi ketinggian yang anda masukkan.',
    ],
  },
  limits: {
    title: 'Had BMI',
    text: 'BMI hanya menggunakan tinggi dan berat, jadi ia tidak dapat membezakan otot daripada lemak dan tidak menunjukkan di mana lemak berada. BMI yang sama boleh bermaksud jumlah lemak badan yang berbeza, dan nilai WHO tidak berubah mengikut umur, jadi bagi warga emas angka ini hanyalah panduan kasar. BMI adalah untuk orang dewasa, bukan untuk kanak-kanak dan remaja; wanita hamil dan atlet perlu dinilai secara berbeza. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis. Dapatkan nasihat doktor tentang berat badan anda, terutamanya jika anda hamil, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapakah BMI yang normal?',
      answer:
        'Menurut klasifikasi dewasa WHO, BMI dari 18.5 hingga 24.99 ialah julat normal. Untuk populasi Asia, WHO menambah titik tindakan pada 23.0, kerana ramai orang Asia sudah mempunyai risiko diabetes jenis 2 dan penyakit jantung yang lebih tinggi pada BMI di bawah 25.',
    },
    {
      question: 'Bagaimanakah BMI dikira?',
      answer:
        'BMI ialah berat dalam kilogram dibahagi dengan kuasa dua tinggi dalam meter. Seseorang yang beratnya 65 kg dan tingginya 1.70 m mempunyai BMI kira-kira 22.5.',
    },
    {
      question: 'Mengapa BMI mungkin tidak mencerminkan tubuh saya?',
      answer:
        'BMI tidak dapat membezakan otot daripada lemak, jadi orang yang berotot boleh mempunyai BMI tinggi dengan lemak badan yang sedikit. Ia juga tidak menunjukkan di mana lemak disimpan: lemak perut membawa risiko metabolik yang lebih tinggi berbanding lemak di pinggul dan paha, sebab itulah WHO menyatakan BMI perlu dibaca bersama ukuran taburan lemak seperti ukur lilit pinggang. BMI tidak terpakai kepada wanita hamil atau atlet.',
    },
    {
      question: 'Apa yang perlu saya lakukan dengan keputusan BMI saya?',
      answer:
        'Anggap ia sebagai satu angka rujukan bersama ukuran pinggang, kesihatan dan gaya hidup anda, dan dapatkan nasihat doktor jika anda bimbang. Alat ini tidak menasihati anda untuk menambah atau menurunkan berat badan.',
    },
  ],
};
