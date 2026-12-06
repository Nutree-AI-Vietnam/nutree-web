import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: 'Kebijakan Harga',
  description:
    'Cara harga langganan Nutree diungkapkan dan dikonfirmasi. Jumlah pastinya ditampilkan di aplikasi sebelum Anda membayar.',
  toc: 'Daftar Isi',
  backHome: 'Kembali ke Beranda',
  home: 'Beranda',
  copyright: 'Nutree. Hak cipta dilindungi undang-undang.',
  links: { privacy: 'Kebijakan Privasi', terms: 'Ketentuan Layanan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Tentang kebijakan ini',
      body: [
        `Dokumen 03/2026/CSG-NT. Kebijakan Harga ini berlaku untuk paket langganan digital Nutree yang ditawarkan di Vietnam oleh ${LEGAL_COMPANY.legalNameEn} (nama dagang: ${LEGAL_COMPANY.tradeName}).`,
        `Nomor registrasi perusahaan: ${LEGAL_COMPANY.taxId}. Alamat terdaftar: ${LEGAL_COMPANY.addressEn}. Situs web: ${LEGAL_COMPANY.websiteDisplay}. Dukungan: ${LEGAL_COMPANY.email}.`,
        'Kebijakan ini disusun dengan mengacu pada peraturan Vietnam tentang harga, perlindungan konsumen, dan perdagangan elektronik.',
        'Pembelian diselesaikan melalui pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, checkout web Paddle, atau transfer bank VietQR satu kali.',
      ],
    },
    {
      title: 'Di mana harga ditampilkan',
      body: [
        'Halaman kebijakan ini tidak menetapkan harga. Checkout VietQR berbahasa Vietnam di situs web ini menampilkan jumlah tahunan di layar tersebut sebelum Anda mentransfer. Apple menampilkan jumlahnya di lembar konfirmasi Apple. Google Play menampilkan jumlahnya di Google Play. Paddle menampilkan jumlahnya di checkout Paddle. Jumlah yang Anda konfirmasi di layar yang Anda gunakan adalah jumlah untuk pembelian tersebut.',
      ],
    },
    {
      title: 'Jenis paket',
      body: [
        'Apple, Google Play, dan Paddle dapat menawarkan paket yang diperpanjang otomatis. Nama paket, periode, dan harga muncul di saluran tersebut sebelum Anda mengonfirmasi. Halaman ini tidak mencantumkan harga-harga tersebut.',
        'Checkout VietQR di situs web menawarkan satu paket: transfer tahunan satu kali. Tidak ada paket VietQR bulanan. VietQR tidak diperpanjang secara otomatis. Cara membatalkan paket yang diperpanjang: [Pembatalan & Pengembalian Dana](/id/cancellation).',
      ],
    },
    {
      title: 'Apa yang Anda dapatkan setelah pembelian',
      body: [
        'Setelah pembayaran dikonfirmasi, akun Anda membuka fitur berbayar yang dijelaskan di layar pembelian pada saat transaksi Anda—misalnya perencanaan nutrisi yang dipersonalisasi, alat pencatatan dan analisis makanan, pelacakan progres, dan fitur Nutree lain yang kami publikasikan.',
        'Daftar fitur yang pasti ditampilkan sebelum Anda mengonfirmasi. Kami dapat menyempurnakan atau mengganti fitur dari waktu ke waktu tanpa menghapus akses berbayar inti untuk periode yang sudah Anda bayar, kecuali jika perubahan diperlukan demi keselamatan, hukum, aturan platform, atau alasan teknis yang sah. Kami akan memberi tahu Anda tentang perubahan yang berdampak material bagi Anda.',
      ],
    },
    {
      title: 'Harga yang ditampilkan dan tagihan akhir',
      body: [
        'Setiap saluran menampilkan jumlahnya sebelum Anda mengonfirmasi. Apple menampilkannya untuk pembelian dalam aplikasi Apple, Google Play untuk pembelian Google Play, Paddle di checkout Paddle, dan VietQR sebagai jumlah transfer satu kali.',
        'Jumlah yang Anda konfirmasi di saluran tersebut adalah jumlah untuk pembelian itu. Halaman ini tidak memublikasikan harga. Tampilan pajak atau mata uang mengikuti saluran tersebut.',
      ],
    },
    {
      title: 'Kode promo, referral, dan penawaran khusus',
      body: [
        'Nutree dapat mengizinkan kode promo atau kode referral sebelum pembelian, atau menjalankan penawaran waktu terbatas atau eksperimen harga.',
        'Setiap program memiliki ketentuan kelayakan, durasi, sasaran, batas penggunaan, dan diskonnya sendiri. Penawaran tidak dapat ditukar dengan uang tunai, tidak dapat digabungkan kecuali kami menyatakannya, dan dapat ditolak jika sudah kedaluwarsa, tidak memenuhi syarat, sudah digunakan, atau disalahgunakan.',
        'Jika suatu penawaran mengubah jumlah yang Anda bayar, jumlah tersebut tetap muncul di saluran tempat Anda mengonfirmasi — Apple, Google Play, Paddle, atau layar VietQR — sebelum Anda membayar.',
      ],
    },
    {
      title: 'Perpanjangan otomatis dan perubahan harga',
      body: [
        'Pembelian melalui Apple, Google Play, dan Paddle dapat diperpanjang hingga Anda membatalkannya di saluran tersebut. Tagihan berikutnya adalah tagihan yang ditampilkan oleh saluran tersebut. VietQR tidak diperpanjang secara otomatis. Halaman ini tidak menetapkan harga perpanjangan.',
        'Kami dapat menyesuaikan harga untuk siklus mendatang. Jika diwajibkan oleh platform, Anda akan diberi tahu dan mungkin perlu menyetujui harga baru. Kami tidak akan menagih biaya tambahan untuk bagian siklus yang sudah Anda bayar.',
        'Harga yang ditampilkan pada suatu waktu bukanlah janji bahwa harga tersebut tidak akan pernah berubah. Harga promosi hanya berlaku sesuai ketentuan yang dipublikasikan untuk penawaran tersebut.',
      ],
    },
    {
      title: 'Jika harga tampak salah',
      body: [
        'Jika layar Nutree dan jumlah konfirmasi di Apple, Google Play, Paddle, atau layar VietQR berbeda, periksa jumlah di saluran tersebut sebelum Anda mengonfirmasi.',
        `Jika tagihan yang sudah selesai tampak salah, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} dengan menyertakan bukti pembayaran dari saluran tersebut. Lihat [Pembayaran](/id/payment) dan [Pembatalan & Pengembalian Dana](/id/cancellation).`,
      ],
    },
    {
      title: 'Kontak',
      body: [
        `Pertanyaan tentang Kebijakan Harga ini: ${LEGAL_COMPANY.legalNameEn}; email ${LEGAL_COMPANY.email}; situs web ${LEGAL_COMPANY.websiteDisplay}.`,
        'Terkait: [Kebijakan Pembayaran](/id/payment) · [Pembatalan & Pengembalian Dana](/id/cancellation) · [Keluhan](/id/complaints).',
      ],
    },
    {
      title: 'Keberlakuan dan pembaruan',
      body: [
        `Kebijakan ini berlaku mulai ${LEGAL_COMPANY.effectiveDate}, versi ${LEGAL_COMPANY.version}, untuk produk Nutree yang disediakan oleh ${LEGAL_COMPANY.tradeName}.`,
        'Kami memublikasikan kebijakan ini di situs web resmi kami dan/atau di aplikasi. Untuk perubahan material, kami akan memperbarui tanggal berlaku dan memberi tahu Anda dengan cara yang sesuai sebelum perubahan berlaku, kecuali hukum mewajibkan perubahan berlaku seketika.',
        'Jika penyajian harga atau ketentuan penagihan berubah secara material, kami memperbarui kebijakan ini dan layar pembelian dalam aplikasi sesuai kebutuhan.',
      ],
    },
  ],
};
