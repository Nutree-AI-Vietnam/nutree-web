import type { MicronutrientCopy } from './types';

export const MICRONUTRIENT_VI: MicronutrientCopy = {
  metaTitle: 'Tính vi chất: sắt, chất xơ, kali | Nutree',
  metaDescription:
    'Xem mục tiêu sắt, chất xơ, kali và mức tối đa natri, đường thêm theo tuổi và giới, cùng vitamin và khoáng chất mà Nutree đặt mục tiêu.',
  h1: 'Tính vi chất',
  intro:
    'Chọn giới tính, tuổi và chế độ ăn để xem mục tiêu mỗi ngày mà ứng dụng Nutree dùng cho sắt, chất xơ và kali, mức tối đa cho natri và đường thêm, cùng các vitamin và khoáng chất khác mà ứng dụng đặt mục tiêu.',
  form: {
    legend: 'Thông số của bạn',
    diet: 'Chế độ ăn',
    diets: {
      mixed: {
        label: 'Có thịt hoặc cá',
        hint: 'Sắt lấy cột hấp thu 15%: trên 90 g thịt hoặc cá mỗi ngày, hoặc trên 75 mg vitamin C.',
      },
      plant: {
        label: 'Ăn chay hoặc thuần chay',
        hint: 'Sắt lấy cột hấp thu 10%, cột dùng cho chế độ ăn chay và thuần chay.',
      },
    },
    outOfRange: 'Nhập tuổi tròn từ 12 đến 120.',
  },
  result: {
    title: 'Mục tiêu mỗi ngày',
    max: 'Tối đa',
    vitamins: 'Vitamin khác',
    minerals: 'Khoáng chất khác',
    note: 'Sắt, chất xơ, kali, natri và đường thêm được làm tròn thành số nguyên, giống cách thẻ trong ứng dụng hiển thị.',
  },
  nutrients: {
    iron: 'Sắt',
    fiber: 'Chất xơ',
    potassium: 'Kali',
    sodium: 'Natri',
    'added-sugar': 'Đường thêm',
    'vitamin-a': 'Vitamin A',
    'vitamin-c': 'Vitamin C',
    'vitamin-d': 'Vitamin D',
    'vitamin-e': 'Vitamin E',
    'vitamin-k': 'Vitamin K',
    thiamin: 'Vitamin B1',
    riboflavin: 'Vitamin B2',
    niacin: 'Vitamin B3',
    'vitamin-b6': 'Vitamin B6',
    folate: 'Folate',
    'vitamin-b12': 'Vitamin B12',
    calcium: 'Canxi',
    magnesium: 'Magie',
    phosphorus: 'Photpho',
    zinc: 'Kẽm',
    selenium: 'Selen',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Trang tra mức mỗi ngày đã công bố theo giới tính và tuổi bạn nhập. Trang không dùng cân nặng. Natri và đường thêm không đổi theo tuổi hay giới: mỗi chất là một mức trần cho mọi người từ 12 tuổi.',
      'Số liệu lấy từ Nhu cầu dinh dưỡng khuyến nghị cho người Việt Nam năm 2016 của Bộ Y tế – Viện Dinh dưỡng, ban hành kèm Quyết định 2615/QĐ-BYT. Đây là các mốc ứng dụng Nutree đang dùng. Năm mục trên thẻ trang chủ của ứng dụng là sắt, chất xơ, kali, natri và đường thêm. Các vitamin và khoáng chất bên dưới là những mục tiêu còn lại mà ứng dụng đặt.',
      'Sắt là bảng 19. Cột mặc định là hấp thu 15%, cho khẩu phần trên 90 g thịt hoặc cá mỗi ngày hoặc trên 75 mg vitamin C. Chế độ ăn chay và thuần chay dùng cột hấp thu 10%. Bé gái 12–14 tuổi dùng dòng đã có kinh nguyệt. Nam 20–49 tuổi là 7,9 mg trong bảng; thẻ ứng dụng làm tròn thành 8 mg, và trang này làm tròn như vậy với cả năm mục trên thẻ.',
      'Chất xơ là bảng 15. Nam 20–49 tuổi là 38 g mỗi ngày và nữ 20–49 tuổi là 25 g. Với nam 12–14 tuổi, sách in 29–31 g; trang này dùng 31 g, đầu trên của khoảng đó. Kali là mức ăn vào đủ trong phụ lục 7, không phải mục tiêu chế độ ăn trên 3.510 mg: 2.500 mg với nam và 2.000 mg với nữ từ 20 tuổi.',
      'Natri là mục tiêu chế độ ăn trong phụ lục 7: dưới 2.000 mg mỗi ngày, khoảng 5 g muối, từ 12 tuổi. Đường thêm là mức cố định 25 g. Mục 4.3 của sách dẫn WHO: đường tự do dưới 10% năng lượng, và dưới 5% nếu muốn giảm thêm. Năm phần trăm của 2.000 kcal là 25 g. Ứng dụng áp mức 25 g này cho mọi tuổi và giới, trang này cũng vậy.',
    ],
  },
  limits: {
    title: 'Giới hạn của trang',
    text: 'Kết quả là mức tham chiếu cho quần thể, dành cho người không mang thai và không cho con bú. Đây là thông tin chung, không phải đơn kê, chẩn đoán hay một lời hứa về sức khỏe. Bảng dùng ở đây bắt đầu từ 12 tuổi, và người dưới 18 tuổi nên hỏi bác sĩ hoặc chuyên gia dinh dưỡng trước khi lấy một con số làm mục tiêu của riêng mình. Hãy hỏi chuyên gia nếu bạn đang mang thai, cho con bú, dưới 18 tuổi, có bệnh lý hoặc từng có rối loạn ăn uống. Trang không đo những gì bạn đã ăn, và không hiện chất béo bão hòa, chất mà ứng dụng tính trần theo calo của ngày.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Công cụ này khớp những vi chất nào?',
      answer:
        'Năm mục đầu là những mục trên thẻ trang chủ của Nutree: sắt, chất xơ, kali, và mức tối đa cho natri cùng đường thêm. Các vitamin và khoáng chất bên dưới là những mục tiêu ngày còn lại mà ứng dụng đặt từ cùng bộ bảng Việt Nam năm 2016.',
    },
    {
      question: 'Vì sao nam 30 tuổi có 8 mg sắt?',
      answer:
        'Bảng 19 in 7,9 mg mỗi ngày cho nam 20–49 tuổi ở cột hấp thu 15%. Thẻ ứng dụng làm tròn thành số nguyên, 8 mg. Nữ 20–49 tuổi là 17,4 mg trong bảng, trang này hiện 17 mg.',
    },
    {
      question: 'Vì sao đường thêm là 25 g với mọi người?',
      answer:
        'Ứng dụng dùng một mức trần, 25 g đường thêm mỗi ngày, ở mọi tuổi. Đó là 5% của 2.000 kcal, mức giảm thêm được dẫn ở mục 4.3 của sách năm 2016. Mức này không tính lại theo mục tiêu calo của bạn.',
    },
    {
      question: 'Trang có tính cho người mang thai không?',
      answer:
        'Không. Các mốc ở đây dành cho người không mang thai và không cho con bú. Sách năm 2016 có dòng riêng cho thai kỳ và thời kỳ cho con bú. Hãy hỏi bác sĩ hoặc chuyên gia dinh dưỡng về các mốc đó.',
    },
    {
      question: 'Ăn chay thì số nào đổi?',
      answer:
        'Chỉ có sắt. Trang khi đó dùng cột hấp thu 10%. Với nữ 30 tuổi, cột này là 26,1 mg, hiện thành 26 mg. Các chất còn lại giữ nguyên dòng.',
    },
  ],
};
