import React from 'react';
import JuryBox from './JuryBox';
import { motion } from 'framer-motion';

const TheVerdict = ({ caseData, verdictData, onAccept }) => {
    // Use verdictData passed from App, or fallback to a safe default if null
    const verdict = verdictData || {
        realIssue: "DATA_CORRUPTION_DETECTED",
        analysis: "Unable to retrieve verdict data.",
        responsibility: { partyA: 50, partyB: 50 },
        decree: "COURT_ADJOURNED",
        reparations: []
    };

    return (
        <div className="h-full flex flex-col overflow-y-auto pr-2 custom-scrollbar">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="text-center mb-8"
            >
                <div className="text-7xl mb-4 filter drop-shadow-[0_0_10px_rgba(234,179,8,0.5)]">👨‍⚖️</div>
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cat-secondary to-cat-primary font-serif neon-text">
                    最终判决 (Verdict)
                </h2>
                <p className="text-cat-muted text-xs font-mono tracking-[0.3em] mt-2">案件编号: {Date.now().toString().slice(-6)}</p>
            </motion.div>

            <div className="space-y-8 flex-1">
                {/* Real Issue */}
                <section className="glass-card p-6 rounded-2xl border-l-4 border-l-cat-accent">
                    <h3 className="text-xs font-bold text-cat-accent font-mono mb-3 tracking-wider">
                        // 核心问题分析 (CORE ISSUE)
                    </h3>
                    <p className="text-cat-text font-bold text-lg mb-2">{verdict.realIssue}</p>
                    <div className="h-px w-full bg-white/10 my-3"></div>
                    <p className="text-sm text-cat-text/80 leading-relaxed">{verdict.analysis}</p>
                </section>

                {/* Responsibility */}
                <section className="glass-card p-6 rounded-2xl">
                    <h3 className="text-xs font-bold text-cat-muted font-mono mb-4 tracking-wider">
                        // 责任分配 (LIABILITY)
                    </h3>
                    <div className="relative h-12 bg-cat-base/50 rounded-full overflow-hidden flex border border-white/10 shadow-inner">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyA || 50}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-cat-primary/80 to-cat-primary flex items-center justify-center text-white text-xs font-bold relative group"
                        >
                            <span className="z-10 drop-shadow-md">{caseData?.partyA?.name || '甲方'} {verdict.responsibility?.partyA || 50}%</span>
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </motion.div>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyB || 50}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-cat-secondary to-cat-secondary/80 flex items-center justify-center text-white text-xs font-bold relative group"
                        >
                            <span className="z-10 drop-shadow-md text-cat-base">{caseData?.partyB?.name || '乙方'} {verdict.responsibility?.partyB || 50}%</span>
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        </motion.div>
                    </div>
                </section>

                {/* Decree */}
                <section className="relative p-8 rounded-2xl border-2 border-cat-secondary/60 bg-cat-secondary/5 backdrop-blur-sm shadow-[0_0_30px_rgba(234,179,8,0.1)]">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-cat-secondary text-cat-base px-4 py-1 text-sm font-bold rounded-full shadow-lg border border-white/20 flex items-center gap-2">
                        <span>📜</span> 法官判词
                    </div>
                    <p className="italic text-cat-text font-serif text-xl text-center leading-relaxed neon-text">
                        "{verdict.decree}"
                    </p>
                    <div className="absolute bottom-4 right-4 opacity-20 text-4xl rotate-[-15deg]">🐾</div>
                </section>

                {/* Mediation Plan (3A) */}
                <section className="glass-card p-6 rounded-2xl">
                    <h3 className="text-xs font-bold text-cat-muted font-mono mb-4 tracking-wider">
                        // 3A 调解方案 (MEDIATION)
                    </h3>
                    <div className="space-y-4">
                        <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 transition-colors">
                            <h4 className="font-bold text-blue-400 text-sm mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-blue-400"></span> 1. 行动 (ACTION)
                            </h4>
                            <p className="text-sm text-cat-text/90 pl-4 border-l border-blue-500/20">{verdict.mediationPlan?.action || "无需行动。"}</p>
                        </div>
                        <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10 transition-colors">
                            <h4 className="font-bold text-purple-400 text-sm mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-purple-400"></span> 2. 认知 (AWARENESS)
                            </h4>
                            <p className="text-sm text-cat-text/90 pl-4 border-l border-purple-500/20">{verdict.mediationPlan?.awareness || "无需额外认知。"}</p>
                        </div>
                        <div className="p-4 rounded-xl border border-green-500/30 bg-green-500/5 hover:bg-green-500/10 transition-colors">
                            <h4 className="font-bold text-green-400 text-sm mb-2 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-green-400"></span> 3. 契约 (AGREEMENT)
                            </h4>
                            <p className="text-sm text-cat-text/90 pl-4 border-l border-green-500/20">{verdict.mediationPlan?.agreement || "无需签署契约。"}</p>
                        </div>
                    </div>
                </section>

                {/* Jury Area */}
                <JuryBox
                    juryData={verdict.jury}
                    partyAName={caseData?.partyA?.name || "甲方"}
                    partyBName={caseData?.partyB?.name || "乙方"}
                />
            </div>

            {/* Accept Button */}
            <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(34,197,94,0.4)" }}
                whileTap={{ scale: 0.98 }}
                onClick={onAccept}
                className="w-full py-4 bg-gradient-to-r from-cat-success to-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg mt-8 border border-white/20 relative overflow-hidden group"
            >
                <span className="relative z-10 flex items-center justify-center gap-2">
                    🤝 接受判决并开始修复
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </motion.button>
        </div>
    );
};

export default TheVerdict;
