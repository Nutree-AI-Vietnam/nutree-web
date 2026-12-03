import type { WaterIntakeCopy } from './types';

export const WATER_INTAKE_VI: WaterIntakeCopy = {
  metaTitle: 'Tính lượng nước: giá trị tham chiếu EFSA và Mỹ | Nutree',
  metaDescription:
    'Xem lượng nước tổng cộng đủ dùng mỗi ngày theo EFSA và Viện Hàn lâm Quốc gia Hoa Kỳ, theo giới tính, thai kỳ hoặc cho con bú, đổi sang lít và ly.',
  h1: 'Tính lượng nước mỗi ngày',
  intro:
    'Chọn nhóm của bạn để xem mức nước tổng cộng đủ dùng mỗi ngày theo hai nguồn đã công bố đặt cạnh nhau: EFSA của châu Âu và Viện Hàn lâm Quốc gia Hoa Kỳ.',
  form: {
    legend: 'Thông số của bạn',
    group: 'Nhóm',
    groups: { woman: 'Nữ', man: 'Nam', pregnant: 'Phụ nữ mang thai', breastfeeding: 'Phụ nữ cho con bú' },
    reference: 'Nguồn hiển thị',
    references: { both: 'Cả hai cạnh nhau', efsa: 'EFSA (châu Âu)', nam: 'Viện Hàn lâm Quốc gia Hoa Kỳ' },
    adultsOnly: 'Các giá trị dành cho người trưởng thành (EFSA: từ 18 tuổi). Trẻ em và thanh thiếu niên có giá trị khác mà trang này không hiển thị.',
  },
  result: {
    title: 'Giá trị tham chiếu',
    efsaTitle: 'EFSA, Cơ quan An toàn Thực phẩm châu Âu (2010)',
    efsaNote: 'Mức đủ dùng của tổng lượng nước: nước uống, đồ uống khác và nước có trong thức ăn.',
    namTitle: 'Viện Hàn lâm Quốc gia Hoa Kỳ (2004)',
    namNote: 'Mức đủ dùng của tổng lượng nước cho người khoẻ mạnh, ít vận động, sống ở nơi khí hậu ôn hoà.',
    total: 'Tổng lượng nước mỗi ngày',
    litres: (litres) => `${litres} lít`,
    drinksShare: (percent) => `Từ đồ uống (khoảng ${percent}%)`,
    drinks: 'Quy ra ly',
    glasses: (glasses, ml) => `Khoảng ${glasses} ly ${ml} ml`,
    efsaNoSplit: 'Trang này không tách giá trị của EFSA thành phần từ đồ uống và phần từ thức ăn.',
    namNotShown: 'Trang này không hiển thị giá trị của Viện Hàn lâm Quốc gia Hoa Kỳ cho thai kỳ hay cho con bú.',
    heatNote:
      'Nhu cầu nước tăng khi trời nóng và khi vận động. Các giá trị này không bao gồm những trường hợp đó, và trang này không đưa ra con số nào cho chúng.',
  },
  how: {
    title: 'Cách hoạt động',
    paragraphs: [
      'Trang này không tính từ cân nặng hay mức vận động của bạn. Nó hiển thị hai mức đủ dùng đã công bố cho nhóm bạn chọn, đặt cạnh nhau, để bạn thấy các tổ chức đưa ra những con số khác nhau.',
      'EFSA (2010) đặt mức đủ dùng của tổng lượng nước cho người từ 18 tuổi trở lên là 2,0 lít mỗi ngày với nữ và 2,5 lít với nam, 2,3 lít khi mang thai và 2,7 lít khi cho con bú. Bảng của EFSA ghi rằng các giá trị này gồm nước từ mọi loại đồ uống, kể cả nước uống và nước khoáng, và nước có trong thức ăn.',
      'Viện Hàn lâm Quốc gia Hoa Kỳ (2004) nêu khoảng 2,7 lít tổng lượng nước mỗi ngày với nữ và 3,7 lít với nam, cho người khoẻ mạnh, ít vận động, sống ở nơi khí hậu ôn hoà. Họ cho biết khoảng 80% tổng lượng nước của một người đến từ nước uống và đồ uống, kể cả loại có caffeine, còn 20% còn lại đến từ thức ăn. Trang áp dụng tỷ lệ đó để hiển thị riêng phần đồ uống: 80% của 2,7 lít là 2,2 lít, và 80% của 3,7 lít là 3,0 lít.',
      'Một ly là 250 ml, kích cỡ do trang này chọn. Phần đồ uống 2,2 lít là khoảng 9 ly, và 3,0 lít là khoảng 12 ly.',
      'Cách đọc kết quả: các con số của Viện Hàn lâm Quốc gia Hoa Kỳ cao hơn của EFSA. Trang này không nói nguồn nào đúng; nó hiển thị cả hai để bạn thấy khoảng chênh. Cả hai đều là tổng lượng có tính cả thức ăn, không phải mục tiêu chỉ cho đồ uống.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Đây là giá trị tham chiếu cho người trưởng thành khoẻ mạnh, không phải mục tiêu hay chỉ định. Chúng nói về tổng lượng nước từ đồ uống và thức ăn cộng lại, không chỉ đồ uống. Nhu cầu nước tăng khi trời nóng và khi vận động, và trang này không đưa ra con số cho các trường hợp đó. Trẻ em, thanh thiếu niên và người có bệnh lý có thể có nhu cầu khác. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng về lượng nước nên uống, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Mỗi ngày tôi nên uống bao nhiêu nước?',
      answer:
        'Trang này không đặt mục tiêu cá nhân. Mức đủ dùng của tổng lượng nước theo EFSA là 2,0 lít mỗi ngày với nữ và 2,5 lít với nam, còn theo Viện Hàn lâm Quốc gia Hoa Kỳ là khoảng 2,7 lít và 3,7 lít. Các con số này gồm cả nước trong thức ăn, nên phần đồ uống nhỏ hơn: Viện Hàn lâm cho biết khoảng 80% tổng lượng nước đến từ đồ uống.',
    },
    {
      question: 'Vì sao EFSA và Viện Hàn lâm Quốc gia Hoa Kỳ đưa ra số khác nhau?',
      answer:
        'Đó là hai bản rà soát riêng của hai tổ chức riêng, và con số của Viện Hàn lâm Quốc gia Hoa Kỳ cao hơn của EFSA. Trang này không nói bên nào đúng; nó hiển thị cả hai. Hãy xem mỗi con số là một mốc tham chiếu, không phải quy tắc cho cơ thể riêng của bạn.',
    },
    {
      question: 'Cà phê và trà có được tính không?',
      answer:
        'Viện Hàn lâm Quốc gia Hoa Kỳ cho biết khoảng 80% tổng lượng nước đến từ nước uống và đồ uống, kể cả loại có caffeine. Bảng của EFSA tính nước từ mọi loại đồ uống. Cả hai đều tính đồ uống vào tổng lượng nước.',
    },
    {
      question: 'Tôi có cần nhiều nước hơn khi tập luyện hoặc khi trời nóng không?',
      answer:
        'Có, nhu cầu nước tăng khi trời nóng và khi vận động. Viện Hàn lâm Quốc gia Hoa Kỳ cho biết người vận động rất nhiều và người sống ở nơi khí hậu nóng có thể cần nhiều hơn các con số của họ. Trang này không đưa ra con số cho trường hợp đó.',
    },
    {
      question: 'Giá trị có khác nhau khi mang thai và cho con bú không?',
      answer:
        'Mức đủ dùng của EFSA là 2,3 lít mỗi ngày khi mang thai và 2,7 lít khi cho con bú, so với 2,0 lít với phụ nữ khác. Trang này không hiển thị giá trị của Viện Hàn lâm Quốc gia Hoa Kỳ cho các nhóm đó. Hãy hỏi bác sĩ hoặc nữ hộ sinh điều gì phù hợp với bạn.',
    },
  ],
};
