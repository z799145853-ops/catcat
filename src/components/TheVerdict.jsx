import React from 'react';
import JuryBox from './JuryBox';
import { motion } from 'framer-motion';

const TheVerdict = ({ caseData, verdictData, onAccept }) => {
    // Use verdictData passed from App, or fallback to a safe default if null
    const verdict = verdictData || {
        realIssue: "数据加载失败",
        analysis: "无法获取判决结果。",
        responsibility: { partyA: 50, partyB: 50 },
        decree: "休庭！",
        reparations: []
    };

    return (
        <div className="h-full flex flex-col overflow-y-auto pr-2">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="text-center mb-6"
            >
                <div className="text-6xl mb-2">👨‍⚖️</div>
                <h2 className="text-3xl font-bold text-cat-primary font-serif">官方判决书</h2>
                <p className="text-cat-muted text-sm uppercase tracking-widest">Official Verdict</p>
            </motion.div>

            <div className="space-y-6 flex-1">
                {/* Real Issue */}
                <section className="bg-white/60 p-4 rounded-xl border border-cat-secondary/30">
                    <h3 className="text-sm font-bold text-cat-muted uppercase mb-2">核心问题分析 / The Real Issue</h3>
                    <p className="text-cat-text font-medium">{verdict.realIssue}</p>
                    <p className="text-sm text-cat-text/80 mt-1">{verdict.analysis}</p>
                </section>

                {/* Responsibility */}
                <section className="bg-white/60 p-4 rounded-xl border border-cat-secondary/30">
                    <h3 className="text-sm font-bold text-cat-muted uppercase mb-4">责任分配 / Responsibility</h3>
                    <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden flex">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyA || 50}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-cat-primary flex items-center justify-center text-white text-xs font-bold"
                        >
                            {caseData?.partyA?.name || '甲方'} {verdict.responsibility?.partyA || 50}%
                        </motion.div>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyB || 50}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-cat-secondary flex items-center justify-center text-white text-xs font-bold"
                        >
                            {caseData?.partyB?.name || '乙方'} {verdict.responsibility?.partyB || 50}%
                        </motion.div>
                    </div>
                </section>

                {/* Decree */}
                <section className="bg-cat-base p-4 rounded-xl border-2 border-cat-primary border-dashed relative">
                    <div className="absolute -top-3 -left-2 bg-cat-primary text-white px-2 py-0.5 text-xs rounded transform -rotate-2">
                        猫猫法典 / Cat Code
                    </div>
                    <h3 className="text-lg font-bold text-cat-text mt-2 mb-2">⚖️ 法官法令 / Judge's Decree</h3>
                    <p className="italic text-cat-text/90 font-serif">"{verdict.decree}"</p>
                </section>

                {/* Mediation Plan (3A) */}
                <section className="bg-white/60 p-4 rounded-xl border border-cat-secondary/30">
                    <h3 className="text-sm font-bold text-cat-muted uppercase mb-3">
                        {verdict.mediationPlan?.title || "书记员的庭后调解方案 / Clerk's Proposal"}
                    </h3>
                    <div className="space-y-3">
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                            <h4 className="font-bold text-blue-800 text-sm mb-1">1. Action (行动)</h4>
                            <p className="text-sm text-blue-900">{verdict.mediationPlan?.action || "无行动建议"}</p>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
                            <h4 className="font-bold text-purple-800 text-sm mb-1">2. Awareness (认知)</h4>
                            <p className="text-sm text-purple-900">{verdict.mediationPlan?.awareness || "无认知建议"}</p>
                        </div>
                        <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                            <h4 className="font-bold text-green-800 text-sm mb-1">3. Agreement (契约)</h4>
                            <p className="text-sm text-green-900">{verdict.mediationPlan?.agreement || "无契约建议"}</p>
                        </div>
                    </div>
                </section>

                {/* 陪审团区域 */}
                <JuryBox
                    juryData={verdict.jury}
                    partyAName={caseData?.partyA?.name || "甲方"}
                    partyBName={caseData?.partyB?.name || "乙方"}
                />
            </div>

            {/* 接受判决按钮 */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onAccept}
                className="w-full py-4 bg-cat-success text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-green-600 transition-colors mt-6"
            >
                🤝 接受判决 &开始修复 (Accept & Heal)
            </motion.button>
        </div>
    );
};

export default TheVerdict;
