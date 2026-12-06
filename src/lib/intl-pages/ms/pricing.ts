import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const pricing: LegalPageContent = {
  title: 'Dasar Harga',
  description:
    'Cara harga langganan Nutree didedahkan dan disahkan. Jumlah tepat ditunjukkan dalam aplikasi sebelum anda membayar.',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Tentang dasar ini',
      body: [
        `Dokumen 03/2026/CSG-NT. Dasar Harga ini terpakai kepada pelan langganan digital Nutree yang ditawarkan di Vietnam oleh ${LEGAL_COMPANY.legalNameEn} (nama dagangan: ${LEGAL_COMPANY.tradeName}).`,
        `Nombor pendaftaran perusahaan: ${LEGAL_COMPANY.taxId}. Alamat berdaftar: ${LEGAL_COMPANY.addressEn}. Laman web: ${LEGAL_COMPANY.websiteDisplay}. Sokongan: ${LEGAL_COMPANY.email}.`,
        'Ia disediakan dengan merujuk kepada peraturan harga, perlindungan pengguna dan e-dagang Vietnam.',
        'Pembelian diselesaikan melalui pembelian dalam aplikasi Apple, pembelian dalam aplikasi Google Play, pembayaran web Paddle atau pemindahan bank VietQR sekali bayar.',
      ],
    },
    {
      title: 'Di mana harga diberikan',
      body: [
        'Halaman dasar ini tidak menetapkan harga. Pembayaran VietQR dalam bahasa Vietnam di laman web ini memaparkan jumlah tahunan pada skrin tersebut sebelum anda membuat pemindahan. Apple menunjukkan jumlahnya pada helaian pengesahan Apple. Google Play menunjukkan jumlahnya dalam Google Play. Paddle menunjukkan jumlahnya dalam proses pembayaran Paddle. Jumlah yang anda sahkan pada skrin yang anda gunakan ialah jumlah bagi pembelian tersebut.',
      ],
    },
    {
      title: 'Jenis pelan',
      body: [
        'Apple, Google Play dan Paddle mungkin menawarkan pelan yang diperbaharui secara automatik. Nama pelan, tempoh dan harga dipaparkan pada saluran tersebut sebelum anda mengesahkan. Halaman ini tidak menyenaraikan harga tersebut.',
        'Pembayaran VietQR di laman web menawarkan satu pelan: pemindahan tahunan sekali bayar. Ia tidak menawarkan pelan VietQR bulanan. VietQR tidak diperbaharui secara automatik. Cara membatalkan pelan yang diperbaharui: [Pembatalan & Bayaran Balik](/ms/cancellation).',
      ],
    },
    {
      title: 'Apa yang anda dapat selepas pembelian',
      body: [
        'Setelah pembayaran disahkan, akaun anda membuka ciri berbayar yang diterangkan pada skrin pembelian pada masa transaksi anda—contohnya perancangan pemakanan yang diperibadikan, alat merekod dan menganalisis hidangan, penjejakan kemajuan dan ciri Nutree lain yang kami terbitkan.',
        'Senarai ciri yang tepat ditunjukkan sebelum anda mengesahkan. Kami mungkin menambah baik atau menggantikan ciri dari semasa ke semasa tanpa membuang akses berbayar teras bagi tempoh yang telah anda bayar, kecuali apabila perubahan diperlukan atas sebab keselamatan, undang-undang, peraturan platform atau sebab teknikal yang sah. Kami akan memaklumkan anda tentang perubahan yang menjejaskan anda secara material.',
      ],
    },
    {
      title: 'Harga yang dipaparkan dan caj akhir',
      body: [
        'Setiap saluran menunjukkan jumlahnya sebelum anda mengesahkan. Apple menunjukkannya untuk pembelian dalam aplikasi Apple, Google Play untuk pembelian Google Play, Paddle dalam proses pembayaran Paddle, dan VietQR sebagai jumlah pemindahan sekali bayar.',
        'Jumlah yang anda sahkan pada saluran tersebut ialah jumlah bagi pembelian itu. Halaman ini tidak menerbitkan harga. Paparan cukai atau mata wang mengikut saluran tersebut.',
      ],
    },
    {
      title: 'Kod promosi, rujukan dan tawaran istimewa',
      body: [
        'Nutree mungkin membenarkan kod promosi atau kod rujukan sebelum pembelian, atau menjalankan tawaran masa terhad atau eksperimen harga.',
        'Setiap program mempunyai kelayakan, tempoh, sasaran, had penggunaan dan diskaunnya sendiri. Tawaran tidak boleh ditukar kepada wang tunai, tidak boleh digabungkan melainkan kami menyatakan sedemikian, dan mungkin ditolak jika telah tamat tempoh, tidak layak, telah digunakan atau disalahgunakan.',
        'Jika sesuatu tawaran mengubah jumlah yang anda bayar, jumlah itu tetap dipaparkan pada saluran yang anda sahkan — Apple, Google Play, Paddle atau skrin VietQR — sebelum anda membayar.',
      ],
    },
    {
      title: 'Pembaharuan automatik dan perubahan harga',
      body: [
        'Pembelian Apple, Google Play dan Paddle boleh diperbaharui sehingga anda membatalkannya pada saluran tersebut. Sebarang caj seterusnya ialah caj yang ditunjukkan oleh saluran tersebut. VietQR tidak diperbaharui secara automatik. Halaman ini tidak menetapkan harga pembaharuan.',
        'Kami mungkin melaraskan harga untuk kitaran akan datang. Apabila platform memerlukannya, anda akan dimaklumkan dan mungkin perlu menerima harga baharu. Kami tidak akan mengenakan caj tambahan bagi bahagian kitaran yang telah anda bayar.',
        'Harga yang ditunjukkan pada satu-satu masa bukanlah janji bahawa ia tidak akan berubah. Harga promosi hanya terpakai di bawah terma yang diterbitkan untuk tawaran tersebut.',
      ],
    },
    {
      title: 'Jika harga kelihatan salah',
      body: [
        'Jika skrin Nutree dan jumlah pengesahan pada Apple, Google Play, Paddle atau skrin VietQR berbeza, semak jumlah pada saluran tersebut sebelum anda mengesahkan.',
        `Jika caj yang telah selesai kelihatan salah, hubungi [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email} bersama resit daripada saluran tersebut. Lihat [Pembayaran](/ms/payment) dan [Pembatalan & Bayaran Balik](/ms/cancellation).`,
      ],
    },
    {
      title: 'Hubungi',
      body: [
        `Soalan tentang Dasar Harga ini: ${LEGAL_COMPANY.legalNameEn}; e-mel ${LEGAL_COMPANY.email}; laman web ${LEGAL_COMPANY.websiteDisplay}.`,
        'Berkaitan: [Dasar Pembayaran](/ms/payment) · [Pembatalan & Bayaran Balik](/ms/cancellation) · [Aduan](/ms/complaints).',
      ],
    },
    {
      title: 'Kuat kuasa dan kemas kini',
      body: [
        `Dasar ini berkuat kuasa pada ${LEGAL_COMPANY.effectiveDate}, versi ${LEGAL_COMPANY.version}, bagi produk Nutree yang disediakan oleh ${LEGAL_COMPANY.tradeName}.`,
        'Kami menerbitkan dasar ini di laman web rasmi kami dan/atau dalam aplikasi. Bagi perubahan material, kami akan mengemas kini tarikh berkuat kuasa dan memaklumkan anda dengan cara yang sesuai sebelum perubahan itu terpakai, melainkan undang-undang memerlukan kuat kuasa serta-merta.',
        'Apabila persembahan harga atau terma pengebilan berubah secara material, kami mengemas kini dasar ini dan skrin pembelian dalam aplikasi mengikut keperluan.',
      ],
    },
  ],
};
