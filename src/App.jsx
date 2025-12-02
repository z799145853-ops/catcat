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
    <div className="min-h-screen bg-cat-base flex flex-col items-center justify-center p-4 font-sans text-cat-text overflow-hidden">
      <header className="w-full max-w-4xl flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-cat-primary flex items-center gap-2">
          🐱 猫猫法官 <span className="text-sm text-cat-muted font-normal">Cat Judge</span>
        </h1>
        <div className="text-cat-muted">
          {(() => {
            if (phase === 'court') return '案件陈述中...';
            if (phase === 'loading') return '全庭正在激烈辩论中...';
            if (phase === 'verdict') return '本庭宣判';
            if (phase === 'restoration') return '关系修复';
            return '';
          })()}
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
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm flex items-center gap-2">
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
              <div className="text-6xl animate-bounce mb-4">
                😼
              </div>
              <p className="text-xl font-bold text-cat-primary">
                法官与陪审团正在同步审理中...
              </p>
              <p className="text-sm text-cat-muted">
                Judge & Jury are analyzing...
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

      <footer className="mt-8 text-cat-muted text-xs text-center">
        Powered by AI & Catnip 🐾
      </footer>
    </div>
  );
}

export default App;
