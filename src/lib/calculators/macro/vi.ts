import type { MacroCopy } from './types';

export const MACRO_VI: MacroCopy = {
  metaTitle: 'Tính macro: đạm, tinh bột và chất béo theo gam | Nutree',
  metaDescription:
    'Chia calo mỗi ngày thành gam đạm, tinh bột và chất béo theo mục tiêu, so từng chất với khoảng dành cho người trưởng thành, kèm nguồn tham khảo.',
  h1: 'Tính macro (đạm, tinh bột, chất béo)',
  intro:
    'Nhập calo mỗi ngày và cân nặng, chọn mục tiêu để xem số gam và tỷ lệ phần trăm của đạm, tinh bột (carbohydrate) và chất béo, đối chiếu với các khoảng đã đặt cho người trưởng thành.',
  form: {
    legend: 'Thông số của bạn',
    calories: 'Calo mỗi ngày',
    caloriesUnit: 'kcal',
    calorieHelp: { before: 'Chưa biết calo mỗi ngày của mình? Hãy thử ', between: ' hoặc ', after: '.' },
    goal: 'Mục tiêu',
    goalOptions: {
      maintain: { label: 'Giữ cân', hint: 'Đạm 0,83 g mỗi kg cân nặng, mức ăn vào an toàn cho người trưởng thành trong báo cáo FAO/WHO/UNU.' },
      lose: { label: 'Giảm mỡ', hint: 'Đạm 2,0 g mỗi kg, mốc cao nhất của khoảng 1,4–2,0 g/kg mà ISSN nêu cho người tập luyện.' },
      build: { label: 'Tăng cơ', hint: 'Đạm 1,7 g mỗi kg, giữa khoảng 1,4–2,0 g/kg nói trên.' },
    },
    outOfRange: 'Công cụ dành cho người trưởng thành: 1.000–6.000 kcal mỗi ngày và cân nặng 35–250 kg.',
  },
  result: {
    title: 'Kết quả của bạn',
    protein: 'Đạm (protein)',
    carbs: 'Tinh bột (carbohydrate)',
    fat: 'Chất béo',
    gramsValue: (grams) => `${grams} g`,
    percentValue: (percent) => `${percent}% tổng calo`,
    range: (low, high) => `Khoảng cho người trưởng thành ${low}–${high}%`,
    status: { below: 'thấp hơn', within: 'trong khoảng', above: 'cao hơn' },
    proteinBasis: (perKg) => `Đạm được đặt ở ${perKg} g mỗi kg cân nặng và tính 4 kcal mỗi gam.`,
    fatBasis: (fatPercent) =>
      `Chất béo được đặt ở ${fatPercent}% tổng calo và tính 9 kcal mỗi gam. Tinh bột nhận phần còn lại, tính 4 kcal mỗi gam.`,
    outsideNote:
      'Với mục tiêu và mức calo này, có ít nhất một chất nằm ngoài khoảng dành cho người trưởng thành của Viện Hàn lâm Quốc gia Hoa Kỳ. Công cụ hiển thị đúng con số, không chỉnh để cho vừa khoảng.',
    allCaloriesNote:
      'Lượng đạm theo cân nặng này sẽ dùng hết hoặc gần hết số calo, nên chất béo và tinh bột nhận rất ít hoặc không có gì. Hãy kiểm tra lại calo và cân nặng bạn đã nhập.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Công cụ tính năng lượng theo hệ số chung của Atwater: 4 kcal mỗi gam đạm, 4 kcal mỗi gam tinh bột và 9 kcal mỗi gam chất béo (FAO, 2003). Số gam của mỗi chất bằng lượng calo dành cho chất đó chia cho hệ số của nó.',
      'Đạm được đặt theo mỗi kilôgam cân nặng, dùng cùng số liệu với công cụ tính protein. Với “Giữ cân” là 0,83 g/kg, mức ăn vào an toàn cho người trưởng thành trong Báo cáo kỹ thuật 935 của WHO. Với “Giảm mỡ” và “Tăng cơ”, số liệu lấy từ khoảng 1,4–2,0 g/kg mà Hiệp hội Dinh dưỡng Thể thao Quốc tế (ISSN) nêu cho người tập luyện: mốc cao nhất, 2,0 g/kg, khi giảm mỡ, vì ISSN cho biết người hạn chế năng lượng ăn vào có thể cần nhiều hơn các mức thấp, và mốc giữa, 1,7 g/kg, khi tăng cơ. Trang này không tự thêm con số đạm nào.',
      'Chất béo được đặt ở 25% tổng calo, một giá trị công cụ tự chọn trong khoảng 20–35% dành cho người trưởng thành, và tinh bột nhận phần còn lại. Con số 25% là lựa chọn của trang này, không phải khuyến nghị từ một nguồn nào.',
      'Cách đọc kết quả: với người từ 19 tuổi trở lên, Dietary Guidelines for Americans 2020–2025 ghi các khoảng của Viện Hàn lâm Quốc gia Hoa Kỳ là 10–35% calo từ đạm, 45–65% từ tinh bột và 20–35% từ chất béo. Mỗi dòng cho biết số của bạn thấp hơn, trong hay cao hơn khoảng đó. Ví dụ với mục tiêu giảm mỡ và mức calo thấp, đạm có thể vượt 35% và tinh bột xuống dưới 45%. Công cụ nói rõ điều đó thay vì giấu đi.',
      'Số gam được làm tròn đến gam, tỷ lệ làm tròn đến phần trăm; ba tỷ lệ cộng lại bằng 100.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Các con số này là ước tính cho người trưởng thành khoẻ mạnh, không phải thực đơn. Lượng đạm theo kilôgam lấy từ các khoảng công bố cho người trưởng thành nói chung và cho người tập luyện, còn riêng cân nặng không cho biết tuổi, thành phần cơ thể hay mức tập. Tỷ lệ chất béo 25% là lựa chọn của trang này. Các khoảng áp dụng cho người trưởng thành; không dùng cho trẻ em và thanh thiếu niên, còn phụ nữ mang thai hoặc cho con bú có nhu cầu khác. Kết quả là thông tin chung, không phải lời khuyên y tế hay chẩn đoán. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi thay đổi cách ăn, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Một gam đạm, tinh bột và chất béo có bao nhiêu calo?',
      answer:
        'Hệ số chung của Atwater mà công cụ dùng là 4 kcal mỗi gam đạm và tinh bột, 9 kcal mỗi gam chất béo. FAO (2003) ghi là 17 kJ/g (4,0 kcal/g) và 37 kJ/g (9,0 kcal/g), đồng thời mô tả các hệ số chi tiết hơn cho từng loại thực phẩm.',
    },
    {
      question: 'Khoảng macro dành cho người trưởng thành là bao nhiêu?',
      answer:
        'Với người từ 19 tuổi trở lên, Dietary Guidelines for Americans 2020–2025 ghi các khoảng của Viện Hàn lâm Quốc gia Hoa Kỳ là 10–35% calo từ đạm, 45–65% từ tinh bột và 20–35% từ chất béo. Công cụ đối chiếu từng kết quả với các khoảng này.',
    },
    {
      question: 'Con số đạm lấy từ đâu?',
      answer:
        'Từ cùng nguồn với công cụ tính protein: 0,83 g mỗi kg cho người trưởng thành (Báo cáo kỹ thuật 935 của WHO) và 1,4–2,0 g mỗi kg cho người tập luyện (bài lập trường của ISSN, 2017). ISSN nói thêm rằng người hạn chế năng lượng ăn vào có thể cần nhiều hơn mức thấp của khoảng đó; công cụ không đi quá 2,0 g/kg.',
    },
    {
      question: 'Vì sao kết quả của tôi có một chất nằm ngoài khoảng?',
      answer:
        'Vì đạm được đặt theo cân nặng của bạn chứ không theo phần trăm. Khi calo thấp so với cân nặng, lượng đạm đó chiếm phần lớn và tinh bột bị ép xuống; khi calo cao, đạm có thể chỉ là phần nhỏ. Công cụ hiển thị kết quả đúng như vậy và đánh dấu nó.',
    },
    {
      question: 'Tôi chưa biết calo mỗi ngày của mình thì nhập gì?',
      answer:
        'Hãy ước tính bằng công cụ tính TDEE cho mức duy trì, hoặc công cụ tính thâm hụt calo cho mục tiêu theo tốc độ đã chọn; cả hai đều có liên kết dưới ô calo. Con số nào cũng chỉ là ước tính, nên số gam macro cũng chỉ là ước tính.',
    },
  ],
};
