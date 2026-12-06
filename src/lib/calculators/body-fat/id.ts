import type { BodyFatCopy } from './types';

export const BODY_FAT_ID: BodyFatCopy = {
  metaTitle: 'Kalkulator lemak tubuh: perkiraan metode US Navy | Nutree',
  metaDescription:
    'Perkirakan lemak tubuh dari tinggi, leher, dan pinggang (serta pinggul untuk perempuan) dengan metode US Navy, lengkap dengan cara mengukur dan galatnya.',
  h1: 'Kalkulator lemak tubuh',
  intro:
    'Masukkan tinggi badan, lingkar leher, dan lingkar pinggang (serta lingkar pinggul untuk perempuan) untuk mendapatkan perkiraan lemak tubuh dengan metode lingkar tubuh US Navy. Ini adalah perkiraan dengan galat beberapa poin persentase, bukan hasil pengukuran.',
  form: {
    legend: 'Ukuran Anda',
    neck: 'Leher',
    waist: 'Pinggang',
    hip: 'Pinggul',
    optional: 'opsional',
    measureTitle: 'Cara mengukur',
    measure: {
      height: 'Tinggi badan: berdiri tegak tanpa alas kaki.',
      neck: 'Leher: ukur tepat di bawah laring (jakun), dengan pita ukur menempel rata di kulit.',
      waist: 'Pinggang: ukur di bagian tubuh yang paling ramping, dengan pita ukur mendatar dan menempel rata di kulit.',
      waistMale: 'Pinggang: ukur sejajar pusar, dengan pita ukur horizontal dan menempel rata di kulit.',
      hip: 'Pinggul: ukur melingkari bagian bokong yang paling lebar, dengan pita ukur mendatar.',
    },
    outOfRange:
      'Periksa kembali ukuran Anda. Alat ini menerima tinggi 120–230 cm (47–91 in), lingkar leher 20–70 cm (8–28 in), lingkar pinggang 40–250 cm (16–98 in), dan lingkar pinggul 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'Lingkar pinggang (ditambah lingkar pinggul, untuk perempuan) harus lebih besar dari lingkar leher. Periksa kembali ukuran ini.',
      implausible: 'Ukuran ini menghasilkan nilai yang tidak bisa dinyatakan oleh metode ini. Periksa kembali ukurannya.',
    },
  },
  result: {
    title: 'Hasil Anda',
    bodyFat: 'Perkiraan lemak tubuh',
    percent: '%',
    fatMass: 'Perkiraan massa lemak',
    leanMass: 'Perkiraan massa tanpa lemak',
    estimateNote:
      'Ini adalah perkiraan. Galat baku metode ini dilaporkan sebesar 3 sampai 4 poin persentase lemak tubuh, sehingga nilai hasil pengukuran bisa beberapa poin lebih tinggi atau lebih rendah. Pemindaian DEXA atau pengukuran serupa memberikan nilai hasil pengukuran.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Metode US Navy memperkirakan kepadatan tubuh dari lingkar tubuh dan tinggi badan, lalu mengubah kepadatan menjadi lemak tubuh dengan persamaan Siri: lemak tubuh % = 495 ÷ kepadatan − 450. Persamaan ini disusun oleh Hodgdon dan Beckett (Naval Health Research Center, 1984), yang mengembangkannya pada sampel pelaut.',
      'Dengan panjang dalam sentimeter dan logaritma basis 10, kepadatan untuk laki-laki adalah 1,0324 − 0,19077 × log10(pinggang − leher) + 0,15456 × log10(tinggi). Untuk perempuan: 1,29579 − 0,35004 × log10(pinggang + pinggul − leher) + 0,22100 × log10(tinggi).',
      'Contohnya, laki-laki dengan tinggi 178 cm, lingkar leher 38 cm, dan lingkar pinggang 86 cm memiliki pinggang − leher = 48 cm. Kepadatannya adalah 1,0324 − 0,19077 × 1,6812 + 0,15456 × 2,2504 = 1,0595, sehingga lemak tubuhnya 495 ÷ 1,0595 − 450 = 17,2%.',
      'Jika Anda juga memasukkan berat badan, alat ini mengalikannya dengan persentase perkiraan untuk mendapatkan massa lemak, lalu menguranginya untuk mendapatkan massa tanpa lemak, yaitu semua yang bukan lemak: otot, tulang, air, dan organ.',
      'Alat ini memberikan angka beserta galat metodenya, dan tidak memberi label kategori pada angka tersebut.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Setiap angka adalah perkiraan. Galat baku estimasi metode ini dilaporkan sebesar 3 sampai 4 poin persentase lemak tubuh. Dalam sebuah studi pada anggota US Marines, metode ini cenderung terbaca tinggi pada orang yang ramping dan rendah pada orang dengan lemak tubuh lebih tinggi, dan dalam studi tahun 2023 pada peserta pelatihan militer, hasilnya rata-rata sekitar 6 poin di bawah DXA, sehingga galatnya tidak hanya acak. Para penulis studi Marines menyimpulkan bahwa metode ini tidak cocok jika diperlukan pengukuran komposisi tubuh secara kuantitatif. Letak dan cara memasang pita ukur juga mengubah hasilnya. Alat ini untuk orang dewasa. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis, dan tidak memberi tahu seperti apa tubuh Anda seharusnya. Tanyakan kepada dokter atau tenaga kesehatan lain tentang komposisi tubuh, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Seberapa akurat metode lemak tubuh US Navy?',
      answer:
        'Galat baku estimasinya dilaporkan sebesar 3 sampai 4 poin persentase lemak tubuh, dan pengamat terlatih dapat mengulang pengukuran dengan selisih sekitar 1 poin. Dibandingkan DXA, hasilnya pernah lebih tinggi maupun lebih rendah dari nilai terukur tergantung kelompoknya, jadi anggap hasilnya sebagai perkiraan kasar.',
    },
    {
      question: 'Apakah alat ini memberi tahu apakah angka saya baik atau buruk?',
      answer:
        'Tidak. Alat ini memberikan angka, bukan penilaian. Satu perkiraan dengan galat beberapa poin tidak bisa banyak bercerita tentang satu orang, dan label kategori akan memberi kesan presisi yang lebih tinggi daripada yang dimiliki metode ini. Jika Anda khawatir tentang komposisi tubuh atau kesehatan Anda, tanyakan kepada dokter.',
    },
    {
      question: 'Bagaimana cara mengukur lingkar leher, pinggang, dan pinggul?',
      answer:
        'Gunakan pita ukur fleksibel yang menempel rata di kulit. Ukur leher tepat di bawah laring. Ukur pinggang sejajar pusar untuk laki-laki dan di bagian tubuh paling ramping untuk perempuan. Untuk perempuan, ukur pinggul melingkari bagian bokong yang paling lebar. Berdirilah tegak dan ukur tinggi badan Anda tanpa alas kaki.',
    },
    {
      question: 'Mengapa lingkar pinggang laki-laki harus lebih besar dari lingkar leher?',
      answer:
        'Persamaan ini menghitung logaritma dari pinggang dikurangi leher, yang hanya ada jika selisihnya di atas nol. Jika alat ini tidak menampilkan hasil, pastikan Anda sudah mengukur kedua bagian dan memasukkannya dalam satuan yang sama.',
    },
    {
      question: 'Apa bedanya dengan BMI?',
      answer:
        'BMI hanya memakai berat dan tinggi badan. Metode ini memakai tinggi badan dan lingkar tubuh, sedangkan berat badan bersifat opsional: hanya dipakai untuk membagi berat badan Anda menjadi massa lemak dan massa tanpa lemak. Keduanya adalah perkiraan dan tidak satu pun merupakan diagnosis.',
    },
  ],
};
