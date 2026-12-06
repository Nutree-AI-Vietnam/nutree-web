import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: 'Kebijakan Penggunaan',
  description:
    'Apa yang dinyatakan halaman ini tentang checkout di situs web Nutree. Halaman ini tidak menyatakan bahwa situs web mengirim email aktivasi atau deeplink.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Cakupan',
      body: [
        `Kebijakan Penggunaan ini membahas situs web Nutree (${LEGAL_COMPANY.websiteDisplay}). Penyedia: ${LEGAL_COMPANY.legalNameEn}. Email perusahaan yang dipublikasikan: ${LEGAL_COMPANY.email}.`,
        'Halaman pembelian berbahasa Vietnam dapat menampilkan transfer VietQR tahunan satu kali. Halaman pembelian berbahasa Inggris tidak menampilkan checkout VietQR tersebut. Pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, dan checkout web Paddle dijelaskan dalam [Kebijakan Pembayaran](/id/payment). Halaman ini tidak menyatakan bahwa ketiga saluran tersebut menggunakan deeplink situs web.',
        'Halaman ini tidak menyatakan bahwa situs web mengirim email aktivasi atau deeplink.',
      ],
    },
    {
      title: 'Langkah 1 — Pilih paket di situs web',
      body: [
        'Di halaman pembelian berbahasa Vietnam, VietQR ditawarkan untuk satu paket: transfer tahunan satu kali. Halaman ini tidak menyatakan bahwa checkout tersebut menawarkan paket bulanan.',
        'Jumlah yang ditampilkan di layar yang Anda gunakan adalah jumlah untuk layar tersebut. Halaman ini tidak memublikasikan harga kedua.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Pratinjau aplikasi Nutree',
          caption: 'Ilustrasi aplikasi Nutree.',
        },
      ],
    },
    {
      title: 'Langkah 2 — Selesaikan pembayaran',
      body: [
        'Ikuti petunjuk checkout di layar (misalnya transfer bank dengan VietQR dan jumlah pasti yang ditampilkan).',
        'Transfer jumlah yang pasti dan simpan bukti pembayaran / referensi transaksi Anda.',
        `Jika checkout meminta Anda mengirim bukti pembayaran, kirimkan melalui [Facebook Messenger](https://m.me/1019820571221637) atau ke ${LEGAL_COMPANY.email} dengan menyertakan isi berita transfer atau referensi pesanan.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Contoh checkout transfer bank VietQR untuk Nutree',
          caption: 'Contoh: pindai VietQR atau salin detail rekening bank, lalu transfer jumlah yang pasti.',
        },
      ],
    },
    {
      title: 'Langkah 3 — Email dan tautan',
      body: [
        'Halaman ini tidak menyatakan bahwa pembayaran di situs web diikuti oleh email aktivasi atau deeplink.',
        'Jika Anda menerima pesan tentang pembelian, periksa siapa pengirimnya sebelum Anda membuka tautan. Nutree tidak meminta kata sandi perbankan melalui email atau chat.',
        `Jika Anda butuh bantuan, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran dan alamat email yang Anda gunakan.`,
      ],
    },
    {
      title: 'Langkah 4 — Menggunakan aplikasi',
      body: [
        'Halaman ini tidak memberikan langkah aktivasi khusus perangkat.',
        'Pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, dan checkout web Paddle mengikuti [Kebijakan Pembayaran](/id/payment). Saluran tersebut tidak menggunakan layar VietQR berbahasa Vietnam.',
        'Instal Nutree dari toko aplikasi untuk perangkat Anda jika Anda belum memilikinya.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Pemindaian makanan Nutree',
          caption: 'Ilustrasi pemindaian makanan di aplikasi Nutree.',
        },
      ],
    },
    {
      title: 'Pencocokan akun dan keamanan',
      body: [
        'Jika suatu layar meminta Anda masuk, gunakan email yang diminta oleh layar tersebut.',
        'Jika Anda menerima tautan tentang pembelian, jangan bagikan tautan tersebut. Halaman ini tidak menyatakan berapa lama tautan berlaku.',
        'Nutree tidak meminta kata sandi perbankan Anda melalui email atau chat.',
      ],
    },
    {
      title: 'Pemecahan masalah',
      body: [
        `Tidak ada email dari situs web: halaman ini tidak menyatakan bahwa situs web mengirimkannya. Jika Anda butuh bantuan, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran.`,
        `Jika akses berbayar tidak muncul, hubungi tautan Messenger yang sama atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran Anda.`,
      ],
    },
    {
      title: 'Kebijakan terkait',
      body: [
        'Lihat juga: [Kebijakan Pembayaran](/id/payment) · [Kebijakan Harga](/id/pricing) · [Pembatalan & Pengembalian Dana](/id/cancellation) · [Keluhan & Dukungan](/id/complaints) · [Ketentuan Layanan](/id/terms).',
      ],
    },
  ],
};
