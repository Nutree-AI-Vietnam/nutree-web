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
  {
    slug: 'tra-sua-bot-gi',
    question: 'Ly trà sữa trân châu size L, bớt cái nào thì giảm được nhiều calo nhất?',
    answers: {
      nua_duong: 'Bớt nửa đường',
      tran_chau: 'Bỏ trân châu',
      size_m: 'Đổi sang size M',
    },
    verdict: 'Đổi sang size M',
    description: 'Đáp án câu đố trong email Nutree: ly trà sữa trân châu bớt gì thì giảm được nhiều calo nhất.',
    paragraphs: [
      'Từ ly 700 ml xuống ly 500 ml, bạn bớt được khoảng 130 kcal. Đường, sữa, trân châu mỗi thứ ít đi một chút, mà uống vẫn y vị cũ.',
      'Bớt nửa đường thì được khoảng 100 kcal. Bỏ trân châu cũng cỡ đó, tùy quán múc nhiều hay ít.',
      'Mấy số này là ước tính thôi, mỗi quán pha một kiểu.',
    ],
    tryThis: {
      title: 'Lần tới gọi trà sữa',
      body: 'Gọi size M, thích trân châu thì cứ giữ. Muốn nhẹ hơn nữa thì xin bớt đường.',
    },
    appNote: 'Không biết ly của mình chừng bao nhiêu thì chụp một tấm, Nutree tính giúp. Phần này nằm trong gói trả phí.',
    healthNote: 'Đang bị tiểu đường, mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước nha.',
    readMore: { href: '/blog/tra-sua-tran-chau-bao-nhieu-calo', label: 'Xem calo từng phần trong ly trà sữa' },
    defaultSource: 'email_edu_c6_sua',
  },
  {
    slug: 'toi-doi-an-hay-nhin',
    question: '10 giờ tối, bụng đói. Nên ăn một chút hay nhịn rồi đi ngủ?',
    answers: {
      an: 'Ăn một chút',
      nhin: 'Nhịn rồi ngủ',
    },
    verdict: 'Ăn một chút được, miễn là món nhỏ',
    description: 'Đáp án câu đố trong email Nutree: 10 giờ tối đói bụng thì ăn hay nhịn.',
    paragraphs: [
      'Một món nhỏ khoảng 150 kcal trước khi ngủ không thấy gây hại ở người khỏe mạnh. Mình lên cân khi cả ngày ăn dư, còn một hộp sữa chua lúc 10 giờ tối chưa đủ làm chuyện đó.',
      'Hết đói rồi thì cứ ngủ thôi. Còn nếu hay nằm lăn qua lăn lại rồi 11 giờ dậy nấu gói mì thì ăn một chút từ sớm vẫn nhẹ hơn.',
    ],
    tryThis: {
      title: 'Để sẵn một món trong tủ',
      body: 'Hộp sữa chua không đường, trứng luộc, trái ổi hoặc củ khoai nhỏ. Món nào cũng dưới 150 kcal.',
    },
    appNote: 'Muốn có sẵn thực đơn cả tuần theo món bạn thích thì Nutree xếp được. Phần này nằm trong gói trả phí.',
    healthNote: 'Đang bị tiểu đường, đau bao tử, mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước nha.',
    readMore: { href: '/blog/buoi-toi-doi-an-gi-khong-map', label: 'Xem đủ 8 món nhẹ cho buổi tối' },
    defaultSource: 'email_edu_c6_khuya',
  },
  {
    slug: 'bun-rieu-pho-bun-bo',
    question: 'Bún riêu, phở bò, bún bò Huế: tô nào ít calo nhất?',
    answers: {
      bun_rieu: 'Bún riêu',
      pho_bo: 'Phở bò',
      bun_bo: 'Bún bò Huế',
    },
    verdict: 'Phở bò ít nhất, bún riêu nhỉnh hơn một chút',
    description: 'Đáp án câu đố trong email Nutree: bún riêu, phở bò và bún bò Huế, tô nào ít calo nhất.',
    paragraphs: [
      'Nutree đếm từ các lần người dùng ghi món trong năm 2026: tô phở bò thường khoảng 450 kcal, bún riêu khoảng 490, bún bò Huế khoảng 540.',
      'Riêu cua với cà chua thì nhẹ thật. Phần nặng nằm ở bún, đậu hũ chiên, giò chả với mỡ gạch. Bún bò có thêm giò heo và lớp dầu đỏ trên mặt.',
      'Còn phở mà gọi thêm quẩy với nước béo thì cũng leo lên như thường.',
    ],
    tryThis: {
      title: 'Lần tới ăn ngoài',
      body: 'Thích tô nào cứ gọi tô đó, xin bớt bún một chút và ăn hết phần rau.',
    },
    appNote: 'Còn món khác thì sao? Chụp một tấm, Nutree tính giúp. Phần này nằm trong gói trả phí.',
    healthNote: 'Đang mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước nha.',
    readMore: { href: '/blog/mon-viet-duoc-log-nhieu-nhat', label: 'Xem calo của 30 món Việt được ghi nhiều nhất' },
    defaultSource: 'email_edu_c6_quan',
  },
  {
    slug: 'toi-nay-an-gi',
    question: 'Tối nay bạn ăn gì?',
    answers: {
      lau: 'Lẩu',
      nuong: 'Đồ nướng',
      pizza: 'Pizza',
      o_nha: 'Ở nhà',
    },
    verdict: 'Món nào cũng ổn, hơn nhau ở chỗ gọi gì trước',
    description: 'Mẹo gọi món cho tối đi chơi: lẩu, đồ nướng, pizza hoặc ăn ở nhà.',
    paragraphs: [
      'Lẩu: nhúng rau, nấm với thịt nạc trước. Mì để cuối, hai người chung một vắt là vừa.',
      'Đồ nướng: cả bàn gọi một phần ba chỉ thôi, còn lại gọi bò, gà hoặc tôm. Cuốn thật nhiều rau.',
      'Pizza: ăn hai miếng rồi nghỉ mười phút, còn đói thì lấy thêm. Gọi kèm một dĩa salad.',
      'Ở nhà: dọn phần của mình ra dĩa riêng rồi hãy ăn, đỡ gắp quá tay.',
    ],
    tryThis: {
      title: 'Còn nước uống',
      body: 'Chọn một ly mình thích nhất, mấy ly sau uống nước lọc.',
    },
    appNote: 'Muốn nhớ tối nay ăn gì thì chụp một tấm, Nutree ghi lại giúp. Phần này nằm trong gói trả phí.',
    healthNote: 'Đang mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước nha.',
    readMore: { href: '/blog/mon-viet-duoc-log-nhieu-nhat', label: 'Xem calo của 30 món Việt được ghi nhiều nhất' },
    defaultSource: 'email_edu_noel',
  },
  {
    slug: 'to-pho-bang-may-qua-trung',
    question: 'Một tô phở bò có lượng đạm bằng mấy quả trứng gà?',
    answers: {
      q2: '2 quả',
      q3: '3 quả',
      q4: '4 quả',
    },
    verdict: 'Hơn 4 quả',
    description: 'Đáp án câu đố trong email Nutree: một tô phở bò có lượng đạm bằng mấy quả trứng gà.',
    paragraphs: [
      'Một tô phở bò có chừng 28 đến 32 g đạm. Một quả trứng gà luộc có hơn 6 g. Vậy là hơn 4 quả.',
      'Phần lớn đạm đến từ thịt bò, còn bánh phở chủ yếu là tinh bột.',
      'Quán cho nhiều thịt hay ít thịt thì số này cũng đổi theo.',
    ],
    tryThis: {
      title: 'Lần tới đi ăn phở',
      body: 'Gọi phở tái, xin thêm chút thịt, ăn kèm rau với giá. Hôm nào bận thì 2 quả trứng luộc với ly sữa đậu nành cũng được khoảng 20 g đạm.',
    },
    appNote: 'Muốn biết bữa khác có bao nhiêu đạm thì chụp một tấm, Nutree tính giúp. Phần này nằm trong gói trả phí.',
    healthNote: 'Đang có bệnh thận, bệnh gan, tiểu đường, mang bầu, cho con bú hay đang điều trị bệnh thì hỏi bác sĩ trước khi ăn nhiều đạm nha.',
    readMore: { href: '/blog/mon-an-sang-giau-protein', label: 'Xem 10 món sáng nhiều đạm kiểu Việt' },
    defaultSource: 'email_edu_photrung',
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
