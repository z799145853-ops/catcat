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
                        className="text-6xl filter drop-shadow-md"
                    >
                        🎉💖😻
                    </motion.div>
                </div>
            )}

            <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3 text-ink font-serif">
                <span className="filter drop-shadow-sm">❤️</span>
                <span className="border-b-4 border-stamp/20 pb-1 text-stamp">关系修复疗程 (Restoration)</span>
            </h2>

            {/* Thermometer / Dashboard */}
            <div className="w-full max-w-xs mb-8 text-center relative">
                <div className="relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-8 border-wood bg-paper shadow-xl">
                    <div className="absolute inset-2 rounded-full border border-wood/20 border-dashed"></div>
                    <motion.div
                        className={`text-5xl font-bold font-serif ${getTemperatureColor(temperature)}`}
                        key={temperature}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        {temperature}°C
                    </motion.div>
                    <div className="absolute bottom-10 text-[10px] text-wood/60 font-serif tracking-wider italic">
                        {getTemperatureLabel(temperature)}
                    </div>
                </div>
            </div>

            {/* Task List */}
            <div className="w-full max-w-md space-y-4">
                <h3 className="text-xs font-bold text-wood font-serif uppercase mb-2 pl-2 tracking-wider border-l-4 border-wood pl-2">
                    修复任务清单 (Healing Checklist)
                </h3>
                {tasks.map(task => (
                    <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-lg border-2 flex items-center cursor-pointer transition-all ${task.completed
                            ? 'bg-green-50 border-green-200 shadow-inner opacity-60'
                            : 'bg-white border-wood/20 hover:border-wood shadow-sm'
                            }`}
                        onClick={() => handleTaskToggle(task.id)}
                    >
                        <div className={`w-6 h-6 rounded-md border-2 mr-4 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-wood/40'
                            }`}>
                            {task.completed && <span className="text-white text-xs font-bold">✓</span>}
                        </div>
                        <span className={`font-serif font-medium transition-colors ${task.completed ? 'text-wood/50 line-through decoration-wood/30' : 'text-ink'}`}>
                            {task.text}
                        </span>
                        <span className="ml-auto text-xs font-bold text-stamp font-serif">+{task.value}°C</span>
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
                        className="w-full py-4 bg-stamp text-white rounded-xl font-bold shadow-lg hover:bg-stamp/90 transition-all relative overflow-hidden group font-serif tracking-widest border-2 border-stamp/50"
                        onClick={() => alert("关系已修复！恭喜你们！ 💖")}
                    >
                        <span className="relative z-10">✨ 确认和好 (Confirm) ✨</span>
                        <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default Restoration;
