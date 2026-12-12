import CheatSheet from '@/components/CheatSheet';
import { PageHead } from '@/components/PageHead';
import { appMetas } from '@/lib/content';

export const metadata = { title: 'Cheat sheet' };
export default function Page() {
  const apps = appMetas();
  return (
    <>
      <PageHead eyebrow={{ en: 'Reference', zh: '参考' }} title={{ en: 'Every app on one page', zh: '一页看全所有应用' }} sub={{ en: `All ${apps.length} apps in the order a builder uses them, each with the one-line memory hook and what it is for. Print it, or skim it before an exam or a design review.`, zh: `全部 ${apps.length} 个应用，按构建者的使用顺序排列，每个都附一句记忆口诀和用途。可以打印，也可以在考试或设计评审前快速浏览。` }} />
      <CheatSheet apps={apps} />
    </>
  );
}
