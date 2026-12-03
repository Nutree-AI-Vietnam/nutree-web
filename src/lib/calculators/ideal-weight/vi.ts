import type { IdealWeightCopy } from './types';

export const IDEAL_WEIGHT_VI: IdealWeightCopy = {
  metaTitle: 'Tính cân nặng lý tưởng: khoảng cân nặng khỏe mạnh | Nutree',
  metaDescription:
    'Xem khoảng cân nặng ứng với BMI 18,5–24,9 theo chiều cao, cùng bốn công thức cân nặng lý tưởng kinh điển được trình bày như ước tính lịch sử, kèm nguồn.',
  h1: 'Tính cân nặng lý tưởng và khoảng cân nặng khỏe mạnh',
  intro:
    'Nhập giới tính và chiều cao để xem khoảng cân nặng ứng với BMI 18,5–24,9 theo chiều cao của bạn. Bên dưới là bốn công thức “cân nặng lý tưởng” kinh điển, trình bày như ước tính lịch sử. Không có một cân nặng lý tưởng duy nhất.',
  form: {
    legend: 'Thông tin của bạn',
    outOfRange: 'Công cụ dành cho người trưởng thành có chiều cao 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Kết quả của bạn',
    rangeTitle: 'Khoảng cân nặng ứng với BMI 18,5–24,9 (WHO)',
    rangeValue: (low, high, unit) => `${low}–${high} ${unit}`,
    rangeNote: 'Đây là khoảng BMI 18,5–24,9 của WHO cho người trưởng thành, áp vào chiều cao của bạn. Đây là mốc tham chiếu về sức khỏe trên trang này.',
    asian: {
      title: 'Mốc tham chiếu cho người châu Á',
      value: (kg, unit) => `${kg} ${unit} ứng với BMI 23,0`,
      note: 'WHO xác định BMI 23,0 là điểm hành động y tế công cộng đầu tiên cho người châu Á, vì nhiều người châu Á đã có nguy cơ mắc đái tháo đường típ 2 và bệnh tim cao hơn ở mức BMI dưới 25. Đây là một mốc tham chiếu, không phải mục tiêu.',
    },
    classicTitle: 'Các công thức kinh điển (ước tính lịch sử)',
    classicNote:
      'Các công thức này được xây dựng từ bảng chiều cao – cân nặng và để tính liều thuốc, không phải làm mục tiêu sức khỏe. Chúng biến chiều cao thành một con số và bỏ qua tuổi, vóc dáng và chủng tộc. Chúng chỉ được nêu để tham khảo.',
    formulas: {
      devine: { name: 'Devine', year: '1974' },
      robinson: { name: 'Robinson', year: '1983' },
      miller: { name: 'Miller', year: '1983' },
      hamwi: { name: 'Hamwi', year: '1964' },
    },
    formulaValue: (kg, unit) => `${kg} ${unit}`,
    belowFiveFeet:
      'Các công thức kinh điển được viết cho chiều cao từ 5 feet (152,4 cm) trở lên, nên không hiển thị ở chiều cao này. Khoảng BMI ở trên vẫn áp dụng.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Khoảng cân nặng là cân nặng tại BMI 18,5 và tại BMI 24,9 theo chiều cao của bạn, tức BMI × chiều cao (mét) bình phương. BMI 18,5–24,9 nằm trong “mức bình thường” của phân loại WHO cho người trưởng thành (18,50–24,99), và giá trị này giống nhau ở nam và nữ. Ví dụ, ở 1,70 m khoảng cân nặng là 18,5 × 2,89 = 53,5 kg đến 24,9 × 2,89 = 72,0 kg.',
      'Trên trang tiếng Việt, công cụ còn cho biết cân nặng tại BMI 23,0, điểm đầu tiên trong các điểm hành động y tế công cộng mà một hội đồng chuyên gia WHO năm 2004 xác định cho người châu Á (23,0; 27,5; 32,5; 37,5). Các ngưỡng của WHO vẫn được giữ làm phân loại quốc tế.',
      'Bốn công thức kinh điển ước tính cân nặng chỉ từ chiều cao, dưới dạng một hằng số cộng với một hệ số cho mỗi inch trên 5 feet. Devine (1974): nam 50 kg + 2,3 kg mỗi inch, nữ 45,5 kg + 2,3 kg mỗi inch. Robinson (1983): nam 52 kg + 1,9 kg, nữ 49 kg + 1,7 kg. Miller (1983): nam 56,2 kg + 1,41 kg, nữ 53,1 kg + 1,36 kg. Hamwi (1964): nam 106 lb + 6 lb, nữ 100 lb + 5 lb, được đổi sang kilôgam ở đây.',
      'Pai và Paloucek (2000) lần theo nguồn gốc các phương trình này đến bảng chiều cao – cân nặng và việc tính liều thuốc. Phương trình của Devine khớp với một quy tắc cũ rút ra từ các bảng đó, và các phương trình sau này khớp theo bảng của công ty bảo hiểm cho kết quả tương tự. Chúng gần nhau vì các bảng gốc nhìn chung thống nhất, chứ không phải vì chúng định nghĩa cân nặng khỏe mạnh.',
      'Vì mỗi công thức chỉ cho một con số theo chiều cao, không công thức nào cho biết cân nặng khỏe mạnh của riêng bạn. Khoảng BMI là mốc tham chiếu về sức khỏe trên trang này, và nó cũng có giới hạn riêng, nêu bên dưới.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Không có một cân nặng lý tưởng duy nhất. BMI chỉ dùng chiều cao và cân nặng nên không phân biệt được cơ với mỡ, không cho biết mỡ nằm ở đâu, và giá trị của WHO không thay đổi theo tuổi hay giới. WHO lưu ý rằng cùng một chỉ số BMI có thể không tương ứng với cùng mức mỡ cơ thể ở các nhóm dân cư khác nhau. Các công thức kinh điển được xây dựng để tính liều thuốc, và các bác sĩ vẫn dùng chúng thường ưu tiên một khoảng cân nặng hơn một con số duy nhất. Công cụ dành cho người trưởng thành. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán, và không cho biết bạn nên tăng hay giảm cân. Hãy hỏi bác sĩ về cân nặng của bạn, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Cân nặng lý tưởng của tôi là bao nhiêu?',
      answer:
        'Không có một cân nặng lý tưởng duy nhất. Trang này cho bạn khoảng cân nặng ứng với BMI 18,5–24,9 theo chiều cao, là khoảng tham chiếu của WHO cho người trưởng thành, cùng bốn công thức kinh điển như ước tính lịch sử.',
    },
    {
      question: 'Vì sao bốn công thức cho kết quả khác nhau?',
      answer:
        'Chúng xuất phát từ các bảng và quy tắc khác nhau. Devine và Hamwi là quy tắc đơn giản, còn Robinson và Miller được khớp theo bảng chiều cao – cân nặng của Metropolitan Life năm 1959 và 1983. Ở 170 cm, bốn con số chênh nhau dưới 2 kg, rất nhỏ so với độ rộng của khoảng BMI.',
    },
    {
      question: 'Các công thức này có phải mục tiêu sức khỏe không?',
      answer:
        'Không. Chúng được xây dựng từ bảng chiều cao – cân nặng và để tính liều thuốc, nơi chúng được dùng thay cho khối lượng nạc của cơ thể. Chúng không được thiết kế để cho biết cân nặng nào là khỏe mạnh nhất, và khoảng BMI mới là mốc tham chiếu về sức khỏe ở đây.',
    },
    {
      question: 'Vì sao khoảng BMI rộng như vậy?',
      answer:
        'Những người cùng chiều cao vẫn khác nhau về vóc dáng, nên một cân nặng không thể vừa với tất cả. Ở 1,70 m, khoảng này đi từ 53,5 kg đến 72,0 kg, chênh khoảng 18 kg. Cân nặng nằm ở đâu trong khoảng đó cũng cho BMI trong 18,5–24,9.',
    },
    {
      question: 'Vì sao các công thức kinh điển không hiện ở chiều cao của tôi?',
      answer:
        'Chúng được viết cho chiều cao từ 5 feet (152,4 cm) trở lên, vì chúng cộng một lượng cố định cho mỗi inch vượt mức đó. Dưới 152,4 cm, công cụ chỉ hiển thị khoảng BMI.',
    },
  ],
};
