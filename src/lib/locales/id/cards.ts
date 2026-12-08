import type { CalculatorCard } from '../../calculators/types';
import type { CalculatorTool } from '../../calculator-tools';

// id: translation of the English source. See docs/adding-a-language.md.
export const cards: Record<CalculatorTool, CalculatorCard['ja']> = {
  'bmi': {
      name: 'Kalkulator BMI',
      summary:
        'Hitung indeks massa tubuh (BMI) dari tinggi dan berat badan, lalu lihat kategori dewasanya menurut WHO.',
    },
  'bmr': {
      name: 'Kalkulator BMR',
      summary: 'Lihat energi yang digunakan tubuh Anda saat istirahat dari tiga persamaan sekaligus: Mifflin-St Jeor, Harris-Benedict revisi, dan Katch-McArdle.',
    },
  'body-fat': {
      name: 'Kalkulator lemak tubuh',
      summary: 'Perkirakan persentase lemak tubuh dari ukuran leher, pinggang, dan tinggi badan dengan metode lingkar tubuh US Navy.',
    },
  'calorie-deficit': {
      name: 'Kalkulator defisit kalori',
      summary: 'Pilih laju penurunan untuk melihat kalori pemeliharaan, defisit harian, dan target harian yang tersisa.',
    },
  'calories-burned': {
      name: 'Kalkulator kalori terbakar',
      summary:
        'Masukkan berat badan, pilih aktivitas dan durasinya dalam menit untuk melihat kalori per sesi dan per jam, dihitung dari nilai MET aktivitas tersebut.',
    },
  'heart-rate-zones': {
      name: 'Kalkulator zona detak jantung',
      summary:
        'Masukkan usia Anda untuk melihat perkiraan detak jantung maksimum serta rentang target intensitas sedang dan berat, plus versi cadangan detak jantung jika Anda tahu detak jantung istirahat Anda.',
    },
  'ideal-weight': {
      name: 'Kalkulator rentang berat badan sehat',
      summary: 'Lihat rentang berat badan yang sesuai dengan rentang BMI sehat WHO untuk tinggi badan Anda, berdampingan dengan empat rumus berat badan ideal klasik sebagai perkiraan historis.',
    },
  'macro': {
      name: 'Kalkulator makro',
      summary: 'Bagi kalori harian Anda menjadi gram protein, karbohidrat, dan lemak sesuai tujuan Anda, lalu bandingkan masing-masing dengan rentang untuk orang dewasa.',
    },
  'protein': {
      name: 'Kalkulator protein',
      summary:
        'Lihat rentang kebutuhan protein harian untuk berat badan dan kelompok Anda, berdasarkan nilai gram per kilogram yang bersumber jelas.',
    },
  'sleep': {
      name: 'Kalkulator tidur',
      summary:
        'Pilih kelompok usia dan masukkan jam bangun atau jam tidur untuk melihat waktu yang sesuai dengan durasi tidur yang direkomendasikan, dengan pilihan siklus 90 menit untuk orang dewasa.',
    },
  'tdee': {
      name: 'Kalkulator TDEE',
      summary: 'Perkirakan kalori yang Anda bakar dalam sehari dan target harian dengan persamaan Mifflin-St Jeor.',
    },
  'waist-to-height': {
      name: 'Kalkulator rasio pinggang-tinggi badan',
      summary: 'Bagi lingkar pinggang dengan tinggi badan untuk melihat rasionya dan kategori NICE-nya, dengan pesan untuk menjaga lingkar pinggang di bawah setengah tinggi badan.',
    },
  'water-intake': {
      name: 'Kalkulator kebutuhan air minum',
      summary: 'Lihat kecukupan total air per hari dari EFSA dan US National Academies secara berdampingan, dalam liter dan gelas.',
    },
  micronutrients: {
      name: 'Kalkulator mikronutrien',
      summary: 'Lihat zat besi, serat, dan kalium harian, plus batas natrium dan gula tambahan, menurut umur dan jenis kelamin, beserta vitamin dan mineral lain',
    },
};
