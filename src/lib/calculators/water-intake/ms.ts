import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_MS: WaterIntakeCopy = {
  metaTitle: 'Kalkulator pengambilan air: nilai EFSA dan AS | Nutree',
  metaDescription:
    'Lihat pengambilan air harian yang mencukupi menurut EFSA dan US National Academies, ikut jantina, kehamilan atau penyusuan, dalam liter dan gelas.',
  h1: 'Kalkulator pengambilan air',
  intro:
    'Pilih kumpulan anda untuk melihat pengambilan jumlah air harian yang mencukupi daripada dua rujukan yang diterbitkan secara bersebelahan: EFSA di Eropah dan National Academies di Amerika Syarikat.',
  form: {
    legend: 'Butiran anda',
    group: 'Kumpulan',
    groups: { woman: 'Wanita', man: 'Lelaki', pregnant: 'Wanita hamil', breastfeeding: 'Wanita menyusu' },
    reference: 'Rujukan untuk ditunjukkan',
    references: { both: 'Kedua-duanya bersebelahan', efsa: 'EFSA (Eropah)', nam: 'National Academies (AS)' },
    adultsOnly: 'Nilai ini untuk orang dewasa (EFSA: berumur 18 tahun ke atas). Kanak-kanak dan remaja mempunyai nilai yang berbeza yang tidak ditunjukkan di halaman ini.',
  },
  result: {
    title: 'Nilai rujukan',
    efsaTitle: 'EFSA, European Food Safety Authority (2010)',
    efsaNote: 'Pengambilan jumlah air yang mencukupi: air minuman, minuman lain dan air dalam makanan.',
    namTitle: 'US National Academies (2004)',
    namNote: 'Pengambilan jumlah air yang mencukupi untuk orang sihat yang tidak aktif di kawasan beriklim sederhana.',
    total: 'Jumlah air sehari',
    litres: (litres) => `${litres} L`,
    drinksShare: (percent) => `Daripada minuman (kira-kira ${percent}%)`,
    drinks: 'Dalam gelas',
    glasses: (glasses, ml) => `Kira-kira ${glasses} gelas ${ml} ml`,
    efsaNoSplit: 'Halaman ini tidak membahagikan nilai EFSA kepada minuman dan makanan.',
    namNotShown: 'Halaman ini tidak menunjukkan nilai National Academies untuk kehamilan atau penyusuan.',
    heatNote:
      'Keperluan air meningkat dalam cuaca panas dan semasa bersenam. Nilai ini tidak meliputi keadaan tersebut, dan halaman ini tidak memberikan angka untuknya.',
  },
  how: {
    title: 'Cara ia berfungsi',
    paragraphs: [
      'Halaman ini tidak mengira berdasarkan berat badan atau aktiviti anda. Ia menunjukkan dua pengambilan mencukupi yang diterbitkan untuk kumpulan yang anda pilih, secara bersebelahan, supaya anda dapat melihat bahawa pihak berkuasa memberikan angka yang berbeza.',
      'EFSA (2010) menetapkan pengambilan jumlah air yang mencukupi untuk orang dewasa berumur 18 tahun ke atas sebanyak 2.0 L sehari bagi wanita dan 2.5 L bagi lelaki, 2.3 L semasa hamil dan 2.7 L semasa menyusu. Jadual EFSA menyatakan nilai ini merangkumi air daripada semua jenis minuman, termasuk air minuman dan air mineral, serta kelembapan dalam makanan.',
      'US National Academies (2004) memberikan kira-kira 2.7 L jumlah air sehari bagi wanita dan 3.7 L bagi lelaki, untuk orang sihat yang tidak aktif di kawasan beriklim sederhana. Mereka menyatakan bahawa kira-kira 80 peratus jumlah air seseorang datang daripada air minuman dan minuman lain, termasuk yang mengandungi kafein, dan 20 peratus lagi daripada makanan. Halaman ini menggunakan bahagian itu untuk menunjukkan minuman sahaja: 80% daripada 2.7 L ialah 2.2 L, dan 80% daripada 3.7 L ialah 3.0 L.',
      'Gelas bersaiz 250 ml, saiz yang dipilih untuk halaman ini. Minuman sahaja sebanyak 2.2 L ialah kira-kira 9 gelas, dan 3.0 L kira-kira 12 gelas.',
      'Untuk membaca keputusan: angka National Academies lebih tinggi daripada angka EFSA. Halaman ini tidak menyatakan yang mana betul; ia menunjukkan kedua-duanya supaya anda dapat melihat julatnya. Kedua-duanya ialah jumlah yang merangkumi makanan, bukan sasaran untuk minuman sahaja.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Ini ialah nilai rujukan untuk orang dewasa yang sihat, bukan sasaran atau preskripsi. Ia menggambarkan jumlah air daripada minuman dan makanan bersama, bukan minuman sahaja. Keperluan air meningkat dalam cuaca panas dan semasa bersenam, dan halaman ini tidak memberikan angka untuk keadaan tersebut. Kanak-kanak, remaja dan orang yang mempunyai masalah kesihatan boleh mempunyai keperluan yang berbeza. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis. Dapatkan nasihat doktor atau pakar dietetik berdaftar tentang berapa banyak yang perlu diminum, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa banyak air yang patut saya minum sehari?',
      answer:
        'Halaman ini tidak menetapkan sasaran peribadi. Pengambilan jumlah air yang mencukupi menurut EFSA ialah 2.0 L sehari bagi wanita dan 2.5 L bagi lelaki, dan menurut US National Academies kira-kira 2.7 L dan 3.7 L. Angka ini merangkumi air daripada makanan, jadi minuman sahaja adalah kurang: National Academies menyatakan kira-kira 80 peratus jumlah air datang daripada minuman.',
    },
    {
      question: 'Mengapa EFSA dan National Academies memberikan angka yang berbeza?',
      answer:
        'Ia ialah kajian semula berasingan oleh badan yang berasingan, dan angka National Academies lebih tinggi daripada angka EFSA. Halaman ini tidak menyatakan yang mana betul; ia menunjukkan kedua-duanya. Anggap kedua-duanya sebagai rujukan, bukan peraturan untuk tubuh anda sendiri.',
    },
    {
      question: 'Adakah kopi dan teh dikira?',
      answer:
        'National Academies menyatakan kira-kira 80 peratus jumlah air datang daripada air minuman dan minuman lain, termasuk yang mengandungi kafein. Jadual EFSA mengira air daripada semua jenis minuman. Kedua-duanya mengira minuman sebagai sebahagian daripada jumlah air.',
    },
    {
      question: 'Adakah saya memerlukan lebih banyak air semasa bersenam atau apabila cuaca panas?',
      answer:
        'Ya, keperluan air meningkat dalam cuaca panas dan semasa bersenam. National Academies menyatakan bahawa orang yang sangat aktif dan orang yang tinggal di kawasan beriklim panas mungkin memerlukan lebih daripada angka mereka. Halaman ini tidak memberikan angka untuknya.',
    },
    {
      question: 'Adakah nilainya berbeza semasa hamil dan menyusu?',
      answer:
        'Pengambilan mencukupi EFSA ialah 2.3 L sehari semasa hamil dan 2.7 L semasa menyusu, berbanding 2.0 L bagi wanita lain. Halaman ini tidak menunjukkan nilai National Academies untuk kumpulan tersebut. Tanya doktor atau bidan anda apa yang sesuai untuk anda.',
    },
  ],
};
