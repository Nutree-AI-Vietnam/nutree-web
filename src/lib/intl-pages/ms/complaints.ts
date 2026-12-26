import type { LegalPageContent } from '../../legal-content';
import { LEGAL_COMPANY } from '../../legal-company';

export const complaints: LegalPageContent = {
  title: 'Aduan dan Sokongan',
  description:
    'Cara Nutree menerima dan menyelesaikan maklum balas, permintaan sokongan dan aduan tentang akaun, pembayaran dan data.',
  toc: 'Kandungan',
  backHome: 'Kembali ke Laman Utama',
  home: 'Laman Utama',
  copyright: 'Nutree. Hak cipta terpelihara.',
  links: { privacy: 'Dasar Privasi', terms: 'Terma Perkhidmatan' },
  tableHeaders: ['Langkah', 'Peringkat', 'Masa yang dinyatakan di halaman ini'],
  effectiveDate: LEGAL_COMPANY.effectiveDate,
  updatedDate: '28/11/2026',
  version: '1.1',
  sections: [
    {
      title: 'Skop dan prinsip',
      body: [
        `Terpakai kepada sokongan dan aduan tentang akaun, ciri, harga, pembayaran, pembaharuan, penamatan, data dan kualiti perkhidmatan Nutree. Pembekal: ${LEGAL_COMPANY.legalNameEn}. Alamat: ${LEGAL_COMPANY.addressEn}.`,
        'Penerimaan aduan tidak dikenakan sebarang bayaran. Kami bertindak dengan suci hati, melindungi maklumat pengirim, dan tidak akan meminta kata laluan, OTP, CVV atau nombor kad pembayaran penuh.',
      ],
    },
    {
      title: 'Saluran penerimaan',
      body: [
        `E-mel syarikat yang diterbitkan: ${LEGAL_COMPANY.email}.`,
        `Bantuan pembayaran dan akses menggunakan hubungan yang sama seperti Dasar Pembayaran: [Facebook Messenger](https://m.me/1019820571221637) atau ${LEGAL_COMPANY.email}.`,
        'Sokongan/maklum balas dalam aplikasi apabila tersedia.',
        `Surat bertulis: ${LEGAL_COMPANY.legalNameEn}, ${LEGAL_COMPANY.addressEn}.`,
        `Laman web: ${LEGAL_COMPANY.websiteDisplay}.`,
        'Halaman ini tidak menyusun keutamaan hubungan ini atau menerbitkan tarikh akhir balasan.',
      ],
    },
    {
      title: 'Maklumat yang perlu diberikan',
      body: [
        'Nama/akaun dan e-mel berdaftar.',
        'Apa yang berlaku, bila, dan ciri atau pelan yang mana.',
        'Resit daripada saluran yang mengenakan caj kepada anda — Apple, Google Play, Paddle atau pemindahan VietQR — jika aduan berkaitan pembayaran. Anda boleh menyembunyikan butiran yang tidak diperlukan.',
        'Tangkapan skrin, versi aplikasi, peranti dan langkah yang telah dicuba.',
        'Hasil yang diingini. Jangan sekali-kali menghantar kata laluan, OTP atau nombor kad penuh.',
      ],
    },
    {
      title: 'Proses',
      body: [
        'Halaman ini tidak menerbitkan komitmen 3, 7 atau 15 hari bekerja. Tiada tarikh akhir gantian dinyatakan di sini.',
      ],
      table: [
        ['1', 'Penerimaan & pengelasan', 'Tiada tarikh akhir diterbitkan di halaman ini'],
        ['2', 'Pengesahan', 'Tiada tarikh akhir diterbitkan di halaman ini'],
        ['3', 'Cadangan penyelesaian', 'Tiada tarikh akhir diterbitkan di halaman ini'],
        ['4', 'Kes kompleks', 'Tiada tarikh akhir diterbitkan di halaman ini'],
        ['5', 'Keputusan / pertimbangan semula', 'Tiada tarikh akhir diterbitkan di halaman ini'],
      ],
    },
    {
      title: 'Keputusan dan peningkatan aduan',
      body: [
        'Hasil boleh merangkumi panduan, pembetulan pepijat, bantuan hak akses atau balasan bertulis. Nutree menyokong bayaran balik dalam tempoh 14 hari selepas pembelian, merangkumi pembelian VietQR dan web, Google Play serta App Store. Bagi pembelian App Store, Apple memutuskan bayaran balik mengikut prosesnya sendiri. Google Play menyemak permintaan bayaran balik yang dibuat dalam tempoh 48 jam selepas caj. Selepas itu, Nutree menyemaknya. Lihat dasar Pembatalan dan Bayaran Balik.',
        'Anda boleh meminta pertimbangan semula dengan bukti baharu. Anda juga boleh menghubungi pihak berkuasa pengguna atau mahkamah di bawah undang-undang Vietnam. Hak pengguna yang tidak boleh diketepikan tidak dihadkan oleh dasar ini.',
      ],
    },
  ],
};
