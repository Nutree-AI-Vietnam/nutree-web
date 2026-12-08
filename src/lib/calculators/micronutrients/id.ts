import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_ID: MicronutrientCopy = {
  metaTitle: 'Kalkulator mikronutrien: zat besi dan serat | Nutree',
  metaDescription:
    'Zat besi, serat, dan kalium harian, plus batas natrium dan gula tambahan, menurut umur dan jenis kelamin, beserta vitamin dan mineral lain.',
  h1: 'Kalkulator mikronutrien',
  intro:
    'Pilih jenis kelamin, umur, dan pola makan untuk melihat target harian yang dipakai aplikasi Nutree: zat besi, serat, dan kalium, batas natrium dan gula tambahan, serta vitamin dan mineral lain yang ditargetkan.',
  form: {
    legend: 'Data Anda',
    diet: 'Pola makan',
    diets: {
      mixed: {
        label: 'Dengan daging atau ikan',
        hint: 'Zat besi memakai kolom serapan 15%: lebih dari 90 g daging atau ikan sehari, atau lebih dari 75 mg vitamin C.',
      },
      plant: {
        label: 'Vegetarian atau vegan',
        hint: 'Zat besi memakai kolom serapan 10%, kolom untuk pola makan vegetarian dan vegan.',
      },
    },
    outOfRange: 'Masukkan umur bulat dari 12 sampai 120.',
  },
  result: {
    title: 'Target harian',
    max: 'Maks.',
    vitamins: 'Vitamin lain',
    minerals: 'Mineral lain',
    note: 'Zat besi, serat, kalium, natrium, dan gula tambahan dibulatkan ke bilangan bulat, sama seperti kartu di aplikasi.',
  },
  nutrients: {
    iron: 'Zat besi',
    fiber: 'Serat',
    potassium: 'Kalium',
    sodium: 'Natrium',
    'added-sugar': 'Gula tambahan',
    'vitamin-a': 'Vitamin A',
    'vitamin-c': 'Vitamin C',
    'vitamin-d': 'Vitamin D',
    'vitamin-e': 'Vitamin E',
    'vitamin-k': 'Vitamin K',
    thiamin: 'Vitamin B1',
    riboflavin: 'Vitamin B2',
    niacin: 'Vitamin B3',
    'vitamin-b6': 'Vitamin B6',
    folate: 'Folat',
    'vitamin-b12': 'Vitamin B12',
    calcium: 'Kalsium',
    magnesium: 'Magnesium',
    phosphorus: 'Fosfor',
    zinc: 'Seng',
    selenium: 'Selenium',
  },
  how: {
    title: 'Cara menghitung',
    paragraphs: [
      'Halaman ini mencari jumlah harian yang sudah diterbitkan untuk jenis kelamin dan umur yang Anda isi. Berat badan tidak dipakai. Natrium dan gula tambahan tidak berubah menurut umur atau jenis kelamin: masing-masing satu batas untuk semua orang mulai umur 12 tahun.',
      'Angka berasal dari anjuran asupan Vietnam tahun 2016 (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, bersama Keputusan 2615/QĐ-BYT). Ini kelompok yang dipakai aplikasi Nutree. Lima angka di kartu beranda adalah zat besi, serat, kalium, natrium, dan gula tambahan. Vitamin dan mineral di bawahnya adalah target lain yang ditetapkan aplikasi.',
      'Zat besi ada di tabel 19. Kolom bawaan adalah serapan 15%, untuk pola makan dengan lebih dari 90 g daging atau ikan sehari atau lebih dari 75 mg vitamin C. Pola vegetarian dan vegan memakai kolom 10%. Anak perempuan umur 12–14 tahun memakai baris yang sudah menstruasi. Laki-laki umur 20–49 tahun tercantum 7,9 mg di tabel; kartu aplikasi membulatkannya menjadi 8 mg, dan halaman ini melakukan hal yang sama untuk kelima angka di kartu.',
      'Serat ada di tabel 15. Laki-laki umur 20–49 tahun 38 g sehari dan perempuan umur 20–49 tahun 25 g. Untuk anak laki-laki umur 12–14 tahun, buku mencetak 29–31 g; halaman ini memakai 31 g, ujung atas rentang itu. Kalium adalah asupan cukup di lampiran 7, bukan sasaran pola makan di atas 3.510 mg: 2.500 mg untuk laki-laki dan 2.000 mg untuk perempuan mulai umur 20 tahun.',
      'Natrium adalah sasaran pola makan di lampiran 7: di bawah 2.000 mg sehari, sekitar 5 g garam, mulai umur 12 tahun. Gula tambahan tetap 25 g. Bagian 4.3 buku mengutip WHO: gula bebas di bawah 10% energi, dan di bawah 5% sebagai penurunan lebih lanjut. Lima persen dari 2.000 kkal adalah 25 g. Aplikasi memakai 25 g itu untuk setiap umur dan jenis kelamin, dan halaman ini juga.',
    ],
  },
  limits: {
    title: 'Batasan halaman ini',
    text: 'Hasilnya adalah nilai acuan populasi untuk orang yang tidak hamil dan tidak menyusui. Ini informasi umum, bukan resep, diagnosis, atau janji tentang kesehatan. Tabel yang dipakai di sini mulai pada umur 12 tahun, dan siapa pun di bawah 18 tahun sebaiknya bertanya kepada dokter atau ahli gizi sebelum menjadikan angka sebagai target sendiri. Tanyakan kepada tenaga profesional jika Anda hamil, menyusui, di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan. Halaman ini tidak mengukur apa yang Anda makan, dan tidak menampilkan lemak jenuh, yang dibatasi aplikasi dari kalori hari itu.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Mikronutrien mana yang dicocokkan halaman ini?',
      answer:
        'Lima yang pertama adalah yang ada di kartu beranda Nutree: zat besi, serat, kalium, serta batas natrium dan gula tambahan. Vitamin dan mineral di bawahnya adalah target harian lain yang ditetapkan aplikasi dari tabel Vietnam 2016 yang sama.',
    },
    {
      question: 'Mengapa laki-laki umur 30 tahun mendapat 8 mg zat besi?',
      answer:
        'Tabel 19 mencetak 7,9 mg sehari untuk laki-laki umur 20–49 tahun pada kolom serapan 15%. Kartu aplikasi membulatkannya menjadi bilangan bulat, 8 mg. Perempuan umur 20–49 tahun tercantum 17,4 mg di tabel, ditampilkan di sini sebagai 17 mg.',
    },
    {
      question: 'Mengapa gula tambahan 25 g untuk semua orang?',
      answer:
        'Aplikasi memakai satu batas, 25 g gula tambahan sehari, pada setiap umur. Itu 5% dari 2.000 kkal, penurunan lebih lanjut yang dikutip di bagian 4.3 buku tahun 2016. Angka ini tidak dihitung ulang dari target kalori Anda sendiri.',
    },
    {
      question: 'Apakah halaman ini mencakup kehamilan?',
      answer:
        'Tidak. Kelompok di sini untuk orang yang tidak hamil dan tidak menyusui. Buku tahun 2016 punya baris terpisah untuk kehamilan dan menyusui. Tanyakan angka itu kepada dokter atau ahli gizi.',
    },
    {
      question: 'Apa yang berubah pada pola vegetarian?',
      answer:
        'Hanya zat besi. Halaman lalu memakai kolom serapan 10%. Untuk perempuan umur 30 tahun, kolom itu 26,1 mg, ditampilkan sebagai 26 mg. Zat gizi lain tetap di baris yang sama.',
    },
  ],
};
