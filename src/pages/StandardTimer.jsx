import React from 'react';
import { Play, Plus, Minus } from 'lucide-react';
import { Layout } from '../components/Layout';
import { formatTime } from '../utils/formatters';

const StandardTimer = ({
  setPage,
  startTimer,
  workTime,
  setWorkTime,
  restTime,
  setRestTime,
  rounds,
  setRounds
}) => {
  return (
    <Layout
      showBackButton
      onBack={() => setPage('main-home')}
      title="Standard Timer"
    >
      <div className="card-primary">
        <div className="space-y-4">
          {/* Work Time */}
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

          {/* Rest Time */}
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

          {/* Rounds */}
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
        </div>

        <button
          onClick={startTimer}
          disabled={workTime === 0 || restTime === 0 || rounds === 0}
          className={`w-full mt-6 py-4 rounded-lg font-bold text-xl flex items-center justify-center gap-2 ${
            workTime === 0 || restTime === 0 || rounds === 0
              ? 'bg-gray-600 cursor-not-allowed'
              : 'btn-gradient-primary'
          }`}
        >
          <Play size={24} fill="currentColor" />
          START WORKOUT
        </button>
      </div>
    </Layout>
  );
};

export default StandardTimer;