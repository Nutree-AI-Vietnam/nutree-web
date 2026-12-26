import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { buildMealPlan, MEAL_PLAN_PATH } from '@/lib/meal-plan';
import { MEAL_PLAN_COPY } from '@/lib/meal-plan-content';
import {
  MEAL_PLAN_PRESET_GUIDES,
  MEAL_PLAN_PRESETS,
  mealPlanPresetPath,
  mealPlanPresetSlug,
  parseMealPlanPresetSlug,
} from '@/lib/meal-plan-presets';
import { createPageMetadata } from '@/lib/seo';
import { ORGANIZATION_ID } from '@/lib/structured-data';
import { VN_CALORIE_TABLE_PATH } from '@/lib/vn-calorie-table';

export const dynamicParams = false;

export function generateStaticParams() {
  return MEAL_PLAN_PRESETS.map((kcal) => ({ kcal: mealPlanPresetSlug(kcal) }));
}

export async function generateMetadata({ params }: { params: Promise<{ kcal: string }> }): Promise<Metadata> {
  const { kcal: slug } = await params;
  const target = parseMealPlanPresetSlug(slug);
  if (!target) return {};
  const formatted = target.toLocaleString('vi-VN');
  return createPageMetadata({
    title: `Thực đơn giảm cân ${formatted} calo 1 ngày từ món Việt | Nutree`,
    description: `Gợi ý thực đơn 1 ngày khoảng ${formatted} kcal từ các món Việt quen thuộc (sáng, trưa, tối) kèm số calo có nguồn và link xem chi tiết từng món.`,
    path: mealPlanPresetPath(target),
  });
}

export default async function MealPlanPresetPage({ params }: { params: Promise<{ kcal: string }> }) {
  const { kcal: slug } = await params;
  const target = parseMealPlanPresetSlug(slug);
  if (!target) notFound();

  const plan = buildMealPlan(target);
  if (!plan) notFound();

  const formattedTarget = target.toLocaleString('vi-VN');
  const formattedTotal = plan.total.toLocaleString('vi-VN');
  const guide = MEAL_PLAN_PRESET_GUIDES[target];
  const url = `${SITE_CONFIG.url}${mealPlanPresetPath(target)}`;
  const faq = [
    {
      question: `Thực đơn ${formattedTarget} calo này gồm mấy bữa?`,
      answer: `Gợi ý 1 ngày gồm ${plan.meals.length} phần ăn (bữa sáng, bữa trưa, bữa tối${plan.meals.length > 3 ? ' và món thêm' : ''}) với tổng ước tính ${formattedTotal} kcal, lấy từ các bài calo đã dẫn nguồn trên Nutree.`,
    },
    {
      question: `Mức ${formattedTarget} kcal có phù hợp với tôi không?`,
      answer:
        'Nhu cầu năng lượng khác nhau theo tuổi, giới tính, chiều cao, cân nặng và mức vận động. Hãy ước tính bằng công cụ tính TDEE và tính thâm hụt calo trước khi chọn mức phù hợp.',
    },
    {
      question: 'Có thể thay đổi món ăn trong thực đơn không?',
      answer:
        'Có. Bạn có thể xem bảng tra cứu calo món Việt để đổi sang món khác có lượng calo tương đương, hoặc nhập mức calo bất kỳ tại công cụ xếp thực đơn 1 ngày của Nutree.',
    },
  ];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: `Thực đơn giảm cân ${formattedTarget} calo 1 ngày từ món Việt`,
        inLanguage: 'vi',
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Thực đơn giảm cân', item: `${SITE_CONFIG.url}${MEAL_PLAN_PATH}` },
          { '@type': 'ListItem', position: 3, name: `${formattedTarget} calo`, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        inLanguage: 'vi',
        mainEntity: faq.map((item) => ({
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
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <Link href="/" className="hover:text-primary-forest">
            Trang chủ
          </Link>{' '}
          /{' '}
          <Link href={MEAL_PLAN_PATH} className="hover:text-primary-forest">
            Thực đơn giảm cân
          </Link>{' '}
          / <span className="font-medium text-foreground">{formattedTarget} calo</span>
        </nav>

        <header className="max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            Thực đơn giảm cân {formattedTarget} calo từ món Việt
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Gợi ý 1 ngày ăn với tổng khoảng <strong className="text-foreground">{formattedTotal} kcal</strong> (
            {plan.gap === 0
              ? 'đúng mức mục tiêu'
              : plan.gap > 0
                ? `cao hơn mục tiêu ${plan.gap} kcal`
                : `thấp hơn mục tiêu ${Math.abs(plan.gap)} kcal`}
            ), ghép từ các suất ăn Việt Nam đã có nguồn số liệu trên Nutree.
          </p>
        </header>

        <div className="mt-10 max-w-3xl rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-primary-forest/10 pb-4">
            <h2 className="font-display text-xl font-bold text-foreground">Chi tiết bữa ăn trong ngày</h2>
            <p className="text-lg font-extrabold tabular-nums text-primary-forest">{formattedTotal} kcal / ngày</p>
          </div>

          <ul className="mt-5 divide-y divide-primary-forest/10">
            {plan.meals.map((meal) => (
              <li key={`${meal.slot}-${meal.id}`} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-primary-emerald">
                    {MEAL_PLAN_COPY.result.slots[meal.slot]}
                  </span>
                  <div className="mt-0.5 text-base font-bold text-foreground">
                    <Link href={meal.post} className="underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-forest">
                      {meal.name}
                    </Link>
                  </div>
                  <p className="text-sm text-muted">{meal.serving}</p>
                </div>
                <div className="text-base font-bold tabular-nums text-primary-forest sm:text-right">
                  {meal.kcal} kcal
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-primary-forest/10 pt-5 text-sm">
            <Link
              href={`${MEAL_PLAN_PATH}?kcal=${target}`}
              className="rounded-xl bg-primary-forest px-4 py-2.5 font-semibold text-white transition hover:bg-primary-emerald"
            >
              Tùy chỉnh mức calo khác
            </Link>
            <Link
              href={VN_CALORIE_TABLE_PATH}
              className="rounded-xl border border-primary-forest/15 px-4 py-2.5 font-semibold text-primary-forest transition hover:bg-[#FAFCFB]"
            >
              Tra cứu bảng calo món Việt
            </Link>
            <Link
              href="/tinh-tdee"
              className="rounded-xl border border-primary-forest/15 px-4 py-2.5 font-semibold text-primary-forest transition hover:bg-[#FAFCFB]"
            >
              Tính TDEE của bạn
            </Link>
          </div>
        </div>

        {target === 1500 ? (
          <figure className="mt-10 max-w-3xl overflow-hidden rounded-3xl border border-primary-forest/10 bg-white p-3 shadow-sm">
            <Image
              src="/images/infographics/thuc-don-giam-can-1500-calo-mon-viet.jpg"
              alt="Infographic gợi ý thực đơn giảm cân 1.500 calo 1 ngày từ món Việt gồm bánh bao, cơm tấm và bún thịt nướng"
              width={1600}
              height={1067}
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-muted">
              <span>Infographic thực đơn mẫu 1.500 calo 1 ngày từ món Việt (tổng ước tính 1.495 kcal).</span>
              <a
                href="/images/infographics/thuc-don-giam-can-1500-calo-mon-viet.jpg"
                download="thuc-don-giam-can-1500-calo-nutree.jpg"
                className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-emerald"
              >
                Tải ảnh về máy ↓
              </a>
            </figcaption>
          </figure>
        ) : null}

        <section className="mt-12 max-w-3xl rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Ai phù hợp với mức {formattedTarget} calo và lưu ý khi áp dụng
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="text-foreground">Đối tượng thường phù hợp:</strong> {guide.whoFits}
            </p>
            <p>
              <strong className="text-foreground">Trọng tâm dinh dưỡng ở mốc {formattedTarget} kcal:</strong>{' '}
              {guide.focusTip}
            </p>
            <p>
              <strong className="text-foreground">Cách điều chỉnh linh hoạt:</strong> {guide.swapTip}
            </p>
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">Xem các mức calo phổ biến khác</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {MEAL_PLAN_PRESETS.map((kcal) => (
              <Link
                key={kcal}
                href={mealPlanPresetPath(kcal)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  kcal === target
                    ? 'bg-primary-forest text-white'
                    : 'border border-primary-forest/15 bg-white text-primary-forest hover:border-primary-teal'
                }`}
              >
                {kcal.toLocaleString('vi-VN')} calo
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">Câu hỏi thường gặp</h2>
          <div className="mt-5 space-y-4">
            {faq.map((item) => (
              <div key={item.question} className="rounded-2xl border border-primary-forest/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-foreground">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">
          Lưu ý: Thực đơn là ví dụ ước tính tổng calo trong ngày từ các bài viết đã dẫn nguồn trên Nutree, không phải lời khuyên y tế hay chế độ ăn điều trị. Nếu bạn đang mang thai, dưới 18 tuổi, có bệnh lý nền hoặc từng có rối loạn ăn uống, hãy tham khảo ý kiến bác sĩ hoặc chuyên gia dinh dưỡng.
        </p>
      </div>
    </div>
  );
}
