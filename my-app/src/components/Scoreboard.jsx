import React from 'react';

function ScoreBoard({ score }) {
  return (
    <div className="score-board">
      <p>Words Per Minute: {score.wordsPerMinute}</p>
      <p>Accuracy: {score.accuracy}%</p>
    </div>
  );
}

export default ScoreBoard;
