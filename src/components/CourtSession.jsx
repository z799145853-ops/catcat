import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CourtSession = ({ onSubmit }) => {
    const [partyA, setPartyA] = useState({ name: '', facts: '', feelings: '' });
    const [partyB, setPartyB] = useState({ name: '', facts: '', feelings: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ partyA, partyB });
    };

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-2xl font-bold text-center mb-6 text-cat-primary">
                🏛️ 案件陈述 (Court is in Session)
            </h2>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Party A */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="bg-cat-base/50 p-4 rounded-2xl border border-cat-secondary/30"
                    >
                        <h3 className="text-lg font-semibold text-cat-text mb-4 flex items-center">
                            <span className="bg-cat-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">A</span>
                            甲方 (Party A)
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">名字 / Name</label>
                                <input
                                    type="text"
                                    value={partyA.name}
                                    onChange={(e) => setPartyA({ ...partyA, name: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80"
                                    placeholder="例如: 劳拉"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">发生了什么? / What happened?</label>
                                <textarea
                                    value={partyA.facts}
                                    onChange={(e) => setPartyA({ ...partyA, facts: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80 min-h-[80px]"
                                    placeholder="描述事件经过..."
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">委屈点 / Why upset?</label>
                                <textarea
                                    value={partyA.feelings}
                                    onChange={(e) => setPartyA({ ...partyA, feelings: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80 min-h-[80px]"
                                    placeholder="你的感受是..."
                                    required
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Party B */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-cat-base/50 p-4 rounded-2xl border border-cat-secondary/30"
                    >
                        <h3 className="text-lg font-semibold text-cat-text mb-4 flex items-center">
                            <span className="bg-cat-secondary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs mr-2">B</span>
                            乙方 (Party B)
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">名字 / Name</label>
                                <input
                                    type="text"
                                    value={partyB.name}
                                    onChange={(e) => setPartyB({ ...partyB, name: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80"
                                    placeholder="例如: 尼克"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">发生了什么? / What happened?</label>
                                <textarea
                                    value={partyB.facts}
                                    onChange={(e) => setPartyB({ ...partyB, facts: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80 min-h-[80px]"
                                    placeholder="描述事件经过..."
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-cat-muted mb-1">委屈点 / Why upset?</label>
                                <textarea
                                    value={partyB.feelings}
                                    onChange={(e) => setPartyB({ ...partyB, feelings: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-cat-secondary/50 focus:outline-none focus:ring-2 focus:ring-cat-primary bg-white/80 min-h-[80px]"
                                    placeholder="你的感受是..."
                                    required
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-cat-primary text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-orange-600 transition-colors mt-auto"
                >
                    ⚖️ 提交给猫猫法官 (Submit to Judge Cat)
                </motion.button>
            </form>
        </div>
    );
};

export default CourtSession;
