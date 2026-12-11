import GlossaryClient from '@/components/GlossaryClient';
import { PageHead } from '@/components/PageHead';
import { appNames, glossary } from '@/lib/content';

export const metadata = { title: 'Glossary' };
export default function Page() {
  const g = glossary();
  return (
    <>
      <PageHead eyebrow={{ en: 'Reference', zh: '参考' }} title={{ en: 'Bilingual glossary', zh: '双语术语表' }} sub={{ en: `${g.length} Palantir terms with English and Simplified Chinese definitions, linked to app pages.`, zh: `${g.length} 个 Palantir 术语，提供中英文定义，并链接到应用页面。` }} />
      <GlossaryClient terms={g} names={appNames()} />
    </>
  );
}
