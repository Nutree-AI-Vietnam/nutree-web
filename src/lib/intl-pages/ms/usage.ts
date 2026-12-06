import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const usage: LegalPageContent = {
  title: 'Dasar Penggunaan',
  description:
    'Apa yang dinyatakan halaman ini tentang pembayaran di laman web Nutree. Ia tidak menyatakan bahawa laman web menghantar e-mel pengaktifan atau pautan dalam (deeplink).',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  effectiveDate: '27/08/2026',
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Skop',
      body: [
        `Dasar Penggunaan ini berkenaan laman web Nutree (${LEGAL_COMPANY.websiteDisplay}). Pembekal: ${LEGAL_COMPANY.legalNameEn}. E-mel syarikat yang diterbitkan: ${LEGAL_COMPANY.email}.`,
        'Halaman pembelian dalam bahasa Vietnam boleh menunjukkan pemindahan VietQR tahunan sekali bayar. Halaman pembelian dalam bahasa Inggeris tidak menunjukkan pembayaran VietQR tersebut. Pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play dan pembayaran web Paddle diterangkan dalam [Dasar Pembayaran](/ms/payment). Halaman ini tidak menyatakan bahawa ketiga-tiga saluran tersebut menggunakan pautan dalam laman web.',
        'Halaman ini tidak menyatakan bahawa laman web menghantar e-mel pengaktifan atau pautan dalam.',
      ],
    },
    {
      title: 'Langkah 1 — Pilih pelan di laman web',
      body: [
        'Di halaman pembelian dalam bahasa Vietnam, VietQR ditawarkan untuk satu pelan: pemindahan tahunan sekali bayar. Halaman ini tidak menyatakan bahawa pembayaran tersebut menawarkan pelan bulanan.',
        'Jumlah yang ditunjukkan pada skrin yang anda gunakan ialah jumlah bagi skrin tersebut. Halaman ini tidak menerbitkan harga kedua.',
      ],
      images: [
        {
          src: '/images/vi/dashboard.webp',
          alt: 'Pratonton aplikasi Nutree',
          caption: 'Ilustrasi aplikasi Nutree.',
        },
      ],
    },
    {
      title: 'Langkah 2 — Lengkapkan pembayaran',
      body: [
        'Ikut arahan pembayaran pada skrin (contohnya pemindahan bank dengan VietQR dan jumlah tepat yang ditunjukkan).',
        'Pindahkan jumlah yang tepat dan simpan resit pembayaran / rujukan transaksi anda.',
        `Jika proses pembayaran meminta anda menghantar resit, hantarkannya melalui [Facebook Messenger](https://m.me/1019820571221637) atau ke ${LEGAL_COMPANY.email} bersama kandungan pemindahan atau rujukan pesanan.`,
      ],
      images: [
        {
          src: '/pay/mbbank-vietqr.png',
          alt: 'Contoh pembayaran pemindahan bank VietQR untuk Nutree',
          caption: 'Contoh: imbas VietQR atau salin butiran bank, kemudian pindahkan jumlah yang tepat.',
        },
      ],
    },
    {
      title: 'Langkah 3 — E-mel dan pautan',
      body: [
        'Halaman ini tidak menyatakan bahawa pembayaran di laman web diikuti dengan e-mel pengaktifan atau pautan dalam.',
        'Jika anda menerima mesej tentang pembelian, semak siapa pengirimnya sebelum anda membuka pautan. Nutree tidak meminta kata laluan perbankan melalui e-mel atau sembang.',
        `Jika anda memerlukan bantuan, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} bersama bukti pembayaran dan alamat e-mel yang anda gunakan.`,
      ],
    },
    {
      title: 'Langkah 4 — Menggunakan aplikasi',
      body: [
        'Halaman ini tidak memberikan langkah pengaktifan khusus untuk peranti.',
        'Pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play dan pembayaran web Paddle mengikut [Dasar Pembayaran](/ms/payment). Ia tidak menggunakan skrin VietQR dalam bahasa Vietnam.',
        'Pasang Nutree dari kedai aplikasi untuk peranti anda jika anda belum memilikinya.',
      ],
      images: [
        {
          src: '/images/vi/meal-scanning.webp',
          alt: 'Imbasan hidangan Nutree',
          caption: 'Ilustrasi imbasan hidangan dalam aplikasi Nutree.',
        },
      ],
    },
    {
      title: 'Padanan akaun dan keselamatan',
      body: [
        'Apabila sesuatu skrin meminta anda log masuk, gunakan e-mel yang diminta oleh skrin tersebut.',
        'Jika anda menerima pautan tentang pembelian, jangan kongsikannya. Halaman ini tidak menyatakan berapa lama sesuatu pautan sah.',
        'Nutree tidak meminta kata laluan perbankan anda melalui e-mel atau sembang.',
      ],
    },
    {
      title: 'Penyelesaian masalah',
      body: [
        `Tiada e-mel daripada laman web: halaman ini tidak menyatakan bahawa laman web menghantarnya. Jika anda memerlukan bantuan, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} bersama bukti pembayaran.`,
        `Jika akses berbayar tiada, hubungi pautan Messenger yang sama atau ${LEGAL_COMPANY.email} bersama resit anda.`,
      ],
    },
    {
      title: 'Dasar berkaitan',
      body: [
        'Lihat juga: [Dasar Pembayaran](/ms/payment) · [Dasar Harga](/ms/pricing) · [Pembatalan & Bayaran Balik](/ms/cancellation) · [Aduan & Sokongan](/ms/complaints) · [Terma Perkhidmatan](/ms/terms).',
      ],
    },
  ],
};
