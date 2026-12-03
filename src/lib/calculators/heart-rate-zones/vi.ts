import type { HeartRateZonesCopy } from './types';

export const HEART_RATE_ZONES_VI: HeartRateZonesCopy = {
  metaTitle: 'Tính nhịp tim mục tiêu: vùng nhịp tim theo tuổi | Nutree',
  metaDescription:
    'Ước tính nhịp tim tối đa theo 220 − tuổi và theo Tanaka, rồi hai vùng nhịp tim mục tiêu mức vừa và mức mạnh theo Hiệp hội Tim mạch Hoa Kỳ, kèm nguồn.',
  h1: 'Tính nhịp tim mục tiêu',
  intro:
    'Nhập tuổi và nhịp tim lúc nghỉ nếu bạn biết, để xem hai ước tính nhịp tim tối đa cùng vùng nhịp tim mục tiêu mức vừa và mức mạnh, kèm công thức và giới hạn của chúng.',
  form: {
    legend: 'Thông tin của bạn',
    age: 'Tuổi (năm)',
    resting: 'Nhịp tim lúc nghỉ, không bắt buộc (nhịp/phút)',
    restingHint: 'Đếm khi bạn đang bình tĩnh, ngồi hoặc nằm yên. Để trống nếu muốn bỏ qua bản theo nhịp tim dự trữ.',
    outOfRange: 'Công cụ dành cho người trưởng thành từ 18 đến 80 tuổi.',
    restingRejected: 'Nhịp tim lúc nghỉ phải là số nguyên từ 30 đến 120 nhịp/phút, nên bản theo nhịp tim dự trữ không được hiển thị.',
  },
  result: {
    title: 'Kết quả của bạn',
    maxTitle: 'Nhịp tim tối đa ước tính',
    byAge: '220 − tuổi',
    tanaka: 'Tanaka: 208 − 0,7 × tuổi',
    bpm: 'nhịp/phút',
    rangesTitle: 'Vùng mục tiêu theo tỷ lệ so với mức tối đa',
    moderate: 'Cường độ vừa, 50–70%',
    vigorous: 'Cường độ mạnh, 70–85%',
    reserveTitle: 'Theo nhịp tim dự trữ (phương pháp Karvonen)',
    reserveHint:
      'Nhập nhịp tim lúc nghỉ để xem hai vùng trên tính theo nhịp tim dự trữ, tức là nhịp tim tối đa trừ nhịp tim lúc nghỉ.',
    spread:
      'Đây là giá trị trung bình của nhóm người. Nhịp tim tối đa thật của bạn có thể lệch khá xa cả hai công thức, nên hãy xem các con số là gợi ý sơ bộ, không phải giới hạn hay mức phải đạt chính xác.',
    medication:
      'Nếu bạn đang dùng thuốc tim mạch, chẳng hạn thuốc chẹn beta, hoặc có bệnh tim, nhịp tim của bạn đáp ứng khác đi và các vùng này có thể không áp dụng cho bạn. Hãy hỏi bác sĩ mức nhịp tim nào phù hợp với bạn.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Nhịp tim tối đa được ước tính theo hai cách. Hiệp hội Tim mạch Hoa Kỳ dùng 220 trừ tuổi. Tanaka, Monahan và Seals (2001) gộp 351 nghiên cứu với 18.712 người, tìm ra công thức 208 − 0,7 × tuổi và kiểm chứng trên 514 người trưởng thành khỏe mạnh. Hai công thức cho kết quả bằng nhau ở tuổi 40; con số của Tanaka thấp hơn một chút với người trẻ và cao hơn với người lớn tuổi, và các tác giả nhận thấy 220 − tuổi đánh giá thấp nhịp tim tối đa ở người lớn tuổi.',
      'Hiệp hội Tim mạch Hoa Kỳ mô tả hoạt động cường độ vừa ở khoảng 50–70% nhịp tim tối đa và hoạt động cường độ mạnh ở khoảng 70–85%. Công cụ nhân từng mức tối đa với các tỷ lệ đó rồi làm tròn đến từng nhịp. Với 220 − tuổi, kết quả khớp với bảng của chính Hiệp hội: ở tuổi 30, chẳng hạn, mức 50–85% là 95–162 nhịp/phút.',
      'Nếu bạn nhập nhịp tim lúc nghỉ, công cụ hiển thị thêm bản theo nhịp tim dự trữ, gọi là phương pháp Karvonen. Nhịp tim dự trữ là nhịp tim tối đa trừ nhịp tim lúc nghỉ, còn mức mục tiêu là nhịp tim dự trữ nhân với tỷ lệ, rồi cộng lại nhịp tim lúc nghỉ. Vì xuất phát từ nhịp tim lúc nghỉ của bạn, nhịp lúc nghỉ càng thấp thì mục tiêu ở cùng một tỷ lệ càng thấp.',
      'Trang này áp dụng cùng các tỷ lệ 50–70% và 70–85% cho nhịp tim dự trữ. Các hướng dẫn khác dùng tỷ lệ khác cho nhịp tim dự trữ (Trường Y học Thể thao Hoa Kỳ được trích là coi 40–59% nhịp tim dự trữ là cường độ vừa), nên hai bảng không thay thế được cho nhau và được hiển thị riêng. Vùng vừa và vùng mạnh gặp nhau ở mức 70%.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Cả hai công thức đều mô tả giá trị trung bình của nhóm người, còn nhịp tim tối đa của từng người dao động rất rộng: một bài báo năm 2025 cho biết 220 − tuổi có thể lệch 7 đến 20 nhịp. Công cụ dành cho người trưởng thành khỏe mạnh từ 18 đến 80 tuổi; không phù hợp với trẻ em và thanh thiếu niên hoặc phụ nữ mang thai. Một số thuốc ảnh hưởng đến nhịp tim và có thể làm hạ nhịp tim tối đa, còn bệnh tim làm thay đổi điều gì là phù hợp, vì vậy ai đang dùng thuốc tim mạch, chẳng hạn thuốc chẹn beta, hoặc có bệnh tim đều phải hỏi bác sĩ nên nhắm tới nhịp tim nào. Kết quả là thông tin chung, không phải lời khuyên y tế, chẩn đoán hay kế hoạch tập luyện. Hãy hỏi bác sĩ trước khi bắt đầu hoặc tăng cường vận động, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc bệnh tim.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Nên dùng công thức nhịp tim tối đa nào?',
      answer:
        'Không công thức nào chính xác tuyệt đối. 220 − tuổi là công thức Hiệp hội Tim mạch Hoa Kỳ dùng cho các vùng mục tiêu của họ. Công thức của Tanaka xuất phát từ 351 nghiên cứu và một lần kiểm chứng trong phòng thí nghiệm trên 514 người trưởng thành khỏe mạnh. Trang hiển thị cả hai để bạn thấy chúng chênh nhau bao nhiêu; mỗi công thức chỉ là ước tính của một con số khác nhau ở từng người.',
    },
    {
      question: 'Hai bảng kết quả khác nhau thế nào?',
      answer:
        'Bảng đầu áp dụng các tỷ lệ cho nhịp tim tối đa ước tính của bạn. Bảng thứ hai, theo nhịp tim dự trữ (phương pháp Karvonen), áp dụng chúng cho khoảng chênh giữa nhịp tim tối đa và nhịp tim lúc nghỉ, rồi cộng lại nhịp lúc nghỉ. Bảng này dùng một con số do chính bạn đo, nhưng nhịp tim tối đa bên trong vẫn chỉ là ước tính.',
    },
    {
      question: 'Vì sao trang không hiển thị năm vùng hay “vùng đốt mỡ”?',
      answer:
        'Trang chỉ hiển thị những gì một nguồn mà chúng tôi đã mở đọc có nêu. Hiệp hội Tim mạch Hoa Kỳ mô tả hai mức cường độ, vừa và mạnh, kèm tỷ lệ so với nhịp tim tối đa. Biểu đồ năm vùng và nhãn “vùng đốt mỡ” rất phổ biến, nhưng chúng tôi không tìm thấy nguồn có thẩm quyền nào đặt ra một bộ ranh giới thống nhất cho chúng, nên trang không trình bày chúng như điều đã được xác lập.',
    },
    {
      question: 'Có thể đánh giá cường độ mà không cần đo nhịp tim không?',
      answer:
        'Có. CDC mô tả hoạt động cường độ vừa là mức bạn nói chuyện được nhưng không hát được, và ứng với 5 hoặc 6 trên thang 0 đến 10. Nhịp tim là một cách đo mức gắng sức, không phải cách duy nhất, và kém hữu ích hơn nếu có thuốc làm thay đổi nhịp tim của bạn.',
    },
    {
      question: 'Tôi dùng thuốc chẹn beta hoặc có bệnh tim. Tôi có dùng các vùng này được không?',
      answer:
        'Không nên tự dùng. Hiệp hội Tim mạch Hoa Kỳ nêu rằng một số thuốc ảnh hưởng đến nhịp tim, nên nhịp tim tối đa và vùng mục tiêu của bạn có thể thấp hơn, và khuyên hỏi nhân viên y tế của bạn nhịp tim nên ở mức nào nếu bạn có bệnh tim hoặc đang dùng thuốc.',
    },
  ],
};
