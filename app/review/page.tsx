import ReviewHub, { type ReviewCheck } from '@/components/ReviewHub';
import { PageHead } from '@/components/PageHead';
import { apps, cardIndex, lessons } from '@/lib/content';

export const metadata = { title: 'Practice and review' };
export default function Page() {
  const checks: ReviewCheck[] = [
    ...lessons().flatMap((l) => l.checks.map((c, i) => ({ ...c, id: `${l.id}#${i}`, src: { en: `101 · ${l.title.en}`, zh: `101 · ${l.title.zh}` }, href: `/101/${l.id}/` }))),
    ...lessons('playbook').flatMap((l) => l.checks.map((c, i) => ({ ...c, id: `${l.id}#${i}`, src: { en: `Playbook · ${l.title.en}`, zh: `构建者手册 · ${l.title.zh}` }, href: `/playbook/${l.id}/` }))),
    ...apps().flatMap((a) => (a.checks ?? []).map((c, i) => ({ ...c, id: `app:${a.id}#${i}`, src: { en: a.name, zh: a.name }, href: `/apps/${a.id}/` }))),
  ];
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice', zh: '练习' }} title={{ en: 'Practice and review', zh: '练习与复习' }}
        sub={{ en: 'Your missed checks, due flashcards and the decision games in one place.', zh: '错题、到期抽认卡和决策游戏都在这里。' }} />
      <ReviewHub checks={checks} cards={cardIndex().map((c) => c.id)} />
    </>
  );
}
