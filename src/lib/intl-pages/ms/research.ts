import { referencesWithSupports } from '../../../app/(vi)/research/research-content';
import type { IntlPagesContent } from '../types';

export const research: IntlPagesContent['research'] = {
  title: 'Sains & Rujukan | Nutree',
  description:
    'Anggaran pemakanan Nutree berasaskan kajian disemak rakan sebaya, rujukan kesihatan awam dan peraturan produk berdokumen. Lihat sumber, formula dan hadnya.',
  copy: {
    eyebrow: 'Ketelusan bukti',
    title: 'Sains & Rujukan',
    summary:
      'Anggaran pemakanan Nutree mengikut kertas kajian yang disemak rakan sebaya, rujukan kesihatan awam dan peraturan produk yang didokumenkan. Halaman ini menunjukkan sumber, formula dan hadnya.',
    reviewed: 'Semakan terakhir: 29 Ogos 2026',
    contents: 'Di halaman ini',
    methodology: 'Cara Nutree menganggarkan sasaran',
    sequence: [
      { title: 'Profil', detail: 'Anda memberikan input profil yang digunakan untuk anggaran.' },
      { title: 'Anggaran BMR', detail: 'Nutree menganggarkan perbelanjaan tenaga semasa rehat; ia tidak mengukur metabolisme.' },
      { title: 'Garis asas aktiviti', detail: 'Pekali pekerjaan/aktiviti membentuk garis asas. Pergerakan yang direkod dikendalikan secara berasingan.' },
      { title: 'Pelarasan matlamat', detail: 'Aplikasi menggunakan peraturan produk khusus matlamat pada anggaran.' },
      { title: 'Peruntukan makro', detail: 'Peraturan protein dan lemak ditetapkan dahulu; baki kalori sasaran diperuntukkan kepada karbohidrat.' },
      { title: 'Pengagihan semula mingguan', detail: 'Hari-hari yang direkod sebelum ini boleh menaikkan atau menurunkan sasaran kemudian. Esok tidak kembali semula ke pelan harian asal.' },
    ],
    sections: [
      {
        id: 'estimates',
        title: 'Anggaran, bukan ukuran',
        paragraphs: [
          'Apabila peratusan lemak badan tidak tersedia, Nutree menggunakan persamaan Mifflin–St Jeor. Apabila ia tersedia, Nutree menggunakan pengiraan Katch–McArdle daripada jisim badan tanpa lemak sebagai anggaran alternatif. Kedua-dua keputusan bukan ukuran langsung metabolisme, dan Nutree tidak mendakwa bahawa satu cabang lebih tepat bagi setiap orang.',
          'Garis asas juga menggunakan pekali pekerjaan/aktiviti untuk aktiviti bukan senaman. Pergerakan yang anda rekod dikreditkan secara berasingan, dan bukannya menaikkan garis asas itu.',
        ],
      },
      {
        id: 'macros',
        title: 'Makro dan paparan kalori',
        paragraphs: [
          'Nutree memulakan sasaran makro dengan peraturan protein berdasarkan berat badan, menggunakan peraturan lemak, kemudian memperuntukkan baki kalori sasaran kepada karbohidrat. Literatur pemakanan sukan yang diterbitkan memberikan konteks berguna untuk protein dan karbohidrat, tetapi ia tidak mengesahkan setiap ambang atau output produk.',
          'Kalori enjin pemakanan diperoleh daripada gram makro selepas pembundaran kepada satu tempat perpuluhan. Ia ialah anggaran dan boleh berbeza daripada label makanan, pangkalan data dan ukuran makmal.',
        ],
      },
      {
        id: 'weekly',
        title: 'Penyesuaian mingguan',
        paragraphs: [
          'Perubahan berat badan mengikut purata ketidakseimbangan tenaga sepanjang beberapa hari dan minggu, bukan satu hari yang sempurna. Oleh itu, Nutree menggunakan bajet kalori mingguan. Makan kurang pada awal minggu boleh menaikkan sasaran harian kemudian; makan lebih boleh menurunkannya. Esok tidak kembali semula ke pelan harian asal.',
          'Ujian corak pemakanan mingguan yang tidak sekata pada orang dewasa yang berlebihan berat badan menunjukkan penurunan berat badan yang serupa dengan diet harian yang sekata. Ujian tersebut tidak menguji peraturan pembahagian baki kalori Nutree. Nutree mengekalkan protein secara tetap, melaraskan karbohidrat dan lemak dalam had aplikasi, dan boleh menggunakan had minimum berasaskan BMR. Ini ialah perlindungan produk, bukan rawatan klinikal atau protokol kitaran karbohidrat.',
        ],
      },
      {
        id: 'bmi',
        title: 'Konteks dan had BMI',
        paragraphs: [
          'BMI ialah ukuran saringan dan klasifikasi berdasarkan berat kepada tinggi. Ia bukan diagnosis atau ukuran langsung lemak badan.',
          'Tafsirannya boleh berbeza mengikut komposisi badan, umur, kehamilan, populasi dan konteks klinikal. Gunakannya sebagai satu bahagian konteks, bukan kesimpulan kesihatan individu.',
        ],
      },
    ],
    detailsTitle: 'Butiran pengiraan: peraturan produk Nutree',
    details: [
      'Laluan TDEE penuh menggunakan pelarasan matlamat −300 kcal untuk turun berat, +300 kcal untuk naik berat dan 0 kcal untuk recomp.',
      'Laluan TDEE penuh tidak akan menetapkan sasaran di bawah anggaran BMR atau minimum mengikut jantina dalam aplikasi: 1,200 kcal untuk profil perempuan dan 1,500 kcal untuk profil lelaki.',
      'Had protein, lemak dan karbohidrat, had perubahan harian, dan had minimum BMR 85% daripada sasaran harian standard ialah perlindungan pelaksanaan. Ia bukan preskripsi klinikal dan tidak disahkan oleh bukti bagi setiap pengguna.',
    ],
    detailsNote: 'Nilai ini menggambarkan tingkah laku aplikasi semasa dan mungkin berubah. Ia tidak sepatutnya dibaca sebagai nasihat perubatan.',
    referencesTitle: 'Sumber',
    referencesIntro:
      'Sumber kanonik ini memberikan konteks untuk dakwaan terhad di atas. Ia tidak mengesahkan setiap peraturan produk Nutree.',
    references: referencesWithSupports({
      who: 'Konteks saringan dan klasifikasi BMI; BMI bukan diagnosis atau ukuran langsung lemak badan.',
      yepes: 'Konteks untuk alat tinjauan saiz badan secara visual; ia tidak menjadikan BMI atau anggaran berasaskan imej sebagai diagnostik.',
      mifflin: 'Konteks untuk persamaan ramalan Mifflin–St Jeor.',
      hall: 'Konteks bahawa perubahan berat badan mengikut purata ketidakseimbangan tenaga dari semasa ke semasa, bukan satu hari yang sempurna. Ia tidak mengesahkan peraturan pembahagian baki kalori atau had harian Nutree.',
      morton: 'Konteks pengambilan protein; ia tidak mengesahkan setiap peraturan makro Nutree.',
      kerksick: 'Konteks pemakanan sukan yang luas, bukan pengesahan sasaran tepat Nutree.',
      helms: 'Konteks untuk kadar penurunan lemak mingguan yang konservatif (kira-kira 0.5–1% berat badan) dan menetapkan protein dahulu, dengan baki kalori daripada karbohidrat dan lemak. Ia tidak mengesahkan pengagihan semula baki kalori atau had harian tepat Nutree.',
      harvie: 'Konteks bahawa corak pemakanan mingguan yang tidak sekata boleh menghasilkan penurunan berat badan yang serupa dengan diet harian yang sekata pada orang dewasa yang berlebihan berat badan. Ia tidak menguji pengagihan semula baki kalori Nutree.',
      burke: 'Konteks karbohidrat untuk latihan dan pertandingan.',
      trexler: 'Konteks komponen TDEE dan penyesuaian metabolik; bukan pengesahan pengagihan semula Nutree.',
    }),
    disclaimerTitle: 'Penafian perubatan',
    disclaimer:
      'Keputusan Nutree ialah anggaran untuk tujuan pendidikan, bukan nasihat perubatan, diagnosis atau pelan rawatan. Berbincanglah dengan profesional penjagaan kesihatan yang bertauliah jika anda mempunyai masalah kesihatan, hamil, mempunyai sejarah gangguan pemakanan, keperluan berkaitan ubat, atau jika anda memerlukan sasaran di bawah had minimum yang ditunjukkan dalam aplikasi.',
    sourceLink: 'Buka sumber',
  },
};
