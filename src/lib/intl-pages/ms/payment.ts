import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const payment: LegalPageContent = {
  title: 'Dasar Pembayaran',
  description:
    'Cara pembelian Nutree berfungsi melalui Apple, Google Play, Paddle dan VietQR sekali bayar, serta perkara yang tidak dipulihkan oleh laman web ini.',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '26/12/2026',
  version: '1.1',
  sections: [
    {
      title: 'Skop',
      body: [
        `Nutree ditawarkan melalui pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, pembayaran web Paddle dan pemindahan bank VietQR sekali bayar. Pembekal: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}.`,
      ],
    },
    {
      title: 'Kaedah pembayaran',
      body: [
        'Pembelian dalam aplikasi Apple: anda membayar dengan kaedah pembayaran pada akaun Apple. Apple menunjukkan jumlahnya sebelum anda mengesahkan. Bayaran balik dalam tempoh 14 hari disokong. Apple memutuskan bayaran balik mengikut prosesnya sendiri.',
        'Pembelian dalam aplikasi Google Play: anda membayar dengan kaedah pembayaran pada akaun Google Play. Google Play menunjukkan jumlahnya sebelum anda mengesahkan. Bayaran balik dalam tempoh 14 hari disokong.',
        'Pembayaran web Paddle: Paddle ialah merchant of record dan menunjukkan jumlah dalam pembayarannya. Bayaran balik dalam tempoh 14 hari selepas pembelian pembayaran web disokong. Lihat [Terma Pembeli Paddle](https://www.paddle.com/legal/buyer-terms) dan [Dasar Pembatalan dan Bayaran Balik](/ms/cancellation). Ini tidak mengetepikan hak pengguna yang undang-undang terpakai tidak membenarkan diketepikan.',
        'VietQR: anda memindahkan jumlah sekali bayar yang ditunjukkan semasa pembayaran. Ia tidak diperbaharui secara automatik. Bayaran balik dalam tempoh 14 hari selepas pembelian VietQR disokong.',
        `${LEGAL_COMPANY.tradeName} tidak menyimpan nombor kad penuh di laman web ini.`,
      ],
    },
    {
      title: 'Aliran pembayaran',
      body: [
        'Pilih saluran yang anda gunakan. Apple, Google Play, Paddle dan skrin VietQR masing-masing menunjukkan jumlahnya sebelum anda mengesahkan. Halaman ini tidak menerbitkan jumlah tersebut.',
        'Apple mungkin meminta Face ID, Touch ID atau kata laluan. Jumlah yang disahkan pada saluran tersebut ialah jumlah bagi transaksi itu.',
        'Akses dibuka selepas transaksi berjaya yang disahkan.',
      ],
    },
    {
      title: 'Pengaktifan dan pemulihan',
      body: [
        'Pembelian yang selesai ialah hak kelayakan bagi transaksi tersebut. Halaman ini tidak menerangkan tindakan Pulihkan di laman web, dan ia tidak menyatakan bahawa pembayaran web Paddle atau pemindahan VietQR dipulihkan secara automatik.',
        `Jika akses tiada, semak rangkaian dan status dalam saluran yang anda gunakan untuk membayar, kemudian hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} bersama resit anda.`,
      ],
    },
    {
      title: 'Pembaharuan automatik dan pembatalan',
      body: [
        'Pelan Apple dan Google Play diperbaharui sehingga dibatalkan di kedai tersebut. Pembayaran web Paddle diperbaharui sehingga dibatalkan melalui Paddle. VietQR tidak diperbaharui secara automatik.',
        'Memadam aplikasi atau akaun Nutree tidak membatalkan langganan Apple, Google Play atau Paddle.',
      ],
    },
    {
      title: 'Caj yang gagal, berganda atau tidak dikenali',
      body: [
        'Jika caj gagal, ikut panduan pada saluran yang anda gunakan: Apple, Google Play atau Paddle. Pemindahan VietQR ialah sekali bayar; jika ia tidak selesai, proses pembayaran boleh menunjukkan jumlahnya semula. Halaman ini tidak menambah tarikh akhir untuk mencuba semula.',
        `Untuk caj berganda atau tidak dikenali, semak sejarah dalam saluran yang mengenakan caj kepada anda. Untuk pembelian Apple, semak juga akaun Apple dan Perkongsian Keluarga jika orang lain menguruskannya. Kemudian hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} bersama resit. Jangan hantar nombor kad penuh.`,
      ],
    },
    {
      title: 'Hubungi',
      body: [
        `Bantuan pembayaran: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}. Lihat juga [Dasar Pembatalan & Bayaran Balik](/ms/cancellation).`,
      ],
    },
  ],
};
