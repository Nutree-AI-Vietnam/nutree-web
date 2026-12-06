import type { BodyFatCopy } from './types';

export const BODY_FAT_MS: BodyFatCopy = {
  metaTitle: 'Kalkulator lemak badan: kaedah Tentera Laut AS | Nutree',
  metaDescription:
    'Anggarkan lemak badan daripada tinggi, leher dan pinggang (serta pinggul bagi wanita) dengan kaedah Tentera Laut AS, cara mengukur dan ralat yang dijangka.',
  h1: 'Kalkulator lemak badan',
  intro:
    'Masukkan tinggi, leher dan pinggang anda (serta pinggul bagi wanita) untuk mendapatkan anggaran lemak badan dengan kaedah ukur lilit Tentera Laut AS. Ia ialah anggaran dengan ralat beberapa mata peratusan, bukan ukuran.',
  form: {
    legend: 'Ukuran anda',
    neck: 'Leher',
    waist: 'Pinggang',
    hip: 'Pinggul',
    optional: 'pilihan',
    measureTitle: 'Cara mengukur',
    measure: {
      height: 'Tinggi: berdiri tegak tanpa kasut.',
      neck: 'Leher: ukur betul-betul di bawah laring (halkum), dengan pita rata pada kulit.',
      waist: 'Pinggang: ukur pada bahagian badan yang paling ramping, dengan pita mendatar dan rata pada kulit.',
      waistMale: 'Pinggang: ukur separas pusat, dengan pita mendatar dan rata pada kulit.',
      hip: 'Pinggul: ukur di sekeliling bahagian punggung yang paling lebar, dengan pita mendatar.',
    },
    outOfRange:
      'Sila semak ukuran anda. Alat ini menerima tinggi 120–230 cm (47–91 in), leher 20–70 cm (8–28 in), pinggang 40–250 cm (16–98 in) dan pinggul 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'Ukuran pinggang (tambah pinggul, bagi wanita) mesti lebih besar daripada leher. Sila semak ukuran ini.',
      implausible: 'Ukuran ini memberikan nilai yang tidak dapat dinyatakan oleh kaedah ini. Sila semaknya.',
    },
  },
  result: {
    title: 'Keputusan anda',
    bodyFat: 'Anggaran lemak badan',
    percent: '%',
    fatMass: 'Anggaran jisim lemak',
    leanMass: 'Anggaran jisim tanpa lemak',
    estimateNote:
      'Ini ialah anggaran. Ralat piawai kaedah ini dilaporkan sebanyak 3 hingga 4 mata peratusan lemak badan, jadi nilai yang diukur boleh lebih tinggi atau lebih rendah beberapa mata. Imbasan DEXA atau ukuran yang serupa memberikan nilai yang diukur.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Kaedah Tentera Laut AS menganggarkan ketumpatan badan daripada ukur lilit dan tinggi, kemudian menukar ketumpatan kepada lemak badan dengan persamaan Siri: % lemak badan = 495 ÷ ketumpatan − 450. Persamaan ini dihasilkan oleh Hodgdon dan Beckett (Naval Health Research Center, 1984), yang membangunkannya menggunakan sampel kelasi.',
      'Dengan panjang dalam sentimeter dan logaritma asas 10, ketumpatan bagi lelaki ialah 1.0324 − 0.19077 × log10(pinggang − leher) + 0.15456 × log10(tinggi). Bagi wanita ia ialah 1.29579 − 0.35004 × log10(pinggang + pinggul − leher) + 0.22100 × log10(tinggi).',
      'Contohnya, seorang lelaki setinggi 178 cm dengan leher 38 cm dan pinggang 86 cm mempunyai pinggang − leher = 48 cm. Ketumpatannya ialah 1.0324 − 0.19077 × 1.6812 + 0.15456 × 2.2504 = 1.0595, jadi lemak badan ialah 495 ÷ 1.0595 − 450 = 17.2%.',
      'Jika anda turut memasukkan berat anda, alat ini mendarabkannya dengan peratusan anggaran untuk mendapatkan jisim lemak dan menolaknya untuk mendapatkan jisim tanpa lemak, iaitu semua yang bukan lemak: otot, tulang, air dan organ.',
      'Alat ini memberikan anda angka dan ralat kaedah, dan tidak meletakkan label kategori pada angka itu.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Setiap angka ialah anggaran. Ralat piawai anggaran kaedah ini dilaporkan sebanyak 3 hingga 4 mata peratusan lemak badan. Dalam satu kajian terhadap anggota Marin AS, kaedah ini cenderung memberikan bacaan tinggi bagi orang yang kurus dan rendah bagi orang yang mempunyai lemak badan lebih tinggi, dan dalam kajian tahun 2023 terhadap pelatih tentera ia memberikan bacaan kira-kira 6 mata di bawah DXA secara purata, jadi ralatnya bukan rawak semata-mata. Penulis kajian Marin itu menyimpulkan bahawa kaedah ini tidak sesuai apabila ukuran kuantitatif komposisi badan diperlukan. Di mana dan bagaimana pita diletakkan juga mengubah keputusan. Alat ini untuk orang dewasa. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis, dan ia tidak memberitahu anda bagaimana tubuh anda sepatutnya. Dapatkan nasihat doktor atau profesional kesihatan lain tentang komposisi badan, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Sejauh manakah ketepatan kaedah lemak badan Tentera Laut AS?',
      answer:
        'Ralat piawai anggarannya dilaporkan sebanyak 3 hingga 4 mata peratusan lemak badan, dan pemerhati terlatih dapat mengulang ukuran dengan perbezaan kira-kira 1 mata. Berbanding DXA, ia pernah memberikan bacaan lebih tinggi dan lebih rendah daripada nilai yang diukur bergantung pada kumpulan, jadi anggap keputusan ini sebagai anggaran kasar.',
    },
    {
      question: 'Adakah alat ini memberitahu sama ada angka saya baik atau buruk?',
      answer:
        'Tidak. Ia memberikan angka, bukan keputusan penilaian. Satu anggaran dengan ralat beberapa mata tidak dapat menyatakan banyak tentang seseorang, dan label kategori akan membayangkan ketepatan yang lebih tinggi daripada yang dimiliki kaedah ini. Jika anda bimbang tentang komposisi badan atau kesihatan anda, dapatkan nasihat doktor.',
    },
    {
      question: 'Bagaimanakah saya mengukur leher, pinggang dan pinggul?',
      answer:
        'Gunakan pita fleksibel yang diletakkan rata pada kulit. Ukur leher betul-betul di bawah laring. Ukur pinggang separas pusat bagi lelaki dan pada bahagian badan yang paling ramping bagi wanita. Bagi wanita, ukur pinggul di sekeliling bahagian punggung yang paling lebar. Berdiri tegak dan ukur tinggi anda tanpa kasut.',
    },
    {
      question: 'Mengapa pinggang mesti lebih besar daripada leher bagi lelaki?',
      answer:
        'Persamaan ini mengambil logaritma pinggang tolak leher, yang hanya wujud apabila perbezaan itu melebihi sifar. Jika alat ini tidak menunjukkan keputusan, pastikan anda mengukur kedua-dua bahagian dan memasukkannya dalam unit yang sama.',
    },
    {
      question: 'Apakah bezanya dengan BMI?',
      answer:
        'BMI hanya menggunakan berat dan tinggi. Kaedah ini menggunakan tinggi dan ukur lilit, dan berat adalah pilihan: ia hanya digunakan untuk membahagikan berat anda kepada jisim lemak dan jisim tanpa lemak. Kedua-duanya ialah anggaran dan tiada satu pun merupakan diagnosis.',
    },
  ],
};
