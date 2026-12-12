import TutorClient from '@/components/TutorClient';
import { PageHead } from '@/components/PageHead';
import { appMetas, lessonMetas } from '@/lib/content';

export const metadata = { title: 'AI tutor' };
export default function Page() {
  const topics = [
    ...lessonMetas().map((l) => ({ id: l.id, label: { en: `101 · ${l.order}. ${l.title.en}`, zh: `101 · ${l.order}. ${l.title.zh}` } })),
    ...lessonMetas('playbook').map((l) => ({ id: l.id, label: { en: `Playbook · ${l.order}. ${l.title.en}`, zh: `手册 · ${l.order}. ${l.title.zh}` } })),
    ...appMetas().map((a) => ({ id: a.id, label: { en: `App · ${a.name}`, zh: `应用 · ${a.name}` } })),
  ];
  return (
    <>
      <PageHead eyebrow={{ en: 'Learn', zh: '学习' }} title={{ en: 'AI tutor', zh: 'AI 导师' }} sub={{ en: 'A patient coach grounded in this course. Choose a teaching style and depth, and optionally focus on a lesson or an app.', zh: '基于本课程内容的耐心教练。选择教学方式和深度，也可以聚焦某节课或某个应用。' }} />
      <TutorClient topics={topics} />
    </>
  );
}
