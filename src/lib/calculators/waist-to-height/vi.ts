import type { WaistToHeightCopy } from './types';

export const WAIST_TO_HEIGHT_VI: WaistToHeightCopy = {
  metaTitle: 'Tính tỷ lệ vòng eo/chiều cao: nhóm theo NICE | Nutree',
  metaDescription:
    'Chia vòng eo cho chiều cao để xem tỷ lệ và nhóm tương ứng theo NICE, kèm cách đo vòng eo và thông điệp giữ vòng eo dưới một nửa chiều cao.',
  h1: 'Tính tỷ lệ vòng eo/chiều cao',
  intro:
    'Nhập vòng eo và chiều cao theo cùng một đơn vị để biết tỷ lệ vòng eo/chiều cao và nhóm NICE mà tỷ lệ đó thuộc về. Thông điệp đơn giản của NICE là giữ vòng eo dưới một nửa chiều cao.',
  form: {
    legend: 'Số đo của bạn',
    unitMetric: 'cm',
    unitImperial: 'in',
    waist: 'Vòng eo',
    height: 'Chiều cao',
    measureTitle: 'Cách đo vòng eo (theo NICE)',
    measureSteps: [
      'Tìm xương sườn dưới cùng và đỉnh xương hông.',
      'Quấn thước dây quanh eo, ở giữa hai điểm này, tức ngay trên rốn.',
      'Thở ra tự nhiên rồi mới đọc số đo.',
      'Đo vòng eo và chiều cao cùng một đơn vị, cùng là cm hoặc cùng là inch.',
    ],
    outOfRange: 'Công cụ dành cho người trưởng thành có vòng eo 40–250 cm (16–98 in) và chiều cao 120–230 cm (47–91 in).',
  },
  result: {
    title: 'Kết quả của bạn',
    ratio: 'Tỷ lệ vòng eo/chiều cao',
    band: 'Nhóm theo NICE',
    bands: {
      below: { label: 'Dưới 0,4', text: 'NICE không đưa ra nhóm nào cho tỷ lệ dưới 0,4.' },
      healthy: {
        label: 'Mỡ vùng bụng ở mức lành mạnh (0,4 đến 0,49)',
        text: 'NICE mô tả nhóm này là không làm tăng nguy cơ sức khỏe.',
      },
      increased: {
        label: 'Mỡ vùng bụng tăng (0,5 đến 0,59)',
        text: 'NICE mô tả nhóm này là cho thấy nguy cơ sức khỏe tăng.',
      },
      high: {
        label: 'Mỡ vùng bụng cao (0,6 trở lên)',
        text: 'NICE mô tả nhóm này là cho thấy nguy cơ sức khỏe tăng thêm.',
      },
    },
    message: 'Thông điệp của NICE: hãy cố giữ vòng eo dưới một nửa chiều cao, tức tỷ lệ dưới 0,5.',
    halfHeight: (value, unit) => `Một nửa chiều cao của bạn là ${value} ${unit}.`,
    appliesTo:
      'NICE cho biết các nhóm này dùng được cho người có BMI dưới 35, cả hai giới và mọi chủng tộc, kể cả người trưởng thành có khối cơ lớn. Công cụ này dành cho người trưởng thành và không biết BMI của bạn.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Tỷ lệ vòng eo/chiều cao là chu vi vòng eo chia cho chiều cao, cùng một đơn vị. Ví dụ, 96,5 cm ÷ 170 cm = 0,57 và 38 in ÷ 67 in = 0,57; NICE nêu cả hai ví dụ này. Công cụ làm tròn tỷ lệ đến hai chữ số thập phân, như các ví dụ đó.',
      'Hướng dẫn NG246 của NICE (Quản lý thừa cân và béo phì, 2025) phân loại mức mỡ tập trung vùng bụng theo tỷ lệ này. Tỷ lệ từ 0,4 đến 0,49 là mức lành mạnh, cho thấy không tăng nguy cơ sức khỏe. Từ 0,5 đến 0,59 là mức tăng, cho thấy nguy cơ sức khỏe tăng. Từ 0,6 trở lên là mức cao, cho thấy nguy cơ sức khỏe tăng thêm. NICE không đưa ra nhóm nào dưới 0,4. Các nguy cơ NICE nêu gồm đái tháo đường típ 2, tăng huyết áp và bệnh tim mạch.',
      'NICE cho biết các nhóm này dùng được cho người có BMI dưới 35, cả hai giới và mọi chủng tộc, kể cả người trưởng thành có khối cơ lớn. NICE khuyên dùng tỷ lệ này cùng với BMI ở người trưởng thành có BMI dưới 35, vì người có BMI trên 35 gần như luôn có tỷ lệ cao.',
      'Thông điệp đơn giản của NICE là cố giữ vòng eo dưới một nửa chiều cao, tức tỷ lệ dưới 0,5. NICE cũng khuyến khích người trưởng thành có BMI dưới 35 tự đo tỷ lệ của mình và tìm lời khuyên từ nhân viên y tế nếu số đo cho thấy nguy cơ sức khỏe tăng.',
      'Để đo vòng eo, NICE hướng dẫn tìm xương sườn dưới cùng và đỉnh xương hông, quấn thước dây quanh eo ở giữa hai điểm đó (ngay trên rốn) và thở ra tự nhiên trước khi đọc số đo.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Tỷ lệ này đến từ hai số đo và cho biết vòng eo so với chiều cao như thế nào. Nó đo mức mỡ tập trung vùng bụng, không đo thể lực hay sức khỏe nói chung, và không nói gì về một con người ngoài con số đó. Các nhóm của NICE dành cho người trưởng thành, còn công cụ không biết tuổi hay BMI của bạn, nên hãy tự kiểm tra xem chúng có áp dụng cho bạn không. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán. Hãy hỏi bác sĩ hoặc chuyên gia y tế về các số đo của bạn, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Tỷ lệ vòng eo/chiều cao lành mạnh là bao nhiêu?',
      answer:
        'NICE gọi tỷ lệ từ 0,4 đến 0,49 là mức mỡ vùng bụng lành mạnh, cho thấy không tăng nguy cơ sức khỏe. Thông điệp đơn giản của NICE là giữ vòng eo dưới một nửa chiều cao, tức tỷ lệ dưới 0,5.',
    },
    {
      question: 'Các nhóm này có áp dụng như nhau cho nam và nữ, và cho mọi chủng tộc không?',
      answer:
        'NICE cho biết các phân loại dùng được cho người có BMI dưới 35, cả hai giới và mọi chủng tộc, kể cả người trưởng thành có khối cơ lớn. Hội đồng của NICE thấy các ngưỡng từ từng nghiên cứu nhìn chung quanh mức 0,5 ở mọi chủng tộc và cả hai giới.',
    },
    {
      question: 'Vì sao dùng tỷ lệ này cùng với BMI?',
      answer:
        'Hội đồng của NICE lưu ý rằng BMI không đo trực tiếp mức mỡ vùng bụng, còn tỷ lệ vòng eo/chiều cao ước tính sát hơn vì dùng chu vi vòng eo. NICE khuyên dùng cả hai ở người trưởng thành có BMI dưới 35.',
    },
    {
      question: 'Tỷ lệ từ 0,5 trở lên có nghĩa là gì?',
      answer:
        'NICE mô tả mức 0,5 đến 0,59 là cho thấy nguy cơ sức khỏe tăng và từ 0,6 trở lên là nguy cơ tăng thêm, đồng thời khuyến khích người có BMI dưới 35 tìm lời khuyên từ nhân viên y tế nếu số đo cho thấy nguy cơ tăng. Công cụ không thể nói tỷ lệ đó có ý nghĩa gì với riêng bạn; bác sĩ thì có thể.',
    },
    {
      question: 'Chính xác thì đo vòng eo ở đâu?',
      answer:
        'Cách của NICE: tìm xương sườn dưới cùng và đỉnh xương hông, quấn thước dây quanh eo ở giữa hai điểm đó, tức ngay trên rốn, và thở ra tự nhiên trước khi đọc số đo. Đo chiều cao cùng một đơn vị.',
    },
  ],
};
