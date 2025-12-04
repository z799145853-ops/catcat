import React from 'react';
import { motion } from 'framer-motion';

const jurors = {
    dog: { emoji: "🐕", color: "text-wood", border: "border-wood/50", bg: "bg-wood/10" },
    parrot: { emoji: "🦜", color: "text-stamp", border: "border-stamp/50", bg: "bg-stamp/10" },
    hamster: { emoji: "🐹", color: "text-ink", border: "border-ink/50", bg: "bg-ink/10" },
    owl: { emoji: "🦉", color: "text-wood", border: "border-wood/50", bg: "bg-wood/10" },
};

export default function JuryBox({ juryData, partyAName, partyBName }) {
    if (!juryData || juryData.length === 0) {
        return null;
    }

    const getVoteText = (vote) => {
        if (vote === 'partyA') return `投票: ${partyAName}`;
        if (vote === 'partyB') return `投票: ${partyBName}`;
        return '投票: 弃权';
    };

    const getVoteStyles = (vote) => {
        if (vote === 'partyA') return 'text-wood border-wood bg-wood/10';
        if (vote === 'partyB') return 'text-stamp border-stamp bg-stamp/10';
        return 'text-ink border-ink bg-ink/10';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 wood-panel p-6"
        >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 font-serif border-b border-white/20 pb-2">
                <span>👥</span> 陪审团意见 (Jury Opinions)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {juryData.map((member, index) => {
                    const style = jurors[member.id];
                    if (!style) return null;

                    return (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                            className="p-4 rounded-lg bg-paper border-2 border-wood/30 shadow-md relative group"
                        >
                            {/* Pin effect */}
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-red-800 shadow-sm border border-white/30 z-10"></div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl bg-wood/10 rounded-full w-12 h-12 flex items-center justify-center border border-wood/20 shrink-0 grayscale group-hover:grayscale-0 transition-all duration-500">
                                    {style.emoji}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center mb-2 gap-2">
                                        <span className="font-bold text-sm text-ink font-serif">{member.name}</span>
                                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${getVoteStyles(member.vote)}`}>
                                            {getVoteText(member.vote)}
                                        </span>
                                    </div>
                                    <p className="text-sm text-ink/80 leading-relaxed italic font-serif">"{member.comment}"</p>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
