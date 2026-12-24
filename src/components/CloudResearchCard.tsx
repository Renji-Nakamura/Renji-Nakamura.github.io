import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Cloud, Cpu, GitBranch, Workflow } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import DecryptedText from '@/components/DecryptedText';

export default function CloudResearchCard() {
  return (
    <Link to="/project/cloud-research" className="block group cursor-pointer outline-none h-full">
      <motion.div
        layoutId="project-card-cloud-research"
        style={{ backgroundColor: '#ffffff' }}
        className="bg-card border border-border/60 rounded-3xl p-8 md:p-10 shadow-apple hover:shadow-apple-hover transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-full min-h-[420px]"
      >
        <div className="flex justify-between items-start gap-2 relative z-10 min-h-[110px]">
          <div className="min-w-0">
            <motion.div layoutId="project-category-cloud-research" className="mb-4 inline-block">
              <Badge variant="secondary" className="space-x-2 py-1 px-3 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
                <span>研究開発基盤 / 構築中</span>
              </Badge>
            </motion.div>
            <motion.h3
              layoutId="project-title-cloud-research"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground group-hover:text-indigo-500 transition-colors"
            >
              <DecryptedText triggerOnView duration={900}>Cloud Research Infrastructure</DecryptedText>
            </motion.h3>
            <p className="text-sm text-muted-foreground font-medium mt-1">AI駆動の非同期クラウド研究基盤</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shrink-0">
            <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        <div className="my-6 h-[140px] px-2 sm:px-4 bg-secondary rounded-2xl border border-border/40 flex flex-col items-center justify-center relative overflow-hidden z-10">
          <div className="flex items-center justify-center gap-1 sm:gap-3 w-full min-w-0 text-muted-foreground">
            <div className="flex flex-col items-center justify-center bg-card px-1.5 py-3 sm:px-3 rounded-xl shadow-sm border border-border/40 min-w-0 flex-1 max-w-[100px]">
              <Bot size={20} className="text-indigo-500 mb-1" />
              <span className="text-[9px] sm:text-[10px] font-mono text-center leading-tight">Antigravity<br />Remote</span>
            </div>
            <div className="h-px w-2 sm:w-6 bg-border shrink-0" />
            <div className="flex flex-col items-center bg-card px-1.5 py-3 sm:px-3 rounded-xl shadow-sm border border-border/40 border-t-2 border-t-indigo-500 min-w-0 flex-1 max-w-[100px]">
              <Cloud size={20} className="text-indigo-500 mb-1" />
              <span className="text-[9px] sm:text-[10px] font-mono text-center leading-tight">Cloudflare<br />Control</span>
            </div>
            <div className="h-px w-2 sm:w-6 bg-border shrink-0" />
            <div className="flex flex-col items-center bg-card px-1.5 py-3 sm:px-3 rounded-xl shadow-sm border border-border/40 min-w-0 flex-1 max-w-[100px]">
              <Cpu size={20} className="text-emerald-500 mb-1" />
              <span className="text-[9px] sm:text-[10px] font-mono text-center leading-tight">Colab<br />GPU Runtime</span>
            </div>
          </div>
          <div className="absolute bottom-2 text-[8px] sm:text-[9px] tracking-widest text-muted-foreground/70 uppercase font-mono flex items-center space-x-1">
            <Workflow size={10} className="text-indigo-500" />
            <span>Async Execution</span><span className="mx-1">·</span><GitBranch size={10} /><span>GitHub</span>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-sm text-muted-foreground leading-relaxed font-normal line-clamp-3">
            AIと計算資源を分離。非同期GPU実験、別セッションからの結果回収・独立検証を実証した研究基盤。
          </p>
          <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-indigo-600 font-medium">
            <span>システム構成・検証結果</span>
            <span>詳細確認 →</span>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
      </motion.div>
    </Link>
  );
}
