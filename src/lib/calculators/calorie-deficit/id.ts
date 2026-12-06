import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_ID: CalorieDeficitCopy = {
  metaTitle: 'Kalkulator defisit kalori: target harian per laju | Nutree',
  metaDescription:
    'Perkirakan kalori pemeliharaan dan defisit harian untuk laju 0,25 sampai 1 kg per minggu, dengan asupan terendah yang ditampilkan alat ini dan sumbernya.',
  h1: 'Kalkulator defisit kalori',
  intro:
    'Masukkan data Anda dan pilih laju penurunan untuk melihat perkiraan kalori pemeliharaan, defisit harian untuk laju tersebut, dan target harian yang tersisa, beserta patokan umum di baliknya dan batasannya.',
  form: {
    legend: 'Data Anda',
    pace: 'Laju',
    paceOption: (amount, unit) => `${amount} ${unit} per minggu`,
    outOfRange: 'Alat ini untuk orang dewasa berusia 18 sampai 80 tahun, dengan tinggi 130–220 cm dan berat 35–250 kg.',
  },
  result: {
    title: 'Hasil Anda',
    maintenance: 'Perkiraan kalori pemeliharaan',
    deficit: 'Defisit harian untuk laju ini',
    target: 'Target harian',
    below: 'Di bawah pemeliharaan',
    perDay: 'kcal/hari',
    belowValue: (percent) => `${percent}%`,
    floorTitle: 'Asupan terendah yang ditampilkan',
    floorText: (floor, sex) =>
      `Dengan laju ini, target akan turun di bawah ${floor} kcal per hari, asupan terendah yang disebutkan Harvard Health Publishing untuk ${
        sex === 'female' ? 'perempuan' : 'laki-laki'
      } di luar pengawasan tenaga kesehatan. Jadi alat ini menampilkan batas bawah tersebut, bukan rekomendasi: laju yang Anda pilih terlalu cepat untuk ukuran tubuh Anda.`,
    slowerPace: (pace) => `Laju yang lebih lambat, ${pace}, akan menjaga target tetap di atas atau sama dengan batas bawah.`,
    noPaceFits:
      'Bahkan laju paling lambat di sini pun akan turun di bawah batas bawah. Silakan bicarakan dengan dokter atau ahli gizi terdaftar.',
    fastNote:
      'Laju ini lebih cepat daripada 1 sampai 2 pon (sekitar 0,45–0,9 kg) per minggu yang disebut CDC sebagai bertahap dan stabil.',
    adaptNote:
      'Penurunan berat badan yang nyata berjalan lebih lambat daripada perkiraan patokan umum ini: saat berat badan turun, tubuh beradaptasi dan menggunakan lebih sedikit energi, sehingga defisit yang sama mengurangi lebih sedikit seiring waktu.',
  },
  how: {
    title: 'Cara menghitungnya',
    paragraphs: [
      'Kalori pemeliharaan adalah energi istirahat Anda dari persamaan Mifflin–St Jeor (disusun dari pengukuran 498 orang dewasa) dikalikan nilai tengah rentang FAO/WHO/UNU untuk tingkat aktivitas Anda. Angkanya sama dengan yang ada di kalkulator TDEE.',
      'Lemak tubuh dianggap menyimpan sekitar 7.700 kcal per kilogram, bentuk metrik dari patokan umum “3.500 kcal per pon”. Defisit harian adalah laju dikali 7.700, dibagi tujuh hari. Contohnya, 0,5 kg per minggu adalah 0,5 × 7.700 ÷ 7 = 550 kcal per hari.',
      'Harvard Health Publishing menyatakan bahwa asupan sebaiknya tidak turun di bawah 1.200 kcal per hari untuk perempuan atau 1.500 kcal untuk laki-laki, kecuali di bawah pengawasan tenaga kesehatan. Jika target harian lebih rendah dari itu, alat ini menampilkan batas bawah tersebut sebagai ganti target, menyatakan bahwa laju terlalu cepat untuk ukuran tubuh Anda, dan menyarankan laju yang lebih lambat.',
      'Cara membaca hasilnya: target harian adalah kalori pemeliharaan dikurangi defisit, dan persentasenya menunjukkan seberapa jauh di bawah pemeliharaan. CDC menyebut sekitar 1 sampai 2 pon (0,45–0,9 kg) per minggu sebagai laju yang bertahap dan stabil, dan orang yang menurunkan berat badan dengan laju itu lebih mungkin mempertahankannya; pilihan 1 kg lebih cepat dari rentang tersebut dan diberi tanda.',
      'Patokan umum ini adalah penyederhanaan. Hall dan rekan-rekannya (2011) menunjukkan bahwa patokan ini mengabaikan cara tubuh beradaptasi terhadap penurunan berat badan, dan bahwa respons terhadap perubahan asupan berjalan lambat, dengan waktu paruh sekitar satu tahun, sehingga penurunan sebenarnya lebih kecil daripada yang ditunjukkan perhitungan.',
    ],
  },
  limits: {
    title: 'Batasan kalkulator ini',
    text: 'Setiap angka adalah perkiraan. Kalori pemeliharaan berbeda-beda pada setiap orang, tingkat aktivitas adalah rentang yang luas, dan patokan umum 7.700 kcal tidak menggambarkan bagaimana tubuh yang sebenarnya merespons selama berminggu-minggu dan berbulan-bulan. Alat ini untuk orang dewasa; tidak cocok untuk anak-anak dan remaja, ibu hamil atau menyusui, atau orang dengan kondisi medis. Hasilnya adalah informasi umum, bukan nasihat medis, diagnosis, atau rencana, dan tidak menyatakan bahwa Anda harus menurunkan berat badan. Konsultasikan dengan dokter atau ahli gizi terdaftar sebelum Anda mengurangi kalori, terutama jika Anda sedang hamil, berusia di bawah 18 tahun, memiliki kondisi medis, atau pernah mengalami gangguan makan.',
  },
  faqTitle: 'Pertanyaan yang sering diajukan',
  faq: [
    {
      question: 'Seberapa besar defisit kalori untuk laju 0,5 kg per minggu?',
      answer:
        'Berdasarkan patokan umum bahwa satu kilogram lemak tubuh menyimpan sekitar 7.700 kcal, 0,5 kg per minggu berarti defisit 0,5 × 7.700 ÷ 7 = 550 kcal per hari. Kalkulator ini membulatkan setiap angka ke 10 kcal terdekat.',
    },
    {
      question: 'Mengapa penurunan berat badan saya lebih lambat daripada kata kalkulator?',
      answer:
        'Karena aturan 7.700 kcal per kilogram mengabaikan adaptasi tubuh. Saat berat badan turun, tubuh menggunakan lebih sedikit energi, dan Hall dan rekan-rekannya (2011) menemukan bahwa respons terhadap perubahan asupan berjalan lambat, dengan waktu paruh sekitar satu tahun. Anggap laju ini sebagai perkiraan batas atas, bukan janji.',
    },
    {
      question: 'Berapa jumlah kalori terendah yang sebaiknya saya makan?',
      answer:
        'Harvard Health Publishing menyatakan bahwa asupan sebaiknya tidak turun di bawah 1.200 kcal per hari untuk perempuan atau 1.500 kcal untuk laki-laki, kecuali di bawah pengawasan tenaga kesehatan. Alat ini tidak pernah menampilkan target di bawah batas tersebut.',
    },
    {
      question: 'Seberapa cepat yang terlalu cepat?',
      answer:
        'CDC menyebut sekitar 1 sampai 2 pon (0,45–0,9 kg) per minggu sebagai laju yang bertahap dan stabil, dan menyatakan bahwa orang yang menurunkan berat badan dengan laju itu lebih mungkin mempertahankannya. Alat ini menandai pilihan 1 kg per minggu sebagai lebih cepat dari rentang tersebut, dan menandai laju apa pun yang akan membawa Anda di bawah batas bawah.',
    },
    {
      question: 'Seberapa akurat angka kalori pemeliharaannya?',
      answer:
        'Angka ini adalah perkiraan dari persamaan Mifflin–St Jeor dan rentang aktivitas yang umum, sehingga kebutuhan Anda yang sebenarnya bisa berbeda. Jika berat badan Anda tetap stabil selama beberapa minggu, kalori yang Anda makan selama waktu itu adalah panduan yang lebih baik untuk kalori pemeliharaan Anda sendiri.',
    },
  ],
};
