import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { formatTime } from '../utils/formatters';

const DrillRunning = ({
  setPage,
  stopWorkout,
  currentRound,
  rounds,
  timeRemaining,
  isWork,
  currentDrill,
  voiceEnabled,
  setVoiceEnabled
}) => {
  // Fix: Extract drill name if it's an object
  const drillName = typeof currentDrill === 'string' 
    ? currentDrill 
    : currentDrill?.name || currentDrill;
    
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="text-boxing-red text-2xl font-bold mb-4">
            Round {currentRound} / {rounds}
          </div>
          <div
            className={`text-7xl font-bold mb-4 font-mono ${
              isWork ? 'text-boxing-red' : 'text-green-500'
            }`}
          >
            {formatTime(timeRemaining)}
          </div>
          <div
            className={`text-3xl font-bold py-4 px-8 rounded-lg inline-block mb-8 ${
              isWork ? 'bg-boxing-red' : 'bg-green-600'
            }`}
          >
            {isWork ? 'WORK' : 'REST'}
          </div>
          
          {isWork && drillName && (
            <div className="bg-yellow-500 text-black text-4xl font-bold py-8 px-6 rounded-lg shadow-2xl animate-pulse border-2 border-yellow-300">
              {typeof drillName === 'string' ? drillName.toUpperCase() : drillName}
            </div>
          )}
        </div>
        
        <div className="flex gap-3 mb-4">
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`p-3 rounded-lg flex-1 font-bold transition-colors flex items-center justify-center gap-2 ${
              voiceEnabled ? 'bg-green-600 text-white' : 'bg-gray-800 text-boxing-cream'
            }`}
            title={voiceEnabled ? "Voice On" : "Voice Off"}
          >
            {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            {voiceEnabled ? 'Voice On' : 'Voice Off'}
          </button>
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

export default DrillRunning;