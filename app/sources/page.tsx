import { PageHead } from '@/components/PageHead';
import { T } from '@/lib/i18n';
import { appMetas, docsPathOf } from '@/lib/content';

export const metadata = { title: 'Sources' };
const CORE = [
  ['Application reference', '/docs/foundry/getting-started/application-reference/'],
  ['AIP features and AIP application reference', '/docs/foundry/aip/aip-features/'],
  ['Foundry platform summary for LLMs', '/docs/foundry/getting-started/foundry-platform-summary-llm/'],
  ['Introductory concepts', '/docs/foundry/getting-started/introductory-concepts/'],
  ['Ontology overview', '/docs/foundry/ontology/overview/'],
  ['Delivering a use case', '/docs/foundry/getting-started/delivering-a-use-case/'],
  ['Architecture center', '/docs/foundry/architecture-center/overview/'],
  ['Apollo documentation', '/docs/apollo/'],
  ['Gotham documentation', '/docs/gotham/'],
];

export default function Page() {
  const apps = appMetas();
  return (
    <>
      <PageHead eyebrow={{ en: 'Reference', zh: '参考' }} title={{ en: 'Sources and how this tutor was made', zh: '资料来源与制作方式' }} sub={{ en: 'Content is written from the public Palantir documentation (downloaded December 2026), the course owner’s own Foundry study notes, and well-known public facts about competing platforms.', zh: '内容依据 Palantir 公开文档（2026 年 12 月下载）、课程负责人自己的 Foundry 学习笔记，以及竞品平台的公开常识编写。' }} />
      <div className="stack">
        <div className="card">
          <h3>📄 <T v={{ en: 'Core Palantir documentation', zh: '核心 Palantir 文档' }} /></h3>
          <ul className="small">{CORE.map(([t, p]) => <li key={p}><a href={`https://www.palantir.com${p}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{t}</a></li>)}</ul>
        </div>
        <div className="card">
          <h3>🧩 <T v={{ en: 'Documentation page for every app', zh: '每个应用的文档页面' }} /></h3>
          <div className="grid g3 small">{apps.map((a) => <a key={a.id} href={`https://www.palantir.com${docsPathOf(a.id) ?? '/docs/foundry/'}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{a.name}</a>)}</div>
        </div>
        <div className="card">
          <h3>⚠️ <T v={{ en: 'Please note', zh: '请注意' }} /></h3>
          <ul className="small">
            <li><T v={{ en: 'Internal training aid. Not affiliated with or endorsed by Palantir Technologies. Screenshots are from the public documentation or the course owner’s own workspace.', zh: '内部培训工具，与 Palantir Technologies 无隶属或背书关系。截图来自公开文档或课程负责人自己的工作区。' }} /></li>
            <li><T v={{ en: 'Palantir ships changes weekly and renames apps from time to time. Each app page links to the documentation page it was written from: check it before relying on a detail.', zh: 'Palantir 每周发布更新，应用名称也会不时调整。每个应用页面都链接到其依据的文档页面：依赖具体细节前请先核对。' }} /></li>
            <li><T v={{ en: 'Competitor descriptions cover stable, widely known capabilities and pricing models, not prices.', zh: '竞品描述仅涵盖稳定、广为人知的能力与定价模式，不含具体价格。' }} /></li>
          </ul>
        </div>
      </div>
    </>
  );
}
