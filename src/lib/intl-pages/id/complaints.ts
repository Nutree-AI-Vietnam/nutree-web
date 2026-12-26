import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: 'Keluhan dan Dukungan',
  description:
    'Cara Nutree menerima dan menyelesaikan masukan, permintaan dukungan, dan keluhan tentang akun, pembayaran, dan data.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  tableHeaders: ['Langkah', 'Tahap', 'Waktu yang dinyatakan di halaman ini'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Cakupan dan prinsip',
      body: [
        `Berlaku untuk dukungan dan keluhan tentang akun, fitur, harga, pembayaran, perpanjangan, penghentian, data, dan kualitas layanan Nutree. Penyedia: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}.`,
        'Penerimaan keluhan tidak dipungut biaya. Kami bertindak dengan iktikad baik, melindungi informasi pengirim, dan tidak akan meminta kata sandi, OTP, CVV, atau nomor kartu pembayaran lengkap.',
      ],
    },
    {
      title: 'Saluran penerimaan',
      body: [
        `Email perusahaan yang dipublikasikan: ${LEGAL_COMPANY.email}.`,
        `Bantuan pembayaran dan akses menggunakan kontak yang sama dengan Kebijakan Pembayaran: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}.`,
        'Dukungan/masukan dalam aplikasi jika tersedia.',
        `Surat tertulis: ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `Situs web: ${LEGAL_COMPANY.websiteDisplay}.`,
        'Halaman ini tidak mengurutkan kontak-kontak ini atau memublikasikan batas waktu balasan.',
      ],
    },
    {
      title: 'Informasi yang perlu diberikan',
      body: [
        'Nama/akun dan email terdaftar.',
        'Apa yang terjadi, kapan, dan fitur atau paket mana.',
        'Bukti pembayaran dari saluran yang menagih Anda — Apple, Google Play, Paddle, atau transfer VietQR — jika keluhan menyangkut pembayaran. Anda boleh menyamarkan detail yang tidak diperlukan.',
        'Tangkapan layar, versi aplikasi, perangkat, dan langkah yang sudah dicoba.',
        'Hasil yang Anda inginkan. Jangan pernah mengirim kata sandi, OTP, atau nomor kartu lengkap.',
      ],
    },
    {
      title: 'Proses',
      body: [
        'Halaman ini tidak memublikasikan komitmen 3, 7, atau 15 hari kerja. Tidak ada batas waktu pengganti yang dinyatakan di sini.',
      ],
      table: [
        ['1', 'Penerimaan & klasifikasi', 'Tidak ada batas waktu yang dipublikasikan di halaman ini'],
        ['2', 'Verifikasi', 'Tidak ada batas waktu yang dipublikasikan di halaman ini'],
        ['3', 'Usulan penyelesaian', 'Tidak ada batas waktu yang dipublikasikan di halaman ini'],
        ['4', 'Kasus kompleks', 'Tidak ada batas waktu yang dipublikasikan di halaman ini'],
        ['5', 'Hasil / peninjauan ulang', 'Tidak ada batas waktu yang dipublikasikan di halaman ini'],
      ],
    },
    {
      title: 'Hasil dan eskalasi',
      body: [
        'Hasil dapat mencakup panduan, perbaikan bug, bantuan hak akses, atau balasan tertulis. Nutree mendukung pengembalian dana dalam 14 hari sejak pembelian, mencakup pembelian VietQR dan web, Google Play, dan App Store. Untuk pembelian App Store, Apple memutuskan pengembalian dana menurut prosesnya sendiri. Google Play meninjau permintaan pengembalian dana yang diajukan dalam 48 jam setelah tagihan. Setelah itu, Nutree meninjaunya. Lihat kebijakan Pembatalan dan Pengembalian Dana.',
        'Anda dapat meminta peninjauan ulang dengan bukti baru. Anda juga dapat menghubungi otoritas perlindungan konsumen atau pengadilan berdasarkan hukum Vietnam. Hak konsumen yang tidak dapat dihapuskan tidak dibatasi oleh kebijakan ini.',
      ],
    },
  ],
};
