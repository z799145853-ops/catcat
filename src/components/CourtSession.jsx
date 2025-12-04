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
        <div className="group mb-4">
            <label className="block text-sm font-bold text-wood mb-2 group-focus-within:text-stamp transition-colors font-serif">
                {label}
            </label>
            {isTextArea ? (
                <textarea
                    value={value}
                    onChange={onChange}
                    className="w-full input-paper min-h-[120px] resize-none p-2 bg-transparent"
                    placeholder={placeholder}
                    required
                />
            ) : (
                <input
                    type="text"
                    value={value}
                    onChange={onChange}
                    className="w-full input-paper p-2 bg-transparent"
                    placeholder={placeholder}
                    required
                />
            )}
        </div>
    );

    return (
        <div className="h-full flex flex-col">
            <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3 text-ink font-serif">
                <span className="text-3xl filter drop-shadow-sm">⚖️</span>
                <span className="border-b-4 border-wood/20 pb-1">庭审开庭 (Court Session)</span>
            </h2>

            <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-8 overflow-y-auto pr-2 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Party A */}
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="paper-card p-6 border-t-4 border-t-wood"
                    >
                        <h3 className="text-xl font-bold text-ink mb-6 flex items-center gap-3 border-b border-wood/10 pb-2">
                            <div className="w-8 h-8 rounded-full bg-wood text-white flex items-center justify-center font-serif">
                                A
                            </div>
                            <span className="font-serif">原告陈述 (Plaintiff)</span>
                        </h3>
                        <div className="space-y-2">
                            <InputGroup
                                label="姓名 (Name)"
                                value={partyA.name}
                                onChange={(e) => setPartyA({ ...partyA, name: e.target.value })}
                                placeholder="请签署您的姓名..."
                            />
                            <InputGroup
                                label="事件经过 (The Incident)"
                                value={partyA.facts}
                                onChange={(e) => setPartyA({ ...partyA, facts: e.target.value })}
                                placeholder="请详细描述发生了什么..."
                                isTextArea
                            />
                            <InputGroup
                                label="心情诉求 (Feelings)"
                                value={partyA.feelings}
                                onChange={(e) => setPartyA({ ...partyA, feelings: e.target.value })}
                                placeholder="您现在的感受是..."
                                isTextArea
                            />
                        </div>
                    </motion.div>

                    {/* Party B */}
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="paper-card p-6 border-t-4 border-t-stamp"
                    >
                        <h3 className="text-xl font-bold text-ink mb-6 flex items-center gap-3 border-b border-wood/10 pb-2">
                            <div className="w-8 h-8 rounded-full bg-stamp text-white flex items-center justify-center font-serif">
                                B
                            </div>
                            <span className="font-serif">被告陈述 (Defendant)</span>
                        </h3>
                        <div className="space-y-2">
                            <InputGroup
                                label="姓名 (Name)"
                                value={partyB.name}
                                onChange={(e) => setPartyB({ ...partyB, name: e.target.value })}
                                placeholder="请签署您的姓名..."
                            />
                            <InputGroup
                                label="事件经过 (The Incident)"
                                value={partyB.facts}
                                onChange={(e) => setPartyB({ ...partyB, facts: e.target.value })}
                                placeholder="请详细描述发生了什么..."
                                isTextArea
                            />
                            <InputGroup
                                label="心情诉求 (Feelings)"
                                value={partyB.feelings}
                                onChange={(e) => setPartyB({ ...partyB, feelings: e.target.value })}
                                placeholder="您现在的感受是..."
                                isTextArea
                            />
                        </div>
                    </motion.div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-wood text-white rounded-xl font-bold text-xl shadow-lg mt-auto border-2 border-wood/50 relative overflow-hidden group font-serif tracking-widest"
                >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                        🐾 呈交案件 (Submit Case)
                    </span>
                    <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
            </form>
        </div>
    );
};

export default CourtSession;
