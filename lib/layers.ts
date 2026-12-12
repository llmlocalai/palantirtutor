// The build stack: where each app sits in the order a Palantir builder works, from platform to shipping.
import type { Bi, Layer } from './types';

export interface LayerDef { id: Layer; icon: string; name: Bi; job: Bi }

export const LAYERS: LayerDef[] = [
  { id: 'foundation', icon: '🏛️', name: { en: 'Foundation', zh: '平台基础' }, job: { en: 'The platform itself: where everything lives and runs', zh: '平台本身：一切资源存放与运行之处' } },
  { id: 'connect', icon: '🔌', name: { en: 'Connect', zh: '接入' }, job: { en: 'Bring source data in', zh: '把源数据接进来' } },
  { id: 'transform', icon: '🧪', name: { en: 'Transform', zh: '加工' }, job: { en: 'Clean, join and check it', zh: '清洗、关联与校验' } },
  { id: 'ontology', icon: '🧬', name: { en: 'Ontology', zh: '本体' }, job: { en: 'Model the business as objects and links (the nouns)', zh: '把业务建模为对象与链接（名词）' } },
  { id: 'logic', icon: '⚙️', name: { en: 'Logic', zh: '逻辑' }, job: { en: 'Actions, functions and rules (the verbs)', zh: '动作、函数与规则（动词）' } },
  { id: 'models', icon: '📈', name: { en: 'Models', zh: '模型' }, job: { en: 'Train, evaluate and serve ML models', zh: '训练、评估与部署机器学习模型' } },
  { id: 'ai', icon: '✨', name: { en: 'AI', zh: 'AI' }, job: { en: 'LLMs and agents that reason and act on the Ontology', zh: '在本体上推理并行动的大模型与智能体' } },
  { id: 'apps', icon: '🖥️', name: { en: 'Apps', zh: '应用' }, job: { en: 'Screens where people decide and act', zh: '人们决策与行动的界面' } },
  { id: 'analytics', icon: '📊', name: { en: 'Analyze', zh: '分析' }, job: { en: 'Explore, chart and report', zh: '探索、作图与报告' } },
  { id: 'devtools', icon: '💻', name: { en: 'Pro-code', zh: '专业代码' }, job: { en: 'Build with code, SDKs and IDEs', zh: '用代码、SDK 与 IDE 构建' } },
  { id: 'govern', icon: '🛡️', name: { en: 'Govern', zh: '治理' }, job: { en: 'Secure, audit and comply', zh: '安全、审计与合规' } },
  { id: 'ship', icon: '🚀', name: { en: 'Ship & run', zh: '发布与运维' }, job: { en: 'Release, monitor and administer', zh: '发布、监控与管理' } },
];

export const layerOf = (id?: Layer) => LAYERS.find((l) => l.id === id);
