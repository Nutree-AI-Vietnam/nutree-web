#!/usr/bin/env node
// Tells IndexNow (Bing, Yandex, Naver, Seznam; not Google) that pages are new or changed.
//   node scripts/indexnow.mjs https://nutreeai.com/blog/a https://nutreeai.com/ja/blog/b
// The key is public by design: the same value is served at https://nutreeai.com/<key>.txt
// (public/<key>.txt), which is how IndexNow checks that the sender owns the site.
const HOST = 'nutreeai.com';
const KEY = '80470fa2a074ceb6d9eb072bd06ec75b';

const urls = process.argv.slice(2);
if (urls.length === 0) {
  console.error('usage: node scripts/indexnow.mjs <url> [<url> ...]');
  process.exit(1);
}
const foreign = urls.filter((url) => !url.startsWith(`https://${HOST}/`) && url !== `https://${HOST}`);
if (foreign.length > 0) {
  console.error(`indexnow: not a ${HOST} URL: ${foreign.join(', ')}`);
  process.exit(1);
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
// 200 = accepted, 202 = accepted, key check pending. Anything else is a refusal.
console.log(JSON.stringify({ status: response.status, accepted: response.status === 200 || response.status === 202, urls: urls.length }));
if (response.status !== 200 && response.status !== 202) process.exit(1);
