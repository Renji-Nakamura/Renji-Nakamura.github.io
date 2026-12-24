import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowDownUp, Bot, CheckCircle2, Clock, Cloud, Cpu, Database,
  FileCheck, GitBranch, HardDrive, Layers, Lightbulb, ShieldCheck, Workflow
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DecryptedText from '@/components/DecryptedText';
import { playTerminalBeep } from '@/lib/mfp/useTerminalSound';

type Status = 'verified' | 'partial' | 'planned';
const statuses = {
  verified: { label: '実環境検証済み', className: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  partial: { label: '部分検証済み', className: 'text-amber-700 bg-amber-50 border-amber-200' },
  planned: { label: '構想・実装予定', className: 'text-slate-600 bg-slate-50 border-slate-200' }
};

function StatusBadge({ status }: { status: Status }) {
  return <span className={'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold leading-4 ' + statuses[status].className}>{statuses[status].label}</span>;
}

function SectionHeading({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <Icon size={20} className="text-indigo-500 shrink-0" />
      <h3 className="text-xl font-bold text-foreground">{children}</h3>
    </div>
  );
}

function ArchitectureNode({ icon: Icon, name, role, status, children }: {
  icon: LucideIcon; name: string; role: string; status: Status; children: ReactNode;
}) {
  return (
    <Card className={'h-full min-w-0 rounded-2xl p-4 sm:p-5 bg-card ' + (status === 'planned' ? 'border-dashed border-slate-300' : 'border-border/60')}>
      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
        <Icon size={21} className={status === 'planned' ? 'text-slate-500' : 'text-indigo-500'} />
        <StatusBadge status={status} />
      </div>
      <p className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground mb-1">{role}</p>
      <h4 className="font-bold text-foreground break-words">{name}</h4>
      <div className="text-xs leading-relaxed text-muted-foreground mt-2">{children}</div>
    </Card>
  );
}

function Connector({ children }: { children: ReactNode }) {
  return <div className="flex flex-col items-center text-center py-2.5 gap-1 text-xs text-muted-foreground"><ArrowDownUp size={16} className="text-indigo-400" />{children}</div>;
}

function Architecture({ full }: { full: boolean }) {
  return (
    <div className="bg-secondary/50 border border-border/60 rounded-3xl p-3 sm:p-6 md:p-8">
      {full && <>
        <div className="max-w-xl mx-auto rounded-2xl bg-white border border-dashed border-slate-300 p-4 text-center">
          <div className="flex justify-center mb-2"><StatusBadge status="planned" /></div>
          <h4 className="font-bold text-sm">人間 ＋ ChatGPT</h4>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">研究目的・制約・重要判断 / 独立した仮説レビュー</p>
        </div>
        <Connector>方針・外部レビュー / 研究報告</Connector>
      </>}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-stretch gap-2 md:gap-3">
        <ArchitectureNode icon={Bot} name="Antigravity Remote" role="Research Agent · Gemini" status="partial">
          {full
            ? 'AGENTS.md と Skills に従い、仮説・実験仕様の策定、コード実装、結果分析、動的Phase管理を担う研究遂行主体。'
            : '実験コードの取得・同一性確認、非同期ジョブ投入、別セッションでの状態・結果取得。'}
        </ArchitectureNode>
        <div className="flex flex-col justify-center items-center text-[10px] text-muted-foreground text-center gap-1 md:max-w-[85px]">
          <ArrowDownUp size={16} className="text-indigo-400 md:rotate-90" />
          <span>コード参照{full && '・研究状態保存'}</span>
        </div>
        <ArchitectureNode icon={GitBranch} name="GitHub" role="Research Memory" status={full ? 'partial' : 'verified'}>
          {full ? 'コード、実験定義、研究状態、判断・変更履歴を保持。会話の外に研究の記憶を残す。研究状態管理は構築予定。' : 'Commit SHAで実験コードの版を特定。別のRemote環境でも同じコードを参照し、SHA256を照合。'}
        </ArchitectureNode>
      </div>
      <Connector>Remote ↔ Cloudflare：ジョブ投入 / 状態・結果取得</Connector>
      <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 min-w-0">
            <Cloud size={22} className="text-indigo-600 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">Experiment Control Plane</p>
              <h4 className="text-lg font-bold text-foreground">Cloudflare</h4>
            </div>
          </div>
          <StatusBadge status="partial" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {[
            { icon: ShieldCheck, title: 'Workers', text: '認証・実験受付・実行制御' },
            { icon: Database, title: 'D1', text: '永続的なジョブ状態・実行履歴・復旧情報' },
            { icon: Clock, title: 'Cron', text: '定期実行・進捗確認・結果回収と解放' }
          ].map(({icon: Icon, title, text}) => (
            <div key={title} className="bg-white rounded-xl border border-indigo-100 p-3 min-w-0">
              <Icon size={17} className="text-indigo-500 mb-2" />
              <div className="font-semibold text-sm">{title}</div>
              <p className="text-xs leading-relaxed text-muted-foreground mt-1">{text}</p>
            </div>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-indigo-800 mt-3">エージェントのセッションと実験実行を切り離す中核。非同期ジョブの主要経路を実証済み。</p>
      </div>
      <Connector>Cloudflare ↔ Colab：起動・状態確認・回収 / 解放</Connector>
      <div className={full ? 'grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-2 items-stretch' : ''}>
        <ArchitectureNode icon={Cpu} name="Google Colab" role="Compute · CPU / GPU" status="verified">
          CPU・T4 GPUでの実行を確認。GPUでのサンプル実験を非同期に実行し、別のRemote環境から結果を取得。
        </ArchitectureNode>
        {full && <>
          <div className="flex flex-col justify-center items-center text-[10px] text-muted-foreground text-center gap-1 md:max-w-[85px]">
            <ArrowDownUp size={16} className="text-slate-400 md:rotate-90" />
            <span>データ・成果物<br />接続検討中</span>
          </div>
          <ArchitectureNode icon={HardDrive} name="Google Drive" role="Artifact Storage" status="planned">
            データセット・中間生成物・大規模な成果物の保管先。Colabとの直接転送方法は検討中。
          </ArchitectureNode>
        </>}
      </div>
      {full && <div className="mt-3 rounded-xl border border-dashed border-slate-300 p-3 text-xs text-muted-foreground leading-relaxed">
        <strong className="text-foreground">計算資源の拡張候補：</strong> Modalなどの別バックエンドへの置換も想定。採用は未決定。
      </div>}
    </div>
  );
}

const lifecycle = [
  { title: '実験仕様を固定', role: 'Remote / GitHub', description: '仮説・評価条件を定義し、Commit SHA・SHA256で対象コードを特定。' },
  { title: '非同期で受付', role: 'Workers / D1', description: '認証付きで投入し、ジョブ情報を永続化。Job IDを返す。' },
  { title: 'GPU実行を制御', role: 'Cron / Colab', description: '実行権を確保し、GPUランタイムを起動。セッションと独立して状態を管理。' },
  { title: '回収・終了処理', role: 'Workers / D1', description: '実行結果を回収し、終端状態を記録。計算リソースの解放を管理。' },
  { title: '別セッションで検証', role: 'Remote / GitHub', description: 'Job IDで結果を取得し、コードの版・期待値と独立に照合する。' }
];

const validations = [
  { title: 'CPU・GPU実行の接続検証', description: 'リモート環境からCPUとGPUのサンプル実験を実行し、計算経路を確認。' },
  { title: 'T4 GPUジョブの非同期実行', description: '検証用ワークロードで、エージェントのセッションとGPU実行を分離した主要経路を確認。' },
  { title: '別のRemote環境からの回収', description: '投入時とは異なるRemote環境からジョブ状態と結果を取得。' },
  { title: 'コード同一性・結果の独立照合', description: 'Commit SHAとSHA256の一致を確認し、取得した結果を独立に計算した期待値と照合。' }
];

function PhaseTree() {
  const phases = [
    { root: 'P1', label: '初期仮説 A', children: ['P1.1'], discovered: false },
    { root: 'P2', label: '初期仮説 B', children: ['P2.1', 'P2.2'], discovered: false },
    { root: 'P3', label: '初期仮説 C', children: [], discovered: false },
    { root: 'P4', label: '途中で発見した仮説', children: ['P4.1'], discovered: true },
  ];
  return (
    <div className="bg-secondary/50 rounded-2xl p-4 sm:p-5 border border-border/60">
      <div className="text-center mb-3"><span className="inline-block bg-white border border-border/60 text-sm font-semibold rounded-lg px-4 py-2">研究目的</span></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {phases.map(phase => (
          <div key={phase.root} className="min-w-0 flex flex-col items-center">
            <ArrowDown size={14} className="text-muted-foreground/50 mb-2" />
            <div className={'w-full rounded-xl border p-3 text-center ' + (phase.discovered ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-border/60')}>
              <p className="font-mono text-sm font-bold text-indigo-700">{phase.root}</p>
              <p className="text-xs text-muted-foreground leading-relaxed mt-1">{phase.label}</p>
            </div>
            {phase.children.length > 0 && <>
              <ArrowDown size={14} className="text-muted-foreground/50 my-2" />
              <div className="flex flex-wrap justify-center gap-1">
                {phase.children.map(child => <span key={child} className="rounded-lg border border-border/60 bg-white py-1.5 px-2 text-xs font-mono text-foreground">{child}</span>)}
              </div>
            </>}
          </div>
        ))}
      </div>
      <div className="border-t border-border/60 mt-5 pt-4">
        <p className="text-xs font-semibold text-foreground mb-2">実行順序の例</p>
        <div className="flex flex-wrap gap-1.5 items-center">
          {['P1', 'P1.1', 'P2', 'P4', 'P4.1', 'P2.2', 'P3'].map((id, i) => (
            <div key={id} className="flex items-center gap-1.5">
              {i > 0 && <ArrowRight size={12} className="text-muted-foreground/60" />}
              <span className={'text-[11px] font-mono px-2 py-1 rounded-md border ' + (id.startsWith('P4') ? 'text-indigo-700 border-indigo-200 bg-indigo-50' : 'bg-white border-border/60')}>{id}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3 leading-relaxed">仮説の識別子と実行順を分離。派生関係・検証根拠を記録し、新しい仮説を探索して元の計画へ戻れるようにする構想。</p>
      </div>
    </div>
  );
}

export default function CloudResearchDeliverable() {
  return (
    <section id="deliverable" className="bg-background pt-4 pb-32 transition-colors" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-12">
          <motion.div layoutId="project-category-cloud-research" className="mb-4 inline-block">
            <Badge variant="secondary" className="space-x-2 py-1 px-3 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
              <span>研究開発基盤 / 構築中</span>
            </Badge>
          </motion.div>
          <motion.h2 layoutId="project-title-cloud-research" className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 break-words">
            <DecryptedText duration={1400} delay={150}>Cloud Research Infrastructure</DecryptedText>
          </motion.h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            研究を遂行するAI、計算資源、研究の記憶を分離し、PCの電源状態や個々の会話に依存しない実験基盤を構築しています。
            Antigravity Remoteを研究遂行主体、Cloudflareを実験制御層、Google Colabを計算資源、GitHubをコード・研究状態の管理基盤とする設計です。
            現在は非同期GPU実験と別のRemote環境からの結果回収・検証まで主要経路を実証しています。
          </p>
          <div className="flex flex-wrap gap-2">
            {['Antigravity Remote', 'Cloudflare Workers / D1 / Cron', 'Google Colab GPU', 'GitHub', 'Python'].map(tech => (
              <Badge key={tech} variant="outline" className="rounded-full px-3 py-1 text-xs whitespace-normal">{tech}</Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          <Card className="p-5 md:p-7 bg-secondary/50 rounded-2xl border-border/60">
            <div className="flex items-center gap-2 mb-3"><Lightbulb size={20} className="text-indigo-500 shrink-0" /><h3 className="font-bold">背景と課題</h3></div>
            <p className="text-sm text-muted-foreground leading-relaxed">AIによる仮説立案・実装が高速化しても、GPU確保、コード実行、ログ・結果の受け渡しを人間が繰り返すと、研究サイクルは手動操作やPCの利用状況に制約されます。</p>
          </Card>
          <Card className="p-5 md:p-7 bg-secondary/50 rounded-2xl border-border/60">
            <div className="flex items-center gap-2 mb-3"><Layers size={20} className="text-indigo-500 shrink-0" /><h3 className="font-bold">設計方針</h3></div>
            <p className="text-sm text-muted-foreground leading-relaxed">研究の知能、実験制御、計算資源、研究の記憶を独立させます。実行の自動化を進めながら、人間や独立したAIによる仮説の批判・検証と重要な意思決定を残す設計です。</p>
          </Card>
        </div>

        <div className="mb-20">
          <SectionHeading icon={Workflow}>システムアーキテクチャ</SectionHeading>
          <Tabs defaultValue="current">
            <TabsList className="mb-3 w-full sm:w-auto">
              <TabsTrigger value="current" className="flex-1 sm:flex-none px-3 sm:px-5">現在の到達点</TabsTrigger>
              <TabsTrigger value="target" className="flex-1 sm:flex-none px-3 sm:px-5">最終構想</TabsTrigger>
            </TabsList>
            <TabsContent value="current">
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">2026年12月時点。非同期実験実行の主要経路を中心とした構成です。各サービスの責務は設計上の役割も含みます。</p>
              <Architecture full={false} />
            </TabsContent>
            <TabsContent value="target">
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">研究状態の永続化と自律研究ループまで含めた将来構成。計算資源やエージェントを置き換えても蓄積された研究成果を維持することを目指します。</p>
              <Architecture full />
            </TabsContent>
          </Tabs>
          <div className="flex flex-wrap gap-2 mt-3 items-center" aria-label="検証状況の凡例">
            <StatusBadge status="verified" /><StatusBadge status="partial" /><StatusBadge status="planned" />
            <span className="text-[11px] text-muted-foreground">検証状況は機能ごとの到達範囲を示します。</span>
          </div>
        </div>

        <div className="mb-20">
          <SectionHeading icon={GitBranch}>非同期実験のライフサイクル</SectionHeading>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">設計上の実行フロー。投入側の接続が切れても、ジョブの管理を独立させ、次のセッションから結果にアクセスできる形にします。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {lifecycle.map((step, index) => (
              <Card key={step.title} className="relative rounded-2xl p-4 bg-secondary/50 border-border/60">
                <div className="text-[10px] font-mono font-semibold text-indigo-600 mb-2">{step.role}</div>
                <h4 className="text-sm font-bold text-foreground mb-2">{index + 1}. {step.title}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">{step.description}</p>
                {index < lifecycle.length - 1 && <ArrowRight size={14} className="hidden lg:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-muted-foreground/60 z-10" />}
              </Card>
            ))}
          </div>
          <div className="mt-4 flex items-start gap-3 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-100">
            <FileCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-emerald-900">小規模T4実験で非同期実行、別Remote環境からの状態・結果取得、コード同一性と期待値の照合を確認しました。長時間・高負荷の運用や全障害経路は未検証です。</p>
          </div>
        </div>

        <div className="mb-20">
          <SectionHeading icon={ShieldCheck}>現在までの検証状況</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {validations.map(item => (
              <Card key={item.title} className="p-5 rounded-2xl bg-card border-border/60">
                <div className="flex items-center gap-2 mb-3"><CheckCircle2 size={17} className="text-emerald-500 shrink-0" /><span className="text-xs font-semibold text-emerald-700">確認済み</span></div>
                <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <SectionHeading icon={Bot}>自律研究エージェントの設計</SectionHeading>
          <div className="mb-4"><StatusBadge status="planned" /></div>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">研究方法論をエージェントの会話履歴から切り離し、AGENTS.mdとSkillsに明文化する構想です。仮説に対する反証と外部レビューを取り込み、単に実験数を増やすのではなく、研究上の判断の質を高めることを目指します。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Card className="bg-secondary/50 rounded-2xl p-5 border-border/60">
              <h4 className="font-bold mb-2">AGENTS.md · 研究原則</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">前提の疑い、代替仮説、測定の妥当性、反証可能性、自己正当化・局所最適の回避、停止基準を定義。</p>
            </Card>
            <Card className="bg-secondary/50 rounded-2xl p-5 border-border/60">
              <h4 className="font-bold mb-2">Skills · 研究方法論</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">研究計画、実験設計・事前登録、実行、統計・結果分析、批判的レビュー、記録・引き継ぎを手順として管理。</p>
            </Card>
          </div>
          <h4 className="font-bold mb-3">動的Phase管理</h4>
          <PhaseTree />
        </div>

        <div className="mb-20">
          <SectionHeading icon={Database}>研究状態と成果物の永続化</SectionHeading>
          <p className="text-sm text-muted-foreground mb-5 leading-relaxed">記録の性質に応じて保存先を分け、研究結果と実行条件の対応を維持する設計です。</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <ArchitectureNode icon={GitBranch} name="GitHub" role="Code / Research State" status="partial">実験定義・コード・判断履歴・Phase・引き継ぎ。コード管理は確認済み、研究状態の本格的な管理は今後。</ArchitectureNode>
            <ArchitectureNode icon={Database} name="Cloudflare D1" role="Job State" status="partial">ジョブ状態・実行履歴・復旧情報・成果物参照。並行実行時や障害時の堅牢性は今後の検証対象。</ArchitectureNode>
            <ArchitectureNode icon={HardDrive} name="Google Drive" role="Large Artifacts" status="planned">データセット、キャッシュ、中間生成物、成果物を保存。転送方式・再利用条件を検討。</ArchitectureNode>
          </div>
          <Card className="p-5 rounded-2xl border-border/60 bg-card">
            <h4 className="font-bold text-sm mb-3">実験の追跡可能性</h4>
            <div className="flex flex-wrap gap-1.5 items-center">
              {['Research ID', 'Phase ID', 'Experiment ID', 'Run ID', 'Job ID'].map((id, i) => <div key={id} className="flex items-center gap-1.5">{i > 0 && <ArrowRight size={12} className="text-muted-foreground/60" />}<span className="rounded-lg border border-border/60 bg-secondary/50 px-2.5 py-1 text-xs font-mono">{id}</span></div>)}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">{['Commit SHA', 'SHA256', 'Artifact / File ID'].map(id => <span key={id} className="rounded-md bg-indigo-50 text-indigo-700 px-2 py-1 text-xs font-mono">{id}</span>)}</div>
            <p className="text-xs text-muted-foreground leading-relaxed mt-3">仮説・条件・試行・ジョブ・使用コード・成果物を関連付ける識別子設計。将来的には中間生成物を再利用し、条件変更時に影響する段階以降のみを再計算する仕組みを目指す。</p>
          </Card>
        </div>

        <div className="mb-20">
          <SectionHeading icon={Clock}>セッション切断からの研究再開</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            {[
              { title: 'チェックポイント', description: '実験投入前・結果回収後・方針変更時に状態を保存する設計。' },
              { title: '独立した実行管理', description: 'Remoteの終了後も、投入済みの実験を制御層で管理する。' },
              { title: '新規セッションで再開', description: '保存状態と未回収ジョブを確認し、結果取得・分析・次の実験へ進む構想。' }
            ].map((item, i) => <Card key={item.title} className="p-5 bg-secondary/50 rounded-2xl border-border/60"><h4 className="font-bold text-sm mb-2">{i + 1}. {item.title}</h4><p className="text-xs leading-relaxed text-muted-foreground">{item.description}</p></Card>)}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">別Remote環境からのジョブ状態・結果取得は実環境で確認済みです。研究全体のチェックポイント復旧や、AIの利用枠回復後の自動再起動は未検証です。</p>
          <Card className="p-5 sm:p-6 rounded-2xl mt-6 bg-secondary/50 border-border/60">
            <h4 className="font-bold mb-3">今後の検証</h4>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-muted-foreground space-y-2">
              <li>長時間・高負荷実験と複数ジョブ、失敗・終了時のリソース解放と復旧</li>
              <li>大規模成果物の永続化、再利用、実験条件と成果物の追跡</li>
              <li>研究状態のチェックポイント、動的Phase管理、研究ループの統合</li>
            </ul>
          </Card>
        </div>

        <div className="border-t border-border/60 pt-10">
          <h3 className="text-xl font-bold text-foreground mb-4">MetalGroundからの発展</h3>
          <p className="text-sm leading-relaxed text-muted-foreground mb-6 max-w-3xl">
            以前の個人研究MetalGroundでは、AIが生成した実験コードの実行と結果の中継を人間が担っていました。
            その経験を踏まえ、現在は研究の判断と計算の実行を切り離し、実験状態の永続化・回収・検証を仕組み化することに取り組んでいます。
            AI駆動で開発・検証を進め、実験条件と結果の妥当性を確認しています。
          </p>
          <Link to="/project/metalground" onClick={() => playTerminalBeep()} className="inline-flex items-center gap-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
            MetalGroundの詳細を見る <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
