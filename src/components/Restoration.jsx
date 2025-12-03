import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Restoration = ({ verdictData }) => {
    const [temperature, setTemperature] = useState(80); // Start at 80°C (Chilly)
    const [tasks, setTasks] = useState([
        { id: 1, text: "互相拥抱 10 秒 (Hug for 10s)", completed: false, value: 10 },
        { id: 2, text: "说一句 '我爱你' (Say 'I love you')", completed: false, value: 5 },
        { id: 3, text: "分享一个小零食 (Share a snack)", completed: false, value: 5 },
    ]);
    const [showConfetti, setShowConfetti] = useState(false);

    const handleTaskToggle = (id) => {
        setTasks(tasks.map(task => {
            if (task.id === id) {
                const newCompleted = !task.completed;
                // Update temperature
                setTemperature(prev => newCompleted ? prev + task.value : prev - task.value);
                return { ...task, completed: newCompleted };
            }
            return task;
        }));
    };

    useEffect(() => {
        if (temperature >= 100) {
            setShowConfetti(true);
        } else {
            setShowConfetti(false);
        }
    }, [temperature]);

    const getTemperatureColor = (temp) => {
        if (temp < 85) return 'text-blue-400';
        if (temp < 95) return 'text-orange-400';
        return 'text-red-500';
    };

    const getTemperatureLabel = (temp) => {
        if (temp < 85) return '❄️ 关系降温 / 冷静期';
        if (temp < 95) return '🌤️ 正在回暖 / 修复中';
        return '🔥 爱意升温 / 热恋期';
    };

    return (
        <div className="h-full flex flex-col items-center relative overflow-hidden">
            {showConfetti && (
                <div className="absolute inset-0 pointer-events-none flex justify-center items-start pt-20 z-20">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl filter drop-shadow-[0_0_20px_rgba(236,72,153,0.8)]"
                    >
                        🎉💖😻
                    </motion.div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
                <span className="filter drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]">❤️</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cat-accent to-cat-primary neon-text">关系修复 (Restoration)</span>
            </h2>

            {/* Thermometer / Dashboard */}
            <div className="w-full max-w-xs mb-8 text-center relative">
                <div className="absolute inset-0 bg-cat-primary/20 blur-xl rounded-full"></div>
                <div className="relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-4 border-cat-base bg-cat-surface/80 shadow-[0_0_30px_rgba(168,85,247,0.3)] backdrop-blur-md">
                    <motion.div
                        className={`text-5xl font-bold font-mono ${getTemperatureColor(temperature)} drop-shadow-md`}
                        key={temperature}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        {temperature}°C
                    </motion.div>
                    <div className="absolute bottom-10 text-[10px] text-cat-muted font-mono tracking-wider">
                        {getTemperatureLabel(temperature)}
                    </div>
                </div>
            </div>

            {/* Task List */}
            <div className="w-full max-w-md space-y-4">
                <h3 className="text-xs font-bold text-cat-muted font-mono uppercase mb-2 pl-2 tracking-wider">
                    // 修复任务 (HEALING TASKS)
                </h3>
                {tasks.map(task => (
                    <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl border flex items-center cursor-pointer transition-all backdrop-blur-sm ${task.completed
                            ? 'bg-cat-success/10 border-cat-success/50 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-cat-primary/50'
                            }`}
                        onClick={() => handleTaskToggle(task.id)}
                    >
                        <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center transition-colors ${task.completed ? 'bg-cat-success border-cat-success' : 'border-cat-muted/50'
                            }`}>
                            {task.completed && <span className="text-white text-xs">✓</span>}
                        </div>
                        <span className={`font-medium transition-colors ${task.completed ? 'text-cat-muted line-through' : 'text-cat-text'}`}>
                            {task.text}
                        </span>
                        <span className="ml-auto text-xs font-bold text-cat-primary font-mono">+{task.value}°C</span>
                    </motion.div>
                ))}
            </div>

            {temperature >= 100 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-auto mb-4 w-full"
                >
                    <button
                        className="w-full py-4 bg-gradient-to-r from-cat-accent to-cat-primary text-white rounded-2xl font-bold shadow-lg hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] transition-all relative overflow-hidden group"
                        onClick={() => alert("关系已修复！恭喜你们！ 💖")}
                    >
                        <span className="relative z-10">✨ 确认和好 (Confirm) ✨</span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default Restoration;
