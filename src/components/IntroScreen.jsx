import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const IntroScreen = ({ onStart }) => {
    const [dontShowAgain, setDontShowAgain] = useState(false);

    useEffect(() => {
        // 播放猫叫音效（延迟500ms让用户有心理准备）
        const timer = setTimeout(() => {
            try {
                const audio = new Audio('/meow.mp3');
                audio.volume = 0.5; // 音量调至50%
                audio.play().catch(err => console.log('Audio autoplay prevented:', err));
            } catch (error) {
                console.log('Audio play error:', error);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const handleStart = () => {
        if (dontShowAgain) {
            localStorage.setItem('skipIntro', 'true');
        }
        onStart();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 overflow-hidden relative bg-paper text-ink font-serif">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0 opacity-20">
                <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-wood rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-stamp rounded-full blur-[120px]"></div>
            </div>

            {/* 标题文字 - 淡入 */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-8 text-center z-10"
            >
                <h1 className="text-5xl md:text-7xl font-bold text-ink mb-4 font-serif tracking-wide flex items-center justify-center gap-4">
                    <span className="text-6xl">☕</span> 猫猫法庭
                </h1>
                <p className="text-wood text-sm tracking-[0.5em] font-serif italic border-t border-b border-wood/30 py-2 inline-block">
                    EST. 2025 // 温暖 公正 治愈
                </p>
            </motion.div>

            {/* 猫咪图片容器 - 缩放+淡入 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 1,
                    delay: 0.5,
                    ease: "easeOut"
                }}
                className="relative mb-12 z-10"
            >
                {/* 图片容器 */}
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-wood shadow-2xl bg-paper">
                    <div className="absolute inset-0 border-4 border-white/20 rounded-full z-20 pointer-events-none"></div>
                    <img
                        src="/judge-cat-intro.png"
                        alt="Judge Cat"
                        className="w-full h-full object-cover sepia-[0.3]"
                    />
                </div>

                {/* 装饰性光圈 - 变成邮戳风格 */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute -inset-6 border-2 border-dashed border-wood/40 rounded-full pointer-events-none"
                />
            </motion.div>

            {/* 按钮和选项 - 淡入 */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="flex flex-col items-center gap-6 z-10"
            >
                {/* 主按钮 */}
                <motion.button
                    onClick={handleStart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 bg-wood text-white font-bold text-xl rounded-xl shadow-lg border-2 border-wood/50 relative overflow-hidden group font-serif tracking-widest"
                >
                    <span className="relative z-10 flex items-center gap-2">
                        <span>🐾</span> 进入法庭 (Enter)
                    </span>
                    <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>

                {/* "下次不再显示"复选框 */}
                <label className="flex items-center gap-3 text-wood/80 text-sm cursor-pointer hover:text-stamp transition-colors font-serif italic">
                    <input
                        type="checkbox"
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="w-4 h-4 rounded border-wood bg-paper text-wood focus:ring-2 focus:ring-wood/50 cursor-pointer accent-wood"
                    />
                    <span>[下次直接入座]</span>
                </label>
            </motion.div>

            {/* 底部装饰文字 */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-8 text-ink/30 text-[10px] tracking-widest font-serif"
            >
                Cat Judge & Co. Legal Services // V2.0
            </motion.p>
        </div>
    );
};

export default IntroScreen;
