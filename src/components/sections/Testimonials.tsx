'use client';

import { cn } from '@/lib/cn';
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

function TestimonialCard({ testimonial, featured }: { testimonial: Testimonial; featured: boolean }) {
  return (
    <figure
      className={cn(
        'flex flex-col rounded-3xl p-6 sm:p-8',
        featured ? 'bg-primary-forest text-white' : 'bg-white ring-1 ring-primary-forest/10'
      )}
    >
      {testimonial.achievement ? (
        <p
          className={cn(
            'font-display text-2xl font-extrabold tracking-tight sm:text-[1.75rem]',
            featured ? 'text-energy-lime' : 'text-primary-forest'
          )}
        >
          {testimonial.achievement}
        </p>
      ) : null}

      <blockquote className={cn('mt-4 flex-1 text-base leading-relaxed', featured ? 'text-white/90' : 'text-foreground')}>
        <p>&ldquo;{testimonial.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold',
            featured ? 'bg-white/15 text-white' : 'bg-primary-forest/10 text-primary-forest'
          )}
        >
          {testimonial.avatar}
        </span>
        <span className="min-w-0">
          <span className="block font-display font-bold">{testimonial.author}</span>
          <span className={cn('block text-sm', featured ? 'text-white/75' : 'text-muted')}>{testimonial.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Four customer notes as a still grid: each leads with the result the person reports, then their
 * words. Every note is in the page once (the old auto-scrolling row repeated all four), and the
 * section does not wait for a scroll reveal: it is readable as soon as it is on screen.
 */
export function Testimonials() {
  const { t } = useLocale();

  const testimonials: Testimonial[] = t.testimonials.items.map((item, i) => ({
    ...item,
    avatar: AVATARS[i % AVATARS.length],
  }));

  return (
    <section className="section-padding relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="max-w-2xl">
          <h2 className="section-title">{renderTitle(t.testimonials.title)}</h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {testimonials.map((item, index) => (
            <TestimonialCard key={item.id} testimonial={item} featured={index === 0} />
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">{t.testimonials.disclaimer}</p>
      </div>
    </section>
  );
}
