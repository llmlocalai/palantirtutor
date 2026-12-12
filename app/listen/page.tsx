import ListenClient from '@/components/ListenClient';
import { PageHead } from '@/components/PageHead';
import { lessons } from '@/lib/content';

export const metadata = { title: 'Audio lessons' };
export default function Page() {
  const eps = [...lessons().map((l) => ({ l, track: 'lessons' as const })), ...lessons('playbook').map((l) => ({ l, track: 'playbook' as const }))]
    .filter(({ l }) => l.podcast.length).map(({ l, track }) => ({ id: l.id, title: l.title, lines: l.podcast, track, n: l.order }));
  return (
    <>
      <PageHead eyebrow={{ en: 'Study on the go', zh: '随时随地学习' }} title={{ en: 'Audio lessons', zh: '音频课程' }} sub={{ en: 'A two-host conversation for every Palantir 101 lesson and every Builder’s Playbook chapter, in English, Chinese, or English then Chinese. Your position is remembered.', zh: '每节 Palantir 101 课程和每章构建者手册都有一段双人对话，可选英文、中文或中英对照。会记住播放位置。' }} />
      <ListenClient eps={eps} />
    </>
  );
}
