import ReviewClient from '@/components/ReviewClient';
import { PageHead } from '@/components/PageHead';
import { apps, lessons } from '@/lib/content';

export const metadata = { title: 'Flashcards' };
export default function Page() {
  const cards = [
    ...lessons().flatMap((l) => l.flashcards.map((c) => ({ ...c, group: '101' }))),
    ...lessons('playbook').flatMap((l) => l.flashcards.map((c) => ({ ...c, group: 'playbook' }))),
    ...apps().flatMap((a) => (a.cards ?? []).map((c) => ({ ...c, group: a.category }))),
  ];
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice', zh: '练习' }} title={{ en: 'Spaced-repetition flashcards', zh: '间隔重复抽认卡' }} sub={{ en: 'Cards from every 101 lesson, playbook chapter and app page. Due cards come first, then a capped number of new ones.', zh: '来自每节 101 课程、每章构建者手册和每个应用页面的卡片。先复习到期卡片，再学习限定数量的新卡。' }} />
      <ReviewClient cards={cards} />
    </>
  );
}
