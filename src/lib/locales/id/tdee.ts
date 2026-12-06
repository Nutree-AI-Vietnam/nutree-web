import type { TDEE_COPY } from '../../tdee-content';

// id: translation of the English source. See docs/adding-a-language.md.
export const tdee: (typeof TDEE_COPY)['ja'] = {
    metaTitle: 'Kalkulator TDEE: kalori harian & anggaran mingguan | Nutree',
    metaDescription:
      'Hitung TDEE dan BMR Anda dengan persamaan Mifflin-St Jeor. Masukkan usia, tinggi, berat, dan aktivitas untuk kalori harian, anggaran mingguan, dan protein.',
    h1: 'Kalkulator TDEE',
    intro: 'Masukkan beberapa data untuk memperkirakan TDEE Anda (energi yang digunakan tubuh dalam sehari), target kalori sesuai tujuan Anda, dan anggaran kalori untuk seminggu.',
    form: {
      legend: 'Data Anda',
      units: 'Satuan',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Jenis kelamin',
      male: 'Laki-laki',
      female: 'Perempuan',
      age: 'Usia',
      years: 'tahun',
      height: 'Tinggi badan',
      weight: 'Berat badan',
      activity: 'Aktivitas',
      activityOptions: {
        light: { label: 'Kurang aktif atau aktivitas ringan', hint: 'Kerja kantoran, jarang berolahraga' },
        moderate: { label: 'Aktif sedang', hint: 'Pekerjaan konstruksi, atau lari sekitar satu jam sehari' },
        vigorous: { label: 'Sangat aktif', hint: 'Bertani tanpa mesin, atau berenang sekitar dua jam sehari' },
      },
      goal: 'Tujuan',
      goalOptions: { cut: 'Turunkan lemak', recomp: 'Pertahankan atau recomp', bulk: 'Bangun otot' },
      outOfRange: 'Kalkulator ini mencakup usia 18 sampai 80 tahun, tinggi badan 130–220 cm, dan berat badan 35–250 kg.',
    },
    result: {
      title: 'Perkiraan Anda',
      target: 'Kalori harian sesuai tujuan Anda',
      perDay: 'kcal/hari',
      weekly: 'Anggaran kalori untuk seminggu',
      perWeek: 'kcal/minggu',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Sekitar ${low}–${high} kcal dalam rentang aktivitas ini`,
      bmr: 'BMR (energi saat istirahat)',
      protein: 'Protein per hari',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Pengurangan 300 kcal akan berada di bawah BMR Anda atau batas minimum, jadi target ditahan di sana.',
      estimateNote: 'Ini adalah perkiraan, dibulatkan ke 10 kcal. Pantau berat badan Anda selama beberapa minggu lalu sesuaikan.',
    },
    how: {
      title: 'Cara menghitungnya',
      paragraphs: [
        'BMR diperkirakan dengan persamaan Mifflin-St Jeor: 10 × berat badan (kg) + 6,25 × tinggi badan (cm) − 5 × usia, ditambah 5 untuk laki-laki atau dikurangi 161 untuk perempuan.',
        'TDEE adalah BMR dikalikan tingkat aktivitas fisik (PAL). Laporan FAO/WHO/UNU membagi orang dewasa ke dalam tiga rentang: 1,40–1,69, 1,70–1,99, dan 2,00–2,40. Kalkulator ini memakai nilai tengah rentang yang Anda pilih dan menampilkan kedua ujungnya.',
        'Target kalori mengikuti aturan Nutree sendiri: kurangi 300 kcal untuk menurunkan lemak, tambah 300 kcal untuk membangun otot, tanpa perubahan untuk recomp. Target tidak pernah berada di bawah BMR Anda, atau di bawah 1.200 kcal untuk perempuan dan 1.500 kcal untuk laki-laki.',
        'Rentang protein adalah 1,4–2,0 g per kg berat badan per hari, sesuai saran International Society of Sports Nutrition untuk orang yang berlatih.',
        'Anggaran mingguan adalah target harian dikali tujuh. Berat badan mengikuti rata-rata keseimbangan energi selama banyak hari, jadi hari dengan asupan lebih besar bisa diimbangi di hari-hari yang tersisa. Nutree melakukan penyeimbangan ulang itu untuk Anda.',
      ],
    },
    limits: {
      title: 'Hal yang tidak bisa diketahui dari kalkulator ini',
      text: 'Hasilnya bersifat edukatif, bukan nasihat medis. Persamaan ini bisa meleset untuk orang tertentu. Jika Anda sedang hamil, memiliki kondisi medis, pernah mengalami gangguan makan, atau mengonsumsi obat yang memengaruhi berat badan, konsultasikan dengan dokter.',
    },
    sourcesTitle: 'Sumber',
    cta: {
      title: 'Biarkan Nutree yang memantau ini untuk Anda',
      text: 'Nutree menetapkan target sesuai tubuh Anda, mencatat makanan dari foto, dan menyeimbangkan ulang anggaran mingguan Anda saat suatu hari tidak sesuai rencana.',
      button: 'Buat rencana saya',
    },
  };
