import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_MS: HeartRateZonesCopy = {
  metaTitle: 'Kalkulator zon denyutan jantung: sasaran ikut umur | Nutree',
  metaDescription:
    'Anggarkan kadar denyutan jantung maksimum dengan 220 − umur dan Tanaka, kemudian julat sasaran sederhana dan berat daripada American Heart Association.',
  h1: 'Kalkulator zon kadar denyutan jantung',
  intro:
    'Masukkan umur anda, dan kadar denyutan jantung semasa rehat jika anda tahu, untuk melihat dua anggaran kadar denyutan jantung maksimum anda serta julat sasaran sederhana dan berat yang terhasil, berserta formula dan hadnya.',
  form: {
    legend: 'Butiran anda',
    age: 'Umur (tahun)',
    resting: 'Kadar denyutan jantung semasa rehat, pilihan (bpm)',
    restingHint: 'Dikira semasa anda tenang dan duduk atau berbaring. Biarkan kosong untuk melangkau versi rizab.',
    outOfRange: 'Alat ini untuk orang dewasa berumur 18 hingga 80 tahun.',
    restingRejected: 'Kadar denyutan jantung semasa rehat mestilah nombor bulat dari 30 hingga 120 bpm, jadi versi rizab tidak ditunjukkan.',
  },
  result: {
    title: 'Keputusan anda',
    maxTitle: 'Anggaran kadar denyutan jantung maksimum',
    byAge: '220 − umur',
    tanaka: 'Tanaka: 208 − 0.7 × umur',
    bpm: 'bpm',
    rangesTitle: 'Julat sasaran sebagai bahagian daripada maksimum',
    moderate: 'Intensiti sederhana, 50–70%',
    vigorous: 'Intensiti berat, 70–85%',
    reserveTitle: 'Dengan rizab kadar denyutan jantung (kaedah Karvonen)',
    reserveHint:
      'Masukkan kadar denyutan jantung semasa rehat untuk melihat dua julat yang sama dikira daripada rizab kadar denyutan jantung anda, iaitu maksimum tolak kadar semasa rehat.',
    spread:
      'Ini ialah purata bagi kumpulan orang. Kadar maksimum anda sendiri boleh jauh berbeza daripada kedua-dua formula, jadi anggap angka ini sebagai panduan kasar, bukan had atau sasaran yang perlu dicapai dengan tepat.',
    medication:
      'Jika anda mengambil ubat jantung, seperti penyekat beta, atau mempunyai masalah jantung, kadar denyutan jantung anda bertindak balas secara berbeza dan julat ini mungkin tidak terpakai kepada anda. Tanya doktor anda kadar denyutan jantung yang sesuai untuk anda.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Kadar denyutan jantung maksimum dianggarkan dengan dua cara. American Heart Association memberikan 220 tolak umur anda. Tanaka, Monahan dan Seals (2001) menggabungkan 351 kajian yang meliputi 18,712 orang, mendapati 208 − 0.7 × umur, dan menyemaknya pada 514 orang dewasa sihat. Kedua-duanya sepadan pada umur 40 tahun; angka Tanaka sedikit lebih rendah bagi orang dewasa muda dan lebih tinggi bagi yang lebih berumur, dan penulisnya mendapati 220 − umur menganggar kurang kadar maksimum bagi orang dewasa yang lebih berumur.',
      'American Heart Association menggambarkan aktiviti intensiti sederhana sebagai kira-kira 50–70% daripada kadar denyutan jantung maksimum dan aktiviti berat sebagai kira-kira 70–85%. Alat ini mendarabkan setiap kadar maksimum dengan peratusan tersebut dan membundarkannya kepada denyutan bulat. Dengan 220 − umur, ia menghasilkan semula jadual American Heart Association sendiri: pada umur 30 tahun, contohnya, 50–85% ialah 95–162 bpm.',
      'Jika anda memasukkan kadar denyutan jantung semasa rehat, alat ini turut menunjukkan versi rizab kadar denyutan jantung, yang dikenali sebagai kaedah Karvonen. Rizab ialah maksimum tolak kadar semasa rehat, dan sasaran ialah rizab didarab dengan peratusan, tambah kadar semasa rehat. Oleh sebab ia bermula daripada kadar rehat anda, kadar rehat yang lebih rendah memberikan sasaran yang lebih rendah pada peratusan yang sama.',
      'Halaman ini menggunakan 50–70% dan 70–85% yang sama pada rizab. Panduan lain menggunakan peratusan yang berbeza bagi rizab (American College of Sports Medicine dipetik sebagai menganggap 40–59% rizab sebagai sederhana), jadi kedua-dua jadual tidak boleh ditukar ganti dan ditunjukkan secara berasingan. Julat sederhana dan berat bertemu pada 70%.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Kedua-dua formula menggambarkan purata bagi kumpulan orang, dan kadar denyutan jantung maksimum individu sangat berbeza: satu kertas kajian tahun 2025 melaporkan bahawa 220 − umur boleh tersasar sebanyak 7 hingga 20 denyutan. Alat ini untuk orang dewasa sihat berumur 18 hingga 80 tahun; ia tidak sesuai untuk kanak-kanak dan remaja atau wanita hamil. Sesetengah dadah dan ubat menjejaskan kadar denyutan jantung dan mungkin merendahkan kadar maksimum, dan masalah jantung mengubah apa yang sesuai, jadi sesiapa yang mengambil ubat jantung, seperti penyekat beta, atau mempunyai masalah jantung mesti bertanya kepada doktor kadar denyutan jantung yang patut disasarkan. Keputusan ini ialah maklumat umum, bukan nasihat perubatan, diagnosis atau pelan latihan. Dapatkan nasihat doktor sebelum anda mula atau meningkatkan senaman, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau masalah jantung.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Formula kadar denyutan jantung maksimum manakah yang patut saya gunakan?',
      answer:
        'Tiada satu pun yang tepat. 220 − umur ialah formula yang digunakan American Heart Association untuk julat sasarannya. Persamaan Tanaka berasal daripada 351 kajian dan semakan makmal pada 514 orang dewasa sihat. Halaman ini menunjukkan kedua-duanya supaya anda dapat melihat sejauh mana perbezaannya; setiap satu hanyalah anggaran bagi angka yang berbeza antara individu.',
    },
    {
      question: 'Apakah perbezaan antara kedua-dua jadual?',
      answer:
        'Jadual pertama menggunakan peratusan pada anggaran kadar maksimum anda. Jadual kedua, kaedah rizab kadar denyutan jantung (Karvonen), menggunakannya pada jurang antara kadar maksimum dan kadar semasa rehat anda, kemudian menambah semula kadar rehat. Ia menggunakan angka yang anda ukur sendiri, tetapi kadar maksimum di dalamnya masih anggaran.',
    },
    {
      question: 'Mengapa halaman ini tidak menunjukkan lima zon atau “zon pembakaran lemak”?',
      answer:
        'Halaman ini hanya menunjukkan apa yang dinyatakan oleh sumber yang kami buka. American Heart Association menggambarkan dua intensiti, sederhana dan berat, dengan peratusan daripada maksimum. Carta lima zon dan label “zon pembakaran lemak” memang biasa, tetapi kami tidak menemui sumber berwibawa yang menetapkan satu senarai sempadan yang dipersetujui untuknya, jadi halaman ini tidak membentangkannya sebagai sesuatu yang mantap.',
    },
    {
      question: 'Bolehkah saya menilai intensiti tanpa mengukur kadar denyutan jantung?',
      answer:
        'Boleh. CDC menggambarkan aktiviti intensiti sederhana sebagai tahap di mana anda boleh bercakap tetapi tidak boleh menyanyi, dan sebagai 5 atau 6 pada skala 0 hingga 10. Kadar denyutan jantung ialah satu cara untuk mengukur usaha, bukan satu-satunya cara, dan ia kurang berguna jika ubat mengubah kadar denyutan jantung anda.',
    },
    {
      question: 'Saya mengambil penyekat beta atau mempunyai masalah jantung. Bolehkah saya menggunakan julat ini?',
      answer:
        'Tidak secara sendiri. American Heart Association menyatakan bahawa sesetengah dadah dan ubat menjejaskan kadar denyutan jantung, jadi anda mungkin mempunyai kadar denyutan jantung maksimum dan zon sasaran yang lebih rendah, dan ia menasihati anda bertanya kepada profesional penjagaan kesihatan anda berapa kadar denyutan jantung anda sepatutnya jika anda mempunyai masalah jantung atau mengambil ubat.',
    },
  ],
};
