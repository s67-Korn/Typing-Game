import React, { useState, useEffect, useRef } from 'react';
import Timer from './components/Timer';
import VirtualKeyboard from './components/VirtualKeyboard';
import './App.css';

const SENTENCE_POOL = [
  "The quick brown fox jumps over the lazy dog.",
  "Pack my box with five dozen liquor jugs.",
  "How vexingly quick daft zebras jump.",
  "Sphinx of black quartz, judge my vow.",
  "Two driven jocks help fax my big quiz.",
  "The five boxing wizards jump quickly.",
  "A wizard's job is to vex chumps quickly in fog.",
  "Watch 'Jeopardy!', Alex Trebek's fun TV quiz game.",
  "By Jove, my quick study of lexicography won a prize!",
  "Waltz, bad nymph, for quick jigs vex.",
  "Glib jocks quiz nymph to vex dwarf.",
  "Cozy lummox gives smart squid who asks for job pen.",
  "Adjusting quiver and bow, Zompyc killed the fox.",
  "My faxed joke won a pager in the cable TV quiz show.",
  "The jay, pig, fox, zebra, and my wolves quack!",
  "Blowzy night-frumps vex'd Jack Q.",
  "Heavy boxes perform quick waltzes and jigs.",
  "Jinxed wizards pluck ivy from the big quilt.",
  "Crazy Fredrick bought many very exquisite opal jewels.",
  "We promptly judged antique ivory buckles for the next prize."
];

// Fixed timer duration
const GAME_DURATION = 30; // seconds

function App() {
  const [gameState, setGameState] = useState('waiting');
  const [sentences, setSentences] = useState([]);
  const [currentSentenceIdx, setCurrentSentenceIdx] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [mistake, setMistake] = useState(false);
  const [activeKey, setActiveKey] = useState(null);
  
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const timerRef = useRef(null);
  
  const [stats, setStats] = useState({ correct: 0, wrong: 0, total: 0 });

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const shuffled = [...SENTENCE_POOL].sort(() => 0.5 - Math.random());
    setSentences(shuffled.slice(0, 10)); // Pick 10 sentences
    setCurrentSentenceIdx(0);
    setCharIndex(0);
    setGameState('waiting');
    setTimeLeft(GAME_DURATION);
    setStats({ correct: 0, wrong: 0, total: 0 });
    setMistake(false);
  };

  const endGame = () => {
    setGameState('finished');
    clearInterval(timerRef.current);
  };

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 0.1) {
            endGame();
            return 0;
          }
          return prev - 0.1; 
        });
      }, 100);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState === 'finished') return;

      const key = e.key;
      if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(key)) return;

      setActiveKey(key);
      setTimeout(() => setActiveKey(null), 150);

      if (gameState === 'waiting') {
        setGameState('playing');
      }

      const currentText = sentences[currentSentenceIdx];
      const targetChar = currentText[charIndex];

      if (key === targetChar) {
        // Correct Input
        setCharIndex((prev) => prev + 1);
        setStats((prev) => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }));
        setMistake(false);

        // Check if sentence is finished
        if (charIndex + 1 >= currentText.length) {
          
          // === NEW LOGIC: RESET TIMER ON COMPLETION ===
          setTimeLeft(GAME_DURATION); 

          if (currentSentenceIdx + 1 >= sentences.length) {
            endGame(); 
          } else {
            setCurrentSentenceIdx((prev) => prev + 1);
            setCharIndex(0);
          }
        }
      } else {
        // Wrong Input
        setMistake(true);
        setStats((prev) => ({ ...prev, wrong: prev.wrong + 1, total: prev.total + 1 }));
        setTimeout(() => setMistake(false), 300);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, charIndex, currentSentenceIdx, sentences]);

  const progress = (timeLeft / GAME_DURATION) * 100;
  
  const calculateWPM = () => {
    // Basic WPM calculation based on correct chars / 5
    // Since timer resets, we calculate based on total time elapsed or just raw speed
    // Ideally WPM = (Total Correct Chars / 5) / (Total Time Spent in Minutes)
    // For simplicity here, we use the final stats
    return Math.round((stats.correct / 5));
  };

  const calculateAccuracy = () => {
    if (stats.total === 0) return 100;
    return Math.round((stats.correct / stats.total) * 100);
  };

  const currentSentence = sentences[currentSentenceIdx] || "";
  
  return (
    <div className="game-container">
      <Timer progress={progress} />

      <div className="text-display">
        {currentSentence.split('').map((char, index) => {
          let className = "char";
          if (index < charIndex) className += " correct";
          if (index === charIndex && mistake) className += " wrong";
          
          return (
            <span key={index} className={className}>
              {index === charIndex && (
                <span className={`caret ${mistake ? 'shaking' : ''}`}></span>
              )}
              {char}
            </span>
          );
        })}
        {charIndex === currentSentence.length && (
           <span className="caret"></span>
        )}
      </div>

      <VirtualKeyboard activeKey={activeKey} />

      {gameState === 'finished' && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Session Complete</h2>
            <div className="stat-row">
              <span>Score:</span>
              <span>{stats.correct} chars</span>
            </div>
            <div className="stat-row">
              <span>Accuracy:</span>
              <span>{calculateAccuracy()}%</span>
            </div>
            <button className="restart-btn" onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;