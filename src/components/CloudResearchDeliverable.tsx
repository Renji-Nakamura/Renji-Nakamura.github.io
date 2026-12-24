import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, Bot, CheckCircle2, Clock, Cpu, FileCheck, GitBranch,
  Layers, Lightbulb, ShieldCheck, Workflow
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import DecryptedText from '@/components/DecryptedText';
import { playTerminalBeep } from '@/lib/mfp/useTerminalSound';

const architecture = [
  {
    icon: Bot,
    title: 'Antigravity Remote',
    role: 'Control / Orchestration',
    description: '実験コードの準備、ジョブ投入、状態確認、成果物の取得・検証を担うリモートエージェント。'
  },
  {
    icon: GitBranch,
    title: 'GitHub',
    role: 'Persistent Code / Identity',
    description: '実験コードと検証対象のバージョンを管理し、異なる実行環境から同じコードを参照できるようにする。'
  },
  {
    icon: Cpu,
    title: 'Google Colab GPU',
    role: 'Compute / Execution',
    description: 'GPUを必要とする実験を実行し、計算処理とエージェントの稼働環境を分離する。'
  }
];

const lifecycle = [
  { title: '実験仕様の固定', description: '目的、仮説、評価基準を定義し、対象コードをコミットで特定する。' },
  { title: '非同期ジョブ投入', description: 'リモートエージェントからGPU実行環境へ実験を投入する。' },
  { title: '状態確認と再接続', description: '別のリモートセッションからもジョブの状態を取得する。' },
  { title: '成果物の回収', description: '実験結果を取得し、期待された実行条件と成果物の整合性を確認する。' },
  { title: '評価・次の実験', description: '測定値と評価基準を比較し、採用・不採用や追加検証の方針を判断する。' }
];

const validations = [
  { title: 'CPU・GPU実行の接続検証', description: 'リモート環境からサンプル実験を実行し、GPUを含む実行経路を確認。' },
  { title: 'T4 GPUジョブの非同期実行', description: '小規模な検証用ワークロードを非同期に実行する経路を確認。' },
  { title: '別セッションからの状態取得', description: '実験投入時とは異なるRemote環境からジョブの状態を取得。' },
  { title: 'コード同一性と結果の独立照合', description: 'コミット・コードの一致確認と、回収結果の期待値との照合を実施。' }
];

export default function CloudResearchDeliverable() {
  return (
    <section id="deliverable" className="bg-background pt-4 pb-32 transition-colors" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="max-w-4xl mb-16">
          <motion.div layoutId="project-category-cloud-research" className="mb-4 inline-block">
            <Badge variant="secondary" className="space-x-2 py-1 px-3 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
              <span>研究開発基盤 / 構築中</span>
            </Badge>
          </motion.div>
          <motion.h2
            layoutId="project-title-cloud-research"
            className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4 break-words"
          >
            <DecryptedText duration={1400} delay={150}>Cloud Research Infrastructure</DecryptedText>
          </motion.h2>
          <p className="text-lg text-muted-foreground font-normal leading-relaxed mb-6">
            AIエージェントによる研究実験を、ローカルPCに依存しないクラウド環境で実行するための基盤を構築しています。
            Antigravity Remoteを実験の制御側、Google Colab GPUを計算側に分離し、GitHubを通じて実験コードを管理。
            非同期実行、別セッションからの状態取得、成果物の回収と検証を段階的に確認しています。
          </p>
          <div className="flex flex-wrap gap-2">
            {['Antigravity Remote', 'Google Colab GPU', 'GitHub', 'Python', 'Async Execution'].map(tech => (
              <Badge key={tech} variant="outline" className="rounded-full px-3 py-1 text-xs">{tech}</Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          <Card className="p-7 md:p-8 bg-secondary/50 rounded-2xl border-border/60">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb size={20} className="text-indigo-500" />
              <h3 className="text-lg font-bold text-foreground">背景と課題</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AIによる仮説立案・実装が高速化しても、実験の開始、ログ取得、結果の受け渡しを人間が毎回担う場合、
              手動操作やローカル計算環境の利用状況が実験サイクルの制約になります。
            </p>
          </Card>
          <Card className="p-7 md:p-8 bg-secondary/50 rounded-2xl border-border/60">
            <div className="flex items-center gap-2 mb-4">
              <Layers size={20} className="text-indigo-500" />
              <h3 className="text-lg font-bold text-foreground">設計方針</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              実験を管理する環境と計算を行う環境を分離します。実行の自動化と、研究方針・仮説・評価基準を決定する
              プロセスを区別し、実験結果を確認して次の判断につなげることを重視しています。
            </p>
          </Card>
        </div>

        <div className="mb-24">
          <div className="flex items-center gap-2 mb-8">
            <Workflow size={20} className="text-indigo-500" />
            <h3 className="text-xl font-bold text-foreground">システムアーキテクチャ</h3>
          </div>
          <div className="bg-secondary p-5 sm:p-8 md:p-10 rounded-3xl border border-border/60">
            <Card className="max-w-2xl mx-auto p-5 rounded-2xl bg-card border-border/60 text-center">
              <div className="text-xs font-semibold tracking-wider text-indigo-600 mb-2">Research Direction</div>
              <h4 className="font-bold text-foreground">人間 ＋ 分析用AI</h4>
              <p className="text-xs leading-relaxed text-muted-foreground mt-2">研究方針・仮説・実験仕様・評価基準の決定</p>
            </Card>
            <div className="flex justify-center py-3 text-muted-foreground/60"><ArrowDown size={20} /></div>

            <div className="grid grid-cols-1 gap-3">
              <Card className="p-5 sm:p-6 rounded-2xl shadow-apple bg-card border-border/60 border-t-4 border-t-indigo-500 max-w-2xl w-full mx-auto">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                    <Bot size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 mb-1">{architecture[0].role}</p>
                    <h4 className="text-lg font-bold text-foreground">{architecture[0].title}</h4>
                    <p className="text-sm leading-relaxed text-muted-foreground mt-2">{architecture[0].description}</p>
                  </div>
                </div>
              </Card>

              <div className="hidden md:grid grid-cols-2 text-muted-foreground/60 text-xs text-center">
                <div className="flex flex-col items-center"><ArrowDown size={18} /><span>参照・保存</span></div>
                <div className="flex flex-col items-center"><ArrowDown size={18} /><span>ジョブ投入・回収</span></div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {architecture.slice(1).map(({ icon: Icon, title, role, description }) => (
                  <div key={title} className="flex flex-col gap-2">
                    <div className="md:hidden flex justify-center text-muted-foreground/60"><ArrowDown size={18} /></div>
                    <Card className="h-full p-5 sm:p-6 rounded-2xl bg-card border-border/60">
                      <Icon size={22} className="text-indigo-500 mb-4" />
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">{role}</p>
                      <h4 className="font-bold text-foreground mb-2">{title}</h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                    </Card>
                  </div>
                ))}
              </div>

              <Card className="rounded-2xl p-4 mt-2 bg-card border-border/60">
                <div className="flex items-start gap-2 text-emerald-600">
                  <FileCheck size={18} className="shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-foreground">結果回収と独立した検証</h4>
                    <p className="text-xs leading-relaxed text-muted-foreground mt-1">実験コードの同一性と結果の整合性を確認し、研究側の判断に戻す。</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">設計・検証中の構成。研究の意思決定まで含めた完全自動化は現時点の達成範囲ではありません。</p>
        </div>

        <div className="mb-24">
          <div className="flex items-center gap-2 mb-8">
            <GitBranch size={20} className="text-indigo-500" />
            <h3 className="text-xl font-bold text-foreground">実験ライフサイクル</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {lifecycle.map((step, index) => (
              <Card key={step.title} className="relative rounded-2xl p-5 bg-secondary/50 border-border/60">
                <div className="text-xs font-mono font-semibold text-indigo-600 mb-3">0{index + 1}</div>
                <h4 className="text-sm font-bold text-foreground mb-2">{step.title}</h4>
                <p className="text-xs leading-relaxed text-muted-foreground">{step.description}</p>
                {index < lifecycle.length - 1 && <ArrowRight size={14} className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-muted-foreground/60 z-10" />}
              </Card>
            ))}
          </div>
        </div>

        <div className="mb-24">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck size={20} className="text-indigo-500" />
            <h3 className="text-xl font-bold text-foreground">現在までの検証状況</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-3xl">
            2026年12月時点の基盤構築・接続検証です。小規模な検証用ワークロードで確認した範囲を示しています。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {validations.map(item => (
              <Card key={item.title} className="p-5 sm:p-6 rounded-2xl bg-card border-border/60">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 size={17} className="text-emerald-500 shrink-0" />
                  <span className="text-xs font-semibold text-emerald-700">確認済み</span>
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            ))}
          </div>
          <Card className="p-6 rounded-2xl mt-4 bg-secondary/50 border-border/60">
            <div className="flex items-center gap-2 mb-3">
              <Clock size={17} className="text-indigo-500" />
              <h4 className="font-bold text-foreground">今後の検証</h4>
            </div>
            <ul className="list-disc pl-5 text-sm leading-relaxed text-muted-foreground space-y-2">
              <li>実験ジョブ管理・結果回収フローの統合と自動化</li>
              <li>大規模な成果物の永続化・転送方法の検討</li>
              <li>複数実験の管理、高負荷時や失敗時の復旧・再現性の検証</li>
            </ul>
          </Card>
        </div>

        <div className="border-t border-border/60 pt-10">
          <h3 className="text-xl font-bold text-foreground mb-4">MetalGroundからの発展</h3>
          <p className="text-sm leading-relaxed text-muted-foreground mb-6 max-w-3xl">
            以前の個人研究MetalGroundでは、AIが生成した実験コードの実行と結果の中継を人間が担っていました。
            その経験を踏まえ、今回は計算環境の分離・実験状態の管理・結果の回収と検証を仕組み化することに取り組んでいます。
          </p>
          <Link
            to="/project/metalground"
            onClick={() => playTerminalBeep()}
            className="inline-flex items-center gap-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
          >
            MetalGroundの詳細を見る <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
