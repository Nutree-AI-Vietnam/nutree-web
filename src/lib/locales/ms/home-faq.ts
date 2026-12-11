import type { HOME_FAQ_CONTENT } from '../../home-faq-content';

// ms: translation of the English source. See docs/adding-a-language.md.
export const homeFaq: (typeof HOME_FAQ_CONTENT)['ja'] = {
    eyebrow: 'Soalan lazim',
    title: 'Cara pengimbas kalori AI berfungsi dalam kehidupan harian',
    subtitle: 'Jawapan terus tentang imbasan gambar makanan, carian kod bar, pengimbangan semula kalori mingguan dan penyegerakan peranti boleh pakai.',
    allFaqLabel: 'Baca semua Soalan Lazim',
    toolsHubLabel: 'Terokai kalkulator TDEE & kalori',
    items: [
      {
        question: 'Bagaimanakah pengimbas kalori gambar AI Nutree menganggarkan sesuatu hidangan?',
        answer:
          'Ambil gambar pinggan anda dan Nutree akan memecahkan hidangan itu kepada bahan-bahan individu, lalu menganggarkan kalori, protein, karbohidrat, lemak dan mikronutrien utama. Anda boleh melaraskan gandaan saiz hidangan atau mengedit mana-mana bahan sebelum merekodnya.',
      },
      {
        question: 'Bolehkah saya mengimbas kod bar dan label pemakanan, atau merekod melalui suara dan teks?',
        answer:
          'Boleh. Selain imbasan gambar makanan, Nutree membaca kod bar pada makanan berbungkus, mentafsir label pemakanan bercetak, menerima penerangan suara atau teks biasa, dan menyediakan carian terus dalam pangkalan data makanan.',
      },
      {
        question: 'Apa yang berlaku apabila satu makan malam melebihi sasaran kalori harian saya?',
        answer:
          'Nutree menjejak bajet kalori mingguan dan bukannya menghukum satu-satu hari. Sasaran protein anda kekal tetap manakala karbohidrat dan lemak diimbangi semula secara beransur-ansur pada baki hari dalam minggu itu, dan semakan setiap Isnin melaraskan sasaran mengikut trend anda.',
      },
      {
        question: 'Adakah Nutree menyokong masakan antarabangsa serta Apple Health atau Health Connect?',
        answer:
          'Ya. Nutree mengenali masakan harian di rumah, hidangan Vietnam dan hidangan antarabangsa dalam 16 bahasa, serta menyegerakkan langkah dan aktiviti senaman dengan Apple Health dan Android Health Connect.',
      },
    ],
  };
