import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// ms: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['ja']> = {
  'bmi': {
      name: 'Kalkulator BMI',
      summary:
        'Kira indeks jisim badan (BMI) anda daripada tinggi dan berat, dan lihat kategori dewasanya mengikut WHO.',
    },
  'bmr': {
      name: 'Kalkulator BMR',
      summary: 'Lihat tenaga yang digunakan tubuh anda semasa rehat daripada tiga persamaan secara bersebelahan: Mifflin-St Jeor, Harris-Benedict yang disemak semula dan Katch-McArdle.',
    },
  'body-fat': {
      name: 'Kalkulator lemak badan',
      summary: 'Anggarkan peratusan lemak badan daripada ukuran leher, pinggang dan tinggi dengan kaedah ukur lilit Tentera Laut AS.',
    },
  'calorie-deficit': {
      name: 'Kalkulator defisit kalori',
      summary: 'Pilih kadar untuk melihat kalori penyelenggaraan anda, defisit harian dan sasaran harian yang terhasil.',
    },
  'calories-burned': {
      name: 'Kalkulator kalori terbakar',
      summary:
        'Masukkan berat anda, pilih aktiviti dan tempoh dalam minit untuk melihat kalori bagi sesi itu dan bagi sejam, dikira daripada nilai MET aktiviti tersebut.',
    },
  'heart-rate-zones': {
      name: 'Kalkulator zon kadar denyutan jantung',
      summary:
        'Masukkan umur anda untuk melihat anggaran kadar denyutan jantung maksimum serta julat sasaran sederhana dan berat, dan versi rizab kadar denyutan jantung jika anda tahu kadar rehat anda.',
    },
  'ideal-weight': {
      name: 'Kalkulator julat berat badan sihat',
      summary: 'Lihat julat berat yang sepadan dengan julat BMI sihat WHO pada ketinggian anda, bersama empat formula berat ideal klasik sebagai anggaran sejarah.',
    },
  'macro': {
      name: 'Kalkulator makro',
      summary: 'Bahagikan kalori harian anda kepada gram protein, karbohidrat dan lemak mengikut matlamat anda, dan semak setiap satu dengan julat untuk orang dewasa.',
    },
  'protein': {
      name: 'Kalkulator protein',
      summary:
        'Lihat julat protein harian mengikut berat badan dan kumpulan anda, berdasarkan nilai gram per kilogram yang bersumber.',
    },
  'sleep': {
      name: 'Kalkulator tidur',
      summary:
        'Pilih kumpulan umur dan masukkan waktu bangun atau waktu tidur untuk melihat waktu yang sesuai dengan tempoh tidur yang disyorkan, dengan pilihan kitaran 90 minit untuk orang dewasa.',
    },
  'tdee': {
      name: 'Kalkulator TDEE',
      summary: 'Anggarkan kalori yang anda bakar dalam sehari dan sasaran harian dengan persamaan Mifflin-St Jeor.',
    },
  'waist-to-height': {
      name: 'Kalkulator nisbah pinggang kepada tinggi',
      summary: 'Bahagikan ukuran pinggang dengan tinggi anda untuk melihat nisbah dan jalur NICE-nya, dengan mesej supaya pinggang anda kekal kurang daripada separuh tinggi anda.',
    },
  'water-intake': {
      name: 'Kalkulator pengambilan air',
      summary: 'Lihat jumlah air harian yang mencukupi menurut EFSA dan US National Academies secara bersebelahan, dalam liter dan gelas.',
    },
  micronutrients: {
      name: 'Kalkulator mikronutrien',
      summary: 'Lihat zat besi, serat dan kalium sehari, dengan had natrium dan gula tambahan, mengikut umur dan jantina, serta vitamin dan mineral lain',
    },
};
