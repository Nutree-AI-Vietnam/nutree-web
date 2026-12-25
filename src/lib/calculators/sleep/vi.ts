import type { SleepCopy } from './types';

export const SLEEP_VI: SleepCopy = {
  metaTitle: 'Tính giờ ngủ: giờ đi ngủ, giờ thức dậy theo tuổi | Nutree',
  metaDescription:
    'Tính giờ ngủ: bảng tra nhanh 10h30, 11h, 11h30, 12h30 để xem mấy giờ dậy, hoặc nhập giờ dậy để chọn giờ đi ngủ theo chu kỳ 90 phút và khuyến nghị AASM.',
  h1: 'Tính giờ ngủ',
  intro:
    'Chọn nhóm tuổi, nhập giờ bạn cần thức dậy hoặc giờ bạn định đi ngủ, rồi thêm số phút bạn cần để chìm vào giấc, để xem các mốc giờ khớp với lượng ngủ được khuyến nghị, kèm nguồn và giới hạn.',
  form: {
    legend: 'Thông tin của bạn',
    ageGroup: 'Nhóm tuổi',
    ageGroups: {
      child: { label: 'Trẻ em, 6 đến 12 tuổi', hint: 'AASM: ngủ 9 đến 12 giờ' },
      teen: { label: 'Thanh thiếu niên, 13 đến 17 tuổi', hint: 'AASM: ngủ 8 đến 10 giờ' },
      adult: { label: 'Người trưởng thành, từ 18 tuổi', hint: 'AASM và Sleep Research Society: ngủ từ 7 giờ trở lên' },
    },
    modeLegend: 'Tôi biết',
    modeWake: 'Giờ thức dậy',
    modeBed: 'Giờ đi ngủ',
    wakeTime: 'Giờ thức dậy',
    bedTime: 'Giờ đi ngủ',
    latency: 'Số phút để chìm vào giấc',
    latencyHint: 'Giá trị khởi đầu là 15 để bạn tự chỉnh; đây không phải mức trung bình.',
    outOfRange: 'Hãy nhập một mốc giờ và số phút để chìm vào giấc là số nguyên từ 0 đến 120.',
  },
  result: {
    title: 'Kết quả của bạn',
    bedtimes: 'Đi ngủ lúc',
    wakeTimes: 'Thức dậy lúc',
    recommended: {
      child: 'AASM khuyến nghị trẻ 6 đến 12 tuổi ngủ 9 đến 12 giờ mỗi 24 giờ, đều đặn.',
      teen: 'AASM khuyến nghị thanh thiếu niên 13 đến 17 tuổi ngủ 8 đến 10 giờ mỗi 24 giờ, đều đặn.',
      adult: 'AASM và Sleep Research Society khuyến nghị người trưởng thành ngủ từ 7 giờ trở lên mỗi đêm, đều đặn.',
    },
    duration: (hours) => `Ngủ ${hours} giờ`,
    cyclesTitle: 'Theo chu kỳ 90 phút',
    cyclesNote:
      'Một chu kỳ giấc ngủ lặp lại sau mỗi 80 đến 100 phút, nên 90 phút là con số làm tròn, và chu kỳ khác nhau giữa từng người và trong suốt đêm. Thời lượng khuyến nghị ở trên mới là phần có bằng chứng; chu kỳ chỉ là một cách khác để đọc cùng các mốc giờ đó.',
    cycle: (count, hours, minutes) => `${count} chu kỳ, ${minutes === '0' ? `${hours} giờ` : `${hours} giờ ${minutes} phút`}`,
    evidenceNote:
      'Các mốc giờ giả định bạn chìm vào giấc sau số phút đã nhập rồi ngủ liền một mạch. Chúng khớp với thời lượng khuyến nghị; không hứa hẹn bạn sẽ cảm thấy thế nào.',
    hour12: false,
  },
  how: {
    title: 'Cách tính',
    paragraphs: [
      'Trang tính ngược hoặc xuôi từ một mốc giờ. Nếu bạn nhập giờ thức dậy, trang trừ đi thời lượng ngủ và số phút bạn cần để chìm vào giấc để ra giờ đi ngủ. Nếu bạn nhập giờ đi ngủ, trang cộng số phút để chìm vào giấc và thời lượng ngủ để ra giờ thức dậy. Giờ được tính vòng qua nửa đêm: thức dậy lúc 07:00 với 8 giờ ngủ và 15 phút để chìm vào giấc cho ra 22:45 tối hôm trước.',
      'Các thời lượng lấy từ hai tuyên bố đồng thuận của Viện Y học Giấc ngủ Hoa Kỳ (AASM). Với người trưởng thành, AASM và Sleep Research Society khuyến nghị ngủ từ 7 giờ trở lên mỗi đêm một cách đều đặn, và nêu thêm rằng ngủ hơn 9 giờ có thể phù hợp với người trẻ tuổi, người đang bù lại nợ ngủ và người đang có bệnh. Với trẻ 6 đến 12 tuổi, AASM khuyến nghị 9 đến 12 giờ mỗi 24 giờ, và với thanh thiếu niên 13 đến 17 tuổi là 8 đến 10 giờ. Trang hiển thị các số giờ tròn nằm trong những khoảng đó; với người trưởng thành là 7, 8 và 9 giờ.',
      'Với người trưởng thành, trang còn hiển thị các mốc giờ theo bội số của 90 phút. NHLBI cho biết một chu kỳ giấc ngủ lặp lại sau mỗi 80 đến 100 phút và thường có bốn đến sáu chu kỳ mỗi đêm, nên 90 phút là con số làm tròn; năm chu kỳ là 7 giờ 30 phút và sáu chu kỳ là 9 giờ. Tỷ lệ các giai đoạn giấc ngủ cũng thay đổi trong đêm, và thời lượng khuyến nghị mới là phần có bằng chứng, nên chu kỳ chỉ là một cách khác để đọc cùng các mốc giờ. Trang không hiển thị chu kỳ cho trẻ em và thanh thiếu niên, vì NHLBI lưu ý rằng kiểu giấc ngủ thay đổi theo độ tuổi.',
      'Các tuyên bố của AASM cho trẻ dưới 6 tuổi tính cả giấc ngủ ngày trong 24 giờ, nên không thể suy ra giờ đi ngủ chỉ cho ban đêm từ đó, và các độ tuổi này không được đưa vào.',
    ],
  },
  limits: {
    title: 'Giới hạn của công cụ',
    text: 'Các thời lượng khuyến nghị là lượng ngủ cho từng nhóm người, không phải lời hứa về việc bạn sẽ cảm thấy thế nào hay ngủ ngon ra sao, và nhu cầu ngủ của từng người khác nhau theo yếu tố di truyền, hành vi, bệnh lý và môi trường, như tuyên bố của AASM đã nêu. Công cụ giả định bạn chìm vào giấc sau số phút đã nhập và ngủ liền một mạch; những đêm thật ít đều đặn hơn. Các mốc giờ là thông tin chung, không phải lời khuyên y tế, và công cụ không chẩn đoán hay điều trị bất kỳ vấn đề giấc ngủ nào. Nếu bạn thường xuyên khó ngủ, hãy trao đổi với bác sĩ. Cũng hãy hỏi bác sĩ nếu bạn đang mang thai, dưới 18 tuổi hoặc có bệnh lý và chưa chắc nên ngủ bao nhiêu là phù hợp.',
  },
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      question: 'Tôi cần ngủ bao nhiêu giờ?',
      answer:
        'AASM và Sleep Research Society khuyến nghị người trưởng thành ngủ từ 7 giờ trở lên mỗi đêm một cách đều đặn. AASM khuyến nghị 9 đến 12 giờ cho trẻ 6 đến 12 tuổi và 8 đến 10 giờ cho thanh thiếu niên 13 đến 17 tuổi. Nhu cầu của từng người khác nhau, nên đây là khuyến nghị cho nhóm người, không phải một con số vừa với mọi người.',
    },
    {
      question: 'Nếu tôi thức dậy lúc 06:30 thì nên đi ngủ lúc mấy giờ?',
      answer:
        'Nếu bạn mất 15 phút để chìm vào giấc, ngủ 7 giờ nghĩa là lên giường lúc 23:15, ngủ 8 giờ là lúc 22:15 và ngủ 9 giờ là lúc 21:15. Hãy nhập giờ thức dậy và số phút để chìm vào giấc của riêng bạn ở trên để xem các mốc giờ của bạn.',
    },
    {
      question: 'Một chu kỳ giấc ngủ có thật sự là 90 phút không?',
      answer:
        'Khoảng vậy. NHLBI cho biết một chu kỳ lặp lại sau mỗi 80 đến 100 phút, thường có bốn đến sáu chu kỳ mỗi đêm, và giấc ngủ sâu thường nhiều hơn vào đầu đêm còn giấc ngủ REM nhiều hơn về sau. Vì vậy 90 phút là con số làm tròn, và đếm chu kỳ không thay thế được thời lượng khuyến nghị.',
    },
    {
      question: 'Vì sao không có mốc giờ cho em bé và trẻ nhỏ?',
      answer:
        'Khuyến nghị của AASM cho trẻ dưới 6 tuổi tính theo 24 giờ gồm cả giấc ngủ ngày, nên không quy đổi được thành một giờ đi ngủ duy nhất cho ban đêm. Với trẻ sơ sinh dưới 4 tháng tuổi, AASM không đưa ra khuyến nghị, với lý do mức bình thường rất đa dạng và bằng chứng còn hạn chế.',
    },
    {
      question: 'Công cụ này có giúp được chứng mất ngủ hay giấc ngủ kém không?',
      answer:
        'Không. Công cụ chỉ làm phép tính với thời lượng khuyến nghị và các mốc giờ bạn nhập, không chẩn đoán hay điều trị gì. Nếu bạn thường xuyên khó ngủ, hãy trao đổi với bác sĩ.',
    },
    {
      question: '22h ngủ thì mấy giờ dậy?',
      answer:
        '22h là 22:00. Nếu bạn đã ngủ lúc 22:00, ngủ 7 giờ thì dậy lúc 05:00, 8 giờ lúc 06:00 và 9 giờ lúc 07:00; năm chu kỳ 90 phút (7 giờ 30) là 05:30 và sáu chu kỳ (9 giờ) là 07:00. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 22:00 cho 05:15, 06:15 và 07:15, cùng 05:45 và 07:15 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '23h ngủ thì mấy giờ dậy?',
      answer:
        '23h là 23:00. Nếu bạn đã ngủ lúc 23:00, ngủ 7 giờ thì dậy lúc 06:00, 8 giờ lúc 07:00 và 9 giờ lúc 08:00; năm chu kỳ 90 phút (7 giờ 30) là 06:30 và sáu chu kỳ (9 giờ) là 08:00. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 23:00 cho 06:15, 07:15 và 08:15, cùng 06:45 và 08:15 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '11h30 ngủ thì mấy giờ dậy?',
      answer:
        '11h30 ở đây là 11 giờ 30 đêm, tức 23:30. Nếu bạn đã ngủ lúc 23:30, ngủ 7 giờ thì dậy lúc 06:30, 8 giờ lúc 07:30 và 9 giờ lúc 08:30; năm chu kỳ 90 phút (7 giờ 30) là 07:00 và sáu chu kỳ (9 giờ) là 08:30. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 23:30 cho 06:45, 07:45 và 08:45, cùng 07:15 và 08:45 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '12h hoặc 0h ngủ thì mấy giờ dậy?',
      answer:
        '12h đêm là 0h, tức 00:00. Nếu bạn đã ngủ lúc 00:00, ngủ 7 giờ thì dậy lúc 07:00, 8 giờ lúc 08:00 và 9 giờ lúc 09:00; năm chu kỳ 90 phút (7 giờ 30) là 07:30 và sáu chu kỳ (9 giờ) là 09:00. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 00:00 cho 07:15, 08:15 và 09:15, cùng 07:45 và 09:15 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '5h30 dậy thì mấy giờ ngủ?',
      answer:
        '5h30 là 05:30. Nếu bạn mất 15 phút để chìm vào giấc (giá trị khởi đầu, không phải mức trung bình), dậy lúc 05:30 thì đi ngủ lúc 22:15 cho 7 giờ, 21:15 cho 8 giờ và 20:15 cho 9 giờ; năm chu kỳ 90 phút (7 giờ 30) là 21:45 và sáu chu kỳ (9 giờ) là 20:15. Nếu bạn ngủ ngay khi lên giường (0 phút), các mốc là 22:30, 21:30, 20:30, 22:00 và 20:30. Hãy nhập giờ thức dậy và số phút của bạn ở trên. Các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '5h45 dậy thì mấy giờ ngủ?',
      answer:
        '5h45 là 05:45. Nếu bạn mất 15 phút để chìm vào giấc (giá trị khởi đầu, không phải mức trung bình), dậy lúc 05:45 thì đi ngủ lúc 22:30 cho 7 giờ, 21:30 cho 8 giờ và 20:30 cho 9 giờ; năm chu kỳ 90 phút (7 giờ 30) là 22:00 và sáu chu kỳ (9 giờ) là 20:30. Nếu bạn ngủ ngay khi lên giường (0 phút), các mốc là 22:45, 21:45, 20:45, 22:15 và 20:45. Hãy nhập giờ thức dậy và số phút của bạn ở trên. Các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '6h dậy thì mấy giờ ngủ?',
      answer:
        '6h là 06:00. Nếu bạn mất 15 phút để chìm vào giấc (giá trị khởi đầu, không phải mức trung bình), dậy lúc 06:00 thì đi ngủ lúc 22:45 cho 7 giờ, 21:45 cho 8 giờ và 20:45 cho 9 giờ; năm chu kỳ 90 phút (7 giờ 30) là 22:15 và sáu chu kỳ (9 giờ) là 20:45. Nếu bạn ngủ ngay khi lên giường (0 phút), các mốc là 23:00, 22:00, 21:00, 22:30 và 21:00. Hãy nhập giờ thức dậy và số phút của bạn ở trên. Các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '7h dậy thì mấy giờ ngủ?',
      answer:
        '7h là 07:00. Nếu bạn mất 15 phút để chìm vào giấc (giá trị khởi đầu, không phải mức trung bình), dậy lúc 07:00 thì đi ngủ lúc 23:45 cho 7 giờ, 22:45 cho 8 giờ và 21:45 cho 9 giờ; năm chu kỳ 90 phút (7 giờ 30) là 23:15 và sáu chu kỳ (9 giờ) là 21:45. Nếu bạn ngủ ngay khi lên giường (0 phút), các mốc là 00:00, 23:00, 22:00, 23:30 và 22:00. Hãy nhập giờ thức dậy và số phút của bạn ở trên. Các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '10h30 (22h30) ngủ thì mấy giờ dậy?',
      answer:
        '10h30 tối là 22:30. Nếu bạn đã ngủ lúc 22:30, ngủ 7 giờ thì dậy lúc 05:30, 8 giờ lúc 06:30 và 9 giờ lúc 07:30; năm chu kỳ 90 phút (7 giờ 30) là 06:00 và sáu chu kỳ (9 giờ) là 07:30. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 22:30 cho 05:45, 06:45 và 07:45, cùng 06:15 và 07:45 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '12h30 (0h30) ngủ thì mấy giờ dậy?',
      answer:
        '12h30 đêm là 0h30, tức 00:30. Nếu bạn đã ngủ lúc 00:30, ngủ 7 giờ thì dậy lúc 07:30, 8 giờ lúc 08:30 và 9 giờ lúc 09:30; năm chu kỳ 90 phút (7 giờ 30) là 08:00 và sáu chu kỳ (9 giờ) là 09:30. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 00:30 cho 07:45, 08:45 và 09:45, cùng 08:15 và 09:45 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
    {
      question: '1h sáng ngủ thì mấy giờ dậy?',
      answer:
        '1h sáng là 01:00. Nếu bạn đã ngủ lúc 01:00, ngủ 7 giờ thì dậy lúc 08:00, 8 giờ lúc 09:00 và 9 giờ lúc 10:00; năm chu kỳ 90 phút (7 giờ 30) là 08:30 và sáu chu kỳ (9 giờ) là 10:00. Công cụ tính từ giờ đi ngủ và cộng số phút để chìm vào giấc. Với 15 phút (giá trị khởi đầu, không phải mức trung bình), đi ngủ lúc 01:00 cho 08:15, 09:15 và 10:15, cùng 08:45 và 10:15 cho năm và sáu chu kỳ. AASM khuyến nghị người lớn ngủ từ 7 giờ trở lên; các mốc là phép tính, không phải lời hứa về cảm giác.',
    },
  ],
};
