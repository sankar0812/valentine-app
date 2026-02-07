import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [stage, setStage] = useState('question'); // question, accepted
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonMessage, setNoButtonMessage] = useState('');
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState(1);

  const noMessages = [
    "Don't do this to me (Monkey) 💔",
    "This could be a mistake! 😢",
    "Are you sure? 🥺",
    "Please reconsider! 💕",
    "Think about it! 😭",
    "No, really? 🥺",
    "Break my heart why don't you 💔",
    "You're breaking my heart!(Eruma) 😢"
  ];

  const handleNoHover = () => {
    // Random position within viewport
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 200;
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    setNoButtonPosition({ x: randomX, y: randomY });
    setNoButtonMessage(noMessages[noHoverCount % noMessages.length]);
    setNoHoverCount(prev => prev + 1);
    
    // Increase YES button size
    setYesButtonSize(prev => Math.min(prev + 0.15, 2.5));
  };

  const handleYesClick = () => {
    setStage('accepted');
    // Trigger confetti
    createConfetti();
  };

  const createConfetti = () => {
    const colors = ['#f43f5e', '#ec4899', '#f472b6', '#fda4af', '#fecdd3'];
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 3 + 's';
      confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 5000);
    }
  };

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {stage === 'question' ? (
          <motion.div
            key="question"
            className="card"
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20 
            }}
          >
            {/* Floating hearts decoration */}
            <div className="floating-hearts">
              <motion.div 
                className="heart-float"
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                💝
              </motion.div>
              <motion.div 
                className="heart-float"
                style={{ right: '20px' }}
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, -10, 0]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                💖
              </motion.div>
            </div>

            <motion.h1 
              className="title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Madhu,
            </motion.h1>
            
            <motion.h2 
              className="question"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Will you be my Valentine? 
              <span className="hearts">💗 💕</span>
            </motion.h2>
            
            <motion.p 
              className="subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              Choose wisely. (The "No" button is... shy.)
            </motion.p>

            <div className="buttons-container">
              <motion.button
                className="yes-button"
                onClick={handleYesClick}
                style={{ 
                  transform: `scale(${yesButtonSize})`,
                  transition: 'transform 0.3s ease'
                }}
                whileHover={{ scale: yesButtonSize * 1.1 }}
                whileTap={{ scale: yesButtonSize * 0.95 }}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                YES
                <motion.span
                  className="heart-pulse"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.8, 1]
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: Infinity 
                  }}
                >
                  ❤️
                </motion.span>
              </motion.button>

              <motion.div
                className="no-button-wrapper"
                initial={{ opacity: 0, x: 50 }}
                animate={{
                  opacity: 1,
                  x: noButtonPosition.x,
                  y: noButtonPosition.y,
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 300, 
                  damping: 20,
                  opacity: { delay: 0.9, duration: 0.5 }
                }}
              >
                <button
                  className="no-button"
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  onTouchStart={handleNoHover}
                >
                  NO
                </button>
                
                <AnimatePresence>
                  {noButtonMessage && (
                    <motion.div
                      className="no-message"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {noButtonMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            className="celebration-card"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 15 
            }}
          >
            {/* Floating hearts around */}
            <motion.div
              className="heart-float-top-left"
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 10, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              💗
            </motion.div>
            
            <motion.div
              className="heart-float-top-right"
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, -10, 0]
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              💖
            </motion.div>

            <motion.div
              className="heart-float-right"
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
            >
              ❤️
            </motion.div>

            <motion.h1 
              className="celebration-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              YAY!!! 💜
            </motion.h1>
            
            <motion.p 
              className="celebration-subtitle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              Best decision ever 👍
            </motion.p>

            <motion.div 
              className="couple-illustration"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: 0.7,
                type: "spring",
                stiffness: 200,
                damping: 10
              }}
            >
              <motion.div
                className="couple-emoji"
                animate={{ 
                  y: [0, -10, 0]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                👫
              </motion.div>
              
              <motion.div
                className="heart-above-couple"
                initial={{ scale: 0, y: 20 }}
                animate={{ 
                  scale: [0, 1.2, 1],
                  y: [20, -30, -35]
                }}
                transition={{ 
                  duration: 1,
                  delay: 1,
                  times: [0, 0.6, 1]
                }}
              >
                ❤️
              </motion.div>
            </motion.div>

            <motion.p 
              className="love-message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              I love you ❤️
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
