import React from 'react';
import { motion } from 'framer-motion';

const jurors = {
    dog: { emoji: "🐕", color: "text-orange-400", border: "border-orange-500/50", bg: "bg-orange-500/10" },
    parrot: { emoji: "🦜", color: "text-green-400", border: "border-green-500/50", bg: "bg-green-500/10" },
    hamster: { emoji: "🐹", color: "text-yellow-400", border: "border-yellow-500/50", bg: "bg-yellow-500/10" },
    owl: { emoji: "🦉", color: "text-blue-400", border: "border-blue-500/50", bg: "bg-blue-500/10" },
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
        if (vote === 'partyA') return 'text-cat-primary border-cat-primary/50 bg-cat-primary/10';
        if (vote === 'partyB') return 'text-cat-secondary border-cat-secondary/50 bg-cat-secondary/10';
        return 'text-cat-muted border-cat-muted/50 bg-cat-muted/10';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
        >
            <h3 className="text-xl font-bold text-cat-text mb-4 flex items-center gap-2 neon-text">
                <span>👥</span> 陪审团讨论记录 (Jury Log)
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
                            className={`p-4 rounded-xl border backdrop-blur-md flex gap-4 items-start ${style.border} ${style.bg} hover:bg-opacity-20 transition-all`}
                        >
                            <div className="text-3xl bg-white/10 rounded-full w-12 h-12 flex items-center justify-center shadow-inner shrink-0 border border-white/5">
                                {style.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-2 gap-2">
                                    <span className={`font-bold text-sm ${style.color} font-mono`}>{member.name}</span>
                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${getVoteStyles(member.vote)}`}>
                                        {getVoteText(member.vote)}
                                    </span>
                                </div>
                                <p className="text-sm text-cat-text/90 leading-relaxed italic">"{member.comment}"</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
