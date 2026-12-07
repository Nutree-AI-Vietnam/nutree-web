'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CaretRight,
  ChartBar,
  Flame,
  SlidersHorizontal,
  Sparkle,
  Translate,
} from '@phosphor-icons/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/cn';
import { AnimationPauseToggle } from '@/components/ui/AnimationPauseToggle';
import { AdaptiveWeekDashboardStage } from '@/components/dart/AdaptiveWeekDashboardStage';
import { AiScannerStage } from '@/components/dart/AiScannerStage';
import { CoachNextMealCard } from '@/components/dart/CoachNextMealCard';
import { LanguageThemeStage } from '@/components/dart/LanguageThemeStage';
import { MealPortionEditorCard } from '@/components/dart/MealPortionEditorCard';
import { TdeeDisplayCard } from '@/components/dart/TdeeDisplayCard';
import { useLocale } from '@/lib/locale-context';
import { renderTitle } from '@/lib/render-title';
import type { HomeLanguage } from '@/lib/intl-languages';

interface FeatureMeta {
  icon: React.ReactNode;
  smallIcon: React.ReactNode;
  stageGlow: string;
}

const FEATURE_META: Record<string, FeatureMeta> = {
  tdee: {
    icon: <Flame size={21} weight="duotone" />,
    smallIcon: <Flame size={15} weight="duotone" />,
    stageGlow: 'rgba(107, 143, 119, 0.24)',
  },
  'ai-scanning': {
    icon: <Camera size={21} weight="duotone" />,
    smallIcon: <Camera size={15} weight="duotone" />,
    stageGlow: 'rgba(41, 182, 161, 0.24)',
  },
  'meal-suggestions': {
    icon: <Sparkle size={21} weight="duotone" />,
    smallIcon: <Sparkle size={15} weight="duotone" />,
    stageGlow: 'rgba(255, 107, 53, 0.16)',
  },
  dashboard: {
    icon: <ChartBar size={21} weight="duotone" />,
    smallIcon: <ChartBar size={15} weight="duotone" />,
    stageGlow: 'rgba(41, 182, 161, 0.22)',
  },
  edit: {
    icon: <SlidersHorizontal size={21} weight="duotone" />,
    smallIcon: <SlidersHorizontal size={15} weight="duotone" />,
    stageGlow: 'rgba(183, 110, 121, 0.18)',
  },
  languages: {
    icon: <Translate size={21} weight="duotone" />,
    smallIcon: <Translate size={15} weight="duotone" />,
    stageGlow: 'rgba(26, 71, 57, 0.2)',
  },
};

function renderDartStage(featureId: string, language: HomeLanguage): React.ReactNode {
  switch (featureId) {
    case 'tdee':
      return <TdeeDisplayCard language={language} />;
    case 'ai-scanning':
      return <AiScannerStage language={language} />;
    case 'meal-suggestions':
      return <CoachNextMealCard language={language} />;
    case 'dashboard':
      return <AdaptiveWeekDashboardStage language={language} />;
    case 'edit':
      return <MealPortionEditorCard language={language} />;
    case 'languages':
      return <LanguageThemeStage initialLanguage={language} />;
    default:
      return <TdeeDisplayCard language={language} />;
  }
}

const SWIPE_PX = 50;

/**
 * Interactive Feature Showcase powered by live React translations of Nutree's Dart/Flutter
 * components, rendered directly on a frameless Sakara canvas instead of static phone mockups.
 * Mobile uses horizontal quick-tabs directly above the canvas for instant feedback;
 * desktop uses a 2-column sticky studio with the full editorial rail on the right.
 */
export function BentoFeatures() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const { ref: showcaseRef, isInView: isOnScreen } = useInView({
    threshold: 0,
    rootMargin: '-20% 0px -20% 0px',
    triggerOnce: false,
  });
  const reduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const mobileTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { t, language } = useLocale();

  // Render the mobile active-feature summary only on < lg viewports after mount so SSR HTML
  // does not duplicate the first feature heading and description already in the desktop list.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const features = t.features.items.map((item) => ({
    ...item,
    ...(FEATURE_META[item.id] ?? {
      icon: <Sparkle size={21} weight="duotone" />,
      smallIcon: <Sparkle size={15} weight="duotone" />,
      stageGlow: 'rgba(41, 182, 161, 0.2)',
    }),
  }));

  const activeFeature = features[selectedIndex] ?? features[0];
  const playing = isOnScreen && !interacting && !keyboardFocus && !userPaused && !reduceMotion;

  const advance = () => setSelectedIndex((current) => (current + 1) % features.length);

  // Keep the active mobile quick-tab scrolled into view horizontally without scrolling the page.
  useEffect(() => {
    const activeTab = mobileTabRefs.current[selectedIndex];
    const container = activeTab?.parentElement;
    if (!activeTab || !container) return;
    const targetLeft =
      activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [selectedIndex]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button, a, input, [role="slider"]')) {
      setUserPaused(true);
      return;
    }
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
    setSelectedIndex((current) =>
      dx > 0 ? Math.max(current - 1, 0) : Math.min(current + 1, features.length - 1)
    );
  };

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    try {
      if (event.target.matches(':focus-visible')) setKeyboardFocus(true);
    } catch {
      // Engines without :focus-visible keep playing.
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setKeyboardFocus(false);
  };

  return (
    <section
      ref={ref}
      id="features"
      data-inview={isInView}
      className="section-padding relative overflow-hidden bg-[#FAF9F6]"
    >
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Clean vertical section header */}
        <div className="mb-8 max-w-2xl md:mb-14">
          <h2 className="section-title">{renderTitle(t.features.title)}</h2>
          <p className="section-subtitle">{t.features.subtitle}</p>
        </div>

        {/* Mobile Quick-Tab Strip + Active Summary directly above the live Dart Canvas */}
        <div className="mb-5 space-y-3 lg:hidden">
          <div
            role="tablist"
            aria-label={t.features.title}
            className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
          >
            {features.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    mobileTabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedIndex(index);
                    setUserPaused(true);
                  }}
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal',
                    isSelected
                      ? 'border-primary-forest bg-primary-forest text-white shadow-sm'
                      : 'border-[#1A4739]/15 bg-white text-[#2D2926] hover:border-[#1A4739]/30'
                  )}
                >
                  <span className="shrink-0">{item.smallIcon}</span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>

          {isMobileViewport && (
            <div className="relative overflow-hidden rounded-[20px] border border-[#1A4739]/10 bg-white px-4 py-3.5 shadow-[0_8px_24px_-16px_rgba(26,71,57,0.2)]">
              <p className="font-display text-[15.5px] font-bold text-primary-forest">
                {activeFeature.title}
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#3F4A45]">
                {activeFeature.description}
              </p>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-primary-forest/10"
              >
                <span
                  key={`mobile-${activeFeature.id}-${selectedIndex}`}
                  className="feature-progress block h-full w-full bg-gradient-to-r from-primary-forest via-primary-teal to-energy-lime"
                  style={{ animationPlayState: playing ? 'running' : 'paused' }}
                  onAnimationEnd={advance}
                />
              </span>
            </div>
          )}
        </div>

        {/* Asymmetric Product Studio: Frameless Live Dart Canvas (left) | Desktop Editorial Rail (right) */}
        <div
          ref={showcaseRef}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-14"
        >
          {/* Left: Sticky Frameless Interactive Dart Component Canvas */}
          <div className="lg:sticky lg:top-24">
            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                swipeStart.current = null;
              }}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setInteracting(true)}
              onPointerLeave={(event) => event.pointerType === 'mouse' && setInteracting(false)}
              className="relative isolate overflow-hidden rounded-[32px] border border-[#1A4739]/10 bg-[linear-gradient(145deg,#F3F7F4_0%,#FAF9F6_55%,#F2F6F3_100%)] p-5 shadow-[0_24px_64px_-28px_rgba(26,71,57,0.22)] touch-pan-y sm:p-7 md:p-8"
            >
              {/* Subtle dot texture + tinted ambient radial aura */}
              <div
                aria-hidden="true"
                className="dart-canvas-dots pointer-events-none absolute inset-0 opacity-50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full transition-colors duration-700"
                style={{
                  background: `radial-gradient(circle, ${activeFeature.stageGlow} 0%, transparent 70%)`,
                }}
              />

              {/* Live Dart Component Transition Area */}
              <div className="relative z-10 min-h-[430px] sm:min-h-[450px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeFeature.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.8 }}
                  >
                    {renderDartStage(activeFeature.id, language)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Pagination dots + autoplay toggle */}
            <div className="mt-4 flex items-center justify-between px-1">
              <div className="flex items-center">
                {features.map((feature, index) => (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="group flex h-7 min-w-7 items-center justify-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
                    aria-label={t.common.goToFeature(index + 1)}
                    aria-current={selectedIndex === index ? 'true' : undefined}
                  >
                    <span
                      className={cn(
                        'block h-2 rounded-full transition-all duration-300',
                        selectedIndex === index
                          ? 'w-7 bg-primary-forest'
                          : 'w-2 bg-primary-forest/20 group-hover:bg-primary-teal/60'
                      )}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden text-xs text-[#6B655F] sm:inline">
                  {t.features.swipeHint}
                </span>
                <AnimationPauseToggle
                  paused={userPaused}
                  onToggle={() => setUserPaused((paused) => !paused)}
                />
              </div>
            </div>
          </div>

          {/* Right (Desktop): Architectural Feature Selector List */}
          <div className="hidden divide-y divide-[#D8D3CE]/65 border-y border-[#D8D3CE]/65 lg:block">
            {features.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    'group relative flex w-full items-start gap-4 overflow-hidden px-3 py-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-teal sm:px-4 sm:py-5',
                    isSelected
                      ? 'bg-white shadow-[0_10px_30px_-18px_rgba(26,71,57,0.22)]'
                      : 'bg-transparent hover:bg-white/60'
                  )}
                >
                  {/* Active left bar */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full transition-all duration-300',
                      isSelected ? 'bg-primary-forest opacity-100' : 'bg-transparent opacity-0'
                    )}
                  />

                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-all duration-200',
                      isSelected
                        ? 'bg-primary-forest text-white shadow-sm'
                        : 'bg-[#1A4739]/[0.07] text-primary-forest group-hover:bg-[#1A4739]/15'
                    )}
                  >
                    {item.icon}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={cn(
                        'font-display text-[16px] font-bold tracking-[-0.015em] transition-colors sm:text-[17px]',
                        isSelected ? 'text-primary-forest' : 'text-[#2D2926]'
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-1 text-[13.5px] leading-relaxed sm:text-[14px]',
                        isSelected ? 'text-[#3F4A45]' : 'text-[#6B655F]'
                      )}
                    >
                      {item.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-1 hidden h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-200 lg:flex',
                      isSelected
                        ? 'bg-primary-teal/15 text-primary-forest'
                        : 'text-[#6B655F]/50 group-hover:text-primary-forest'
                    )}
                  >
                    <CaretRight size={14} weight="bold" className="rotate-180" />
                  </span>

                  {/* Subtle autoplay progress bar along bottom edge of selected row */}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-primary-forest/10"
                    >
                      <span
                        key={`${item.id}-${selectedIndex}`}
                        className="feature-progress block h-full w-full bg-gradient-to-r from-primary-forest via-primary-teal to-energy-lime"
                        style={{ animationPlayState: playing ? 'running' : 'paused' }}
                        onAnimationEnd={advance}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
