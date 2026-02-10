import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { formatTime } from '../utils/formatters';
import {
  getPunchSide,
  isBodyShot,
  isPunch,
  isDefense,
  isFootwork,
} from '../utils/constants';

const MirrorFighter = ({ currentMove, isComboPlaying }) => {
  if (!currentMove) return null;

  const side = getPunchSide(currentMove);
  const isPunchMove = isPunch(currentMove);
  const isDefenseMove = isDefense(currentMove);
  const isFootworkMove = isFootwork(currentMove);
  const isBody = isBodyShot(currentMove);

  return (
    <div className="flex items-center justify-center relative min-h-[300px] mb-6">
      <div className="relative">
        <svg width="250" height="350" viewBox="0 0 250 350">
          <circle
            cx="125"
            cy="60"
            r="30"
            fill="#374151"
            stroke="#9CA3AF"
            strokeWidth="2"
            className={isDefenseMove && isComboPlaying ? 'animate-pulse' : ''}
          />
          <circle cx="115" cy="55" r="5" fill="#1F2937" />
          <circle cx="135" cy="55" r="5" fill="#1F2937" />
          <path
            d="M 115 65 Q 125 72 135 65"
            stroke="#1F2937"
            strokeWidth="2"
            fill="none"
          />
          <rect
            x="100"
            y="90"
            width="50"
            height="75"
            rx="8"
            fill={
              isBody && isPunchMove && isComboPlaying ? '#CA8A04' : '#374151'
            }
            stroke="#9CA3AF"
            strokeWidth="2"
          />
          {isBody && isPunchMove && isComboPlaying && (
            <circle
              cx="125"
              cy="125"
              r="18"
              fill="#EF4444"
              opacity="0.6"
              className="animate-ping"
            />
          )}
          <g
            className={`transition-all duration-150 ${
              side === 'left' && isComboPlaying && isPunchMove
                ? isBody
                  ? 'translate-x-[-30px] translate-y-[30px]'
                  : 'translate-x-[-40px]'
                : ''
            }`}
          >
            <rect
              x="60"
              y="95"
              width="40"
              height="15"
              rx="8"
              fill="#374151"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <rect
              x="35"
              y="105"
              width="25"
              height="12"
              rx="6"
              fill="#4B5563"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <circle
              cx="30"
              cy="111"
              r="12"
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth="2"
              className={
                side === 'left' && isComboPlaying && isPunchMove
                  ? 'animate-pulse'
                  : ''
              }
            />
          </g>
          <g
            className={`transition-all duration-150 ${
              side === 'right' && isComboPlaying && isPunchMove
                ? isBody
                  ? 'translate-x-[30px] translate-y-[30px]'
                  : 'translate-x-[40px]'
                : ''
            }`}
          >
            <rect
              x="150"
              y="95"
              width="40"
              height="15"
              rx="8"
              fill="#374151"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <rect
              x="190"
              y="105"
              width="25"
              height="12"
              rx="6"
              fill="#4B5563"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <circle
              cx="220"
              cy="111"
              r="12"
              fill="#EF4444"
              stroke="#FCA5A5"
              strokeWidth="2"
              className={
                side === 'right' && isComboPlaying && isPunchMove
                  ? 'animate-pulse'
                  : ''
              }
            />
          </g>
          <g
            className={isFootworkMove && isComboPlaying ? 'animate-bounce' : ''}
          >
            <rect
              x="115"
              y="165"
              width="15"
              height="70"
              rx="8"
              fill="#374151"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <ellipse
              cx="122"
              cy="240"
              rx="12"
              ry="6"
              fill="#1F2937"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <rect
              x="122"
              y="165"
              width="15"
              height="70"
              rx="8"
              fill="#374151"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            <ellipse
              cx="129"
              cy="240"
              rx="12"
              ry="6"
              fill="#1F2937"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
          </g>
        </svg>
        {isPunchMove && isComboPlaying && (
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-6">
            <div
              className={`${
                isBody ? 'bg-yellow-500 text-black' : 'bg-boxing-red text-white'
              } px-4 py-1 rounded-lg font-bold text-lg shadow-boxing-primary animate-pulse border border-white`}
            >
              {currentMove}
            </div>
          </div>
        )}
        {isDefenseMove && isComboPlaying && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-blue-500 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg animate-pulse border border-white">
              ⚡ {currentMove}
            </div>
          </div>
        )}
        {isFootworkMove && isComboPlaying && (
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-8">
            <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-lg animate-bounce border border-white">
              👣 {currentMove}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const DrillRunningWithCombo = ({
  setPage,
  stopWorkout,
  currentRound,
  rounds,
  timeRemaining,
  isWork,
  currentDrill,
  currentCombo,
  comboStep,
  comboName,
  selectedSkills,
  speed,
  voiceEnabled,
  setVoiceEnabled,
}) => {
  const drillName =
    typeof currentDrill === 'string'
      ? currentDrill
      : currentDrill?.name || currentDrill;

  const isCombo = currentDrill && currentDrill.includes('COMBO:');
  const comboSteps = currentCombo?.steps || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-6">
          <div className="text-boxing-red text-2xl font-bold mb-2">
            Round {currentRound} / {rounds}
          </div>
          <div
            className={`text-6xl font-bold mb-4 font-mono ${
              isWork ? 'text-boxing-red' : 'text-green-500'
            }`}
          >
            {formatTime(timeRemaining)}
          </div>
          <div
            className={`text-2xl font-bold py-3 px-6 rounded-lg inline-block ${
              isWork ? 'bg-boxing-red' : 'bg-green-600'
            }`}
          >
            {isWork ? 'WORK' : 'REST'}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* LEFT COLUMN: Timer and current drill */}
          <div className="card-primary">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4 text-boxing-cream">
                Current Drill
              </h3>

              {isWork && (
                <div className="bg-yellow-500 text-black text-3xl font-bold py-6 px-4 rounded-lg shadow-2xl animate-pulse border-2 border-yellow-300 mb-4">
                  {currentCombo && currentCombo.name ? (
                    <div className="text-center">
                      <div className="text-2xl mb-2">COMBO SEQUENCE</div>
                      <div className="text-3xl font-bold">
                        {currentCombo.name}
                      </div>
                    </div>
                  ) : drillName ? (
                    <div className="text-center">
                      <div className="text-3xl font-bold">
                        {typeof drillName === 'string'
                          ? drillName.toUpperCase()
                          : drillName}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-2xl">
                      READY
                    </div>
                  )}
                </div>
              )}

              {/* Show selected skills */}
              <div className="mt-6 pt-4 border-t border-boxing-red border-opacity-30">
                <div className="text-lg font-bold text-boxing-cream-light mb-2">
                  Active Skills:
                </div>
                <div className="flex justify-center gap-2">
                  {selectedSkills?.includes('footwork') && (
                    <span className="bg-boxing-red px-3 py-1 rounded-full text-sm">
                      Footwork
                    </span>
                  )}
                  {selectedSkills?.includes('headmovement') && (
                    <span className="bg-boxing-blue px-3 py-1 rounded-full text-sm">
                      Head Movement
                    </span>
                  )}
                  {selectedSkills?.includes('combos') && (
                    <span className="bg-yellow-600 text-black px-3 py-1 rounded-full text-sm">
                      Combos
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Fighter visualization for combos */}
          <div className="card-primary">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-4 text-boxing-cream">
                Fighter Visualization
              </h3>

              {selectedSkills?.includes('combos') && currentCombo && isWork ? (
                <>
                  <MirrorFighter
                    currentMove={
                      currentCombo.steps[comboStep] || currentCombo.steps[0]
                    }
                    isComboPlaying={true}
                  />

                  {/* Combo sequence display next to fighter */}
                  {currentCombo && currentCombo.steps && currentCombo.steps.length > 0 && (
                    <div className="mt-6 bg-gray-900 rounded-lg p-4 border-2 border-yellow-500">
                      <div className="text-yellow-400 font-bold text-lg mb-3">
                        {currentCombo.name || comboName}
                      </div>
                      <div className="flex justify-center items-center gap-2 flex-wrap">
                        {currentCombo.steps.map((step, index) => (
                          <React.Fragment key={index}>
                            <div
                              className={`px-4 py-3 rounded-lg font-bold text-xl min-w-[60px] text-center transition-all duration-300 ${
                                index === comboStep
                                  ? 'bg-boxing-red text-white scale-110 shadow-lg border-2 border-white'
                                  : index < comboStep
                                  ? 'bg-green-700 text-white'
                                  : 'bg-gray-800 text-gray-400'
                              }`}
                            >
                              {step}
                            </div>
                            {index < currentCombo.steps.length - 1 && (
                              <div className={`font-bold text-lg ${index < comboStep ? 'text-green-500' : 'text-gray-600'}`}>
                                →
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-boxing-cream-light text-sm mt-4">
                    {speed === 'beginner'
                      ? 'Beginner'
                      : speed === 'intermediate'
                      ? 'Intermediate'
                      : 'Advanced'}{' '}
                    Speed
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center h-64 text-boxing-cream-light text-lg">
                  {isWork ? 'Ready for next command...' : 'Rest period'}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className={`flex-1 p-3 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 ${
              voiceEnabled ? 'bg-green-600 text-white' : 'bg-gray-800 text-boxing-cream'
            }`}
            title={voiceEnabled ? "Voice On" : "Voice Off"}
          >
            {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            {voiceEnabled ? 'Voice On' : 'Voice Off'}
          </button>

          <button
            onClick={stopWorkout}
            className="flex-1 py-3 bg-gray-800 text-boxing-cream hover:bg-gray-700 rounded-lg font-bold transition-colors"
          >
            STOP WORKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default DrillRunningWithCombo;
