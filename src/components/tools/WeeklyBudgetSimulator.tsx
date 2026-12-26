'use client';

import { useMemo, useState } from 'react';
import { SITE_CONFIG } from '@/lib/constants';

const DAYS = [
  { key: 't2', label: 'T2' },
  { key: 't3', label: 'T3' },
  { key: 't4', label: 'T4' },
  { key: 't5', label: 'T5' },
  { key: 't6', label: 'T6' },
  { key: 't7', label: 'T7' },
  { key: 'cn', label: 'CN' },
] as const;

type DayKey = (typeof DAYS)[number]['key'];

const EVENT_PRESETS = [
  { label: 'Cà phê + bánh ngọt (+400 kcal)', extra: 400 },
  { label: 'Ăn lẩu / nướng (+600 kcal)', extra: 600 },
  { label: 'Tiệc sinh nhật / liên hoan (+800 kcal)', extra: 800 },
] as const;

const SAFETY_FLOOR_KCAL = 1200;

function foodSwapHint(trimPerDay: number): string {
  if (trimPerDay <= 0) return 'Giữ nguyên khẩu phần bình thường mỗi ngày.';
  if (trimPerDay <= 100) return 'Chỉ cần bớt 1 ly cà phê sữa đá hoặc 2/3 muỗng dầu ăn mỗi ngày.';
  if (trimPerDay <= 150) return 'Chỉ cần bớt khoảng nửa chén cơm trắng hoặc 1 muỗng canh dầu xào mỗi ngày.';
  if (trimPerDay <= 250) return 'Bớt khoảng 1 chén cơm vừa mỗi ngày hoặc đổi đồ uống ngọt sang trà không đường.';
  return 'Mức bù trừ khá sâu — nên chia thành 2 ngày nhẹ hơn hoặc giảm nhẹ phần dư buổi tiệc.';
}

export function WeeklyBudgetSimulator() {
  const [dailyTarget, setDailyTarget] = useState(1600);
  const [extraKcal, setExtraKcal] = useState(600);
  const [eventDay, setEventDay] = useState<DayKey>('t7');

  const model = useMemo(() => {
    const safeDaily = Math.max(1200, Math.min(3500, Math.round(dailyTarget)));
    const safeExtra = Math.max(0, Math.min(1200, Math.round(extraKcal)));
    const weeklyTotal = safeDaily * 7;
    const eventDayKcal = safeDaily + safeExtra;
    const trimPerOtherDay = Math.round(safeExtra / 6);
    const otherDayKcal = safeDaily - trimPerOtherDay;
    const belowFloor = otherDayKcal < SAFETY_FLOOR_KCAL;
    const maxBar = Math.max(eventDayKcal, safeDaily) * 1.08;

    return {
      safeDaily,
      safeExtra,
      weeklyTotal,
      eventDayKcal,
      trimPerOtherDay,
      otherDayKcal,
      belowFloor,
      maxBar,
    };
  }, [dailyTarget, extraKcal]);

  return (
    <div className="rounded-3xl border border-primary-forest/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="daily-target" className="text-sm font-bold text-foreground">
                Mục tiêu calo trung bình mỗi ngày
              </label>
              <span className="text-lg font-extrabold tabular-nums text-primary-forest">
                {model.safeDaily.toLocaleString('vi-VN')} kcal/ngày
              </span>
            </div>
            <input
              id="daily-target"
              type="range"
              min={1300}
              max={3000}
              step={50}
              value={dailyTarget}
              onChange={(e) => setDailyTarget(Number(e.target.value))}
              className="mt-2.5 w-full accent-primary-forest"
            />
            <p className="mt-1 text-xs text-muted">
              Tổng ngân sách cả tuần:{' '}
              <strong className="text-foreground">{model.weeklyTotal.toLocaleString('vi-VN')} kcal</strong>
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-foreground">Chọn ngày có tiệc / ăn ngoài</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {DAYS.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setEventDay(d.key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    eventDay === d.key
                      ? 'bg-primary-forest text-white'
                      : 'bg-[#EEF4F0] text-primary-forest hover:bg-primary-forest/10'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="extra-kcal" className="text-sm font-bold text-foreground">
                Mức ăn thêm cho ngày có tiệc
              </label>
              <span className="text-lg font-extrabold tabular-nums text-primary-emerald">
                +{model.safeExtra.toLocaleString('vi-VN')} kcal
              </span>
            </div>
            <input
              id="extra-kcal"
              type="range"
              min={0}
              max={1200}
              step={50}
              value={extraKcal}
              onChange={(e) => setExtraKcal(Number(e.target.value))}
              className="mt-2.5 w-full accent-primary-teal"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {EVENT_PRESETS.map((preset) => (
                <button
                  key={preset.extra}
                  type="button"
                  onClick={() => setExtraKcal(preset.extra)}
                  className="rounded-lg border border-primary-forest/15 bg-[#FAFCFB] px-3 py-1.5 text-xs font-medium text-primary-forest transition hover:border-primary-teal"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-[#FAFCFB] p-5 ring-1 ring-primary-forest/10">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-foreground">Ngân sách 7 ngày tự cân bằng</h2>
              <span className="rounded-full bg-primary-teal/15 px-3 py-1 text-xs font-bold text-primary-forest">
                Tổng tuần vẫn {model.weeklyTotal.toLocaleString('vi-VN')} kcal
              </span>
            </div>

            <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-3" style={{ height: 190 }}>
              {DAYS.map((d) => {
                const isEvent = d.key === eventDay;
                const kcal = isEvent ? model.eventDayKcal : model.otherDayKcal;
                const pct = Math.max(18, Math.round((kcal / model.maxBar) * 100));
                return (
                  <div key={d.key} className="flex h-full flex-col items-center justify-end gap-1.5">
                    <span className="text-[11px] font-bold tabular-nums text-foreground">
                      {kcal.toLocaleString('vi-VN')}
                    </span>
                    <div
                      className={`w-full rounded-t-xl transition-all duration-300 ${
                        isEvent ? 'bg-amber-500' : 'bg-primary-teal'
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                    <span className={`text-xs font-bold ${isEvent ? 'text-amber-700' : 'text-muted'}`}>{d.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-primary-forest/10 pt-4 text-sm">
            <p className="text-foreground">
              <strong>6 ngày còn lại:</strong> ăn khoảng{' '}
              <strong className="tabular-nums text-primary-forest">
                {model.otherDayKcal.toLocaleString('vi-VN')} kcal/ngày
              </strong>{' '}
              (giảm {model.trimPerOtherDay} kcal/ngày).
            </p>
            <p className="text-xs leading-relaxed text-muted">{foodSwapHint(model.trimPerOtherDay)}</p>
            {model.belowFloor && (
              <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                Lưu ý an toàn: mức ngày thường đang dưới 1.200 kcal. Hãy giảm phần cộng thêm buổi tiệc hoặc nâng mục tiêu cơ bản để tránh cắt calo quá sâu.
              </p>
            )}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={SITE_CONFIG.stores.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-primary-forest px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-emerald"
              >
                Tải Nutree trên App Store
              </a>
              <a
                href={SITE_CONFIG.stores.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-primary-forest/20 bg-white px-4 py-2 text-xs font-bold text-primary-forest transition hover:bg-[#EEF4F0]"
              >
                Tải trên Google Play
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
