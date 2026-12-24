import { LiveLuckyWheel } from '@/components/lucky-wheel/LiveLuckyWheel';
import { LIVE_WHEEL, LUCKY_WHEEL_PATH } from '@/lib/lucky-wheel';
import { createPageMetadata } from '@/lib/seo';

/** For people who come from our videos, so it stays out of search. */
export const metadata = createPageMetadata({
  title: 'Vòng quay Nutree',
  description: LIVE_WHEEL.intro,
  path: LUCKY_WHEEL_PATH,
  noindex: true,
});

export default function LuckyWheelPage() {
  return <LiveLuckyWheel />;
}
