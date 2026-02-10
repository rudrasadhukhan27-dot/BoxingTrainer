import React from 'react';
import { Layout } from '../components/Layout';

const InfoPage = ({ setPage }) => {
  return (
    <Layout
      showBackButton
      onBack={() => setPage('main-home')}
      title="Movement Guide"
      maxWidth="max-w-2xl"
    >
      {/* Footwork Section */}
      <div className="card-primary mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gradient-primary">
          Footwork Drills
        </h2>
        <div className="space-y-4 text-boxing-cream">
          {/* Step Forward/Backward */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-1">
              <span className="font-bold text-yellow-400">Step F</span>
              <span>Step Forward</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">Step B</span>
              <span>Step Backward</span>
            </div>
            <a
              href="https://www.youtube.com/watch?v=Z7ge2binZ50&list=PL0CPtA2-oGiGTbOE-WBO5M1-E4ToDvWTG&index=3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Step Left/Right */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-1">
              <span className="font-bold text-yellow-400">Step L</span>
              <span>Step Left</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">Step R</span>
              <span>Step Right</span>
            </div>
            <a
              href="https://www.youtube.com/watch?v=oGHfdj3MWdw&list=PL0CPtA2-oGiGTbOE-WBO5M1-E4ToDvWTG&index=4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Pivot Left/Right */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-1">
              <span className="font-bold text-yellow-400">P left</span>
              <span>Pivot Left</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">P right</span>
              <span>Pivot Right</span>
            </div>
            <a
              href="https://www.youtube.com/watch?v=NHPGcoklH9Q&list=PL0CPtA2-oGiGTbOE-WBO5M1-E4ToDvWTG&index=15"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Step Off and Pivot */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-1">
              <span className="font-bold text-yellow-400">SP L</span>
              <span>Step Off and Pivot Left</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">SP R</span>
              <span>Step Off and Pivot Right</span>
            </div>
            <a
              href="https://www.youtube.com/watch?v=lJjeMA0HyTk&list=PL0CPtA2-oGiGTbOE-WBO5M1-E4ToDvWTG&index=14"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Shift */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">Shift</span>
              <span>D'Amato Shift - Switch stance</span>
            </div>
            <a
              href="https://www.youtube.com/watch?v=JnmETqoZtfI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* L Step */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-yellow-400">L step</span>
              <span>L-Step - Lateral angle step</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/TWotH_UZi-Y"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>
        </div>
      </div>

      {/* Head Movement Section */}
      <div className="card-primary">
        <h2 className="text-2xl font-bold mb-4 text-gradient-primary">
          Head Movement Drills
        </h2>
        <div className="space-y-4 text-boxing-cream">
          {/* Slip Left/Right */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between border-b border-gray-700 pb-2 mb-1">
              <span className="font-bold text-blue-400">Slip L</span>
              <span>Slip Left - Move head left</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Slip R</span>
              <span>Slip Right - Move head right</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/rJ5QS4QtRQc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Duck */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Duck</span>
              <span>Duck - Bend knees to lower head</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/6Q-zE5FbewU"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Roll */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Roll</span>
              <span>Roll - Circular head movement</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/fG7S9wmw4R4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Bob and Weave */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Bob weave</span>
              <span>Bob and Weave - Duck and move side to side</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/W8SFD-UIX7c"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Pull */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Pull</span>
              <span>Pull Back - Lean back from the waist</span>
            </div>
            <a
              href="https://www.youtube.com/shorts/V7OmBGe1hN0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:text-blue-300 underline inline-block mt-2"
            >
              📺 Watch Tutorial
            </a>
          </div>

          {/* Step Back */}
          <div className="bg-gray-800/50 rounded p-3">
            <div className="flex justify-between pb-2">
              <span className="font-bold text-blue-400">Step back</span>
              <span>Step Back - Create distance</span>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              See Step F/B tutorial in Footwork section
            </p>
          </div>
        </div>
      </div>

      {/* Speed Levels Section */}
      <div className="card-primary mt-6">
        <h2 className="text-2xl font-bold mb-4 text-gradient-primary">
          Speed Levels
        </h2>
        <div className="space-y-3 text-boxing-cream">
          <div className="border-b border-gray-700 pb-2">
            <span className="font-bold text-yellow-400">Beginner:</span>
            <span className="ml-2">New call every 2 seconds</span>
          </div>
          <div className="border-b border-gray-700 pb-2">
            <span className="font-bold text-yellow-400">Intermediate:</span>
            <span className="ml-2">New call every 1.5 seconds</span>
          </div>
          <div className="pb-2">
            <span className="font-bold text-yellow-400">Advanced:</span>
            <span className="ml-2">New call every 1 second</span>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default InfoPage;