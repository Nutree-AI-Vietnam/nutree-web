import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { WeeklyBudgetSimulator } from '@/components/tools/WeeklyBudgetSimulator';
import { SITE_CONFIG } from '@/lib/constants';
import { createPageMetadata } from '@/lib/seo';
import { ORGANIZATION_ID } from '@/lib/structured-data';

const WEEKLY_BUDGET_TOOL_PATH = '/ngan-sach-calo-tuan';

const TITLE = 'Mô phỏng ngân sách calo tuần: ăn tiệc cuối tuần không vỡ kế hoạch | Nutree';
const DESCRIPTION =
  'Trải nghiệm cách phân bổ ngân sách calo theo 7 ngày: chọn ngày đi tiệc, hệ thống tự tính mức điều chỉnh nhẹ cho 6 ngày còn lại để tổng tuần vẫn đạt mục tiêu.';

const FAQ = [
  {
    question: 'Ngân sách calo tuần có thật sự hiệu quả như ăn đều từng ngày không?',
    answer:
      'Theo nghiên cứu của Hall và cộng sự (2011) trên The Lancet, cân nặng thay đổi dựa trên sự chênh lệch năng lượng tích lũy theo tuần và tháng chứ không do một bữa ăn đơn lẻ. Miễn tổng 7 ngày giữ đúng mục tiêu, kết quả dài hạn là tương đương.',
  },
  {
    question: 'Nên dịch chuyển tối đa bao nhiêu calo cho ngày có tiệc?',
    answer:
      'Mức dễ duy trì thường là cộng thêm khoảng 400–800 kcal cho 1 ngày cuối tuần (tức chỉ giảm nhẹ 70–140 kcal mỗi ngày thường), đồng thời tránh để ngày thường tụt xuống dưới 1.200 kcal.',
  },
  {
    question: 'Ứng dụng Nutree tự tính ngân sách calo tuần như thế nào?',
    answer:
      'Trên app Nutree (iOS & Android), mỗi khi một ngày bạn ăn nhiều hơn hoặc ít hơn kế hoạch, ngân sách của các ngày còn lại trong tuần sẽ tự động cân bằng lại để bạn không bị áp lực phải ăn hoàn hảo từng ngày.',
  },
];

export const metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: WEEKLY_BUDGET_TOOL_PATH,
});

export default function WeeklyBudgetSimulatorPage() {
  const url = `${SITE_CONFIG.url}${WEEKLY_BUDGET_TOOL_PATH}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${url}#simulator`,
        name: 'Mô phỏng ngân sách calo tuần Nutree',
        url,
        description: DESCRIPTION,
        inLanguage: 'vi',
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Mô phỏng ngân sách calo tuần', item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: 'vi',
        mainEntity: FAQ.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={structuredData} />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-3xl">
          <span className="inline-block rounded-full bg-primary-teal/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-primary-forest">
            Đặc trưng của Nutree · Eat With Science
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            Mô phỏng ngân sách calo tuần
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Bạn không cần bỏ lỡ bữa lẩu hay buổi tiệc cuối tuần để giảm mỡ. Thử kéo thanh trượt bên dưới để xem cách Nutree chia lại năng lượng 7 ngày sao cho vẫn giữ đúng mục tiêu.
          </p>
        </header>

        <div className="mt-10">
          <WeeklyBudgetSimulator />
        </div>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">Đọc thêm và công cụ liên quan</h2>
          <div className="mt-4 flex flex-wrap gap-2.5 text-sm">
            <Link
              href="/tinh-tdee"
              className="rounded-xl border border-primary-forest/15 bg-white px-4 py-2 font-semibold text-primary-forest hover:border-primary-teal"
            >
              Tính TDEE của bạn →
            </Link>
            <Link
              href="/bang-calo-mon-viet"
              className="rounded-xl border border-primary-forest/15 bg-white px-4 py-2 font-semibold text-primary-forest hover:border-primary-teal"
            >
              Bảng calo món ăn Việt Nam →
            </Link>
            <Link
              href="/blog/ngan-sach-calo-tuan-la-gi"
              className="rounded-xl border border-primary-forest/15 bg-white px-4 py-2 font-semibold text-primary-forest hover:border-primary-teal"
            >
              Giải thích khoa học về ngân sách calo tuần →
            </Link>
            <Link
              href="/bao-cao-an-uong-2026"
              className="rounded-xl border border-primary-forest/15 bg-white px-4 py-2 font-semibold text-primary-forest hover:border-primary-teal"
            >
              Báo cáo thói quen ăn uống 2026 →
            </Link>
          </div>
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">Câu hỏi thường gặp</h2>
          <div className="mt-5 space-y-4">
            {FAQ.map((item) => (
              <div key={item.question} className="rounded-2xl border border-primary-forest/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-foreground">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">
          Nguồn cơ sở: Hall KD et al. (2011),{' '}
          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3880593/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Quantification of the effect of energy imbalance on bodyweight (The Lancet)
          </a>
          . Công cụ chỉ mang tính minh họa ước tính, không thay thế tư vấn y tế.
        </p>
      </div>
    </div>
  );
}
