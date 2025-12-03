import React, { useState, useEffect } from 'react';
import CourtSession from './components/CourtSession';
import TheVerdict from './components/TheVerdict';
import Restoration from './components/Restoration';
import IntroScreen from './components/IntroScreen';
import { AnimatePresence, motion } from 'framer-motion';
import { getVerdict, getJuryOpinions } from './services/api';

function App() {
  // 检查 localStorage 是否跳过开场动画
  const [hasStarted, setHasStarted] = useState(() => {
    return localStorage.getItem('skipIntro') === 'true';
  });

  const [phase, setPhase] = useState('court'); // 'court', 'loading', 'verdict', 'restoration'
  const [loadingStage, setLoadingStage] = useState('verdict'); // 'verdict', 'jury'
  const [caseData, setCaseData] = useState(null);
  const [verdictData, setVerdictData] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleCaseSubmit = async (data) => {
    setCaseData(data);
    setPhase('loading');
    setLoadingStage('analyzing'); // 统一加载状态
    setErrorMsg(null);

    try {
      console.log("Starting parallel analysis...");

      // 并行调用法官和陪审团API
      const [verdict, juryOpinions] = await Promise.all([
        getVerdict(data),
        getJuryOpinions(data)
      ]);

      console.log("Verdict Result:", verdict);
      console.log("Jury Result:", juryOpinions);

      // 合并数据
      const finalVerdict = {
        ...verdict,
        jury: juryOpinions
      };

      setVerdictData(finalVerdict);
      setPhase('verdict');
    } catch (error) {
      console.error("Submit Error:", error);
      setErrorMsg(error.message || "发生未知错误，请重试");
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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Elements - Cyberpunk Neon */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cat-primary/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cat-secondary/10 rounded-full blur-[100px]"></div>
      </div>

      <header className="w-full max-w-4xl flex justify-between items-center mb-8 z-10 relative">
        <h1 className="text-4xl font-bold flex items-center gap-3">
          <span className="text-4xl filter drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">🐱</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cat-primary to-cat-accent neon-text">猫猫法官 (Cat Judge)</span>
        </h1>
        <div className="text-cat-muted font-mono text-sm bg-cat-surface/50 px-3 py-1 rounded-full border border-white/5 shadow-[0_0_10px_rgba(255,255,255,0.05)]">
          {(() => {
            if (phase === 'court') return '状态：庭审进行中';
            if (phase === 'loading') return '状态：正在分析案情...';
            if (phase === 'verdict') return '状态：判决已出';
            if (phase === 'restoration') return '状态：关系修复中';
            return '状态：待机中';
          })()}
        </div>
      </header>

      <main className="w-full max-w-4xl glass-panel rounded-3xl p-6 min-h-[600px] relative overflow-hidden z-10">
        <AnimatePresence mode="wait">
          {phase === 'court' && (
            <motion.div
              key="court"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="h-full"
            >
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 text-red-200 rounded-lg text-sm flex items-center gap-2 backdrop-blur-sm">
                  <span>⚠️</span> {errorMsg}
                </div>
              )}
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
              <div className="text-8xl animate-bounce mb-6 filter drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                😼
              </div>
              <p className="text-2xl font-bold text-cat-primary neon-text mb-2">
                正在分析案情...
              </p>
              <p className="text-sm text-cat-muted font-mono">
                法官与陪审团正在激烈讨论中
              </p>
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

      <footer className="mt-8 text-cat-muted text-xs text-center font-mono z-10 opacity-60">
        系统 ID: CAT_JUDGE_V5.0 // 核心驱动: 猫薄荷引擎
      </footer>
    </div>
  );
}

export default App;
