import React, { useState } from 'react';
import FootworkSetup from './FootworkSetup';
import FootworkTraining from './FootworkTraining';

const FootworkPage = ({ 
  setPage, 
  workTime, 
  setWorkTime, 
  restTime, 
  setRestTime, 
  rounds, 
  setRounds, 
  speed, 
  setSpeed 
}) => {
  const [isDrillActive, setIsDrillActive] = useState(false);
  
  const startDrill = () => {
    setIsDrillActive(true);
  };
  
  const stopDrill = () => {
    setIsDrillActive(false);
  };
  
  // When drill is active, show training screen
  if (isDrillActive) {
    return (
      <FootworkTraining
        setPage={setPage}
        workTime={workTime}
        restTime={restTime}
        rounds={rounds}
        speed={speed}
        stopDrill={stopDrill}
      />
    );
  }
  
  // Otherwise show setup screen
  return (
    <FootworkSetup
      setPage={setPage}
      startDrill={startDrill} // Local function, not from App.jsx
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
};

export default FootworkPage;