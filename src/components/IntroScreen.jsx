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
        <div className="min-h-screen flex flex-col items-center justify-center p-8 overflow-hidden relative">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-cat-primary/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-cat-secondary/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* 标题文字 - 淡入 */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mb-8 text-center z-10"
            >
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cat-primary to-cat-accent mb-4 neon-text font-serif tracking-wide">
                    猫猫法庭
                </h1>
                <p className="text-cat-muted text-sm tracking-[0.5em] font-mono">
                    系统上线 // 准备开庭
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
                className="relative mb-12 z-10"
            >
                {/* 外圈光晕效果 */}
                <div className="absolute inset-0 bg-gradient-to-br from-cat-primary/40 via-cat-accent/20 to-transparent blur-3xl rounded-full scale-110" />

                {/* 图片容器 */}
                <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-cat-primary/50 shadow-[0_0_50px_rgba(168,85,247,0.4)]">
                    <img
                        src="/judge-cat-intro.png"
                        alt="Judge Cat"
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* 装饰性光圈 */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.05, 1]
                    }}
                    transition={{
                        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="absolute -inset-4 border border-cat-primary/30 rounded-full pointer-events-none"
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
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168,85,247,0.6)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-5 bg-gradient-to-r from-cat-primary to-cat-accent text-white font-bold text-xl rounded-full shadow-lg border border-white/20 relative overflow-hidden group"
                >
                    <span className="relative z-10">进入法庭</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>

                {/* "下次不再显示"复选框 */}
                <label className="flex items-center gap-3 text-cat-muted/70 text-sm cursor-pointer hover:text-cat-primary transition-colors font-mono">
                    <input
                        type="checkbox"
                        checked={dontShowAgain}
                        onChange={(e) => setDontShowAgain(e.target.checked)}
                        className="w-4 h-4 rounded border-cat-primary/50 bg-cat-base/50 text-cat-primary focus:ring-2 focus:ring-cat-primary/50 cursor-pointer"
                    />
                    <span>[下次跳过开场]</span>
                </label>
            </motion.div>

            {/* 底部装饰文字 */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 2 }}
                className="absolute bottom-8 text-cat-muted/30 text-[10px] tracking-widest font-mono"
            >
                POWERED_BY_AI_&_CATNIP_CORE_V2.0
            </motion.p>
        </div>
    );
};

export default IntroScreen;
