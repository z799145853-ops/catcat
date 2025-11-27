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
        if (temp < 85) return 'text-blue-500';
        if (temp < 95) return 'text-orange-500';
        return 'text-red-500';
    };

    const getTemperatureLabel = (temp) => {
        if (temp < 85) return '❄️ 微冷 / Chilly';
        if (temp < 95) return '🌤️ 回暖 / Warming Up';
        return '🔥 热恋 / Burning Love';
    };

    return (
        <div className="h-full flex flex-col items-center relative overflow-hidden">
            {showConfetti && (
                <div className="absolute inset-0 pointer-events-none flex justify-center items-start pt-20">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl"
                    >
                        🎉💖😻
                    </motion.div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-center mb-8 text-cat-primary">
                ❤️ 关系修复 (Restoration)
            </h2>

            {/* Thermometer / Dashboard */}
            <div className="w-full max-w-xs mb-8 text-center">
                <div className="relative w-48 h-48 mx-auto flex items-center justify-center rounded-full border-8 border-cat-base bg-white shadow-inner">
                    <motion.div
                        className={`text-5xl font-bold ${getTemperatureColor(temperature)}`}
                        key={temperature}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    >
                        {temperature}°C
                    </motion.div>
                    <div className="absolute bottom-8 text-xs text-cat-muted font-medium">
                        {getTemperatureLabel(temperature)}
                    </div>
                </div>
            </div>

            {/* Task List */}
            <div className="w-full max-w-md space-y-4">
                <h3 className="text-sm font-bold text-cat-muted uppercase mb-2 pl-2">修复任务 / Healing Tasks</h3>
                {tasks.map(task => (
                    <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-xl border flex items-center cursor-pointer transition-colors ${task.completed
                                ? 'bg-cat-success/20 border-cat-success/50'
                                : 'bg-white border-cat-secondary/30 hover:border-cat-primary'
                            }`}
                        onClick={() => handleTaskToggle(task.id)}
                    >
                        <div className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${task.completed ? 'bg-cat-success border-cat-success' : 'border-cat-muted'
                            }`}>
                            {task.completed && <span className="text-white text-xs">✓</span>}
                        </div>
                        <span className={`font-medium ${task.completed ? 'text-cat-text/60 line-through' : 'text-cat-text'}`}>
                            {task.text}
                        </span>
                        <span className="ml-auto text-xs font-bold text-cat-primary">+{task.value}°C</span>
                    </motion.div>
                ))}
            </div>

            {temperature >= 100 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-auto mb-4"
                >
                    <button
                        className="px-8 py-3 bg-cat-primary text-white rounded-full font-bold shadow-lg hover:bg-orange-600 transition-transform hover:scale-105"
                        onClick={() => alert("太棒了！关系已修复！")}
                    >
                        ✨ 正式和好 / Officially Reconciled ✨
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default Restoration;
