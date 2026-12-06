import type { CaloriesBurnedCopy } from './types';

export const CALORIES_BURNED_ZH_TW: CaloriesBurnedCopy = {
  metaTitle: '运动消耗热量计算器：按运动、体重和时长 | Nutree',
  metaDescription:
    '根据体重和时长估算步行、跑步、骑行、游泳等运动的消耗热量，使用身体活动大全（Compendium of Physical Activities）中的 MET 值，附来源。',
  h1: '运动消耗热量计算器',
  intro:
    '输入体重，选择运动项目和时长，即可根据 Compendium of Physical Activities（身体活动大全）中该运动的 MET 值，算出这次运动和每小时的消耗热量。',
  form: {
    legend: '你的信息',
    activity: '运动项目',
    minutes: '时长（分钟）',
    outOfRange: '本工具接受 35 至 250 公斤（77–551 磅）的体重和 1 至 600 分钟的时长。',
  },
  activities: {
    'walking-moderate': '步行，中等速度，4.5–5.5 km/h（2.8–3.4 mph）',
    'walking-brisk': '快走，5.6–6.3 km/h（3.5–3.9 mph）',
    'walking-very-brisk': '很快的快走，6.4–7.1 km/h（4.0–4.4 mph）',
    hiking: '徒步，野外越野',
    stairs: '爬楼梯',
    'running-easy': '跑步，8.0–8.4 km/h（5.0–5.2 mph）',
    'running-moderate': '跑步，9.7–10.1 km/h（6.0–6.3 mph）',
    'running-fast': '跑步，10.8 km/h（6.7 mph）',
    'cycling-leisure': '休闲骑行，低于 16 km/h（10 mph）',
    'cycling-moderate': '骑行，19–22 km/h（12–13.9 mph），中等强度',
    'swimming-easy': '游泳，自由泳，慢速，休闲',
    'swimming-fast': '游泳，自由泳，中速，用力',
    strength: '力量训练，多个动作，每个 8–15 次',
    yoga: '哈他瑜伽',
    housework: '家务，一般清洁',
    dancing: '休闲交谊舞（华尔兹、狐步、摇摆舞）',
  },
  result: {
    title: '你的结果',
    session: '这次运动的消耗热量',
    perHour: '每小时的消耗热量',
    kcal: '千卡',
    metLine: (met, code) => `MET 值 ${met}，Compendium 编码 ${code}`,
    restNote: '这个数字包含了这段时间里身体即使安静不动也会消耗的热量。',
    averageNote: 'MET 值描述的是平均水平的成年人，所以你自己的数字可能更高，也可能更低。',
  },
  how: {
    title: '计算方法',
    paragraphs: [
      '本工具使用 MET 法：热量 = MET × 体重（千克）× 时间（小时）。MET 是静息能量消耗的倍数，Compendium 网站给出的换算是 1 MET = 每千克体重每小时 1 千卡。它按分钟计算的公式（MET × 3.5 × 体重 ÷ 200）得出的结果大约高 5%；本页采用更简单的 1。',
      '每项运动的 MET 值和编码来自 2024 Adult Compendium of Physical Activities，它是 2011 年版 Compendium（Ainsworth 等人）的更新。2011 年版的编制目的是让不同研究的结果可以比较，并用于量化成年人身体活动的能量消耗。例如，在平地以 3.5–3.9 mph 步行，编码为 17200，MET 值为 4.8；体重 70 公斤、30 分钟，就是 4.8 × 70 × 0.5 = 168 千卡。',
      '如何看结果：第一个数字是你这次运动的消耗，第二个数字是按你的体重做同样运动整整一小时的消耗。MET 值对应的是 Compendium 所描述的那种运动，所以速度或用力程度不同，数字也不同。步行和跑步的速度是指平坦、坚实的路面。',
      '这个数字统计的是运动期间消耗的全部能量，包括这段时间里身体即使安静不动也会用掉的热量，并不是运动额外增加的那部分能量。',
    ],
  },
  limits: {
    title: '本工具的局限',
    text: 'Compendium 的数值描述的是做这项运动的 19 至 59 岁平均水平的成年人，没有按年龄、体质量或性别校正；其网站报告说，标准 MET 值常常低估实测的能量消耗，对年龄较大或体质量较高的人，低估得更多。实际用力程度还会随速度、坡度、技术和体能而变化，而表中每项被描述的运动只有一个数值，所以请把结果当作估算。本工具适用于成年人，不适合儿童和青少年，也不适合孕妇。结果只是一般信息，不是医疗建议、诊断，也不是体重或饮食方案。开始或加大运动之前，请先咨询医生，尤其是你正在怀孕、未满 18 岁、患有疾病或心脏疾病时。',
  },
  faqTitle: '常见问题',
  faq: [
    {
      question: '步行 30 分钟消耗多少热量？',
      answer:
        '取决于体重和速度。体重 70 公斤时，以 3.5–3.9 mph 快走（MET 4.8）30 分钟是 4.8 × 70 × 0.5 = 168 千卡；同样体重，以 2.8–3.4 mph 中等速度步行（MET 3.8）是 133 千卡。',
    },
    {
      question: 'MET 是什么？',
      answer:
        'MET 是代谢当量，即静息能量消耗的倍数。Compendium 网站把它定义为每千克体重每分钟 3.5 毫升氧气，并把 1 MET 换算为大约每千克体重每小时 1 千卡，所以 MET 值为 6 的运动，被视为消耗的能量是静息时的六倍。',
    },
    {
      question: '结果包含我安静不动时本来也会消耗的热量吗？',
      answer:
        '包含。MET × 体重 × 时间统计的是运动期间消耗的全部能量，包括同一时间里身体静息时本来会用掉的部分。本工具不会扣除静息的那部分来只显示运动额外增加的能量。',
    },
    {
      question: '为什么我的实际数字可能和结果不同？',
      answer:
        'Compendium 对每项被描述的运动只给出一个 MET 值，但实际消耗还取决于速度、坡度、技术、体能、年龄和性别。Compendium 网站报告说，标准 MET 值常常低估实测的能量消耗，所以请把结果当作估算。',
    },
    {
      question: '为什么只列出这些运动？',
      answer:
        '本页列出十六项常见运动，每项都取自 2024 Adult Compendium 的一行，并在结果中显示其编码。只有在表中能读到数值的运动才会列出。',
    },
  ],
};
