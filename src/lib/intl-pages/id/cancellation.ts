import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'Kebijakan Pembatalan & Pengembalian Dana',
  description:
    'Cara membatalkan langganan Nutree, akses apa yang tetap ada setelah Anda membatalkan, dan cara penanganan pengembalian dana di setiap toko.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'Ringkasan',
      body: [
        `Nutree dijual melalui empat saluran: pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, checkout web Paddle, dan transfer bank VietQR satu kali. Penyedia: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}. Bantuan pembatalan: Facebook Messenger atau ${LEGAL_COMPANY.email}.`,
        'Pembelian melalui Apple, Google Play, dan Paddle dapat diperpanjang hingga dibatalkan di saluran tersebut. VietQR bersifat satu kali dan tidak diperpanjang secara otomatis.',
        'Nutree mendukung pengembalian dana dalam 14 hari sejak pembelian. Ini mencakup pembelian VietQR dan web, Google Play, dan App Store. Untuk pembelian App Store, Apple memutuskan pengembalian dana menurut prosesnya sendiri. Paddle adalah merchant of record untuk checkout web. Lihat [Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms). Ini tidak melepaskan hak konsumen yang tidak boleh dilepaskan menurut hukum yang berlaku.',
      ],
    },
    {
      title: 'Cara membatalkan',
      body: [
        'Checkout web Nutree (Paddle): gunakan tautan “Manage subscription” di email transaksi Paddle Anda atau kunjungi [paddle.net](https://paddle.net).',
        'Pembelian dalam aplikasi Apple: buka Pengaturan di iPhone atau iPad Anda, ketuk nama Anda, lalu ketuk Langganan. Pilih Nutree, ketuk Batalkan Langganan, lalu konfirmasi.',
        'Pembelian dalam aplikasi Google Play: Google Play → Profil → Pembayaran & langganan → Langganan → Nutree → Batalkan.',
        'VietQR: tidak ada perpanjangan yang perlu dibatalkan. Transfer bersifat satu kali. Pengembalian dana dalam 14 hari sejak pembelian VietQR didukung; hubungi Nutree dengan bukti transfer.',
        'Menghapus aplikasi Nutree atau akun Nutree Anda tidak membatalkan langganan Apple, Google Play, atau Paddle.',
      ],
    },
    {
      title: 'Apa yang terjadi setelah Anda membatalkan',
      body: [
        'Setelah pembatalan berhasil, perpanjangan otomatis berhenti. Anda tetap dapat menggunakan fitur berbayar hingga akhir periode tagihan berjalan yang sudah dibayar.',
        'Saat periode berakhir, akses berbayar berakhir kecuali Anda berlangganan kembali. Fitur gratis atau terbatas (jika ada) mungkin tetap tersedia tergantung desain produk.',
        'Anda dapat berlangganan kembali nanti melalui saluran pembelian Nutree yang tersedia.',
      ],
    },
    {
      title: 'Checkout web Paddle',
      body: [
        'Pembelian melalui checkout web Nutree diproses oleh Paddle. Paddle adalah merchant of record untuk pembelian tersebut.',
        'Pengembalian dana dalam 14 hari sejak pembelian checkout web didukung. Ajukan melalui Paddle atau hubungi Nutree. Lihat [Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms).',
        'Hal ini tidak menghapus hak konsumen yang menurut hukum yang berlaku tidak boleh dihapuskan.',
        `Untuk bantuan menemukan transaksi Paddle, gunakan Facebook Messenger atau kirim email ke ${LEGAL_COMPANY.email} dengan menyertakan email akun Nutree, ID transaksi, tanggal, dan jumlahnya.`,
      ],
    },
    {
      title: 'Pengembalian dana dalam aplikasi Google Play',
      body: [
        'Dalam 48 jam setelah tagihan Google Play, Anda dapat meminta pengembalian dana di Google Play dengan akun yang membayar. Google meninjau dan memutuskan permintaan ini. Lihat [Meminta pengembalian dana di Google Play](https://support.google.com/googleplay/answer/15574897).',
        'Pengembalian dana dalam 14 hari sejak pembelian Google Play didukung. Setelah 48 jam, hubungi Nutree. Kami meninjau setiap permintaan dan dapat mengembalikan dana melalui Google Play.',
        'Membatalkan langganan Google Play menghentikan perpanjangan berikutnya. Pembatalan tidak mengembalikan dana untuk tagihan yang sudah terjadi.',
        `Untuk menghubungi Nutree, gunakan Facebook Messenger atau kirim email ke ${LEGAL_COMPANY.email} dengan menyertakan email akun Nutree dan nomor pesanan di bukti pembayaran Google Play Anda.`,
      ],
    },
    {
      title: 'Pengembalian dana dalam aplikasi iOS (Apple App Store)',
      body: [
        'Pengembalian dana dalam 14 hari sejak pembelian App Store didukung. Untuk pembelian yang diproses oleh Apple App Store, Apple memutuskan pengembalian dana menurut prosesnya sendiri.',
        'Kunjungi [reportaproblem.apple.com](https://reportaproblem.apple.com), masuk dengan Apple ID yang digunakan untuk pembelian, pilih transaksi Nutree, lalu kirim permintaan pengembalian dana.',
        `Untuk bantuan aktivasi atau akses yang tidak muncul setelah pembayaran App Store, gunakan Facebook Messenger atau kirim email ke ${LEGAL_COMPANY.email} dengan menyertakan email akun Nutree dan bukti pembayaran atau ID transaksi Apple.`,
      ],
    },
    {
      title: 'Penghapusan akun vs pembatalan',
      body: [
        'Batalkan langganan Apple, Google Play, atau Paddle di saluran tersebut, dengan langkah-langkah di atas. VietQR tidak diperpanjang, jadi tidak ada perpanjangan yang perlu dibatalkan.',
        'Hapus akun Nutree = kontrol akun dalam aplikasi yang dijelaskan di halaman penghapusan publik. Kebijakan ini tidak menjanjikan tanggal kapan data akan dihapus.',
        'Keduanya adalah tindakan yang terpisah. Menghapus akun tidak membatalkan langganan Apple, Google Play, atau Paddle.',
      ],
    },
    {
      title: 'Kontak dan keluhan',
      body: [
        `Bantuan pembatalan: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}.`,
        'Untuk keluhan resmi atau eskalasi, lihat [Kebijakan Keluhan](/id/complaints) kami.',
      ],
    },
  ],
};
