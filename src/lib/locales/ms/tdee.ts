import type { TDEE_COPY } from '../../tdee-content';

// ms: translation of the English source. See docs/adding-a-language.md.
export const tdee: (typeof TDEE_COPY)['ja'] = {
    metaTitle: 'Kalkulator TDEE: kalori harian dan bajet mingguan | Nutree',
    metaDescription:
      'Kira TDEE dan BMR anda dengan persamaan Mifflin-St Jeor. Masukkan umur, tinggi, berat dan aktiviti untuk kalori harian, bajet mingguan dan protein.',
    h1: 'Kalkulator TDEE',
    intro: 'Masukkan beberapa butiran untuk menganggarkan TDEE anda (tenaga yang digunakan tubuh anda dalam sehari), sasaran kalori untuk matlamat anda dan bajet kalori untuk seminggu.',
    form: {
      legend: 'Butiran anda',
      units: 'Unit',
      metric: 'kg, cm',
      imperial: 'lb, in',
      sex: 'Jantina',
      male: 'Lelaki',
      female: 'Perempuan',
      age: 'Umur',
      years: 'tahun',
      height: 'Tinggi',
      weight: 'Berat',
      activity: 'Aktiviti',
      activityOptions: {
        light: { label: 'Tidak aktif atau aktif ringan', hint: 'Kerja pejabat, kurang bersenam' },
        moderate: { label: 'Aktif sederhana', hint: 'Kerja pembinaan, atau berlari kira-kira sejam sehari' },
        vigorous: { label: 'Sangat aktif', hint: 'Kerja ladang tanpa jentera, atau berenang kira-kira dua jam sehari' },
      },
      goal: 'Matlamat',
      goalOptions: { cut: 'Kurangkan lemak', recomp: 'Kekalkan atau recomp', bulk: 'Bina otot' },
      outOfRange: 'Kalkulator ini meliputi umur 18 hingga 80 tahun, tinggi 130–220 cm dan berat 35–250 kg.',
    },
    result: {
      title: 'Anggaran anda',
      target: 'Kalori harian untuk matlamat anda',
      perDay: 'kcal/hari',
      weekly: 'Bajet kalori untuk seminggu',
      perWeek: 'kcal/minggu',
      tdee: 'TDEE',
      tdeeRange: (low, high) => `Kira-kira ${low}–${high} kcal dalam julat aktiviti ini`,
      bmr: 'BMR (tenaga semasa rehat)',
      protein: 'Protein sehari',
      proteinValue: (low, high) => `${low}–${high} g`,
      floorNote: 'Pengurangan 300 kcal akan jatuh di bawah BMR anda atau had minimum, jadi sasaran dikekalkan pada paras itu.',
      estimateNote: 'Ini ialah anggaran, dibundarkan kepada 10 kcal. Jejak berat badan anda selama beberapa minggu dan laraskan.',
    },
    how: {
      title: 'Cara ia dikira',
      paragraphs: [
        'BMR dianggarkan dengan persamaan Mifflin-St Jeor: 10 × berat (kg) + 6.25 × tinggi (cm) − 5 × umur, tambah 5 untuk lelaki atau tolak 161 untuk perempuan.',
        'TDEE ialah BMR didarab dengan tahap aktiviti fizikal (PAL). Laporan FAO/WHO/UNU membahagikan orang dewasa kepada tiga julat: 1.40–1.69, 1.70–1.99 dan 2.00–2.40. Kalkulator ini menggunakan nilai tengah julat yang anda pilih dan menunjukkan kedua-dua hujungnya.',
        'Sasaran kalori mengikut peraturan Nutree sendiri: kurang 300 kcal untuk mengurangkan lemak, lebih 300 kcal untuk membina otot, tiada perubahan untuk recomp. Ia tidak sekali-kali jatuh di bawah BMR anda, atau di bawah 1,200 kcal untuk wanita dan 1,500 kcal untuk lelaki.',
        'Julat protein ialah 1.4–2.0 g bagi setiap kg berat badan sehari, seperti yang dicadangkan oleh International Society of Sports Nutrition untuk mereka yang berlatih.',
        'Bajet mingguan ialah sasaran harian didarab tujuh. Berat badan mengikut purata imbangan tenaga sepanjang banyak hari, jadi hari makan lebih boleh diimbangi pada hari-hari yang tinggal. Nutree membuat pengimbangan semula itu untuk anda.',
      ],
    },
    limits: {
      title: 'Apa yang kalkulator ini tidak dapat beritahu anda',
      text: 'Keputusan ini bertujuan pendidikan, bukan nasihat perubatan. Persamaan ini mungkin tidak tepat bagi seseorang individu. Jika anda hamil, mempunyai masalah kesihatan, mempunyai sejarah gangguan pemakanan atau mengambil ubat yang menjejaskan berat badan, dapatkan nasihat doktor.',
    },
    sourcesTitle: 'Sumber',
    cta: {
      title: 'Biarkan Nutree menjejak semua ini untuk anda',
      text: 'Nutree menetapkan sasaran untuk tubuh anda, merekod hidangan daripada gambar dan mengimbangi semula bajet mingguan anda apabila sesuatu hari tidak mengikut rancangan.',
      button: 'Bina pelan saya',
    },
  };
