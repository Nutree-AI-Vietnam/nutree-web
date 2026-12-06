import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_MS: CalorieDeficitCopy = {
  metaTitle: 'Kalkulator defisit kalori: sasaran ikut kadar | Nutree',
  metaDescription:
    'Anggarkan kalori penyelenggaraan anda dan defisit harian untuk kadar 0.25 hingga 1 kg seminggu, dengan pengambilan terendah yang ditunjukkan dan sumbernya.',
  h1: 'Kalkulator defisit kalori',
  intro:
    'Masukkan butiran anda dan pilih kadar untuk melihat anggaran kalori penyelenggaraan anda, defisit harian bagi kadar itu dan sasaran harian yang terhasil, berserta panduan umum di sebaliknya dan hadnya.',
  form: {
    legend: 'Butiran anda',
    pace: 'Kadar',
    paceOption: (amount, unit) => `${amount} ${unit} seminggu`,
    outOfRange: 'Alat ini untuk orang dewasa berumur 18 hingga 80 tahun, tinggi 130–220 cm dan berat 35–250 kg.',
  },
  result: {
    title: 'Keputusan anda',
    maintenance: 'Anggaran penyelenggaraan',
    deficit: 'Defisit harian bagi kadar ini',
    target: 'Sasaran harian',
    below: 'Di bawah penyelenggaraan',
    perDay: 'kcal/hari',
    belowValue: (percent) => `${percent}%`,
    floorTitle: 'Pengambilan terendah yang ditunjukkan',
    floorText: (floor, sex) =>
      `Pada kadar ini, sasaran akan jatuh di bawah ${floor} kcal sehari, iaitu pengambilan terendah yang diberikan oleh Harvard Health Publishing bagi ${
        sex === 'female' ? 'wanita' : 'lelaki'
      } tanpa pengawasan profesional kesihatan. Oleh itu, alat ini menunjukkan had minimum tersebut, bukan cadangan: kadar yang anda pilih terlalu pantas untuk saiz badan anda.`,
    slowerPace: (pace) => `Kadar yang lebih perlahan, ${pace}, akan mengekalkan sasaran pada atau di atas had minimum.`,
    noPaceFits:
      'Malah kadar paling perlahan di sini akan jatuh di bawah had minimum. Sila berbincang dengan doktor atau pakar dietetik berdaftar.',
    fastNote:
      'Kadar ini lebih pantas daripada 1 hingga 2 paun (kira-kira 0.45–0.9 kg) seminggu yang digambarkan oleh CDC sebagai beransur-ansur dan stabil.',
    adaptNote:
      'Penurunan berat badan sebenar berlaku lebih perlahan daripada ramalan panduan umum ini: apabila berat anda turun, tubuh menyesuaikan diri dan menggunakan kurang tenaga, jadi defisit yang sama mengurangkan lebih sedikit dari semasa ke semasa.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Kalori penyelenggaraan ialah tenaga rehat anda daripada persamaan Mifflin–St Jeor (dibina daripada ukuran 498 orang dewasa) didarab dengan nilai tengah julat FAO/WHO/UNU bagi tahap aktiviti anda. Ia ialah angka yang sama seperti dalam kalkulator TDEE.',
      'Lemak badan dianggap mengandungi kira-kira 7,700 kcal setiap kilogram, iaitu bentuk metrik bagi panduan umum “3,500 kcal setiap paun”. Defisit harian ialah kadar didarab 7,700, dibahagi dengan tujuh hari. Contohnya, 0.5 kg seminggu ialah 0.5 × 7,700 ÷ 7 = 550 kcal sehari.',
      'Harvard Health Publishing menyatakan pengambilan tidak sepatutnya jatuh di bawah 1,200 kcal sehari bagi wanita atau 1,500 kcal bagi lelaki, kecuali di bawah pengawasan profesional kesihatan. Jika sasaran harian lebih rendah, alat ini menunjukkan had minimum tersebut dan bukannya sasaran, menyatakan bahawa kadar itu terlalu pantas untuk saiz badan anda dan mencadangkan kadar yang lebih perlahan.',
      'Untuk membaca keputusan: sasaran harian ialah penyelenggaraan tolak defisit, dan peratusan menunjukkan sejauh mana ia di bawah penyelenggaraan. CDC menggambarkan kira-kira 1 hingga 2 paun (0.45–0.9 kg) seminggu sebagai kadar yang beransur-ansur dan stabil, dan orang yang menurunkan berat badan pada kadar itu lebih berkemungkinan mengekalkannya; pilihan 1 kg lebih pantas daripada julat itu dan ditandakan.',
      'Panduan umum ini ialah penyederhanaan. Hall dan rakan-rakan (2011) menunjukkan bahawa ia mengabaikan cara tubuh menyesuaikan diri dengan penurunan berat badan, dan tindak balas terhadap perubahan pengambilan adalah perlahan, dengan separuh masa kira-kira setahun, jadi penurunan sebenar lebih rendah daripada yang dicadangkan oleh pengiraan.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Setiap angka ialah anggaran. Kalori penyelenggaraan berbeza antara individu, tahap aktiviti ialah julat yang luas, dan panduan umum 7,700 kcal tidak menggambarkan cara tubuh sebenar bertindak balas sepanjang minggu dan bulan. Alat ini untuk orang dewasa; ia tidak sesuai untuk kanak-kanak dan remaja, wanita hamil atau menyusu, atau orang yang mempunyai masalah kesihatan. Keputusan ini ialah maklumat umum, bukan nasihat perubatan, diagnosis atau pelan, dan ia tidak memberitahu bahawa anda perlu menurunkan berat badan. Dapatkan nasihat doktor atau pakar dietetik berdaftar sebelum anda mengurangkan kalori, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapa besar defisit kalori bagi kadar 0.5 kg seminggu?',
      answer:
        'Berdasarkan panduan umum bahawa satu kilogram lemak badan mengandungi kira-kira 7,700 kcal, 0.5 kg seminggu ialah defisit 0.5 × 7,700 ÷ 7 = 550 kcal sehari. Kalkulator ini membundarkan setiap angka kepada 10 kcal terdekat.',
    },
    {
      question: 'Mengapa penurunan berat badan saya lebih perlahan daripada yang dinyatakan kalkulator?',
      answer:
        'Kerana peraturan 7,700 kcal setiap kilogram mengabaikan penyesuaian tubuh. Apabila berat turun, tubuh menggunakan kurang tenaga, dan Hall dan rakan-rakan (2011) mendapati tindak balas terhadap perubahan pengambilan adalah perlahan, dengan separuh masa kira-kira setahun. Anggap kadar ini sebagai anggaran atas, bukan janji.',
    },
    {
      question: 'Berapakah jumlah kalori terendah yang patut saya makan?',
      answer:
        'Harvard Health Publishing menyatakan pengambilan tidak sepatutnya jatuh di bawah 1,200 kcal sehari bagi wanita atau 1,500 kcal bagi lelaki, kecuali di bawah pengawasan profesional kesihatan. Alat ini tidak sekali-kali menunjukkan sasaran di bawah had minimum tersebut.',
    },
    {
      question: 'Berapa pantas dianggap terlalu pantas?',
      answer:
        'CDC menggambarkan kira-kira 1 hingga 2 paun (0.45–0.9 kg) seminggu sebagai kadar yang beransur-ansur dan stabil, dan menyatakan orang yang menurunkan berat badan pada kadar itu lebih berkemungkinan mengekalkannya. Alat ini menandakan pilihan 1 kg seminggu sebagai lebih pantas daripada julat itu, dan menandakan sebarang kadar yang akan membawa anda di bawah had minimum.',
    },
    {
      question: 'Sejauh manakah ketepatan angka penyelenggaraan?',
      answer:
        'Ia ialah anggaran daripada persamaan Mifflin–St Jeor dan julat aktiviti biasa, jadi keperluan sebenar anda boleh berbeza. Jika berat anda kekal stabil selama beberapa minggu, kalori yang anda makan dalam tempoh itu ialah panduan yang lebih baik untuk penyelenggaraan anda sendiri.',
    },
  ],
};
