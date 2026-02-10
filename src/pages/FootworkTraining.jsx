import React, { useState, useEffect, useRef } from 'react';
import { Pause, Volume2, VolumeX } from 'lucide-react';
import { Layout } from '../components/Layout';
import { formatTime } from '../utils/formatters';
import { speak } from '../utils/audio';
import { footworkMovements, getMovementCallout } from '../utils/constants';

const FootworkTraining = ({
  setPage,
  workTime,
  restTime,
  rounds,
  speed,
  stopDrill
}) => {
  const [currentRound, setCurrentRound] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(workTime);
  const [isWork, setIsWork] = useState(true);
  const [isRunning, setIsRunning] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [currentMove, setCurrentMove] = useState('');

  const timerIntervalRef = useRef(null);
  const drillIntervalRef = useRef(null);

  const footworkMoves = footworkMovements;

  const drillIntervalTiming = {
    beginner: 1500,
    intermediate: 1200,
    advanced: 1000
  };

  const getRandomMove = () => {
    return footworkMoves[Math.floor(Math.random() * footworkMoves.length)];
  };

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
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
          stopDrill();
        }
      }
    }

    return () => clearInterval(timerIntervalRef.current);
  }, [isRunning, timeRemaining, isWork, currentRound, rounds, workTime, restTime]);

  useEffect(() => {
    if (isRunning && isWork) {
      const announceNextDrill = () => {
        if (!isRunning || !isWork) return;

        const randomMove = getRandomMove();
        setCurrentMove(randomMove);

        if (voiceEnabled) {
          const calloutText = getMovementCallout(randomMove);
          speak(calloutText);
        }

        drillIntervalRef.current = setTimeout(() => {
          if (isRunning && isWork) {
            announceNextDrill();
          }
        }, drillIntervalTiming[speed]);
      };

      announceNextDrill();

      return () => {
        if (drillIntervalRef.current) {
          clearTimeout(drillIntervalRef.current);
        }
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      };
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setCurrentMove('');
    }
  }, [isRunning, isWork, speed, voiceEnabled]);

  return (
    <Layout
      showBackButton
      onBack={stopDrill}
      title="FOOTWORK TRAINING"
      subtitle="Continuous Footwork Drills"
      maxWidth="max-w-4xl"
    >
      <div className="card-primary">
        <div className="text-center mb-6">
          <div className="text-yellow-400 text-2xl font-bold mb-2">
            Round {currentRound} / {rounds}
          </div>
          <div className={`text-7xl font-bold mb-4 font-mono ${isWork ? 'text-boxing-red' : 'text-green-500'}`}>
            {formatTime(timeRemaining)}
          </div>
          <div className={`text-3xl font-bold py-3 px-6 rounded-lg inline-block ${isWork ? 'bg-boxing-red' : 'bg-green-600'}`}>
            {isWork ? 'WORK' : 'REST'}
          </div>
        </div>

        

        {isWork && currentMove && (
          <div className="text-center mb-8">
            <div className="bg-yellow-500 text-black text-4xl font-bold py-8 px-6 rounded-lg shadow-2xl animate-pulse border-2 border-yellow-300">
              {currentMove.toUpperCase()}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-700">
          <div className="flex gap-2">
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              className={`p-2 rounded-lg ${voiceEnabled ? 'bg-green-600' : 'bg-gray-800'}`}
              title={voiceEnabled ? "Voice On" : "Voice Off"}
            >
              {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>

            <div className="px-3 py-2 bg-gray-800 rounded-lg">
              <span className="text-boxing-cream-light">Speed: </span>
              <span className="font-bold text-yellow-400 capitalize">
                {speed}
              </span>
            </div>
          </div>

          <button
            onClick={stopDrill}
            className="px-6 py-3 bg-gray-800 text-boxing-cream hover:bg-gray-700 rounded-lg font-bold flex items-center gap-2 transition-colors"
          >
            <Pause size={20} /> Stop Drill
          </button>
        </div>

        

        <div className="mt-4 text-center text-boxing-cream-light text-sm">
          {speed === 'beginner' && "New movement every 1.5 seconds"}
          {speed === 'intermediate' && "New movement every 1.2 seconds"}
          {speed === 'advanced' && "New movement every 1.0 second"}
        </div>
      </div>
    </Layout>
  );
};

export default FootworkTraining;
