import React from 'react';
import { ChevronRight, ArrowLeft } from 'lucide-react';

const TechnicalHome = ({ setPage }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex flex-col items-center justify-center">
      <button
        onClick={() => setPage('main-home')}
        className="absolute top-6 left-6 flex items-center gap-2 text-boxing-cream hover:text-white transition-colors"
      >
        <ArrowLeft /> Back to Home
      </button>

      <h1 className="text-4xl font-bold text-center mb-4 text-gradient-primary">
        Technical Practice
      </h1>
      <p className="text-center text-boxing-cream-light mb-12">Select Your Drill Type</p>

      <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory w-full max-w-5xl">
        {/* Footwork Card */}
        <div
          onClick={() => setPage('footwork-setup')}
          className="min-w-[280px] flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-105"
        >
          <div className="card-primary h-48 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-boxing-cream">Footwork Drills</h3>
            <p className="text-boxing-cream-light text-sm">Movement & positioning</p>
            <div className="flex justify-end">
              <ChevronRight size={32} className="text-boxing-red" />
            </div>
          </div>
        </div>

        {/* Head Movement Card */}
        <div
          onClick={() => setPage('headmovement-setup')}
          className="min-w-[280px] flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-105"
        >
          <div className="card-primary h-48 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-boxing-cream">Head Movement</h3>
            <p className="text-boxing-cream-light text-sm">Defensive techniques</p>
            <div className="flex justify-end">
              <ChevronRight size={32} className="text-boxing-red" />
            </div>
          </div>
        </div>

        {/* Combinations Card */}
        <div
          onClick={() => setPage('combo-trainer')}
          className="min-w-[280px] flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-105"
        >
          <div className="card-primary h-48 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-boxing-cream">Combinations</h3>
            <p className="text-boxing-cream-light text-sm">Punch sequences</p>
            <div className="flex justify-end">
              <ChevronRight size={32} className="text-boxing-red" />
            </div>
          </div>
        </div>

        {/* Mixed Drills Card */}
        <div
          onClick={() => setPage('mixed-selection')}
          className="min-w-[280px] flex-shrink-0 snap-center cursor-pointer transform transition-all hover:scale-105"
        >
          <div className="card-secondary h-48 flex flex-col justify-between">
            <h3 className="text-2xl font-bold text-boxing-cream">Mixed Drills</h3>
            <p className="text-boxing-cream-light text-sm">Combine multiple skills</p>
            <div className="flex justify-end">
              <ChevronRight size={32} className="text-boxing-blue" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalHome;