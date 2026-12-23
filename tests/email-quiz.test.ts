import assert from 'node:assert/strict';
import { test } from 'node:test';
import sitemap from '../src/app/sitemap';
import { getPostBySlug } from '../src/lib/blog';
import { chosenAnswer, EMAIL_QUIZ_BASE_PATH, EMAIL_QUIZZES, emailQuizAppLink, emailQuizPath } from '../src/lib/email-quiz-content';
import { getRouteLocale } from '../src/lib/route-locale';

test('quiz answer pages stay out of the sitemap and are Vietnamese', () => {
  const paths = sitemap().map((entry) => new URL(entry.url).pathname);
  assert.equal(paths.some((path) => path.startsWith(EMAIL_QUIZ_BASE_PATH)), false);
  for (const quiz of EMAIL_QUIZZES) assert.equal(getRouteLocale(emailQuizPath(quiz.slug)), 'vi');
});

test('the read-more link of every quiz points to a published post', () => {
  for (const quiz of EMAIL_QUIZZES) {
    assert.ok(getPostBySlug('vi', quiz.readMore.href.replace('/blog/', '')), quiz.readMore.href);
  }
});

test('an unknown or missing answer shows no choice', () => {
  const [quiz] = EMAIL_QUIZZES;
  assert.equal(chosenAnswer(quiz, 'tra_sua'), 'Ly trà sữa');
  assert.equal(chosenAnswer(quiz, 'toString'), undefined);
  assert.equal(chosenAnswer(quiz, null), undefined);
});

test('only newsletter sources reach the app link', () => {
  const [quiz] = EMAIL_QUIZZES;
  const base = 'https://nutree-ai.firebaseapp.com/log?source=';
  assert.equal(emailQuizAppLink(quiz, 'email_edu_7b'), `${base}email_edu_7b`);
  assert.equal(emailQuizAppLink(quiz, 'x&code=ABC'), `${base}${quiz.defaultSource}`);
  assert.equal(emailQuizAppLink(quiz, null), `${base}${quiz.defaultSource}`);
});
