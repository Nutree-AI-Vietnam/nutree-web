import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const cancellation: LegalPageContent = {
  title: 'Dasar Pembatalan & Bayaran Balik',
  description:
    'Cara membatalkan langganan Nutree, akses yang kekal selepas anda membatalkan, dan cara bayaran balik dikendalikan di setiap kedai aplikasi.',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.2',
  sections: [
    {
      title: 'Gambaran keseluruhan',
      body: [
        `Nutree dijual melalui empat saluran: pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, pembayaran web Paddle dan pemindahan bank VietQR sekali bayar. Pembekal: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}. Bantuan pembatalan: Facebook Messenger atau ${LEGAL_COMPANY.email}.`,
        'Pembelian Apple, Google Play dan Paddle boleh diperbaharui sehingga dibatalkan pada saluran tersebut. VietQR ialah sekali bayar dan tidak diperbaharui secara automatik.',
        'Nutree menyokong bayaran balik dalam tempoh 14 hari selepas pembelian. Ini merangkumi pembelian VietQR dan web, Google Play serta App Store. Bagi pembelian App Store, Apple memutuskan bayaran balik mengikut prosesnya sendiri. Paddle ialah merchant of record bagi pembayaran web. Lihat [Terma Pembeli Paddle](https://www.paddle.com/legal/buyer-terms). Ini tidak mengetepikan hak pengguna yang undang-undang terpakai tidak membenarkan diketepikan.',
      ],
    },
    {
      title: 'Cara membatalkan',
      body: [
        'Pembayaran web Nutree (Paddle): gunakan pautan “Urus langganan” dalam e-mel transaksi Paddle anda atau lawati [paddle.net](https://paddle.net).',
        'Pembelian dalam aplikasi Apple: buka Tetapan pada iPhone atau iPad anda, ketik nama anda, kemudian ketik Langganan. Pilih Nutree, ketik Batalkan Langganan dan sahkan.',
        'Pembelian dalam aplikasi Google Play: Google Play → Profil → Pembayaran & langganan → Langganan → Nutree → Batal.',
        'VietQR: tiada pembaharuan untuk dibatalkan. Pemindahan ialah sekali bayar. Bayaran balik dalam tempoh 14 hari selepas pembelian VietQR disokong; hubungi Nutree bersama resit pindahan.',
        'Memadam aplikasi Nutree atau akaun Nutree anda tidak membatalkan langganan Apple, Google Play atau Paddle.',
      ],
    },
    {
      title: 'Apa yang berlaku selepas anda membatalkan',
      body: [
        'Selepas pembatalan berjaya, pembaharuan automatik dihentikan. Anda mengekalkan ciri berbayar sehingga akhir tempoh pengebilan semasa yang telah dibayar.',
        'Apabila tempoh tamat, akses berbayar tamat melainkan anda melanggan semula. Ciri percuma atau terhad (jika ada) mungkin kekal tersedia bergantung pada reka bentuk produk.',
        'Anda boleh melanggan semula kemudian melalui saluran pembelian Nutree yang tersedia.',
      ],
    },
    {
      title: 'Pembayaran web Paddle',
      body: [
        'Pembelian melalui pembayaran web Nutree diproses oleh Paddle. Paddle ialah merchant of record bagi pembelian tersebut.',
        'Bayaran balik dalam tempoh 14 hari selepas pembelian pembayaran web disokong. Minta melalui Paddle atau hubungi Nutree. Lihat [Terma Pembeli Paddle](https://www.paddle.com/legal/buyer-terms).',
        'Ini tidak mengetepikan hak pengguna yang tidak dibenarkan oleh undang-undang yang terpakai untuk diketepikan.',
        `Untuk bantuan mencari transaksi Paddle, gunakan Facebook Messenger atau e-mel ${LEGAL_COMPANY.email} bersama e-mel akaun Nutree, ID transaksi, tarikh dan jumlah anda.`,
      ],
    },
    {
      title: 'Bayaran balik dalam aplikasi Google Play',
      body: [
        'Dalam tempoh 48 jam selepas caj Google Play, anda boleh meminta bayaran balik dalam Google Play menggunakan akaun yang membuat pembayaran. Google menyemak dan memutuskan permintaan ini. Lihat [Minta bayaran balik di Google Play](https://support.google.com/googleplay/answer/15574897).',
        'Bayaran balik dalam tempoh 14 hari selepas pembelian Google Play disokong. Selepas 48 jam, hubungi Nutree. Kami menyemak setiap permintaan dan boleh membayar balik melalui Google Play.',
        'Membatalkan langganan Google Play menghentikan pembaharuan akan datang. Ia tidak membayar balik caj yang telah dibuat.',
        `Untuk menghubungi Nutree, gunakan Facebook Messenger atau e-mel ${LEGAL_COMPANY.email} bersama e-mel akaun Nutree anda dan nombor pesanan pada resit Google Play anda.`,
      ],
    },
    {
      title: 'Bayaran balik dalam aplikasi iOS (Apple App Store)',
      body: [
        'Bayaran balik dalam tempoh 14 hari selepas pembelian App Store disokong. Bagi pembelian yang diproses oleh Apple App Store, Apple memutuskan bayaran balik mengikut prosesnya sendiri.',
        'Lawati [reportaproblem.apple.com](https://reportaproblem.apple.com), log masuk dengan Apple ID yang digunakan untuk pembelian, pilih transaksi Nutree dan hantar permintaan bayaran balik.',
        `Untuk bantuan pengaktifan atau akses yang tiada selepas pembayaran App Store, gunakan Facebook Messenger atau e-mel ${LEGAL_COMPANY.email} bersama e-mel akaun Nutree anda dan resit atau ID transaksi Apple.`,
      ],
    },
    {
      title: 'Pemadaman akaun berbanding pembatalan',
      body: [
        'Batalkan langganan Apple, Google Play atau Paddle pada saluran tersebut, menggunakan langkah di atas. VietQR tidak diperbaharui, jadi tiada pembaharuan untuk dibatalkan.',
        'Padam akaun Nutree = kawalan akaun dalam aplikasi yang diterangkan di halaman pemadaman awam. Dasar ini tidak menjanjikan tarikh data akan dihapuskan.',
        'Ini ialah tindakan yang berasingan. Memadam akaun tidak membatalkan langganan Apple, Google Play atau Paddle.',
      ],
    },
    {
      title: 'Hubungi dan aduan',
      body: [
        `Bantuan pembatalan: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}.`,
        'Untuk aduan rasmi atau peningkatan aduan, lihat [Dasar Aduan](/ms/complaints) kami.',
      ],
    },
  ],
};
