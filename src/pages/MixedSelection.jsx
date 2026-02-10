import React from 'react';
import { Play, Plus, Minus } from 'lucide-react';
import { Layout } from '../components/Layout';
import { formatTime } from '../utils/formatters';

const MixedSelection = ({
  setPage,
  startDrill,
  workTime,
  setWorkTime,
  restTime,
  setRestTime,
  rounds,
  setRounds,
  speed,
  setSpeed,
  selectedSkills,
  toggleSkill,
}) => {
  return (
    <Layout
      showBackButton
      onBack={() => setPage('technical-home')}
      title="MIXED DRILLS"
    >
      <div className="card-primary">
        <h2 className="text-xl font-bold mb-4 text-boxing-cream-light">
          Select Skills (minimum 2)
        </h2>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => toggleSkill('footwork')}
            className={`w-full py-3 rounded-lg font-bold transition-colors ${
              selectedSkills.includes('footwork')
                ? 'bg-boxing-red text-boxing-cream'
                : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
            }`}
          >
            FOOTWORK
          </button>

          <button
            onClick={() => toggleSkill('headmovement')}
            className={`w-full py-3 rounded-lg font-bold transition-colors ${
              selectedSkills.includes('headmovement')
                ? 'bg-boxing-red text-boxing-cream'
                : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
            }`}
          >
            HEAD MOVEMENT
          </button>

          <button
            onClick={() => toggleSkill('combos')}
            className={`w-full py-3 rounded-lg font-bold transition-colors ${
              selectedSkills.includes('combos')
                ? 'bg-yellow-600 text-black'
                : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
            }`}
          >
            COMBINATION SEQUENCES ⚡
          </button>
        </div>

        <div className="space-y-4 pt-4 border-t border-boxing-red border-opacity-30">
          <div className="flex justify-between items-center">
            <span className="text-boxing-cream-light">Work Time</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setWorkTime(Math.max(0, workTime - 5))}
                className="btn-secondary p-2 rounded"
              >
                <Minus size={16} />
              </button>
              <span className="w-20 text-center font-bold text-xl text-boxing-cream">
                {formatTime(workTime)}
              </span>
              <button
                onClick={() => setWorkTime(workTime + 5)}
                className="btn-secondary p-2 rounded"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-boxing-cream-light">Rest Time</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRestTime(Math.max(0, restTime - 5))}
                className="btn-secondary p-2 rounded"
              >
                <Minus size={16} />
              </button>
              <span className="w-20 text-center font-bold text-xl text-boxing-cream">
                {formatTime(restTime)}
              </span>
              <button
                onClick={() => setRestTime(restTime + 5)}
                className="btn-secondary p-2 rounded"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-boxing-cream-light">Rounds</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setRounds(Math.max(0, rounds - 1))}
                className="btn-secondary p-2 rounded"
              >
                <Minus size={16} />
              </button>
              <span className="w-16 text-center font-bold text-xl text-boxing-cream">
                {rounds}
              </span>
              <button
                onClick={() => setRounds(rounds + 1)}
                className="btn-secondary p-2 rounded"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="pt-2">
            <label className="block text-boxing-cream-light mb-2">
              Speed Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['beginner', 'intermediate', 'advanced'].map((level) => (
                <button
                  key={level}
                  onClick={() => setSpeed(level)}
                  className={`py-2 rounded font-bold capitalize transition-colors ${
                    speed === level
                      ? 'bg-boxing-red text-boxing-cream'
                      : 'bg-gray-800 text-boxing-cream-light hover:bg-gray-700'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={startDrill}
          disabled={
            selectedSkills.length < 2 ||
            workTime === 0 ||
            restTime === 0 ||
            rounds === 0
          }
          className={`w-full mt-6 py-4 rounded-lg font-bold text-xl flex items-center justify-center gap-2 ${
            selectedSkills.length < 2 ||
            workTime === 0 ||
            restTime === 0 ||
            rounds === 0
              ? 'bg-gray-600 cursor-not-allowed'
              : 'btn-gradient-primary'
          }`}
        >
          <Play size={24} fill="currentColor" />
          START MIXED DRILL
        </button>
      </div>
    </Layout>
  );
};

export default MixedSelection;
