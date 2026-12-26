import type { LegalPageContent } from '../../legal-content';

export const privacy: LegalPageContent = {
  title: 'Kebijakan Privasi',
  description:
    'Cara Nutree mengumpulkan, menggunakan, membagikan, menyimpan, dan melindungi data pribadi seperti catatan makanan, foto, dan detail akun.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  tableHeaders: ['Penerima', 'Tujuan', 'Data yang Terlibat'],
  effectiveDate: '13 Juli 2026',
  updatedDate: '26 Desember 2026',
  version: '3.0',
  sections: [
    {
      title: 'Pendahuluan',
      body: [
        'Kebijakan ini menjelaskan cara NUTREE AI VIETNAM JOINT STOCK COMPANY ("Nutree" atau "kami") mengumpulkan, menggunakan, membagikan, menyimpan, dan melindungi data pribadi saat Anda menggunakan Nutree.',
        'Kebijakan ini adalah pemberitahuan privasi dan tidak dengan sendirinya merupakan persetujuan atas setiap kegiatan pemrosesan. Jika persetujuan diperlukan, Nutree akan meminta konfirmasi yang terpisah, jelas, dan spesifik untuk tujuan tertentu dari Anda atau orang tua atau wali sah Anda.',
      ],
    },
    {
      title: 'Informasi yang Kami Kumpulkan',
      body: [
        'Data akun dan identitas: nama, email, pengenal masuk, ID pengguna, status akun, dan komunikasi dukungan.',
        'Data usia dan wali: kelompok usia, status kelayakan, informasi kontak orang tua atau wali sah, hubungan, cakupan persetujuan, versi kebijakan, waktu persetujuan, metode verifikasi, dan catatan penarikan jika diperlukan.',
        'Data profil dan terkait kesehatan: tinggi badan, berat badan, tingkat aktivitas, tujuan kesehatan atau nutrisi, preferensi makanan, batasan, riwayat nutrisi, dan data progres.',
        'Data makanan dan konten: foto makanan, catatan makanan, bahan, porsi, cap waktu, kalori, makro, mikronutrien, koreksi, dan catatan yang Anda masukkan.',
        'Data perangkat dan teknis: jenis perangkat, sistem operasi, versi aplikasi, diagnostik, log crash, token notifikasi push, dan peristiwa analitik produk yang terbatas.',
        'Data Apple Health atau platform serupa hanya dikumpulkan setelah Anda mengizinkan akses melalui sistem operasi dan hanya untuk fitur yang Anda pilih untuk digunakan.',
      ],
    },
    {
      title: 'Data Pribadi Sensitif',
      body: [
        'Nutree memproses sebagian data yang dapat dianggap sebagai data pribadi sensitif, termasuk informasi kesehatan, berat badan, tinggi badan, tingkat aktivitas, tujuan kesehatan, riwayat nutrisi, foto makanan, dan data yang disimpulkan dari detail tersebut.',
        'Sebelum memproses data sensitif yang memerlukan persetujuan, Nutree menjelaskan sifat sensitif data tersebut, tujuan penggunaannya, penerima yang terlibat, dan cara menarik persetujuan.',
        'Nutree membatasi akses ke data sensitif, menerapkan pengamanan yang sesuai, dan tidak menggunakan data kesehatan anak untuk iklan perilaku.',
      ],
    },
    {
      title: 'Persetujuan dan Dasar Hukum',
      body: [
        'Nutree memproses data untuk menyediakan layanan, menjaga keamanan, mematuhi kewajiban hukum, menanggapi permintaan, dan mendukung operasional produk yang sah sejauh diizinkan oleh hukum.',
        'Nutree meminta persetujuan terpisah jika diwajibkan untuk data kesehatan, pemrosesan AI dan gambar, impor Apple Health, analitik atau session replay opsional, dan komunikasi pemasaran.',
        'Persetujuan tidak dikumpulkan melalui kotak yang sudah dicentang sebelumnya. Jika Nutree mencatat persetujuan, Nutree menyimpan versi kebijakan yang disetujui, cakupan, waktu, dan metode verifikasi sehingga pilihan tersebut dapat dibuktikan dan kemudian ditarik.',
      ],
    },
    {
      title: 'Cara Kami Menggunakan Informasi',
      body: [
        'Menyediakan analisis foto makanan, pencatatan makanan, perkiraan nutrisi, pelacakan progres, dan saran makanan yang dipersonalisasi.',
        'Membuat dan memelihara akun, mengonfirmasi kelayakan, mengelola alur persetujuan wali, memproses langganan, dan memberikan dukungan.',
        'Meningkatkan keandalan aplikasi, mengukur kinerja fitur, mendiagnosis kesalahan, mencegah penyalahgunaan, dan mematuhi persyaratan hukum dan platform.',
        'Mengirim pesan layanan, pengingat, kabar progres, dan pemasaran opsional hanya jika diizinkan.',
        'Kami tidak menjual data pribadi atau menggunakan data kesehatan, data anak di bawah umur, atau data nutrisi sensitif untuk iklan perilaku.',
      ],
    },
    {
      title: 'Layanan Pihak Ketiga',
      body: [
        'Nutree menggunakan penyedia layanan hanya untuk tujuan yang diperlukan untuk mengoperasikan Aplikasi. Daftar ini harus sesuai dengan SDK produksi, layanan backend, dan pemroses yang benar-benar digunakan.',
      ],
      table: [
        ['Penyedia autentikasi, termasuk Firebase Auth jika diaktifkan', 'Masuk akun dan pengelolaan identitas', 'Email, ID pengguna, pengenal autentikasi'],
        ['Penyedia AI, seperti Gemini, OpenAI, atau penyedia lain yang dikonfigurasi', 'Analisis gambar atau teks makanan', 'Foto makanan, deskripsi makanan, dan konteks nutrisi yang diperlukan untuk permintaan'],
        ['Penyimpanan objek atau hosting gambar, seperti Cloudinary atau penyimpanan cloud', 'Menyimpan foto makanan dan aset terkait', 'Foto makanan, URL gambar, metadata penyimpanan'],
        ['RevenueCat, Apple App Store, Google Play, dan Paddle (merchant of record untuk checkout web Nutree)', 'Pengelolaan langganan dan verifikasi pembelian', 'ID pengguna aplikasi, status pembelian, metadata transaksi'],
        ['PostHog atau penyedia analitik produk', 'Analitik produk; session replay hanya jika diaktifkan dan sah menurut hukum', 'Peristiwa penggunaan, informasi perangkat, data sesi yang disamarkan'],
        ['Sentry atau penyedia pemantauan kesalahan', 'Diagnostik crash dan kesalahan', 'Log crash, informasi perangkat, data diagnostik yang telah dibersihkan'],
        ['Apple Health atau API kesehatan platform', 'Mengimpor data kesehatan/aktivitas yang diizinkan pengguna', 'Hanya jenis data yang disetujui pengguna di layar izin sistem operasi'],
        ['Penyedia makanan, terjemahan, backend, cloud, dan database', 'Validasi makanan, terjemahan, pemrosesan inti, penyimpanan, dan pengiriman', 'Data yang diperlukan untuk fitur yang diminta atau fungsi infrastruktur'],
      ],
    },
    {
      title: 'Pemrosesan AI dan Gambar',
      body: [
        'Saat Anda memindai atau menjelaskan makanan, Nutree dapat mengirim gambar, teks, dan konteks nutrisi yang relevan ke penyedia AI yang dikonfigurasi untuk mengidentifikasi makanan dan memperkirakan nutrisi.',
        'Hasil AI adalah perkiraan. Anda dapat meninjau, mengoreksi, atau menghapus entri makanan di Aplikasi. Nutree tidak menyajikan keluaran AI sebagai nasihat medis. Kalori, makro, dan target harian yang dihitung Nutree dari informasi kesehatan atau nutrisi adalah perkiraan. Semua itu bukan pengukuran klinis dan bukan nasihat medis.',
        'Nutree akan menyelaraskan pengaturan penyedia, kontrak, ketentuan penyimpanan, dan Kebijakan ini. Jika Nutree menggunakan data apa pun untuk pelatihan model di luar penyediaan layanan, Nutree akan meminta persetujuan terpisah jika diwajibkan.',
        'Foto makanan dan log AI hanya disimpan sejauh diperlukan untuk riwayat makan, dukungan, keselamatan, kepatuhan hukum, dan alur penghapusan yang dijelaskan dalam Kebijakan ini.',
      ],
    },
    {
      title: 'Analitik dan Session Replay',
      body: [
        'Nutree dapat menggunakan analitik untuk memahami penggunaan produk dan meningkatkan keandalan. Analitik sebelum persetujuan, jika digunakan, dibatasi pada hal yang diperlukan dan tidak boleh mengidentifikasi pengguna anak.',
        'Session replay dinonaktifkan untuk pengguna di bawah 18 tahun. Untuk semua pengguna, Nutree menyamarkan kolom sensitif, foto makanan, berat badan, tujuan, layar paywall, dan konten sensitif lainnya saat alat replay atau diagnostik digunakan.',
        'Nutree tidak menggunakan data kesehatan, data anak, atau data nutrisi sensitif untuk iklan perilaku, lookalike audience, atau tujuan periklanan serupa.',
      ],
    },
    {
      title: 'Privasi Anak',
      body: [
        'Nutree ditujukan untuk pengguna berusia 16 tahun ke atas. Nutree tidak mengizinkan pengguna di bawah 16 tahun membuat akun atau menggunakan Aplikasi. Menurut hukum Vietnam, orang yang berusia di bawah 16 tahun adalah anak.',
        'Orang tua atau wali sah dapat meminta akses, koreksi, ekspor, pembatasan, atau penghapusan data anak di bawah umur; menarik persetujuan; atau meminta penutupan akun melalui Aplikasi atau di privacy@nutreeai.com.',
        'Jika Nutree mengetahui bahwa pihaknya telah mengumpulkan data dari pengguna di bawah 16 tahun, Nutree akan membatasi atau menghentikan pemrosesan dan menghapus data sesuai hukum yang berlaku.',
        'Untuk pengguna di luar Vietnam, Nutree menerapkan batas usia dan persyaratan persetujuan orang tua setempat. Jika Nutree mengetahui bahwa pihaknya telah mengumpulkan data dari pengguna yang tidak memenuhi syarat tanpa izin yang diperlukan, Nutree akan membatasi atau menghentikan pemrosesan dan menghapus data tersebut sebagaimana diwajibkan oleh hukum yang berlaku.',
      ],
    },
    {
      title: 'Penyimpanan Data',
      body: [
        'Nutree menyimpan data pribadi selama akun Anda aktif dan selama diperlukan untuk menyediakan layanan, mematuhi hukum, menyelesaikan sengketa, menegakkan ketentuan, menjaga keamanan, atau membuktikan riwayat persetujuan.',
        'Saat Anda menghapus akun, Nutree menghapus atau menghilangkan identitas data akun aktif, catatan makanan, dan foto sesuai dengan alur penghapusannya. Cadangan, log keamanan, catatan pembayaran, dan salinan penyedia dapat mengikuti jadwal penyimpanan tersendiri jika diperlukan secara hukum atau teknis.',
        'Catatan persetujuan dapat disimpan jika diperlukan untuk membuktikan bahwa persetujuan telah diperoleh, diubah, atau ditarik.',
      ],
    },
    {
      title: 'Hak Anda',
      body: [
        'Bergantung pada hukum yang berlaku, Anda dapat meminta akses, koreksi, ekspor, pembatasan, penghapusan, keberatan, atau penarikan persetujuan atas data pribadi.',
        'Orang tua atau wali sah dapat menggunakan hak-hak ini atas nama anak setelah Nutree memverifikasi identitas dan kewenangan pemohon.',
        'Anda dapat mengajukan permintaan melalui Aplikasi atau dengan menghubungi privacy@nutreeai.com. Nutree akan menanggapi dalam jangka waktu yang diwajibkan oleh hukum yang berlaku.',
      ],
    },
    {
      title: 'Keamanan Data',
      body: [
        'Nutree menggunakan HTTPS/TLS saat transmisi, kontrol akses, pengamanan dari penyedia, pemantauan, dan kontrol operasional yang dirancang untuk melindungi data pribadi.',
        'Nutree berupaya membatasi data sensitif di log, diagnostik, analitik, dan alur dukungan. Pemantauan kesalahan harus membersihkan email, nilai kesehatan, deskripsi makanan, URL gambar, dan muatan sensitif serupa jika memungkinkan.',
        'Tidak ada sistem yang sepenuhnya aman. Jika suatu insiden data memerlukan pemberitahuan, Nutree akan memberi tahu pengguna, wali, atau regulator yang terdampak sebagaimana diwajibkan oleh hukum yang berlaku.',
      ],
    },
    {
      title: 'Pengguna Internasional dan Transfer Data',
      body: [
        'Nutree dioperasikan oleh NUTREE AI VIETNAM JOINT STOCK COMPANY. Data dapat diproses di Vietnam dan di wilayah lain tempat penyedia cloud, AI, analitik, pembayaran, dukungan, atau infrastruktur kami beroperasi.',
        'Jika Anda berada di UE/EEA atau Inggris Raya, GDPR atau UK GDPR berlaku. Nutree memproses data pribadi berdasarkan dasar hukum berikut, sebagaimana dijelaskan dalam Kebijakan ini: pelaksanaan kontrak untuk menyediakan layanan dan langganan; persetujuan, jika Kebijakan ini memintanya; kepentingan sah untuk keamanan dan operasional produk jika diizinkan hukum; dan kewajiban hukum. Data kesehatan, nutrisi, dan data terkait adalah data kategori khusus dan diproses berdasarkan persetujuan eksplisit Anda, yang dapat Anda tarik. Anda dapat meminta akses, perbaikan, penghapusan, pembatasan, portabilitas, atau keberatan, dan Anda dapat menarik persetujuan. Anda juga dapat mengajukan keluhan kepada otoritas pengawas setempat. Transfer data pribadi ke luar EEA atau Inggris Raya mengandalkan jaminan yang sesuai seperti Klausul Kontrak Standar.',
        'Usia seseorang dapat menyetujui layanan digital berbeda menurut negara dan biasanya antara 13 dan 16 tahun. Jika hukum setempat mewajibkan persetujuan orang tua di bawah usia itu, persetujuan tersebut diperlukan. Usia minimum Nutree untuk membuat akun atau menggunakan Aplikasi adalah 16 tahun.',
        'Jika Anda berada di negara lain, termasuk Singapura, Thailand, Australia, Kanada, Jepang, Korea, atau Brasil, Anda mungkin memiliki hak berdasarkan hukum setempat, termasuk PDPA Singapura, PDPA Thailand, LGPD, atau aturan serupa. Anda dapat menggunakan hak tersebut melalui Aplikasi atau dengan mengirim email ke privacy@nutreeai.com.',
        'Pengguna anak di Amerika Serikat mungkin memerlukan persetujuan orang tua yang dapat diverifikasi berdasarkan COPPA jika berlaku. Jika diperlukan jaminan lintas batas, subprosesor, atau pemberitahuan setempat, Nutree akan menyimpan dokumentasi dan pengungkapan yang sesuai.',
      ],
    },
    {
      title: 'Data kesehatan konsumen di Amerika Serikat',
      body: [
        'Bagian ini berlaku bagi pengguna di Amerika Serikat, termasuk berdasarkan Undang-Undang My Health My Data Washington serta undang-undang data kesehatan konsumen serupa di Nevada, Connecticut, dan negara bagian lain.',
        'Data terkait kesehatan yang dikumpulkan Nutree mencakup catatan makanan, foto makanan, berat badan dan ukuran tubuh lainnya, tingkat aktivitas, tujuan kesehatan atau nutrisi, preferensi dan pantangan makanan, riwayat nutrisi, data kemajuan, serta informasi kesehatan yang Anda masukkan, termasuk data Apple Health atau platform serupa yang Anda izinkan.',
        'Nutree menggunakan data ini untuk menyediakan analisis makanan, pencatatan makanan, perkiraan nutrisi, pelacakan kemajuan, saran makanan yang dipersonalisasi, operasional akun dan langganan, dukungan, keamanan, dan kepatuhan hukum, sebagaimana dijelaskan dalam Kebijakan ini.',
        'Nutree hanya membagikan data ini kepada kategori penyedia layanan yang tercantum di Layanan Pihak Ketiga: autentikasi, analisis makanan AI, penyimpanan gambar, pemroses langganan dan pembayaran, analitik produk, pemantauan kesalahan, API kesehatan platform yang Anda izinkan, serta penyedia makanan, terjemahan, backend, cloud, dan basis data. Pembagian dibatasi pada yang diperlukan untuk menjalankan Nutree. Nutree tidak menjual data kesehatan konsumen atau data pribadi lainnya.',
        'Anda dapat meminta akses atau penghapusan data ini, atau menarik persetujuan, melalui Aplikasi, dengan mengirim email ke privacy@nutreeai.com, atau dengan mengikuti langkah penghapusan akun di https://nutreeai.com/id/delete-account.',
      ],
    },
    {
      title: 'Perubahan Kebijakan',
      body: [
        'Nutree dapat memperbarui Kebijakan ini untuk mencerminkan perubahan produk, teknologi, hukum, atau operasional.',
        'Jika suatu perubahan berdampak material pada anak-anak, data sensitif, atau pemrosesan yang memerlukan persetujuan, Nutree akan meminta persetujuan ulang jika diwajibkan oleh hukum, alih-alih hanya mengandalkan penggunaan yang berlanjut.',
      ],
    },
    {
      title: 'Kontak',
      body: [
        'Untuk pertanyaan atau permintaan terkait privasi, hubungi NUTREE AI VIETNAM JOINT STOCK COMPANY di privacy@nutreeai.com.',
        'Pemberitahuan hukum dapat dikirim ke legal@nutreeai.com. Nutree dapat memublikasikan detail registrasi perusahaan, alamat, dan saluran permintaan tambahan di Aplikasi atau di situs webnya setelah semuanya final.',
      ],
    },
  ],
};
