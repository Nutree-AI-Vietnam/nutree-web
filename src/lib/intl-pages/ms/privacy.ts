import type { LegalPageContent } from '../../legal-content';

export const privacy: LegalPageContent = {
  title: 'Dasar Privasi',
  description:
    'Cara Nutree mengumpul, menggunakan, berkongsi, menyimpan dan melindungi data peribadi seperti rekod hidangan, gambar dan butiran akaun.',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  tableHeaders: ['Penerima', 'Tujuan', 'Data Terlibat'],
  effectiveDate: '13 Julai 2026',
  updatedDate: '26 Disember 2026',
  version: '3.0',
  sections: [
    {
      title: 'Pengenalan',
      body: [
        'Dasar ini menerangkan cara NUTREE AI VIETNAM JOINT STOCK COMPANY ("Nutree", "kami" atau "milik kami") mengumpul, menggunakan, berkongsi, menyimpan dan melindungi data peribadi apabila anda menggunakan Nutree.',
        'Dasar ini ialah notis privasi dan tidak, dengan sendirinya, membentuk persetujuan kepada setiap aktiviti pemprosesan. Apabila persetujuan diperlukan, Nutree akan meminta pengesahan yang berasingan, jelas dan khusus mengikut tujuan daripada anda atau ibu bapa atau penjaga sah anda.',
      ],
    },
    {
      title: 'Maklumat yang Kami Kumpul',
      body: [
        'Data akaun dan identiti: nama, e-mel, pengecam log masuk, ID pengguna, status akaun dan komunikasi sokongan.',
        'Data umur dan penjaga: kumpulan umur, status kelayakan, maklumat hubungan ibu bapa atau penjaga sah, hubungan, skop persetujuan, versi dasar, cap masa persetujuan, kaedah pengesahan dan rekod penarikan balik apabila diperlukan.',
        'Data profil dan berkaitan kesihatan: tinggi, berat, tahap aktiviti, matlamat kesihatan atau pemakanan, pilihan diet, sekatan, sejarah pemakanan dan data kemajuan.',
        'Data hidangan dan kandungan: gambar hidangan, rekod makanan, bahan, saiz hidangan, cap masa, kalori, makro, mikronutrien, pembetulan dan nota yang anda masukkan.',
        'Data peranti dan teknikal: jenis peranti, sistem pengendalian, versi aplikasi, diagnostik, log ranap, token pemberitahuan tolak dan peristiwa analitik produk yang terhad.',
        'Data Apple Health atau platform serupa dikumpul hanya selepas anda membenarkan akses melalui sistem pengendalian dan hanya untuk ciri yang anda pilih untuk digunakan.',
      ],
    },
    {
      title: 'Data Peribadi Sensitif',
      body: [
        'Nutree memproses sesetengah data yang mungkin dianggap sebagai data peribadi sensitif, termasuk maklumat kesihatan, berat, tinggi, tahap aktiviti, matlamat kesihatan, sejarah pemakanan, gambar hidangan dan data yang disimpulkan daripada butiran ini.',
        'Sebelum memproses data sensitif apabila persetujuan diperlukan, Nutree menerangkan sifat sensitif data tersebut, tujuan penggunaan, penerima yang terlibat dan cara persetujuan boleh ditarik balik.',
        'Nutree mengehadkan akses kepada data sensitif, menggunakan perlindungan yang sesuai, dan tidak menggunakan data kesihatan kanak-kanak untuk pengiklanan tingkah laku.',
      ],
    },
    {
      title: 'Persetujuan dan Asas Undang-undang',
      body: [
        'Nutree memproses data untuk menyediakan perkhidmatan, mengekalkan keselamatan, mematuhi kewajipan undang-undang, menjawab permintaan dan menyokong operasi produk yang sah apabila dibenarkan oleh undang-undang.',
        'Nutree meminta persetujuan berasingan apabila diperlukan untuk data kesihatan, pemprosesan AI dan imej, import Apple Health, analitik pilihan atau main semula sesi, dan komunikasi pemasaran.',
        'Persetujuan tidak dikumpul melalui kotak yang telah ditanda terlebih dahulu. Apabila Nutree merekod persetujuan, ia menyimpan versi dasar yang diterima, skop, masa dan kaedah pengesahan supaya pilihan itu dapat dibuktikan dan kemudian ditarik balik.',
      ],
    },
    {
      title: 'Cara Kami Menggunakan Maklumat',
      body: [
        'Menyediakan analisis gambar hidangan, rekod makanan, anggaran pemakanan, penjejakan kemajuan dan cadangan hidangan yang diperibadikan.',
        'Membuat dan menyelenggara akaun, mengesahkan kelayakan, mengurus aliran kerja persetujuan penjaga, memproses langganan dan menyediakan sokongan.',
        'Meningkatkan kebolehpercayaan aplikasi, mengukur prestasi ciri, mendiagnosis ralat, mencegah penyalahgunaan dan mematuhi keperluan undang-undang dan platform.',
        'Menghantar mesej perkhidmatan, peringatan, kemas kini kemajuan dan pemasaran pilihan hanya apabila dibenarkan.',
        'Kami tidak menjual data peribadi atau menggunakan data kesihatan, data kanak-kanak bawah umur atau data pemakanan sensitif untuk pengiklanan tingkah laku.',
      ],
    },
    {
      title: 'Perkhidmatan Pihak Ketiga',
      body: [
        'Nutree menggunakan pembekal perkhidmatan hanya untuk tujuan yang diperlukan bagi mengendalikan Aplikasi. Senarai ini mesti sepadan dengan SDK pengeluaran, perkhidmatan backend dan pemproses yang benar-benar digunakan.',
      ],
      table: [
        ['Pembekal pengesahan, termasuk Firebase Auth jika didayakan', 'Log masuk akaun dan pengurusan identiti', 'E-mel, ID pengguna, pengecam pengesahan'],
        ['Pembekal AI, seperti Gemini, OpenAI atau pembekal lain yang dikonfigurasikan', 'Analisis imej atau teks hidangan', 'Gambar hidangan, penerangan hidangan dan konteks pemakanan yang diperlukan untuk permintaan'],
        ['Storan objek atau pengehosan imej, seperti Cloudinary atau storan awan', 'Menyimpan gambar hidangan dan aset berkaitan', 'Gambar hidangan, URL imej, metadata storan'],
        ['RevenueCat, Apple App Store, Google Play dan Paddle (merchant of record bagi pembayaran web Nutree)', 'Pengurusan langganan dan pengesahan pembelian', 'ID pengguna aplikasi, status pembelian, metadata transaksi'],
        ['PostHog atau pembekal analitik produk', 'Analitik produk; main semula sesi hanya apabila didayakan dan sah di sisi undang-undang', 'Peristiwa penggunaan, maklumat peranti, data sesi yang disamarkan'],
        ['Sentry atau pembekal pemantauan ralat', 'Diagnostik ranap dan ralat', 'Log ranap, maklumat peranti, data diagnostik yang dibersihkan'],
        ['Apple Health atau API kesihatan platform', 'Mengimport data kesihatan/aktiviti yang dibenarkan pengguna', 'Hanya jenis data yang diluluskan oleh pengguna dalam skrin kebenaran sistem pengendalian'],
        ['Pembekal makanan, terjemahan, backend, awan dan pangkalan data', 'Pengesahan makanan, terjemahan, pemprosesan teras, storan dan penghantaran', 'Data yang diperlukan untuk ciri yang diminta atau fungsi infrastruktur'],
      ],
    },
    {
      title: 'Pemprosesan AI dan Imej',
      body: [
        'Apabila anda mengimbas atau menerangkan hidangan, Nutree mungkin menghantar imej, teks dan konteks pemakanan yang berkaitan kepada pembekal AI yang dikonfigurasikan untuk mengenal pasti makanan dan menganggarkan pemakanan.',
        'Keputusan AI ialah anggaran. Anda boleh menyemak, membetulkan atau memadam catatan hidangan dalam Aplikasi. Nutree tidak membentangkan output AI sebagai nasihat perubatan. Kalori, makro dan sasaran harian yang dikira oleh Nutree daripada maklumat kesihatan atau pemakanan ialah anggaran. Ia bukan ukuran klinikal dan bukan nasihat perubatan.',
        'Nutree akan menyelaraskan tetapan pembekal, kontrak, terma penyimpanan dan Dasar ini. Jika Nutree menggunakan sebarang data untuk latihan model di luar penyediaan perkhidmatan, ia akan meminta persetujuan berasingan apabila diperlukan.',
        'Gambar hidangan dan log AI disimpan hanya mengikut keperluan untuk sejarah hidangan, sokongan, keselamatan, pematuhan undang-undang dan aliran kerja pemadaman yang diterangkan dalam Dasar ini.',
      ],
    },
    {
      title: 'Analitik dan Main Semula Sesi',
      body: [
        'Nutree mungkin menggunakan analitik untuk memahami penggunaan produk dan meningkatkan kebolehpercayaan. Analitik sebelum persetujuan, jika digunakan, terhad kepada apa yang perlu dan tidak sepatutnya mengenal pasti pengguna kanak-kanak.',
        'Main semula sesi dinyahdayakan untuk pengguna berumur bawah 18 tahun. Bagi semua pengguna, Nutree menyamarkan medan sensitif, gambar hidangan, berat, matlamat, skrin paywall dan kandungan sensitif lain apabila alat main semula atau diagnostik digunakan.',
        'Nutree tidak menggunakan data kesihatan, data kanak-kanak atau data pemakanan sensitif untuk iklan tingkah laku, khalayak serupa (lookalike) atau tujuan pengiklanan yang serupa.',
      ],
    },
    {
      title: 'Privasi Kanak-kanak',
      body: [
        'Nutree bertujuan untuk pengguna berumur 16 tahun ke atas. Nutree tidak membenarkan pengguna bawah 16 tahun mencipta akaun atau menggunakan Aplikasi. Di bawah undang-undang Vietnam, seseorang yang berumur bawah 16 tahun ialah kanak-kanak.',
        'Ibu bapa atau penjaga sah boleh meminta akses, pembetulan, eksport, sekatan atau pemadaman data seseorang yang belum dewasa; menarik balik persetujuan; atau meminta penutupan akaun melalui Aplikasi atau di privacy@nutreeai.com.',
        'Jika Nutree mendapati bahawa ia telah mengumpul data daripada pengguna bawah 16 tahun, Nutree akan menyekat atau menghentikan pemprosesan dan memadam data tersebut seperti yang dikehendaki oleh undang-undang yang terpakai.',
        'Bagi pengguna di luar Vietnam, Nutree menggunakan had umur dan keperluan persetujuan ibu bapa tempatan. Jika Nutree mendapati bahawa ia telah mengumpul data daripada pengguna yang tidak layak tanpa kebenaran yang diperlukan, Nutree akan menyekat atau menghentikan pemprosesan dan memadam data tersebut seperti yang dikehendaki oleh undang-undang yang terpakai.',
      ],
    },
    {
      title: 'Penyimpanan Data',
      body: [
        'Nutree menyimpan data peribadi semasa akaun anda aktif dan selama yang diperlukan untuk menyediakan perkhidmatan, mematuhi undang-undang, menyelesaikan pertikaian, menguatkuasakan terma, mengekalkan keselamatan atau membuktikan sejarah persetujuan.',
        'Apabila anda memadam akaun anda, Nutree memadam atau menyahkenal pasti data akaun aktif, rekod hidangan dan gambar mengikut aliran kerja pemadamannya. Sandaran, log keselamatan, rekod pembayaran dan salinan pembekal mungkin mengikut jadual penyimpanan yang berasingan apabila perlu dari segi undang-undang atau teknikal.',
        'Rekod persetujuan mungkin disimpan apabila diperlukan untuk membuktikan bahawa persetujuan telah diperoleh, diubah atau ditarik balik.',
      ],
    },
    {
      title: 'Hak Anda',
      body: [
        'Bergantung pada undang-undang yang terpakai, anda boleh meminta akses, pembetulan, eksport, sekatan, pemadaman, bantahan atau penarikan balik persetujuan bagi data peribadi.',
        'Ibu bapa atau penjaga sah boleh menggunakan hak ini bagi pihak kanak-kanak selepas Nutree mengesahkan identiti dan kuasa peminta.',
        'Anda boleh membuat permintaan melalui Aplikasi atau dengan menghubungi privacy@nutreeai.com. Nutree akan menjawab dalam tempoh yang dikehendaki oleh undang-undang yang terpakai.',
      ],
    },
    {
      title: 'Keselamatan Data',
      body: [
        'Nutree menggunakan HTTPS/TLS semasa penghantaran, kawalan akses, perlindungan pembekal, pemantauan dan kawalan operasi yang direka untuk melindungi data peribadi.',
        'Nutree berusaha mengehadkan data sensitif dalam log, diagnostik, analitik dan aliran kerja sokongan. Pemantauan ralat sepatutnya membersihkan e-mel, nilai kesihatan, penerangan hidangan, URL imej dan muatan sensitif yang serupa apabila boleh dilaksanakan.',
        'Tiada sistem yang selamat sepenuhnya. Jika insiden data memerlukan pemberitahuan, Nutree akan memaklumkan pengguna, penjaga atau pengawal selia yang terjejas seperti yang dikehendaki oleh undang-undang yang terpakai.',
      ],
    },
    {
      title: 'Pengguna Antarabangsa dan Pemindahan',
      body: [
        'Nutree dikendalikan oleh NUTREE AI VIETNAM JOINT STOCK COMPANY. Data mungkin diproses di Vietnam dan di rantau lain tempat pembekal awan, AI, analitik, pembayaran, sokongan atau infrastruktur kami beroperasi.',
        'Jika anda berada di EU/EEA atau United Kingdom, GDPR atau UK GDPR terpakai. Nutree memproses data peribadi atas asas undang-undang berikut, seperti yang diterangkan dalam Dasar ini: pelaksanaan kontrak untuk menyediakan perkhidmatan dan langganan; persetujuan, apabila Dasar ini memintanya; kepentingan sah untuk keselamatan dan operasi produk jika dibenarkan undang-undang; dan obligasi undang-undang. Data kesihatan, pemakanan dan data berkaitan ialah data kategori khas dan diproses atas persetujuan nyata anda, yang boleh anda tarik balik. Anda boleh meminta akses, pembetulan, pemadaman, sekatan, mudah alih atau bantahan, dan anda boleh menarik balik persetujuan. Anda juga boleh membuat aduan kepada pihak berkuasa penyeliaan tempatan. Pemindahan data peribadi ke luar EEA atau United Kingdom bergantung pada perlindungan yang sesuai seperti Klausa Kontrak Standard.',
        'Umur seseorang boleh bersetuju dengan perkhidmatan digital berbeza mengikut negara dan biasanya antara 13 dan 16 tahun. Jika undang-undang tempatan memerlukan persetujuan ibu bapa di bawah umur itu, persetujuan tersebut diperlukan. Umur minimum Nutree untuk mencipta akaun atau menggunakan Aplikasi ialah 16 tahun.',
        'Jika anda berada di negara lain, termasuk Singapura, Thailand, Australia, Kanada, Jepun, Korea atau Brazil, anda mungkin mempunyai hak di bawah undang-undang tempatan, termasuk PDPA Singapura, PDPA Thailand, LGPD atau peraturan yang serupa. Anda boleh menggunakan hak tersebut melalui Aplikasi atau dengan e-mel kepada privacy@nutreeai.com.',
        'Pengguna kanak-kanak di Amerika Syarikat mungkin memerlukan persetujuan ibu bapa yang boleh disahkan di bawah COPPA jika berkenaan. Jika perlindungan rentas sempadan, subpemproses atau notis tempatan diperlukan, Nutree akan menyimpan dokumentasi dan pendedahan yang sesuai.',
      ],
    },
    {
      title: 'Data kesihatan pengguna di Amerika Syarikat',
      body: [
        'Bahagian ini terpakai kepada pengguna di Amerika Syarikat, termasuk di bawah Akta My Health My Data Washington dan undang-undang data kesihatan pengguna yang serupa di Nevada, Connecticut dan negeri lain.',
        'Data berkaitan kesihatan yang dikumpul Nutree termasuk log makanan, gambar hidangan, berat dan ukuran badan lain, tahap aktiviti, matlamat kesihatan atau pemakanan, keutamaan dan sekatan pemakanan, sejarah pemakanan, data kemajuan, serta maklumat kesihatan yang anda masukkan, termasuk data Apple Health atau platform serupa yang anda benarkan.',
        'Nutree menggunakan data ini untuk menyediakan analisis hidangan, pencatatan makanan, anggaran pemakanan, penjejakan kemajuan, cadangan hidangan diperibadikan, operasi akaun dan langganan, sokongan, keselamatan dan pematuhan undang-undang, seperti yang diterangkan dalam Dasar ini.',
        'Nutree hanya berkongsi data ini dengan kategori penyedia perkhidmatan yang disenaraikan dalam Perkhidmatan Pihak Ketiga: pengesahan, analisis hidangan AI, storan imej, pemproses langganan dan pembayaran, analitik produk, pemantauan ralat, API kesihatan platform yang anda benarkan, serta penyedia makanan, terjemahan, backend, awan dan pangkalan data. Perkongsian terhad kepada yang diperlukan untuk mengendalikan Nutree. Nutree tidak menjual data kesihatan pengguna atau data peribadi lain.',
        'Anda boleh meminta akses atau pemadaman data ini, atau menarik balik persetujuan, melalui Aplikasi, dengan e-mel kepada privacy@nutreeai.com, atau dengan mengikuti langkah pemadaman akaun di https://nutreeai.com/ms/delete-account.',
      ],
    },
    {
      title: 'Perubahan Dasar',
      body: [
        'Nutree mungkin mengemas kini Dasar ini untuk mencerminkan perubahan produk, teknologi, undang-undang atau operasi.',
        'Jika sesuatu perubahan menjejaskan secara material kanak-kanak, data sensitif atau pemprosesan yang memerlukan persetujuan, Nutree akan meminta persetujuan semula apabila dikehendaki oleh undang-undang dan bukannya bergantung semata-mata pada penggunaan berterusan.',
      ],
    },
    {
      title: 'Hubungi',
      body: [
        'Untuk soalan atau permintaan privasi, hubungi NUTREE AI VIETNAM JOINT STOCK COMPANY di privacy@nutreeai.com.',
        'Notis undang-undang boleh dihantar ke legal@nutreeai.com. Nutree mungkin menerbitkan butiran pendaftaran syarikat, alamat dan saluran permintaan tambahan dalam Aplikasi atau di laman webnya apabila ia dimuktamadkan.',
      ],
    },
  ],
};
