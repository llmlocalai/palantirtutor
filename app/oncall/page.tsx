import OnCall from '@/components/OnCall';
import { PageHead } from '@/components/PageHead';
import { appNames, incidents, quest } from '@/lib/content';

export const metadata = { title: 'On-call: diagnose and fix' };
export default function Page() {
  const acts = quest().acts.map((a) => ({ id: a.id, n: a.n, name: a.name }));
  return (
    <>
      <PageHead eyebrow={{ en: 'Practice · boss fights', zh: '练习 · Boss 关' }} title={{ en: 'On-call: diagnose and fix', zh: '值班：诊断与修复' }}
        sub={{ en: "You're paged about a broken build, an empty widget, an access problem or a wrong AI answer. Inspecting evidence costs time; pick the fix. The feedback names the Foundry rule that decided it.", zh: '你收到告警：构建失败、组件为空、权限问题或 AI 答错。查看证据要花时间，然后选择修复方案。反馈会指出决定结果的 Foundry 规则。' }} />
      <OnCall data={incidents()} acts={acts} names={appNames()} />
    </>
  );
}
