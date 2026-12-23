'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { chosenAnswer, emailQuizAppLink, type EmailQuiz } from '@/lib/email-quiz-content';

export function EmailQuizAnswer({ quiz }: { quiz: EmailQuiz }) {
  // The page is static, so the reader's choice is read from the URL after it loads. Without
  // JavaScript the answer still shows in full, just without the "Bạn chọn" line.
  const [choice, setChoice] = useState<string>();
  const [appLink, setAppLink] = useState(() => emailQuizAppLink(quiz, null));

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setChoice(chosenAnswer(quiz, params.get('answer')));
    setAppLink(emailQuizAppLink(quiz, params.get('source')));
  }, [quiz]);

  return (
    <article lang="vi" className="container mx-auto max-w-xl px-5 pb-16 pt-24 md:pt-32">
      <p className="text-sm font-semibold text-primary-emerald">Nutree 1 phút</p>
      <p className="mt-3 text-base text-muted">{quiz.question}</p>
      <p className="mt-1 min-h-6 text-base text-muted">
        {choice && (
          <>
            Bạn chọn: <strong className="font-semibold text-foreground">{choice}</strong>
          </>
        )}
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-primary-forest">
        {quiz.verdict}
      </h1>
      <div className="mt-5 space-y-4 text-[17px] leading-relaxed">
        {quiz.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <section className="mt-6 rounded-2xl bg-[#E8F2EE] p-5">
        <h2 className="font-display text-lg font-bold text-primary-forest">{quiz.tryThis.title}</h2>
        <p className="mt-2 text-[17px] leading-relaxed">{quiz.tryThis.body}</p>
      </section>
      <p className="mt-6 text-[17px] leading-relaxed">{quiz.appNote}</p>
      <a
        href={appLink}
        className="mt-5 flex min-h-12 items-center justify-center rounded-2xl bg-primary-forest px-6 text-base font-semibold text-white transition-colors hover:bg-primary-emerald"
      >
        Mở Nutree
      </a>
      <p className="mt-4 text-center">
        <Link className="font-semibold text-primary-forest underline underline-offset-2" href={quiz.readMore.href}>
          {quiz.readMore.label}
        </Link>
      </p>
      <p className="mt-8 text-sm leading-relaxed text-muted">{quiz.healthNote}</p>
    </article>
  );
}
