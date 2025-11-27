import React from 'react';
import { motion } from 'framer-motion';

const jurors = {
    dog: { emoji: "🐕", color: "bg-orange-100 border-orange-300" },
    parrot: { emoji: "🦜", color: "bg-green-100 border-green-300" },
    hamster: { emoji: "🐹", color: "bg-yellow-100 border-yellow-300" },
    owl: { emoji: "🦉", color: "bg-slate-100 border-slate-300" },
};

export default function JuryBox({ juryData, partyAName, partyBName }) {
    if (!juryData || juryData.length === 0) {
        return null;
    }

    const getVoteText = (vote) => {
        if (vote === 'partyA') return `支持 ${partyAName}`;
        if (vote === 'partyB') return `支持 ${partyBName}`;
        return '弃权';
    };

    const getVoteColor = (vote) => {
        if (vote === 'partyA') return 'text-blue-600';
        if (vote === 'partyB') return 'text-pink-600';
        return 'text-gray-500';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8"
        >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span>👥</span> 陪审团七嘴八舌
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
                            className={`p-3 rounded-xl border-2 flex gap-3 items-start ${style.color}`}
                        >
                            <div className="text-3xl bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-sm shrink-0">
                                {style.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-1 gap-2">
                                    <span className="font-bold text-sm text-gray-800 truncate">{member.name}</span>
                                    <span className={`text-xs font-bold bg-white/70 px-2 py-0.5 rounded whitespace-nowrap ${getVoteColor(member.vote)}`}>
                                        {getVoteText(member.vote)}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700 leading-snug break-words">"{member.comment}"</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
}
