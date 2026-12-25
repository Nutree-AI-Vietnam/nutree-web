import type { TdeeGuide, TdeeReferenceRow } from './tdee-content';
import { calculateTdee, type Sex } from './tdee';

function referenceRow(sex: Sex, heightCm: number, weightKg: number): TdeeReferenceRow {
  const light = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'light',
    goal: 'cut',
  });
  const moderate = calculateTdee({
    sex,
    age: 30,
    heightCm,
    weightKg,
    activity: 'moderate',
    goal: 'recomp',
  });
  if (!light || !moderate) {
    throw new Error(`TDEE reference row out of range: ${sex} ${weightKg} kg`);
  }
  return {
    weightKg,
    bmr: light.bmr,
    tdeeLight: light.tdee,
    cut: light.target,
    tdeeModerate: moderate.tdee,
    proteinLow: light.proteinLow,
    proteinHigh: light.proteinHigh,
  };
}

const FEMALE_WEIGHTS = [45, 50, 55, 60, 65] as const;
const MALE_WEIGHTS = [55, 60, 70, 80, 90] as const;

function femaleRows(): TdeeReferenceRow[] {
  return FEMALE_WEIGHTS.map((weightKg) => referenceRow('female', 160, weightKg));
}

function maleRows(): TdeeReferenceRow[] {
  return MALE_WEIGHTS.map((weightKg) => referenceRow('male', 170, weightKg));
}

/**
 * Indonesian explainer. Worked-example figures and every reference-table cell come from
 * `calculateTdee` (nearest 10 kcal), written with a dot for thousands and a comma for decimals.
 */
export const TDEE_ID_GUIDE: TdeeGuide = {
  meaningTitle: 'Apa itu TDEE?',
  meaning:
    'TDEE adalah total energi yang tubuh pakai dalam sehari, termasuk saat istirahat dan saat bergerak. Kalkulator TDEE Indonesia di halaman ini memperkirakan angka itu dari BMR rumus Mifflin-St Jeor, dikali nilai tengah kelompok PAL FAO/WHO/UNU. Hasil dibulatkan ke 10 kcal dan hanya membantu merencanakan makan, bukan diagnosis.',
  activityTitle: 'Tabel faktor aktivitas (PAL)',
  activityIntro:
    'Faktor aktivitas PAL menunjukkan berapa kali TDEE lebih tinggi daripada BMR. Nutree memakai tiga kelompok FAO/WHO/UNU: nilai tengah 1,55, 1,85, atau 2,20 dikali BMR, lalu menampilkan rentang dari kedua ujung kelompok. Pilih kelompok yang paling dekat dengan minggu Anda, bukan hanya satu sesi olahraga.',
  activityHeaders: {
    level: 'Tingkat di halaman ini',
    band: 'Kelompok PAL',
    midpoint: 'Nilai tengah yang dipakai',
    examples: 'Contoh kegiatan',
  },
  activityRows: [
    {
      level: 'Kurang aktif atau aktivitas ringan',
      band: '1,40–1,69',
      midpoint: '1,55',
      examples: 'Kerja kantoran, jarang olahraga, atau hanya jalan kaki ringan sepanjang minggu',
    },
    {
      level: 'Aktif sedang',
      band: '1,70–1,99',
      midpoint: '1,85',
      examples: 'Pekerjaan konstruksi, banyak berdiri, atau lari sekitar satu jam setiap hari',
    },
    {
      level: 'Sangat aktif',
      band: '2,00–2,40',
      midpoint: '2,20',
      examples: 'Bertani tanpa mesin, kerja fisik seharian, atau berenang sekitar dua jam setiap hari',
    },
  ],
  activityNote:
    '1,55, 1,85, dan 2,20 adalah nilai tengah tiga kelompok, dibulatkan dua angka di belakang koma: (1,40 + 1,69) / 2 = 1,545, (1,70 + 1,99) / 2 = 1,845, dan (2,00 + 2,40) / 2 = 2,20. Halaman ini tidak memakai kumpulan faktor aktivitas lain.',
  exampleTitle: 'Contoh hitung TDEE untuk perempuan dan laki-laki',
  example: [
    'Dua contoh di bawah memakai hitungan yang sama dengan alat di atas, dibulatkan ke 10 kcal. Perempuan 30 tahun, 160 cm, 58 kg dan laki-laki 30 tahun, 170 cm, 70 kg, sama-sama aktivitas ringan PAL 1,55 dan tujuan turunkan lemak, masing-masing punya TDEE sekitar 1.970 dan 2.510 kcal. Setelah dikurangi 300 kcal, targetnya 1.670 dan 2.210 kcal per hari.',
    'Perempuan 30 tahun, 160 cm, 58 kg, aktivitas ringan (PAL 1,55, tujuan turunkan lemak): untuk perempuan, Mifflin-St Jeor adalah 10 × berat (kg) + 6,25 × tinggi (cm) − 5 × usia − 161, yaitu 10 × 58 + 6,25 × 160 − 5 × 30 − 161 = 1.269 kcal. Halaman membulatkan energi ke 10 kcal, jadi BMR tampil 1.270 kcal. Nilai tengah kelompok ringan 1,55, dan 1.269 × 1,55 = 1.966,95, tampil TDEE 1.970 kcal (sekitar 1.780–2.140 kcal). Target turunkan lemak (−300 kcal) = 1.670 kcal/hari; anggaran minggu = 11.690 kcal/minggu; protein = 81–116 g/hari.',
    'Laki-laki 30 tahun, 170 cm, 70 kg, aktivitas ringan (PAL 1,55, tujuan turunkan lemak): untuk laki-laki, Mifflin-St Jeor menambah 5, bukan mengurangi 161, yaitu 10 × 70 + 6,25 × 170 − 5 × 30 + 5 = 1.617,5 kcal. BMR tampil 1.620 kcal. 1.617,5 × 1,55 = 2.507,125, tampil TDEE 2.510 kcal (sekitar 2.260–2.730 kcal). Target turunkan lemak (−300 kcal) = 2.210 kcal/hari; anggaran minggu = 15.470 kcal/minggu; protein = 98–140 g/hari. Langkah 300 kcal adalah kesepakatan Nutree, bukan angka dari Mifflin-St Jeor atau FAO/WHO/UNU, dan bukan saran medis.',
  ],
  referenceTables: {
    headingId: 'tabel-tdee-rujukan',
    title: 'Tabel TDEE rujukan',
    intro:
      'Tabel di bawah menahan usia 30 dan aktivitas ringan PAL 1,55, lalu mengubah berat badan. Perempuan tinggi 160 cm dari 45 sampai 65 kg; laki-laki tinggi 170 cm dari 55 sampai 90 kg. Setiap sel diambil dari hitungan alat yang sama: BMR, TDEE ringan, target turunkan lemak dikurangi 300 kcal, TDEE sedang PAL 1,85, dan rentang protein yang disarankan.',
    note: 'Setiap sel adalah perkiraan, dibulatkan ke 10 kcal. Protein adalah 1,4–2,0 g per kg berat badan. Masukkan ukuran Anda di alat di atas untuk hasil yang sesuai tubuh Anda.',
    headers: {
      weight: 'Berat badan',
      bmr: 'BMR',
      tdeeLight: 'TDEE ringan (PAL 1,55)',
      cut: 'Turunkan lemak (−300 kcal)',
      tdeeModerate: 'TDEE sedang (PAL 1,85)',
      protein: 'Protein saran (g/hari)',
    },
    tables: [
      {
        caption: 'Perempuan (30 tahun, 160 cm)',
        sex: 'female',
        age: 30,
        heightCm: 160,
        rows: femaleRows(),
      },
      {
        caption: 'Laki-laki (30 tahun, 170 cm)',
        sex: 'male',
        age: 30,
        heightCm: 170,
        rows: maleRows(),
      },
    ],
  },
  useTitle: 'Cara memakai TDEE untuk menurunkan, menjaga, atau menambah otot',
  use: [
    'Untuk menurunkan lemak, kurangi 300 kcal dari TDEE, tetapi jangan di bawah BMR atau 1.200 kcal untuk perempuan dan 1.500 kcal untuk laki-laki. Menjaga berat atau recomp berarti makan setara TDEE. Menambah otot berarti menambah 300 kcal. Pantau berat 2–3 minggu, lalu sesuaikan menurut tren, bukan satu pagi.',
    'Langkah 300 kcal antara TDEE dan target turunkan lemak atau bangun otot adalah kesepakatan Nutree, bukan aturan medis. Menjaga berat atau recomp menahan target sama dengan TDEE. Angka-angka ini untuk memahami hitungan. Jika Anda sedang hamil, punya kondisi medis, punya riwayat gangguan makan, atau memakai obat yang memengaruhi berat badan, tanyakan dokter.',
  ],
  faqTitle: 'Pertanyaan umum tentang kalkulator TDEE',
  faqIntro:
    'Jawaban di bawah menjelaskan beda TDEE dan BMR, mengapa turunkan lemak mengurangi 300 kcal, mengapa tidak makan di bawah lantai kalori, mengapa halaman memakai tiga kelompok PAL, dan mengapa berat badan naik-turun tiap hari. Semua angka cocok dengan alat di halaman ini dan hanya untuk edukasi.',
  faq: [
    {
      question: 'Apa itu kalkulator TDEE Indonesia?',
      answer:
        'Kalkulator TDEE Indonesia di halaman ini memperkirakan energi harian dari usia, tinggi, berat, jenis kelamin, dan aktivitas. Hasilnya BMR, TDEE, target kalori sesuai tujuan, anggaran minggu, dan rentang protein. Angka dibulatkan ke 10 kcal dan hanya untuk merencanakan makan.',
    },
    {
      question: 'Bagaimana cara menghitung TDEE?',
      answer:
        'Cara menghitung TDEE di halaman ini: hitung BMR dengan Mifflin-St Jeor, lalu kalikan nilai tengah kelompok PAL yang Anda pilih. Contoh perempuan 30 tahun, 160 cm, 58 kg, aktivitas ringan: BMR 1.269 kcal tampil 1.270, dan 1.269 × 1,55 tampil TDEE 1.970 kcal.',
    },
    {
      question: 'Apa bedanya TDEE dan BMR?',
      answer:
        'BMR adalah perkiraan energi saat istirahat, sebelum aktivitas dihitung. TDEE sama dengan BMR dikali faktor PAL, jadi di halaman ini TDEE selalu lebih tinggi daripada BMR. Nilai tengah terendah yang dipakai adalah 1,55.',
    },
    {
      question: 'Untuk menurunkan berat badan, berapa kalori yang dikurangi dari TDEE?',
      answer:
        'Nutree memakai langkah 300 kcal: target turunkan lemak sama dengan TDEE dikurangi 300 kcal. Ini kesepakatan Nutree, bukan angka dari Mifflin-St Jeor atau FAO/WHO/UNU. Jika hasilnya di bawah BMR atau di bawah 1.200 kcal untuk perempuan dan 1.500 kcal untuk laki-laki, alat menahan target di lantai itu.',
    },
    {
      question: 'Mengapa Nutree memakai 3 kelompok PAL (1,55 / 1,85 / 2,20), bukan 5 tingkat 1,2–1,9?',
      answer:
        'Laporan FAO/WHO/UNU tahun 2004 membagi orang dewasa ke tiga kelompok PAL: 1,40–1,69, 1,70–1,99, dan 2,00–2,40. Alat memakai nilai tengah 1,55, 1,85, dan 2,20, dibulatkan dua angka di belakang koma. Lima tingkat 1,2–1,9 adalah skala lain; halaman ini tidak memakai skala itu.',
    },
    {
      question: 'Apakah rumus TDEE berbeda untuk laki-laki dan perempuan?',
      answer:
        'Bentuk rumusnya sama. Konstantanya berbeda: tambah 5 untuk laki-laki dan kurang 161 untuk perempuan, menurut Mifflin-St Jeor (1990). Usia, tinggi, berat, dan kelompok aktivitas berlaku sama. Lantai kalori saat turunkan lemak juga berbeda: 1.200 kcal untuk perempuan dan 1.500 kcal untuk laki-laki.',
    },
    {
      question: 'Mengapa berat badan tetap naik-turun meski makan sesuai TDEE?',
      answer:
        'Berat badan berubah karena air, garam, glikogen, dan pencernaan, bukan hanya kalori dalam satu hari. TDEE di halaman ini adalah perkiraan yang dibulatkan 10 kcal dan bisa meleset untuk satu orang. Lihat tren 2–3 minggu, bukan satu kali timbang di pagi hari.',
    },
  ],
  nextTitle: 'Langkah berikutnya',
  next: {
    before: 'Bagi target kalori menjadi protein, karbohidrat, dan lemak dengan ',
    macro: 'kalkulator makro',
    between: ', atau ambil rentang protein menurut berat badan dengan ',
    protein: 'kalkulator protein',
    after: '. Untuk melihat defisit menurut laju penurunan, buka ',
    banking: 'kalkulator defisit kalori',
    end: '.',
    bmiBefore: ' Jika Anda ingin melihat kategori berat menurut tinggi, buka ',
    bmi: 'kalkulator BMI',
    bmiAfter: '.',
  },
};

/**
 * Malay explainer. Worked-example figures and every reference-table cell come from
 * `calculateTdee` (nearest 10 kcal), written with a comma for thousands and a dot for decimals.
 */
export const TDEE_MS_GUIDE: TdeeGuide = {
  meaningTitle: 'Apakah TDEE?',
  meaning:
    'TDEE ialah jumlah tenaga yang tubuh guna dalam sehari, termasuk semasa rehat dan semasa bergerak. Kalkulator TDEE Malaysia di halaman ini menganggarkan angka itu daripada BMR formula Mifflin-St Jeor, didarab nilai tengah kumpulan PAL FAO/WHO/UNU. Hasil dibundarkan kepada 10 kcal dan hanya membantu merancang makan, bukan diagnosis.',
  activityTitle: 'Jadual faktor aktiviti (PAL)',
  activityIntro:
    'Faktor aktiviti PAL menunjukkan berapa kali TDEE lebih tinggi daripada BMR. Nutree menggunakan tiga kumpulan FAO/WHO/UNU: nilai tengah 1.55, 1.85 atau 2.20 didarab BMR, kemudian menunjukkan julat daripada kedua-dua hujung kumpulan. Pilih kumpulan yang paling hampir dengan minggu anda, bukan hanya satu sesi senaman.',
  activityHeaders: {
    level: 'Tahap di halaman ini',
    band: 'Kumpulan PAL',
    midpoint: 'Nilai tengah yang digunakan',
    examples: 'Contoh rutin',
  },
  activityRows: [
    {
      level: 'Tidak aktif atau aktif ringan',
      band: '1.40–1.69',
      midpoint: '1.55',
      examples: 'Kerja pejabat, kurang bersenam, atau hanya berjalan ringan sepanjang minggu',
    },
    {
      level: 'Aktif sederhana',
      band: '1.70–1.99',
      midpoint: '1.85',
      examples: 'Kerja pembinaan, banyak berdiri, atau berlari kira-kira sejam setiap hari',
    },
    {
      level: 'Sangat aktif',
      band: '2.00–2.40',
      midpoint: '2.20',
      examples: 'Kerja ladang tanpa jentera, kerja fizikal sepanjang hari, atau berenang kira-kira dua jam sehari',
    },
  ],
  activityNote:
    '1.55, 1.85 dan 2.20 ialah nilai tengah tiga kumpulan, dibundarkan kepada dua titik perpuluhan: (1.40 + 1.69) / 2 = 1.545, (1.70 + 1.99) / 2 = 1.845 dan (2.00 + 2.40) / 2 = 2.20. Halaman ini tidak menggunakan set faktor aktiviti yang lain.',
  exampleTitle: 'Contoh kira TDEE untuk perempuan dan lelaki',
  example: [
    'Dua contoh di bawah menggunakan kiraan yang sama dengan alat di atas, dibundarkan kepada 10 kcal. Perempuan 30 tahun, 160 cm, 58 kg dan lelaki 30 tahun, 170 cm, 70 kg, kedua-duanya aktif ringan PAL 1.55 dan matlamat kurangkan lemak, masing-masing mempunyai TDEE kira-kira 1,970 dan 2,510 kcal. Selepas ditolak 300 kcal, sasaran menjadi 1,670 dan 2,210 kcal sehari.',
    'Perempuan 30 tahun, 160 cm, 58 kg, aktif ringan (PAL 1.55, matlamat kurangkan lemak): untuk perempuan, Mifflin-St Jeor ialah 10 × berat (kg) + 6.25 × tinggi (cm) − 5 × umur − 161, iaitu 10 × 58 + 6.25 × 160 − 5 × 30 − 161 = 1,269 kcal. Halaman membundarkan tenaga kepada 10 kcal, jadi BMR dipaparkan 1,270 kcal. Nilai tengah kumpulan ringan 1.55, dan 1,269 × 1.55 = 1,966.95, dipaparkan TDEE 1,970 kcal (kira-kira 1,780–2,140 kcal). Sasaran kurangkan lemak (−300 kcal) = 1,670 kcal/hari; bajet minggu = 11,690 kcal/minggu; protein = 81–116 g/hari.',
    'Lelaki 30 tahun, 170 cm, 70 kg, aktif ringan (PAL 1.55, matlamat kurangkan lemak): untuk lelaki, Mifflin-St Jeor menambah 5, bukan menolak 161, iaitu 10 × 70 + 6.25 × 170 − 5 × 30 + 5 = 1,617.5 kcal. BMR dipaparkan 1,620 kcal. 1,617.5 × 1.55 = 2,507.125, dipaparkan TDEE 2,510 kcal (kira-kira 2,260–2,730 kcal). Sasaran kurangkan lemak (−300 kcal) = 2,210 kcal/hari; bajet minggu = 15,470 kcal/minggu; protein = 98–140 g/hari. Langkah 300 kcal ialah konvensyen Nutree, bukan angka daripada Mifflin-St Jeor atau FAO/WHO/UNU, dan bukan nasihat perubatan.',
  ],
  referenceTables: {
    headingId: 'jadual-tdee-rujukan',
    title: 'Jadual TDEE rujukan',
    intro:
      'Jadual di bawah mengekalkan umur 30 dan aktif ringan PAL 1.55, kemudian menukar berat badan. Perempuan tinggi 160 cm dari 45 hingga 65 kg; lelaki tinggi 170 cm dari 55 hingga 90 kg. Setiap sel diambil daripada kiraan alat yang sama: BMR, TDEE ringan, sasaran kurangkan lemak ditolak 300 kcal, TDEE sederhana PAL 1.85 dan julat protein yang dicadangkan.',
    note: 'Setiap sel ialah anggaran, dibundarkan kepada 10 kcal. Protein ialah 1.4–2.0 g bagi setiap kg berat badan. Masukkan ukuran anda dalam alat di atas untuk keputusan yang sepadan dengan tubuh anda.',
    headers: {
      weight: 'Berat badan',
      bmr: 'BMR',
      tdeeLight: 'TDEE ringan (PAL 1.55)',
      cut: 'Kurangkan lemak (−300 kcal)',
      tdeeModerate: 'TDEE sederhana (PAL 1.85)',
      protein: 'Protein dicadangkan (g/hari)',
    },
    tables: [
      {
        caption: 'Perempuan (30 tahun, 160 cm)',
        sex: 'female',
        age: 30,
        heightCm: 160,
        rows: femaleRows(),
      },
      {
        caption: 'Lelaki (30 tahun, 170 cm)',
        sex: 'male',
        age: 30,
        heightCm: 170,
        rows: maleRows(),
      },
    ],
  },
  useTitle: 'Cara guna TDEE untuk turun berat, kekal atau bina otot',
  use: [
    'Untuk kurangkan lemak, tolak 300 kcal daripada TDEE, tetapi jangan di bawah BMR atau 1,200 kcal untuk perempuan dan 1,500 kcal untuk lelaki. Kekalkan berat atau recomp bermaksud makan sama dengan TDEE. Bina otot bermaksud tambah 300 kcal. Jejak berat 2–3 minggu, kemudian laraskan mengikut tren, bukan satu pagi.',
    'Langkah 300 kcal antara TDEE dan sasaran kurangkan lemak atau bina otot ialah konvensyen Nutree, bukan peraturan perubatan. Kekalkan berat atau recomp mengekalkan sasaran sama dengan TDEE. Angka ini untuk memahami kiraan. Jika anda hamil, mempunyai masalah kesihatan, sejarah gangguan pemakanan atau mengambil ubat yang menjejaskan berat badan, dapatkan nasihat doktor.',
  ],
  faqTitle: 'Soalan lazim tentang kalkulator TDEE',
  faqIntro:
    'Jawapan di bawah menerangkan beza TDEE dan BMR, mengapa kurangkan lemak menolak 300 kcal, mengapa tidak makan di bawah lantai kalori, mengapa halaman menggunakan tiga kumpulan PAL, dan mengapa berat badan turun naik setiap hari. Semua angka sepadan dengan alat di halaman ini dan hanya untuk pendidikan.',
  faq: [
    {
      question: 'Apakah kalkulator TDEE Malaysia?',
      answer:
        'Kalkulator TDEE Malaysia di halaman ini menganggarkan tenaga harian daripada umur, tinggi, berat, jantina dan aktiviti. Hasilnya BMR, TDEE, sasaran kalori mengikut matlamat, bajet minggu dan julat protein. Angka dibundarkan kepada 10 kcal dan hanya untuk merancang makan.',
    },
    {
      question: 'Bagaimana cara kira TDEE?',
      answer:
        'Cara kira TDEE di halaman ini: kira BMR dengan Mifflin-St Jeor, kemudian darab nilai tengah kumpulan PAL yang anda pilih. Contoh perempuan 30 tahun, 160 cm, 58 kg, aktif ringan: BMR 1,269 kcal dipaparkan 1,270, dan 1,269 × 1.55 dipaparkan TDEE 1,970 kcal.',
    },
    {
      question: 'Apakah beza TDEE dan BMR?',
      answer:
        'BMR ialah anggaran tenaga semasa rehat, sebelum aktiviti dikira. TDEE ialah BMR didarab faktor PAL, jadi di halaman ini TDEE sentiasa lebih tinggi daripada BMR. Nilai tengah terendah yang digunakan ialah 1.55.',
    },
    {
      question: 'Untuk turun berat, berapa kalori perlu ditolak daripada TDEE?',
      answer:
        'Nutree menggunakan langkah 300 kcal: sasaran kurangkan lemak ialah TDEE ditolak 300 kcal. Ini konvensyen Nutree, bukan angka daripada Mifflin-St Jeor atau FAO/WHO/UNU. Jika hasilnya di bawah BMR atau di bawah 1,200 kcal untuk perempuan dan 1,500 kcal untuk lelaki, alat mengekalkan sasaran pada lantai itu.',
    },
    {
      question: 'Mengapa Nutree menggunakan 3 kumpulan PAL (1.55 / 1.85 / 2.20), bukan 5 tahap 1.2–1.9?',
      answer:
        'Laporan FAO/WHO/UNU tahun 2004 membahagikan orang dewasa kepada tiga kumpulan PAL: 1.40–1.69, 1.70–1.99 dan 2.00–2.40. Alat menggunakan nilai tengah 1.55, 1.85 dan 2.20, dibundarkan kepada dua titik perpuluhan. Lima tahap 1.2–1.9 ialah skala lain; halaman ini tidak menggunakan skala itu.',
    },
    {
      question: 'Adakah formula TDEE berbeza untuk lelaki dan perempuan?',
      answer:
        'Bentuk formulanya sama. Pemalarnya berbeza: tambah 5 untuk lelaki dan tolak 161 untuk perempuan, menurut Mifflin-St Jeor (1990). Umur, tinggi, berat dan kumpulan aktiviti digunakan dengan cara yang sama. Lantai kalori semasa kurangkan lemak juga berbeza: 1,200 kcal untuk perempuan dan 1,500 kcal untuk lelaki.',
    },
    {
      question: 'Mengapa berat badan masih turun naik walaupun makan mengikut TDEE?',
      answer:
        'Berat badan berubah kerana air, garam, glikogen dan pencernaan, bukan hanya kalori dalam satu hari. TDEE di halaman ini ialah anggaran yang dibundarkan 10 kcal dan mungkin tersasar bagi seseorang. Lihat tren 2–3 minggu, bukan satu kali timbang pada waktu pagi.',
    },
  ],
  nextTitle: 'Langkah seterusnya',
  next: {
    before: 'Bahagikan sasaran kalori kepada protein, karbohidrat dan lemak dengan ',
    macro: 'kalkulator makro',
    between: ', atau ambil julat protein mengikut berat badan dengan ',
    protein: 'kalkulator protein',
    after: '. Untuk melihat defisit mengikut kadar penurunan, buka ',
    banking: 'kalkulator defisit kalori',
    end: '.',
    bmiBefore: ' Jika anda mahu melihat kategori berat mengikut tinggi, buka ',
    bmi: 'kalkulator BMI',
    bmiAfter: '.',
  },
};

/**
 * Thai explainer. Worked-example figures and every reference-table cell come from
 * `calculateTdee` (nearest 10 kcal), written with a comma for thousands and a dot for decimals.
 */
export const TDEE_TH_GUIDE: TdeeGuide = {
  meaningTitle: 'TDEE คืออะไร',
  meaning:
    'TDEE คือพลังงานทั้งหมดที่ร่างกายใช้ในหนึ่งวัน ทั้งตอนพักและตอนเคลื่อนไหว หน้านี้ประมาณค่าจาก BMR ตามสมการ Mifflin-St Jeor แล้วคูณค่ากลางของช่วง PAL ตาม FAO/WHO/UNU ผลลัพธ์ปัดเป็นหลัก 10 kcal และใช้วางแผนการกินเท่านั้น ไม่ใช่การวินิจฉัย',
  activityTitle: 'ตารางตัวคูณกิจกรรม (PAL)',
  activityIntro:
    'ตัวคูณกิจกรรม PAL บอกว่า TDEE สูงกว่า BMR กี่เท่า Nutree ใช้ 3 ช่วงของ FAO/WHO/UNU คือค่ากลาง 1.55, 1.85 หรือ 2.20 คูณ BMR และแสดงช่วงจากทั้งสองปลาย ควรเลือกช่วงที่ใกล้กับทั้งสัปดาห์ของคุณ ไม่ใช่แค่วันที่ออกกำลังกายวันเดียว',
  activityHeaders: {
    level: 'ระดับในหน้านี้',
    band: 'ช่วง PAL',
    midpoint: 'ค่ากลางที่ใช้คำนวณ',
    examples: 'ตัวอย่างในชีวิตประจำวัน',
  },
  activityRows: [
    {
      level: 'นั่งเป็นส่วนใหญ่หรือเคลื่อนไหวเล็กน้อย',
      band: '1.40–1.69',
      midpoint: '1.55',
      examples: 'งานออฟฟิศ ออกกำลังกายน้อย หรือเดินเบา ๆ เป็นหลักทั้งสัปดาห์',
    },
    {
      level: 'เคลื่อนไหวปานกลาง',
      band: '1.70–1.99',
      midpoint: '1.85',
      examples: 'งานก่อสร้าง ยืนมาก หรือวิ่งประมาณวันละ 1 ชั่วโมง',
    },
    {
      level: 'เคลื่อนไหวมาก',
      band: '2.00–2.40',
      midpoint: '2.20',
      examples: 'งานเกษตรที่ไม่ใช้เครื่องจักร ใช้แรงทั้งวัน หรือว่ายน้ำประมาณวันละ 2 ชั่วโมง',
    },
  ],
  activityNote:
    '1.55, 1.85 และ 2.20 คือค่ากลางของ 3 ช่วง ปัดเป็นทศนิยม 2 ตำแหน่ง: (1.40 + 1.69) / 2 = 1.545, (1.70 + 1.99) / 2 = 1.845 และ (2.00 + 2.40) / 2 = 2.20 หน้านี้ไม่ใช้ชุดตัวคูณกิจกรรมแบบอื่น',
  exampleTitle: 'ตัวอย่างคำนวณ TDEE ของผู้หญิงและผู้ชาย',
  example: [
    'ตัวอย่างด้านล่างใช้วิธีคิดเดียวกับเครื่องคำนวณ และปัดเป็นหลัก 10 kcal ผู้หญิงอายุ 30 ปี สูง 160 ซม. หนัก 58 กก. และผู้ชายอายุ 30 ปี สูง 170 ซม. หนัก 70 กก. เคลื่อนไหวเล็กน้อย PAL 1.55 เป้าลดไขมัน ได้ TDEE ประมาณ 1,970 และ 2,510 kcal ลบ 300 kcal แล้วเหลือ 1,670 และ 2,210 kcal ต่อวัน',
    'ผู้หญิงอายุ 30 ปี สูง 160 ซม. หนัก 58 กก. เคลื่อนไหวเล็กน้อย (PAL 1.55 เป้าลดไขมัน): สูตรผู้หญิงคือ 10 × น้ำหนัก (กก.) + 6.25 × ส่วนสูง (ซม.) − 5 × อายุ − 161 คือ 10 × 58 + 6.25 × 160 − 5 × 30 − 161 = 1,269 kcal หน้านี้ปัดพลังงานเป็นหลัก 10 kcal จึงแสดง BMR 1,270 kcal ค่ากลางช่วงเบาคือ 1.55 และ 1,269 × 1.55 = 1,966.95 แสดง TDEE 1,970 kcal (ประมาณ 1,780–2,140 kcal) เป้าลดไขมัน (−300 kcal) = 1,670 kcal/วัน งบสัปดาห์ = 11,690 kcal/สัปดาห์ โปรตีน = 81–116 ก./วัน',
    'ผู้ชายอายุ 30 ปี สูง 170 ซม. หนัก 70 กก. เคลื่อนไหวเล็กน้อย (PAL 1.55 เป้าลดไขมัน): สูตรผู้ชายบวก 5 แทนการลบ 161 คือ 10 × 70 + 6.25 × 170 − 5 × 30 + 5 = 1,617.5 kcal แสดง BMR 1,620 kcal และ 1,617.5 × 1.55 = 2,507.125 แสดง TDEE 2,510 kcal (ประมาณ 2,260–2,730 kcal) เป้าลดไขมัน (−300 kcal) = 2,210 kcal/วัน งบสัปดาห์ = 15,470 kcal/สัปดาห์ โปรตีน = 98–140 ก./วัน ขั้น 300 kcal เป็นข้อตกลงของ Nutree ไม่ใช่ตัวเลขจาก Mifflin-St Jeor หรือ FAO/WHO/UNU และไม่ใช่คำแนะนำทางการแพทย์',
  ],
  referenceTables: {
    headingId: 'tarang-tdee',
    title: 'ตาราง TDEE อ้างอิง',
    intro:
      'ตารางด้านล่างคงอายุ 30 ปีและ PAL 1.55 แล้วเปลี่ยนเฉพาะน้ำหนัก ผู้หญิงสูง 160 ซม. น้ำหนัก 45 ถึง 65 กก. ผู้ชายสูง 170 ซม. น้ำหนัก 55 ถึง 90 กก. ทุกช่องมาจากเครื่องคำนวณ คือ BMR, TDEE ระดับเบา, เป้าลดไขมันลบ 300 kcal, TDEE ระดับปานกลาง PAL 1.85 และช่วงโปรตีนที่แนะนำ',
    note: 'ทุกช่องเป็นค่าประมาณ ปัดเป็นหลัก 10 kcal โปรตีนคือ 1.4–2.0 ก. ต่อน้ำหนักตัว 1 กก. กรอกตัวเลขของคุณในเครื่องคำนวณด้านบนเพื่อดูผลของตัวเอง',
    headers: {
      weight: 'น้ำหนัก',
      bmr: 'BMR',
      tdeeLight: 'TDEE ระดับเบา (PAL 1.55)',
      cut: 'ลดไขมัน (−300 kcal)',
      tdeeModerate: 'TDEE ระดับปานกลาง (PAL 1.85)',
      protein: 'โปรตีนที่แนะนำ (ก./วัน)',
    },
    tables: [
      {
        caption: 'ผู้หญิง (อายุ 30 ปี สูง 160 ซม.)',
        sex: 'female',
        age: 30,
        heightCm: 160,
        rows: femaleRows(),
      },
      {
        caption: 'ผู้ชาย (อายุ 30 ปี สูง 170 ซม.)',
        sex: 'male',
        age: 30,
        heightCm: 170,
        rows: maleRows(),
      },
    ],
  },
  useTitle: 'วิธีใช้ TDEE เพื่อลดน้ำหนัก คงน้ำหนัก หรือเพิ่มกล้ามเนื้อ',
  use: [
    'ถ้าต้องการลดไขมัน ให้ลบ 300 kcal จาก TDEE แต่ไม่ต่ำกว่า BMR หรือ 1,200 kcal สำหรับผู้หญิง และ 1,500 kcal สำหรับผู้ชาย คงน้ำหนักหรือรีคอมป์คือกินเท่ากับ TDEE เพิ่มกล้ามเนื้อคือบวก 300 kcal ติดตามน้ำหนัก 2–3 สัปดาห์ แล้วปรับตามแนวโน้ม ไม่ใช่จากเช้าวันเดียว',
    'ขั้น 300 kcal ระหว่าง TDEE กับเป้าลดไขมันหรือเพิ่มกล้ามเนื้อเป็นข้อตกลงของ Nutree ไม่ใช่กฎทางการแพทย์ คงน้ำหนักหรือรีคอมป์คงเป้าไว้เท่ากับ TDEE ตัวเลขเหล่านี้ใช้ทำความเข้าใจวิธีคิด หากคุณตั้งครรภ์ มีโรคประจำตัว มีประวัติการกินผิดปกติ หรือใช้ยาที่ส่งผลต่อน้ำหนัก ควรปรึกษาแพทย์',
  ],
  faqTitle: 'คำถามที่พบบ่อยเกี่ยวกับการคำนวณ TDEE',
  faqIntro:
    'คำตอบด้านล่างอธิบายว่า TDEE ต่างจาก BMR อย่างไร ทำไมลดไขมันจึงลบ 300 kcal ทำไมไม่ควรกินต่ำกว่าพื้นแคลอรี่ ทำไมหน้านี้ใช้ 3 ช่วง PAL และทำไมน้ำหนักยังขึ้นลงรายวัน ตัวเลขทุกตัวตรงกับเครื่องคำนวณในหน้านี้ และมีไว้เพื่อให้ความรู้เท่านั้น',
  faq: [
    {
      question: 'หาค่า TDEE ได้อย่างไร',
      answer:
        'หาค่า TDEE ในหน้านี้โดยกรอกอายุ ส่วนสูง น้ำหนัก เพศ และระดับกิจกรรม เครื่องคำนวณหา BMR ด้วย Mifflin-St Jeor แล้วคูณค่ากลางของช่วง PAL ที่เลือก ผลลัพธ์ปัดเป็นหลัก 10 kcal และใช้วางแผนการกินเท่านั้น',
    },
    {
      question: 'คำนวณ TDEE ลดน้ำหนักอย่างไร',
      answer:
        'คำนวณ TDEE ลดน้ำหนักโดยหา TDEE ก่อน แล้วลบ 300 kcal ตามข้อตกลงของ Nutree ตัวอย่างผู้หญิงอายุ 30 ปี สูง 160 ซม. หนัก 58 กก. เคลื่อนไหวเล็กน้อย ได้ TDEE 1,970 kcal และเป้าลดไขมัน 1,670 kcal ต่อวัน หากต่ำกว่าพื้น เครื่องคำนวณจะคงเป้าไว้ที่พื้นนั้น',
    },
    {
      question: 'TDEE ต่างจาก BMR อย่างไร',
      answer:
        'BMR คือพลังงานโดยประมาณขณะพัก ก่อนนับการเคลื่อนไหว TDEE คือ BMR คูณตัวคูณ PAL จึงสูงกว่า BMR ในหน้านี้เสมอ ค่ากลางต่ำสุดที่ใช้คือ 1.55',
    },
    {
      question: 'ลดน้ำหนักควรกินน้อยกว่า TDEE วันละกี่แคลอรี่',
      answer:
        'Nutree ใช้ขั้น 300 kcal คือเป้าลดไขมันเท่ากับ TDEE ลบ 300 kcal นี่เป็นข้อตกลงของ Nutree ไม่ใช่ตัวเลขจาก Mifflin-St Jeor หรือ FAO/WHO/UNU หากผลต่ำกว่า BMR หรือต่ำกว่า 1,200 kcal สำหรับผู้หญิง และ 1,500 kcal สำหรับผู้ชาย เครื่องคำนวณจะคงเป้าไว้ที่พื้นนั้น',
    },
    {
      question: 'ทำไม Nutree ใช้ 3 ช่วง PAL (1.55 / 1.85 / 2.20) แทน 5 ระดับ 1.2–1.9',
      answer:
        'รายงาน FAO/WHO/UNU ปี 2004 แบ่งผู้ใหญ่เป็น 3 ช่วง PAL คือ 1.40–1.69, 1.70–1.99 และ 2.00–2.40 เครื่องคำนวณใช้ค่ากลาง 1.55, 1.85 และ 2.20 ปัดเป็นทศนิยม 2 ตำแหน่ง ห้าระดับ 1.2–1.9 เป็นสเกลอื่น หน้านี้ไม่ใช้สเกลนั้น',
    },
    {
      question: 'สูตร TDEE ของผู้ชายกับผู้หญิงต่างกันตรงไหน',
      answer:
        'รูปสมการเหมือนกัน แต่ค่าคงที่ต่างกัน ผู้ชายบวก 5 ผู้หญิงลบ 161 ตาม Mifflin-St Jeor (1990) อายุ ส่วนสูง น้ำหนัก และช่วงกิจกรรมใช้แบบเดียวกัน พื้นแคลอรี่ตอนลดไขมันก็ต่างกัน คือ 1,200 kcal สำหรับผู้หญิง และ 1,500 kcal สำหรับผู้ชาย',
    },
    {
      question: 'ทำไมกินตาม TDEE แล้วน้ำหนักยังขึ้นลงรายวัน',
      answer:
        'น้ำหนักเปลี่ยนตามน้ำ เกลือ ไกลโคเจน และการย่อย ไม่ได้ขึ้นกับแคลอรี่ในวันเดียว TDEE ในหน้านี้เป็นค่าประมาณที่ปัด 10 kcal และอาจคลาดสำหรับแต่ละคน ให้ดูแนวโน้ม 2–3 สัปดาห์ ไม่ใช่การชั่งเช้าวันเดียว',
    },
  ],
  nextTitle: 'ขั้นตอนถัดไป',
  next: {
    before: 'แบ่งเป้าแคลอรี่เป็นโปรตีน คาร์โบไฮเดรต และไขมันด้วย',
    macro: 'เครื่องคำนวณมาโคร',
    between: ' หรือดูช่วงโปรตีนตามน้ำหนักด้วย',
    protein: 'เครื่องคำนวณโปรตีน',
    after: ' หากต้องการดูแคลอรี่ที่ขาดตามความเร็วในการลด ให้เปิด',
    banking: 'เครื่องคำนวณแคลอรี่ขาดดุล',
    end: '',
    bmiBefore: ' หากต้องการดูเกณฑ์น้ำหนักตามส่วนสูง ให้เปิด',
    bmi: 'เครื่องคำนวณ BMI',
    bmiAfter: '',
  },
};
