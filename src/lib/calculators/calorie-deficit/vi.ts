import type { CalorieDeficitCopy } from '../types';

export const CALORIE_DEFICIT_VI: CalorieDeficitCopy = {
  metaTitle: 'Tính thâm hụt calo: calo mỗi ngày theo tốc độ giảm | Nutree',
  metaDescription:
    'Tính thâm hụt calo: nhập tuổi, giới tính, chiều cao, cân nặng và vận động để xem calo duy trì, mức thiếu mỗi ngày theo tốc độ giảm và mục tiêu calo.',
  h1: 'Tính thâm hụt calo mỗi ngày',
  intro:
    'Nhập thông số của bạn và chọn tốc độ để xem calo duy trì ước tính, mức thâm hụt mỗi ngày cho tốc độ đó và mục tiêu calo còn lại, cùng quy tắc ước lượng phía sau và giới hạn của nó.',
  form: {
    legend: 'Thông số của bạn',
    pace: 'Tốc độ',
    paceOption: (amount, unit) => `${amount} ${unit} mỗi tuần`,
    outOfRange: 'Công cụ dành cho người trưởng thành từ 18 đến 80 tuổi, cao 130–220 cm, nặng 35–250 kg.',
  },
  result: {
    title: 'Kết quả của bạn',
    maintenance: 'Calo duy trì ước tính',
    deficit: 'Thâm hụt mỗi ngày cho tốc độ này',
    target: 'Mục tiêu calo mỗi ngày',
    below: 'Thấp hơn calo duy trì',
    perDay: 'kcal/ngày',
    belowValue: (percent) => `${percent}%`,
    floorTitle: 'Mức ăn tối thiểu được hiển thị',
    floorText: (floor, sex) =>
      `Với tốc độ này, mục tiêu sẽ thấp hơn ${floor} kcal mỗi ngày, mức thấp nhất mà Harvard Health Publishing nêu cho ${
        sex === 'female' ? 'nữ' : 'nam'
      } khi không có chuyên gia y tế theo dõi. Vì vậy công cụ hiển thị mức tối thiểu này chứ không phải khuyến nghị: tốc độ bạn chọn quá nhanh so với vóc dáng của bạn.`,
    slowerPace: (pace) => `Tốc độ chậm hơn, ${pace}, sẽ giữ mục tiêu bằng hoặc cao hơn mức tối thiểu.`,
    noPaceFits:
      'Ngay cả tốc độ chậm nhất ở đây cũng thấp hơn mức tối thiểu. Hãy trao đổi với bác sĩ hoặc chuyên gia dinh dưỡng.',
    fastNote:
      'Tốc độ này nhanh hơn mức 1 đến 2 pound (khoảng 0,45–0,9 kg) mỗi tuần mà CDC mô tả là dần dần và đều đặn.',
    adaptNote:
      'Giảm cân thực tế diễn ra chậm hơn quy tắc ước lượng này dự đoán: khi cân nặng giảm, cơ thể thích nghi và dùng ít năng lượng hơn, nên cùng một mức thâm hụt loại bỏ ít hơn theo thời gian.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Calo duy trì là năng lượng lúc nghỉ theo công thức Mifflin–St Jeor (xây dựng từ số đo của 498 người trưởng thành) nhân với giá trị giữa của dải mức vận động theo FAO/WHO/UNU. Đây là con số giống trên công cụ tính TDEE.',
      'Mỡ cơ thể được coi là chứa khoảng 7.700 kcal mỗi kilogam, dạng hệ mét của quy tắc “3.500 kcal mỗi pound”. Thâm hụt mỗi ngày bằng tốc độ nhân 7.700 rồi chia cho bảy ngày. Ví dụ, 0,5 kg một tuần là 0,5 × 7.700 ÷ 7 = 550 kcal mỗi ngày.',
      'Harvard Health Publishing nêu rằng lượng ăn không nên thấp hơn 1.200 kcal mỗi ngày với nữ hoặc 1.500 kcal với nam, trừ khi có chuyên gia y tế theo dõi. Nếu mục tiêu mỗi ngày thấp hơn mức đó, công cụ hiển thị mức tối thiểu thay cho mục tiêu, cho biết tốc độ quá nhanh so với vóc dáng của bạn và gợi ý một tốc độ chậm hơn.',
      'Cách đọc kết quả: mục tiêu mỗi ngày bằng calo duy trì trừ đi mức thâm hụt, còn phần trăm cho biết mục tiêu thấp hơn calo duy trì bao nhiêu. CDC mô tả khoảng 1 đến 2 pound (0,45–0,9 kg) mỗi tuần là tốc độ dần dần, đều đặn, và người giảm cân với tốc độ đó có nhiều khả năng giữ được cân nặng hơn; lựa chọn 1 kg nhanh hơn khoảng này nên được đánh dấu.',
      'Quy tắc ước lượng chỉ là một cách đơn giản hóa. Hall và cộng sự (2011) cho thấy quy tắc này bỏ qua việc cơ thể thích nghi khi giảm cân, và phản ứng với thay đổi lượng ăn diễn ra chậm, với thời gian bán phần khoảng một năm, nên mức giảm thực tế thấp hơn phép tính.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Mọi con số đều là ước tính. Calo duy trì khác nhau giữa từng người, mức vận động chỉ là một dải rộng, và quy tắc 7.700 kcal không mô tả cách một cơ thể thật phản ứng qua nhiều tuần, nhiều tháng. Công cụ dành cho người trưởng thành; không phù hợp với trẻ em và thanh thiếu niên, phụ nữ mang thai hoặc cho con bú, hay người có bệnh lý. Kết quả là thông tin chung, không phải lời khuyên y tế, chẩn đoán hay kế hoạch, và không cho biết bạn có nên giảm cân hay không. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi cắt giảm calo, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Giảm 0,5 kg mỗi tuần tương ứng thâm hụt bao nhiêu calo?',
      answer:
        'Theo quy tắc ước lượng rằng một kilogam mỡ cơ thể chứa khoảng 7.700 kcal, giảm 0,5 kg mỗi tuần tương ứng thâm hụt 0,5 × 7.700 ÷ 7 = 550 kcal mỗi ngày. Công cụ làm tròn mỗi con số đến 10 kcal gần nhất.',
    },
    {
      question: 'Vì sao cân nặng của tôi giảm chậm hơn công cụ tính?',
      answer:
        'Vì quy tắc 7.700 kcal mỗi kilogam bỏ qua sự thích nghi của cơ thể. Khi cân nặng giảm, cơ thể dùng ít năng lượng hơn, và Hall cùng cộng sự (2011) thấy phản ứng với thay đổi lượng ăn diễn ra chậm, với thời gian bán phần khoảng một năm. Hãy coi tốc độ là ước tính cao nhất, không phải lời hứa.',
    },
    {
      question: 'Mỗi ngày tôi không nên ăn dưới bao nhiêu calo?',
      answer:
        'Harvard Health Publishing nêu rằng lượng ăn không nên thấp hơn 1.200 kcal mỗi ngày với nữ hoặc 1.500 kcal với nam, trừ khi có chuyên gia y tế theo dõi. Công cụ này không bao giờ hiển thị mục tiêu thấp hơn các mức đó.',
    },
    {
      question: 'Thế nào là giảm quá nhanh?',
      answer:
        'CDC mô tả khoảng 1 đến 2 pound (0,45–0,9 kg) mỗi tuần là tốc độ dần dần, đều đặn và cho biết người giảm cân với tốc độ đó có nhiều khả năng giữ được cân nặng hơn. Công cụ đánh dấu lựa chọn 1 kg mỗi tuần là nhanh hơn khoảng này, và đánh dấu mọi tốc độ khiến bạn xuống dưới mức tối thiểu.',
    },
    {
      question: 'Con số calo duy trì chính xác đến đâu?',
      answer:
        'Đó là ước tính từ công thức Mifflin–St Jeor và một dải mức vận động điển hình, nên nhu cầu thực của bạn có thể khác. Nếu cân nặng giữ ổn định vài tuần, lượng calo bạn ăn trong thời gian đó là chỉ dẫn tốt hơn cho calo duy trì của chính bạn.',
    },
  ],
};
