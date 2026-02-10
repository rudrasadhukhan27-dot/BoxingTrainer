import React from 'react';
import { formatTime } from '../utils/formatters';

const TimerRunning = ({
  setPage,
  stopWorkout,
  currentRound,
  rounds,
  timeRemaining,
  isWork
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="text-boxing-red text-2xl font-bold mb-4">
            Round {currentRound} / {rounds}
          </div>
          <div
            className={`text-8xl font-bold mb-4 font-mono ${
              isWork ? 'text-boxing-red' : 'text-green-500'
            }`}
          >
            {formatTime(timeRemaining)}
          </div>
          <div
            className={`text-4xl font-bold py-4 px-8 rounded-lg inline-block ${
              isWork ? 'bg-boxing-red' : 'bg-green-600'
            }`}
          >
            {isWork ? 'WORK' : 'REST'}
          </div>
        </div>
        
        <button
          onClick={stopWorkout}
          className="w-full py-4 bg-gray-800 text-boxing-cream hover:bg-gray-700 rounded-lg font-bold text-xl transition-colors"
        >
          STOP WORKOUT
        </button>
      </div>
    </div>
  );
};

export default TimerRunning;