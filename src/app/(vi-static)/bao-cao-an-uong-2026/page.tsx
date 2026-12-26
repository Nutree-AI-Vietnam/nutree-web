import Image from 'next/image';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_CONFIG } from '@/lib/constants';
import { createPageMetadata } from '@/lib/seo';
import { ORGANIZATION_ID } from '@/lib/structured-data';

const REPORT_2026_PATH = '/bao-cao-an-uong-2026';

const TITLE = 'Báo cáo Thói quen Ăn uống trên Nutree 2026 (340.000+ lượt log)';
const DESCRIPTION =
  'Số liệu tổng hợp ẩn danh từ hơn 340.000 lượt log bữa ăn trên Nutree (19/02–14/12/2026): Top 10 món Việt được ăn nhiều nhất, kcal trung vị, đồ uống và khung giờ ăn.';

/** Verified anonymized Nutree aggregate data (19/02–14/12/2026; >=50 logs & >=20 users per bucket). */
const TOP_DISHES = [
  { rank: 1, name: 'Phở bò', kcal: 450, iqr: '404–513', protein: '31,7 g', note: '39,6% vào bữa sáng', href: '/blog/pho-bo-bao-nhieu-calo' },
  { rank: 2, name: 'Bún bò Huế', kcal: 542, iqr: '465–632', protein: '33,5 g', note: '34,1% vào bữa sáng', href: '/blog/bun-bo-hue-bao-nhieu-calo' },
  { rank: 3, name: 'Cơm tấm / cơm sườn', kcal: 701, iqr: '563–836', protein: '37,4 g', note: 'Cao nhất Top 10', href: '/blog/com-tam-bao-nhieu-calo' },
  { rank: 4, name: 'Bánh mì (không rõ nhân)', kcal: 298, iqr: '222–460', protein: '9,5 g', note: '43,3% vào bữa sáng', href: '/blog/banh-mi-thit-bao-nhieu-calo' },
  { rank: 5, name: 'Bún chả', kcal: 593, iqr: '535–682', protein: '28,0 g', note: '32,6% trưa & sáng', href: '/blog/bun-cha-bao-nhieu-calo' },
  { rank: 6, name: 'Bún thịt nướng', kcal: 573, iqr: '525–696', protein: '31,1 g', note: '36,8% vào bữa trưa', href: '/blog/bun-thit-nuong-bao-nhieu-calo' },
  { rank: 7, name: 'Bánh mì thịt', kcal: 436, iqr: '363–476', protein: '21,0 g', note: '47,7% vào bữa sáng', href: '/blog/banh-mi-thit-bao-nhieu-calo' },
  { rank: 8, name: 'Bún riêu', kcal: 490, iqr: '427–565', protein: '26,1 g', note: '35,7% vào bữa sáng', href: '/blog/bun-rieu-bao-nhieu-calo' },
  { rank: 9, name: 'Phở gà', kcal: 425, iqr: '371–480', protein: '32,5 g', note: '48,7% vào bữa sáng', href: '/blog/mon-viet-duoc-log-nhieu-nhat' },
  { rank: 10, name: 'Bánh bao', kcal: 266, iqr: '237–367', protein: '11,4 g', note: '45,6% vào bữa sáng', href: '/blog/banh-bao-bao-nhieu-calo' },
] as const;

const TOP_DRINKS = [
  { name: 'Cà phê sữa (đá)', kcal: 132, iqr: '99–182' },
  { name: 'Cà phê đen (đá)', kcal: 2, iqr: '1–72' },
  { name: 'Trà sữa', kcal: 252, iqr: '195–294' },
  { name: 'Nước dừa', kcal: 53, iqr: '47–70' },
  { name: 'Nước cam', kcal: 117, iqr: '112–176' },
  { name: 'Sữa đậu nành', kcal: 107, iqr: '84–135' },
  { name: 'Sinh tố bơ', kcal: 319, iqr: '237–394' },
] as const;

const TIME_SLOTS = [
  { label: '05:00 – 09:59 (Sáng sớm)', pct: 15.4 },
  { label: '10:00 – 13:59 (Bữa trưa — đỉnh 12:00–12:59: 15,8%)', pct: 35.5 },
  { label: '14:00 – 16:59 (Chiều)', pct: 11.6 },
  { label: '17:00 – 21:59 (Bữa tối)', pct: 32.2 },
  { label: '22:00 – 04:59 (Khuya)', pct: 5.4 },
] as const;

export const metadata = createPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: REPORT_2026_PATH,
  image: {
    url: '/images/infographics/bao-cao-an-uong-nguoi-viet-2026-nutree.jpg',
    alt: 'Báo cáo thói quen ăn uống trên Nutree 2026 từ hơn 340.000 lượt log ẩn danh',
    width: 1600,
    height: 1067,
  },
});

export default function BaoCaoAnUong2026Page() {
  const url = `${SITE_CONFIG.url}${REPORT_2026_PATH}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Dataset',
        '@id': `${url}#dataset`,
        name: TITLE,
        description: DESCRIPTION,
        url,
        inLanguage: 'vi',
        temporalCoverage: '2026-02-19/2026-12-14',
        license: 'https://creativecommons.org/licenses/by/4.0/',
        creator: {
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        publisher: {
          '@type': 'Organization',
          '@id': ORGANIZATION_ID,
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
        isAccessibleForFree: true,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Nutree', item: `${SITE_CONFIG.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Báo cáo ăn uống 2026', item: url },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#EEF4F0]">
      <JsonLd data={structuredData} />
      <div className="container mx-auto px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-10 xl:px-16">
        <header className="max-w-3xl">
          <span className="inline-block rounded-full bg-primary-forest px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
            Nutree Data Report · 2026
          </span>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[-0.03em] text-primary-forest md:text-5xl">
            Báo cáo Thói quen Ăn uống trên Nutree 2026
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Phân tích tổng hợp, ẩn danh từ hơn <strong className="text-foreground">340.000 lượt log bữa ăn và đồ uống</strong> của người dùng ứng dụng Nutree (19/02–14/12/2026). Không dữ liệu cá nhân, chỉ công bố nhóm có ít nhất 50 lượt log và 20 người dùng khác nhau.
          </p>
        </header>

        <section className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: '340.000+', label: 'Lượt log bữa ăn hoàn tất' },
            { value: '#1 Phở bò', label: 'Món Việt top đầu (450 kcal)' },
            { value: '37,7%', label: 'Lượt log tạo bằng quét ảnh AI' },
            { value: '12:00–12:59', label: 'Khung giờ log cao nhất (15,8%)' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-primary-forest/10 bg-white p-5 shadow-sm">
              <p className="font-display text-3xl font-extrabold text-primary-forest">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </section>

        <figure className="mt-10 max-w-4xl overflow-hidden rounded-3xl border border-primary-forest/10 bg-white p-3 shadow-sm">
          <Image
            src="/images/infographics/bao-cao-an-uong-nguoi-viet-2026-nutree.jpg"
            alt="Biểu đồ tổng hợp Báo cáo Thói quen Ăn uống trên Nutree 2026 gồm Top 10 món Việt và kcal trung vị"
            width={1600}
            height={1067}
            priority
            className="h-auto w-full rounded-2xl"
          />
          <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-muted">
            <span>Biểu đồ tóm tắt Top 10 món Việt trên Nutree 2026 (cho phép trích dẫn kèm nguồn nutreeai.com).</span>
            <a
              href="/images/infographics/bao-cao-an-uong-nguoi-viet-2026-nutree.jpg"
              download="bao-cao-an-uong-nguoi-viet-2026-nutree.jpg"
              className="font-semibold text-primary-forest underline decoration-primary-teal/60 underline-offset-2 hover:text-primary-emerald"
            >
              Tải biểu đồ báo cáo ↓
            </a>
          </figcaption>
        </figure>

        <section className="mt-12 max-w-4xl rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-bold text-foreground">Top 10 món Việt được log nhiều nhất</h2>
          <p className="mt-2 text-sm text-muted">
            Sắp xếp theo số lượt log thực tế. Cột calo là <strong>kcal trung vị</strong> mỗi lượt log kèm khoảng tứ phân vị (IQR).
          </p>
          <div className="mt-6 space-y-4">
            {TOP_DISHES.map((dish) => (
              <div key={dish.name} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <div className="font-bold text-foreground">
                    <span className="mr-2 text-primary-emerald">#{dish.rank}</span>
                    <Link href={dish.href} className="underline decoration-primary-teal/50 underline-offset-2 hover:text-primary-forest">
                      {dish.name}
                    </Link>
                    <span className="ml-2 text-xs font-normal text-muted">({dish.note} · Đạm {dish.protein})</span>
                  </div>
                  <span className="font-extrabold tabular-nums text-primary-forest">
                    {dish.kcal} kcal <span className="text-xs font-normal text-muted">(IQR {dish.iqr})</span>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EEF4F0]">
                  <div
                    className={`h-full rounded-full ${dish.kcal >= 590 ? 'bg-amber-500' : 'bg-primary-teal'}`}
                    style={{ width: `${Math.round((dish.kcal / 750) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Xem đủ bảng 30 món Việt, 12 thực phẩm cơ bản và phương pháp chi tiết tại{' '}
            <Link href="/blog/mon-viet-duoc-log-nhieu-nhat" className="font-semibold text-primary-forest underline underline-offset-2">
              bài phân tích đầy đủ 30 món →
            </Link>
          </p>
        </section>

        <div className="mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-foreground">Top 7 đồ uống phổ biến</h2>
            <ul className="mt-4 divide-y divide-primary-forest/10 text-sm">
              {TOP_DRINKS.map((drink, i) => (
                <li key={drink.name} className="flex items-center justify-between py-2.5">
                  <span className="font-medium text-foreground">
                    {i + 1}. {drink.name}
                  </span>
                  <span className="font-bold tabular-nums text-primary-forest">
                    {drink.kcal} kcal <span className="text-xs font-normal text-muted">({drink.iqr})</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-bold text-foreground">Khung giờ ăn &amp; log trong ngày</h2>
            <p className="mt-1 text-xs text-muted">Tính theo giờ địa phương của người dùng (32,1% Sáng · 28,7% Trưa · 29,7% Tối · 9,5% Ăn vặt).</p>
            <div className="mt-4 space-y-3.5">
              {TIME_SLOTS.map((slot) => (
                <div key={slot.label} className="space-y-1">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-foreground">{slot.label}</span>
                    <span className="font-bold tabular-nums text-primary-forest">{slot.pct.toString().replace('.', ',')}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEF4F0]">
                    <div className="h-full rounded-full bg-primary-forest" style={{ width: `${Math.round(slot.pct * 2.5)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-10 max-w-4xl rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm">
          <h2 className="font-display text-xl font-bold text-foreground">Cách trích dẫn báo cáo này</h2>
          <p className="mt-2 rounded-xl bg-[#FAFCFB] p-4 font-mono text-xs leading-relaxed text-foreground">
            Nutree (2026). Báo cáo Thói quen Ăn uống trên Nutree 2026 (tổng hợp ẩn danh từ hơn 340.000 lượt log, 19/02–14/12/2026). Truy cập tại: https://nutreeai.com/bao-cao-an-uong-2026
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold">
            <Link href="/ngan-sach-calo-tuan" className="rounded-xl bg-primary-forest px-4 py-2.5 text-white hover:bg-primary-emerald">
              Thử Mô phỏng Ngân sách Calo Tuần →
            </Link>
            <Link href="/bang-calo-mon-viet" className="rounded-xl border border-primary-forest/20 px-4 py-2.5 text-primary-forest hover:bg-[#EEF4F0]">
              Mở Bảng Tra Cứu Calo Món Việt →
            </Link>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Lưu ý phương pháp: Dữ liệu chỉ phản ánh thói quen log của người dùng ứng dụng Nutree, không đại diện cho toàn bộ dân số Việt Nam. Khẩu phần do người dùng tự ghi và chỉ mang tính tham khảo dinh dưỡng, không thay thế tư vấn y tế.
          </p>
        </section>
      </div>
    </div>
  );
}
