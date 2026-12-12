'use client';
// Home: what Palantir is in one picture, the learning path, and where to continue.
import Link from 'next/link';
import type { Act, AppMeta, Category, LessonMeta, QuestIndex } from '@/lib/types';
import { nextStep } from '@/lib/mastery';
import { useProgress } from './questUi';
import { useGame, levelOf } from '@/lib/store';
import { useHydrated } from '@/lib/useHydrated';
import { T, pick, useLang } from '@/lib/i18n';
import { Ring } from './ui';

const STEPS = [
  { href: '/101/', ico: '🧱', n: 1, t: { en: 'Palantir 101', zh: 'Palantir 入门 101' }, d: { en: 'Twelve lessons: what Palantir is, the Ontology, the platform tour, data, apps, analytics, AIP, models, security, competitors, delivery.', zh: '12 节课：Palantir 是什么、本体、平台导览、数据、应用、分析、AIP、模型、安全、竞品与交付。' } },
  { href: '/playbook/', ico: '🏗️', n: 2, t: { en: "Builder's Playbook", zh: '构建者手册' }, d: { en: 'How Palantir builders think: the decision loop, designing the Ontology, where logic and AI belong, building the app, and shipping a production-ready product.', zh: 'Palantir 构建者如何思考：决策闭环、本体设计、逻辑与 AI 放在哪里、构建应用，以及交付可上生产的产品。' } },
  { href: '/apps/', ico: '🧩', n: 3, t: { en: 'App atlas', zh: '应用图鉴' }, d: { en: 'Every app as a short chapter: a memory hook, the problem it solves, a step-by-step walkthrough with real screens, what it works with, and a production checklist.', zh: '每个应用一章：记忆口诀、它解决的问题、配真实界面的分步讲解、常见搭配，以及上生产清单。' } },
  { href: '/usecases/', ico: '🏭', n: 4, t: { en: 'Use cases', zh: '用例' }, d: { en: 'Follow real-world problems end to end, from source systems to Ontology to the decision, on a process map.', zh: '沿着流程图端到端跟随真实问题：从源系统到本体，再到最终决策。' } },
  { href: '/compare/', ico: '⚖️', n: 5, t: { en: 'Compare', zh: '对比' }, d: { en: 'Where Palantir, Databricks, Snowflake, Microsoft Fabric, UiPath and others fit, and how they work together.', zh: 'Palantir、Databricks、Snowflake、Microsoft Fabric、UiPath 等各自的定位，以及如何协同。' } },
];

// Tools for day-to-day work in a production enrollment.
const REAL_WORK = [
  { href: '/launcher/', ico: '🚀', t: { en: 'Launcher atlas', zh: '启动器图鉴' }, d: { en: 'The 66 apps exactly as your Foundry launcher shows them, with real icons and how to remember each one.', zh: '和你的 Foundry 启动器完全一致的 66 个应用，配真实图标和逐个记忆法。' } },
  { href: '/solve/', ico: '🧭', t: { en: 'Which app do I use?', zh: '该用哪个应用？' }, d: { en: 'Start from a need and get the app, the exact feature, and when an alternative is better.', zh: '从需求出发，得到应用、具体功能，以及何时换用其他工具。' } },
  { href: '/playbook/b11/', ico: '🛳️', t: { en: 'Rebuild the air carrier', zh: '重建 air carrier' }, d: { en: 'A real project rebuilt and extended on Foundry, requirement by requirement, with AI FDE.', zh: '在 Foundry 上逐条需求重建并扩展一个真实项目，并借助 AI FDE。' } },
  { href: '/field-guide/', ico: '🗂️', t: { en: 'Field guide', zh: '实战手册' }, d: { en: 'Cheat cards for messy production: project layout, finding things, reverse-engineering a build, go-live.', zh: '复杂生产环境速查卡：项目布局、查找资源、逆向现有构建、上线。' } },
];

// The platform in four layers, bottom to top. Each layer links to its part of the atlas.
const LAYERS = [
  { cat: 'aip', t: { en: 'AI: LLMs and agents that read and act on the Ontology', zh: 'AI：读取并操作本体的大模型与智能体' } },
  { cat: 'apps', t: { en: 'Applications and workflows people use every day', zh: '人们每天使用的应用与工作流' } },
  { cat: 'ontology', t: { en: 'The Ontology: objects, links, actions, functions', zh: '本体：对象、链接、操作、函数' } },
  { cat: 'data', t: { en: 'Data: connections, pipelines, datasets, lineage', zh: '数据：连接、管道、数据集、血缘' } },
];

export default function HomeClient({ lessons, apps, cats, cards, useCases, acts, ix }: { lessons: LessonMeta[]; apps: AppMeta[]; cats: Category[]; cards: string[]; useCases: number; acts: Act[]; ix: QuestIndex }) {
  const h = useHydrated();
  const lang = useLang();
  const p = useProgress();
  // The quest planner decides where to continue, so Playbook chapters, labs and bosses count too.
  const step = h ? nextStep(p, acts, ix, (b) => pick(b, lang)) : null;
  const s = useGame();
  const lv = levelOf(h ? s.xp : 0);
  const read = h ? lessons.filter((l) => (s.lessons[l.id]?.read.length ?? 0) >= l.sections && l.sections > 0).length : 0;
  const seen = h ? apps.filter((a) => s.seenApps[a.id]).length : 0;
  const due = h ? s.dueIds(cards).filter((id) => (s.srs[id]?.reps ?? 0) > 0).length : 0;
  const visited = h ? Object.entries(s.lessons).filter(([k]) => /^p\d+$/.test(k)).sort((a, b) => (b[1].visitedAt ?? 0) - (a[1].visitedAt ?? 0))[0]?.[0] : undefined;
  const next = lessons.find((l) => l.id === visited) ?? lessons.find((l) => !(h && s.lessons[l.id]?.read.length)) ?? lessons[0];
  const color = (c: string) => cats.find((x) => x.id === c)?.color ?? 'var(--brand)';

  return (
    <div className="stack">
      <section className="hero rise">
        <div className="row between" style={{ alignItems: 'flex-start', gap: 24 }}>
          <div style={{ flex: '1 1 460px' }}>
            <div className="eyebrow">Palantir Foundry · AIP · Ontology · Gotham · Apollo</div>
            <h1 style={{ marginTop: 10 }}><T v={{ en: 'Understand Palantir, deeply and intuitively.', zh: '深入而直观地理解 Palantir。' }} /></h1>
            <p className="muted" style={{ maxWidth: 660 }}>
              <T v={{ en: `Palantir is less a database and more an operating system for decisions: it turns scattered data into a live model of your organization (the Ontology), then lets people and AI act on it. This tutor explains all ${apps.length} apps with analogies, process maps and comparisons with tools you already know, in English and 中文.`, zh: `Palantir 与其说是数据库，不如说是“决策的操作系统”：它把分散的数据变成组织的实时模型（本体），再让人和 AI 在其上采取行动。本教程用类比、流程图和你熟悉的工具对比，讲解全部 ${apps.length} 个应用，提供中英文版本。` }} />
            </p>
            <div className="row" style={{ marginTop: 16 }}>
              {step && step.kind !== 'unit' ? <Link className="btn primary lg" href={step.href}>▶ <T v={{ en: 'Continue: ', zh: '继续：' }} /><T v={step.act.name} />{step.title ? ` · ${step.title}` : ''}</Link>
                : step ? <Link className="btn primary lg" href={step.href}>▶ <T v={{ en: 'Continue: ', zh: '继续：' }} />{step.title}</Link>
                : next && <Link className="btn primary lg" href={`/101/${next.id}/`}>▶ <T v={{ en: `Lesson ${next.order}: ${next.title.en}`, zh: `第 ${next.order} 课：${next.title.zh}` }} /></Link>}
              <Link className="btn lg" href="/apps/">🧩 <T v={{ en: 'Browse the apps', zh: '浏览应用' }} /></Link>
              <Link className="btn lg" href="/tutor/">🤖 <T v={{ en: 'Ask the tutor', zh: '请教导师' }} /></Link>
            </div>
          </div>
          <div className="row" style={{ gap: 18 }}>
            <Ring value={lessons.length ? read / lessons.length : 0} size={120} color="var(--brand)"><b style={{ fontSize: '1.4rem' }}>{read}/{lessons.length}</b><div className="tiny muted"><T v={{ en: 'lessons', zh: '课程' }} /></div></Ring>
            <Ring value={apps.length ? seen / apps.length : 0} size={120} color="var(--accent)"><b style={{ fontSize: '1.4rem' }}>{seen}/{apps.length}</b><div className="tiny muted"><T v={{ en: 'apps', zh: '应用' }} /></div></Ring>
            <div className="col" style={{ gap: 6 }}>
              <span className="chip">Lv {lv.level} · <T v={{ en: lv.en, zh: lv.zh }} /></span>
              <Link className="chip" href="/flashcards/">🃏 <T v={{ en: `${due} cards due`, zh: `${due} 张卡片到期` }} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="card pad-lg quest-cta">
        <div style={{ flex: 1, minWidth: 260 }}>
          <div className="eyebrow">🗺️ <T v={{ en: 'Start here: the SME quest', zh: '从这里开始：专家之路' }} /></div>
          <h2 style={{ margin: '6px 0' }}><T v={{ en: 'From newcomer to hands-on Foundry SME in nine acts', zh: '九个篇章，从新手到动手型 Foundry 专家' }} /></h2>
          <p className="small muted" style={{ margin: 0 }}><T v={{ en: 'Each act gathers its lessons and playbook chapters (main quests), its apps (side quests), hands-on labs in your own Foundry, and an on-call boss. Mastery comes from first-try checks and labs, and the planner always names your next step. Everything below is still here as the library.', zh: '每个篇章汇集对应的课程与手册章节（主线任务）、应用（支线任务）、在你自己的 Foundry 中完成的动手实验，以及值班 Boss 关。掌握度来自首次作答和实验，规划器会一直告诉你下一步。下面的全部内容仍作为资料库保留。' }} /></p>
        </div>
        <div className="col" style={{ gap: 8 }}>
          <Link href="/quest/" className="btn primary">▶ <T v={{ en: 'Open the quest map', zh: '打开任务地图' }} /></Link>
          <Link href="/review/" className="btn">🎯 <T v={{ en: 'Practice and review', zh: '练习与复习' }} /></Link>
        </div>
      </section>

      <section className="card pad-lg">
        <div className="eyebrow">🗺️ <T v={{ en: 'The library, in reading order', zh: '资料库（按阅读顺序）' }} /></div>
        <div className="grid g5" style={{ marginTop: 12 }}>
          {STEPS.map((st) => (
            <Link key={st.href} href={st.href} className="tile" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
              <span className="row" style={{ gap: 8 }}><span className="pill">{st.n}</span><b>{st.ico} <T v={st.t} /></b></span>
              <span className="small muted"><T v={st.d} /></span>
            </Link>
          ))}
        </div>
        <p className="tiny dim" style={{ marginTop: 10 }}><T v={{ en: `Also: ${useCases} use cases, an app connection map, a bilingual glossary, audio lessons, flashcards and an AI tutor.`, zh: `另有：${useCases} 个用例、应用关系图、双语术语表、音频课、抽认卡和 AI 导师。` }} /></p>
      </section>

      <section className="card pad-lg">
        <div className="eyebrow">🛠️ <T v={{ en: 'For real work', zh: '实战工具' }} /></div>
        <div className="grid g4" style={{ marginTop: 12 }}>
          {REAL_WORK.map((st) => (
            <Link key={st.href} href={st.href} className="tile" style={{ alignItems: 'flex-start', textAlign: 'left' }}>
              <b>{st.ico} <T v={st.t} /></b>
              <span className="small muted"><T v={st.d} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="card pad-lg">
        <div className="eyebrow">🏗️ <T v={{ en: 'Palantir in one picture', zh: '一张图看懂 Palantir' }} /></div>
        <p className="small muted" style={{ marginTop: 6 }}><T v={{ en: 'Think of a city. Data is the water and power arriving from outside (pipes and cables). The Ontology is the city map: every building, road and the rules for what you may do there. Applications are the shops and offices where people work. AIP is a team of tireless assistants who read the map and can file the paperwork for you, with a human signing off. Apollo is the construction crew that keeps every city up to date, even ones far off the grid.', zh: '把它想象成一座城市。数据是从外部输送进来的水和电（管道与电缆）；本体是城市地图：每栋建筑、每条道路，以及在那里可以做什么的规则；应用是人们工作的商店和办公室；AIP 是一群不知疲倦的助手，会读地图、替你填写文书，再由人签字确认；Apollo 则是施工队，让每座城市（哪怕远离电网）都保持最新。' }} /></p>
        <div className="col" style={{ gap: 8, marginTop: 12 }}>
          {LAYERS.map((l) => (
            <Link key={l.cat} href={`/apps/?cat=${l.cat}`} className="layer" style={{ ['--c' as string]: color(l.cat) }}>
              <b><T v={cats.find((c) => c.id === l.cat) ? { en: cats.find((c) => c.id === l.cat)!.en, zh: cats.find((c) => c.id === l.cat)!.zh } : l.t} /></b>
              <span className="small muted"><T v={l.t} /></span>
              <span className="tiny dim">{apps.filter((a) => a.category === l.cat).length} <T v={{ en: 'apps', zh: '个应用' }} /> →</span>
            </Link>
          ))}
          <div className="row tiny muted" style={{ gap: 6 }}>
            {['security', 'delivery', 'admin', 'devtools', 'analytics', 'model', 'platform'].map((c) => (
              <Link key={c} href={`/apps/?cat=${c}`} className="chip" style={{ borderColor: color(c) }}><T v={cats.find((x) => x.id === c) ?? { en: c, zh: c }} /></Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
