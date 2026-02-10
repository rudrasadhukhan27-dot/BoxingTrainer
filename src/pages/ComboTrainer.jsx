import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Plus, Minus } from 'lucide-react';
import { Layout } from '../components/Layout';
import { speak } from '../utils/audio';

const ComboTrainer = ({ setPage }) => {
  const [level, setLevel] = useState('beginner');
  const [workTime, setWorkTime] = useState(180);
  const [restTime, setRestTime] = useState(60);
  const [rounds, setRounds] = useState(3);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isWork, setIsWork] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [comboSpeed, setComboSpeed] = useState('intermediate');
  const [currentCombo, setCurrentCombo] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [comboRepeatCount, setComboRepeatCount] = useState(0);
  const [isComboPlaying, setIsComboPlaying] = useState(false);
  
  const timerIntervalRef = useRef(null);
  const comboIntervalRef = useRef(null);
  const audioContextRef = useRef(null);

  const combos = {
    beginner: [
      { name: "1-2", steps: ["1", "2"] },
      { name: "1-1-2", steps: ["1", "1", "2"] },
      { name: "1-2-3", steps: ["1", "2", "3"] },
      { name: "1-2-1", steps: ["1", "2", "1"] },
      { name: "2-3-2", steps: ["2", "3", "2"] },
      { name: "1-2-Slip Right", steps: ["1", "2", "Slip Right"] },
      { name: "1-2-3-Slip Left", steps: ["1", "2", "3", "Slip Left"] },
      { name: "1-2-Step Back", steps: ["1", "2", "Step Back"] },
      { name: "2-1-1", steps: ["2", "1", "1"] },
      { name: "1-2-Pivot Left", steps: ["1", "2", "Pivot Left"] },
      { name: "1-1-2-3", steps: ["1", "1", "2", "3"] },
      { name: "1-2-Duck", steps: ["1", "2", "Duck"] },
      { name: "3B-2-3", steps: ["3B", "2", "3"] },
      { name: "1-2-3B-3", steps: ["1", "2", "3B", "3"] }
    ],
    intermediate: [
      { name: "1-6-3-2", steps: ["1", "6", "3", "2"] },
      { name: "1-2-5-2", steps: ["1", "2", "5", "2"] },
      { name: "1-2-3-Slip Right-2-3", steps: ["1", "2", "3", "Slip Right", "2", "3"] },
      { name: "2-3-Roll Left-6-3", steps: ["2", "3", "Roll Left", "6", "3"] },
      { name: "1-2-3-Step Left-4", steps: ["1", "2", "3", "Step Left", "4"] },
      { name: "1-2-3-2-Duck-6", steps: ["1", "2", "3", "2", "Duck", "6"] },
      { name: "3-2-3-Bob", steps: ["3", "2", "3", "Bob"] },
      { name: "1-Slip Right-2-3-2", steps: ["1", "Slip Right", "2", "3", "2"] },
      { name: "2-3-2-Pivot Right", steps: ["2", "3", "2", "Pivot Right"] },
      { name: "1-2-5-6-3", steps: ["1", "2", "5", "6", "3"] },
      { name: "2B-3B-2-3", steps: ["2B", "3B", "2", "3"] },
      { name: "1-2-5B-6B-3", steps: ["1", "2", "5B", "6B", "3"] }
    ],
    advanced: [
      { name: "1-2-Slip Left-3-6-4", steps: ["1", "2", "Slip Left", "3", "6", "4"] },
      { name: "1-6-3-2-Slip Right-5-2", steps: ["1", "6", "3", "2", "Slip Right", "5", "2"] },
      { name: "2-Roll Left-3-Slip Right-6-3-2", steps: ["2", "Roll Left", "3", "Slip Right", "6", "3", "2"] },
      { name: "1-Slip Right-2-Bob-3-6-Step Left-4", steps: ["1", "Slip Right", "2", "Bob", "3", "6", "Step Left", "4"] },
      { name: "3-2-3-Duck-5-6-Pivot Left", steps: ["3", "2", "3", "Duck", "5", "6", "Pivot Left"] },
      { name: "1-2-3-Weave Right-4-5-6", steps: ["1", "2", "3", "Weave Right", "4", "5", "6"] },
      { name: "Slip Left-3-2-5-Slip Right-2-3", steps: ["Slip Left", "3", "2", "5", "Slip Right", "2", "3"] },
      { name: "1-2-Pull Back-1-2-3-2", steps: ["1", "2", "Pull Back", "1", "2", "3", "2"] },
      { name: "2-3-2-Roll Right-6-3-Pivot Left-2", steps: ["2", "3", "2", "Roll Right", "6", "3", "Pivot Left", "2"] },
      { name: "3B-3-2B-2-5-6", steps: ["3B", "3", "2B", "2", "5", "6"] },
      { name: "1-2-3B-Bob-5B-6B-3", steps: ["1", "2", "3B", "Bob", "5B", "6B", "3"] },
      { name: "2B-3B-Weave Left-4B-5-6-2", steps: ["2B", "3B", "Weave Left", "4B", "5", "6", "2"] }
    ]
  };

  const voiceCallouts = {
    "1": "Jab", "2": "Cross", "3": "Lead Hook", "4": "Rear Hook", "5": "Lead Uppercut", "6": "Rear Uppercut",
    "3B": "Lead Hook Body", "4B": "Rear Hook Body", "5B": "Lead Uppercut Body", "6B": "Rear Uppercut Body", "2B": "Cross Body",
    "Slip Right": "Slip Right", "Slip Left": "Slip Left",
    "Duck": "Duck", "Bob": "Weave", 
    "Weave Right": "Weave Right", "Weave Left": "Weave Left",
    "Roll Right": "Roll Right", "Roll Left": "Roll Left",
    "Step Back": "Step Back", "Step Left": "Step Left", "Step Right": "Step Right",
    "Pivot Left": "Pivot Left", "Pivot Right": "Pivot Right", "Pull Back": "Pull Back"
  };

  const speedSettings = { beginner: 1000, intermediate: 700, advanced: 350 };

  const getPunchSide = (step) => {
    if (['1', '3', '5', '3B', '5B'].includes(step)) return 'left';
    if (['2', '4', '6', '2B', '4B', '6B'].includes(step)) return 'right';
    return 'center';
  };

  const isBodyShot = (s) => s && s.includes('B');
  const isPunch = (s) => ['1', '2', '3', '4', '5', '6', '3B', '4B', '5B', '6B', '2B'].includes(s);
  const isDefense = (s) => s && (s.includes('Slip') || s.includes('Duck') || s.includes('Roll') || s.includes('Bob') || s.includes('Weave'));
  const isFootwork = (s) => s && (s.includes('Step') || s.includes('Pivot') || s.includes('Pull'));

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const selectRandomCombo = () => {
    const availableCombos = combos[level];
    const randomCombo = availableCombos[Math.floor(Math.random() * availableCombos.length)];
    return randomCombo;
  };

  const startNewCombo = () => {
    const newCombo = selectRandomCombo();
    setCurrentCombo(newCombo);
    setCurrentStep(0);
    setComboRepeatCount(0);
    setIsComboPlaying(true);
  };

  const startWorkout = () => {
    setTimeRemaining(workTime);
    setCurrentRound(1);
    setIsWork(true);
    setIsRunning(true);
    startNewCombo();
  };

  const stopWorkout = () => {
    setIsRunning(false);
    setIsComboPlaying(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (comboIntervalRef.current) clearInterval(comboIntervalRef.current);
    window.speechSynthesis.cancel();
    setCurrentCombo(null);
  };

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      if (isWork) {
        setIsWork(false);
        setTimeRemaining(restTime);
        setIsComboPlaying(false);
        if (comboIntervalRef.current) clearInterval(comboIntervalRef.current);
      } else {
        if (currentRound < rounds) {
          setCurrentRound(prev => prev + 1);
          setIsWork(true);
          setTimeRemaining(workTime);
          startNewCombo();
        } else {
          setIsRunning(false);
          setIsComboPlaying(false);
        }
      }
    }
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isRunning, timeRemaining, isWork, currentRound, rounds, workTime, restTime]);

  // In your ComboTrainer.jsx, find this useEffect (around line 150)
useEffect(() => {
  if (isComboPlaying && currentCombo && isWork) {
    const currentMove = currentCombo.steps[currentStep];
    if (voiceEnabled && currentMove) {
      const callout = voiceCallouts[currentMove] || currentMove;
      speak(callout);
    }
    // CRITICAL: Set head preparation BEFORE the move
    const preparationTime = speedSettings[comboSpeed] * 0.3; // 30% for anticipation
    
    comboIntervalRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        const next = prev + 1;
        if (next >= currentCombo.steps.length) {
          setComboRepeatCount((count) => {
            const newCount = count + 1;
            if (newCount < 5) {
              setCurrentStep(0);
              return newCount;
            } else {
              const newCombo = selectRandomCombo();
              setCurrentCombo(newCombo);
              setCurrentStep(0);
              return 0;
            }
          });
          return 0;
        }
        return next;
      });
    }, speedSettings[comboSpeed]);
  } else {
    if (comboIntervalRef.current) clearInterval(comboIntervalRef.current);
  }
  return () => {
    if (comboIntervalRef.current) clearInterval(comboIntervalRef.current);
  };
}, [isComboPlaying, currentCombo, currentStep, isWork, comboSpeed, voiceEnabled]);

const MirrorFighter = () => {
  if (!currentCombo) return null;
  const currentMove = currentCombo.steps[currentStep];
  const isPunchMove = isPunch(currentMove);
  const isDefenseMove = isDefense(currentMove);
  const isFootworkMove = isFootwork(currentMove);
  const isBody = isBodyShot(currentMove);
  
  // Get the NEXT move in the combo for anticipation
  const nextStepIndex = (currentStep + 1) % currentCombo.steps.length;
  const nextMove = currentCombo.steps[nextStepIndex];
  const isNextMoveDefense = isDefense(nextMove);
  const nextMoveSide = getPunchSide(nextMove);
  const currentMoveSide = getPunchSide(currentMove);
  
  // Determine which leg is active based on footwork move
  const getActiveLeg = () => {
    if (!isFootworkMove || !isComboPlaying) return { left: false, right: false };
    
    const move = currentMove.toLowerCase();
    if (move.includes('left')) return { left: true, right: false };
    if (move.includes('right')) return { left: false, right: true };
    if (move.includes('back') || move.includes('pivot')) return { left: true, right: true };
    return { left: false, right: false };
  };
  
  // ANTICIPATE head movement based on NEXT defense move
  // ROLL now uses same duck/bob downward movement
  const getHeadMovement = () => {
    // If NEXT move is defense, prepare for it NOW
    if (isNextMoveDefense && isComboPlaying) {
      const move = nextMove.toLowerCase();
      if (move.includes('slip left')) return { x: -25, y: 0, type: 'slip' };
      if (move.includes('slip right')) return { x: 25, y: 0, type: 'slip' };
      // Both Bob/Duck AND Roll use the same downward movement
      if (move.includes('bob') || move.includes('duck') || move.includes('roll')) 
        return { x: 0, y: 30, type: 'duck' };
    }
    
    // If CURRENT move is defense, execute it immediately
    if (isDefenseMove && isComboPlaying) {
      const move = currentMove.toLowerCase();
      if (move.includes('slip left')) return { x: -25, y: 0, type: 'slip', active: true };
      if (move.includes('slip right')) return { x: 25, y: 0, type: 'slip', active: true };
      // Both Bob/Duck AND Roll use the same downward movement
      if (move.includes('bob') || move.includes('duck') || move.includes('roll')) 
        return { x: 0, y: 30, type: 'duck', active: true };
    }
    
    return { x: 0, y: 0, type: 'none', active: false };
  };
  
  const activeLeg = getActiveLeg();
  const headMovement = getHeadMovement();

  return (
    <div className="flex items-center justify-center relative min-h-[400px] overflow-visible">
      <div className="relative max-w-full overflow-visible">
        <div className="relative inline-block" style={{ transform: 'scale(0.9)' }}>
          <svg 
            width="300" 
            height="400" 
            viewBox="0 0 300 400"
            className="overflow-visible"
          >
            {/* Head with ANTICIPATORY movement */}
            <g className={`${headMovement.active ? 'head-move-active' : isNextMoveDefense ? 'head-prepare-next' : ''}`}
               style={{
                 transform: `translateX(${headMovement.x}px) translateY(${headMovement.y}px)`,
                 transformOrigin: 'center bottom',
               }}>
              <circle cx="150" cy="70" r="38" fill="#374151" stroke="#9CA3AF" strokeWidth="3"
                      className={`${isDefenseMove && isComboPlaying ? "stroke-blue-400" : isNextMoveDefense ? "stroke-blue-300" : ""}`}/>
              <circle cx="140" cy="65" r="6" fill="#1F2937"/>
              <circle cx="160" cy="65" r="6" fill="#1F2937"/>
              <path d="M 140 80 Q 150 87 160 80" stroke="#1F2937" strokeWidth="2" fill="none"/>
              
              {/* Defense Movement Trail - only show when active */}
              {headMovement.active && headMovement.type !== 'none' && (
                <>
                  {headMovement.type === 'slip' && (
                    <path d={`M 150 70 Q ${150 + headMovement.x * 1.5} ${70} ${150 + headMovement.x} ${70}`} 
                          stroke="#60A5FA" 
                          strokeWidth="3" 
                          fill="none" 
                          opacity="0.6"
                          strokeDasharray="8,4"/>
                  )}
                  {headMovement.type === 'duck' && (
                    <path d="M 140 70 Q 150 100 160 70" 
                          stroke="#60A5FA" 
                          strokeWidth="3" 
                          fill="none" 
                          opacity="0.6"
                          strokeDasharray="8,4"/>
                  )}
                </>
              )}
            </g>
            
            {/* Neck - moves with head */}
            <rect x="145" y="105" width="10" height="15" rx="3" 
                  fill="#374151" 
                  stroke="#9CA3AF" 
                  strokeWidth="2"
                  className={`${isDefenseMove && isComboPlaying ? 'stroke-blue-400' : isNextMoveDefense ? 'stroke-blue-300' : ''}`}
                  style={{
                    transform: `translateX(${headMovement.x * 0.3}px) translateY(${headMovement.y * 0.3}px)`,
                  }}/>
            
            {/* Body */}
            <rect x="120" y="120" width="60" height="75" rx="10" 
                  fill={isBody && isPunchMove && isComboPlaying ? "#CA8A04" : "#374151"} 
                  stroke="#9CA3AF" strokeWidth="3"/>
            
            {isBody && isPunchMove && isComboPlaying && (
              <circle cx="150" cy="157" r="22" fill="#EF4444" opacity="0.6" className="animate-ping"/>
            )}
            
            {/* Left Arm - Use current move side */}
            <g className={`transition-all duration-100 origin-right ${currentMoveSide === 'left' && isComboPlaying && isPunchMove ? (isBody ? 'translate-x-[-40px] translate-y-[40px]' : 'translate-x-[-55px]') : ''}`}>
              <rect x="70" y="130" width="50" height="20" rx="10" fill="#374151" stroke="#9CA3AF" strokeWidth="3"/>
              <rect x="40" y="145" width="35" height="17" rx="8" fill="#4B5563" stroke="#9CA3AF" strokeWidth="3"/>
              <circle cx="35" cy="153" r="15" fill="#EF4444" stroke="#FCA5A5" strokeWidth="3" 
                      className={currentMoveSide === 'left' && isComboPlaying && isPunchMove ? "animate-pulse-fast" : ""}/>
            </g>
            
            {/* Right Arm - Use current move side */}
            <g className={`transition-all duration-100 origin-left ${currentMoveSide === 'right' && isComboPlaying && isPunchMove ? (isBody ? 'translate-x-[40px] translate-y-[40px]' : 'translate-x-[55px]') : ''}`}>
              <rect x="180" y="130" width="50" height="20" rx="10" fill="#374151" stroke="#9CA3AF" strokeWidth="3"/>
              <rect x="225" y="145" width="35" height="17" rx="8" fill="#4B5563" stroke="#9CA3AF" strokeWidth="3"/>
              <circle cx="265" cy="153" r="15" fill="#EF4444" stroke="#FCA5A5" strokeWidth="3" 
                      className={currentMoveSide === 'right' && isComboPlaying && isPunchMove ? "animate-pulse-fast" : ""}/>
            </g>
            
            {/* Left Leg - SEPARATED */}
            <g className={`transition-all duration-150 ${activeLeg.left ? 'translate-y-[-15px]' : ''}`}>
              <rect x="120" y="195" width="18" height="85" rx="10" 
                    fill="#374151" 
                    stroke={activeLeg.left ? "#FBBF24" : "#9CA3AF"} 
                    strokeWidth={activeLeg.left ? "4" : "3"}
                    className={activeLeg.left ? "shadow-lg shadow-yellow-500/50" : ""}/>
              <ellipse cx="129" cy="285" rx="15" ry="8" 
                       fill={activeLeg.left ? "#F59E0B" : "#1F2937"} 
                       stroke={activeLeg.left ? "#FBBF24" : "#9CA3AF"} 
                       strokeWidth={activeLeg.left ? "3" : "2"}/>
              {/* Left foot indicator */}
              {activeLeg.left && (
                <circle cx="129" cy="285" r="10" fill="#FBBF24" opacity="0.5" className="animate-pulse-fast"/>
              )}
            </g>
            
            {/* Right Leg - SEPARATED */}
            <g className={`transition-all duration-150 ${activeLeg.right ? 'translate-y-[-15px]' : ''}`}>
              <rect x="162" y="195" width="18" height="85" rx="10" 
                    fill="#374151" 
                    stroke={activeLeg.right ? "#FBBF24" : "#9CA3AF"} 
                    strokeWidth={activeLeg.right ? "4" : "3"}
                    className={activeLeg.right ? "shadow-lg shadow-yellow-500/50" : ""}/>
              <ellipse cx="171" cy="285" rx="15" ry="8" 
                       fill={activeLeg.right ? "#F59E0B" : "#1F2937"} 
                       stroke={activeLeg.right ? "#FBBF24" : "#9CA3AF"} 
                       strokeWidth={activeLeg.right ? "3" : "2"}/>
              {/* Right foot indicator */}
              {activeLeg.right && (
                <circle cx="171" cy="285" r="10" fill="#FBBF24" opacity="0.5" className="animate-pulse-fast"/>
              )}
            </g>
          </svg>
          
          {/* NEXT MOVE PREVIEW (for debugging/anticipation) */}
          {isNextMoveDefense && isComboPlaying && !isDefenseMove && (
            <div className="absolute top-[-40px] left-1/2 transform -translate-x-1/2 opacity-70">
              <div className="bg-blue-300 text-blue-900 text-xs px-3 py-1 rounded-full font-bold">
                Next: {nextMove}
              </div>
            </div>
          )}
          
          {/* Punch Labels */}
          {isPunchMove && isComboPlaying && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8">
              <div className={`${isBody ? 'bg-yellow-500 text-black' : 'bg-boxing-red text-white'} px-5 py-2 rounded-lg font-black text-2xl shadow-boxing-primary animate-pulse-fast border-2 border-white`}>
                {currentMove}
              </div>
            </div>
          )}
          
          {/* Defense Labels */}
          {isDefenseMove && isComboPlaying && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-blue-500 text-white px-6 py-3 rounded-lg font-black text-2xl shadow-lg animate-pulse-fast border-2 border-white">
                <div className="flex items-center gap-2">
                  {headMovement.type === 'slip' && <span>⚡</span>}
                  {(headMovement.type === 'duck' || currentMove.toLowerCase().includes('roll')) && <span>⬇️</span>}
                  <span>{currentMove}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Footwork Labels */}
          {isFootworkMove && isComboPlaying && (
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-12">
              <div className="bg-green-500 text-white px-6 py-3 rounded-lg font-black text-2xl shadow-lg animate-pulse-fast border-2 border-white">
                <div className="flex items-center gap-3">
                  <span>👣</span>
                  <span>{currentMove}</span>
                  <div className="flex gap-1">
                    {activeLeg.left && (
                      <div className="w-3 h-3 bg-yellow-300 rounded-full animate-bounce-fast"></div>
                    )}
                    {activeLeg.right && (
                      <div className="w-3 h-3 bg-yellow-300 rounded-full animate-bounce-fast"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
  
  return (
    <Layout
      showBackButton
      onBack={() => setPage("technical-home")}
      title="🥊 COMBO TRAINER"
      subtitle="Random Combination Training"
      maxWidth="max-w-5xl"
    >
      <div className="max-w-5xl mx-auto">
        {!isRunning ? (
          <>
            <div className="card-primary mb-4">
              <h3 className="text-xl font-bold mb-4 text-boxing-cream">Round Setup</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-boxing-cream-light mb-2">Work Time</label>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setWorkTime(Math.max(0, workTime - 5))} className="btn-secondary p-2 rounded"><Minus size={16} /></button>
                    <span className="w-20 text-center font-bold text-lg text-boxing-cream">{formatTime(workTime)}</span>
                    <button onClick={() => setWorkTime(workTime + 5)} className="btn-secondary p-2 rounded"><Plus size={16} /></button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-boxing-cream-light mb-2">Rest Time</label>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setRestTime(Math.max(0, restTime - 5))} className="btn-secondary p-2 rounded"><Minus size={16} /></button>
                    <span className="w-20 text-center font-bold text-lg text-boxing-cream">{formatTime(restTime)}</span>
                    <button onClick={() => setRestTime(restTime + 5)} className="btn-secondary p-2 rounded"><Plus size={16} /></button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-boxing-cream-light mb-2">Rounds</label>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setRounds(Math.max(0, rounds - 1))} className="btn-secondary p-2 rounded"><Minus size={16} /></button>
                    <span className="w-16 text-center font-bold text-lg text-boxing-cream">{rounds}</span>
                    <button onClick={() => setRounds(rounds + 1)} className="btn-secondary p-2 rounded"><Plus size={16} /></button>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-primary mb-4">
              <h3 className="text-xl font-bold mb-4 text-boxing-cream">Difficulty Level</h3>
              <div className="grid grid-cols-3 gap-3">
                {['beginner', 'intermediate', 'advanced'].map((lvl) => (
                  <button key={lvl} onClick={() => setLevel(lvl)}
                    className={`py-3 rounded-xl font-bold uppercase text-base transition-colors ${
                      level === lvl ? 'bg-boxing-red text-boxing-cream' : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
                    }`}>
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-primary mb-4">
              <h3 className="text-xl font-bold mb-4 text-boxing-cream">Speed Level</h3>
              <div className="grid grid-cols-3 gap-3">
                {['beginner', 'intermediate', 'advanced'].map((spd) => (
                  <button key={spd} onClick={() => setComboSpeed(spd)}
                    className={`py-3 rounded-xl font-bold uppercase text-base transition-colors ${
                      comboSpeed === spd ? 'bg-yellow-500 text-black' : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
                    }`}>
                    {spd}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-primary mb-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-boxing-cream">Settings</h3>
                <div className="flex gap-2">
                  <button onClick={() => setVoiceEnabled(!voiceEnabled)} className={`p-2 rounded-lg text-xl transition-colors ${voiceEnabled ? 'bg-green-600' : 'bg-gray-800'}`}>🗣️</button>
                  <button onClick={() => setSoundEnabled(!soundEnabled)} className={`p-2 rounded-lg transition-colors ${soundEnabled ? 'bg-blue-600' : 'bg-gray-800'}`}>
                    {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            <button onClick={startWorkout} disabled={workTime === 0 || restTime === 0 || rounds === 0}
              className={`w-full py-4 rounded-xl font-bold text-2xl flex items-center justify-center gap-3 transition-all ${
                workTime === 0 || restTime === 0 || rounds === 0 ? 'bg-gray-600 cursor-not-allowed' : 'btn-gradient-primary'
              }`}>
              <Play size={28} /> START WORKOUT
            </button>

            <div className="mt-4 card-primary">
              <h4 className="text-lg font-bold mb-3 text-boxing-cream">Boxing Guide</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h5 className="font-bold mb-2 text-boxing-red">Punches</h5>
                  <div className="space-y-1 text-boxing-cream"><div><b>1:</b> Jab</div><div><b>2:</b> Cross</div><div><b>3:</b> Lead Hook</div><div><b>4:</b> Rear Hook</div><div><b>5:</b> Lead Uppercut</div><div><b>6:</b> Rear Uppercut</div></div>
                </div>
                <div>
                  <h5 className="font-bold mb-2 text-yellow-400">Body Shots</h5>
                  <div className="space-y-1 text-boxing-cream"><div><b>3B:</b> Lead Hook Body</div><div><b>4B:</b> Rear Hook Body</div><div><b>5B:</b> Lead Uppercut Body</div><div><b>6B:</b> Rear Uppercut Body</div><div><b>2B:</b> Cross Body</div></div>
                </div>
                <div>
                  <h5 className="font-bold mb-2 text-blue-400">Defense & Movement</h5>
                  <div className="space-y-1 text-boxing-cream"><div>Slip Left/Right</div><div>Roll Left/Right</div><div>Duck / Weave</div><div>Step Back/Left/Right</div><div>Pivot Left/Right</div></div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="card-primary">
            <div className="text-center mb-6">
              <div className="text-yellow-400 text-2xl font-bold mb-2">Round {currentRound} / {rounds}</div>
              <div className={`text-7xl font-bold mb-4 font-mono ${isWork ? 'text-boxing-red' : 'text-green-500'}`}>{formatTime(timeRemaining)}</div>
              <div className={`text-3xl font-bold py-3 px-6 rounded-lg inline-block ${isWork ? 'bg-boxing-red' : 'bg-green-600'}`}>
                {isWork ? 'WORK' : 'REST'}
              </div>
            </div>

            {isWork && currentCombo && (
              <div className="mb-6">
                <div className="text-center mb-4">
                  <div className="text-2xl font-bold text-yellow-400 mb-2">{currentCombo.name}</div>
                  <div className="text-lg text-boxing-cream-light">Repeat {comboRepeatCount + 1} of 5</div>
                </div>
                <MirrorFighter />
                <div className="mt-4 flex justify-center gap-2 flex-wrap">
                  {currentCombo.steps.map((step, idx) => (
                    <div key={idx} className={`px-3 py-2 rounded-lg border-2 transition-all ${idx === currentStep && isComboPlaying ? 'bg-boxing-red border-red-400 scale-110' : idx < currentStep ? 'bg-green-700 border-green-500 opacity-60' : 'bg-gray-700 border-gray-600'}`}>
                      <div className="text-base font-bold text-boxing-cream">{step}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button onClick={stopWorkout} className="w-full py-4 bg-gray-800 text-boxing-cream hover:bg-gray-700 rounded-xl font-bold text-xl flex items-center justify-center gap-3 transition-colors">
              <Pause size={24} /> STOP WORKOUT
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ComboTrainer;