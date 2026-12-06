import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_ID: WaistToHeightCopy = {
  metaTitle: 'Kalkulator rasio pinggang-tinggi: kategori NICE | Nutree',
  metaDescription:
    'Bagi lingkar pinggang dengan tinggi badan untuk melihat rasio dan kategori NICE-nya, cara mengukur pinggang, dan pesan agar pinggang di bawah setengah tinggi.',
  h1: 'Kalkulator rasio lingkar pinggang terhadap tinggi badan',
  intro:
    'Masukkan lingkar pinggang dan tinggi badan Anda dalam satuan yang sama untuk mendapatkan rasio lingkar pinggang terhadap tinggi badan dan kategori NICE-nya. Pesan sederhana NICE adalah menjaga lingkar pinggang kurang dari setengah tinggi badan.',
  form: {
    legend: 'Ukuran Anda',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Lingkar pinggang',
    height: 'Tinggi badan',
    measureTitle: 'Cara mengukur lingkar pinggang (NICE)',
    measureSteps: [
      'Temukan bagian bawah tulang rusuk dan bagian atas tulang pinggul Anda.',
      'Lingkarkan pita ukur di pinggang, di tengah-tengah kedua titik tersebut, yaitu tepat di atas pusar.',
      'Embuskan napas secara alami sebelum mengukur.',
      'Ukur lingkar pinggang dan tinggi badan dalam satuan yang sama, keduanya dalam sentimeter atau keduanya dalam inci.',
    ],
    outOfRange: 'Alat ini untuk orang dewasa dengan lingkar pinggang 40–250 cm (16–98 in) dan tinggi badan 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Hasil Anda',
    ratio: 'Rasio lingkar pinggang terhadap tinggi badan',
    band: 'Kategori NICE',
    bands: {
      below: { label: 'Di bawah 0,4', text: 'NICE tidak memberikan kategori untuk rasio di bawah 0,4.' },
      healthy: {
        label: 'Adipositas sentral sehat (0,4 sampai 0,49)',
        text: 'NICE menggambarkan kategori ini sebagai tidak menunjukkan peningkatan risiko kesehatan.',
      },
      increased: {
        label: 'Adipositas sentral meningkat (0,5 sampai 0,59)',
        text: 'NICE menggambarkan kategori ini sebagai menunjukkan peningkatan risiko kesehatan.',
      },
      high: {
        label: 'Adipositas sentral tinggi (0,6 atau lebih)',
        text: 'NICE menggambarkan kategori ini sebagai menunjukkan risiko kesehatan yang lebih meningkat lagi.',
      },
    },
    message: 'Pesan NICE: usahakan menjaga lingkar pinggang kurang dari setengah tinggi badan, yaitu rasio di bawah 0,5.',
    halfHeight: (value, unit) => `Setengah dari tinggi badan Anda adalah ${value} ${unit}.`,
    appliesTo:
      'NICE menyatakan kategori ini dapat digunakan untuk orang dengan BMI di bawah 35, dari kedua jenis kelamin dan semua etnis, termasuk orang dewasa dengan massa otot tinggi. Alat ini untuk orang dewasa dan tidak mengetahui BMI Anda.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Rasio lingkar pinggang terhadap tinggi badan adalah lingkar pinggang Anda dibagi tinggi badan, keduanya dalam satuan yang sama. Contohnya, 96,5 cm ÷ 170 cm = 0,57, dan 38 in ÷ 67 in = 0,57; NICE memberikan keduanya sebagai contoh. Alat ini membulatkan rasio ke dua desimal, seperti dalam contoh tersebut.',
      'Pedoman NICE NG246 (Overweight and obesity management, 2025) mengklasifikasikan adipositas sentral berdasarkan rasio ini. Rasio 0,4 sampai 0,49 adalah adipositas sentral sehat, yang tidak menunjukkan peningkatan risiko kesehatan. 0,5 sampai 0,59 adalah adipositas sentral meningkat, yang menunjukkan peningkatan risiko kesehatan. 0,6 atau lebih adalah adipositas sentral tinggi, yang menunjukkan risiko kesehatan yang lebih meningkat lagi. NICE tidak memberikan kategori di bawah 0,4. Risiko kesehatan yang disebutkannya meliputi diabetes tipe 2, hipertensi, dan penyakit kardiovaskular.',
      'NICE menyatakan kategori ini dapat digunakan untuk orang dengan BMI di bawah 35 dari kedua jenis kelamin dan semua etnis, termasuk orang dewasa dengan massa otot tinggi. NICE menyarankan penggunaan rasio ini di samping BMI pada orang dewasa dengan BMI di bawah 35, karena orang dengan BMI di atas 35 hampir selalu memiliki rasio yang tinggi.',
      'Pesan sederhana NICE adalah berusaha menjaga lingkar pinggang kurang dari setengah tinggi badan, yaitu rasio di bawah 0,5. NICE juga mendorong orang dewasa dengan BMI di bawah 35 untuk mengukur rasio mereka sendiri, dan meminta saran tenaga kesehatan jika hasil pengukuran menunjukkan peningkatan risiko kesehatan.',
      'Untuk mengukur lingkar pinggang, NICE menyarankan untuk menemukan bagian bawah tulang rusuk dan bagian atas tulang pinggul, melingkarkan pita ukur di pinggang di tengah-tengah keduanya (tepat di atas pusar), dan mengembuskan napas secara alami sebelum mengukur.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Rasio ini berasal dari dua ukuran dan menggambarkan posisi lingkar pinggang relatif terhadap tinggi badan. Rasio ini adalah ukuran adipositas sentral, bukan kebugaran atau kesehatan secara keseluruhan, dan tidak mengatakan apa pun tentang seseorang di luar angka tersebut. Kategori NICE ditujukan untuk orang dewasa, dan alat ini tidak mengetahui usia atau BMI Anda, jadi pastikan kategori ini berlaku bagi Anda. Hasilnya adalah informasi umum, bukan nasihat medis atau diagnosis. Tanyakan kepada dokter atau tenaga kesehatan lain tentang ukuran tubuh Anda, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Berapa rasio lingkar pinggang terhadap tinggi badan yang sehat?',
      answer:
        'NICE menyebut rasio 0,4 sampai 0,49 sebagai adipositas sentral sehat, yang tidak menunjukkan peningkatan risiko kesehatan. Pesan sederhananya adalah menjaga lingkar pinggang kurang dari setengah tinggi badan, yaitu rasio di bawah 0,5.',
    },
    {
      question: 'Apakah kategori yang sama berlaku untuk laki-laki dan perempuan, serta untuk semua etnis?',
      answer:
        'NICE menyatakan klasifikasi ini dapat digunakan untuk orang dengan BMI di bawah 35 dari kedua jenis kelamin dan semua etnis, termasuk orang dewasa dengan massa otot tinggi. Komitenya menemukan bahwa batas dari masing-masing studi umumnya sekitar 0,5 untuk semua etnis dan jenis kelamin.',
    },
    {
      question: 'Mengapa rasio ini digunakan bersama BMI?',
      answer:
        'Komite NICE mencatat bahwa BMI bukan ukuran langsung adipositas sentral dan bahwa rasio lingkar pinggang terhadap tinggi badan memberikan perkiraan yang lebih akurat, karena memakai lingkar pinggang. NICE menyarankan penggunaan keduanya pada orang dewasa dengan BMI di bawah 35.',
    },
    {
      question: 'Apa arti rasio 0,5 atau lebih?',
      answer:
        'NICE menggambarkan 0,5 sampai 0,59 sebagai menunjukkan peningkatan risiko kesehatan dan 0,6 atau lebih sebagai menunjukkan risiko kesehatan yang lebih meningkat lagi, dan mendorong orang dengan BMI di bawah 35 untuk meminta saran tenaga kesehatan jika hasil pengukuran mereka menunjukkan peningkatan risiko. Alat ini tidak bisa mengatakan apa arti rasio bagi Anda; dokter bisa.',
    },
    {
      question: 'Di mana tepatnya saya harus mengukur lingkar pinggang?',
      answer:
        'Metode NICE: temukan bagian bawah tulang rusuk dan bagian atas tulang pinggul, lingkarkan pita ukur di pinggang di tengah-tengah kedua titik tersebut, yaitu tepat di atas pusar, dan embuskan napas secara alami sebelum membaca pita ukur. Ukur tinggi badan Anda dalam satuan yang sama.',
    },
  ],
};
