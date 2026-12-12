import FieldGuide from '@/components/FieldGuide';
import { PageHead } from '@/components/PageHead';
import { fieldGuide } from '@/lib/content';

export const metadata = { title: 'Field guide' };
export default function Page() {
  return (
    <>
      <PageHead eyebrow={{ en: 'Reference · for real work', zh: '参考 · 实战用' }} title={{ en: 'Field guide: cheat cards for production Foundry', zh: '实战手册：生产环境 Foundry 速查卡' }}
        sub={{ en: 'Practical cards for working in a large, messy production enrollment: where things live, how to find them, how to read and reverse an existing build, and what to check before go-live. Print it.', zh: '在大型、复杂的生产环境中工作的实用卡片：东西放在哪里、怎么找到、如何读懂并逆向一个现有构建，以及上线前要检查什么。可打印。' }} />
      <FieldGuide cards={fieldGuide()} />
    </>
  );
}
