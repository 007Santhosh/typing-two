import React, { useState, useEffect } from 'react';
import TypingRace from './components/TypingRace';
import './styles/main.css';

function App() {
  return (
    <div className="app-container">
      <h1>Typing Race Challenge</h1>
      <TypingRace />
    </div>
  );
}

export default App;
