import { notFound } from 'next/navigation';
import { EmailQuizAnswer } from '@/components/email-quiz/EmailQuizAnswer';
import { EMAIL_QUIZZES, emailQuizPath, getEmailQuiz } from '@/lib/email-quiz-content';
import { createPageMetadata } from '@/lib/seo';

interface EmailQuizPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return EMAIL_QUIZZES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: EmailQuizPageProps) {
  const quiz = getEmailQuiz((await params).slug);
  if (!quiz) notFound();
  return createPageMetadata({
    title: `${quiz.question} | Nutree`,
    description: quiz.description,
    path: emailQuizPath(quiz.slug),
    noindex: true,
  });
}

export default async function EmailQuizPage({ params }: EmailQuizPageProps) {
  const quiz = getEmailQuiz((await params).slug);
  if (!quiz) notFound();
  return <EmailQuizAnswer quiz={quiz} />;
}
