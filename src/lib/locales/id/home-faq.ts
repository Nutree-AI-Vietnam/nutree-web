import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// id: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['ja'] = {
    eyebrow: 'Pertanyaan yang sering diajukan',
    title: 'Cara kerja pemindai kalori AI dalam keseharian',
    subtitle: 'Jawaban lugas seputar pemindaian foto makanan, pencarian barcode, penyeimbangan kalori mingguan, dan sinkronisasi perangkat wearable.',
    allFaqLabel: 'Baca semua FAQ',
    toolsHubLabel: 'Jelajahi kalkulator TDEE & kalori',
    items: [
      {
        question: 'Bagaimana pemindai kalori foto AI Nutree memperkirakan sebuah makanan?',
        answer:
          'Ambil foto piring Anda, dan Nutree akan memecah makanan menjadi bahan-bahan tersendiri, lalu memperkirakan kalori, protein, karbohidrat, lemak, dan mikronutrien utama. Anda bisa menyesuaikan pengali porsi atau mengedit bahan apa pun sebelum mencatatnya.',
      },
      {
        question: 'Bisakah saya memindai barcode, label nilai gizi, atau mencatat lewat suara dan teks?',
        answer:
          'Bisa. Selain memindai foto makanan, Nutree membaca barcode produk kemasan, mengurai label nilai gizi tercetak, menerima deskripsi alami lewat suara atau teks, dan menyediakan pencarian langsung di database makanan.',
      },
      {
        question: 'Apa yang terjadi jika satu kali makan malam melebihi target kalori harian saya?',
        answer:
          'Nutree melacak anggaran kalori mingguan, bukan menghukum satu hari tertentu. Target protein Anda tetap, sementara karbohidrat dan lemak diseimbangkan kembali secara perlahan di sisa hari dalam minggu itu, dengan check-in setiap Senin yang menyesuaikan target dengan tren Anda.',
      },
      {
        question: 'Apakah Nutree mendukung masakan internasional serta Apple Health atau Health Connect?',
        answer:
          'Ya. Nutree mengenali masakan rumahan sehari-hari, hidangan Vietnam, dan makanan internasional dalam 16 bahasa, serta menyinkronkan langkah dan aktivitas olahraga dengan Apple Health dan Android Health Connect.',
      },
    ],
  };
