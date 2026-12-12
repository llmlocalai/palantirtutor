import PickGame from '@/components/PickGame';
import { PageHead } from '@/components/PageHead';
import { appNames, launcherRefs, solutions } from '@/lib/content';

export const metadata = { title: 'Pick the app' };
export default function Page() {
  const icons = Object.fromEntries(Object.entries(launcherRefs()).map(([id, r]) => [id, r.icon]));
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice · judgement', zh: '练习 · 判断力' }} title={{ en: 'Pick the app', zh: '选对应用' }}
        sub={{ en: 'Ten real requests from the air-carrier rebuild and other builds. You have 30 build days; each wrong pick costs 4. The wrong answers are the documented alternatives, so you learn exactly when each would be right.', zh: '十个来自 air carrier 重建等真实构建的需求。你有 30 个构建日，每选错一次扣 4 天。错误选项都是文档中的替代方案，所以你会准确知道它们各自在什么情况下才是对的。' }} />
      <PickGame needs={solutions()} names={appNames()} icons={icons} />
    </>
  );
}
