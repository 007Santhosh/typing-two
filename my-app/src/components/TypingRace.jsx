import React, { useState, useEffect } from 'react';
import Timer from './Timer';
import ScoreBoard from './Scoreboard';
import { getRandomSentence } from '../utils/randomSentences';

function TypingRace() {
  const [sentence, setSentence] = useState(getRandomSentence());
  const [typedText, setTypedText] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [score, setScore] = useState({ wordsPerMinute: 0, accuracy: 100 });

  useEffect(() => {
    if (isTyping && !startTime) {
      setStartTime(Date.now());
    }
  }, [isTyping, startTime]);

  const handleInputChange = (e) => {
    const inputText = e.target.value;
    setTypedText(inputText);

    // Check if typing is correct
    const correctText = sentence.substring(0, inputText.length);
    const accuracy = Math.floor((inputText.length / sentence.length) * 100);
    setScore({
      wordsPerMinute: calculateWPM(inputText),
      accuracy,
    });

    // Check if user finished the sentence
    if (inputText === sentence) {
      setIsTyping(false);
    }
  };

  const calculateWPM = (text) => {
    const elapsedTime = (Date.now() - startTime) / 60000; // in minutes
    const wordCount = text.split(' ').length;
    return Math.round(wordCount / elapsedTime);
  };

  return (
    <div className="typing-race">
      {!isTyping && (
        <button onClick={() => { setIsTyping(true); setTypedText(''); setSentence(getRandomSentence()) }}>Start New Race</button>
      )}
      <div className="sentence">{sentence}</div>
      <input
        type="text"
        value={typedText}
        onChange={handleInputChange}
        disabled={!isTyping}
        placeholder="Start typing..."
      />
      {isTyping && <Timer startTime={startTime} />}
      <ScoreBoard score={score} />
    </div>
  );
}

export default TypingRace;
