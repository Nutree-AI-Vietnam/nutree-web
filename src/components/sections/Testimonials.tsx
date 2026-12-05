'use client';

import { cn } from '@/lib/cn';
import { DART_SHADOWS } from '@/components/dart/dart-tokens';
import { useLocale } from '@/lib/locale-context';
import { renderTitle } from '@/lib/render-title';

const AVATARS = ['SM', 'DK', 'LT', 'MJ'];

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  achievement?: string;
  avatar: string;
}

function TestimonialCard({
  testimonial,
  featured,
  className,
}: {
  testimonial: Testimonial;
  featured: boolean;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        'flex flex-col justify-between rounded-[28px] p-6 transition-shadow duration-300 sm:p-8',
        featured
          ? 'bg-[linear-gradient(155deg,#1A4739_0%,#0F1F1A_100%)] text-white shadow-[0_24px_56px_-24px_rgba(15,31,26,0.45)] ring-1 ring-white/10'
          : 'border border-[#6B8F77]/15 bg-white text-[#2D2926]',
        className
      )}
      style={!featured ? { boxShadow: DART_SHADOWS.cardLight } : undefined}
    >
      <div>
        {testimonial.achievement ? (
          <p
            className={cn(
              'font-display text-xl font-extrabold tracking-[-0.02em] sm:text-2xl',
              featured ? 'text-energy-lime' : 'text-primary-forest'
            )}
          >
            {testimonial.achievement}
          </p>
        ) : null}

        <blockquote
          className={cn(
            'mt-4 leading-relaxed',
            featured ? 'text-lg text-white/90 sm:text-[1.15rem]' : 'text-[15.5px] text-[#3F4A45]'
          )}
        >
          <p>&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>
      </div>

      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] font-display text-xs font-bold tracking-wide',
            featured ? 'bg-white/15 text-white' : 'bg-[#6B8F77]/15 text-primary-forest'
          )}
        >
          {testimonial.avatar}
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[15px] font-bold">{testimonial.author}</span>
          <span className={cn('block text-[13px]', featured ? 'text-white/70' : 'text-[#6B655F]')}>
            {testimonial.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Four customer notes in an asymmetric editorial 12-column rhythm (7+5, 5+7) with squircle avatars
 * echoing Nutree's AppShapes design language.
 */
export function Testimonials() {
  const { t } = useLocale();

  const testimonials: Testimonial[] = t.testimonials.items.map((item, i) => ({
    ...item,
    avatar: AVATARS[i % AVATARS.length],
  }));

  const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

  return (
    <section className="section-padding relative bg-[#FAF9F6]">
      <div className="container mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="max-w-2xl">
          <h2 className="section-title">{renderTitle(t.testimonials.title)}</h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={item.id}
              testimonial={item}
              featured={index === 0}
              className={spans[index % spans.length]}
            />
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-[#6B655F]">
          {t.testimonials.disclaimer}
        </p>
      </div>
    </section>
  );
}
