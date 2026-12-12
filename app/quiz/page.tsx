import QuizClient from '@/components/QuizClient';
import { PageHead } from '@/components/PageHead';
import { apps, categories, lessons } from '@/lib/content';

export const metadata = { title: 'App quiz' };
export default function Page() {
  const items = [
    ...apps().flatMap((a) => (a.checks ?? []).map((c, i) => ({ key: `app:${a.id}:${i}`, src: a.name, href: `/apps/${a.id}/`, cat: a.category, ...c }))),
    ...lessons().flatMap((l) => l.checks.map((c, i) => ({ key: `${l.id}:${i}`, src: `101 · ${l.order}`, href: `/101/${l.id}/`, cat: '101', ...c }))),
    ...lessons('playbook').flatMap((l) => l.checks.map((c, i) => ({ key: `${l.id}:${i}`, src: `Playbook · ${l.order}`, href: `/playbook/${l.id}/`, cat: 'playbook', ...c }))),
  ];
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice', zh: '练习' }} title={{ en: 'Quiz: which app, which idea?', zh: '测验：哪个应用、哪个概念？' }} sub={{ en: `${items.length} scenario checks from the lessons, playbook and app pages, shuffled. Every answer explains why.`, zh: `来自课程、构建者手册与应用页面的 ${items.length} 道场景题，随机排列。每个答案都附有解析。` }} />
      <QuizClient items={items} cats={categories()} />
    </>
  );
}
