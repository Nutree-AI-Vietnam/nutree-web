import type { BmrCopy } from './types';

export const BMR_ZH_TW: BmrCopy = {
  metaTitle: '基础代谢率计算器：三种公式并排对比 | Nutree',
  metaDescription:
    '用 Mifflin-St Jeor、修订版 Harris-Benedict 估算基础代谢率，填入体脂率还可用 Katch-McArdle，并排显示，附来源。',
  h1: '基础代谢率（BMR）计算器',
  intro:
    '输入你的信息，即可用三种已发表的公式并排查看基础代谢率（BMR），也就是身体静息时消耗的能量。',
  form: {
    legend: '你的信息',
    bodyFat: '体脂率（选填）',
    bodyFatHint: '只有 Katch-McArdle 公式会用到。留空则只显示另外两种。',
    bodyFatInvalid: '体脂率应在 3% 到 60% 之间。不显示 Katch-McArdle 的结果。',
    outOfRange: '本工具面向 18 至 80 岁、身高 130–220 cm、体重 35–250 kg 的成年人。',
  },
  result: {
    title: '你的结果',
    perDay: 'kcal/天',
    mifflin: 'Mifflin-St Jeor',
    mifflinNote: 'TDEE 计算器使用的公式。',
    harris: '修订版 Harris-Benedict',
    harrisNote: 'Roza 和 Shizgal，1984 年。',
    katch: 'Katch-McArdle',
    katchNote: '使用你的瘦体重：体重减去体脂。',
    katchMissing: '填入体脂率后显示。',
    why: '各公式结果不同，是因为每个公式都是针对不同人群拟合的，所用输入也不同：其中两种用性别、年龄、身高和体重，Katch-McArdle 只用瘦体重。Mifflin 等人（1990 年）还发现，1919 年的原版 Harris-Benedict 公式在他们的样本中把测得的静息能量高估了 5%。',
    next: { before: '想了解全天的总能量需求，请使用', after: '。' },
  },
  how: {
    title: '计算方法',
    paragraphs: [
      'BMR 是身体完全静息时消耗的能量。本页列出三种已发表的公式，让你看到它们相差多少。',
      'Mifflin-St Jeor（Mifflin 等，1990 年）来自 498 名 19–78 岁的健康成年人，他们的静息能量用间接测热法测得：10 × 体重（kg）+ 6.25 × 身高（cm）− 5 × 年龄（岁），男性再加 5，女性再减 161。TDEE 计算器用的就是这个公式，所以两个页面显示同一个数字。',
      '修订版 Harris-Benedict 公式（Roza 和 Shizgal，1984 年）用 337 人的数据重新拟合了 1919 年的原始公式。男性为 88.362 + 13.397 × 体重 + 4.799 × 身高 − 5.677 × 年龄；女性为 447.593 + 9.247 × 体重 + 3.098 × 身高 − 4.330 × 年龄，体重单位为 kg，身高单位为 cm。作者报告，它估算正常人静息能量消耗的精度为 14%。',
      'Katch-McArdle 为 370 + 21.6 × 瘦体重（kg）。瘦体重是体重减去你输入的体脂比例。公式里没有性别或年龄项，所以结果的可靠程度取决于你的体脂数字：估计有偏差，会直接带入结果。',
      '如何阅读结果：三个数字估算的是同一个量，单位是 kcal/天，四舍五入到 10，彼此不会完全一致。BMR 不是你一天吃的量；全天总能量还包括活动，TDEE 计算器会把这部分加上。',
    ],
  },
  limits: {
    title: '本工具的局限',
    text: '所有数字都是估算。这些公式是针对成年人群体拟合的，所以个人的实际静息能量可能不同；Roza 和 Shizgal 报告其公式的精度为 14%。Katch-McArdle 取决于你的体脂数字，而体脂本身也是估计值。本工具面向成年人，不适合儿童和青少年、孕妇或哺乳期女性，以及有疾病的人。结果是一般性信息，不是医疗建议或诊断。改变饮食前，请咨询医生或注册营养师，尤其是孕妇、未满 18 岁、患有疾病或曾有进食障碍的人。',
  },
  faqTitle: '常见问题',
  faq: [
    {
      question: '什么是基础代谢率？',
      answer:
        '基础代谢率是身体静息时消耗的能量。本页的公式根据性别、年龄、身高和体重，或根据瘦体重，以 kcal/天估算它。',
    },
    {
      question: 'TDEE 计算器使用哪个公式？',
      answer:
        'Mifflin-St Jeor。这里为该公式显示的 BMR，就是 TDEE 计算器在乘以活动水平之前的起点数字。',
    },
    {
      question: '为什么三个结果不一样？',
      answer:
        '每个公式针对不同的人群拟合，所用输入也不同。Mifflin-St Jeor（498 名成年人，1990 年）和修订版 Harris-Benedict（337 人，1984 年）用性别、年龄、身高和体重；Katch-McArdle 只用瘦体重。三个数字很少完全一致，也没有一个是对你本人身体的实测。',
    },
    {
      question: '我需要填体脂率吗？',
      answer:
        '不需要。不填则显示前两种公式。填写后，本页会加上使用瘦体重的 Katch-McArdle，其结果的可靠程度取决于你对体脂的估计。',
    },
    {
      question: 'BMR 就是我应该吃的热量吗？',
      answer:
        '不是。BMR 是静息时的能量。全天总能量还包括活动，而吃多少取决于你自己的情况；TDEE 计算器会在 Mifflin-St Jeor 的数字上加上活动水平。本页提供信息，而不是方案。',
    },
  ],
};
