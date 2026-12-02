/**
 * Text and figures of the "Why Nutree" page.
 *
 * Every number on the page comes from one of WHY_SOURCES, both opened on 2026-12-02. The charts
 * marked "illustration" carry no data. Nothing here promises a result.
 */
export interface WhySource {
  id: 'harvey' | 'hall';
  citation: string;
  href: string;
}

export const WHY_SOURCES: readonly WhySource[] = [
  {
    id: 'harvey',
    citation:
      'Harvey J, Krukowski R, Priest J, West D. Log Often, Lose More: Electronic Dietary Self-Monitoring for Weight Loss. Obesity (Silver Spring). 2019;27(3):380–384.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6647027/',
  },
  {
    id: 'hall',
    citation:
      'Hall KD, Kahan S. Maintenance of lost weight and long-term management of obesity. Medical Clinics of North America. 2018;102(1):183–197.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5764193/',
  },
];

/**
 * Share of the 142 participants with no log-in at all in each month of a 6-month programme
 * (Harvey et al. 2019, Table 2). Month 1 is not reported.
 */
export const DROPOUT_BY_MONTH = [
  { month: 2, percent: 6 },
  { month: 3, percent: 13 },
  { month: 4, percent: 22 },
  { month: 5, percent: 31 },
  { month: 6, percent: 34 },
] as const;

/** Relative bar heights of the weekly-budget illustration. Not data. */
export const WEEK_ILLUSTRATION = {
  plan: 70,
  actual: [70, 70, 98, 63, 63, 63, 63],
  overshootDay: 2,
} as const;

export interface WhyCopy {
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  dropout: {
    title: string;
    /** Label under each bar; receives the month number. */
    month: string;
    caption: string;
    alt: string;
  };
  problem: {
    title: string;
    p1: string;
    p2: string;
    quote: string;
    p3: string;
    chartTitle: string;
    chartTimes: [string, string, string];
    chartQuestion: string;
    chartNote: string;
  };
  cost: {
    title: string;
    intro: string;
    stats: Array<{ stat: string; label: string; source: WhySource['id'] }>;
    note: string;
  };
  friction: {
    title: string;
    intro: string;
    manualLabel: string;
    steps: string[];
    nutreeLabel: string;
    nutreeStep: string;
    nutreeDetail: string;
    outro: string;
  };
  formula: {
    title: string;
    p1: string;
    parts: Array<{ name: string; desc: string }>;
    result: string;
    p2: string;
  };
  solution: {
    title: string;
    intro: string;
    features: Array<{ title: string; desc: string }>;
  };
  weekly: {
    title: string;
    p1: string;
    p2: string;
    days: [string, string, string, string, string, string, string];
    legendPlan: string;
    legendOver: string;
    legendAdjusted: string;
    note: string;
    alt: string;
  };
  day: {
    title: string;
    steps: Array<{ time: string; text: string }>;
    outro: string;
  };
  journey: {
    title: string;
    intro: string;
    /** Label of each month card; receives the month number. */
    monthLabel: string;
    months: Array<{ title: string; desc: string }>;
    note: string;
  };
  sources: {
    title: string;
    intro: string;
    researchLink: string;
  };
  cta: {
    title: string;
    subtext: string;
    fineprint: string;
  };
}

export const WHY_COPY_EN: WhyCopy = {
  badge: 'Leave skinny fat behind',
  heroTitle: 'Why Nutree fits busy people who want to leave skinny fat',
  heroSubtitle:
    'You are not short on discipline. You are short on room in your head. Nutree takes over the counting, planning and adjusting, so eating well stops being a second job.',
  dropout: {
    title: 'People who had stopped logging their meals, month by month',
    month: 'Month {n}',
    caption:
      'A 6-month weight-loss programme with 142 people who logged meals by hand on a website. By month 6, about one in three had stopped completely. The study did not test Nutree.',
    alt: 'Bar chart: 6% of participants had stopped logging in month 2, 13% in month 3, 22% in month 4, 31% in month 5 and 34% in month 6.',
  },
  problem: {
    title: 'Skinny fat is not a character flaw. It is a full head.',
    p1: 'Your day is already a long run of choices: what to answer first, what to push to tomorrow, what to say in the meeting, which way home. Each one costs a little attention.',
    p2: 'By evening there is not much left. That is exactly when the hardest food question of the day arrives:',
    quote: 'What do I eat tonight to stay in a small deficit, get enough protein, and still train tomorrow?',
    p3: 'So you take whatever is easy and skip the gym. The scale stays where it was and the mirror does too. One evening like that changes nothing. Months of them are how skinny fat stays.',
    chartTitle: 'Attention left over the day',
    chartTimes: ['Morning', 'Midday', 'Evening'],
    chartQuestion: '"What do I eat tonight?"',
    chartNote: 'Illustration of the idea, not a measurement.',
  },
  cost: {
    title: 'Tracking by hand works. Most people cannot keep it up.',
    intro:
      'Writing down what you eat is one of the better-studied habits in weight management. The trouble is the price you pay for it every day.',
    stats: [
      { stat: '23 min', label: 'a day spent logging food in the first month of a 6-month programme', source: 'harvey' },
      { stat: '34.5%', label: 'of participants had stopped logging entirely by month 6', source: 'harvey' },
      { stat: 'Over 50%', label: 'of lost weight was regained within two years, across 29 long-term studies', source: 'hall' },
    ],
    note: 'In the same programme, the people who lost the most logged about three times a day. Showing up often mattered more than logging perfectly.',
  },
  friction: {
    title: 'A calorie counter gives you a second job',
    intro:
      'Skinny fat is about body composition, not only calories: enough protein to keep and build muscle, a small deficit to lose fat, and regular training. A classic counter leaves all the work of each meal to you.',
    manualLabel: 'One meal, the usual way',
    steps: [
      'Weigh 150 g of chicken breast',
      'Scan the barcode on the rice box',
      'Search for "olive oil, 1 tbsp"',
      'Fix the entry by hand if you ate more',
      'Do it again three to five times a day',
    ],
    nutreeLabel: 'One meal with Nutree',
    nutreeStep: 'Take one photo',
    nutreeDetail: 'Nutree recognises the food, estimates calories and macros, and updates what is left for the day. You correct it only when it is off.',
    outro: 'Less work per meal means fewer reasons to stop in week two.',
  },
  formula: {
    title: 'The formula is simple. Doing it every day is the hard part.',
    p1: 'Leaving skinny fat means body recomposition: losing fat while keeping or building muscle. It rests on three things running together.',
    parts: [
      { name: 'A small calorie deficit', desc: 'Enough to lose fat, small enough that you can still train.' },
      { name: 'Enough protein', desc: 'So the weight you lose is fat, not the muscle you want to keep.' },
      { name: 'Regular strength training', desc: 'The signal that tells your body to keep and build muscle.' },
    ],
    result: 'Recomposition',
    p2: 'None of this is new. What is hard is running all three, every day, without burning out. Nutree does the calculating and adjusting; you eat and train.',
  },
  solution: {
    title: 'What Nutree takes off your plate',
    intro: 'Four things you no longer have to work out yourself.',
    features: [
      {
        title: 'Snap your meal',
        desc: 'One photo. Nutree recognises the ingredients and estimates calories, protein, carbs and fat. No scale, no searching through lists.',
      },
      {
        title: 'Targets that adapt during the day',
        desc: 'Light lunch? Your protein target for dinner goes up by itself. You see what is left, not a sum to do.',
      },
      {
        title: 'A weekly budget that rebalances',
        desc: 'Ate more or less than planned today? Nutree spreads the difference over the days that remain, so the week still adds up.',
      },
      {
        title: 'Know what to eat next',
        desc: 'Meal ideas that fit the calories and protein you have left, built around food you like.',
      },
    ],
  },
  weekly: {
    title: 'One heavy day does not cancel the week',
    p1: 'Many plans fail on a single dinner. You go over, decide the day is ruined, then the week, then the plan. Psychologists call it the "what-the-hell" effect.',
    p2: 'Nutree counts in weeks. A heavy Wednesday becomes slightly lighter targets from Thursday to Sunday. There is nothing to make up for and nothing to restart.',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    legendPlan: 'Daily plan',
    legendOver: 'A heavier day',
    legendAdjusted: 'Adjusted targets',
    note: 'Illustration of how the weekly budget behaves, not data. Nutree keeps protein steady and applies a lower limit to daily calories.',
    alt: 'Illustration: seven daily bars. Wednesday goes above the plan line; Thursday to Sunday sit slightly below it so the week total stays the same.',
  },
  day: {
    title: 'A day with Nutree',
    steps: [
      { time: 'Morning', text: 'Open Nutree and see a breakfast that fits your day. No searching, no guessing.' },
      { time: 'Lunch', text: 'Photograph your plate. What is left of your protein and calories updates straight away.' },
      { time: 'Afternoon', text: 'Want a snack? Check how much protein is still missing and pick from ideas that fit.' },
      { time: 'Evening', text: 'Your targets already account for the day. Dinner ideas are waiting. You eat.' },
    ],
    outro: 'Fewer food decisions leave more attention for the things only you can do, the gym included.',
  },
  journey: {
    title: 'What the first three months look like',
    intro: 'Recomposition is slow and it compounds. This is what changes in what you do, month by month.',
    monthLabel: 'Month {n}',
    months: [
      { title: 'Logging becomes a reflex', desc: 'A photo at each meal. You get used to your protein target and to seeing what is left for the day.' },
      { title: 'You start thinking in weeks', desc: 'A dinner out stops being a reason to quit. The budget moves and you carry on.' },
      { title: 'It mostly runs itself', desc: 'You know your usual meals and your weak spots. Food takes less of your head; training gets more of it.' },
    ],
    note: 'Bodies change at different speeds, and Nutree does not promise a result. It makes the daily part lighter. It is general nutrition guidance, not medical advice.',
  },
  sources: {
    title: 'Sources',
    intro: 'The figures on this page come from these two papers.',
    researchLink: 'How Nutree calculates its targets, with the full list of sources',
  },
  cta: {
    title: 'Leave skinny fat without losing your mind.',
    subtext: 'Get a nutrition plan built around you, and clearer guidance at every meal.',
    fineprint: 'On iOS and Android. Pricing is shown in the app before you subscribe.',
  },
};

export const WHY_COPY_VI: WhyCopy = {
  badge: 'Thoát skinny fat',
  heroTitle: 'Vì sao Nutree hợp người bận rộn muốn thoát skinny fat',
  heroSubtitle:
    'Bạn không thiếu kỷ luật. Bạn thiếu chỗ trống trong đầu. Nutree lo phần đếm, lên kế hoạch và điều chỉnh, để ăn uống đúng không còn là công việc thứ hai.',
  dropout: {
    title: 'Tỉ lệ người đã ngừng ghi bữa ăn, theo từng tháng',
    month: 'Tháng {n}',
    caption:
      'Một chương trình giảm cân 6 tháng với 142 người ghi bữa ăn thủ công trên web. Đến tháng thứ 6, khoảng một phần ba đã ngừng hẳn. Nghiên cứu này không đánh giá Nutree.',
    alt: 'Biểu đồ cột: 6% người tham gia đã ngừng ghi ở tháng 2, 13% ở tháng 3, 22% ở tháng 4, 31% ở tháng 5 và 34% ở tháng 6.',
  },
  problem: {
    title: 'Skinny fat không phải lỗi tính cách. Là vì đầu bạn đã đầy.',
    p1: 'Một ngày của bạn vốn đã là một chuỗi lựa chọn: trả lời việc nào trước, việc nào dời sang mai, nói gì trong cuộc họp, về đường nào cho đỡ kẹt. Mỗi lựa chọn lấy đi một chút chú ý.',
    p2: 'Đến tối thì chẳng còn bao nhiêu. Và đó cũng là lúc câu hỏi khó nhất trong ngày về ăn uống xuất hiện:',
    quote: 'Tối nay ăn gì để vẫn thâm hụt calo nhẹ, đủ protein, mà mai còn sức đi tập?',
    p3: 'Nên bạn chọn món nào tiện nhất và bỏ buổi tập. Cân vẫn vậy, gương cũng vậy. Một buổi tối như thế chẳng thay đổi gì. Nhiều tháng như thế là cách skinny fat ở lại.',
    chartTitle: 'Mức chú ý còn lại trong ngày',
    chartTimes: ['Sáng', 'Trưa', 'Tối'],
    chartQuestion: '"Tối nay ăn gì?"',
    chartNote: 'Hình minh họa ý tưởng, không phải số đo.',
  },
  cost: {
    title: 'Ghi bữa ăn thủ công có hiệu quả. Nhưng ít ai giữ được lâu.',
    intro:
      'Ghi lại những gì mình ăn là một trong những thói quen được nghiên cứu nhiều nhất trong kiểm soát cân nặng. Vấn đề nằm ở cái giá phải trả mỗi ngày.',
    stats: [
      { stat: '23 phút', label: 'mỗi ngày để ghi bữa ăn trong tháng đầu của một chương trình 6 tháng', source: 'harvey' },
      { stat: '34,5%', label: 'người tham gia đã ngừng ghi hẳn khi sang tháng thứ 6', source: 'harvey' },
      { stat: 'Hơn 50%', label: 'số cân đã giảm quay lại trong vòng hai năm, tính trên 29 nghiên cứu dài hạn', source: 'hall' },
    ],
    note: 'Cũng trong chương trình đó, những người giảm được nhiều nhất ghi khoảng ba lần mỗi ngày. Ghi đều quan trọng hơn ghi thật chính xác.',
  },
  friction: {
    title: 'App đếm calo cho bạn thêm một công việc',
    intro:
      'Skinny fat là chuyện cấu tạo cơ thể, không chỉ là calo: đủ protein để giữ và tăng cơ, thâm hụt calo nhẹ để giảm mỡ, và tập đều. App đếm calo kiểu cũ để lại toàn bộ việc của từng bữa cho bạn.',
    manualLabel: 'Một bữa ăn, theo cách cũ',
    steps: [
      'Cân 150 g ức gà',
      'Quét mã vạch hộp cơm',
      'Tìm "dầu ô liu, 1 muỗng"',
      'Sửa tay nếu ăn nhiều hơn',
      'Làm lại ba đến năm lần mỗi ngày',
    ],
    nutreeLabel: 'Một bữa ăn với Nutree',
    nutreeStep: 'Chụp một tấm ảnh',
    nutreeDetail: 'Nutree nhận diện món ăn, ước tính calo và macro, rồi cập nhật phần còn lại trong ngày. Bạn chỉ sửa khi nó lệch.',
    outro: 'Mỗi bữa ít việc hơn thì đến tuần thứ hai bạn có ít lý do để bỏ hơn.',
  },
  formula: {
    title: 'Công thức thì đơn giản. Làm mỗi ngày mới khó.',
    p1: 'Thoát skinny fat nghĩa là tái cấu trúc cơ thể (recomp): giảm mỡ trong khi giữ hoặc tăng cơ. Việc đó dựa trên ba thứ chạy cùng lúc.',
    parts: [
      { name: 'Thâm hụt calo nhẹ', desc: 'Đủ để giảm mỡ, nhẹ vừa đủ để bạn vẫn tập được.' },
      { name: 'Đủ protein', desc: 'Để phần cân giảm đi là mỡ, không phải phần cơ bạn muốn giữ.' },
      { name: 'Tập tạ đều đặn', desc: 'Tín hiệu để cơ thể giữ và xây thêm cơ.' },
    ],
    result: 'Recomp',
    p2: 'Không có gì mới ở đây. Cái khó là chạy cả ba, mỗi ngày, mà không kiệt sức. Nutree lo phần tính toán và điều chỉnh; bạn ăn và tập.',
  },
  solution: {
    title: 'Những việc Nutree làm thay bạn',
    intro: 'Bốn việc bạn không còn phải tự tính.',
    features: [
      {
        title: 'Chụp bữa ăn',
        desc: 'Một tấm ảnh. Nutree nhận diện nguyên liệu và ước tính calo, protein, carb, chất béo. Không cần cân, không cần dò danh sách.',
      },
      {
        title: 'Mục tiêu tự điều chỉnh trong ngày',
        desc: 'Trưa ăn nhẹ? Mục tiêu protein bữa tối tự tăng lên. Bạn thấy phần còn lại, không phải một phép tính.',
      },
      {
        title: 'Ngân sách tuần tự cân bằng',
        desc: 'Hôm nay ăn nhiều hoặc ít hơn dự tính? Nutree chia phần chênh cho các ngày còn lại để cả tuần vẫn khớp.',
      },
      {
        title: 'Biết bữa tới ăn gì',
        desc: 'Gợi ý món vừa với lượng calo và protein còn lại, dựa trên những món bạn thích.',
      },
    ],
  },
  weekly: {
    title: 'Một ngày ăn nhiều không xóa cả tuần',
    p1: 'Nhiều kế hoạch gãy chỉ vì một bữa tối. Bạn ăn quá, nghĩ rằng hôm nay hỏng rồi, rồi cả tuần, rồi cả kế hoạch. Giới tâm lý học gọi đó là hiệu ứng "đằng nào cũng lỡ rồi".',
    p2: 'Nutree tính theo tuần. Một ngày thứ Tư ăn nhiều chỉ khiến mục tiêu từ thứ Năm đến Chủ nhật nhẹ đi một chút. Không có gì phải bù, không có gì phải làm lại từ đầu.',
    days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    legendPlan: 'Kế hoạch mỗi ngày',
    legendOver: 'Một ngày ăn nhiều',
    legendAdjusted: 'Mục tiêu đã điều chỉnh',
    note: 'Hình minh họa cách ngân sách tuần hoạt động, không phải dữ liệu. Nutree giữ nguyên protein và có mức sàn cho calo mỗi ngày.',
    alt: 'Hình minh họa: bảy cột theo ngày. Thứ Tư vượt đường kế hoạch; từ thứ Năm đến Chủ nhật thấp hơn một chút để tổng cả tuần không đổi.',
  },
  day: {
    title: 'Một ngày của bạn với Nutree',
    steps: [
      { time: 'Buổi sáng', text: 'Mở Nutree và thấy bữa sáng hợp với ngày của bạn. Không tra cứu, không đoán mò.' },
      { time: 'Buổi trưa', text: 'Chụp đĩa cơm. Lượng protein và calo còn lại được cập nhật ngay.' },
      { time: 'Buổi chiều', text: 'Thèm ăn vặt? Xem còn thiếu bao nhiêu protein và chọn trong các gợi ý vừa ngân sách.' },
      { time: 'Buổi tối', text: 'Mục tiêu đã tính đến cả ngày hôm nay. Gợi ý bữa tối có sẵn. Bạn chỉ việc ăn.' },
    ],
    outro: 'Bớt quyết định về đồ ăn thì còn nhiều chú ý hơn cho những việc chỉ bạn làm được, kể cả việc đi tập.',
  },
  journey: {
    title: 'Ba tháng đầu sẽ trông như thế nào',
    intro: 'Recomp diễn ra chậm và cộng dồn. Đây là những gì thay đổi trong việc bạn làm, theo từng tháng.',
    monthLabel: 'Tháng {n}',
    months: [
      { title: 'Ghi thành phản xạ', desc: 'Mỗi bữa một tấm ảnh. Bạn quen với mục tiêu protein và với việc nhìn phần còn lại trong ngày.' },
      { title: 'Bắt đầu nghĩ theo tuần', desc: 'Một bữa ăn ngoài không còn là lý do để bỏ. Ngân sách dịch chuyển và bạn đi tiếp.' },
      { title: 'Gần như tự chạy', desc: 'Bạn biết những bữa quen thuộc và những điểm yếu của mình. Đồ ăn chiếm ít chỗ trong đầu hơn; việc tập có thêm chỗ.' },
    ],
    note: 'Cơ thể mỗi người thay đổi với tốc độ khác nhau, và Nutree không cam kết kết quả. Nutree làm phần việc hằng ngày nhẹ hơn. Đây là hướng dẫn dinh dưỡng tổng quát, không phải lời khuyên y tế.',
  },
  sources: {
    title: 'Nguồn',
    intro: 'Các con số trên trang này lấy từ hai bài báo sau.',
    researchLink: 'Cách Nutree tính mục tiêu, kèm danh sách nguồn đầy đủ',
  },
  cta: {
    title: 'Thoát skinny fat mà không cần mất trí.',
    subtext: 'Nhận kế hoạch dinh dưỡng dành riêng cho bạn và hướng dẫn rõ ràng hơn cho từng bữa ăn.',
    fineprint: 'Có trên iOS và Android. Giá hiển thị trong app trước khi đăng ký.',
  },
};
