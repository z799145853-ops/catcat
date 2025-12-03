import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CourtSession = ({ onSubmit }) => {
    const [partyA, setPartyA] = useState({ name: '', facts: '', feelings: '' });
    const [partyB, setPartyB] = useState({ name: '', facts: '', feelings: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ partyA, partyB });
    };

    const InputGroup = ({ label, value, onChange, placeholder, isTextArea = false }) => (
        <div className="group">
            <label className="block text-xs font-mono text-cat-primary mb-1 opacity-70 group-focus-within:opacity-100 transition-opacity">
                {label}
            </label>
            {isTextArea ? (
                <textarea
                    value={value}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cat-base/40 border border-cat-primary/20 text-cat-text placeholder-cat-muted/50 focus:outline-none focus:border-cat-primary focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all min-h-[100px] resize-none backdrop-blur-sm"
                    placeholder={placeholder}
                    required
                />
            ) : (
                <input
                    type="text"
                    value={value}
                    onChange={onChange}
                    className="w-full px-4 py-3 rounded-xl bg-cat-base/40 border border-cat-primary/20 text-cat-text placeholder-cat-muted/50 focus:outline-none focus:border-cat-primary focus:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all backdrop-blur-sm"
                    placeholder={placeholder}
                    required
                />
            )}
        </div>
    );

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                <span className="filter drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]">🏛️</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cat-primary to-cat-accent neon-text">庭审开始 (Court Session)</span>
            </h2>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Party A */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card p-5 rounded-2xl border-l-4 border-l-cat-primary"
                    >
                        <h3 className="text-lg font-bold text-cat-text mb-4 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-cat-primary/20 flex items-center justify-center text-cat-primary border border-cat-primary/50">
                                A
                            </div>
                            <span>原告 (Party A)</span>
                        </h3>
                        <div className="space-y-4">
                            <InputGroup
                                label="姓名 / 昵称"
                                value={partyA.name}
                                onChange={(e) => setPartyA({ ...partyA, name: e.target.value })}
                                placeholder="例如：劳拉"
                            />
                            <InputGroup
                                label="事件描述"
                                value={partyA.facts}
                                onChange={(e) => setPartyA({ ...partyA, facts: e.target.value })}
                                placeholder="发生了什么事..."
                                isTextArea
                            />
                            <InputGroup
                                label="心情状态"
                                value={partyA.feelings}
                                onChange={(e) => setPartyA({ ...partyA, feelings: e.target.value })}
                                placeholder="你现在的感受如何？"
                                isTextArea
                            />
                        </div>
                    </motion.div>

                    {/* Party B */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-5 rounded-2xl border-l-4 border-l-cat-secondary"
                    >
                        <h3 className="text-lg font-bold text-cat-text mb-4 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-cat-secondary/20 flex items-center justify-center text-cat-secondary border border-cat-secondary/50">
                                B
                            </div>
                            <span>被告 (Party B)</span>
                        </h3>
                        <div className="space-y-4">
                            <InputGroup
                                label="姓名 / 昵称"
                                value={partyB.name}
                                onChange={(e) => setPartyB({ ...partyB, name: e.target.value })}
                                placeholder="例如：尼克"
                            />
                            <InputGroup
                                label="事件描述"
                                value={partyB.facts}
                                onChange={(e) => setPartyB({ ...partyB, facts: e.target.value })}
                                placeholder="发生了什么事..."
                                isTextArea
                            />
                            <InputGroup
                                label="心情状态"
                                value={partyB.feelings}
                                onChange={(e) => setPartyB({ ...partyB, feelings: e.target.value })}
                                placeholder="你现在的感受如何？"
                                isTextArea
                            />
                        </div>
                    </motion.div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(168,85,247,0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-cat-primary to-cat-accent text-white rounded-2xl font-bold text-lg shadow-lg mt-auto border border-white/20 relative overflow-hidden group"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        ⚖️ 提交案件给猫猫法官
                    </span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
            </form>
        </div>
    );
};

export default CourtSession;
