import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_VI: CaloriesBurnedCopy = {
  metaTitle: 'Tính calo tiêu hao: theo hoạt động và cân nặng | Nutree',
  metaDescription:
    'Ước tính calo tiêu hao khi đi bộ, chạy, đạp xe, bơi… từ cân nặng và số phút, dùng giá trị MET trong Compendium of Physical Activities, kèm nguồn.',
  h1: 'Tính calo tiêu hao',
  intro:
    'Nhập cân nặng, chọn hoạt động và số phút để xem calo tiêu hao trong buổi tập và trong một giờ, tính từ giá trị MET của hoạt động đó trong Compendium of Physical Activities.',
  form: {
    legend: 'Thông tin của bạn',
    activity: 'Hoạt động',
    minutes: 'Số phút',
    outOfRange: 'Công cụ nhận cân nặng từ 35 đến 250 kg (77–551 lb) và thời gian từ 1 đến 600 phút.',
  },
  activities: {
    'walking-moderate': 'Đi bộ vừa phải, 4,5–5,5 km/h (2,8–3,4 mph)',
    'walking-brisk': 'Đi bộ nhanh, 5,6–6,3 km/h (3,5–3,9 mph)',
    'walking-very-brisk': 'Đi bộ rất nhanh, 6,4–7,1 km/h (4,0–4,4 mph)',
    hiking: 'Đi bộ đường dài, xuyên địa hình',
    stairs: 'Leo cầu thang',
    'running-easy': 'Chạy bộ, 8,0–8,4 km/h (5,0–5,2 mph)',
    'running-moderate': 'Chạy bộ, 9,7–10,1 km/h (6,0–6,3 mph)',
    'running-fast': 'Chạy bộ, 10,8 km/h (6,7 mph)',
    'cycling-leisure': 'Đạp xe thong thả, dưới 16 km/h (10 mph)',
    'cycling-moderate': 'Đạp xe, 19–22 km/h (12–13,9 mph), mức vừa',
    'swimming-easy': 'Bơi sải theo làn, chậm, giải trí',
    'swimming-fast': 'Bơi sải, tốc độ trung bình, gắng sức mạnh',
    strength: 'Tập tạ, nhiều bài, 8–15 lần mỗi bài',
    yoga: 'Yoga Hatha',
    housework: 'Việc nhà, dọn dẹp chung',
    dancing: 'Khiêu vũ giải trí (waltz, foxtrot, swing)',
  },
  result: {
    title: 'Kết quả của bạn',
    session: 'Calo cho buổi này',
    perHour: 'Calo cho một giờ',
    kcal: 'kcal',
    metLine: (met, code) => `Giá trị MET ${met}, mã Compendium ${code}`,
    restNote: 'Con số đã gồm cả lượng calo cơ thể vẫn tiêu hao khi nghỉ ngơi trong khoảng thời gian đó.',
    averageNote: 'Giá trị MET mô tả một người trưởng thành trung bình, nên con số của riêng bạn có thể cao hơn hoặc thấp hơn.',
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Công cụ dùng phương pháp MET: calo = MET × cân nặng (kg) × thời gian (giờ). MET là bội số của mức năng lượng khi nghỉ, và trang web Compendium quy đổi 1 MET = 1 kcal mỗi kg mỗi giờ. Công thức theo phút của họ (MET × 3,5 × cân nặng ÷ 200) cho kết quả cao hơn khoảng 5%; trang này dùng con số tròn là 1.',
      'Giá trị MET và mã của từng hoạt động lấy từ 2024 Adult Compendium of Physical Activities, bản cập nhật của Compendium 2011 (Ainsworth và cộng sự), vốn được lập để các nghiên cứu có thể so sánh kết quả với nhau và được dùng để lượng hóa mức năng lượng của hoạt động thể chất ở người trưởng thành. Ví dụ, đi bộ trên đường bằng ở 3,5–3,9 mph là mã 17200 với giá trị MET 4,8; với 70 kg trong 30 phút là 4,8 × 70 × 0,5 = 168 kcal.',
      'Cách đọc kết quả: con số đầu là cho buổi của bạn, con số thứ hai cho biết cả một giờ cùng hoạt động đó sẽ là bao nhiêu ở cân nặng của bạn. Giá trị MET gắn với hoạt động đúng như Compendium mô tả, nên tốc độ hay mức gắng sức khác sẽ cho con số khác. Tốc độ đi bộ và chạy tính trên mặt đường bằng, cứng.',
      'Con số tính toàn bộ năng lượng tiêu hao trong lúc vận động, gồm cả lượng calo cơ thể vẫn dùng khi nghỉ ngơi trong khoảng thời gian đó. Đây không phải phần năng lượng tăng thêm do hoạt động.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Giá trị trong Compendium mô tả một người trưởng thành trung bình từ 19 đến 59 tuổi thực hiện hoạt động đó, và Compendium không hiệu chỉnh theo tuổi, khối lượng cơ thể hay giới tính; trang web của họ cho biết giá trị MET chuẩn thường đánh giá thấp mức năng lượng đo được, và thấp hơn nhiều hơn ở người lớn tuổi hoặc có khối lượng cơ thể cao hơn. Mức gắng sức thực tế còn thay đổi theo tốc độ, độ dốc, kỹ thuật và thể lực, trong khi bảng chỉ có một giá trị cho mỗi hoạt động được mô tả, nên hãy xem kết quả là ước tính. Công cụ dành cho người trưởng thành; không phù hợp với trẻ em và thanh thiếu niên hoặc phụ nữ mang thai. Kết quả là thông tin chung, không phải lời khuyên y tế, chẩn đoán hay kế hoạch về cân nặng hoặc ăn uống. Hãy hỏi bác sĩ trước khi bắt đầu hoặc tăng cường vận động, đặc biệt nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý hoặc bệnh tim.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Đi bộ 30 phút tiêu hao bao nhiêu calo?',
      answer:
        'Tùy cân nặng và tốc độ. Với 70 kg, đi bộ nhanh 3,5–3,9 mph (MET 4,8) là 4,8 × 70 × 0,5 = 168 kcal trong 30 phút; cùng cân nặng, đi bộ vừa phải 2,8–3,4 mph (MET 3,8) là 133 kcal.',
    },
    {
      question: 'MET là gì?',
      answer:
        'MET là đương lượng chuyển hóa, một bội số của mức năng lượng khi nghỉ. Trang web Compendium định nghĩa nó là 3,5 ml oxy mỗi kg mỗi phút và quy 1 MET xấp xỉ 1 kcal mỗi kg mỗi giờ, nên hoạt động có giá trị MET là 6 được tính là dùng năng lượng gấp sáu lần lúc nghỉ.',
    },
    {
      question: 'Kết quả có tính cả lượng calo tôi vẫn đốt khi nghỉ ngơi không?',
      answer:
        'Có. MET × cân nặng × thời gian tính toàn bộ năng lượng tiêu hao trong lúc vận động, gồm cả phần cơ thể vẫn dùng khi nghỉ ngơi trong cùng khoảng thời gian. Công cụ này không trừ đi phần năng lượng lúc nghỉ để chỉ hiển thị phần tăng thêm của hoạt động.',
    },
    {
      question: 'Vì sao con số thực tế của tôi có thể khác kết quả?',
      answer:
        'Compendium chỉ cho một giá trị MET cho mỗi hoạt động được mô tả, nhưng mức năng lượng thực còn phụ thuộc tốc độ, độ dốc, kỹ thuật, thể lực, tuổi và giới tính. Trang web Compendium cho biết giá trị MET chuẩn thường đánh giá thấp mức năng lượng đo được, nên hãy xem kết quả là ước tính.',
    },
    {
      question: 'Vì sao chỉ có những hoạt động này?',
      answer:
        'Trang liệt kê mười sáu hoạt động phổ biến, mỗi hoạt động lấy từ một dòng của 2024 Adult Compendium, với mã hiển thị trong kết quả. Một hoạt động chỉ được đưa vào nếu đọc được giá trị của nó trong bảng.',
    },
  ],
};
