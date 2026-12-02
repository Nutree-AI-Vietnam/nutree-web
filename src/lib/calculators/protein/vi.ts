import type { ProteinCopy } from '../types';

export const PROTEIN_VI: ProteinCopy = {
  metaTitle: 'Tính protein: lượng đạm cần mỗi ngày theo cân nặng | Nutree',
  metaDescription:
    'Tính protein cần mỗi ngày theo cân nặng và nhóm của bạn: người trưởng thành, từ 65 tuổi, hoặc tập luyện để xây và giữ cơ, theo các mốc g/kg có nguồn.',
  h1: 'Tính protein (đạm) mỗi ngày theo cân nặng',
  intro:
    'Nhập cân nặng và chọn nhóm của bạn để xem khoảng protein mỗi ngày theo các khuyến nghị dinh dưỡng và bài tổng quan khoa học, kèm nguồn.',
  form: {
    legend: 'Thông số của bạn',
    profile: 'Nhóm của bạn',
    profiles: {
      general: {
        label: 'Người trưởng thành, không tập luyện đều',
        hint: 'Mức ăn vào an toàn cho người trưởng thành khoẻ mạnh: 0,83 g/kg/ngày',
      },
      older: {
        label: 'Từ 65 tuổi trở lên',
        hint: 'Ít nhất 1,0–1,2 g/kg/ngày; từ 1,2 g/kg nếu có vận động',
      },
      active: {
        label: 'Tập luyện để xây hoặc giữ cơ',
        hint: '1,4–2,0 g/kg/ngày theo Hiệp hội Dinh dưỡng Thể thao Quốc tế (ISSN)',
      },
    },
    outOfRange: 'Công cụ dành cho người trưởng thành nặng 35–250 kg.',
  },
  result: {
    title: 'Kết quả ước tính',
    perDay: 'Protein mỗi ngày',
    grams: (low, high) => (low === high ? `khoảng ${low} g` : `${low}–${high} g`),
    perKg: 'Mức theo cân nặng',
    perKgValue: (low, high) => (low === high ? `${low} g/kg` : `${low}–${high} g/kg`),
    perMeal: 'Mỗi bữa',
    perMealValue: (grams) => `khoảng ${grams} g (0,25 g/kg), hoặc 20–40 g, cách nhau 3–4 giờ`,
    note: 'Đây là ước tính cho tổng protein cả ngày từ thực phẩm. Hãy hỏi bác sĩ nếu bạn có bệnh thận.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Protein mỗi ngày (g) bằng cân nặng (kg) nhân với mức g/kg của nhóm bạn chọn.',
      'Người trưởng thành khoẻ mạnh: 0,83 g/kg/ngày là mức ăn vào an toàn trong báo cáo của hội đồng chuyên gia FAO/WHO/UNU (2007), đủ cho 97,5% người trưởng thành khoẻ mạnh. Hoa Kỳ dùng mức 0,8 g/kg (RDA), con số được nhắc lại trong bài tổng quan của ISSN.',
      'Từ 65 tuổi: nhóm chuyên gia PROT-AGE khuyến nghị trung bình ít nhất 1,0–1,2 g/kg/ngày, và từ 1,2 g/kg trở lên cho người có tập luyện, vận động.',
      'Tập luyện để xây và giữ cơ: ISSN cho biết 1,4–2,0 g/kg/ngày là đủ. Mỗi bữa, mức gợi ý chung là 0,25 g protein chất lượng cao cho mỗi kg cân nặng, hoặc 20–40 g, chia đều cách nhau 3–4 giờ trong ngày.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Kết quả là thông tin chung, không phải tư vấn y khoa, và công cụ không hứa hẹn kết quả về cân nặng hay cơ bắp. Công cụ không dành cho người dưới 18 tuổi. Nếu bạn đang mang thai, cho con bú, có bệnh thận, bệnh gan, tiểu đường hoặc đang theo chế độ ăn điều trị, hãy hỏi bác sĩ trước khi thay đổi lượng protein: nhóm PROT-AGE lưu ý người có bệnh thận nặng chưa lọc máu có thể cần hạn chế protein.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Mỗi ngày cần ăn bao nhiêu protein?',
      answer:
        'Với người trưởng thành khoẻ mạnh, báo cáo của FAO/WHO/UNU nêu mức ăn vào an toàn là 0,83 g/kg cân nặng mỗi ngày, tức khoảng 50 g cho người nặng 60 kg. Người tập luyện, người cao tuổi hoặc người đang giảm calo có thể cần mức cao hơn, như các câu bên dưới.',
    },
    {
      question: 'Cần bao nhiêu protein để xây cơ?',
      answer:
        'Hiệp hội Dinh dưỡng Thể thao Quốc tế (ISSN) cho biết 1,4–2,0 g protein/kg/ngày là đủ để xây và giữ khối cơ ở người tập luyện. Với người nặng 70 kg, đó là khoảng 98–140 g mỗi ngày.',
    },
    {
      question: 'Người trên 65 tuổi cần bao nhiêu protein?',
      answer:
        'Nhóm chuyên gia PROT-AGE khuyến nghị trung bình ít nhất 1,0–1,2 g/kg/ngày để giữ và lấy lại khối nạc và chức năng, và từ 1,2 g/kg trở lên cho người có tập luyện, vận động. Người có bệnh thận nặng cần hỏi bác sĩ.',
    },
    {
      question: 'Nên chia protein vào các bữa như thế nào?',
      answer:
        'Theo ISSN, mức gợi ý chung cho mỗi bữa là 0,25 g protein chất lượng cao cho mỗi kg cân nặng, hoặc 20–40 g, tốt nhất chia đều cách nhau 3–4 giờ trong ngày. Công cụ hiển thị mức này cho nhóm tập luyện.',
    },
    {
      question: 'Ăn nhiều protein có an toàn không?',
      answer:
        'Công cụ chỉ dùng các mốc có nguồn ở trên và không khuyến nghị ăn nhiều hơn. Nếu bạn có bệnh thận, bệnh gan, tiểu đường, đang mang thai hoặc cho con bú, hãy hỏi bác sĩ trước khi tăng protein.',
    },
  ],
};
