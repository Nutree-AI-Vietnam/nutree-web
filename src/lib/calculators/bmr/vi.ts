import type { BmrCopy } from './types';

export const BMR_VI: BmrCopy = {
  metaTitle: 'Tính BMR: ba công thức đặt cạnh nhau | Nutree',
  metaDescription:
    'Ước tính BMR theo Mifflin-St Jeor, Harris-Benedict hiệu chỉnh và, nếu có tỷ lệ mỡ cơ thể, Katch-McArdle, đặt cạnh nhau và kèm nguồn tham khảo.',
  h1: 'Tính BMR (tỷ lệ trao đổi chất cơ bản)',
  intro:
    'Nhập thông số của bạn để xem BMR, tức năng lượng cơ thể dùng khi nghỉ ngơi, theo ba công thức đã công bố đặt cạnh nhau.',
  form: {
    legend: 'Thông số của bạn',
    bodyFat: 'Tỷ lệ mỡ cơ thể (không bắt buộc)',
    bodyFatHint: 'Chỉ công thức Katch-McArdle dùng đến. Để trống nếu bạn chỉ muốn xem hai công thức còn lại.',
    bodyFatInvalid: 'Tỷ lệ mỡ cơ thể nên nằm giữa 3% và 60%. Giá trị Katch-McArdle không được hiển thị.',
    outOfRange: 'Công cụ dành cho người từ 18 đến 80 tuổi, cao 130–220 cm, nặng 35–250 kg.',
  },
  result: {
    title: 'Kết quả của bạn',
    perDay: 'kcal/ngày',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'Công thức mà công cụ tính TDEE sử dụng.',
    harris: 'Harris-Benedict hiệu chỉnh',
    harrisNote: 'Roza và Shizgal, 1984.',
    katch: 'Katch-McArdle',
    katchNote: 'Dùng khối lượng nạc của bạn: cân nặng trừ phần mỡ.',
    katchMissing: 'Nhập tỷ lệ mỡ cơ thể để xem công thức này.',
    why: 'Các công thức cho số khác nhau vì mỗi công thức được xây dựng từ một nhóm người khác và dùng đầu vào khác: hai công thức dùng giới tính, tuổi, chiều cao và cân nặng, còn Katch-McArdle chỉ dùng khối lượng nạc. Mifflin và cộng sự (1990) còn thấy công thức Harris-Benedict gốc năm 1919 ước tính cao hơn năng lượng nghỉ đo được 5% trong mẫu của họ.',
    next: { before: 'Muốn biết nhu cầu năng lượng cả ngày, hãy dùng ', after: '.' },
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'BMR là năng lượng cơ thể dùng khi nghỉ hoàn toàn. Trang này đưa ra ba công thức đã công bố để bạn thấy chúng chênh nhau thế nào.',
      'Mifflin-St Jeor (Mifflin và cộng sự, 1990) được xây dựng từ 498 người trưởng thành khoẻ mạnh, 19–78 tuổi, có năng lượng nghỉ được đo bằng phương pháp đo nhiệt lượng gián tiếp: 10 × cân nặng (kg) + 6,25 × chiều cao (cm) − 5 × tuổi (năm), rồi cộng 5 với nam hoặc trừ 161 với nữ. Đây là công thức mà công cụ tính TDEE sử dụng, nên hai trang hiển thị cùng một con số.',
      'Công thức Harris-Benedict hiệu chỉnh (Roza và Shizgal, 1984) điều chỉnh lại các công thức gốc năm 1919 trên 337 người. Với nam là 88,362 + 13,397 × cân nặng + 4,799 × chiều cao − 5,677 × tuổi; với nữ là 447,593 + 9,247 × cân nặng + 3,098 × chiều cao − 4,330 × tuổi, cân nặng tính bằng kg và chiều cao bằng cm. Các tác giả cho biết công thức ước tính năng lượng nghỉ của một người bình thường với độ chính xác 14%.',
      'Katch-McArdle là 370 + 21,6 × khối lượng nạc (kg). Khối lượng nạc là cân nặng trừ phần mỡ theo tỷ lệ bạn nhập. Công thức không có thành phần về giới tính hay tuổi, nên chỉ tốt bằng con số tỷ lệ mỡ của bạn: số ước lượng lệch sẽ đi thẳng vào kết quả.',
      'Cách đọc kết quả: ba con số cùng ước tính một đại lượng, tính bằng kcal mỗi ngày, làm tròn đến 10, và chúng sẽ không trùng khớp hoàn toàn. BMR không phải lượng bạn ăn trong ngày; tổng năng lượng cả ngày còn gồm vận động, phần mà công cụ tính TDEE cộng thêm.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Mọi con số đều là ước tính. Các công thức được xây dựng từ nhóm người trưởng thành, nên năng lượng nghỉ thật của một người có thể khác; Roza và Shizgal nêu độ chính xác 14% cho công thức của họ. Katch-McArdle phụ thuộc vào tỷ lệ mỡ cơ thể của bạn, bản thân nó cũng là một ước tính. Công cụ dành cho người trưởng thành; không phù hợp với trẻ em và thanh thiếu niên, phụ nữ mang thai hoặc cho con bú, hay người có bệnh lý. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi thay đổi cách ăn, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'BMR là gì?',
      answer:
        'Tỷ lệ trao đổi chất cơ bản là năng lượng cơ thể dùng khi nghỉ ngơi. Các công thức trên trang này ước tính nó bằng kcal mỗi ngày từ giới tính, tuổi, chiều cao và cân nặng, hoặc từ khối lượng nạc.',
    },
    {
      question: 'Công cụ tính TDEE dùng công thức nào?',
      answer:
        'Mifflin-St Jeor. BMR hiển thị ở đây cho công thức đó là con số mà công cụ tính TDEE xuất phát từ đó trước khi nhân với mức vận động.',
    },
    {
      question: 'Vì sao ba kết quả khác nhau?',
      answer:
        'Mỗi công thức được xây dựng từ những nhóm người khác nhau và dùng đầu vào khác nhau. Mifflin-St Jeor (498 người trưởng thành, 1990) và Harris-Benedict hiệu chỉnh (337 người, 1984) dùng giới tính, tuổi, chiều cao và cân nặng; Katch-McArdle chỉ dùng khối lượng nạc. Ba con số hiếm khi trùng khớp hoàn toàn, và không con số nào là kết quả đo trên cơ thể của chính bạn.',
    },
    {
      question: 'Tôi có cần nhập tỷ lệ mỡ cơ thể không?',
      answer:
        'Không. Nếu bỏ trống, bạn có hai công thức đầu. Nếu nhập, trang thêm Katch-McArdle, công thức dùng khối lượng nạc, và giá trị đó chỉ tốt bằng ước tính tỷ lệ mỡ của bạn.',
    },
    {
      question: 'BMR có phải số calo tôi nên ăn không?',
      answer:
        'Không. BMR là năng lượng khi nghỉ. Tổng năng lượng cả ngày còn gồm vận động, và việc ăn bao nhiêu tuỳ vào hoàn cảnh của bạn; công cụ tính TDEE cộng mức vận động vào con số Mifflin-St Jeor. Trang này cung cấp thông tin, không phải kế hoạch ăn uống.',
    },
  ],
};
