/**
 * Answer pages for the one-question quizzes in the "Nutree 1 phút" emails. An answer button in the
 * email opens `/do-vui/<slug>?answer=<key>`, and the page explains the answer straight away. The
 * pages are noindex and stay out of the sitemap: they repeat, in short form, what a blog post
 * already covers, so that post keeps its place in search.
 */
export interface EmailQuiz {
  slug: string;
  question: string;
  /** Answer key in the email link → how the page names that choice. */
  answers: Record<string, string>;
  /** The answer in one sentence; also the page's H1. */
  verdict: string;
  description: string;
  paragraphs: string[];
  tryThis: { title: string; body: string };
  appNote: string;
  healthNote: string;
  readMore: { href: string; label: string };
  /** App-link source used when the email link carries none. */
  defaultSource: string;
}

export const EMAIL_QUIZ_BASE_PATH = '/do-vui';
const APP_LINK = 'https://nutree-ai.firebaseapp.com/log';

export const EMAIL_QUIZZES: EmailQuiz[] = [
  {
    slug: 'mon-nao-lam-minh-len-can',
    question: 'Món nào làm mình lên cân?',
    answers: {
      com_toi: 'Cơm trắng buổi tối',
      tra_sua: 'Ly trà sữa',
      mi_khuya: 'Gói mì lúc khuya',
      ca_ba: 'Cả ba luôn',
    },
    verdict: 'Không món nào hết, nếu chỉ tính riêng một mình nó',
    description: 'Đáp án câu đố trong email Nutree 1 phút: vì sao không có món nào tự nó làm bạn lên cân.',
    paragraphs: [
      'Cơ thể bạn xài năng lượng cả ngày, kể cả lúc ngồi làm hay lúc ngủ. Ngày nào cũng ăn nhiều hơn chỗ đó thì từ từ lên cân, dù ăn món gì.',
      'Còn ăn ít hơn chỗ đó một chút thì cơ thể lấy phần dự trữ ra xài, trong đó có mỡ. Khoảng hụt đó người ta gọi là calorie deficit. Nghe tiếng Anh thì ghê vậy thôi.',
    ],
    tryThis: {
      title: 'Mai bạn thử một cái nhỏ nha',
      body: 'Ăn đủ bữa như thường, chỉ đổi ly trà sữa sang size nhỏ, hoặc bớt vài muỗng cơm. Đừng nhịn bữa nào, nhịn xong tối đói quá lại ăn bù.',
    },
    appNote: 'Muốn biết một ngày của mình xài chừng bao nhiêu thì Nutree tính giúp, phần này nằm trong gói trả phí.',
    healthNote: 'Đang mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước nha.',
    readMore: { href: '/blog/tham-hut-calo-la-gi', label: 'Đọc kỹ hơn về thâm hụt calo' },
    defaultSource: 'email_edu_4',
  },
];

export function emailQuizPath(slug: string): string {
  return `${EMAIL_QUIZ_BASE_PATH}/${slug}`;
}

export function getEmailQuiz(slug: string): EmailQuiz | undefined {
  return EMAIL_QUIZZES.find((quiz) => quiz.slug === slug);
}

/** How the page names the reader's choice; undefined for a missing or unknown key. */
export function chosenAnswer(quiz: EmailQuiz, key: string | null): string | undefined {
  return key !== null && Object.hasOwn(quiz.answers, key) ? quiz.answers[key] : undefined;
}

/** Only newsletter sources pass through, so a hand-edited link cannot pollute the app's reports. */
export function emailQuizAppLink(quiz: EmailQuiz, source: string | null): string {
  const safeSource = source !== null && /^email_edu_[a-z0-9_]{1,40}$/.test(source) ? source : quiz.defaultSource;
  return `${APP_LINK}?source=${safeSource}`;
}
