import SolvePicker from '@/components/SolvePicker';
import { PageHead } from '@/components/PageHead';
import { appNames, launcherRefs, solutions } from '@/lib/content';

export const metadata = { title: 'Which app do I use?' };
export default function Page() {
  const refs = launcherRefs();
  const icons = Object.fromEntries(Object.entries(refs).map(([id, r]) => [id, r.icon]));
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice · pick the right tool', zh: '练习 · 选对工具' }} title={{ en: 'Which app do I use?', zh: '该用哪个应用？' }}
        sub={{ en: 'Start from what you need to do. Each answer names the app, the exact feature inside it, why, and when an alternative is better. Examples come from rebuilding the air carrier on Foundry.', zh: '从你要做的事出发。每个答案都给出应用、应用里的具体功能、原因，以及什么时候换用其他应用更好。示例来自在 Foundry 上重建 air carrier 项目。' }} />
      <SolvePicker needs={solutions()} names={appNames()} icons={icons} />
    </>
  );
}
