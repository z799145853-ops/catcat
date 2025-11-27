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
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* 标题文字 - 淡入 */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-8 text-center"
            >
                <h1 className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">
                    猫猫法庭
                </h1>
                <p className="text-amber-200/70 text-sm tracking-wider">
                    CAT JUDGE COURT
                </p>
            </motion.div>

            {/* 猫咪图片容器 - 缩放+淡入 */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 1,
                    delay: 0.5,
                    ease: [0.43, 0.13, 0.23, 0.96] // easeOutQuart
                }}
                className="relative mb-12"
            >
                {/* 外圈光晕效果 */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/30 via-amber-300/20 to-transparent blur-3xl rounded-full scale-110" />

                {/* 图片容器 */}
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-amber-400/60 shadow-2xl shadow-amber-500/50">
                    <img
                        src="/judge-cat-intro.png"
                        alt="Judge Cat"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 装饰性金色光圈 */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.05, 1]
                    }}
                    transition={{
                        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute -inset-4 border border-amber-400/30 rounded-full pointer-events-none"
                />
            </motion.div>

            {/* 按钮和选项 - 淡入 */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="flex flex-col items-center gap-4"
            >
                {/* 主按钮 */}
                <motion.button
                    onClick={handleStart}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold text-xl rounded-full shadow-lg shadow-amber-500/50 hover:shadow-xl hover:shadow-amber-500/70 transition-all duration-300"
                >
                    喵~ 开始审判！
                </motion.button>

                {/* "下次不再显示"复选框 */}
                <label className="flex items-center gap-2 text-amber-200/70 text-sm cursor-pointer hover:text-amber-200 transition-colors">
                    <input
                        type="checkbox"
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="w-4 h-4 rounded border-amber-400/50 bg-black/50 text-amber-400 focus:ring-2 focus:ring-amber-400/50 cursor-pointer"
                    />
                    <span>下次不再显示</span>
                </label>
            </motion.div>

            {/* 底部装饰文字 */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-8 text-amber-200/40 text-xs tracking-widest"
            >
                Powered by AI & Catnip 🐾
            </motion.p>
        </div>
    );
};

export default IntroScreen;
