import type { BodyFatCopy } from './types';

export const BODY_FAT_VI: BodyFatCopy = {
  metaTitle: 'Tính tỷ lệ mỡ cơ thể: ước tính theo Hải quân Mỹ | Nutree',
  metaDescription:
    'Ước tính tỷ lệ mỡ cơ thể từ chiều cao, vòng cổ, vòng eo (và vòng mông ở nữ) theo phương pháp đo chu vi của Hải quân Mỹ, kèm cách đo và sai số cần biết.',
  h1: 'Tính tỷ lệ mỡ cơ thể',
  intro:
    'Nhập chiều cao, vòng cổ, vòng eo (và vòng mông nếu là nữ) để ước tính tỷ lệ mỡ cơ thể theo phương pháp đo chu vi của Hải quân Mỹ. Đây là ước tính với sai số vài điểm phần trăm, không phải kết quả đo trực tiếp.',
  form: {
    legend: 'Số đo của bạn',
    neck: 'Vòng cổ',
    waist: 'Vòng eo',
    hip: 'Vòng mông',
    optional: 'không bắt buộc',
    measureTitle: 'Cách đo',
    measure: {
      height: 'Chiều cao: đứng thẳng, không đi giày.',
      neck: 'Vòng cổ: đo ngay dưới thanh quản (chỗ yết hầu), thước dây áp phẳng vào da.',
      waist: 'Vòng eo: đo ở chỗ nhỏ nhất của thân, thước dây nằm ngang và áp phẳng vào da.',
      waistMale: 'Vòng eo: đo ngang rốn, thước dây nằm ngang và áp phẳng vào da.',
      hip: 'Vòng mông: đo quanh chỗ rộng nhất của mông, thước dây nằm ngang.',
    },
    outOfRange:
      'Hãy kiểm tra lại số đo. Công cụ nhận chiều cao 120–230 cm (47–91 in), vòng cổ 20–70 cm (8–28 in), vòng eo 40–250 cm (16–98 in) và vòng mông 50–250 cm (20–98 in).',
    failures: {
      'waist-not-above-neck': 'Vòng eo (cộng vòng mông, với nữ) phải lớn hơn vòng cổ. Hãy kiểm tra lại các số đo này.',
      implausible: 'Các số đo này cho giá trị nằm ngoài phạm vi phương pháp biểu diễn được. Hãy kiểm tra lại.',
    },
  },
  result: {
    title: 'Kết quả của bạn',
    bodyFat: 'Tỷ lệ mỡ cơ thể ước tính',
    percent: '%',
    fatMass: 'Khối lượng mỡ ước tính',
    leanMass: 'Khối lượng nạc ước tính',
    estimateNote:
      'Đây là ước tính. Sai số chuẩn của phương pháp được ghi nhận là 3 đến 4 điểm phần trăm mỡ cơ thể, nên giá trị đo thực tế có thể cao hơn hoặc thấp hơn vài điểm. Quét DEXA hoặc một phép đo tương tự cho giá trị đo trực tiếp.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Phương pháp Hải quân Mỹ ước tính tỷ trọng cơ thể từ các số đo chu vi và chiều cao, rồi đổi tỷ trọng sang tỷ lệ mỡ bằng công thức Siri: tỷ lệ mỡ % = 495 ÷ tỷ trọng − 450. Các phương trình do Hodgdon và Beckett (Trung tâm Nghiên cứu Sức khỏe Hải quân, 1984) xây dựng trên một nhóm thủy thủ.',
      'Với độ dài tính bằng cm và logarit cơ số 10, tỷ trọng ở nam là 1,0324 − 0,19077 × log10(eo − cổ) + 0,15456 × log10(chiều cao). Ở nữ là 1,29579 − 0,35004 × log10(eo + mông − cổ) + 0,22100 × log10(chiều cao).',
      'Ví dụ, một người nam cao 178 cm, vòng cổ 38 cm, vòng eo 86 cm có eo − cổ = 48 cm. Tỷ trọng là 1,0324 − 0,19077 × 1,6812 + 0,15456 × 2,2504 = 1,0595, nên tỷ lệ mỡ là 495 ÷ 1,0595 − 450 = 17,2%.',
      'Nếu bạn nhập thêm cân nặng, công cụ nhân cân nặng với tỷ lệ ước tính để ra khối lượng mỡ, phần còn lại là khối lượng nạc, tức mọi thứ không phải mỡ: cơ, xương, nước và nội tạng.',
      'Công cụ cho bạn con số kèm sai số của phương pháp và không gắn nhãn phân loại nào lên con số đó.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Mọi con số đều là ước tính. Sai số chuẩn của phương pháp được ghi nhận là 3 đến 4 điểm phần trăm mỡ cơ thể. Trong một nghiên cứu trên lính thủy đánh bộ Mỹ, phương pháp có xu hướng cho kết quả cao ở người ít mỡ và thấp ở người nhiều mỡ hơn, và trong một nghiên cứu năm 2023 trên tân binh, kết quả thấp hơn DXA trung bình khoảng 6 điểm, nên sai số không chỉ là ngẫu nhiên. Các tác giả nghiên cứu trên lính thủy đánh bộ kết luận phương pháp không phù hợp khi cần đo định lượng thành phần cơ thể. Vị trí đặt thước dây cũng làm kết quả thay đổi. Công cụ dành cho người trưởng thành. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán, và không cho biết cơ thể bạn nên như thế nào. Hãy hỏi bác sĩ hoặc chuyên gia y tế về thành phần cơ thể, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Phương pháp đo mỡ cơ thể của Hải quân Mỹ chính xác đến đâu?',
      answer:
        'Sai số chuẩn của ước tính được ghi nhận là 3 đến 4 điểm phần trăm mỡ cơ thể, và người đo đã được huấn luyện lặp lại số đo trong khoảng 1 điểm. So với DXA, phương pháp có lúc cao hơn, có lúc thấp hơn giá trị đo tùy nhóm người, nên hãy xem kết quả là ước tính sơ bộ.',
    },
    {
      question: 'Công cụ có cho biết con số của tôi tốt hay xấu không?',
      answer:
        'Không. Công cụ chỉ đưa ra một con số, không đưa ra nhận xét. Một ước tính sai số vài điểm không nói được nhiều về từng người, và nhãn phân loại sẽ gợi ra độ chính xác mà phương pháp không có. Nếu bạn băn khoăn về thành phần cơ thể hay sức khỏe, hãy hỏi bác sĩ.',
    },
    {
      question: 'Đo vòng cổ, vòng eo và vòng mông thế nào?',
      answer:
        'Dùng thước dây mềm, áp phẳng vào da. Đo vòng cổ ngay dưới thanh quản. Đo vòng eo ngang rốn với nam, và ở chỗ nhỏ nhất của thân với nữ. Với nữ, đo vòng mông quanh chỗ rộng nhất của mông. Đo chiều cao khi đứng thẳng, không đi giày.',
    },
    {
      question: 'Vì sao với nam, vòng eo phải lớn hơn vòng cổ?',
      answer:
        'Phương trình lấy logarit của hiệu eo − cổ, mà logarit chỉ tồn tại khi hiệu đó lớn hơn 0. Nếu công cụ không hiện kết quả, hãy kiểm tra bạn đã đo cả hai vị trí và nhập cùng một đơn vị.',
    },
    {
      question: 'Cách này khác BMI thế nào?',
      answer:
        'BMI chỉ dùng cân nặng và chiều cao. Phương pháp này dùng chiều cao và các số đo chu vi, còn cân nặng là tùy chọn: chỉ dùng để tách cân nặng thành khối lượng mỡ và khối lượng nạc. Cả hai đều là ước tính và không phải chẩn đoán.',
    },
  ],
};
