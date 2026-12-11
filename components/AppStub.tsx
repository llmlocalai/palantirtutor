'use client';
import Link from 'next/link';
import type { AppMeta, Category } from '@/lib/types';
import { T } from '@/lib/i18n';

export default function AppStub({ meta, cat, docs }: { meta: AppMeta; cat?: Category; docs: string }) {
  return (
    <div className="card pad-lg">
      <div className="eyebrow">{cat ? <T v={cat} /> : meta.category}</div>
      <h1>{meta.name}</h1>
      <p className="muted"><T v={{ en: 'This app page is still being written. Meanwhile, read the official documentation.', zh: '本应用页面仍在编写中。在此期间，请阅读官方文档。' }} /></p>
      <div className="row"><a className="btn primary" href={docs} target="_blank" rel="noreferrer">📄 Palantir docs</a><Link className="btn" href="/apps/">← <T v={{ en: 'All apps', zh: '全部应用' }} /></Link></div>
    </div>
  );
}
