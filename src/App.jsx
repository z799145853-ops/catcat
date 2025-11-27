import React, { useState, useEffect } from 'react';
import CourtSession from './components/CourtSession';
import TheVerdict from './components/TheVerdict';
import Restoration from './components/Restoration';
import IntroScreen from './components/IntroScreen';
import { AnimatePresence, motion } from 'framer-motion';
import { getVerdict } from './services/ai';

function App() {
  // 检查 localStorage 是否跳过开场动画
  const [hasStarted, setHasStarted] = useState(() => {
    return localStorage.getItem('skipIntro') === 'true';
  });

  const [phase, setPhase] = useState('court'); // 'court', 'loading', 'verdict', 'restoration'
  const [caseData, setCaseData] = useState(null);
  const [verdictData, setVerdictData] = useState(null);

  const handleCaseSubmit = async (data) => {
    setCaseData(data);
    setPhase('loading');

    try {
      // Call AI
      const result = await getVerdict(data);
      console.log("Verdict Result:", result); // Debug log
      setVerdictData(result);
      setPhase('verdict');
    } catch (error) {
      console.error("Submit Error:", error);
      alert("发生错误: " + error.message);
      setPhase('court'); // Go back to start
    }
  };

  const handleVerdictAccept = () => {
    setPhase('restoration');
  };

  // 如果还没开始，显示开场动画
  if (!hasStarted) {
    return <IntroScreen onStart={() => setHasStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-cat-base flex flex-col items-center justify-center p-4 font-sans text-cat-text overflow-hidden">
      <header className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-cat-primary flex items-center gap-2">
          🐱 猫猫法官 <span className="text-sm text-cat-muted font-normal">Cat Judge</span>
        </h1>
        <div className="text-sm text-cat-muted">
          {phase === 'court' && '案件陈述中...'}
          {phase === 'loading' && '猫猫法官正在思考...'}
          {phase === 'verdict' && '本庭宣判'}
          {phase === 'restoration' && '关系修复'}
        </div>
      </header>

      <main className="w-full max-w-4xl bg-white/50 backdrop-blur-sm rounded-3xl shadow-xl p-6 min-h-[600px] relative overflow-hidden border border-white/60">
        <AnimatePresence mode="wait">
          {phase === 'court' && (
            <motion.div
              key="court"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full"
            >
              <CourtSession onSubmit={handleCaseSubmit} />
            </motion.div>
          )}

          {phase === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <div className="text-6xl animate-bounce mb-4">😼</div>
              <p className="text-xl font-bold text-cat-primary">法官正在吃罐头思考中...</p>
              <p className="text-sm text-cat-muted">Judge Cat is thinking...</p>
            </motion.div>
          )}

          {phase === 'verdict' && (
            <motion.div
              key="verdict"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <TheVerdict caseData={caseData} verdictData={verdictData} onAccept={handleVerdictAccept} setVerdictData={setVerdictData} />
            </motion.div>
          )}

          {phase === 'restoration' && (
            <motion.div
              key="restoration"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full"
            >
              <Restoration verdictData={verdictData} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-8 text-cat-muted text-xs text-center">
        Powered by AI & Catnip 🐾
      </footer>
    </div>
  );
}

export default App;
