import React, { useState } from 'react';

type NodeId = 's1' | 's2' | 's3' | 's4' | 'critic' | 'contract';
type ViewFilter = 'all' | 'isolation' | 'entropy' | 'human';

interface NodeMeta {
  id: NodeId;
  tag: string;
  title: string;
  body: string;
  metricLabel: string;
  metricVal: string;
  owner: string;
  filters: ViewFilter[];
}

const NODES: Record<NodeId, NodeMeta> = {
  s1: {
    id: 's1',
    tag: 'STAGE 01 · 变量隔离',
    title: '01 问题与结构探索',
    body: 'AI 时代分层不是为了省画图时间，而是隔离认知噪音。用可交互灰模 + 真实内容提前验证核心路径、信息层级和极端边界状态，避免被“好看的皮肤”带偏评审方向。',
    metricLabel: '核心审查维度',
    metricVal: '任务步数 · 信息层级 · 状态完备性',
    owner: 'AI 生成多方案 + 人机架构评审',
    filters: ['all', 'isolation'],
  },
  s2: {
    id: 's2',
    tag: 'STAGE 02 · 审美发散',
    title: '02 视觉定调与发散',
    body: '当视觉本身就是核心问题（品牌感、高密度看板、情绪体验）时，用关键屏和风格切片并行发散，专注解决排版、留白、对比度与“去 AI 模板味”。',
    metricLabel: '核心审查维度',
    metricVal: '视觉锚点 · 品牌辨识 · 去 Slop',
    owner: 'Taste 模型发散 + 人类定调',
    filters: ['all', 'isolation'],
  },
  s3: {
    id: 's3',
    tag: 'STAGE 03 · 工程收敛',
    title: '03 系统化设计交付',
    body: '组件库只保工程下限。最优解是三层约束：底层 Tokens/组件白名单（硬校验）+ 中层布局组合与反模式（防满屏卡片堆砌）+ 顶层受控逃生舱（保留审美上限）。',
    metricLabel: '核心审查维度',
    metricVal: 'Token 命中率 · 反模式零违例',
    owner: 'AI 在契约约束下编码实现',
    filters: ['all', 'isolation', 'entropy'],
  },
  s4: {
    id: 's4',
    tag: 'STAGE 04 · 75→90+ 跃迁',
    title: '04 人类视觉化裁决',
    body: '以人为中心的设计最终逃不开人的审美直觉。当 Harness 清除低级杂音并隔离变量后，设计师聚焦主题、节奏与张力裁决，将作品从 75 分跃升到 90+ 分并反哺新锚点。',
    metricLabel: '核心审查维度',
    metricVal: '节奏感 · 呼吸感 · 情绪共鸣',
    owner: '人类设计师高杠杆裁决',
    filters: ['all', 'isolation', 'human'],
  },
  critic: {
    id: 'critic',
    tag: 'ENGINE 01 · 动态审查',
    title: 'Agent 动态交互审查引擎（Fresh-Context Critic）',
    body: '利用 Agent 可交互的新能力，用独立干净上下文跑真实用户任务（交互探针），分 Pass 单变量审查并用 Pairwise 对比替代绝对打分，防止 AI 丢失标准或自审放水。',
    metricLabel: '防失真机制',
    metricVal: '独立上下文 · 交互探针 · Pairwise',
    owner: '独立 Critic Agent 自动执行',
    filters: ['all', 'entropy', 'human'],
  },
  contract: {
    id: 'contract',
    tag: 'ENGINE 02 · 持续熵减',
    title: '对抗熵增：设计契约与回归门禁（Design Contract）',
    body: 'LLM 天生局部贪心、易制造熵增。将每轮通过评审的层级预算、路径上限和 90 分视觉锚点沉淀为持久化契约，每次加新功能/新页面先跑回归测试，阻断设计漂移。',
    metricLabel: '固化资产',
    metricVal: '结构预算 · 基线快照 · 回归规则',
    owner: 'Design Harness 自动化门禁',
    filters: ['all', 'entropy'],
  },
};

const TABS: { key: ViewFilter; label: string }[] = [
  { key: 'all', label: '全流程视角' },
  { key: 'isolation', label: '变量隔离视角' },
  { key: 'entropy', label: '熵减与审查闭环' },
  { key: 'human', label: '人机边界 (75→90+)' },
];

export const DesignHarnessDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<NodeId>('s1');
  const [filter, setFilter] = useState<ViewFilter>('all');

  const isDimmed = (id: NodeId) =>
    filter !== 'all' && !NODES[id].filters.includes(filter);

  const handleFilterChange = (next: ViewFilter) => {
    setFilter(next);
    if (next !== 'all' && !NODES[selectedId].filters.includes(next)) {
      const firstMatch = (Object.keys(NODES) as NodeId[]).find((k) =>
        NODES[k].filters.includes(next)
      );
      if (firstMatch) setSelectedId(firstMatch);
    }
  };

  const active = NODES[selectedId];

  const nodeClass = (id: NodeId) =>
    `cursor-pointer transition-opacity duration-200 ${isDimmed(id) ? 'opacity-25' : 'opacity-100'}`;

  const strokeColor = (id: NodeId, fallback = '#e6e2d8') =>
    selectedId === id ? '#b84a27' : fallback;

  const strokeWidth = (id: NodeId, fallback = 1.2) =>
    selectedId === id ? 2.2 : fallback;

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-950">
      {/* Header & View Switcher */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-3.5 dark:border-stone-800">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-orange-700 dark:text-orange-400">
            Interactive Architecture
          </div>
          <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100">
            AI Design Harness：分阶段标准与双闭环引擎
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="视角切换">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={filter === t.key}
              onClick={() => handleFilterChange(t.key)}
              className={`rounded-full px-3 py-1 text-xs transition ${
                filter === t.key
                  ? 'border border-orange-700 bg-orange-50 font-semibold text-orange-800 dark:border-orange-400 dark:bg-orange-950/60 dark:text-orange-300'
                  : 'border border-transparent bg-stone-100 text-stone-600 hover:text-stone-900 dark:bg-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive SVG Canvas */}
      <div className="w-full overflow-x-auto pb-1.5">
        <svg
          viewBox="0 0 960 342"
          className="block h-auto w-full min-w-[780px] select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <marker id="dh-arr-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7d7970" />
            </marker>
            <marker id="dh-arr-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#b84a27" />
            </marker>
            <marker id="dh-arr-sage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#2e6b52" />
            </marker>
          </defs>

          {/* Zone Indicators */}
          <rect x="16" y="6" width="668" height="24" rx="6" className="fill-stone-100 stroke-stone-300 dark:fill-stone-900 dark:stroke-stone-700" strokeWidth="1" strokeDasharray="4 3" />
          <text x="350" y="22" textAnchor="middle" fontSize="12" fontWeight="500" className="fill-stone-500 dark:fill-stone-400">
            0 → 75 分：AI + Harness 自动化熵减与保底区
          </text>

          <rect x="720" y="6" width="224" height="24" rx="6" fill="#f9ede8" stroke="#b84a27" strokeWidth="1.2" />
          <text x="832" y="22" textAnchor="middle" fontSize="12" fontWeight="600" fill="#b84a27">
            75 → 90+ 分：人类审美直觉裁决
          </text>

          {/* Connectors */}
          <path d="M 114 168 L 114 192 L 575 192 L 575 168" fill="none" stroke="#cfc9bc" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="342" y1="168" x2="342" y2="192" stroke="#cfc9bc" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="235" y1="192" x2="235" y2="216" stroke="#7d7970" strokeWidth="1.4" markerStart="url(#dh-arr-muted)" markerEnd="url(#dh-arr-muted)" />
          <rect x="165" y="194" width="140" height="18" rx="4" className="fill-white dark:fill-stone-950" />
          <text x="235" y="207" textAnchor="middle" fontSize="12" fill="#7d7970">动态交互校验与反馈</text>

          <line x1="212" y1="105" x2="241" y2="105" stroke="#7d7970" strokeWidth="1.5" markerEnd="url(#dh-arr-muted)" />
          <line x1="440" y1="105" x2="469" y2="105" stroke="#7d7970" strokeWidth="1.5" markerEnd="url(#dh-arr-muted)" />
          <line x1="682" y1="105" x2="717" y2="105" stroke="#b84a27" strokeWidth="1.8" markerEnd="url(#dh-arr-accent)" />

          <line x1="832" y1="168" x2="832" y2="215" stroke="#b84a27" strokeWidth="1.6" markerEnd="url(#dh-arr-accent)" />
          <rect x="778" y="182" width="108" height="18" rx="4" className="fill-white dark:fill-stone-950" />
          <text x="832" y="195" textAnchor="middle" fontSize="12" fontWeight="500" fill="#b84a27">沉淀 90+ 锚点</text>

          <line x1="620" y1="218" x2="620" y2="171" stroke="#2e6b52" strokeWidth="1.6" markerEnd="url(#dh-arr-sage)" />
          <rect x="564" y="182" width="112" height="18" rx="4" className="fill-white dark:fill-stone-950" />
          <text x="620" y="195" textAnchor="middle" fontSize="12" fontWeight="500" fill="#2e6b52">迭代回归门禁</text>

          <line x1="480" y1="276" x2="453" y2="276" stroke="#2e6b52" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#dh-arr-sage)" />

          {/* Stage 1 */}
          <g className={nodeClass('s1')} onClick={() => setSelectedId('s1')} role="button" tabIndex={0}>
            <rect x="16" y="42" width="196" height="126" rx="10" className="fill-white dark:fill-stone-900" stroke={strokeColor('s1')} strokeWidth={strokeWidth('s1')} />
            <rect x="16" y="42" width="196" height="4" rx="2" fill="#2f5278" />
            <text x="30" y="68" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">01 问题与结构探索</text>
            <text x="30" y="92" fontSize="12" className="fill-stone-600 dark:fill-stone-400">载体：可交互灰模 + 拟真数据</text>
            <text x="30" y="112" fontSize="12" className="fill-stone-600 dark:fill-stone-400">隔离：只评信息层级与路径</text>
            <text x="30" y="132" fontSize="12" className="fill-stone-600 dark:fill-stone-400">防坑：禁止过早精装干扰</text>
            <text x="30" y="155" fontSize="12" fontWeight="600" fill="#2f5278">变量 1 · 信息架构</text>
          </g>

          {/* Stage 2 */}
          <g className={nodeClass('s2')} onClick={() => setSelectedId('s2')} role="button" tabIndex={0}>
            <rect x="244" y="42" width="196" height="126" rx="10" className="fill-white dark:fill-stone-900" stroke={strokeColor('s2')} strokeWidth={strokeWidth('s2')} />
            <rect x="244" y="42" width="196" height="4" rx="2" fill="#996515" />
            <text x="258" y="68" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">02 视觉定调与发散</text>
            <text x="258" y="92" fontSize="12" className="fill-stone-600 dark:fill-stone-400">载体：关键屏与风格切片</text>
            <text x="258" y="112" fontSize="12" className="fill-stone-600 dark:fill-stone-400">隔离：只评气质、排版、留白</text>
            <text x="258" y="132" fontSize="12" className="fill-stone-600 dark:fill-stone-400">目标：消除 AI 模板味</text>
            <text x="258" y="155" fontSize="12" fontWeight="600" fill="#996515">变量 2 · 视觉基调</text>
          </g>

          {/* Stage 3 */}
          <g className={nodeClass('s3')} onClick={() => setSelectedId('s3')} role="button" tabIndex={0}>
            <rect x="472" y="42" width="210" height="126" rx="10" className="fill-white dark:fill-stone-900" stroke={strokeColor('s3')} strokeWidth={strokeWidth('s3')} />
            <rect x="472" y="42" width="210" height="4" rx="2" fill="#2e6b52" />
            <text x="486" y="68" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">03 系统化设计交付</text>
            <text x="486" y="92" fontSize="12" className="fill-stone-600 dark:fill-stone-400">硬约束：Tokens + 组件白名单</text>
            <text x="486" y="112" fontSize="12" className="fill-stone-600 dark:fill-stone-400">软约束：组合规则与反模式</text>
            <text x="486" y="132" fontSize="12" className="fill-stone-600 dark:fill-stone-400">保上限：受控定制逃生舱</text>
            <text x="486" y="155" fontSize="12" fontWeight="600" fill="#2e6b52">变量 3 · 三层工程约束</text>
          </g>

          {/* Stage 4 */}
          <g className={nodeClass('s4')} onClick={() => setSelectedId('s4')} role="button" tabIndex={0}>
            <rect x="720" y="42" width="224" height="126" rx="10" className="fill-white dark:fill-stone-900" stroke={strokeColor('s4', '#b84a27')} strokeWidth={strokeWidth('s4', 1.5)} />
            <rect x="720" y="42" width="224" height="4" rx="2" fill="#b84a27" />
            <text x="734" y="68" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">04 人类视觉化裁决</text>
            <text x="734" y="92" fontSize="12" className="fill-stone-600 dark:fill-stone-400">机制：隔离变量聚焦评审</text>
            <text x="734" y="112" fontSize="12" className="fill-stone-600 dark:fill-stone-400">直觉：主题、张力、呼吸感</text>
            <text x="734" y="132" fontSize="12" className="fill-stone-600 dark:fill-stone-400">价值：突破组件库审美上限</text>
            <text x="734" y="155" fontSize="12" fontWeight="600" fill="#b84a27">高杠杆 · 以人为中心</text>
          </g>

          {/* Engine 1: Critic */}
          <g className={nodeClass('critic')} onClick={() => setSelectedId('critic')} role="button" tabIndex={0}>
            <rect x="16" y="218" width="434" height="114" rx="10" className="fill-stone-50 dark:fill-stone-900" stroke={strokeColor('critic')} strokeWidth={strokeWidth('critic')} />
            <text x="32" y="244" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">Agent 动态交互审查引擎（Fresh-Context Critic）</text>
            <text x="32" y="270" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 上下文隔离：独立审查防放水</text>
            <text x="242" y="270" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 交互探针：实测路径步数与遮挡</text>
            <text x="32" y="292" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 单变量 Pass：每次只盯一维</text>
            <text x="242" y="292" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• Pairwise 对比：替代飘忽绝对分</text>
            <text x="32" y="316" fontSize="12" fontWeight="500" fill="#2f5278">解决 AI 审查“丢失目标与标准”，把主观感受转译为客观交互证据</text>
          </g>

          {/* Engine 2: Contract */}
          <g className={nodeClass('contract')} onClick={() => setSelectedId('contract')} role="button" tabIndex={0}>
            <rect x="480" y="218" width="464" height="114" rx="10" className="fill-stone-50 dark:fill-stone-900" stroke={strokeColor('contract')} strokeWidth={strokeWidth('contract')} />
            <text x="496" y="244" fontSize="13.5" fontWeight="600" className="fill-stone-900 dark:fill-stone-100">对抗熵增：设计契约与回归门禁（Design Contract）</text>
            <text x="496" y="270" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 结构预算：导航/焦点/路径上限</text>
            <text x="716" y="270" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 基线快照：锚定已通过视觉</text>
            <text x="496" y="292" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 增量回归：加新页先过设计门禁</text>
            <text x="716" y="292" fontSize="12" className="fill-stone-600 dark:fill-stone-400">• 持续熵减：阻断 LLM 局部退化</text>
            <text x="496" y="316" fontSize="12" fontWeight="500" fill="#2e6b52">把人的评审共识固化为持久资产，防止迭代时“一改就乱”</text>
          </g>
        </svg>
      </div>

      {/* Inspector Panel */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3.5 sm:grid-cols-[1fr_200px] dark:border-stone-800 dark:bg-stone-900">
        <div>
          <span className="mb-1.5 inline-block rounded-full bg-orange-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-orange-800 dark:bg-orange-950 dark:text-orange-300">
            {active.tag}
          </span>
          <div className="mb-1 text-sm font-semibold text-stone-900 dark:text-stone-100">
            {active.title}
          </div>
          <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
            {active.body}
          </p>
        </div>
        <div className="flex flex-col gap-2 border-t border-stone-200 pt-2.5 text-xs text-stone-500 sm:border-l sm:border-t-0 sm:pl-3.5 sm:pt-0 dark:border-stone-800 dark:text-stone-400">
          <div>
            <strong className="block text-stone-800 dark:text-stone-200">{active.metricLabel}</strong>
            <span>{active.metricVal}</span>
          </div>
          <div>
            <strong className="block text-stone-800 dark:text-stone-200">主导角色</strong>
            <span>{active.owner}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignHarnessDiagram;
