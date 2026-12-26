import type { SleepCopy } from './types';

export const SLEEP_MS: SleepCopy = {
  metaTitle: 'Kalkulator tidur: waktu tidur dan bangun ikut umur | Nutree',
  metaDescription:
    'Cari waktu tidur atau bangun yang sesuai dengan tempoh tidur disyorkan AASM untuk kumpulan umur anda, dengan minit untuk terlelap dan kitaran 90 minit.',
  h1: 'Kalkulator tidur',
  intro:
    'Pilih kumpulan umur, masukkan waktu anda perlu bangun atau waktu anda merancang untuk tidur, dan tambah minit yang anda ambil untuk terlelap, untuk melihat waktu yang sesuai dengan jumlah tidur yang disyorkan, berserta sumber dan hadnya.',
  form: {
    legend: 'Butiran anda',
    ageGroup: 'Kumpulan umur',
    ageGroups: {
      child: { label: 'Kanak-kanak, 6 hingga 12 tahun', hint: 'AASM: 9 hingga 12 jam tidur' },
      teen: { label: 'Remaja, 13 hingga 17 tahun', hint: 'AASM: 8 hingga 10 jam tidur' },
      adult: { label: 'Dewasa, 18 tahun ke atas', hint: 'AASM dan Sleep Research Society: 7 jam tidur atau lebih' },
    },
    modeLegend: 'Saya tahu',
    modeWake: 'Waktu bangun',
    modeBed: 'Waktu tidur',
    wakeTime: 'Waktu bangun',
    bedTime: 'Waktu tidur',
    latency: 'Minit untuk terlelap',
    latencyHint: 'Nilai permulaan 15 untuk anda ubah; ia bukan purata.',
    outOfRange: 'Masukkan waktu, dan nombor bulat minit untuk terlelap dari 0 hingga 120.',
  },
  result: {
    title: 'Keputusan anda',
    bedtimes: 'Tidur pada',
    wakeTimes: 'Bangun pada',
    recommended: {
      child: 'AASM mengesyorkan 9 hingga 12 jam tidur setiap 24 jam untuk kanak-kanak berumur 6 hingga 12 tahun, secara tetap.',
      teen: 'AASM mengesyorkan 8 hingga 10 jam tidur setiap 24 jam untuk remaja berumur 13 hingga 17 tahun, secara tetap.',
      adult: 'AASM dan Sleep Research Society mengesyorkan 7 jam tidur atau lebih setiap malam untuk orang dewasa, secara tetap.',
    },
    duration: (hours) => `${hours} jam tidur`,
    cyclesTitle: 'Sebagai kitaran 90 minit',
    cyclesNote:
      'Kitaran tidur bermula semula setiap 80 hingga 100 minit, jadi 90 minit ialah angka bulat, dan kitaran berbeza antara individu dan sepanjang malam. Tempoh yang disyorkan di atas ialah bahagian yang berasaskan bukti; kitaran hanyalah cara lain untuk membaca waktu yang sama.',
    cycle: (count, hours, minutes) => `${count} kitaran, ${minutes === '0' ? `${hours} j` : `${hours} j ${minutes} min`}`,
    evidenceNote:
      'Waktu ini menganggap anda terlelap selepas minit yang anda masukkan dan kemudian tidur tanpa terjaga. Ia sesuai dengan tempoh yang disyorkan; ia tidak menjanjikan bagaimana perasaan anda.',
    hour12: false,
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Halaman ini mengira ke belakang atau ke hadapan daripada satu waktu. Jika anda memasukkan waktu bangun, ia menolak tempoh tidur dan minit yang anda ambil untuk terlelap untuk memberikan waktu tidur. Jika anda memasukkan waktu tidur, ia menambah minit untuk terlelap dan tempoh tidur untuk memberikan waktu bangun. Waktu boleh melepasi tengah malam: bangun pada 07:00 dengan 8 jam tidur dan 15 minit untuk terlelap memberikan 22:45 pada malam sebelumnya.',
      'Tempoh ini diambil daripada dua kenyataan konsensus American Academy of Sleep Medicine (AASM). Untuk orang dewasa, AASM dan Sleep Research Society mengesyorkan 7 jam atau lebih setiap malam secara tetap, dan menambah bahawa lebih daripada 9 jam mungkin sesuai untuk dewasa muda, orang yang sedang pulih daripada hutang tidur dan orang yang sakit. Untuk kanak-kanak berumur 6 hingga 12 tahun, AASM mengesyorkan 9 hingga 12 jam setiap 24 jam, dan untuk remaja berumur 13 hingga 17 tahun, 8 hingga 10 jam. Halaman ini menunjukkan jam bulat dalam julat tersebut; untuk orang dewasa, 7, 8 dan 9 jam.',
      'Untuk orang dewasa, halaman ini turut menunjukkan waktu sebagai gandaan 90 minit. NHLBI menyatakan kitaran tidur bermula semula setiap 80 hingga 100 minit dan biasanya terdapat empat hingga enam kitaran semalam, jadi 90 minit ialah angka bulat; lima kitaran ialah 7 jam 30 minit dan enam ialah 9 jam. Campuran peringkat tidur juga berubah sepanjang malam, dan tempoh yang disyorkan ialah bahagian yang berasaskan bukti, jadi kitaran hanyalah cara lain untuk membaca waktu yang sama. Ia tidak ditunjukkan untuk kanak-kanak dan remaja, kerana NHLBI menyatakan corak tidur berubah apabila seseorang meningkat dewasa.',
      'Kenyataan AASM untuk kanak-kanak bawah 6 tahun mengira tidur siang dalam tempoh 24 jam, jadi waktu tidur malam sahaja tidak dapat dikira daripadanya, dan umur tersebut tidak dimasukkan.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Tempoh yang disyorkan ialah jumlah tidur untuk kumpulan orang, bukan janji tentang bagaimana perasaan anda atau sebaik mana anda akan tidur, dan keperluan tidur individu berbeza mengikut faktor genetik, tingkah laku, perubatan dan persekitaran, seperti yang dinyatakan dalam kenyataan AASM. Alat ini menganggap anda terlelap selepas minit yang anda masukkan dan tidur tanpa terjaga; malam sebenar kurang teratur. Waktu ini ialah maklumat umum, bukan nasihat perubatan, dan alat ini tidak mendiagnosis atau merawat sebarang masalah tidur. Jika anda mengalami masalah tidur yang berterusan, berbincanglah dengan doktor. Dapatkan juga nasihat doktor jika anda hamil, berumur bawah 18 tahun atau mempunyai masalah kesihatan dan tidak pasti berapa banyak tidur yang sesuai untuk anda.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa jam tidur yang saya perlukan?',
      answer:
        'AASM dan Sleep Research Society mengesyorkan 7 jam atau lebih setiap malam untuk orang dewasa secara tetap. AASM mengesyorkan 9 hingga 12 jam untuk kanak-kanak berumur 6 hingga 12 tahun dan 8 hingga 10 jam untuk remaja berumur 13 hingga 17 tahun. Keperluan individu berbeza, jadi ini ialah cadangan untuk kumpulan, bukan angka yang sesuai untuk setiap orang.',
    },
    {
      question: 'Pukul berapa saya patut tidur jika saya bangun pada 06:30?',
      answer:
        'Jika anda mengambil 15 minit untuk terlelap, 7 jam tidur bermakna berada di katil sebelum 23:15, 8 jam sebelum 22:15 dan 9 jam sebelum 21:15. Masukkan waktu bangun dan minit untuk terlelap anda sendiri di atas untuk melihat waktu anda.',
    },
    {
      question: 'Adakah kitaran tidur benar-benar 90 minit?',
      answer:
        'Lebih kurang. NHLBI menyatakan kitaran bermula semula setiap 80 hingga 100 minit, biasanya dengan empat hingga enam kitaran semalam, dan tidur nyenyak lebih kerap pada awal malam manakala tidur REM kemudiannya. Jadi 90 minit ialah angka bulat, dan mengira kitaran bukan pengganti tempoh yang disyorkan.',
    },
    {
      question: 'Mengapa tiada waktu untuk bayi dan kanak-kanak kecil?',
      answer:
        'Cadangan AASM untuk kanak-kanak bawah 6 tahun diberikan setiap 24 jam termasuk tidur siang, jadi ia tidak boleh ditukar kepada satu waktu tidur malam. Untuk bayi bawah 4 bulan, AASM tidak memberikan cadangan, dengan merujuk kepada variasi normal yang luas dan bukti yang terhad.',
    },
    {
      question: 'Bolehkah alat ini membantu insomnia atau tidur yang kurang baik?',
      answer:
        'Tidak. Ia hanya membuat pengiraan aritmetik dengan tempoh yang disyorkan dan waktu yang anda masukkan, dan ia tidak mendiagnosis atau merawat apa-apa. Jika anda mengalami masalah tidur yang berterusan, berbincanglah dengan doktor.',
    },
    {
      question: 'Tidur pukul 11 malam bangun pukul berapa?',
      answer:
        'Pukul 11 malam ialah 23:00. Jika anda sudah terlelap pada 23:00, 7 jam tidur bermakna bangun pada 06:00, 8 jam pada 07:00 dan 9 jam pada 08:00; lima kitaran 90 minit (7 jam 30) ialah 06:30 dan enam kitaran (9 jam) ialah 08:00. Kalkulator mengira dari waktu tidur dan menambah minit untuk terlelap. Dengan 15 minit (nilai permulaan, bukan purata), tidur pada 23:00 memberi 06:15, 07:15 dan 08:15, serta 06:45 dan 08:15 untuk lima dan enam kitaran. AASM mengesyorkan orang dewasa tidur 7 jam atau lebih; waktu ini ialah kiraan, bukan janji tentang perasaan anda.',
    },
    {
      question: 'Tidur pukul 10 malam bangun pukul berapa?',
      answer:
        'Pukul 10 malam ialah 22:00. Jika anda sudah terlelap pada 22:00, 7 jam tidur bermakna bangun pada 05:00, 8 jam pada 06:00 dan 9 jam pada 07:00; lima kitaran 90 minit (7 jam 30) ialah 05:30 dan enam kitaran (9 jam) ialah 07:00. Kalkulator mengira dari waktu tidur dan menambah minit untuk terlelap. Dengan 15 minit (nilai permulaan, bukan purata), tidur pada 22:00 memberi 05:15, 06:15 dan 07:15, serta 05:45 dan 07:15 untuk lima dan enam kitaran. AASM mengesyorkan orang dewasa tidur 7 jam atau lebih; waktu ini ialah kiraan, bukan janji tentang perasaan anda.',
    },
    {
      question: 'Berapa jam tidur yang cukup?',
      answer:
        'AASM dan Sleep Research Society mengesyorkan 7 jam atau lebih setiap malam untuk orang dewasa secara tetap. AASM mengesyorkan 9 hingga 12 jam untuk kanak-kanak berumur 6 hingga 12 tahun dan 8 hingga 10 jam untuk remaja berumur 13 hingga 17 tahun. Keperluan individu berbeza, jadi ini ialah cadangan untuk kumpulan, bukan angka yang sesuai untuk setiap orang.',
    },
    {
      question: 'Kalau tidur sekarang bangun pukul berapa?',
      answer:
        'Tambah 15 minit untuk terlelap (nilai permulaan kalkulator, yang boleh anda ubah dan bukan purata), kemudian 7 jam, 7 jam 30 (5 kitaran 90 minit), 8 jam atau 9 jam (6 kitaran). Contoh: jika sekarang 22:00 dan anda baring ketika ini, anda akan bangun pada 05:15, 05:45, 06:15 atau 07:15. Jika waktu anda lain, atau anda mengambil 0 minit atau nombor lain, masukkan dalam kalkulator di atas. Waktu ini ialah kiraan, bukan janji tentang perasaan anda.',
    },
  ],
};
