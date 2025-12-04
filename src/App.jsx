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
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative bg-paper text-ink font-serif">
      {/* Background Elements - Vintage Cafe */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0 opacity-10">
        {/* Simple decorative circles acting as coffee stains or ambient light */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-wood rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-stamp rounded-full blur-[100px]"></div>
      </div>

      <header className="w-full max-w-4xl flex justify-between items-center mb-8 z-10 relative border-b-2 border-wood/20 pb-4">
        <h1 className="text-4xl font-bold flex items-center gap-3 text-ink">
          <span className="text-4xl filter drop-shadow-md">🎩</span>
          <span className="text-wood tracking-wider">猫猫法官 (Cat Judge)</span>
        </h1>
        <div className="text-ink/60 font-serif text-sm bg-white/50 px-4 py-2 rounded-lg border border-wood/20 shadow-sm italic">
          {(() => {
            if (phase === 'court') return '状态：庭审记录中...';
            if (phase === 'loading') return '状态：法官正在斟酌...';
            if (phase === 'verdict') return '状态：判决书已下达';
            if (phase === 'restoration') return '状态：关系修复疗程';
            return '状态：休息中';
          })()}
        </div>
      </header>

      <main className="w-full max-w-4xl paper-card p-8 min-h-[600px] relative z-10">
        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-wood/30 rounded-tl-xl pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-wood/30 rounded-tr-xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-wood/30 rounded-bl-xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-wood/30 rounded-br-xl pointer-events-none"></div>

        <AnimatePresence mode="wait">
          {phase === 'court' && (
            <motion.div
              key="court"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="h-full"
            >
              {errorMsg && (
                <div className="mb-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2">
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
              <div className="text-8xl animate-pulse mb-6 opacity-80">
                ☕
              </div>
              <p className="text-2xl font-bold text-wood mb-2 font-serif">
                法官正在梳理毛发...
              </p>
              <p className="text-sm text-ink/60 italic">
                (正在仔细阅读您的陈述)
              </p>
            </motion.div>
          )}

          {phase === 'verdict' && (
            <motion.div
              key="verdict"
              initial={{ opacity: 0, scale: 0.95 }}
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

      <footer className="mt-8 text-ink/40 text-xs text-center font-serif italic z-10">
        Est. 2025 // Cat Judge & Co. Legal Services
      </footer>
    </div>
  );
}

export default App;
