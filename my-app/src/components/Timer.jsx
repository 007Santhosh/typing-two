import React, { useState, useEffect } from 'react';

function Timer({ startTime }) {
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      if (startTime) {
        const elapsedTime = Math.floor((Date.now() - startTime) / 1000);
        setTimeLeft(60 - elapsedTime);
      }
      if (timeLeft <= 0) {
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, timeLeft]);

  return <div className="timer">{timeLeft}s</div>;
}

export default Timer;
