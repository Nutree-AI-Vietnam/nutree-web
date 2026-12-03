import type { SleepCopy } from './types';

export const SLEEP_VI: SleepCopy = {
  metaTitle: 'Tính giờ ngủ: giờ đi ngủ, giờ thức dậy theo tuổi | Nutree',
  metaDescription:
    'Tìm giờ đi ngủ hoặc giờ thức dậy khớp với thời lượng ngủ mà AASM khuyến nghị cho nhóm tuổi của bạn, có số phút để ngủ và chu kỳ 90 phút tùy chọn.',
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
      teen: 'AASM khuyến nghị thanh thiếu niên 13 đến 18 tuổi ngủ 8 đến 10 giờ mỗi 24 giờ, đều đặn.',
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
      'Các thời lượng lấy từ hai tuyên bố đồng thuận của Viện Y học Giấc ngủ Hoa Kỳ (AASM). Với người trưởng thành, AASM và Sleep Research Society khuyến nghị ngủ từ 7 giờ trở lên mỗi đêm một cách đều đặn, và nêu thêm rằng ngủ hơn 9 giờ có thể phù hợp với người trẻ tuổi, người đang bù lại nợ ngủ và người đang có bệnh. Với trẻ 6 đến 12 tuổi, AASM khuyến nghị 9 đến 12 giờ mỗi 24 giờ, và với thanh thiếu niên 13 đến 18 tuổi là 8 đến 10 giờ. Trang hiển thị các số giờ tròn nằm trong những khoảng đó; với người trưởng thành là 7, 8 và 9 giờ.',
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
        'AASM và Sleep Research Society khuyến nghị người trưởng thành ngủ từ 7 giờ trở lên mỗi đêm một cách đều đặn. AASM khuyến nghị 9 đến 12 giờ cho trẻ 6 đến 12 tuổi và 8 đến 10 giờ cho thanh thiếu niên 13 đến 18 tuổi. Nhu cầu của từng người khác nhau, nên đây là khuyến nghị cho nhóm người, không phải một con số vừa với mọi người.',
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
  ],
};
