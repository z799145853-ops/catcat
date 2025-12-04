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
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", bounce: 0.3 }}
                className="text-center mb-8"
            >
                <div className="text-6xl mb-4 opacity-80">⚖️</div>
                <h2 className="text-4xl font-bold text-ink font-serif border-b-4 border-double border-wood/30 inline-block pb-2 px-8">
                    最终判决书 (The Verdict)
                </h2>
                <p className="text-wood/60 text-xs font-serif tracking-[0.2em] mt-3 italic">案件编号: {Date.now().toString().slice(-6)} // 存档</p>
            </motion.div>

            <div className="space-y-8 flex-1">
                {/* Real Issue */}
                <section className="paper-card p-8 bg-paper">
                    <h3 className="text-sm font-bold text-wood font-serif mb-4 tracking-wider border-b border-wood/20 pb-2 uppercase">
                        一、 核心问题 (Core Issue)
                    </h3>
                    <p className="text-ink font-bold text-xl mb-3 font-serif">{verdict.realIssue}</p>
                    <p className="text-ink/80 leading-loose font-serif text-justify">{verdict.analysis}</p>
                </section>

                {/* Responsibility */}
                <section className="paper-card p-8 bg-paper">
                    <h3 className="text-sm font-bold text-wood font-serif mb-6 tracking-wider border-b border-wood/20 pb-2 uppercase">
                        二、 责任认定 (Liability)
                    </h3>
                    <div className="relative h-16 bg-wood/10 rounded-lg overflow-hidden flex border-2 border-wood/30">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyA || 50}%` }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-full bg-wood flex items-center justify-center text-paper text-sm font-bold relative border-r-2 border-white/20"
                        >
                            <span className="z-10 font-serif tracking-wide">{caseData?.partyA?.name || '甲方'} {verdict.responsibility?.partyA || 50}%</span>
                        </motion.div>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${verdict.responsibility?.partyB || 50}%` }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            className="h-full bg-stamp/80 flex items-center justify-center text-white text-sm font-bold relative"
                        >
                            <span className="z-10 font-serif tracking-wide">{caseData?.partyB?.name || '乙方'} {verdict.responsibility?.partyB || 50}%</span>
                        </motion.div>
                    </div>
                </section>

                {/* Decree - The Stamp Area */}
                <section className="relative p-10 rounded-xl border-4 border-wood/20 bg-paper shadow-inner mx-4">
                    <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-wood text-paper px-6 py-2 text-sm font-bold rounded-full shadow-md border-2 border-paper flex items-center gap-2 font-serif">
                        <span>📜</span> 法官判词 (Decree)
                    </div>
                    <p className="italic text-ink font-serif text-2xl text-center leading-loose py-4">
                        "{verdict.decree}"
                    </p>
                    {/* Animated Stamp */}
                    <motion.div
                        initial={{ scale: 2, opacity: 0, rotate: 0 }}
                        animate={{ scale: 1, opacity: 1, rotate: -12 }}
                        transition={{ delay: 1, type: "spring", bounce: 0.5 }}
                        className="absolute bottom-4 right-8 stamp-text"
                    >
                        本庭宣判
                    </motion.div>
                </section>

                {/* Mediation Plan (3A) */}
                <section className="paper-card p-8 bg-paper">
                    <h3 className="text-sm font-bold text-wood font-serif mb-6 tracking-wider border-b border-wood/20 pb-2 uppercase">
                        三、 调解方案 (Mediation Plan)
                    </h3>
                    <div className="space-y-6">
                        <div className="p-4 rounded-lg border-l-4 border-wood bg-wood/5">
                            <h4 className="font-bold text-wood text-lg mb-2 font-serif">
                                1. 行动 (Action)
                            </h4>
                            <p className="text-ink/90 font-serif leading-relaxed">{verdict.mediationPlan?.action || "无需行动。"}</p>
                        </div>
                        <div className="p-4 rounded-lg border-l-4 border-ink bg-ink/5">
                            <h4 className="font-bold text-ink text-lg mb-2 font-serif">
                                2. 认知 (Awareness)
                            </h4>
                            <p className="text-ink/90 font-serif leading-relaxed">{verdict.mediationPlan?.awareness || "无需额外认知。"}</p>
                        </div>
                        <div className="p-4 rounded-lg border-l-4 border-stamp bg-stamp/5">
                            <h4 className="font-bold text-stamp text-lg mb-2 font-serif">
                                3. 契约 (Agreement)
                            </h4>
                            <p className="text-ink/90 font-serif leading-relaxed">{verdict.mediationPlan?.agreement || "无需签署契约。"}</p>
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
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onAccept}
                className="w-full py-5 bg-stamp text-white rounded-xl font-bold text-xl shadow-lg mt-10 border-2 border-stamp/50 relative overflow-hidden group font-serif tracking-widest"
            >
                <span className="relative z-10 flex items-center justify-center gap-3">
                    🤝 接受判决并开始修复
                </span>
                <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </motion.button>
        </div>
    );
};

export default TheVerdict;
