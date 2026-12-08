import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_MS: MicronutrientCopy = {
  metaTitle: 'Kalkulator mikronutrien: besi, serat, kalium | Nutree',
  metaDescription:
    'Zat besi, serat dan kalium sehari, dengan had natrium dan gula tambahan, mengikut umur dan jantina, serta vitamin dan mineral lain yang Nutree sasarkan.',
  h1: 'Kalkulator mikronutrien',
  intro:
    'Pilih jantina, umur dan pola makan untuk melihat sasaran harian yang aplikasi Nutree guna: zat besi, serat dan kalium, had natrium dan gula tambahan, serta vitamin dan mineral lain yang disasarkan.',
  form: {
    legend: 'Butiran anda',
    diet: 'Pola makan',
    diets: {
      mixed: {
        label: 'Dengan daging atau ikan',
        hint: 'Zat besi guna lajur penyerapan 15%: lebih daripada 90 g daging atau ikan sehari, atau lebih daripada 75 mg vitamin C.',
      },
      plant: {
        label: 'Vegetarian atau vegan',
        hint: 'Zat besi guna lajur penyerapan 10%, lajur untuk pola makan vegetarian dan vegan.',
      },
    },
    outOfRange: 'Masukkan umur bulat dari 12 hingga 120.',
  },
  result: {
    title: 'Sasaran harian',
    max: 'Maks.',
    vitamins: 'Vitamin lain',
    minerals: 'Mineral lain',
    note: 'Zat besi, serat, kalium, natrium dan gula tambahan dibundarkan kepada nombor bulat, sama seperti kad dalam aplikasi.',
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
    phosphorus: 'Fosforus',
    zinc: 'Zink',
    selenium: 'Selenium',
  },
  how: {
    title: 'Cara kiraan',
    paragraphs: [
      'Halaman ini mencari jumlah harian yang telah diterbitkan untuk jantina dan umur yang anda isi. Berat badan tidak digunakan. Natrium dan gula tambahan tidak berubah mengikut umur atau jantina: setiap satu ialah satu siling untuk semua orang dari umur 12 tahun.',
      'Angka datang daripada pengambilan yang disyorkan Vietnam tahun 2016 (Bộ Y tế – Viện Dinh dưỡng, Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam, bersama Keputusan 2615/QĐ-BYT). Ini jalur yang aplikasi Nutree guna. Lima angka pada kad laman utama ialah zat besi, serat, kalium, natrium dan gula tambahan. Vitamin dan mineral di bawah ialah sasaran lain yang aplikasi tetapkan.',
      'Zat besi ialah jadual 19. Lajur lalai ialah penyerapan 15%, untuk pola makan dengan lebih daripada 90 g daging atau ikan sehari atau lebih daripada 75 mg vitamin C. Pola vegetarian dan vegan guna lajur 10%. Kanak-kanak perempuan berumur 12–14 tahun guna baris yang sudah datang haid. Lelaki berumur 20–49 tahun tercatat 7.9 mg dalam jadual; kad aplikasi membundarkannya kepada 8 mg, dan halaman ini buat perkara yang sama untuk lima jumlah pada kad.',
      'Serat ialah jadual 15. Lelaki berumur 20–49 tahun ialah 38 g sehari dan wanita berumur 20–49 tahun ialah 25 g. Bagi kanak-kanak lelaki berumur 12–14 tahun, buku mencetak 29–31 g; halaman ini guna 31 g, hujung atas julat itu. Kalium ialah pengambilan memadai dalam lampiran 7, bukan sasaran pemakanan melebihi 3,510 mg: 2,500 mg untuk lelaki dan 2,000 mg untuk wanita dari umur 20 tahun.',
      'Natrium ialah sasaran pemakanan dalam lampiran 7: di bawah 2,000 mg sehari, kira-kira 5 g garam, dari umur 12 tahun. Gula tambahan tetap 25 g. Bahagian 4.3 buku memetik WHO: gula bebas di bawah 10% tenaga, dan di bawah 5% sebagai pengurangan lanjut. Lima peratus daripada 2,000 kcal ialah 25 g. Aplikasi guna 25 g itu untuk setiap umur dan jantina, dan halaman ini juga.',
    ],
  },
  limits: {
    title: 'Had halaman ini',
    text: 'Hasil ialah nilai rujukan populasi untuk orang yang tidak hamil dan tidak menyusui. Ini maklumat umum, bukan preskripsi, diagnosis atau janji tentang kesihatan. Jadual yang digunakan di sini bermula pada umur 12 tahun, dan sesiapa di bawah 18 tahun patut bertanya kepada doktor atau pakar diet sebelum menjadikan nombor sebagai sasaran sendiri. Tanya profesional jika anda hamil, menyusui, di bawah 18 tahun, mempunyai keadaan perubatan atau pernah mengalami gangguan pemakanan. Halaman ini tidak mengukur apa yang anda makan, dan tidak menunjukkan lemak tepu, yang aplikasi hadkan daripada kalori hari itu.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Mikronutrien mana yang dipadankan halaman ini?',
      answer:
        'Lima yang pertama ialah yang ada pada kad laman utama Nutree: zat besi, serat, kalium, serta had natrium dan gula tambahan. Vitamin dan mineral di bawah ialah sasaran harian lain yang aplikasi tetapkan daripada jadual Vietnam 2016 yang sama.',
    },
    {
      question: 'Mengapa lelaki berumur 30 tahun mendapat 8 mg zat besi?',
      answer:
        'Jadual 19 mencetak 7.9 mg sehari untuk lelaki berumur 20–49 tahun pada lajur penyerapan 15%. Kad aplikasi membundarkannya kepada nombor bulat, 8 mg. Wanita berumur 20–49 tahun tercatat 17.4 mg dalam jadual, dipaparkan di sini sebagai 17 mg.',
    },
    {
      question: 'Mengapa gula tambahan 25 g untuk semua orang?',
      answer:
        'Aplikasi guna satu siling, 25 g gula tambahan sehari, pada setiap umur. Itu 5% daripada 2,000 kcal, pengurangan lanjut yang dipetik di bahagian 4.3 buku tahun 2016. Angka ini tidak dikira semula daripada sasaran kalori anda sendiri.',
    },
    {
      question: 'Adakah halaman ini merangkumi kehamilan?',
      answer:
        'Tidak. Jalur di sini untuk orang yang tidak hamil dan tidak menyusui. Buku tahun 2016 ada baris berasingan untuk kehamilan dan penyusuan. Tanya doktor atau pakar diet tentang angka itu.',
    },
    {
      question: 'Apa yang berubah pada pola vegetarian?',
      answer:
        'Hanya zat besi. Halaman kemudian guna lajur penyerapan 10%. Bagi wanita berumur 30 tahun, lajur itu 26.1 mg, dipaparkan sebagai 26 mg. Nutrien lain kekal pada baris yang sama.',
    },
  ],
};
