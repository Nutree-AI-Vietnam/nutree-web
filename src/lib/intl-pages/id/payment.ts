import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: 'Kebijakan Pembayaran',
  description:
    'Cara kerja pembelian Nutree di Apple, Google Play, Paddle, dan VietQR satu kali, serta hal yang tidak dipulihkan oleh situs web ini.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: 'Cakupan',
      body: [
        `Nutree ditawarkan melalui pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, checkout web Paddle, dan transfer bank VietQR satu kali. Penyedia: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: 'Metode pembayaran',
      body: [
        'Pembelian dalam aplikasi Apple: Anda membayar dengan metode pembayaran di akun Apple. Apple menampilkan jumlahnya sebelum Anda mengonfirmasi. Pengembalian dana dalam 14 hari didukung. Apple memutuskan pengembalian dana menurut prosesnya sendiri.',
        'Pembelian dalam aplikasi Google Play: Anda membayar dengan metode pembayaran di akun Google Play. Google Play menampilkan jumlahnya sebelum Anda mengonfirmasi. Pengembalian dana dalam 14 hari didukung.',
        'Checkout web Paddle: Paddle adalah merchant of record dan menampilkan jumlah di checkout-nya. Pengembalian dana dalam 14 hari sejak pembelian checkout web didukung. Lihat [Paddle Buyer Terms](https://www.paddle.com/legal/buyer-terms) dan [Kebijakan Pembatalan dan Pengembalian Dana](/id/cancellation). Ini tidak melepaskan hak konsumen yang tidak boleh dilepaskan menurut hukum yang berlaku.',
        'VietQR: Anda mentransfer jumlah satu kali yang ditampilkan saat checkout. Pembayaran ini tidak diperpanjang secara otomatis. Pengembalian dana dalam 14 hari sejak pembelian VietQR didukung.',
        `${LEGAL_COMPANY.tradeName} tidak menyimpan nomor kartu lengkap di situs web ini.`,
      ],
    },
    {
      title: 'Alur checkout',
      body: [
        'Pilih saluran yang Anda gunakan. Apple, Google Play, Paddle, dan layar VietQR masing-masing menampilkan jumlahnya sebelum Anda mengonfirmasi. Halaman ini tidak memublikasikan jumlah tersebut.',
        'Apple mungkin meminta Face ID, Touch ID, atau kata sandi. Jumlah yang dikonfirmasi di saluran tersebut adalah jumlah untuk transaksi itu.',
        'Akses terbuka setelah transaksi berhasil dan terverifikasi.',
      ],
    },
    {
      title: 'Aktivasi dan pemulihan',
      body: [
        'Pembelian yang telah selesai merupakan hak akses untuk transaksi tersebut. Halaman ini tidak menjelaskan tindakan Pulihkan di situs web, dan tidak menyatakan bahwa checkout web Paddle atau transfer VietQR dipulihkan secara otomatis.',
        `Jika akses tidak muncul, periksa jaringan dan status di saluran tempat Anda membayar, lalu hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran Anda.`,
      ],
    },
    {
      title: 'Perpanjangan otomatis dan pembatalan',
      body: [
        'Paket Apple dan Google Play diperpanjang hingga dibatalkan di toko tersebut. Checkout web Paddle diperpanjang hingga dibatalkan melalui Paddle. VietQR tidak diperpanjang secara otomatis.',
        'Menghapus aplikasi atau akun Nutree tidak membatalkan langganan Apple, Google Play, atau Paddle.',
      ],
    },
    {
      title: 'Tagihan gagal, ganda, atau tidak dikenali',
      body: [
        'Jika tagihan gagal, ikuti panduan di saluran yang Anda gunakan: Apple, Google Play, atau Paddle. Transfer VietQR bersifat satu kali; jika tidak selesai, halaman checkout dapat menampilkan jumlahnya lagi. Halaman ini tidak menambahkan batas waktu untuk mencoba ulang.',
        `Untuk tagihan ganda atau tidak dikenali, periksa riwayat di saluran yang menagih Anda. Untuk pembelian Apple, periksa juga akun Apple dan Berbagi Keluarga jika ada orang lain yang mengelolanya. Lalu hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran. Jangan kirimkan nomor kartu lengkap.`,
      ],
    },
    {
      title: 'Kontak',
      body: [
        `Bantuan pembayaran: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}. Lihat juga [Kebijakan Pembatalan & Pengembalian Dana](/id/cancellation).`,
      ],
    },
  ],
};
