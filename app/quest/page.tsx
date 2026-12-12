import QuestMap from '@/components/QuestMap';
import { PageHead } from '@/components/PageHead';
import { quest, questIndex } from '@/lib/content';

export const metadata = { title: 'Quest map' };
export default function Page() {
  return (
    <>
      <PageHead eyebrow={{ en: 'The path · from newcomer to hands-on SME', zh: '学习路径 · 从新手到动手型专家' }} title={{ en: 'The Foundry SME quest', zh: 'Foundry 专家之路' }}
        sub={{ en: 'Nine acts along the real build stack. Read the main quests, build the labs in your own Foundry, beat the on-call boss, and the planner always tells you what comes next.', zh: '沿着真实构建栈的九个篇章。读主线任务，在自己的 Foundry 里完成实验，打败值班 Boss；规划器会一直告诉你下一步做什么。' }} />
      <QuestMap data={quest()} ix={questIndex()} />
    </>
  );
}
