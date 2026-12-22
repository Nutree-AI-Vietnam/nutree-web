import { StoreBadges } from '@/components/ui/StoreBadges';
import type { BlogLocale } from '@/lib/blog-locales';

const DOWNLOAD_COPY: Record<BlogLocale, { title: string; text: string; button: string }> = {
  vi: {
    title: 'Tải ứng dụng Nutree để theo dõi bữa ăn',
    text: 'Nutree ước tính calo và macro từ ảnh, mã vạch hoặc tên món, rồi điều chỉnh mục tiêu theo tiến độ của bạn.',
    button: 'Tải ứng dụng Nutree',
  },
  en: {
    title: 'Download the Nutree app to track your meals',
    text: 'Nutree estimates calories and macros from a photo, barcode or dish name, then adjusts your targets as you progress.',
    button: 'Download the Nutree app',
  },
  es: {
    title: 'Descarga la app Nutree para registrar tus comidas',
    text: 'Nutree estima calorías y macros a partir de una foto, un código de barras o el nombre del plato, y ajusta tus objetivos según tu progreso.',
    button: 'Descarga la app Nutree',
  },
  fr: {
    title: 'Téléchargez l’app Nutree pour suivre vos repas',
    text: 'Nutree estime les calories et les macros à partir d’une photo, d’un code-barres ou du nom du plat, puis ajuste vos objectifs selon vos progrès.',
    button: 'Télécharger l’app Nutree',
  },
  de: {
    title: 'Lade die Nutree-App herunter, um deine Mahlzeiten zu tracken',
    text: 'Nutree schätzt Kalorien und Makros aus einem Foto, Barcode oder Gerichtnamen und passt deine Ziele an deinen Fortschritt an.',
    button: 'Nutree-App herunterladen',
  },
  ja: {
    title: '食事の記録はNutreeアプリで',
    text: '写真、バーコード、料理名からカロリーと栄養素を推定し、進み具合に合わせて目標を調整します。',
    button: 'Nutreeアプリをダウンロード',
  },
  zh: {
    title: '下载 Nutree 应用，记录你的每一餐',
    text: 'Nutree 可通过照片、条形码或菜名估算热量和宏量营养素，并随进度调整目标。',
    button: '下载 Nutree 应用',
  },
};

/** Store-download call to action at the end of blog listings and posts. */
export function BlogCta({
  locale = 'vi',
  placement = 'blog_end',
}: {
  locale?: BlogLocale;
  placement?: string;
}) {
  const copy = DOWNLOAD_COPY[locale];

  return (
    <section className="section-padding relative bg-[#FAF9F6]">
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="relative isolate overflow-hidden rounded-[32px] border border-[#29B6A1]/20 bg-[linear-gradient(135deg,#0F1F1A_0%,#1A4739_62%,#163B30_100%)] px-6 py-12 shadow-[0_32px_80px_-28px_rgba(15,31,26,0.55)] sm:p-10 md:p-14">
          <h2 className="mb-4 text-balance font-display text-3xl font-bold tracking-[-0.025em] text-white md:text-4xl">
            {copy.title}
          </h2>
          <p className="mb-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">{copy.text}</p>
          <p className="mb-3 text-sm font-medium text-white/90">{copy.button}</p>
          <StoreBadges size="sm" placement={placement} className="justify-start" />
        </div>
      </div>
    </section>
  );
}
