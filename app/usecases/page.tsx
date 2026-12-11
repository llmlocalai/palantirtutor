import Link from 'next/link';
import { PageHead } from '@/components/PageHead';
import { UseCaseCards } from '@/components/UseCaseClient';
import { appNames, useCases } from '@/lib/content';

export const metadata = { title: 'Use cases' };
export default function Page() {
  const ucs = useCases();
  return (
    <>
      <PageHead eyebrow={{ en: 'Step 3', zh: '第 3 步' }} title={{ en: 'Use cases, end to end', zh: '端到端用例' }} sub={{ en: 'Each use case follows a real-world problem from source systems, through pipelines and the Ontology, to the app, the AI assistance and the decision, on a process map you can step through. Each ends with how you would build it on Databricks or UiPath.', zh: '每个用例沿着可逐步讲解的流程图，追踪一个真实问题：从源系统、管道、本体，到应用、AI 辅助与最终决策。最后说明如果用 Databricks 或 UiPath 该如何构建。' }} />
      <UseCaseCards items={ucs.map((u) => ({ id: u.id, industry: u.industry, title: u.title, summary: u.summary, apps: u.apps }))} names={appNames()} />
      {!ucs.length && <p className="muted">…</p>}
      <p className="small"><Link href="/apps/" style={{ color: 'var(--accent)' }}>← App atlas</Link></p>
    </>
  );
}
