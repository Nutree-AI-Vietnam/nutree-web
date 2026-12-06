import { referencesWithSupports } from '../../../app/(vi)/research/research-content';
import type { IntlPagesContent } from '../types';

export const research: IntlPagesContent['research'] = {
  title: 'Sains & Sumber | Nutree',
  description:
    'Perkiraan nutrisi Nutree mengikuti makalah tertinjau sejawat, rujukan kesehatan masyarakat, dan aturan produk. Halaman ini memuat sumber, rumus, dan batasannya.',
  copy: {
    eyebrow: 'Transparansi bukti',
    title: 'Sains & Sumber',
    summary:
      'Perkiraan nutrisi Nutree mengikuti makalah yang telah ditinjau sejawat, rujukan kesehatan masyarakat, dan aturan produk yang terdokumentasi. Halaman ini menunjukkan sumber, rumus, dan batasannya.',
    reviewed: 'Terakhir ditinjau: 29 Agustus 2026',
    contents: 'Di halaman ini',
    methodology: 'Cara Nutree memperkirakan target',
    sequence: [
      { title: 'Profil', detail: 'Anda memberikan data profil yang digunakan untuk perkiraan.' },
      { title: 'Perkiraan BMR', detail: 'Nutree memperkirakan pengeluaran energi saat istirahat; Nutree tidak mengukur metabolisme.' },
      { title: 'Dasar aktivitas', detail: 'Pengali pekerjaan/aktivitas membentuk nilai dasar. Gerakan yang dicatat ditangani secara terpisah.' },
      { title: 'Penyesuaian tujuan', detail: 'Aplikasi menerapkan aturan produk khusus tujuan pada perkiraan tersebut.' },
      { title: 'Alokasi makro', detail: 'Aturan protein dan lemak ditetapkan lebih dulu; sisa kalori target diberikan kepada karbohidrat.' },
      { title: 'Redistribusi mingguan', detail: 'Hari-hari sebelumnya yang sudah dicatat dapat menaikkan atau menurunkan target berikutnya. Besok tidak kembali ke rencana harian awal.' },
    ],
    sections: [
      {
        id: 'estimates',
        title: 'Perkiraan, bukan pengukuran',
        paragraphs: [
          'Jika persentase lemak tubuh tidak tersedia, Nutree menggunakan persamaan Mifflin–St Jeor. Jika tersedia, Nutree menggunakan perhitungan Katch–McArdle dari massa tubuh tanpa lemak sebagai perkiraan alternatif. Tidak satu pun hasilnya merupakan pengukuran langsung metabolisme, dan Nutree tidak mengklaim bahwa salah satu cara lebih akurat untuk setiap orang.',
          'Nilai dasar juga menggunakan pengali pekerjaan/aktivitas untuk aktivitas di luar olahraga. Gerakan yang Anda catat dihitung secara terpisah, alih-alih menaikkan nilai dasar tersebut.',
        ],
      },
      {
        id: 'macros',
        title: 'Makro dan tampilan kalori',
        paragraphs: [
          'Nutree memulai target makro dengan aturan protein berdasarkan berat badan, menerapkan aturan lemak, lalu memberikan sisa kalori target kepada karbohidrat. Literatur gizi olahraga yang telah dipublikasikan memberikan konteks yang berguna untuk protein dan karbohidrat, tetapi tidak memvalidasi setiap ambang batas atau keluaran produk.',
          'Kalori dari mesin nutrisi diturunkan dari gram makro setelah pembulatan satu desimal. Kalori ini adalah perkiraan dan bisa berbeda dari label makanan, database, dan pengukuran laboratorium.',
        ],
      },
      {
        id: 'weekly',
        title: 'Adaptasi mingguan',
        paragraphs: [
          'Perubahan berat badan mengikuti rata-rata ketidakseimbangan energi selama berhari-hari dan berminggu-minggu, bukan satu hari yang sempurna. Karena itu, Nutree menggunakan anggaran kalori mingguan. Makan lebih sedikit di awal minggu dapat menaikkan target harian berikutnya; makan lebih banyak dapat menurunkannya. Besok tidak kembali ke rencana harian awal.',
          'Uji coba pola makan mingguan yang tidak merata pada orang dewasa dengan kelebihan berat badan menunjukkan penurunan berat badan yang serupa dengan pola makan harian yang rata. Uji coba tersebut tidak menguji aturan pembagian sisa kalori Nutree. Nutree menjaga protein tetap, menyesuaikan karbohidrat dan lemak dalam batas aplikasi, dan dapat menerapkan batas bawah berbasis BMR. Itu adalah pengaman produk, bukan perawatan klinis atau protokol carb cycling.',
        ],
      },
      {
        id: 'bmi',
        title: 'Konteks dan batasan BMI',
        paragraphs: [
          'BMI adalah ukuran skrining dan klasifikasi berdasarkan berat terhadap tinggi badan. BMI bukan diagnosis atau ukuran langsung lemak tubuh.',
          'Interpretasinya dapat berbeda menurut komposisi tubuh, usia, kehamilan, populasi, dan konteks klinis. Gunakan BMI sebagai salah satu bagian konteks, bukan kesimpulan kesehatan individu.',
        ],
      },
    ],
    detailsTitle: 'Detail perhitungan: aturan produk Nutree',
    details: [
      'Perhitungan TDEE lengkap menerapkan penyesuaian tujuan sebesar −300 kcal untuk cutting, +300 kcal untuk bulking, dan 0 kcal untuk recomp.',
      'Perhitungan TDEE lengkap tidak akan menetapkan target di bawah perkiraan BMR atau batas minimum aplikasi berdasarkan jenis kelamin: 1.200 kcal untuk profil perempuan dan 1.500 kcal untuk profil laki-laki.',
      'Batas protein, lemak, dan karbohidrat, batas perubahan harian, serta batas bawah BMR sebesar 85% dari target harian standar adalah pengaman implementasi. Semua itu bukan resep klinis dan tidak divalidasi oleh bukti untuk setiap pengguna.',
    ],
    detailsNote: 'Nilai-nilai ini menggambarkan perilaku aplikasi saat ini dan dapat berubah. Nilai ini tidak boleh dibaca sebagai nasihat medis.',
    referencesTitle: 'Sumber',
    referencesIntro:
      'Sumber-sumber resmi ini memberikan konteks untuk klaim terbatas di atas. Sumber ini tidak memvalidasi setiap aturan produk Nutree.',
    references: referencesWithSupports({
      who: 'Konteks skrining dan klasifikasi BMI; BMI bukan diagnosis atau ukuran langsung lemak tubuh.',
      yepes: 'Konteks untuk alat survei ukuran tubuh secara visual; tidak menjadikan BMI atau perkiraan berbasis gambar sebagai alat diagnosis.',
      mifflin: 'Konteks untuk persamaan prediktif Mifflin–St Jeor.',
      hall: 'Konteks bahwa perubahan berat badan mengikuti rata-rata ketidakseimbangan energi dari waktu ke waktu, bukan satu hari yang sempurna. Tidak memvalidasi aturan pembagian sisa kalori atau batas harian Nutree.',
      morton: 'Konteks asupan protein; tidak memvalidasi setiap aturan makro Nutree.',
      kerksick: 'Konteks gizi olahraga secara luas, bukan validasi target Nutree yang tepat.',
      helms: 'Konteks untuk laju penurunan lemak mingguan yang konservatif (sekitar 0,5–1% berat badan) dan penetapan protein lebih dulu, dengan sisa kalori dari karbohidrat dan lemak. Tidak memvalidasi redistribusi sisa kalori Nutree atau batas harian yang tepat.',
      harvie: 'Konteks bahwa pola makan mingguan yang tidak merata dapat menghasilkan penurunan berat badan yang serupa dengan pola makan harian yang rata pada orang dewasa dengan kelebihan berat badan. Tidak menguji redistribusi sisa kalori Nutree.',
      burke: 'Konteks karbohidrat untuk latihan dan kompetisi.',
      trexler: 'Konteks komponen TDEE dan adaptasi metabolik; bukan validasi redistribusi Nutree.',
    }),
    disclaimerTitle: 'Penafian medis',
    disclaimer:
      'Hasil Nutree adalah perkiraan edukatif, bukan nasihat medis, diagnosis, atau rencana perawatan. Bicarakan dengan tenaga kesehatan yang berkualifikasi untuk kondisi medis, kehamilan, riwayat gangguan makan, kebutuhan terkait obat, atau jika Anda memerlukan target di bawah batas bawah yang ditampilkan di aplikasi.',
    sourceLink: 'Buka sumber',
  },
};
