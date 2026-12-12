import LauncherAtlas from '@/components/LauncherAtlas';
import { PageHead } from '@/components/PageHead';
import { appNames, launcher } from '@/lib/content';

export const metadata = { title: 'Launcher atlas' };
export default function Page() {
  const data = launcher();
  const total = data.sections.reduce((n, s) => n + s.apps.length, 0);
  return (
    <>
      <PageHead eyebrow={{ en: 'Learn · as Foundry shows it', zh: '学习 · 按 Foundry 的样子' }} title={{ en: 'The launcher atlas', zh: '启动器图鉴' }}
        sub={{ en: `All ${total} apps in Foundry's own app launcher, section by section, with the real icons. For each: an analogy, how to remember the icon, what you open it for, and how to spot it in a production build.`, zh: `Foundry 应用启动器中的全部 ${total} 个应用，按分区逐一讲解，配真实图标。每个应用都有：类比、图标记忆法、打开它是为了什么，以及如何在生产构建中认出它。` }} />
      <LauncherAtlas data={data} names={appNames()} />
    </>
  );
}
