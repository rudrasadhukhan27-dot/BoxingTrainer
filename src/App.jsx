import React, { useState, useEffect, useRef } from 'react';
import {
  HomePage,
  StandardTimer,
  TechnicalHome,
  FootworkPage,
  HeadMovementSetup,
  HeadMovementTraining, // ADDED IMPORT
  MixedSelection,
  TimerRunning,
  DrillRunning,
  InfoPage,
  ComboTrainer,
} from './pages';
import { playBell, speak } from './utils/audio';
import {
  footworkDrills,
  headMovementDrills,
  footworkMovements,
  headMovementMovements,
  mixedMovements,
  getMovementCallout,
  selectRandomCombo,
  voiceCallouts
} from './utils/constants';
import DrillRunningWithCombo from './pages/DrillRunningWithCombo';

const BoxingTimerApp = () => {
  // State declarations (KEEP ALL OF THESE)
  const [page, setPage] = useState('main-home');
  const [workTime, setWorkTime] = useState(0);
  const [restTime, setRestTime] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isWork, setIsWork] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [drillType, setDrillType] = useState('');
  const [speed, setSpeed] = useState('intermediate');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [currentDrill, setCurrentDrill] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  const intervalRef = useRef(null);
  const drillIntervalRef = useRef(null);
  const audioContextRef = useRef(null);
  const comboIntervalRef = useRef(null); // ADD THIS
  const [currentCombo, setCurrentCombo] = useState(null);
  const [comboStep, setComboStep] = useState(0);
  const [comboName, setComboName] = useState('');
  const [comboRepeatCount, setComboRepeatCount] = useState(0);
  const [lastDrillType, setLastDrillType] = useState('');

  // Timer logic useEffect (KEEP lines 136-180)
  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      // Pass audioContextRef to playBell
      playBell(audioContextRef);

      if (isWork) {
        setIsWork(false);
        setTimeRemaining(restTime);
      } else {
        if (currentRound < rounds) {
          setCurrentRound((prev) => prev + 1);
          setIsWork(true);
          setTimeRemaining(workTime);
        } else {
          setIsRunning(false);
          if (voiceEnabled) {
            speak('Workout complete');
          }
        }
      }
    }

    return () => clearInterval(intervalRef.current);
  }, [
    isRunning,
    timeRemaining,
    isWork,
    currentRound,
    rounds,
    workTime,
    restTime,
  ]);

// Drill announcement useEffect - WITH PROPER TIMEOUT CLEANUP
useEffect(() => {
  if (isRunning && drillType && isWork) {
    let currentComboData = null;
    let comboStepInterval = null;
    let isComboActive = false;
    let currentComboSteps = [];
    let currentStepIndex = 0;
    let movementCounter = 0;
    let comboRepeatCountLocal = 0;
    const MAX_MOVEMENTS_BETWEEN_COMBOS = 5;
    const MAX_COMBO_REPEATS = 3;
    
    // Store ALL timeout IDs for cleanup
    const timeoutIds = [];
    
    // Speed settings matching ComboTrainer.jsx
    const comboStepTiming = {
      beginner: 1800,
      intermediate: 1200,
      advanced: 800
    };
    
    // Timing between regular drills
    const drillIntervalTiming = {
      beginner: 1500,
      intermediate: 1200,
      advanced: 1000
    };
    
    // Helper to set timeout with cleanup tracking
    const setTrackedTimeout = (callback, delay) => {
      const id = setTimeout(() => {
        // Remove this ID from the array when it executes
        const index = timeoutIds.indexOf(id);
        if (index > -1) {
          timeoutIds.splice(index, 1);
        }
        callback();
      }, delay);
      timeoutIds.push(id);
      return id;
    };
    
    const startCombo = (combo) => {
      isComboActive = true;
      currentComboData = combo;
      currentComboSteps = combo.steps;
      currentStepIndex = 0;
      movementCounter = 0; // Reset movement counter
      comboRepeatCountLocal++; // Increment local combo repeat counter
      
      // Set combo state for display
      setCurrentCombo(combo);
      setComboName(combo.name);
      setComboStep(0);
      
      // Speak first step immediately
      if (currentComboSteps.length > 0 && voiceEnabled) {
        const firstStep = currentComboSteps[0];
        const callout = voiceCallouts[firstStep] || firstStep;
        speak(callout);
      }
      
      // Set interval for combo steps
      comboStepInterval = setInterval(() => {
        currentStepIndex++;
        
        if (currentStepIndex < currentComboSteps.length) {
          // Update step display
          setComboStep(currentStepIndex);
          
          // Speak this step
          const step = currentComboSteps[currentStepIndex];
          const callout = voiceCallouts[step] || step;
          if (voiceEnabled) {
            speak(callout);
          }
        } else {
          // Combo finished
          clearInterval(comboStepInterval);
          comboStepInterval = null;
          isComboActive = false;
          currentComboSteps = [];
          currentStepIndex = 0;
          
          // Check if we should get a new combo next time
          if (comboRepeatCountLocal >= MAX_COMBO_REPEATS) {
            currentComboData = null;
            comboRepeatCountLocal = 0;
          }
          
          // Schedule next drill after short pause
          setTrackedTimeout(() => {
            if (isRunning && isWork) {
              announceNextDrill();
            }
          }, 300);
        }
      }, comboStepTiming[speed]);
    };
    
    const announceNextDrill = () => {
      // Double-check we should still be running
      if (!isRunning || !isWork || !drillType) {
        return;
      }
      
      const hasCombos = selectedSkills.includes('combos');
      const hasFootwork = selectedSkills.includes('footwork');
      const hasHeadMovement = selectedSkills.includes('headmovement');
      
      // Check if we should play a combo
      if (hasCombos) {
        const shouldPlayCombo = 
          movementCounter >= MAX_MOVEMENTS_BETWEEN_COMBOS || // Max movements reached
          (!currentComboData && movementCounter === 0); // First time and no combo yet
        
        if (shouldPlayCombo) {
          // Use same combo if available and not exceeded max repeats, otherwise get new one
          const combo = (currentComboData && comboRepeatCountLocal < MAX_COMBO_REPEATS) 
            ? currentComboData 
            : selectRandomCombo(speed);
          
          startCombo(combo);
          return;
        }
      }
      
      // If we get here, play footwork or head movement
      let availableMoves = [];
      if (hasFootwork) availableMoves = [...availableMoves, ...footworkMovements];
      if (hasHeadMovement) availableMoves = [...availableMoves, ...headMovementMovements];
      
      if (availableMoves.length > 0) {
        const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        
        // Update display
        setCurrentDrill(randomMove);
        
        // Clear combo state for non-combo drills
        setCurrentCombo(null);
        setComboStep(0);
        setComboName('');
        
        // Speak the movement
        const calloutText = getMovementCallout(randomMove);
        if (voiceEnabled) {
          speak(calloutText);
        }
        
        // Increment movement counter
        movementCounter++;
        
        // Schedule next drill
        setTrackedTimeout(() => {
          if (isRunning && isWork) {
            announceNextDrill();
          }
        }, drillIntervalTiming[speed]);
      }
    };
    
    // Start the sequence
    announceNextDrill();
    
    // Cleanup function for useEffect
    return () => {
      // Clear the combo step interval
      if (comboStepInterval) {
        clearInterval(comboStepInterval);
      }
      
      // Clear ALL tracked timeouts
      timeoutIds.forEach(id => clearTimeout(id));
      
      // Cancel any ongoing speech
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      
      // Reset local state
      setCurrentCombo(null);
      setComboStep(0);
      setComboName('');
      setCurrentDrill('');
    };
    
  } else {
    // Cleanup when not running
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCurrentDrill('');
    setCurrentCombo(null);
    setComboStep(0);
    setComboName('');
  }
}, [isRunning, drillType, speed, selectedSkills, isWork, voiceEnabled]);


  // Functions to pass to pages (KEEP these functions)
  const startTimer = () => {
    setTimeRemaining(workTime);
    setCurrentRound(1);
    setIsWork(true);
    setIsRunning(true);
    setPage('timer-running');
  };

  const startDrill = (type) => {
    setDrillType(type);
    setTimeRemaining(workTime);
    setCurrentRound(1);
    setIsWork(true);
    setIsRunning(true);
    setCurrentCombo(null);
    setComboStep(0);
    setComboName('');
    setComboRepeatCount(0);
    
    // MODIFIED: Check if it's headmovement and redirect to headmovement-training
    if (type === 'headmovement') {
      setPage('headmovement-training');
    } else {
      setPage('drill-running');
    }
  };

  const stopWorkout = () => {
    // FIRST: Set running to false to stop any new announcements
    setIsRunning(false);
    
    // Clear all intervals
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    if (drillIntervalRef.current) {
      clearInterval(drillIntervalRef.current);
      drillIntervalRef.current = null;
    }
    
    if (comboIntervalRef.current) {
      clearInterval(comboIntervalRef.current);
      comboIntervalRef.current = null;
    }
    
    // Cancel any ongoing speech
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    
    // Reset state
    setPage('main-home');
    setDrillType('');
    setSelectedSkills([]);
    setCurrentDrill('');
    setCurrentCombo(null);
    setComboStep(0);
    setComboName('');
    setComboRepeatCount(0);
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  // Render based on page
  const renderPage = () => {
    switch (page) {
      case 'main-home':
        return <HomePage setPage={setPage} />;

      case 'standard-timer':
        return (
          <StandardTimer
            setPage={setPage}
            startTimer={startTimer}
            workTime={workTime}
            setWorkTime={setWorkTime}
            restTime={restTime}
            setRestTime={setRestTime}
            rounds={rounds}
            setRounds={setRounds}
          />
        );


      case 'technical-home':
        return <TechnicalHome setPage={setPage} />;

      case 'footwork-setup':
        return (
          <FootworkPage
            setPage={setPage}
            workTime={workTime}
            setWorkTime={setWorkTime}
            restTime={restTime}
            setRestTime={setRestTime}
            rounds={rounds}
            setRounds={setRounds}
            speed={speed}
            setSpeed={setSpeed}
          />
        );

      case 'headmovement-setup':
        return (
          <HeadMovementSetup
            setPage={setPage}
            startDrill={() => startDrill('headmovement')}
            workTime={workTime}
            setWorkTime={setWorkTime}
            restTime={restTime}
            setRestTime={setRestTime}
            rounds={rounds}
            setRounds={setRounds}
            speed={speed}
            setSpeed={setSpeed}
          />
        );

      // ADDED: HeadMovementTraining page
      case 'headmovement-training':
        return (
          <HeadMovementTraining
            setPage={setPage}
            workTime={workTime}
            restTime={restTime}
            rounds={rounds}
            speed={speed}
            stopDrill={stopWorkout}
          />
        );

      case 'mixed-selection':
        return (
          <MixedSelection
            setPage={setPage}
            startDrill={() => startDrill('mixed')}
            workTime={workTime}
            setWorkTime={setWorkTime}
            restTime={restTime}
            setRestTime={setRestTime}
            rounds={rounds}
            setRounds={setRounds}
            speed={speed}
            setSpeed={setSpeed}
            selectedSkills={selectedSkills}
            toggleSkill={toggleSkill}
          />
        );

      case 'timer-running':
        return (
          <TimerRunning
            setPage={setPage}
            stopWorkout={stopWorkout}
            currentRound={currentRound}
            rounds={rounds}
            timeRemaining={timeRemaining}
            isWork={isWork}
          />
        );

      case 'drill-running':
        // Check if combos are selected in mixed drills
        if (selectedSkills.includes('combos')) {
          return (
            <DrillRunningWithCombo
              setPage={setPage}
              stopWorkout={stopWorkout}
              currentRound={currentRound}
              rounds={rounds}
              timeRemaining={timeRemaining}
              isWork={isWork}
              currentDrill={currentDrill}
              currentCombo={currentCombo}
              comboStep={comboStep}
              comboName={comboName}
              selectedSkills={selectedSkills}
              speed={speed}
              voiceEnabled={voiceEnabled}
              setVoiceEnabled={setVoiceEnabled}
            />
          );
        } else {
          return (
            <DrillRunning
              setPage={setPage}
              stopWorkout={stopWorkout}
              currentRound={currentRound}
              rounds={rounds}
              timeRemaining={timeRemaining}
              isWork={isWork}
              currentDrill={currentDrill}
              voiceEnabled={voiceEnabled}
              setVoiceEnabled={setVoiceEnabled}
            />
          );
        }

      case 'info':
        return <InfoPage setPage={setPage} />;

      case 'combo-trainer':
        return <ComboTrainer setPage={setPage} />;

      default:
        return <HomePage setPage={setPage} />;
    }
  };

  return renderPage();
};

export default BoxingTimerApp;