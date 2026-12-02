import type { BmiCopy } from '../types';

export const BMI_VI: BmiCopy = {
  metaTitle: 'Tính BMI: chỉ số khối cơ thể theo chuẩn WHO | Nutree',
  metaDescription:
    'Tính BMI từ chiều cao và cân nặng, xem nhóm phân loại của WHO, các mốc riêng cho người châu Á và khoảng cân nặng ứng với chiều cao của bạn.',
  h1: 'Tính BMI (chỉ số khối cơ thể)',
  intro:
    'Nhập tuổi, chiều cao và cân nặng để biết BMI và nhóm phân loại dành cho người trưởng thành của Tổ chức Y tế Thế giới (WHO).',
  form: {
    legend: 'Thông số của bạn',
    asian: 'Hiển thị thêm các mốc WHO cho người châu Á',
    asianHint: 'WHO ghi nhận nhiều người châu Á đã có nguy cơ tiểu đường típ 2 và bệnh tim mạch cao hơn ở BMI dưới 25.',
    outOfRange: 'Công cụ dành cho người từ 18 đến 100 tuổi, cao 120–230 cm, nặng 30–300 kg.',
  },
  result: {
    title: 'Kết quả',
    bmi: 'BMI',
    category: 'Nhóm theo WHO',
    healthy: 'Cân nặng ứng với BMI 18,5–24,9',
    healthyValue: (low, high, unit) => `${low}–${high} ${unit}`,
    asianBelow: 'BMI của bạn dưới mốc 23,0 trong các mốc dành cho người châu Á.',
    asianReached: (point) =>
      `BMI của bạn đã đạt mốc ${point} trong các mốc hành động của WHO cho người châu Á (23,0; 27,5; 32,5; 37,5).`,
  },
  categories: {
    underweight: 'Thiếu cân',
    normal: 'Bình thường',
    overweight: 'Thừa cân (tiền béo phì)',
    obese1: 'Béo phì độ I',
    obese2: 'Béo phì độ II',
    obese3: 'Béo phì độ III',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'BMI bằng cân nặng (kg) chia cho bình phương chiều cao (m). Ví dụ: 65 kg và 1,70 m cho 65 ÷ 2,89 = 22,5.',
      'WHO phân loại người trưởng thành như sau: dưới 18,50 là thiếu cân; 18,50–24,99 là bình thường; 25,00–29,99 là thừa cân (tiền béo phì); 30,00–34,99 là béo phì độ I; 35,00–39,99 là độ II; từ 40,00 là độ III. Các mốc này giống nhau cho nam và nữ, ở mọi lứa tuổi.',
      'Năm 2004, một hội đồng chuyên gia của WHO giữ các mốc trên làm phân loại quốc tế và nêu thêm các mốc hành động y tế công cộng cho người châu Á tại 23,0; 27,5; 32,5 và 37,5. Công cụ chỉ cho biết bạn đã đạt mốc nào, không đổi nhóm phân loại ở trên.',
      'Khoảng cân nặng là cân nặng ứng với BMI 18,5 và 24,9 ở chiều cao bạn nhập.',
    ],
  },
  limits: {
    title: 'Giới hạn của BMI',
    text: 'BMI chỉ dùng chiều cao và cân nặng nên không phân biệt được khối cơ với mỡ, và không cho biết mỡ nằm ở đâu. Cùng một BMI có thể ứng với lượng mỡ khác nhau, và các mốc của WHO không đổi theo tuổi, nên với người cao tuổi con số chỉ mang tính tham khảo. BMI dành cho người trưởng thành, không dùng cho trẻ em và thanh thiếu niên; phụ nữ mang thai và vận động viên cần được đánh giá theo cách khác. Kết quả là thông tin chung, không phải tư vấn y khoa hay chẩn đoán. Hãy hỏi bác sĩ về cân nặng của bạn, nhất là khi bạn mang thai, có bệnh lý hoặc có tiền sử rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'BMI bao nhiêu là bình thường?',
      answer:
        'Theo WHO, người trưởng thành có BMI từ 18,5 đến 24,99 thuộc nhóm bình thường. Với người châu Á, WHO nêu thêm mốc hành động 23,0, vì nhiều người châu Á đã có nguy cơ tiểu đường típ 2 và bệnh tim mạch cao hơn ở BMI dưới 25.',
    },
    {
      question: 'BMI được tính như thế nào?',
      answer:
        'BMI bằng cân nặng tính bằng kg chia cho bình phương chiều cao tính bằng mét. Người nặng 65 kg, cao 1,70 m có BMI khoảng 22,5.',
    },
    {
      question: 'Vì sao BMI có thể không phản ánh đúng cơ thể tôi?',
      answer:
        'BMI không phân biệt khối cơ với mỡ, nên người nhiều cơ có thể có BMI cao dù ít mỡ. BMI cũng không cho biết mỡ tập trung ở đâu: mỡ vùng bụng mang nhiều nguy cơ chuyển hoá hơn mỡ ở hông và đùi. Vì vậy WHO khuyến nghị xem BMI cùng một chỉ số phân bố mỡ như vòng eo. BMI cũng không áp dụng cho phụ nữ mang thai và vận động viên.',
    },
    {
      question: 'Tôi nên làm gì với kết quả BMI?',
      answer:
        'Xem nó là một con số tham khảo, đặt cạnh vòng eo, sức khoẻ và lối sống của bạn, và hỏi bác sĩ nếu bạn lo ngại. Công cụ này không đưa ra lời khuyên tăng hay giảm cân.',
    },
  ],
};
