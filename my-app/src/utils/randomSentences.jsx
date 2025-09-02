// src/utils/randomSentences.js
const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "A journey of a thousand miles begins with a single step.",
  "To be, or not to be, that is the question.",
  "All that glitters is not gold.",
  "The only limit to our realization of tomorrow is our doubts of today."
];

export function getRandomSentence() {
  const randomIndex = Math.floor(Math.random() * sentences.length);
  return sentences[randomIndex];
}
