import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { VietnameseCalorieTable } from '@/components/tools/VietnameseCalorieTable';
import { MEAL_PLAN_PRESETS, mealPlanPresetPath } from '@/lib/meal-plan-presets';
import { createPageMetadata } from '@/lib/seo';
import {
  VN_CALORIE_TABLE_COPY,
  VN_CALORIE_TABLE_PATH,
  vnCalorieTableStructuredData,
} from '@/lib/vn-calorie-table';

export const metadata = createPageMetadata({
  title: VN_CALORIE_TABLE_COPY.metaTitle,
  description: VN_CALORIE_TABLE_COPY.metaDescription,
  path: VN_CALORIE_TABLE_PATH,
});

export default function BangCaloMonVietPage() {
  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={vnCalorieTableStructuredData()} />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            {VN_CALORIE_TABLE_COPY.h1}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{VN_CALORIE_TABLE_COPY.intro}</p>
        </header>

        <div className="mt-10">
          <VietnameseCalorieTable />
        </div>

        <figure className="mt-12 max-w-3xl overflow-hidden rounded-3xl border border-primary-forest/10 bg-white p-3 shadow-sm">
          <Image
            src="/images/infographics/bang-calo-mon-an-viet-nam.jpg"
            alt="Bảng tổng hợp calo 12 món ăn Việt Nam phổ biến từ gỏi cuốn, phở bò, bún chả đến cơm tấm sườn trứng"
            width={1600}
            height={1067}
            className="h-auto w-full rounded-2xl"
          />
          <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-muted">
            <span>
              Infographic tổng hợp calo 12 món Việt phổ biến theo khẩu phần minh họa — lưu về máy để tra nhanh khi đi ăn ngoài.
            </span>
            <a
              href="/images/infographics/bang-calo-mon-an-viet-nam.jpg"
              download="bang-calo-mon-an-viet-nam-nutree.jpg"
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-emerald"
            >
              Tải ảnh về máy ↓
            </a>
          </figcaption>
        </figure>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Ghép món thành thực đơn theo mức calo mỗi ngày
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Nếu bạn đã biết mức năng lượng mục tiêu từ{' '}
            <Link href="/tinh-tdee" className="font-medium text-primary-emerald underline underline-offset-2">
              công cụ tính TDEE
            </Link>{' '}
            hoặc{' '}
            <Link href="/tinh-tham-hut-calo" className="font-medium text-primary-emerald underline underline-offset-2">
              tính thâm hụt calo
            </Link>
            , hãy xem nhanh các gợi ý thực đơn 1 ngày từ món Việt:
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {MEAL_PLAN_PRESETS.map((kcal) => (
              <Link
                key={kcal}
                href={mealPlanPresetPath(kcal)}
                className="rounded-xl border border-primary-forest/15 bg-white px-4 py-2 text-sm font-semibold text-primary-forest transition hover:border-primary-teal hover:bg-[#FAFCFB]"
              >
                Thực đơn {kcal.toLocaleString('vi-VN')} calo
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-foreground">Câu hỏi thường gặp</h2>
          <div className="mt-6 space-y-5">
            {VN_CALORIE_TABLE_COPY.faq.map((item) => (
              <div key={item.question} className="rounded-2xl border border-primary-forest/10 bg-white p-5">
                <h3 className="font-display text-lg font-bold text-foreground">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
