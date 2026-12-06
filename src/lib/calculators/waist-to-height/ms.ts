import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_MS: WaistToHeightCopy = {
  metaTitle: 'Kalkulator nisbah pinggang-tinggi: jalur NICE | Nutree',
  metaDescription:
    'Bahagikan ukuran pinggang dengan tinggi anda untuk melihat nisbah dan jalur NICE-nya, cara mengukur pinggang dan mesej untuk kekal di bawah separuh tinggi.',
  h1: 'Kalkulator nisbah pinggang kepada tinggi',
  intro:
    'Masukkan ukuran pinggang dan tinggi anda dalam unit yang sama untuk mendapatkan nisbah pinggang kepada tinggi anda dan jalur NICE yang berkenaan. Mesej mudah NICE ialah pastikan pinggang anda kurang daripada separuh tinggi anda.',
  form: {
    legend: 'Ukuran anda',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Pinggang',
    height: 'Tinggi',
    measureTitle: 'Cara mengukur pinggang anda (NICE)',
    measureSteps: [
      'Cari bahagian bawah tulang rusuk dan bahagian atas pinggul anda.',
      'Lilitkan pita pengukur di sekeliling pinggang anda di tengah-tengah antara kedua-dua titik ini, iaitu betul-betul di atas pusat.',
      'Hembus nafas secara biasa sebelum mengambil ukuran.',
      'Ukur pinggang dan tinggi anda dalam unit yang sama, kedua-duanya dalam sentimeter atau kedua-duanya dalam inci.',
    ],
    outOfRange: 'Alat ini untuk orang dewasa dengan ukuran pinggang 40–250 cm (16–98 in) dan tinggi 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Keputusan anda',
    ratio: 'Nisbah pinggang kepada tinggi',
    band: 'Jalur NICE',
    bands: {
      below: { label: 'Bawah 0.4', text: 'NICE tidak memberikan jalur untuk nisbah di bawah 0.4.' },
      healthy: {
        label: 'Adipositi pusat sihat (0.4 hingga 0.49)',
        text: 'NICE menggambarkan jalur ini sebagai menunjukkan tiada peningkatan risiko kesihatan.',
      },
      increased: {
        label: 'Adipositi pusat meningkat (0.5 hingga 0.59)',
        text: 'NICE menggambarkan jalur ini sebagai menunjukkan peningkatan risiko kesihatan.',
      },
      high: {
        label: 'Adipositi pusat tinggi (0.6 atau lebih)',
        text: 'NICE menggambarkan jalur ini sebagai menunjukkan risiko kesihatan yang lebih meningkat.',
      },
    },
    message: 'Mesej NICE: cuba pastikan pinggang anda kurang daripada separuh tinggi anda, iaitu nisbah di bawah 0.5.',
    halfHeight: (value, unit) => `Separuh daripada tinggi anda ialah ${value} ${unit}.`,
    appliesTo:
      'NICE menyatakan jalur ini boleh digunakan untuk orang yang mempunyai BMI di bawah 35, bagi kedua-dua jantina dan semua etnik, termasuk orang dewasa yang mempunyai jisim otot tinggi. Alat ini untuk orang dewasa dan tidak mengetahui BMI anda.',
  },
  how: {
    title: 'Cara ia dikira',
    paragraphs: [
      'Nisbah pinggang kepada tinggi ialah ukur lilit pinggang anda dibahagi dengan tinggi anda, kedua-duanya dalam unit yang sama. Contohnya, 96.5 cm ÷ 170 cm = 0.57, dan 38 in ÷ 67 in = 0.57; NICE memberikan kedua-duanya sebagai contoh. Alat ini membundarkan nisbah kepada dua tempat perpuluhan, seperti contoh tersebut.',
      'Garis panduan NICE NG246 (Overweight and obesity management, 2025) mengelaskan adipositi pusat mengikut nisbah ini. Nisbah 0.4 hingga 0.49 ialah adipositi pusat sihat, menunjukkan tiada peningkatan risiko kesihatan. 0.5 hingga 0.59 ialah adipositi pusat meningkat, menunjukkan peningkatan risiko kesihatan. 0.6 atau lebih ialah adipositi pusat tinggi, menunjukkan risiko kesihatan yang lebih meningkat. NICE tidak memberikan jalur di bawah 0.4. Risiko kesihatan yang dinamakannya termasuk diabetes jenis 2, hipertensi dan penyakit kardiovaskular.',
      'NICE menyatakan jalur ini boleh digunakan untuk orang yang mempunyai BMI di bawah 35 bagi kedua-dua jantina dan semua etnik, termasuk orang dewasa yang mempunyai jisim otot tinggi. Ia menasihatkan penggunaan nisbah ini bersama BMI bagi orang dewasa dengan BMI di bawah 35, kerana orang dengan BMI melebihi 35 sentiasa berkemungkinan mempunyai nisbah yang tinggi.',
      'Mesej mudah NICE ialah cuba pastikan pinggang anda kurang daripada separuh tinggi anda, iaitu nisbah di bawah 0.5. Ia juga menggalakkan orang dewasa dengan BMI di bawah 35 mengukur nisbah mereka sendiri, dan mendapatkan nasihat profesional penjagaan kesihatan jika ukuran menunjukkan peningkatan risiko kesihatan.',
      'Untuk mengukur pinggang, NICE menyatakan supaya mencari bahagian bawah tulang rusuk dan bahagian atas pinggul, melilitkan pita pengukur di sekeliling pinggang di tengah-tengah antaranya (betul-betul di atas pusat) dan menghembus nafas secara biasa sebelum mengambil ukuran.',
    ],
  },
  limits: {
    title: 'Had kalkulator ini',
    text: 'Nisbah ini diperoleh daripada dua ukuran dan menggambarkan kedudukan pinggang berbanding tinggi. Ia ialah ukuran adipositi pusat, bukan kecergasan atau kesihatan keseluruhan, dan ia tidak menyatakan apa-apa tentang seseorang selain angka itu. Jalur NICE adalah untuk orang dewasa, dan alat ini tidak mengetahui umur atau BMI anda, jadi pastikan ia terpakai kepada anda. Keputusan ini ialah maklumat umum, bukan nasihat perubatan atau diagnosis. Dapatkan nasihat doktor atau profesional kesihatan lain tentang ukuran anda, terutamanya jika anda hamil, berumur bawah 18 tahun, mempunyai masalah kesihatan atau sejarah gangguan pemakanan.',
  },
  faqTitle: 'Soalan lazim',
  faq: [
    {
      question: 'Berapakah nisbah pinggang kepada tinggi yang sihat?',
      answer:
        'NICE menganggap nisbah 0.4 hingga 0.49 sebagai adipositi pusat sihat, menunjukkan tiada peningkatan risiko kesihatan. Mesej mudahnya ialah pastikan pinggang anda kurang daripada separuh tinggi anda, iaitu nisbah di bawah 0.5.',
    },
    {
      question: 'Adakah jalur yang sama terpakai kepada lelaki dan wanita, dan kepada setiap etnik?',
      answer:
        'NICE menyatakan klasifikasi ini boleh digunakan untuk orang yang mempunyai BMI di bawah 35 bagi kedua-dua jantina dan semua etnik, termasuk orang dewasa yang mempunyai jisim otot tinggi. Jawatankuasanya mendapati nilai potong daripada kajian individu secara umumnya sekitar 0.5 bagi semua etnik dan jantina.',
    },
    {
      question: 'Mengapa nisbah ini digunakan bersama BMI?',
      answer:
        'Jawatankuasa NICE menyatakan bahawa BMI bukan ukuran langsung adipositi pusat dan nisbah pinggang kepada tinggi memberikan anggaran yang lebih tepat, kerana ia menggunakan ukur lilit pinggang. NICE menasihatkan penggunaan kedua-duanya bagi orang dewasa dengan BMI di bawah 35.',
    },
    {
      question: 'Apakah maksud nisbah 0.5 atau lebih?',
      answer:
        'NICE menggambarkan 0.5 hingga 0.59 sebagai menunjukkan peningkatan risiko kesihatan dan 0.6 atau lebih sebagai menunjukkan risiko kesihatan yang lebih meningkat, dan ia menggalakkan orang dengan BMI di bawah 35 mendapatkan nasihat profesional penjagaan kesihatan jika ukuran mereka menunjukkan peningkatan risiko. Alat ini tidak dapat menyatakan maksud sesuatu nisbah untuk anda; doktor boleh.',
    },
    {
      question: 'Di manakah sebenarnya saya perlu mengukur pinggang?',
      answer:
        'Kaedah NICE: cari bahagian bawah tulang rusuk dan bahagian atas pinggul, lilitkan pita pengukur di sekeliling pinggang di tengah-tengah antara kedua-dua titik ini, iaitu betul-betul di atas pusat, dan hembus nafas secara biasa sebelum membaca pita. Ukur tinggi anda dalam unit yang sama.',
    },
  ],
};
