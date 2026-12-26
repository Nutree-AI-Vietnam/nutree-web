import type { TranslationStrings } from '../../translations';

export const faq: TranslationStrings['faq'] = {
  pageTitle: 'Pertanyaan yang Sering Diajukan',
  pageDescription:
    'Temukan jawaban atas pertanyaan umum tentang Nutree: pencatatan makanan, langganan, penghapusan akun, bahasa, dan cara menghubungi dukungan.',
  sections: [
    {
      title: 'Memulai',
      items: [
        {
          question: 'Apa itu Nutree AI?',
          answer:
            'Nutree adalah asisten nutrisi AI yang mencatat makro Anda, merencanakan makanan, dan menyesuaikan target harian Anda secara otomatis. Nutree bukan sekadar penghitung kalori — Nutree memahami tujuan Anda dan menyesuaikan anggaran mingguan Anda agar Anda tetap di jalur dalam kehidupan sehari-hari.',
        },
        {
          question: 'Bagaimana cara membuat akun?',
          answer:
            'Unduh aplikasi Nutree, lalu masuk dengan akun Google atau Apple Anda. Tidak perlu email atau kata sandi.',
        },
        {
          question: 'Bahasa apa saja yang didukung Nutree?',
          answer:
            'Aplikasi Nutree mendukung 16 bahasa: Inggris, Vietnam, Spanyol, Prancis, Jerman, Jepang, Mandarin Sederhana, Mandarin Tradisional, Korea, Thai, Indonesia, Melayu, Rusia, Khmer, Myanmar, dan Arab. Halaman utama nutreeai.com tersedia dalam 16 bahasa yang sama; blognya tersedia dalam bahasa Inggris, Vietnam, dan Jepang.',
        },
      ],
    },
    {
      title: 'Pencatatan Makanan',
      items: [
        {
          question: 'Bagaimana cara mencatat makanan?',
          answer:
            'Anda dapat mencatat makanan dengan mengambil foto, memindai barcode, atau menjelaskan makanan Anda dengan teks biasa. AI akan memecah bahan-bahannya dan menghitung makro secara otomatis.',
        },
        {
          question: 'Seberapa akurat pemindaian makanan oleh AI?',
          answer:
            'AI menganalisis setiap bahan secara terpisah untuk akurasi yang tinggi. Anda selalu dapat meninjau dan mengedit hasilnya setelah memindai.',
        },
        {
          question: 'Bisakah saya mengedit makanan setelah memindai?',
          answer:
            'Bisa. Ketuk makanan mana pun yang sudah dicatat untuk mengedit bahan, menyesuaikan porsi, atau menambahkan item yang kurang.',
        },
        {
          question: 'Bagaimana jika AI tidak mengenali makanan saya?',
          answer:
            'Gunakan entri teks manual untuk menjelaskan makanan Anda. AI dapat memahami sebagian besar deskripsi makanan dalam 16 bahasa aplikasi.',
        },
        {
          question: 'Berapa banyak makanan yang bisa saya pindai?',
          answer:
            'Paket personal Anda mencakup pemindaian AI tanpa batas, saran makanan, dan fitur lengkap.',
        },
      ],
    },
    {
      title: 'Nutrisi & Tujuan',
      items: [
        {
          question: 'Bagaimana target harian saya dihitung?',
          answer:
            'Target harian didasarkan pada data tubuh, tingkat aktivitas, dan tujuan Anda, menggunakan TDEE (Total Daily Energy Expenditure) dengan rumus berbasis bukti.',
        },
        {
          question: 'Apa itu fitur anggaran mingguan?',
          answer:
            'Anda memiliki anggaran kalori mingguan, bukan tujuh hari yang identik. Makan lebih sedikit di awal dapat menaikkan target harian berikutnya; makan lebih banyak dapat menurunkannya. Besok tidak kembali ke rencana harian awal Anda. Protein tetap; karbohidrat dan lemak dapat bergeser. Ini adalah aturan produk Nutree, yang didasarkan pada konteks keseimbangan energi mingguan, bukan protokol carb cycling klinis.',
        },
        {
          question: 'Bisakah saya menyesuaikan target nutrisi saya?',
          answer:
            'Bisa. Perbarui tujuan Anda (cutting, bulking, atau rekomposisi) dan data tubuh kapan saja di Pengaturan → Rencana Saya.',
        },
        {
          question: 'Bagaimana Nutree menyesuaikan diri saat hari saya berubah?',
          answer:
            'Secara otomatis. Kalori yang tidak terpakai atau berlebih dibagi ke hari-hari yang masih tersisa minggu ini, dengan batas perubahan harian. Rencana harian awal menjadi acuan dasar, bukan diatur ulang keesokan harinya.',
        },
      ],
    },
    {
      title: 'Saran Makanan',
      items: [
        {
          question: 'Bagaimana cara kerja saran makanan AI?',
          answer:
            'Saran dibuat berdasarkan sisa makro harian Anda, preferensi waktu memasak, dan bahan yang tersedia. Setiap saran mencakup porsi dan resep langkah demi langkah.',
        },
        {
          question: 'Bisakah saya mendapatkan saran dalam bahasa saya?',
          answer:
            'Bisa. Nama makanan, deskripsi, dan resep dibuat dalam bahasa aplikasi yang Anda pilih.',
        },
        {
          question: 'Bisakah saya memfilter berdasarkan waktu memasak atau bahan?',
          answer:
            'Bisa. Atur waktu memasak yang Anda miliki dan daftarkan bahan yang ada sebelum membuat saran.',
        },
      ],
    },
    {
      title: 'Langganan & Harga',
      items: [
        {
          question: 'Apakah Nutree punya paket gratis?',
          answer:
            'Tidak. Nutree tidak punya paket gratis. Nutree tersedia melalui paket Premium yang dipersonalisasi. Harga dan ketentuan penagihan Anda ditampilkan sebelum Anda berlangganan.',
        },
        {
          question: 'Apa saja yang termasuk dalam paket personal?',
          answer:
            'Paket Anda mencakup pemindaian AI tanpa batas, saran makanan, dan pengalaman Nutree lengkap yang disesuaikan dengan tujuan Anda.',
        },
        {
          question: 'Bagaimana cara membatalkan langganan saya?',
          answer:
            'iOS: Pengaturan → Apple ID → Langganan → Nutree → Batalkan. Menghapus aplikasi tidak menghentikan penagihan. Android: Google Play → Profil → Pembayaran & langganan → Langganan → Nutree → Batalkan. Checkout web Paddle: gunakan tautan “Manage subscription” di email transaksi Paddle atau kunjungi paddle.net. VietQR adalah transfer satu kali dan tidak memiliki perpanjangan yang perlu dibatalkan.',
        },
        {
          question: 'Kapan saya akan ditagih untuk Premium?',
          answer:
            'Hanya setelah Anda mengonfirmasi pembelian di saluran yang Anda gunakan. Apple, Google Play, Paddle, dan checkout VietQR masing-masing menampilkan jumlahnya sebelum Anda mengonfirmasi. Halaman ini tidak memublikasikan harga tersebut. VietQR adalah transfer satu kali dan tidak diperpanjang secara otomatis.',
        },
        {
          question: 'Bagaimana cara meminta pengembalian dana?',
          answer:
            'Nutree mendukung pengembalian dana dalam 14 hari sejak pembelian. Ini mencakup pembelian VietQR dan web, Google Play, dan App Store. Untuk pembelian App Store, Apple memutuskan pengembalian dana menurut prosesnya sendiri di reportaproblem.apple.com. Untuk Google Play, ajukan pengembalian dana di Google Play; dalam 48 jam setelah tagihan, Google meninjau permintaan tersebut. Setelah 48 jam, hubungi Nutree. Membatalkan langganan Google Play menghentikan perpanjangan, tetapi tidak dengan sendirinya mengembalikan tagihan yang sudah terjadi. Paddle adalah merchant of record untuk checkout web, dan ketentuan pembeli ada di https://www.paddle.com/legal/buyer-terms. Rujukan itu tidak melepaskan hak konsumen yang tidak boleh dilepaskan menurut hukum. VietQR tidak diperpanjang otomatis. Bantuan: https://m.me/1019820571221637 atau support@nutreeai.com. Langkah yang dipublikasikan: nutreeai.com/id/cancellation.',
        },
        {
          question: 'Bagaimana cara memulihkan pembelian saya di perangkat baru?',
          answer:
            'Langganan Apple atau Google Play dapat dipulihkan di aplikasi Nutree dengan masuk menggunakan akun toko yang sama. Jawaban ini tidak menyatakan bahwa checkout web Paddle atau transfer VietQR dipulihkan secara otomatis. Jika akses tidak muncul, hubungi https://m.me/1019820571221637 atau support@nutreeai.com.',
        },
      ],
    },
    {
      title: 'Privasi & Data',
      items: [
        {
          question: 'Apakah data makanan saya bersifat pribadi?',
          answer:
            'Ya. Data Anda disimpan dengan aman di server cloud kami. Nutree tidak menjual data pribadi. Data hanya dibagikan kepada penyedia layanan yang diperlukan untuk menjalankan Nutree, sebagaimana tercantum dalam Kebijakan Privasi: https://nutreeai.com/id/privacy.',
        },
        {
          question: 'Apakah Anda menyimpan foto makanan saya?',
          answer:
            'Foto makanan disimpan untuk riwayat makan dan analisis ulang Anda. Hal yang dilakukan dan tidak dilakukan situs web ini saat akun dihapus dijelaskan di nutreeai.com/id/delete-account.',
        },
        {
          question: 'Bagaimana cara menghapus akun saya?',
          answer:
            'Di aplikasi Nutree, buka Pengaturan → Manajemen Akun → Hapus Akun. Menghapus akun tidak membatalkan langganan App Store, Google Play, atau toko lainnya. Situs web ini tidak menghapus akun untuk Anda dan tidak memberikan tanggal penghapusan data. Langkah-langkah: nutreeai.com/id/delete-account.',
        },
      ],
    },
    {
      title: 'Pemecahan Masalah',
      items: [
        {
          question: 'Pemindaian makanan tidak berfungsi — apa yang harus saya lakukan?',
          answer:
            'Pastikan pencahayaan cukup, pegang ponsel dengan stabil, dan pastikan seluruh piring masuk dalam bingkai. Jika masih gagal, coba entri teks manual.',
        },
        {
          question: 'Target harian saya sepertinya salah.',
          answer:
            'Periksa data tubuh dan tujuan Anda di Pengaturan → Rencana Saya. Target diperbarui secara otomatis saat Anda melakukan perubahan.',
        },
        {
          question: 'Bagaimana cara menghubungi dukungan?',
          answer:
            'Kirim email ke support@nutreeai.com, kirim pesan melalui Facebook Messenger, atau ikuti kami di TikTok @nutree.ai.',
        },
      ],
    },
  ],
};
